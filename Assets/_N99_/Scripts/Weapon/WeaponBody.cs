using _Project.Scripts.World;
using Sandbox.Interaction;
using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Weapon
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// The shared part of every weapon (source class name, script GUID and serialized field names, so the copied
    /// Weapon* prefabs keep their damage / anchor / range). Loose, it is an ordinary draggable Rigidbody2D placed
    /// from the Weapon tab. Touching a part of a living human (<see cref="OnCollisionEnter2D"/>) it goes into that
    /// human's nearest free hand (<see cref="WeaponHold"/>); it drops loose again when the holder dies, loses the
    /// hand, or is erased / reset / pooled. What it does each tick is the subclass's
    /// (<see cref="RangedWeapon"/>, <see cref="MeleeWeapon"/>), driven by <see cref="WeaponSystem"/>.
    ///
    /// Source fields this port does not read (spawnEffect, equipSound AudioEntry, collidesWithRicochetWhenUnequipped)
    /// stay in the YAML and are ignored; the pickup sound is the plain clip list N99WeaponSetup writes.
    /// </summary>
    [RequireComponent(typeof(Rigidbody2D))]
    public abstract class WeaponBody : MonoBehaviour, IGrabbable, IPickFamily, IDespawnHandler
    {
        [Tooltip("Damage of one bullet (guns) or one hit (melee), source hp scale.")]
        [SerializeField, Min(0f)] private float damage = 1f;

        [Tooltip("The point a human holds the weapon by (+Y local is laid along the forearm).")]
        [SerializeField] private Transform handHeldAnchor;

        [Tooltip("Range (u) in which a human holding this weapon looks for an enemy to aim at.")]
        [SerializeField, Min(0f)] private float aimRange = 7f;

        [SerializeField] private string analyticsId;

        [Tooltip("One picked at random when a hand takes this weapon (source GetGun).")]
        [SerializeField] private AudioClip[] equipClips = new AudioClip[0];
        [SerializeField] private float equipVolume = 0.5f;

        private Rigidbody2D _body;
        private Collider2D _collider;
        private SpriteRenderer _mainRenderer;
        private WeaponHold _hold;
        private readonly EnemyTargetCache _targetCache = new EnemyTargetCache();
        private bool _initialized;
        private int _grabCount;

        /// <summary>Hands that took a weapon since load (play checks).</summary>
        public static int PickupCount { get; private set; }

        public float Damage => this.damage;

        /// <summary>This weapon's last enemy between target searches (searched every few physics steps).</summary>
        protected EnemyTargetCache TargetCache => this._targetCache;
        public Transform HandHeldAnchor => this.handHeldAnchor;
        public float AimRange => this.aimRange;
        public string AnalyticsId => this.analyticsId;

        public PickFamily PickFamily => PickFamily.Weapon;

        public Rigidbody2D Body { get { this.EnsureInitialized(); return this._body; } }
        public Collider2D Collider { get { this.EnsureInitialized(); return this._collider; } }

        public SpriteRenderer MainRenderer
        {
            get
            {
                if (!this._mainRenderer) this._mainRenderer = this.GetComponentInChildren<SpriteRenderer>();
                return this._mainRenderer;
            }
        }

        protected WeaponHold Hold { get { this.EnsureInitialized(); return this._hold; } }

        /// <summary>In a human's hand.</summary>
        public bool IsHeld => this.Hold.IsHeld;

        /// <summary>The human holding it, or null.</summary>
        public Ragdoll Holder => this.Hold.Holder;

        /// <summary>The hand holding it, or null.</summary>
        public RagdollPart HoldingHand => this.Hold.Hand;

        /// <summary>The player's pointer is on this weapon itself.</summary>
        public bool IsGrabbedByPlayer => this._grabCount > 0;

        /// <summary>Where shots leave (a gun's muzzle point; the weapon's origin for melee).</summary>
        public virtual Vector2 Muzzle => this.transform.position;

        /// <summary>The direction the weapon points (shots fly along it).</summary>
        public virtual Vector2 Forward => this.transform.right;

        private void Awake() => this.EnsureInitialized();

        private void EnsureInitialized()
        {
            if (this._initialized) return;
            this._initialized = true;
            this._body = this.GetComponent<Rigidbody2D>();
            this._collider = this.GetComponent<Collider2D>();
            this._hold = new WeaponHold(this);
            this.OnInitialize();
        }

        protected virtual void OnInitialize()
        {
        }

        protected virtual void OnEnable()
        {
            this.EnsureInitialized();
            WeaponSystem.Register(this);
        }

        protected virtual void OnDisable()
        {
            WeaponSystem.Unregister(this);
            // Gone while held without a despawn (an ancestor deactivating): restore physics, never reparent here.
            this.Hold.Release(false);
        }

        // ------------------------------------------------------------------ contacts

        private void OnCollisionEnter2D(Collision2D collision)
        {
            if (collision == null) return;
            // A damaging touch (an axe thrown into a body) is a hit, not a hand-over.
            if (this.OnContact(collision)) return;
            if (!this.IsHeld) this.TryPickup(collision);
        }

        /// <summary>A contact this weapon's subclass may react to (the loose axe's hit). True when the contact
        /// was a hit, which then does not also put the weapon into the touched hand.</summary>
        protected virtual bool OnContact(Collision2D collision) => false;

        private void TryPickup(Collision2D collision)
        {
            Rigidbody2D other = collision.rigidbody;
            if (!other) return;
            RagdollPart part = other.GetComponent<RagdollPart>();
            if (!part || !part.Owner || part.Kind == PartKind.Gear) return;
            RagdollPart hand = WeaponHold.FreeHandFor(part.Owner, this.Body.position);
            if (hand) this.PickUp(part.Owner, hand);
        }

        /// <summary>Puts this weapon into <paramref name="hand"/> of <paramref name="holder"/> (source WeaponPickup.Attach).</summary>
        public void PickUp(Ragdoll holder, RagdollPart hand)
        {
            if (this.IsHeld || !holder || !hand) return;
            this.Hold.Attach(holder, hand);
            if (!this.IsHeld) return;
            this._targetCache.Clear();
            PickupCount++;
            if (WeaponSystem.Instance) WeaponSystem.Instance.PlayClip(this.equipClips, this.equipVolume);
            this.OnPickedUp();
        }

        protected virtual void OnPickedUp()
        {
        }

        /// <summary>Drops it loose (idempotent).</summary>
        public void Release()
        {
            if (!this.IsHeld) return;
            this.Hold.Release(true);
            this.OnReleased();
        }

        protected virtual void OnReleased()
        {
        }

        /// <summary>Drops every weapon held anywhere under <paramref name="characterRoot"/>; CharacterSystem.Release
        /// runs it before a character is pooled or destroyed.</summary>
        public static void ReleaseAll(GameObject characterRoot)
        {
            if (!characterRoot) return;
            WeaponBody[] weapons = characterRoot.GetComponentsInChildren<WeaponBody>(true);
            for (int i = 0; i < weapons.Length; i++)
            {
                if (weapons[i]) weapons[i].Release();
            }
        }

        // ------------------------------------------------------------------ ticks (WeaponSystem)

        /// <summary>One FixedUpdate: follow (or drop) the hand, then the weapon's own behaviour.</summary>
        public void Tick(float now, float deltaTime)
        {
            this.EnsureInitialized();
            if (this.IsHeld)
            {
                if (!this.Hold.HolderAlive) this.Release();
                else this.Hold.Sync();
            }
            this.OnTick(now, deltaTime);
        }

        public void LateTick()
        {
            if (this.IsHeld) this.Hold.LateSync();
        }

        protected abstract void OnTick(float now, float deltaTime);

        // ------------------------------------------------------------------ IGrabbable

        /// <summary>A weapon in a hand redirects the drag to that hand (source BeginGrab: AttachedHand ?? Body).</summary>
        public Rigidbody2D DragTarget
        {
            get
            {
                RagdollPart hand = this.HoldingHand;
                return hand && hand.Rigidbody ? hand.Rigidbody : this.Body;
            }
        }

        public float DragProxyMassScale => 1f / ReferenceScale.MassRatio;

        public void BeginGrab() => this._grabCount++;

        public void EndGrab() => this._grabCount = Mathf.Max(0, this._grabCount - 1);

        // ------------------------------------------------------------------ IDespawnHandler

        /// <summary>The holder (or the weapon itself) is erased / reset: leave the hand first.</summary>
        public void OnDespawning() => this.Release();

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => PickupCount = 0;

#if UNITY_EDITOR
        /// <summary>Editor-only: N99WeaponSetup writes the pickup sound the source kept in an AudioEntry.</summary>
        public void EditorConfigureEquipSound(AudioClip[] clips, float volume)
        {
            this.equipClips = clips ?? new AudioClip[0];
            this.equipVolume = volume;
        }
#endif
    }
}
