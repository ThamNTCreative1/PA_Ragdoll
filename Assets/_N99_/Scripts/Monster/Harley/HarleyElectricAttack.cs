using _Project.Scripts.Combat.Core;
using Sandbox.Character;
using Sandbox.Monster.Harley.Core;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Doctor Harley's electric attack host, on his root (Tech Spec sections 2 and 3). It owns the Core's rule state
    /// (charge, cooldowns, the move timeline, Static's per-target ledger) and carries out what the Core decides: it
    /// measures the situation, asks the Core's selector which move to begin, runs that move's executor and Static Body, and
    /// publishes the body language the stance poses. It decides nothing itself.
    /// <para>
    /// It has no <c>FixedUpdate</c> of its own. <see cref="HarleyStance.Step"/> calls <see cref="Tick"/> once per physics
    /// step, before it poses the rig, and the order inside is fixed so the outcome never depends on which callback ran
    /// first: (1) a zombie bite is only recorded by its event, (2) a gate that fails ends the move and the step,
    /// (3) the Core's clocks run, (4) Pulse is tried first and only from Idle, (5) Static answers bites and contacts
    /// when armed, (6) the brain's request starts a move, (7) the timeline and executor advance and the pose is published.
    /// </para>
    /// <para>
    /// Every cast move has an executor (Chain Arc, Pulse, Tether, Sky Strike); a pick with none would
    /// be skipped without spending anything. Static's arming is the Core's rule alone.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class HarleyElectricAttack : MonoBehaviour, IHarleyAttackHost, IElectricCaster, ICharacterSpawnReset
    {
        private const int MoveSlots = (int)ElectricMove.SkyStrike + 1;

        [SerializeField] private HarleyStance stance;
        [SerializeField] private MonsterBrain brain;
        [SerializeField] private MonsterHealth health;

        [Tooltip("The chest: where bolts leave from and distances are measured.")]
        [SerializeField] private Transform chest;

        [Tooltip("The casting hand, where the chain bolt starts.")]
        [SerializeField] private Transform castHand;

        [Tooltip("The hips: attack ranges are measured from under them (they stay put while he leans). The chest when unassigned.")]
        [SerializeField] private Transform hips;

        [Tooltip("Bodies Static Body listens for contacts on: the chest, pelvis, arm and leg segments and the feet.")]
        [SerializeField] private Rigidbody2D[] contactBodies = new Rigidbody2D[0];

        [Tooltip("The effects driver. Optional: without it the attacks run and look like nothing.")]
        [SerializeField] private HarleyElectricFx fx;

        private readonly IElectricMoveExecutor[] _executors = new IElectricMoveExecutor[MoveSlots];
        private HarleyElectricSettings _settings;
        private SelectorTuning _tuning;
        private HarleyCharge _charge;
        private ElectricCooldowns _cooldowns;
        private ElectricMoveTimeline _timeline;
        private StaticZapLedger _zapLedger;
        private HarleyBiteBuffer _bites;
        private HarleyElectricSensing _sensing;
        private ElectricHitApplier _applier;
        private HarleyStaticBody _staticBody;
        private IElectricMoveExecutor _active;
        private SensedFacts _facts;
        private HarleyAttackPose _pose;
        private ElectricMove _last;
        private float _clock;
        private float _senseLeft;
        private float _decisionLeft;
        private bool _isRequested;
        private bool _isReady;
        private bool _hasFailedSetup;
        private bool _isSubscribed;

        // ---- IHarleyAttackHost --------------------------------------------------------------------------------------

        public float AttackRange => this.EnsureReady() ? this._settings.attackRange : 0f;

        public bool IsAttacking => (this._timeline != null) && this._timeline.IsRunning;

        public bool IsStriking => (this._timeline != null) && ((this._timeline.Phase == MovePhase.Release) || (this._timeline.Phase == MovePhase.Active));

        public HarleyAttackPose Pose => this._pose;

        public bool Attack()
        {
            this._isRequested = true;
            return this.IsAttacking || this._isRequested;
        }

        public void CancelAttack()
        {
            this._isRequested = false;
            this.Abort();
        }

        // ---- Read access for the effects driver and the tests -------------------------------------------------------

        /// <summary>Switched ON and alive: his batteries arc and he can attack.</summary>
        public bool IsPowered => this._isReady && this.brain.IsHostile;

        /// <summary>The rig's size against the reference's (<see cref="HarleySettings.bodyScale"/>); the effects grow with it.</summary>
        public float BodyScale => this.stance ? this.stance.Settings.bodyScale : 1f;

        /// <summary>The battery; null until the first tick or spawn.</summary>
        public HarleyCharge Charge => this._charge;

        /// <summary>The running move's phases; null until the first tick or spawn.</summary>
        public ElectricMoveTimeline Timeline => this._timeline;

        /// <summary>Characters Static Body has zapped since the last spawn.</summary>
        public int StaticZapCount => (this._staticBody != null) ? this._staticBody.ZapCount : 0;

        /// <summary>Zombie bites Static Body resolved to a biter since the last spawn; zero means no zap came from the bite path.</summary>
        public int BiteAnswerCount => (this._staticBody != null) ? this._staticBody.BiteAnswerCount : 0;

        /// <summary>Characters any electric hit has damaged since the last spawn.</summary>
        public int HitCount => (this._applier != null) ? this._applier.HitCount : 0;

        // ---- IElectricCaster ----------------------------------------------------------------------------------------

        HarleyElectricSettings IElectricCaster.Settings => this._settings;

        HarleyElectricSensing IElectricCaster.Sensing => this._sensing;

        ElectricHitApplier IElectricCaster.Applier => this._applier;

        Sandbox.Ragdoll.Ragdoll IElectricCaster.Target => this.brain.Target;

        Vector2 IElectricCaster.ChestPosition => this.chest.position;

        Vector2 IElectricCaster.RangeOrigin => this._sensing.RangeOrigin(this.HipsPosition);

        private Vector2 HipsPosition => this.hips ? (Vector2)this.hips.position : (Vector2)this.chest.position;

        Vector2 IElectricCaster.HandPosition => this.castHand ? (Vector2)this.castHand.position : (Vector2)this.chest.position;

        Transform IElectricCaster.ChestBone => this.chest;

        Transform IElectricCaster.HandBone => this.castHand ? this.castHand : this.chest;

        HarleyElectricFx IElectricCaster.Fx => this.fx;

        void IElectricCaster.Cue(ElectricMove move, ElectricCue cue, Vector2 point, float strength)
        {
            HarleyElectricEvents.Cue(this, move, cue, point, strength);
        }

        void IElectricCaster.Shake(Vector2 point, float strength)
        {
            if (HarleyElectricGates.TryShake(strength, out float clamped)) MonsterAttackEvents.RaiseShake(this, point, clamped);
        }

        // ---- Lifecycle ----------------------------------------------------------------------------------------------

        /// <summary>A fresh spawn: full battery, no cooldowns, nothing running or remembered.</summary>
        public void Initialize()
        {
            if (!this.EnsureReady()) return;

            // The editor harness never runs OnEnable; this keeps its lazy path subscribed (and Detach pairs it).
            this.Subscribe();
            this.Abort();
            this._charge.Reset();
            this._cooldowns.Reset();
            this._zapLedger.Clear();
            this._bites.Clear();
            this._applier.ResetCount();
            this._staticBody.Reset();
            this._facts = default(SensedFacts);
            this._pose = HarleyAttackPose.None;
            this._last = ElectricMove.None;
            this._isRequested = false;
            this._senseLeft = 0f;
            this._decisionLeft = 0f;
            this._clock = 0f;
            if (this.fx) this.fx.ResetFx();
        }

        private void Awake()
        {
            this.EnsureReady();
        }

        private void OnEnable()
        {
            // Pooled characters are deactivated and reactivated: OnDisable drops the subscription, so OnEnable restores it.
            if (this.EnsureReady()) this.Subscribe();
        }

        private void OnDisable()
        {
            this.Abort();
            this._isRequested = false;
            this.Unsubscribe();
        }

        private void OnDestroy()
        {
            this.Unsubscribe();
        }

        /// <summary>Drops the bite subscription. For the editor harness, which never runs OnDisable or OnDestroy.</summary>
        public void Detach()
        {
            this.Unsubscribe();
        }

        // Builds the Core state once and holds no subscription. Lazily callable: the editor harness instantiates without
        // Awake or OnEnable. Returns false, after one logged error, when a required reference is unassigned.
        private bool EnsureReady()
        {
            if (this._isReady) return true;
            if (this._hasFailedSetup) return false;

            if (!this.stance || !this.brain || !this.health || !this.chest)
            {
                this._hasFailedSetup = true;
                Debug.LogError("HarleyElectricAttack needs its stance, brain, health and chest assigned; electric attacks are disabled.", this);
                this.enabled = false;
                return false;
            }

            this._settings = this.stance.Settings.electric.ScaledBy(this.stance.Settings.bodyScale);
            this._tuning = this._settings.ToSelectorTuning();
            this._charge = new HarleyCharge(this._settings.ToChargeTuning());
            this._cooldowns = new ElectricCooldowns(this._tuning);
            this._timeline = new ElectricMoveTimeline();
            StaticTuning staticTuning = this._settings.ToStaticTuning();
            this._zapLedger = new StaticZapLedger(staticTuning);
            this._bites = new HarleyBiteBuffer();
            this._sensing = new HarleyElectricSensing(this._settings, this.brain.TargetLayers.value, this.stance.GroundMask.value);
            this._applier = new ElectricHitApplier(this);
            this._staticBody = new HarleyStaticBody(this, this.contactBodies, this._zapLedger);
            this._executors[(int)ElectricMove.ChainArc] = new ChainArcExecutor(this);
            this._executors[(int)ElectricMove.Pulse] = new PulseExecutor(this);
            this._executors[(int)ElectricMove.Tether] = new TetherExecutor(this);
            this._executors[(int)ElectricMove.SkyStrike] = new SkyStrikeExecutor(this);
            this._isReady = true;
            return true;
        }

        private void Subscribe()
        {
            if (this._isSubscribed) return;

            Sandbox.Combat.Damage.MonsterHit += this.OnMonsterHealthLost;
            this._isSubscribed = true;
        }

        private void Unsubscribe()
        {
            if (!this._isSubscribed) return;

            Sandbox.Combat.Damage.MonsterHit -= this.OnMonsterHealthLost;
            this._isSubscribed = false;
        }

        // Step 1: events only record. The decision is made in Tick.
        private void OnMonsterHealthLost(MonsterPart piece, float amount, Sandbox.Combat.DamageKind kind)
        {
            if (kind != Sandbox.Combat.DamageKind.Bite || !piece || piece.GetComponentInParent<MonsterHealth>() != this.health || !this._isReady) return;

            this._bites.Record(piece.Body.position, this._clock);
        }

        // ---- The tick -----------------------------------------------------------------------------------------------

        /// <summary>One physics step, the fixed order of the class remarks.</summary>
        public void Tick(float dt)
        {
            if (!this.EnsureReady()) return;

            this._clock += dt;
            HarleyElectricGates.AdvanceEditClock(dt);
            if (!this.CanAct())
            {
                this.StandDown();
                return;
            }

            this.TickCore(dt);
            ElectricSituation situation = this.BuildSituation();
            bool hasPulseFired = this.TryBeginPulse(situation);
            this.TickStatic(dt, hasPulseFired, situation);
            if (!hasPulseFired) this.TryBeginRequested(situation);
            this.Advance(dt);
        }

        private bool CanAct()
        {
            return this.brain.IsHostile && !this.stance.IsFallen && !this.stance.IsDragged && !this.stance.IsRigid
                && !this.stance.IsActionLost && !this.stance.IsCollapsed;
        }

        // Step 2: a failed gate cuts the move, drops the request and forgets the bites; Static is off too.
        private void StandDown()
        {
            this.Abort();
            this._isRequested = false;
            this._bites.Clear();
            this._pose = HarleyAttackPose.None;
        }

        // Step 3.
        private void TickCore(float dt)
        {
            this._charge.Tick(dt);
            this._cooldowns.Tick(dt);
            this._zapLedger.Tick(dt);
            HarleyElectricGates.Stun.Tick(HarleyElectricGates.FixedNow);
            this._decisionLeft -= dt;
            this._senseLeft -= dt;
            if (this._senseLeft > 0f) return;

            this._senseLeft = this._settings.decisionThrottle;
            Vector2 chestAt = this.chest.position;
            this._facts = this._sensing.Sense(chestAt, this._sensing.RangeOrigin(this.HipsPosition), this.brain.Target, HarleyElectricGates.FixedNow);
        }

        private ElectricSituation BuildSituation()
        {
            SensedFacts f = this._facts;
            return new ElectricSituation(
                canAct: true,
                hasTarget: f.HasTarget,
                targetDistance: f.TargetDistance,
                hasLineOfSight: f.HasLineOfSight,
                isSameLevel: f.IsSameLevel,
                isTargetDisabled: f.IsTargetDisabled,
                isTargetStunImmune: f.IsTargetStunImmune,
                isTargetMovingAway: f.IsTargetMovingAway,
                enemiesNearSelf: f.EnemiesNearSelf,
                enemiesNearTarget: f.EnemiesNearTarget,
                isSecondEnemyClosing: f.IsSecondEnemyClosing,
                hasBeenBittenRecently: this._bites.HasRecent(this._clock, this._settings.biteWindow),
                secondsUpright: this.stance.SecondsUpright);
        }

        // Step 4: Pulse begins from Idle only and never pre-empts a running move (GD ruling R1).
        private bool TryBeginPulse(ElectricSituation situation)
        {
            if ((this._executors[(int)ElectricMove.Pulse] == null) || this._timeline.IsRunning) return false;
            if (!ElectricMoveSelector.IsPulseTriggered(situation, this._tuning)
                || !ElectricMoveSelector.IsPulseAvailable(situation, this._charge, this._cooldowns, this._tuning)) return false;

            this._bites.Clear();
            this.BeginMove(ElectricMove.Pulse);
            return true;
        }

        // Step 5: armed when Pulse did not fire this step and either a move is running or Pulse is unavailable (A7, R1).
        private void TickStatic(float dt, bool hasPulseFired, ElectricSituation situation)
        {
            bool isArmed = ElectricMoveSelector.IsStaticArmed(hasPulseFired, this._timeline.IsRunning, situation, this._charge, this._cooldowns, this._tuning);
            this._staticBody.Tick(dt, isArmed, this._bites, this._clock);
        }

        // Step 6: the brain's latched request starts the selector's pick. A pick with no executor is skipped.
        private void TryBeginRequested(ElectricSituation situation)
        {
            if (this._timeline.IsRunning || !this._isRequested || (this._decisionLeft > 0f)) return;

            this._isRequested = false;
            this._decisionLeft = this._settings.decisionThrottle;
            ElectricMove pick = ElectricMoveSelector.Select(situation, this._charge, this._cooldowns, this._last, this._tuning);
            if ((pick != ElectricMove.None) && (this._executors[(int)pick] != null)) this.BeginMove(pick);
        }

        // Step 7.
        private void Advance(float dt)
        {
            ElectricMove move = this._timeline.Move;
            IElectricMoveExecutor executor = this._active;
            if (executor != null)
            {
                this._timeline.Tick(dt, executor.IsDone);
                this.RaisePhaseEvents(move, executor, dt);
                if (!this._timeline.IsRunning) this._active = null;
            }

            this._pose = this.BuildPose();
        }

        private void RaisePhaseEvents(ElectricMove move, IElectricMoveExecutor executor, float dt)
        {
            Vector2 chestAt = this.chest.position;
            if (this._timeline.JustEntered(MovePhase.Tremble)) this.Cue(move, ElectricCue.Tremble, chestAt, 1f);

            if (this._timeline.JustEntered(MovePhase.Release))
            {
                executor.Release();
                this.Cue(move, ElectricCue.Release, this.castHand ? (Vector2)this.castHand.position : chestAt, 1f);
            }
            else if ((this._timeline.Phase == MovePhase.Release) || (this._timeline.Phase == MovePhase.Active))
            {
                executor.Tick(dt);
            }
        }

        // The spend, the cooldowns and the timeline start together; nothing is refunded if the move is cut (GD ruling A4).
        private void BeginMove(ElectricMove move)
        {
            MoveTuning tuning = this._tuning.For(move);
            this._charge.Spend(tuning.Cost);
            this._cooldowns.Start(move);
            this._timeline.Begin(move, tuning);
            this._active = this._executors[(int)move];
            this._active.Begin();
            this._last = move;
            this.Cue(move, ElectricCue.WindUp, this.chest.position, 1f);
        }

        private void Abort()
        {
            if (!this._isReady) return;

            ElectricMove cut = this._timeline.Abort();
            if (cut == ElectricMove.None) return;

            if (this._active != null) this._active.Abort();
            this._active = null;
            this.Cue(cut, ElectricCue.Fizzle, this.chest ? (Vector2)this.chest.position : (Vector2)this.transform.position, 0f);
        }

        private void Cue(ElectricMove move, ElectricCue cue, Vector2 point, float strength)
        {
            HarleyElectricEvents.Cue(this, move, cue, point, strength);
        }

        // ---- Pose ---------------------------------------------------------------------------------------------------

        // The running move's executor owns its body language; the phases and their lengths are the Core's. Executors
        // pose the arms in the reference's units, so their reach from the chest grows with the body.
        private HarleyAttackPose BuildPose()
        {
            MovePhase phase = this._timeline.Phase;
            if ((phase == MovePhase.Idle) || (this._active == null)) return HarleyAttackPose.None;

            Vector2 chestAt = this.chest.position;
            HarleyAttackPose pose = this._active.BuildPose(phase, this._timeline.PhaseProgress, chestAt, this.stance.FacingSign);
            float body = this.stance.Settings.bodyScale;
            return new HarleyAttackPose(pose.Crouch, pose.Lean, pose.HeadTurn, pose.Tremble, ScaleArm(pose.FrontArm, chestAt, body), ScaleArm(pose.BackArm, chestAt, body));
        }

        private static HarleyArmPose ScaleArm(HarleyArmPose arm, Vector2 chestAt, float body)
        {
            return new HarleyArmPose(chestAt + ((arm.Target - chestAt) * body), arm.Weight);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(HarleyStance owner, MonsterBrain driver, MonsterHealth monsterHealth, Transform chestBone, Transform hand, Transform hipsBone, Rigidbody2D[] staticContacts, HarleyElectricFx effects)
        {
            this.hips = hipsBone;
            this.stance = owner;
            this.brain = driver;
            this.health = monsterHealth;
            this.chest = chestBone;
            this.castHand = hand;
            this.contactBodies = staticContacts;
            this.fx = effects;
        }
#endif
    }
}
