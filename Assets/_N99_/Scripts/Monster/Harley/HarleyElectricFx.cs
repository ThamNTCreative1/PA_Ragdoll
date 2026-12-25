using _Project.Scripts.Combat.Core;
using Sandbox.Monster.Harley.Core;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Doctor Harley's electric effects driver (Tech Spec sections 2, 7 and 8): ambient arcs between his four batteries,
    /// the wind-up aura, the expressives (inward sparks, a glint on the head lamp, crouch and release dust, the hand's
    /// smear), the Chain Arc's bolt, Static Body's frame sparks and zap, the hit burst, the Pulse's burst, the Tether's
    /// beam, the Sky Strike's floor warning, lightning and floor blast, and the full-charge glow on his back. It draws
    /// from assets the artist
    /// authored and owns no rule: it reads the host's timeline and charge, and reacts to <see cref="HarleyElectricEvents"/>
    /// cues.
    /// <para>
    /// Everything is pooled and allocation-free per frame. Four <see cref="LineRenderer"/> bolts are shared by the
    /// ambient arcs, the chain and the zap, so a chain or zap that needs a line takes one from an ambient arc. Bolts and
    /// the two spark systems live under a per-Harley container outside the Harley root, because they draw above every
    /// character's sorting group; the aura, dust and smear are children of the rig. Bolt shape comes from a seeded
    /// <see cref="DeterministicRandom"/>; per-instance shader values go through <see cref="MaterialPropertyBlock"/>s. The
    /// Tether and the Sky Strike's storm and column are leaf renderers this driver feeds every <c>LateUpdate</c> from what
    /// the executors tell it. The hit, Pulse, Sky Strike floor and full-charge pictures are authored particle prefabs,
    /// played through <see cref="HarleyVfxShot"/>s and scaled to the reach they show. The tether has three lines of its
    /// own and never takes one of the pool of four.
    /// Not built outside Play Mode, so the editor harness neither spawns nor draws any of it.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class HarleyElectricFx : MonoBehaviour
    {
        private enum BoltKind
        {
            Ambient,
            Chain,
            Zap,
        }

        private sealed class Bolt
        {
            public const int MaxPoints = 64;
            public const int MaxAnchors = 6;

            public LineRenderer Line;
            public MaterialPropertyBlock Block;
            public readonly Vector3[] Points = new Vector3[MaxPoints];
            public readonly float[] Jitter = new float[MaxPoints];
            public readonly Vector2[] Anchors = new Vector2[MaxAnchors];
            public int AnchorCount;
            public Transform LiveFrom;
            public Transform LiveTo;
            public BoltKind Kind;
            public bool IsActive;
            public float Age;
            public float Life;
            public float RevealSeconds;
            // Seconds after activation before the bolt shows: a chain's later hops wait for the earlier ones.
            public float Delay;
            // Age at which the bolt dims to the chain's trail level, so the newest hop is the brightest.
            public float DimAt;
            public float FadeSeconds;
            public float Intensity;
            public float RerollLeft;
            public float Seed;
        }

        private const int BoltCount = 4;
        // Storm height above the zone when there is no camera to read the top of the view from, units.
        private const float SkyFallbackHeight = 5f;
        private const float PointSpacing = 0.16f;
        private const float JitterAmplitude = 0.13f;
        private const float JitterRerollSeconds = 0.04f;
        private const float AmbientLife = 0.1f;
        private const float AmbientIntensity = 0.8f;
        private const float ChainIntensity = 2.8f;
        // A hop the next one has left behind stays lit at this share, so the path the chain took stays readable.
        private const float ChainTrailShare = 0.45f;
        private const float ChainDimSeconds = 0.08f;
        // The whole path stays on screen this long after the last hop lands, then fades over the fade time.
        private const float ChainHoldSeconds = 0.18f;
        private const float ChainFadeSeconds = 0.15f;
        private const float ZapLife = 0.12f;
        private const float ZapReveal = 0.05f;
        private const float ZapIntensity = 2f;
        private const float MaxArcDebt = 2f;
        private const float FxTimeWrap = 60f;
        private const float AuraNormalIntensity = 1f;
        private const float AuraTrembleIntensity = 1.3f;
        private const float InwardSparksPerSecond = 40f;
        private const float InwardSparkLife = 0.35f;
        private const float InwardSparkSize = 0.35f;
        // How far outside the aura's edge an inward spark starts, units at body scale 1.
        private const float InwardSparkReachMin = 0.4f;
        private const float InwardSparkReachMax = 0.9f;
        // Hits that can play at once: a chain lands on up to four victims in quick succession.
        private const int HitShotCount = 4;
        // The hit picture plays at this fraction of its authored size (GD, 2026-12-11: smaller).
        private const float HitScale = 0.6f;
        // The reach each remade picture was authored at, units: it plays at the live reach over this.
        private const float PulseAuthoredRadius = 5.52f;
        private const float SkyAuthoredRadius = 1.748f;
        private const int StaticSparkBurst = 3;
        private const float StaticSparkLife = 0.18f;
        private const float StaticSparkSize = 0.5f;
        private const int DustBurst = 2;
        private const float DustLife = 0.7f;
        private const float DustSizeMin = 0.45f;
        private const float DustSizeMax = 0.6f;
        private const float DustDriftMin = 0.2f;
        private const float DustDriftMax = 0.6f;
        // Spawn touchdown dust: none below this landing strength, up to this many extra puffs per foot, and this
        // sideways speed at full strength (reference units per second).
        private const float LandingDustThreshold = 0.15f;
        private const int LandingDustExtra = 4;
        private const float LandingDustSpread = 1.6f;
        private const float SmearSeconds = 0.15f;
        private const float GlintRiseSeconds = 0.2f;

        private static readonly int s_intensityId = Shader.PropertyToID("_Intensity");
        private static readonly int s_progressId = Shader.PropertyToID("_Progress");
        private static readonly int s_seedId = Shader.PropertyToID("_Seed");
        private static readonly int s_fxTimeId = Shader.PropertyToID("_FxTime");
        private static int s_instances;

        [SerializeField] private HarleyElectricAttack host;
        [SerializeField] private HarleyAuraShape aura;
        [SerializeField] private HarleyLight lamp;

        [Tooltip("The four back batteries the ambient arcs run between.")]
        [SerializeField] private Transform[] batteries = new Transform[0];

        [Tooltip("The feet, where the crouch and release dust rises.")]
        [SerializeField] private Transform[] feet = new Transform[0];

        [Tooltip("The casting hand's trail, a child of the hand.")]
        [SerializeField] private TrailRenderer smear;

        [Tooltip("The dust puffs, a child of the root.")]
        [SerializeField] private ParticleSystem dust;

        [Header("Prefabs instantiated per Harley, outside the rig")]
        [SerializeField] private LineRenderer boltPrefab;
        [SerializeField] private ParticleSystem sparksPrefab;
        [SerializeField] private ParticleSystem staticSparksPrefab;
        [SerializeField] private HarleyTetherBeam tetherPrefab;

        [Tooltip("Only its storm and lightning column are used; the remade floor pictures replace its zone disc.")]
        [SerializeField] private HarleySkyStrike skyStrikePrefab;

        [Header("Remade particle pictures, instantiated per Harley")]
        [Tooltip("Played where an electric hit lands: a Hit cue and Static Body's zap.")]
        [SerializeField] private GameObject hitPrefab;

        [Tooltip("The Pulse's burst, centred on the chest and scaled to the Pulse's reach.")]
        [SerializeField] private GameObject pulsePrefab;

        [Tooltip("The Sky Strike's floor warning while the zone is marked.")]
        [SerializeField] private GameObject skyWarningPrefab;

        [Tooltip("The Sky Strike's floor blast when the lightning lands.")]
        [SerializeField] private GameObject skyBlastPrefab;

        // The two fields below keep their full-charge names: the VFX preview window reads them by name.
        [Tooltip("The battery glow, held on his back while he is powered, as strong as his charge.")]
        [SerializeField] private GameObject fullChargePrefab;

        [Tooltip("Where the battery glow sits, a child of the upper body so it follows and flips with him.")]
        [SerializeField] private Transform fullChargeAnchor;

        [Tooltip("How strong the battery glow is at an empty charge, as a share of its look at a full one.")]
        [Range(0f, 1f)]
        [SerializeField] private float emptyChargeGlow = 0.3f;

        private readonly Bolt[] _bolts = new Bolt[BoltCount];
        private readonly HarleyVfxShot[] _hits = new HarleyVfxShot[HitShotCount];
        private DeterministicRandom _random;
        private GameObject _container;
        private ParticleSystem _sparks;
        private ParticleSystem _staticSparks;
        private HarleyTetherBeam _tether;
        private HarleySkyStrike _sky;
        private HarleyVfxShot _pulse;
        private HarleyVfxShot _skyWarning;
        private HarleyVfxShot _skyBlast;
        private HarleyVfxShot _batteryGlow;
        private Camera _camera;
        private Transform _tetherHand;
        private Rigidbody2D _tetherVictim;
        private Vector2 _skyZone;
        private float _skyScale = 1f;
        private int _nextHit;
        private bool _isBatteryGlowShown;
        private bool _isTetherHeld;
        private bool _isTetherSnapping;
        private float _arcDebt;
        private float _inwardDebt;
        private float _smearLeft;
        private float _glint;
        // Every drawn size and spark speed against the reference rig's: the rig is drawn HarleySettings.bodyScale times
        // as big, so the bolts, sparks, dust and smear grow with it. Read once from the host.
        private float _size = 1f;
        private bool _isReady;
        private bool _isSubscribed;
        // The stance on the same rig, for the spawn touchdown's dust. Found once in Prepare; null leaves the dust out.
        private HarleyStance _stance;

        /// <summary>The bolts currently drawing. Diagnostics and tests.</summary>
        public int ActiveBoltCount
        {
            get
            {
                int count = 0;
                for (int i = 0; i < BoltCount; i++)
                {
                    if ((this._bolts[i] != null) && this._bolts[i].IsActive) count++;
                }

                return count;
            }
        }

        // WebGL links particle shaders on the first draw. Render one particle per system
        // behind the opaque background during loading, independently of the live rig.
        public void WarmSpawnEffects(GameObject spawnEffect, Camera view)
        {
            Vector3 centre = view.transform.position;
            centre.z = 0f;
            WarmParticles(spawnEffect, centre);
            WarmParticles(this.fullChargePrefab, centre);
            if (this.dust) WarmParticles(this.dust.gameObject, centre);
            if (this.sparksPrefab) WarmParticles(this.sparksPrefab.gameObject, centre);
            if (this.staticSparksPrefab) WarmParticles(this.staticSparksPrefab.gameObject, centre);
        }

        private void WarmParticles(GameObject prefab, Vector3 centre)
        {
            if (!prefab) return;
            GameObject copy = Instantiate(prefab, centre, Quaternion.identity);
            copy.transform.localScale = Vector3.one * 0.001f;
            foreach (ParticleSystemRenderer renderer in copy.GetComponentsInChildren<ParticleSystemRenderer>(true))
                renderer.sortingOrder = -1000;
            foreach (ParticleSystem system in copy.GetComponentsInChildren<ParticleSystem>(true))
                system.Emit(1);
            Destroy(copy, 0.15f);
        }

        private void OnEnable()
        {
            if (!this.Prepare()) return;

            this._container.SetActive(true);
            if (!this._isSubscribed)
            {
                HarleyElectricEvents.Cued += this.OnCued;
                if (this._stance) this._stance.SpawnLanded += this.OnSpawnLanded;
                this._isSubscribed = true;
            }
        }

        private void OnDisable()
        {
            if (this._isSubscribed)
            {
                HarleyElectricEvents.Cued -= this.OnCued;
                if (this._stance) this._stance.SpawnLanded -= this.OnSpawnLanded;
                this._isSubscribed = false;
            }

            this.ResetFx();
            if (this._container) this._container.SetActive(false);
        }

        private void OnDestroy()
        {
            if (!this._container) return;

            if (Application.isPlaying) Destroy(this._container);
            else DestroyImmediate(this._container);
        }

        /// <summary>A fresh spawn: every bolt, particle and glint cleared.</summary>
        public void ResetFx()
        {
            for (int i = 0; i < BoltCount; i++)
            {
                if (this._bolts[i] != null) this.Deactivate(this._bolts[i]);
            }

            if (this._sparks) this._sparks.Clear();
            if (this._staticSparks) this._staticSparks.Clear();
            if (this.dust) this.dust.Clear();
            if (this.smear)
            {
                this.smear.emitting = false;
                this.smear.Clear();
            }

            if (this.aura) this.aura.Hide();
            for (int i = 0; i < HitShotCount; i++)
            {
                this._hits[i]?.Stop(true);
            }

            this.HidePulse();
            this.HideTether();
            this.HideSky();
            this._batteryGlow?.Stop(true);
            this._isBatteryGlowShown = false;
            this._arcDebt = 0f;
            this._inwardDebt = 0f;
            this._smearLeft = 0f;
            this.SetGlint(0f);
        }

        /// <summary>
        /// The Chain Arc through <paramref name="count"/> points (the hand, then each victim), each hop following its two
        /// <paramref name="bones"/> while they live (the arm snaps forward and the victims are thrown): one bolt per hop, each
        /// running out from the last point to the next over <paramref name="hopSeconds"/>, starting as the one before it
        /// lands, so the eye follows the jump. A hop the next one has left dims to a trail; the whole path holds briefly
        /// after the last hop lands and fades together. The executor lands each hit as its hop arrives.
        /// </summary>
        public void ShowChain(Vector2[] points, Transform[] bones, int count, float hopSeconds)
        {
            if (!this._isReady || (count < 2)) return;

            int hops = Mathf.Min(count - 1, BoltCount);
            float hop = Mathf.Max(hopSeconds, ZapReveal);
            float life = (hop * hops) + ChainHoldSeconds + ChainFadeSeconds;
            for (int i = 0; i < hops; i++)
            {
                Bolt bolt = this.Acquire();
                bolt.Anchors[0] = points[i];
                bolt.Anchors[1] = points[i + 1];
                bolt.AnchorCount = 2;
                bolt.LiveFrom = bones[i];
                bolt.LiveTo = bones[i + 1];
                bool isLast = i == (hops - 1);
                this.Activate(bolt, BoltKind.Chain, life, hop, ChainIntensity, hop * i, isLast ? float.MaxValue : hop * (i + 2), ChainFadeSeconds);
            }
        }

        /// <summary>Static Body's short arc from <paramref name="from"/> to <paramref name="to"/>.</summary>
        public void ShowZap(Vector2 from, Vector2 to)
        {
            if (!this._isReady) return;

            Bolt bolt = this.Acquire();
            bolt.Anchors[0] = from;
            bolt.Anchors[1] = to;
            bolt.AnchorCount = 2;
            bolt.LiveFrom = null;
            bolt.LiveTo = null;
            this.Activate(bolt, BoltKind.Zap, ZapLife, ZapReveal, ZapIntensity);
        }

        /// <summary>
        /// Plays the Pulse's burst once at <paramref name="centre"/>, sized so its outer ring ends on
        /// <paramref name="reach"/>, the radius the damage grows to. It does not follow him afterwards.
        /// </summary>
        public void StartPulse(Vector2 centre, float reach)
        {
            if (!this._isReady) return;
            if (this._pulse == null) this._pulse = new HarleyVfxShot(Instantiate(this.pulsePrefab, this._container.transform));
            this._pulse.Play(centre, reach / PulseAuthoredRadius);
        }

        public void HidePulse()
        {
            this._pulse?.Stop(true);
        }

        /// <summary>Ties the beam from <paramref name="hand"/> to <paramref name="victimTorso"/>; both are followed until <see cref="EndTether"/>.</summary>
        public void BeginTether(Transform hand, Rigidbody2D victimTorso)
        {
            if (!this._isReady) return;

            if (!this._tether)
            {
                this._tether = Instantiate(this.tetherPrefab.gameObject, this._container.transform).GetComponent<HarleyTetherBeam>();
                this._tether.SetSize(this._size);
            }
            this._tetherHand = hand;
            this._tetherVictim = victimTorso;
            this._isTetherHeld = true;
            this._isTetherSnapping = false;
        }

        /// <summary>A damage tick: the beam flashes.</summary>
        public void PulseTether()
        {
            if (this._isTetherHeld) this._tether.Pulse();
        }

        /// <summary>The tether ended, by a break or by its length: the beam snaps and plays out.</summary>
        public void EndTether()
        {
            if (!this._isTetherHeld) return;

            this._isTetherHeld = false;
            if (this._tetherHand && this._tetherVictim)
            {
                this._tether.Snap(this._tetherHand.position, this._tetherVictim.position);
                this._isTetherSnapping = true;
                return;
            }

            this.HideTether();
        }

        /// <summary>The Sky Strike's zone is marked at <paramref name="zoneCentre"/> on the floor, for <paramref name="warningSeconds"/>.</summary>
        public void MarkSky(Vector2 zoneCentre, float radius, float warningSeconds)
        {
            if (!this._isReady) return;

            // The storm hangs from the top of the view; without a camera it sits a fixed height above the zone.
            float topY = this._camera ? this._camera.transform.position.y + this._camera.orthographicSize : zoneCentre.y + SkyFallbackHeight;
            this.PrepareSky();
            this._sky.Mark(zoneCentre, radius, warningSeconds, topY);
            this._skyZone = zoneCentre;
            this._skyScale = radius / SkyAuthoredRadius;
            this._skyWarning.Play(zoneCentre, this._skyScale);
        }

        /// <summary>The lightning strikes the marked zone.</summary>
        public void StrikeSky()
        {
            if (!this._isReady) return;

            if (!this._sky) return;
            if (this._skyBlast == null) this._skyBlast = new HarleyVfxShot(Instantiate(this.skyBlastPrefab, this._container.transform));
            this._sky.Strike();
            this._skyWarning.Stop(false);
            this._skyBlast.Play(this._skyZone, this._skyScale);
        }

        private void HideSky()
        {
            if (this._sky) this._sky.Hide();
            this._skyWarning?.Stop(true);
            this._skyBlast?.Stop(true);
        }

        private void HideTether()
        {
            this._isTetherHeld = false;
            this._isTetherSnapping = false;
            if (this._tether) this._tether.Hide();
        }

        // ---- Setup --------------------------------------------------------------------------------------------------

        // False when not ready: outside Play Mode, or after one logged error for an unassigned required reference.
        private bool Prepare()
        {
            if (this._isReady) return true;
            if (!Application.isPlaying) return false;

            bool hasOldPictures = this.boltPrefab && this.sparksPrefab && this.staticSparksPrefab && this.tetherPrefab && this.skyStrikePrefab;
            bool hasRemadePictures = this.hitPrefab && this.pulsePrefab && this.skyWarningPrefab && this.skyBlastPrefab && this.fullChargePrefab && this.fullChargeAnchor;
            if (!this.host || !hasOldPictures || !hasRemadePictures)
            {
                Debug.LogError("HarleyElectricFx needs its host, the bolt, sparks, static sparks, tether and sky strike prefabs, and the hit, pulse, sky warning, sky blast and full-charge pictures with their anchor assigned; effects are disabled.", this);
                this.enabled = false;
                return false;
            }

            this._random = new DeterministicRandom((uint)(1013 + (++s_instances * 7919)));
            this._stance = this.GetComponentInParent<HarleyStance>();
            this._size = this.host.BodyScale;
            this._container = new GameObject("HarleyElectricFx");
            for (int i = 0; i < BoltCount; i++)
            {
                LineRenderer line = Instantiate(this.boltPrefab.gameObject, this._container.transform).GetComponent<LineRenderer>();
                line.widthMultiplier *= this._size;
                line.enabled = false;
                this._bolts[i] = new Bolt { Line = line, Block = new MaterialPropertyBlock(), Seed = this._random.NextRange(0f, 100f) };
            }

            this._sparks = Instantiate(this.sparksPrefab.gameObject, this._container.transform).GetComponent<ParticleSystem>();
            this._staticSparks = Instantiate(this.staticSparksPrefab.gameObject, this._container.transform).GetComponent<ParticleSystem>();
            if (this.smear) this.smear.widthMultiplier *= this._size;
            this._batteryGlow = new HarleyVfxShot(PlaceOnAnchor(Instantiate(this.fullChargePrefab, this.fullChargeAnchor, false)));
            // Looked up once: the storm's height reads the view's top edge, never Camera.main per frame.
            this._camera = Camera.main;
            this._isReady = true;
            return true;
        }

        // Allocate attack pictures only when their move is used, then reuse them.
        private void PrepareSky()
        {
            if (this._sky) return;
            this._sky = Instantiate(this.skyStrikePrefab.gameObject, this._container.transform).GetComponent<HarleySkyStrike>();
            // The remade floor pictures replace the old zone disc; the storm and the column stay.
            HarleyFloorDisc oldFloor = this._sky.GetComponentInChildren<HarleyFloorDisc>(true);
            if (oldFloor) Destroy(oldFloor.gameObject);
            this._skyWarning = new HarleyVfxShot(Instantiate(this.skyWarningPrefab, this._container.transform));
        }

        // The full-charge picture's root keeps the offset it had on Harley's back when it was authored; the anchor already
        // marks that spot, so the offset is dropped to centre the glow on the anchor.
        public static GameObject PlaceOnAnchor(GameObject instance)
        {
            instance.transform.localPosition = Vector3.zero;
            return instance;
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            s_instances = 0;
        }

        // ---- Frame --------------------------------------------------------------------------------------------------

        private void LateUpdate()
        {
            if (!this._isReady || (this.host.Timeline == null)) return;

            float dt = Time.deltaTime;
            this.UpdateCharging(dt);
            this.UpdateSmear(dt);
            this.UpdateAmbient(dt);
            this.UpdateBatteryGlow();
            this.UpdateTether(dt);
            if (this._sky) this._sky.Tick(dt);
            for (int i = 0; i < BoltCount; i++)
            {
                if (this._bolts[i].IsActive) this.UpdateBolt(this._bolts[i], dt);
            }
        }

        // The battery glow is held on while he is powered and follows his charge, dim when a move has just spent it and
        // full again once it refills (GD, 2026-12-11); it starts and stops only when the power does.
        private void UpdateBatteryGlow()
        {
            bool isPowered = this.host.IsPowered && (this.host.Charge != null);
            if (isPowered) this._batteryGlow.SetStrength(Mathf.Lerp(this.emptyChargeGlow, 1f, this.host.Charge.Fraction));
            if (isPowered == this._isBatteryGlowShown) return;

            this._isBatteryGlowShown = isPowered;
            if (isPowered) this._batteryGlow.Restart();
            else this._batteryGlow.Stop(false);
        }

        // A held beam is drawn, a snapping one is played out; never both in one frame.
        private void UpdateTether(float dt)
        {
            if (this._isTetherHeld)
            {
                if (this._tetherHand && this._tetherVictim) this._tether.Hold(this._tetherHand.position, this._tetherVictim.position, dt);
                else this.HideTether();
                return;
            }

            if (!this._isTetherSnapping) return;

            this._tether.Tick(dt);
            if (!this._tether.IsSnapping) this._isTetherSnapping = false;
        }

        // The aura, the inward sparks and the lamp glint run only through the wind-up and the tremble.
        private void UpdateCharging(float dt)
        {
            MovePhase phase = this.host.Timeline.Phase;
            bool isCharging = (phase == MovePhase.WindUp) || (phase == MovePhase.Tremble);
            if (!isCharging)
            {
                if (this.aura) this.aura.Hide();
                this._inwardDebt = 0f;
                this.EaseGlint(0f, dt);
                return;
            }

            bool isTrembling = phase == MovePhase.Tremble;
            if (this.aura)
            {
                this.aura.Refresh(isTrembling ? AuraTrembleIntensity : AuraNormalIntensity, isTrembling ? 1f : this.host.Timeline.PhaseProgress);
                this.EmitInwardSparks(dt);
            }

            this.EaseGlint(1f, dt);
        }

        // Energy drawn into the chest: each spark starts outside the body, beyond a point on the aura's edge, and is
        // timed to reach the chest exactly as it dies, so the whole stream converges on one point.
        private void EmitInwardSparks(float dt)
        {
            this._inwardDebt = Mathf.Min(this._inwardDebt + (InwardSparksPerSecond * dt), MaxArcDebt * 4f);
            Vector2 centre = ((IElectricCaster)this.host).ChestPosition;
            while (this._inwardDebt >= 1f)
            {
                this._inwardDebt -= 1f;
                if (!this.aura.TryGetEdgePoint(this._random.NextUnit(), this._random.NextUnit(), this._random.NextUnit(), out Vector2 edge)) return;

                Vector2 outward = (edge - centre).normalized;
                Vector2 start = edge + (outward * (this._random.NextRange(InwardSparkReachMin, InwardSparkReachMax) * this._size));
                // EmitSpark scales velocity by body size; the distance already carries it.
                Vector2 velocity = (centre - start) / (InwardSparkLife * this._size);
                this.EmitSpark(this._sparks, start, velocity, InwardSparkLife, InwardSparkSize);
            }
        }

        private void EaseGlint(float target, float dt)
        {
            this.SetGlint(Mathf.MoveTowards(this._glint, target, dt / GlintRiseSeconds));
        }

        private void SetGlint(float amount)
        {
            if (Mathf.Approximately(this._glint, amount)) return;

            this._glint = amount;
            if (this.lamp) this.lamp.SetGlint(amount);
        }

        private void UpdateSmear(float dt)
        {
            if (!this.smear || (this._smearLeft <= 0f)) return;

            this._smearLeft -= dt;
            if (this._smearLeft <= 0f) this.smear.emitting = false;
        }

        // Ambient arcs run between two batteries at the battery's idle rate, only while he is powered, and only into a
        // free line: they never take one from a chain or a zap.
        private void UpdateAmbient(float dt)
        {
            if (!this.host.IsPowered || (this.batteries.Length < 2) || (this.host.Charge == null)) return;

            this._arcDebt = Mathf.Min(this._arcDebt + (this.host.Charge.IdleArcRate * dt), MaxArcDebt);
            if (this._arcDebt < 1f) return;

            Bolt bolt = this.FindFree();
            if (bolt == null) return;

            this._arcDebt -= 1f;
            int first = (int)(this._random.NextUnit() * this.batteries.Length) % this.batteries.Length;
            int second = (first + 1 + ((int)(this._random.NextUnit() * (this.batteries.Length - 1)) % (this.batteries.Length - 1))) % this.batteries.Length;
            bolt.LiveFrom = this.batteries[first];
            bolt.LiveTo = this.batteries[second];
            bolt.AnchorCount = 2;
            this.Activate(bolt, BoltKind.Ambient, AmbientLife, 0f, AmbientIntensity);
        }

        // ---- Bolts --------------------------------------------------------------------------------------------------

        private Bolt FindFree()
        {
            for (int i = 0; i < BoltCount; i++)
            {
                if (!this._bolts[i].IsActive) return this._bolts[i];
            }

            return null;
        }

        // A free line, else the oldest ambient arc, else the oldest line of any kind.
        private Bolt Acquire()
        {
            Bolt free = this.FindFree();
            if (free != null) return free;

            Bolt oldestAmbient = null;
            Bolt oldest = this._bolts[0];
            for (int i = 0; i < BoltCount; i++)
            {
                Bolt candidate = this._bolts[i];
                if (candidate.Age > oldest.Age) oldest = candidate;
                if ((candidate.Kind == BoltKind.Ambient) && ((oldestAmbient == null) || (candidate.Age > oldestAmbient.Age))) oldestAmbient = candidate;
            }

            return oldestAmbient ?? oldest;
        }

        private void Activate(Bolt bolt, BoltKind kind, float life, float revealSeconds, float intensity)
        {
            this.Activate(bolt, kind, life, revealSeconds, intensity, 0f, float.MaxValue, life * 0.5f);
        }

        private void Activate(Bolt bolt, BoltKind kind, float life, float revealSeconds, float intensity, float delay, float dimAt, float fadeSeconds)
        {
            bolt.Kind = kind;
            bolt.IsActive = true;
            bolt.Age = 0f;
            bolt.Life = life;
            bolt.RevealSeconds = revealSeconds;
            bolt.Delay = delay;
            bolt.DimAt = dimAt;
            bolt.FadeSeconds = Mathf.Max(fadeSeconds, 0.0001f);
            bolt.Intensity = intensity;
            bolt.RerollLeft = 0f;
            bolt.Line.enabled = true;
            this.UpdateBolt(bolt, 0f);
        }

        private void Deactivate(Bolt bolt)
        {
            bolt.IsActive = false;
            if (bolt.Line) bolt.Line.enabled = false;
        }

        private void UpdateBolt(Bolt bolt, float dt)
        {
            bolt.Age += dt;
            if (bolt.Age >= bolt.Life)
            {
                this.Deactivate(bolt);
                return;
            }

            bolt.RerollLeft -= dt;
            if (bolt.RerollLeft <= 0f)
            {
                bolt.RerollLeft = JitterRerollSeconds;
                this.RerollJitter(bolt);
            }

            if (bolt.LiveFrom && bolt.LiveTo)
            {
                bolt.Anchors[0] = bolt.LiveFrom.position;
                bolt.Anchors[1] = bolt.LiveTo.position;
            }

            float shown = bolt.Age - bolt.Delay;
            bolt.Line.enabled = shown >= 0f;
            if (shown < 0f) return;

            int count = BuildPolyline(bolt, this._size);
            bolt.Line.positionCount = count;
            bolt.Line.SetPositions(bolt.Points);
            float fade = 1f - Mathf.Clamp01((bolt.Age - (bolt.Life - bolt.FadeSeconds)) / bolt.FadeSeconds);
            float dim = Mathf.Lerp(1f, ChainTrailShare, Mathf.Clamp01((bolt.Age - bolt.DimAt) / ChainDimSeconds));
            float progress = (bolt.RevealSeconds <= 0f) ? 1f : Mathf.Clamp01(shown / bolt.RevealSeconds);
            bolt.Block.SetFloat(s_intensityId, bolt.Intensity * fade * dim);
            bolt.Block.SetFloat(s_progressId, progress);
            bolt.Block.SetFloat(s_seedId, bolt.Seed);
            bolt.Block.SetFloat(s_fxTimeId, Time.time % FxTimeWrap);
            bolt.Line.SetPropertyBlock(bolt.Block);
        }

        private void RerollJitter(Bolt bolt)
        {
            for (int i = 0; i < Bolt.MaxPoints; i++)
            {
                bolt.Jitter[i] = this._random.NextRange(-1f, 1f) * JitterAmplitude * this._size;
            }
        }

        // One point per PointSpacing along the anchors, pushed sideways by the jitter and tapered to nothing at both ends.
        // The anchors themselves stay exact so a bolt always meets what it joins. O(points).
        private static int BuildPolyline(Bolt bolt, float size)
        {
            float length = 0f;
            for (int a = 1; a < bolt.AnchorCount; a++)
            {
                length += Vector2.Distance(bolt.Anchors[a - 1], bolt.Anchors[a]);
            }

            float spacing = Mathf.Max(PointSpacing * size, length / (Bolt.MaxPoints - bolt.AnchorCount));
            int count = 0;
            float travelled = 0f;
            for (int a = 1; a < bolt.AnchorCount; a++)
            {
                Vector2 from = bolt.Anchors[a - 1];
                Vector2 to = bolt.Anchors[a];
                Vector2 along = to - from;
                float segment = along.magnitude;
                Vector2 normal = (segment > 0f) ? new Vector2(-along.y, along.x) / segment : Vector2.up;
                int steps = Mathf.Max(1, Mathf.CeilToInt(segment / spacing));
                for (int s = 0; s < steps; s++)
                {
                    float t = (float)s / steps;
                    float overall = (length > 0f) ? (travelled + (segment * t)) / length : 0f;
                    float taper = Mathf.Clamp01(Mathf.Min(overall, 1f - overall) * 6f);
                    bool isAnchor = s == 0;
                    Vector2 point = Vector2.Lerp(from, to, t) + (normal * (isAnchor ? 0f : bolt.Jitter[count] * taper));
                    bolt.Points[count++] = point;
                }

                travelled += segment;
            }

            bolt.Points[count++] = bolt.Anchors[bolt.AnchorCount - 1];
            return count;
        }

        // ---- Cues ---------------------------------------------------------------------------------------------------

        private void OnCued(Component monster, ElectricMove move, ElectricCue cue, Vector2 point, float strength)
        {
            if (!this._isReady || (monster != this.host)) return;

            switch (cue)
            {
                case ElectricCue.WindUp:
                    this.BurstDust();
                    break;
                case ElectricCue.Release:
                    this.BurstDust();
                    this.StartSmear();
                    break;
                case ElectricCue.Hit:
                    this.PlayHit(point);
                    break;
                case ElectricCue.Fizzle:
                    this.StopSmear();
                    this.HidePulse();
                    if (move == ElectricMove.SkyStrike) this.HideSky();
                    break;
                case ElectricCue.StaticTell:
                    this.BurstStaticSparks(StaticSparkBurst);
                    break;
                case ElectricCue.StaticZap:
                    this.BurstStaticSparks(StaticSparkBurst + 1);
                    this.PlayHit(point);
                    break;
            }
        }

        private void StartSmear()
        {
            if (!this.smear) return;

            this.smear.Clear();
            this.smear.emitting = true;
            this._smearLeft = SmearSeconds;
        }

        private void StopSmear()
        {
            if (!this.smear) return;

            this.smear.emitting = false;
            this._smearLeft = 0f;
        }

        private void BurstDust()
        {
            if (!this.dust) return;

            for (int f = 0; f < this.feet.Length; f++)
            {
                for (int i = 0; i < DustBurst; i++)
                {
                    MonsterVfx.Emit(this.dust, this.feet[f].position, 1);
                }
            }
        }

        // The spawn touchdown: puffs thrown out sideways from each foot, more and wider the harder he lands. A spawn
        // already standing on the floor (strength near 0) raises none.
        private void OnSpawnLanded(float strength)
        {
            if (!this.dust || (strength < LandingDustThreshold)) return;

            int count = DustBurst + Mathf.RoundToInt(strength * LandingDustExtra);
            for (int f = 0; f < this.feet.Length; f++)
            {
                for (int i = 0; i < count; i++)
                {
                    float side = ((i % 2) == 0) ? 1f : -1f;
                    float spread = this._random.NextRange(0.5f, 1f) * LandingDustSpread * strength;
                    MonsterVfx.Emit(this.dust, this.feet[f].position, 1);
                }
            }
        }

        // Takes the next of the hit pictures in turn, so a chain's hits overlap instead of cutting each other short.
        private void PlayHit(Vector2 point)
        {
            if (this._hits[this._nextHit] == null) this._hits[this._nextHit] = new HarleyVfxShot(Instantiate(this.hitPrefab, this._container.transform));
            this._hits[this._nextHit].Play(point, HitScale);
            this._nextHit = (this._nextHit + 1) % HitShotCount;
        }

        private void BurstStaticSparks(int count)
        {
            if (!this.aura) return;

            for (int i = 0; i < count; i++)
            {
                if (!this.aura.TryGetEdgePoint(this._random.NextUnit(), this._random.NextUnit(), this._random.NextUnit(), out Vector2 edge)) return;

                this.EmitSpark(this._staticSparks, edge, Vector2.zero, StaticSparkLife, StaticSparkSize);
            }
        }

        private void EmitSpark(ParticleSystem system, Vector2 position, Vector2 velocity, float lifetime, float size)
        {
            MonsterVfx.Emit(system, position, 1);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(
            HarleyElectricAttack attack,
            HarleyAuraShape auraShape,
            HarleyLight headLamp,
            Transform[] batteryBones,
            Transform[] footBones,
            TrailRenderer handSmear,
            ParticleSystem dustPuffs,
            LineRenderer bolt,
            ParticleSystem sparks,
            ParticleSystem staticSparks,
            HarleyTetherBeam tether,
            HarleySkyStrike skyStrike)
        {
            this.host = attack;
            this.aura = auraShape;
            this.lamp = headLamp;
            this.batteries = batteryBones;
            this.feet = footBones;
            this.smear = handSmear;
            this.dust = dustPuffs;
            this.boltPrefab = bolt;
            this.sparksPrefab = sparks;
            this.staticSparksPrefab = staticSparks;
            this.tetherPrefab = tether;
            this.skyStrikePrefab = skyStrike;
        }

        /// <summary>Editor-only wiring of the remade particle pictures, for the prefab builder.</summary>
        public void EditorConfigureRemade(
            GameObject hit,
            GameObject pulse,
            GameObject skyWarning,
            GameObject skyBlast,
            GameObject fullCharge,
            Transform fullChargeSpot)
        {
            this.hitPrefab = hit;
            this.pulsePrefab = pulse;
            this.skyWarningPrefab = skyWarning;
            this.skyBlastPrefab = skyBlast;
            this.fullChargePrefab = fullCharge;
            this.fullChargeAnchor = fullChargeSpot;
        }
#endif
    }
}
