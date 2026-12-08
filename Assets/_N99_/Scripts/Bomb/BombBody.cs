using System;
using _Project.Scripts.World;
using Sandbox.Interaction;
using Sandbox.Ragdoll;
using UnityEngine;
using Random = UnityEngine.Random;

namespace _Project.Scripts.Bomb
{
    /// <summary>
    /// One placed bomb (source class name, script GUID and serialized field names kept so the copied
    /// Bomb_Grenade/TNT/Mine/Atomic prefabs keep their tuning). Source fields this port does not use (motion
    /// curves, hit points, damage area, analytics) stay serialized and are ignored; the source's AudioEntry /
    /// VfxEffect / BombSystem references are replaced by plain clip / prefab fields written by the editor setup
    /// step (N99BombSetup).
    ///
    /// Triggers, as the source resolves them (BombTriggerPlan):
    /// - Timer mode (TNT): goes off <see cref="selfDetonateSeconds"/> after it is placed, held or not, contacts ignored.
    /// - Contact + Impact (Grenade, Atomic): a contact with an <see cref="impactSurfaces"/> layer, or one whose impulse
    ///   reaches <see cref="impactImpulse"/>, starts the fuse - never while the player holds it.
    /// - Contact + ContactTrip (Mine): arms on its first landing on an <see cref="armingSurfaces"/> layer, then a
    ///   contact with any other surface starts the fuse.
    /// The fuse runs <see cref="fuseSeconds"/> (0 = now), then the bomb is queued on <see cref="BlastQueue"/>, which
    /// detonates it once (<see cref="Detonate"/>) - so a chain reaction is iterative, never recursive.
    /// </summary>
    [RequireComponent(typeof(Rigidbody2D))]
    public class BombBody : MonoBehaviour, IGrabbable, IDespawnHandler, IBlastDetonatable
    {
        [Header("Motion (source; only spawnSpinDegrees is used)")]
        [SerializeField] private BombMotionKind motionKind = BombMotionKind.FreeFall;
        [SerializeField] private float launchDelaySeconds;
        [SerializeField] private float launchSpeed = 6f;
        [SerializeField] private Vector2 launchDirection = Vector2.down;
        [SerializeField] private float arcMinAngleDegrees = 5f;
        [SerializeField] private float arcMaxAngleDegrees = 10f;
        [SerializeField] private float arcSpeedJitter = 0.2f;
        [SerializeField] private float arcCurveAcceleration = 20f;
        [Tooltip("A placed bomb starts spinning at a random rate up to this many degrees per second either way.")]
        [SerializeField] private float spawnSpinDegrees;
        [SerializeField] private float graphicForwardOffsetDegrees;

        [Header("Triggers")]
        [SerializeField] private BombDetonationMode detonationMode = BombDetonationMode.Contact;
        [SerializeField] private BombTriggers triggers = BombTriggers.Impact;
        [Tooltip("Master gate for the timer and contact triggers.")]
        [SerializeField] private bool canExplode = true;
        [Tooltip("Layers whose contact alone detonates this bomb (Impact).")]
        [SerializeField] private LayerMask impactSurfaces = ~0;
        [Tooltip("Layers whose contact arms this bomb harmlessly the first time (ContactTrip).")]
        [SerializeField] private LayerMask armingSurfaces;
        [Tooltip("A contact at least this hard (N*s) detonates on any surface; 0 = off.")]
        [SerializeField] private float impactImpulse;
        [SerializeField] private bool detonateWhileHeld;
        [Tooltip("Timer mode: seconds from placement to the blast.")]
        [SerializeField] private float selfDetonateSeconds = 3f;
        [SerializeField] private float maximumFuseSeconds;

        [Header("Hit points (source; not used)")]
        [SerializeField] private int maxHp = 20;
        [SerializeField] private bool acceptsProjectileDamage = true;
        [Tooltip("Whether another bomb's (non-atomic) blast chains this bomb.")]
        [SerializeField] private bool acceptsExplosionDamage = true;
        [SerializeField] private bool vanishesWhenChained;
        [SerializeField] private bool acceptsMeleeDamage = true;
        [Tooltip("Whether an atomic blast chains this bomb.")]
        [SerializeField] private bool acceptsAtomicDamage = true;
        [SerializeField] private bool collidesWithRicochet = true;

        [Header("Blast")]
        [SerializeField] private bool isAtomic;
        [Tooltip("Seconds from the trigger to the blast (not used by the Timer).")]
        [SerializeField] private float fuseSeconds;
        [Tooltip("Tile radius (m).")]
        [SerializeField] private float blastRadius = 2.5f;
        [Tooltip("Radius for characters, props, bombs and other bodies (m); 0 = blastRadius.")]
        [SerializeField] private float actorBlastRadius;
        [Tooltip("Flat damage (source scale) to every part inside the damageArea box.")]
        [SerializeField] private int damage = 100;
        [Tooltip("Damage box in 0.64 cells centred on the blast's cell; (0,0)/(1,1) = only the part at the blast point.")]
        [SerializeField] private Vector2Int damageArea = Vector2Int.zero;
        [SerializeField] private bool damagesTiles = true;
        [SerializeField] private bool damagesActors = true;
        [SerializeField] private bool affectsBreakables = true;
        [Tooltip("Layers the blast searches.")]
        [SerializeField] private LayerMask damageLayers = ~0;
        [Tooltip("Outward impulse (N*s) at the centre, falling off linearly to 0 at the actor radius.")]
        [SerializeField] private float knockbackImpulse = 4f;

        [Header("Presentation")]
        [Tooltip("Played at the blast point (source explosionEffect).")]
        [SerializeField] private GameObject explosionVfx;
        [SerializeField] private float vfxLifetime = 3f;
        [Tooltip("One picked at random per blast (source explodeSound clips).")]
        [SerializeField] private AudioClip[] explodeClips = new AudioClip[0];
        [SerializeField] private float explodeVolume = 0.6f;
        [Tooltip("Played from the bomb when it is placed (source spawnSounds start cue); stops with the bomb.")]
        [SerializeField] private AudioClip startClip;
        [SerializeField] private float startVolume = 1f;
        [Tooltip("Played when a trigger starts the fuse (source fuseStartSound, the mine chirp).")]
        [SerializeField] private AudioClip fuseStartClip;
        [SerializeField] private float fuseStartVolume = 1f;

        [Header("Wiring")]
        [Tooltip("Child holding the visible sprite.")]
        [SerializeField] private Transform graphic;
        [SerializeField] private float cameraShakeMagnitude = 0.2f;
        [SerializeField] private string analyticsId;

        /// <summary>Camera shake of every blast (brief values).</summary>
        public const float ShakeSeconds = 0.25f;
        public const float ShakeMagnitude = 0.15f;

        /// <summary>Raised after a bomb's blast is resolved: the bomb (being destroyed) and the blast centre.</summary>
        public static event Action<BombBody, Vector2> Detonated;

        /// <summary>Blasts resolved since load (diagnostics / play checks).</summary>
        public static int DetonationCount { get; private set; }

        /// <summary>A chain going off in one frame spawns at most this many explosion effects (blasts stay uncapped).</summary>
        public const int MaxVfxPerFrame = 3;

        /// <summary>Explosion effects spawned since load (diagnostics / play checks).</summary>
        public static int VfxSpawnCount { get; private set; }

        private static AudioSource s_blastAudio;
        private static int s_lastBlastSoundFrame = -1;
        private static int s_vfxFrame = -1;
        private static int s_vfxThisFrame;

        private Rigidbody2D _body;
        private Collider2D[] _colliders;
        private SpriteRenderer[] _renderers;
        private BombFrameBlink _blink;
        private BombTriggeredFrame _triggeredFrame;
        private AudioSource _ownAudio;
        private readonly BombContactArming _arming = new BombContactArming();
        private bool _initialized;
        private bool _armed;
        private BombPhase _phase = BombPhase.Armed;
        private float _timer;
        private float _fuseRemaining;
        private int _grabCount;
        private Vector2 _lastVelocity;

        public BombPhase Phase => this._phase;
        public bool IsHeld => this._grabCount > 0;
        public bool IsAtomic => this.isAtomic;
        public bool UsesTimer => this.detonationMode == BombDetonationMode.Timer;
        public bool UsesImpact => !this.UsesTimer && (this.triggers & BombTriggers.Impact) != 0;
        public bool UsesContactTrip => !this.UsesTimer && (this.triggers & BombTriggers.ContactTrip) != 0;
        public bool IsContactArmed => this._arming.IsArmed;
        public float SelfDetonateSeconds => this.selfDetonateSeconds;
        public float FuseSeconds => this.fuseSeconds;
        public float BlastRadius => this.blastRadius;
        public float ActorBlastRadius => this.actorBlastRadius > 0f ? this.actorBlastRadius : this.blastRadius;
        public int Damage => this.damage;
        public Vector2Int DamageArea => this.damageArea;
        public bool DamagesTiles => this.damagesTiles;
        public bool DamagesActors => this.damagesActors;
        public bool AffectsBreakables => this.affectsBreakables;
        public LayerMask DamageLayers => this.damageLayers;
        public float KnockbackImpulse => this.knockbackImpulse;
        public GameObject ExplosionVfx => this.explosionVfx;
        public Rigidbody2D Body
        {
            get
            {
                this.EnsureInitialized();
                return this._body;
            }
        }

        private void Awake() => this.EnsureInitialized();

        private void EnsureInitialized()
        {
            if (this._initialized) return;
            this._initialized = true;
            this._body = this.GetComponent<Rigidbody2D>();
            this._colliders = this.GetComponentsInChildren<Collider2D>(true);
            this._renderers = this.GetComponentsInChildren<SpriteRenderer>(true);
            this._blink = this.GetComponent<BombFrameBlink>();
            this._triggeredFrame = this.GetComponent<BombTriggeredFrame>();
        }

        private void Start() => this.Arm();

        /// <summary>Goes live: starts the Timer / arms the contact triggers, spin and the start cue. Once.</summary>
        public void Arm()
        {
            this.EnsureInitialized();
            if (this._armed) return;
            this._armed = true;
            this._phase = BombPhase.Armed;
            this._timer = 0f;
            this._arming.Configure(this.armingSurfaces);
            if (this._blink) this._blink.OnBombArmed();

            if (this.spawnSpinDegrees > 0f && this._body)
                this._body.angularVelocity = -Random.Range(-this.spawnSpinDegrees, this.spawnSpinDegrees);

            if (this.startClip && Application.isPlaying)
            {
                this._ownAudio = this.gameObject.AddComponent<AudioSource>();
                this._ownAudio.playOnAwake = false;
                this._ownAudio.spatialBlend = 0f;
                this._ownAudio.clip = this.startClip;
                this._ownAudio.volume = this.startVolume;
                this._ownAudio.Play();
            }
        }

        private void Update() => this.Advance(Time.deltaTime);

        /// <summary>One tick of the fuse (public so play checks and tests can drive it).</summary>
        public void Advance(float deltaTime)
        {
            if (!this._armed || this._phase == BombPhase.Spent || this._phase == BombPhase.Queued) return;
            if (this._blink) this._blink.OnBombAdvanced(deltaTime);

            if (this.UsesTimer)
            {
                this._timer += deltaTime;
                if (this.canExplode && this._timer >= this.selfDetonateSeconds) this.QueueBlast();
                return;
            }

            if (this._phase == BombPhase.Fusing)
            {
                this._fuseRemaining -= deltaTime;
                if (this._fuseRemaining <= 0f) this.QueueBlast();
                return;
            }

            if (this.maximumFuseSeconds > 0f)
            {
                this._timer += deltaTime;
                if (this._timer >= this.maximumFuseSeconds) this.StartFuse();
            }
        }

        private void FixedUpdate()
        {
            if (this._body) this._lastVelocity = this._body.linearVelocity;
        }

        // Enter only, as the source: a mine resting on the floor must not re-evaluate that contact forever.
        private void OnCollisionEnter2D(Collision2D collision)
        {
            Collider2D other = collision.collider;
            if (!other) return;
            // Impulse the contact took out of this body, from velocities alone (Luna has no contact impulses).
            float impulse = this._body ? this._body.mass * (this._lastVelocity - this._body.linearVelocity).magnitude : 0f;
            Rigidbody2D otherBody = other.attachedRigidbody;
            int surfaceId = otherBody ? otherBody.GetInstanceID() : other.GetInstanceID();
            this.EvaluateContact(other.gameObject.layer, impulse, surfaceId);
        }

        /// <summary>Both contact triggers, in the source order (ContactTrip first, then Impact).</summary>
        public void EvaluateContact(int otherLayer, float impulse, int otherSurfaceId)
        {
            this.EnsureInitialized();
            if (!this._armed || this._phase != BombPhase.Armed) return;
            if (!this.UsesImpact && !this.UsesContactTrip) return;
            bool held = this.IsHeld;

            if (this.UsesContactTrip && !(held && !this.detonateWhileHeld))
            {
                if (this._arming.RegisterContact(otherLayer, otherSurfaceId) == BombContactVerdict.Detonate) this.StartFuse();
            }

            if (!this.UsesImpact || this._phase != BombPhase.Armed) return;
            bool surfaceMatches = ((1 << otherLayer) & this.impactSurfaces.value) != 0;
            if (BombRules.ImpactShouldDetonate(surfaceMatches, impulse, this.impactImpulse, held, this.detonateWhileHeld))
                this.StartFuse();
        }

        private void StartFuse()
        {
            if (this._phase != BombPhase.Armed || !this.canExplode) return;
            this._phase = BombPhase.Fusing;
            this._fuseRemaining = this.fuseSeconds;
            if (this._triggeredFrame) this._triggeredFrame.OnBombTriggered();
            if (this.fuseStartClip) PlayBlastAudio(this.fuseStartClip, this.fuseStartVolume, false);
            if (this._fuseRemaining <= 0f) this.QueueBlast();
        }

        private void QueueBlast()
        {
            if (this._phase == BombPhase.Spent || this._phase == BombPhase.Queued) return;
            this._phase = BombPhase.Queued;
            BlastQueue.Enqueue(this);
        }

        /// <summary>Whether <paramref name="source"/>'s blast sets this bomb off (queued, never recursive).</summary>
        public bool IsChainedBy(BombBody source)
        {
            if (!this || this._phase == BombPhase.Spent) return false;
            bool atomic = source && source.isAtomic;
            return atomic ? this.acceptsAtomicDamage : this.acceptsExplosionDamage;
        }

        /// <summary>Queues this bomb for <see cref="BlastQueue"/> because another blast reached it.</summary>
        public void Chain()
        {
            if (!this._armed) this.Arm();
            this.QueueBlast();
        }

        /// <summary>
        /// IBlastDetonatable, called only by <see cref="BlastQueue.ProcessAll"/>: the bomb goes Spent first (its
        /// collider off, so neither its own nor a neighbour's overlap sees it again), then the blast is resolved,
        /// then VFX + sound + camera shake, then the bomb is destroyed. False if it was already spent or gone.
        /// </summary>
        public bool Detonate()
        {
            if (!this || this._phase == BombPhase.Spent) return false;
            this.EnsureInitialized();
            Vector2 centre = this._body ? this._body.position : (Vector2)this.transform.position;
            this.MarkSpent();
            PlacedObjects.Unregister(this.gameObject);

            BombBlast.Apply(centre, this);
            this.PlayBlastPresentation(centre);
            DetonationCount++;

            Action<BombBody, Vector2> handler = Detonated;
            if (handler != null) handler(this, centre);

            this.gameObject.SetActive(false);
            if (Application.isPlaying) Destroy(this.gameObject);
            else DestroyImmediate(this.gameObject);
            return true;
        }

        private void MarkSpent()
        {
            this._phase = BombPhase.Spent;
            if (this._body) this._body.simulated = false;
            for (int i = 0; i < this._colliders.Length; i++)
                if (this._colliders[i]) this._colliders[i].enabled = false;
            for (int i = 0; i < this._renderers.Length; i++)
                if (this._renderers[i]) this._renderers[i].enabled = false;
            if (this._ownAudio) this._ownAudio.Stop();
        }

        private void PlayBlastPresentation(Vector2 centre)
        {
            if (!Application.isPlaying) return;

            if (this.explosionVfx && TryTakeVfxSlot())
            {
                GameObject fx = Instantiate(this.explosionVfx, new Vector3(centre.x, centre.y, 0f), Quaternion.identity);
                fx.SetActive(true);
                ParticleSystem[] systems = fx.GetComponentsInChildren<ParticleSystem>(true);
                for (int i = 0; i < systems.Length; i++) systems[i].Play(false);
                Destroy(fx, this.vfxLifetime);
            }

            if (this.explodeClips != null && this.explodeClips.Length > 0)
            {
                AudioClip clip = this.explodeClips[Random.Range(0, this.explodeClips.Length)];
                // A chain going off in one frame is heard as one blast, not ten stacked at full volume.
                if (clip) PlayBlastAudio(clip, this.explodeVolume, true);
            }

            CameraShake.Shake(ShakeSeconds, ShakeMagnitude);
        }

        private static bool TryTakeVfxSlot()
        {
            if (s_vfxFrame != Time.frameCount)
            {
                s_vfxFrame = Time.frameCount;
                s_vfxThisFrame = 0;
            }
            if (s_vfxThisFrame >= MaxVfxPerFrame) return false;
            s_vfxThisFrame++;
            VfxSpawnCount++;
            return true;
        }

        private static void PlayBlastAudio(AudioClip clip, float volume, bool oncePerFrame)
        {
            if (!clip || !Application.isPlaying) return;
            if (oncePerFrame)
            {
                if (s_lastBlastSoundFrame == Time.frameCount) return;
                s_lastBlastSoundFrame = Time.frameCount;
            }

            if (!s_blastAudio)
            {
                var go = new GameObject("BombAudio");
                s_blastAudio = go.AddComponent<AudioSource>();
                s_blastAudio.playOnAwake = false;
                s_blastAudio.spatialBlend = 0f;
            }

            s_blastAudio.PlayOneShot(clip, volume);
        }

        // ---------- IGrabbable ----------

        /// <summary>The bomb is its own drag target; null once spent so a live drag lets go.</summary>
        public Rigidbody2D DragTarget
        {
            get
            {
                this.EnsureInitialized();
                return this._phase == BombPhase.Spent ? null : this._body;
            }
        }

        /// <summary>Reference-mass body, like a weapon or prop: shed the character mass ratio.</summary>
        public float DragProxyMassScale => 1f / ReferenceScale.MassRatio;

        public void BeginGrab() => this._grabCount++;

        public void EndGrab() => this._grabCount = Mathf.Max(0, this._grabCount - 1);

        // ---------- IDespawnHandler ----------

        /// <summary>Erase / Reset: a bomb removed mid-fuse never goes off later.</summary>
        public void OnDespawning()
        {
            this.EnsureInitialized();
            BlastQueue.Remove(this);
            this.MarkSpent();
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            Detonated = null;
            DetonationCount = 0;
            s_blastAudio = null;
            s_lastBlastSoundFrame = -1;
            s_vfxFrame = -1;
            s_vfxThisFrame = 0;
            VfxSpawnCount = 0;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only: the setup step writes the presentation the source kept in AudioEntry / VfxEffect.</summary>
        public void EditorConfigurePresentation(GameObject vfx, float lifetime, AudioClip[] explode, float explodeVol,
                                                AudioClip start, float startVol, AudioClip fuseStart, float fuseStartVol)
        {
            this.explosionVfx = vfx;
            this.vfxLifetime = lifetime;
            this.explodeClips = explode ?? new AudioClip[0];
            this.explodeVolume = explodeVol;
            this.startClip = start;
            this.startVolume = startVol;
            this.fuseStartClip = fuseStart;
            this.fuseStartVolume = fuseStartVol;
        }
#endif
    }
}
