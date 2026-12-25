using System;
using _Project.Scripts.Interaction;
using _Project.Scripts.Palette;
using _Project.Scripts.World;
using Sandbox.Interaction;
using UnityEngine;

namespace Sandbox.Character
{
    /// <summary>
    /// Tap-to-place, ported from the game's CharacterPlacementController and widened to every palette kind. A tap
    /// that ends as a plain tap (not a drag, not cancelled), whose press did not land on a dynamic body, places the
    /// armed item at the exact world point touched, routed by its <see cref="PaletteItemKind"/>:
    /// Character → <see cref="CharacterSystem.Spawn"/> (random limb torque, optional mirror, sorting range, then
    /// <see cref="CharacterPlaced"/>); Tile → <see cref="TilePlacer"/>; anything else → instantiated under the item
    /// root. Every placement plays the spawn VFX at the tap point and the shared "itemDrop" cue, registers the
    /// object in <see cref="PlacedObjects"/> and raises <see cref="ItemPlaced"/>.
    /// Playable port: audio plays through a plain AudioSource and the VFX is an instantiated prefab.
    /// </summary>
    [RequireComponent(typeof(PointerGestureInput))]
    public class CharacterPlacementController : MonoBehaviour
    {
        /// <summary>A character was placed (Character kind only).</summary>
        public event Action<CharacterHandle> CharacterPlaced;

        /// <summary>Any kind was placed. For Tile the object is null (the tile placer owns the instance).</summary>
        public event Action<GameObject, PaletteItemKind> ItemPlaced;

        [Tooltip("Camera used to turn pointer position into world space. Defaults to Camera.main.")]
        [SerializeField] private Camera cam;

        [Tooltip("What a tap places. None means taps do nothing (nothing armed in the palette).")]
        [SerializeField] private GameObject armedPrefab;
        [SerializeField] private PaletteItemKind armedKind;

        [Tooltip("The shared placement cue (game: SO_Audio_ItemDrop -> itemDrop.wav, volume 1).")]
        [SerializeField] private AudioClip placeSound;
        [SerializeField, Range(0f, 1f)] private float placeVolume = 1f;
        [SerializeField] private AudioSource audioSource;

        [Tooltip("Spawn VFX played at the tap point (game: VFX_Respawn).")]
        [SerializeField] private GameObject spawnEffectPrefab;
        [SerializeField] private float spawnEffectLifetime = 2f;

        [Tooltip("Parent for spawned characters.")]
        [SerializeField] private Transform characterRoot;

        [Tooltip("Parent for every other placed item (monsters, weapons, bombs, props, outfits).")]
        [SerializeField] private Transform itemRoot;

        private PointerGestureInput _gesture;
        private bool _hasGesture;
        private Vector2 _pressWorld;
        private bool _pressArmed;
        private bool _pressOverBody;
        private bool _pressErase;
        private bool _pressRope;
        private int _spawnId;
        private ITilePlacer _tilePlacer;

        /// <summary>The armed item's kind (meaningful while <see cref="ArmedPrefab"/> is set).</summary>
        public PaletteItemKind ArmedKind => this.armedKind;

        /// <summary>The armed item, or null when nothing is armed.</summary>
        public GameObject ArmedPrefab => this.armedPrefab;

        /// <summary>Places tiles for the Tile tab; without one, Tile taps do nothing.</summary>
        public ITilePlacer TilePlacer { set => this._tilePlacer = value; }

        /// <summary>Kept for the tutorial: the armed character, or null (wraps <see cref="Arm"/>).</summary>
        public CharacterHandle SelectedCharacter
        {
            get => this.armedKind == PaletteItemKind.Character && this.armedPrefab ? this.armedPrefab.GetComponent<CharacterHandle>() : null;
            set => this.Arm(PaletteItemKind.Character, value ? value.gameObject : null);
        }

        /// <summary>Arms <paramref name="prefab"/> of <paramref name="kind"/>; null disarms.</summary>
        public void Arm(PaletteItemKind kind, GameObject prefab)
        {
            this.armedKind = kind;
            this.armedPrefab = prefab;
            if (prefab && this.EraseTool) this.EraseTool.Active = false;
            if (prefab && this.RopeTool) this.RopeTool.Active = false;
        }

        /// <summary>While its Active, a tap erases instead of placing. Arming an item turns it off.</summary>
        public EraseTool EraseTool { get => this.eraseTool; set => this.eraseTool = value; }

        [SerializeField] private EraseTool eraseTool;

        /// <summary>While its Active, a tap picks rope ends instead of placing. Arming an item turns it off.</summary>
        public _Project.Scripts.Rope.RopeTool RopeTool { get => this.ropeTool; set => this.ropeTool = value; }

        [SerializeField] private _Project.Scripts.Rope.RopeTool ropeTool;

        /// <summary>The palette's Mode toggle: spawn facing left.</summary>
        public bool SpawnMirrored { get; set; }

        /// <summary>When false, taps never place (the store rule froze gameplay).</summary>
        public bool InputEnabled { get; set; } = true;

        private Camera ActiveCamera
        {
            get
            {
                if (!this.cam) this.cam = Camera.main;
                return this.cam;
            }
        }

        private void Awake()
        {
            this._hasGesture = this.TryGetComponent(out this._gesture);
        }

        private void OnEnable()
        {
            if (!this._hasGesture) return;
            this._gesture.Pressed += this.OnPressed;
            this._gesture.Ended += this.OnGestureEnded;
        }

        private void OnDisable()
        {
            if (!this._hasGesture) return;
            this._gesture.Pressed -= this.OnPressed;
            this._gesture.Ended -= this.OnGestureEnded;
        }

        private void OnPressed(PointerGestureInfo info)
        {
            Camera activeCamera = this.ActiveCamera;
            if (!activeCamera) return;

            this._pressWorld = Sandbox.Interaction.CameraMath.ScreenToWorld(activeCamera, info.Position);
            this._pressOverBody = BodyPicker.Pick(this._pressWorld);
            this._pressErase = this.EraseTool && this.EraseTool.Active && this.InputEnabled;
            this._pressRope = !this._pressErase && this.RopeTool && this.RopeTool.Active && this.InputEnabled;
            this._pressArmed = this.armedPrefab && this.InputEnabled && !this._pressErase && !this._pressRope;
        }

        private void OnGestureEnded(PointerGestureInfo info)
        {
            bool erase = this._pressErase;
            this._pressErase = false;
            if (erase)
            {
                if (info.Kind != PointerGestureKind.Drag && !info.IsCanceled && this.InputEnabled && this.EraseTool && this.EraseTool.Active)
                    this.EraseTool.TryEraseAt(this._pressWorld);
                this._pressArmed = false;
                return;
            }

            bool rope = this._pressRope;
            this._pressRope = false;
            if (rope)
            {
                if (info.Kind != PointerGestureKind.Drag && !info.IsCanceled && this.InputEnabled && this.RopeTool && this.RopeTool.Active)
                    this.RopeTool.HandleTap(this._pressWorld);
                this._pressArmed = false;
                return;
            }

            bool armed = this._pressArmed;
            this._pressArmed = false;
            if (!armed || this._pressOverBody) return;
            if (info.Kind == PointerGestureKind.Drag || info.IsCanceled) return;
            if (!this.armedPrefab || !this.InputEnabled) return;

            Vector2 at = this._pressWorld;
            switch (this.armedKind)
            {
                case PaletteItemKind.Character:
                    this.PlaceCharacter(at);
                    break;
                case PaletteItemKind.Tile:
                    this.PlaceTile(at);
                    break;
                default:
                    this.PlaceItem(at);
                    break;
            }
        }

        private void PlaceTile(Vector2 at)
        {
            if (this._tilePlacer == null || !this._tilePlacer.TryPlace(at, this.armedPrefab)) return;
            this.PlayPlaceSound();
            this.ItemPlaced?.Invoke(null, PaletteItemKind.Tile);
        }

        private bool _harleyEffectsWarmed;

        public void PrepareMonsterEffects(GameObject prefab)
        {
            if (this._harleyEffectsWarmed || !prefab || !this.ActiveCamera) return;
            // Keep the live physics joints fresh. Re-enabling a cached rig breaks dragging in Luna.
            Sandbox.Monster.HarleyElectricFx fx = prefab.GetComponentInChildren<Sandbox.Monster.HarleyElectricFx>(true);
            if (!fx) return;
            this._harleyEffectsWarmed = true;
            fx.WarmSpawnEffects(this.spawnEffectPrefab, this.ActiveCamera);
        }

        private void PlaceItem(Vector2 at)
        {
            PaletteItemKind kind = this.armedKind;
            GameObject placed = Instantiate(this.armedPrefab, new Vector3(at.x, at.y, 0f), Quaternion.identity, this.itemRoot);
            if (!placed) return;
            placed.name = this.armedPrefab.name;
            // Spec 9.1: a placed monster starts switched ON (no switch button in the playable).
            Sandbox.Monster.MonsterBrain brain = placed.GetComponent<Sandbox.Monster.MonsterBrain>();
            if (brain) brain.SetOn(true);
            PlacedObjects.Register(placed);
            this.PlayPlaceSound();
            this.PlaySpawnEffect(at);
            this.ItemPlaced?.Invoke(placed, kind);
        }

        private void PlaceCharacter(Vector2 spawnAt)
        {
            CharacterHandle prefab = this.armedPrefab.GetComponent<CharacterHandle>();
            if (!prefab) return;
            CharacterHandle spawned = CharacterSystem.Spawn(prefab, spawnAt, Quaternion.identity, this.characterRoot);
            if (!spawned) return;

            spawned.IsUserPlaced = true;
            this.PlayPlaceSound();

            // The game injects a random torque into each limb right at spawn so a fresh character flails
            // slightly; the seed counts spawns.
            if (spawned.TryGetComponent(out Sandbox.Ragdoll.Ragdoll ragdoll))
            {
                ragdoll.ApplySpawnTorques(++this._spawnId);
                if (this.SpawnMirrored) CharacterMirror.Face(ragdoll, true);
            }

            CharacterSorting.Apply(spawned.gameObject);
            this.PlaySpawnEffect(spawnAt);
            PlacedObjects.Register(spawned.gameObject);

            this.CharacterPlaced?.Invoke(spawned);
            this.ItemPlaced?.Invoke(spawned.gameObject, PaletteItemKind.Character);
        }

        private void PlayPlaceSound()
        {
            if (this.audioSource && this.placeSound) this.audioSource.PlayOneShot(this.placeSound, this.placeVolume);
        }

        private void PlaySpawnEffect(Vector2 at)
        {
            if (!this.spawnEffectPrefab) return;
            GameObject fx = Instantiate(this.spawnEffectPrefab, new Vector3(at.x, at.y, 0f), Quaternion.identity);
            fx.SetActive(true);
            foreach (ParticleSystem ps in fx.GetComponentsInChildren<ParticleSystem>(true)) ps.Play(true);
            Destroy(fx, this.spawnEffectLifetime);
        }
    }
}
