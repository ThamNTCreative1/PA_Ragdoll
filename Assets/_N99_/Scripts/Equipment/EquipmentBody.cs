using _Project.Scripts.World;
using Sandbox.Combat;
using Sandbox.Interaction;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Equipment
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>Which body part a piece of equipment is worn on (source enum; the Outfit tab only has helmets).</summary>
    public enum EquipmentSlot
    {
        Head,
        Torso,
    }

    /// <summary>
    /// A helmet (source class name, script GUID and serialized field names kept, so the copied Helmet_00..03
    /// prefabs keep their protection / sorting values). Loose, it is an ordinary draggable physics prop. When it
    /// touches a body part of a living human or zombie whose head is free (<see cref="OnCollisionEnter2D"/> - the
    /// source's per-tick GetContacts is not Luna-safe), it is worn: velocity 0, physics off, parented to the head
    /// at <see cref="RagdollPart.EquipmentAnchor"/>, drawn 2 above the head, and the head's
    /// <see cref="PartHealth.Protection"/> is set to <see cref="Protection"/>; the pickup sound plays.
    ///
    /// It drops (unparented back under the item root, physics on, protection 0, still a registered placed item)
    /// when the wearer dies, when the head leaves the body, and when the wearer is erased / reset / recycled
    /// (<see cref="IDespawnHandler"/> plus <see cref="ReleaseAll"/> from CharacterSystem.Release), so a pooled
    /// character never carries a helmet. Like the source, a worn piece keeps the facing it was placed with.
    /// Source fields this port does not use (equipSound AudioEntry, spawnEffect, analyticsId) stay in the YAML and
    /// are ignored; the sound is the plain clip list written by N99EquipmentSetup.
    /// </summary>
    [DisallowMultipleComponent]
    [RequireComponent(typeof(Rigidbody2D), typeof(SpriteRenderer))]
    public sealed class EquipmentBody : MonoBehaviour, IGrabbable, IDespawnHandler, IPickFamily
    {
        [Tooltip("Which part this piece is worn on: a helmet on the head, armor on the torso.")]
        [SerializeField] private EquipmentSlot slot = EquipmentSlot.Head;

        [Tooltip("Fraction of every hit on the worn part that is absorbed (0..1).")]
        [SerializeField, Range(0f, 1f)] private float protection = 0.3f;

        [Tooltip("Drawn this many sorting steps above the part it is worn on (capped at CharacterMirror.MaxWornOrder).")]
        [SerializeField] private int sortingOffset = 2;

        [Tooltip("One picked at random when the piece is put on (source ClothesGet1/2/3).")]
        [SerializeField] private AudioClip[] equipClips = new AudioClip[0];
        [SerializeField] private float equipVolume = 0.6f;

        [SerializeField] private string analyticsId;

        /// <summary>Pieces put on since load (diagnostics / play checks).</summary>
        public static int WearCount { get; private set; }

        private static AudioSource s_audio;

        private Rigidbody2D _body;
        private SpriteRenderer _sprite;
        private Transform _homeParent;
        private bool _initialized;
        private RagdollPart _wornOn;
        private Ragdoll _wearer;
        private CharacterLife _life;
        private PartHealth _health;
        private int _savedOrder;
        private int _savedLayerId;
        private int _grabCount;

        public EquipmentSlot Slot => this.slot;
        public float Protection => this.protection;
        public bool IsWorn => this._wornOn;
        public RagdollPart WornOn => this._wornOn;
        public Ragdoll Wearer => this._wearer;
        public bool IsHeld => this._grabCount > 0;
        public string AnalyticsId => this.analyticsId;

        /// <summary>BodyPicker: a click touching a loose helmet never picks a human part under it.</summary>
        public PickFamily PickFamily => PickFamily.Clothes;

        private void Awake() => this.EnsureInitialized();

        private void EnsureInitialized()
        {
            if (this._initialized) return;
            this._initialized = true;
            this._body = this.GetComponent<Rigidbody2D>();
            this._sprite = this.GetComponent<SpriteRenderer>();
            this._homeParent = this.transform.parent;
        }

        // Enter only: a helmet lying against a body would otherwise re-test that contact every step.
        private void OnCollisionEnter2D(Collision2D collision)
        {
            if (this._wornOn || collision == null) return;
            Ragdoll wearer = HelmetAttach.WearerOf(collision.collider);
            if (wearer) this.Wear(wearer);
        }

        /// <summary>
        /// Puts this piece on <paramref name="target"/>. Does nothing when already worn, when the target is dead,
        /// or when its slot part is gone or already wears a piece (the second helmet just bounces off).
        /// </summary>
        public void Wear(Ragdoll target)
        {
            this.EnsureInitialized();
            if (this._wornOn) return;
            RagdollPart part = HelmetAttach.FreeSlot(target, this.slot);
            if (!part) return;

            this._wornOn = part;
            this._wearer = target;
            this._life = target.GetComponent<CharacterLife>();
            this._health = part.GetComponent<PartHealth>();
            this._savedOrder = this._sprite.sortingOrder;
            this._savedLayerId = this._sprite.sortingLayerID;

            this._body.linearVelocity = Vector2.zero;
            this._body.angularVelocity = 0f;
            this._body.simulated = false;
            Transform head = part.transform;
            Vector2 anchor = HelmetAttach.AnchorWorld(part, this.slot);
            this.transform.SetPositionAndRotation(new Vector3(anchor.x, anchor.y, head.position.z), head.rotation);
            this.transform.SetParent(head, true);
            this.SyncSorting();

            if (this._health) this._health.Protection = this.protection;
            if (this._life) this._life.Died += this.OnWearerDied;
            this.PlayEquipSound();
            WearCount++;
        }

        /// <summary>Takes the piece off: back under the item root, physics on with the part's velocity, the part's
        /// protection back to 0, draw order restored; stays a registered placed item. Idempotent.</summary>
        public void Drop()
        {
            if (!this._wornOn) return;
            RagdollPart part = this._wornOn;
            if (this._life) this._life.Died -= this.OnWearerDied;
            if (this._health) this._health.Protection = 0f;
            this._wornOn = null;
            this._wearer = null;
            this._life = null;
            this._health = null;

            this.transform.SetParent(this._homeParent ? this._homeParent : null, true);
            this._sprite.sortingLayerID = this._savedLayerId;
            this._sprite.sortingOrder = this._savedOrder;
            this._body.simulated = true;
            Rigidbody2D partBody = part ? part.Rigidbody : null;
            if (partBody && partBody.simulated)
            {
                this._body.linearVelocity = partBody.linearVelocity;
                this._body.angularVelocity = partBody.angularVelocity;
            }
            PlacedObjects.Register(this.gameObject);
        }

        /// <summary>Drops every piece worn anywhere under <paramref name="characterRoot"/> (source ReleaseFrom),
        /// run by CharacterSystem.Release before a character is pooled or destroyed.</summary>
        public static void ReleaseAll(GameObject characterRoot)
        {
            if (!characterRoot) return;
            EquipmentBody[] pieces = characterRoot.GetComponentsInChildren<EquipmentBody>(true);
            for (int i = 0; i < pieces.Length; i++)
            {
                if (pieces[i]) pieces[i].Drop();
            }
        }

        // Head shot off (DetachPart clears its Owner) or the body gone: the piece must not leave with it.
        private void LateUpdate()
        {
            if (!this._wornOn) return;
            if (!this._wearer || this._wornOn.Owner != this._wearer || !this._wornOn.gameObject.activeInHierarchy
                || (this._life && this._life.IsDead))
            {
                this.Drop();
                return;
            }
            this.SyncSorting();
        }

        private void SyncSorting()
        {
            SpriteRenderer partSprite = this._wornOn ? this._wornOn.Sprite : null;
            if (!partSprite) return;
            if (this._sprite.sortingLayerID != partSprite.sortingLayerID) this._sprite.sortingLayerID = partSprite.sortingLayerID;
            int order = HelmetAttach.WornOrder(partSprite.sortingOrder, this.sortingOffset);
            if (this._sprite.sortingOrder != order) this._sprite.sortingOrder = order;
        }

        private void OnWearerDied(CharacterLife life) => this.Drop();

        private void OnDestroy()
        {
            if (this._life) this._life.Died -= this.OnWearerDied;
            if (this._health) this._health.Protection = 0f;
        }

        private void PlayEquipSound()
        {
            if (!Application.isPlaying || this.equipClips == null || this.equipClips.Length == 0) return;
            AudioClip clip = this.equipClips[Random.Range(0, this.equipClips.Length)];
            if (!clip) return;
            if (!s_audio)
            {
                var go = new GameObject("EquipmentAudio");
                s_audio = go.AddComponent<AudioSource>();
                s_audio.playOnAwake = false;
                s_audio.spatialBlend = 0f;
            }
            s_audio.PlayOneShot(clip, this.equipVolume);
        }

        // ---------- IGrabbable ----------

        /// <summary>The loose piece is its own drag target; null once worn, so a drag in progress lets go.</summary>
        public Rigidbody2D DragTarget
        {
            get
            {
                this.EnsureInitialized();
                return this._wornOn ? null : this._body;
            }
        }

        /// <summary>Reference-mass body, like a weapon or prop: shed the character mass ratio.</summary>
        public float DragProxyMassScale => 1f / ReferenceScale.MassRatio;

        public void BeginGrab() => this._grabCount++;

        public void EndGrab() => this._grabCount = Mathf.Max(0, this._grabCount - 1);

        // ---------- IDespawnHandler ----------

        /// <summary>Erase / Reset of the wearer (or of the piece itself): come off first, never leave with the body.</summary>
        public void OnDespawning() => this.Drop();

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            WearCount = 0;
            s_audio = null;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only: N99EquipmentSetup writes the clips the source kept in an AudioEntry.</summary>
        public void EditorConfigureSound(AudioClip[] clips, float volume)
        {
            this.equipClips = clips ?? new AudioClip[0];
            this.equipVolume = volume;
        }
#endif
    }
}
