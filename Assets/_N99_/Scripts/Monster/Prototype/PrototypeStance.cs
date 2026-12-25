using System.Collections.Generic;
using Sandbox.Interaction;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The Prototype's body (GDD Mechanic XIX §5): a two-piece body with a head, six five-segment legs, two spear
    /// arms and three tails (the claw arms, held forward on sliders as the reference's arm2–4), held up and walked
    /// the way the reference's <c>SpiderLocomotion</c> does it. The body is
    /// carried by forces (<see cref="PrototypeSuspension"/>, <see cref="PrototypeTraction"/>) while the legs only
    /// step (<see cref="PrototypeGait"/>, <see cref="PrototypeLeg"/>), which keeps 30 light leg joints stable at
    /// this project's 60 Hz. This component owns the order of each physics step and the body's states; each concern
    /// lives in its own class.
    /// <list type="bullet">
    /// <item><b>Step order:</b> presence and drags, the attack's timeline, then (when the body is
    /// its own) the claw arms' slide servo, sensing, roll-over, traction, gravity cancel, suspension, alignment, the
    /// gait, the legs and the posture of the rider's body and head.</item>
    /// <item><b>Claw arms</b> (the reference's PostureSliders): each slider locks the arm's angle to the core, and a
    /// soft velocity servo slides it back to its rest place, so a push moves it and it springs back. The servo runs
    /// whenever the body is its own, rolling and dragged included; limp, dormant or dead it lets go and the arm
    /// slides freely between its limits. Frozen, each slider is pinned where it is.</item>
    /// <item><b>Dormant</b> (GD ruling 2026-11-25, plan §1.5): fewer than 4 intact legs leaves it limp for good. It can
    /// still be hit.</item>
    /// <item><b>Action lost</b> (GDD §5.2): a front leg not whole stops active movement and the attack, while it keeps
    /// standing.</item>
    /// <item><b>Facing</b> flips the root's x scale around the core, as <see cref="MonsterStance"/> does; every pose is
    /// solved in the rig frame, so nothing else changes.</item>
    /// <item><b>Frozen</b> or <b>knocked down</b>, the body is left to physics; <b>afloat</b>, the legs hang toward
    /// the ground and the roll-over still runs. <b>Overturned</b>, the
    /// roll-over (<see cref="PrototypeRecovery"/>) runs while the legs keep reaching for the ground (the reference's),
    /// so they lever the body over.</item>
    /// </list>
    /// <para>
    /// Playable port: the Ice Gun freeze, the balloon float, the chill pace and the vortex drift are not ported (spec
    /// non-goals), nor the spear arms and the head lamp (the source prefab has neither, GD 2026-11-25); a monster is
    /// instantiated on placement, so it initializes in Start. Luna: <c>worldCenterOfMass</c> goes through
    /// <see cref="LunaPhysicsCompat"/>; the ground touch (<c>Rigidbody2D.IsTouching(filter)</c>) through the
    /// layer-mask overlap of <c>CatnapProbe</c>; Luna has no <c>Physics2D.SyncTransforms</c>, so a turn re-seats the
    /// hinge limits on the next step (see <see cref="Mirror"/>), as <c>CatnapStance</c> does.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class PrototypeStance : MonoBehaviour, IMonsterBody, IMonsterLocomotion, IDragCarriedRig
    {
        private const int LegsToStand = 4;
        private const float AirborneFallSeconds = 0.3f;
        private const float SwingBoostRamp = 0.12f;
        private const float InputDeadzone = 0.05f;
        // The posture servos are the seat, the neck, then the rider's arms from this index on.
        private const int ArmPostureStart = 2;
        // Turning mirrors the rig across a vertical line, which only makes sense with the body roughly upright: on a
        // wall or a ceiling it would turn the body's back to the surface. Cosine of the largest tilt that may turn.
        private const float TurnUpright = 0.7f;
        // The sensor's support share from which the rig counts as standing on something.
        private const float SupportedShare = 0.5f;
        // The support share from which a landing body has sunk to its ride height (1 at it, linear above).
        private const float SettledSupport = 0.95f;
        // How deep, units, a colliding leg must be inside a character to count as spawned into it rather than
        // touching it: well past the solver's resting penetration (a few millimetres).
        private const float SunkDepth = 0.1f;
        // Longest a landed leg keeps passing through, seconds on the ground, so one that never counts as standing at
        // ride height (uneven ground, a prop under it) still collides again. Dropped onto a character, every landing
        // had pushed it clear and sunk to ride height within 1.7 s of touchdown (headless, 2026-11-27).
        private const float LandingGhostSeconds = 3f;

        [Tooltip("The front body piece: the core the brain measures from and the body forces push.")]
        [SerializeField] private Rigidbody2D core;

        [Tooltip("The rider's body: the second body piece, seated on the core and held upright by a posture motor.")]
        [SerializeField] private MonsterPart riderBody;

        [Tooltip("The head, hinged to the rider's body; its loss ends the monster.")]
        [SerializeField] private MonsterPart head;

        [Tooltip("The rider's arms, hinged to its body and held in their hanging pose by the posture servo (reference).")]
        [SerializeField] private MonsterPart[] riderArms;

        [Tooltip("The six legs: front, middle and back pairs.")]
        [SerializeField] private PrototypeLeg[] legs;

        [Tooltip("What the probes and the feet stand on. The builder excludes the characters' and the monsters' own layers.")]
        [SerializeField] private LayerMask groundMask = ~0;

        [SerializeField] private PrototypeBodySettings bodySettings = new PrototypeBodySettings();
        [SerializeField] private PrototypeGaitSettings gaitSettings = new PrototypeGaitSettings();
        [SerializeField] private PrototypeStrikeSettings strikeSettings = new PrototypeStrikeSettings();
        [SerializeField] private PrototypeRecoverySettings recoverySettings = new PrototypeRecoverySettings();

        // A turn's hinge limits, re-seated on the step after the flip (Luna has no Physics2D.SyncTransforms).
        private readonly List<HingeJoint2D> _reseatHinges = new List<HingeJoint2D>();
        private readonly List<JointAngleLimits2D> _reseatLimits = new List<JointAngleLimits2D>();
        private readonly List<float> _reseatBefore = new List<float>();
        // Each re-seated hinge's turn in the rig frame at the flip, which the flip itself leaves unchanged.
        private readonly List<float> _reseatRigTurn = new List<float>();
        // Time.fixedTime of the step the last turn happened in: limits are re-seated only on a later step.
        private float _reseatAfter = float.NegativeInfinity;
        private readonly Vector2[] _pairPoints = new Vector2[PrototypeSuspension.PairCount];
        private readonly float[] _pairHeights = new float[PrototypeSuspension.PairCount];
        private readonly float[] _pairStanding = new float[PrototypeSuspension.PairCount];
        private readonly Rigidbody2D[] _pairBodies = new Rigidbody2D[PrototypeSuspension.PairCount];
        private MonsterPart[] _parts;
        private Rigidbody2D[] _rigBodies;
        private int _rigBodyCount;
        private Rigidbody2D[] _carried;
        private int _carriedCount;
        private int _presentCount = -1;
        private bool[] _taken;
        private PrototypeLeg[] _frontLegs;
        private HingeJoint2D[] _postureHinges;
        private float[] _postureRest;
        private float[] _postureTorque;
        private SliderJoint2D[] _tailSliders;
        private PrototypeGroundSensor _sensor;
        private PrototypeSuspension _suspension;
        private PrototypeTraction _traction;
        private PrototypeGait _gait;
        private PrototypeLegStrike _strike;
        private PrototypeLegGhost _ghost;
        // Per leg: kept passing through characters this step, and lifted off since it last stood (see UpdateGhosts).
        private bool[] _isGhostKept;
        private bool[] _isLanding;
        // Per leg: passing through only because a character was spawned into it, which the push leaves alone (GD 2026-11-27).
        private bool[] _isSpawnGhost;
        private PrototypeCharacterPush _push;
        // The pieces a character under the body rests against: the core and the rider's body.
        private Rigidbody2D[] _bodyPieces;
        private bool[] _isPushSkipped;
        private PrototypeRecovery _recovery;
        private PrototypeJointGuard _jointGuard;
        private bool _isInitialized;
        private bool _isDormant;
        private bool _isWalkControlled;
        private float _moveInput;
        private float _input;
        // Chilled (Ice Gun) is not ported: the pace stays normal.
        private readonly float _pace = 1f;
        private float _limpLeft;
        private float _airborneSeconds;
        private float _landedSeconds;
        private float _speedCeiling = float.MaxValue;
        private float _carriedMass;
        private float _inertia;

        public Rigidbody2D Core => this.core;

        public Rigidbody2D Torso => this.core;

        public Rigidbody2D Head => (this.head && this.head.IsPresent) ? this.head.Body : null;

        public bool IsCollapsed { get; private set; }

        public bool IsDragged { get; private set; }

        /// <summary>Fewer than 4 intact legs: limp for good (plan §1.5).</summary>
        public bool IsDormant => this._isDormant;

        public bool IsFallen => this.IsCollapsed || this._isDormant || (this._limpLeft > 0f)
            || ((this._recovery != null) && (this._recovery.IsRolling || this._recovery.IsOverturned))
            || (this._airborneSeconds > AirborneFallSeconds);

        public bool IsWalking => this._isInitialized && !this.IsFallen && !this.IsDragged && (Mathf.Abs(this._input) > InputDeadzone);

        public bool IsAttacking => (this._strike != null) && this._strike.IsActive;

        public bool IsStriking => (this._strike != null) && this._strike.IsDamaging;

        /// <summary>A front leg is not whole: no walking and no attack (GDD §5.2). Losing an arm never counts.</summary>
        public bool IsActionLost => this._isInitialized && !this.AreFrontLegsIntact();

        public bool CanTurn => this._isInitialized && !this.IsFallen && !this.IsDragged && !this.IsAttacking && !this.IsActionLost
            && (this.core.transform.TransformVector(Vector3.up).normalized.y > TurnUpright);

        public float AttackRange => this.strikeSettings.AttackRange;

        public float FacingSign => (this.transform.lossyScale.x < 0f) ? -1f : 1f;

        /// <summary>The striking leg's attack state, for diagnostics and tests.</summary>
        public PrototypeAttackPhase AttackPhase => (this._strike != null) ? this._strike.Current : PrototypeAttackPhase.Idle;

        /// <summary>Characters the leg strikes have damaged since the last spawn. Diagnostics and tests.</summary>
        public int AttackHits => (this._strike != null) ? this._strike.HitCount : 0;

        /// <summary>The legs striking now, first to strike first; empty while idle.</summary>
        public IReadOnlyList<PrototypeLeg> AttackLegs => (this._strike != null) ? this._strike.Legs : (IReadOnlyList<PrototypeLeg>)new PrototypeLeg[0];

        public IReadOnlyList<PrototypeLeg> Legs => this.legs;

        /// <summary>Humans and zombies pushed clear of a leg or the body on the last step. Diagnostics and tests.</summary>
        public int PushedCharacters => (this._push != null) ? this._push.PushedCount : 0;

        /// <summary>The filtered support share under the body, 0..1. Diagnostics and tests.</summary>
        public float Support => (this._sensor != null) ? this._sensor.Support : 0f;

        public int IntactLegCount
        {
            get
            {
                // An incomplete prefab never built its parts (it logged and disabled the stance): nothing to count.
                if (this._parts == null) return 0;

                int count = 0;
                foreach (PrototypeLeg leg in this.legs)
                {
                    if (leg && leg.IsIntact) count++;
                }
                return count;
            }
        }

        public bool IsStrikingWith(Rigidbody2D body)
        {
            if (this._parts == null) return false;
            return (this._strike != null) && this._strike.IsStrikingWith(body);
        }

        /// <summary>
        /// Builds the runtime parts once and puts the body into a freshly placed monster's state: standing, facing
        /// right, nothing grabbed. Runs from Start (a placed monster is a fresh instance); editor tests call it directly.
        /// </summary>
        public void Initialize()
        {
            if (!this.BuildParts()) return;

            this.IsCollapsed = false;
            this.IsDragged = false;
            this._isDormant = false;
            this._isWalkControlled = false;
            this._moveInput = 0f;
            this._input = 0f;
            this._limpLeft = 0f;
            this._airborneSeconds = 0f;
            this._landedSeconds = 0f;
            this._speedCeiling = float.MaxValue;
            this._strike.Reset();
            System.Array.Clear(this._isLanding, 0, this._isLanding.Length);
            System.Array.Clear(this._isSpawnGhost, 0, this._isSpawnGhost.Length);
            this._push.ForgetAll();
            this._ghost.RestoreAll();
            this._sensor.Forget();
            this._sensor.ForgetWalk();
            this._suspension.Reset();
            this._traction.Forget();
            this._gait.Forget();
            this._recovery.Forget();
            foreach (MonsterPart part in this._parts)
            {
                if (part) part.ClearGrabs();
            }
            foreach (PrototypeLeg leg in this.legs)
            {
                leg.ResetSolution();
            }

            if (this.FacingSign < 0f) this.Mirror();
            this._presentCount = -1;
            this._isInitialized = true;
        }

        public void Face(float sign)
        {
            if (!this.BuildParts()) return;

            if (Mathf.Approximately(Mathf.Sign(sign), this.FacingSign)) return;
            this.Mirror();
        }

        public void SetWalk(bool isControlled, float moveInput)
        {
            this._isWalkControlled = isControlled;
            this._moveInput = isControlled ? Mathf.Clamp(moveInput, -1f, 1f) : 0f;
        }

        public bool Attack()
        {
            if (!this._isInitialized || !this.CanStrike() || !this._strike.Begin()) return false;

            // The brain may run after this step's UpdateGhosts: the striking leg passes through from the windup on.
            for (int i = 0; i < this.legs.Length; i++)
            {
                if (this._strike.Takes(this.legs[i])) this._ghost.Ghost(i);
            }
            return true;
        }

        public void CancelAttack()
        {
            if (this._strike != null) this._strike.Cancel();
        }

        /// <summary>Ignored: The Prototype strikes its fixed point, as the reference does (GD 2026-11-26).</summary>
        public void AimAttack(Vector2 point)
        {
        }

        /// <summary>Ignored, as <see cref="AimAttack"/> is.</summary>
        public void ClearAttackAim()
        {
        }

        /// <summary>Goes limp now for the knockdown time, then stands back up (rolling over if it landed on its
        /// back). False when it is already down or not set up.</summary>
        public bool Knockdown()
        {
            if (!this._isInitialized || this.IsCollapsed || this._isDormant || (this._limpLeft > 0f)) return false;

            this._limpLeft = this.recoverySettings.KnockdownSeconds;
            this._strike.Cancel();
            this.ReleaseMotors();
            this._gait.Forget();
            // Otherwise the stand hold pulls it back to where it was knocked from once it stands.
            this._traction.Forget();
            return true;
        }

        /// <summary>Let go, the rig takes no flick: the reference's drag has none, and the game's lands on the grabbed
        /// piece alone (DragController.Throw).</summary>
        public bool IsFlickedOnRelease => false;

        /// <summary>A drag letting go: the rig's travel (its centre of mass) keeps <paramref name="scale"/> of its
        /// velocity, so it leaves the hand in one piece and at the speed a ragdoll would
        /// (DragController.ScaleCarriedMomentum). Every dynamic piece loses the same velocity rather than its own
        /// share: the rig keeps the turn the sweep gave it, as the reference's does, where scaling each piece cut the
        /// turn too and the thrown rig landed short of going over (Play Mode, 2026-11-26). A severed piece has left
        /// the rig's hierarchy and is not reached; a dead rig keeps its pieces and still slows as one. O(pieces).</summary>
        public void ScaleCarriedVelocity(float scale)
        {
            if (!this.BuildParts()) return;

            Vector2 momentum = Vector2.zero;
            float mass = 0f;
            foreach (MonsterPart part in this._parts)
            {
                if (!this.IsMovingWithRig(part)) continue;

                momentum += part.Body.linearVelocity * part.Body.mass;
                mass += part.Body.mass;
            }
            if (mass <= 0f) return;

            Vector2 lost = (momentum / mass) * (1f - scale);
            foreach (MonsterPart part in this._parts)
            {
                if (this.IsMovingWithRig(part)) part.Body.linearVelocity -= lost;
            }
        }

        private bool IsMovingWithRig(MonsterPart part)
        {
            return part && part.transform.IsChildOf(this.transform) && (part.Body.bodyType == RigidbodyType2D.Dynamic);
        }

        /// <summary>Dead, the rig stays in one piece, as the reference's (the GD's play-test brief: death as the
        /// reference's). Limp on its joints, the telescope legs bottom out on their sliders and prop the body a moment
        /// before it sinks: shed at death, as a character's limbs are, nothing propped it and it dropped in half the
        /// time.</summary>
        public bool KeepsLimbsOnDeath => true;

        /// <summary>Lets the rig go for good, on death: limp, no attack.</summary>
        public void Collapse()
        {
            if (this.IsCollapsed || !this.BuildParts()) return;

            this.IsCollapsed = true;
            this._strike.Cancel();
            // A death right after a turn must not leave the hinges without limits.
            this.ReseatLimits();
            this.ReleaseMotors();
        }

        private void Start()
        {
            if (!this._isInitialized) this.Initialize();
        }

        private void OnDisable()
        {
            // Delete and Reset disable the body: no attack may stay running, nor a leg left on the Debris layer.
            if (this._strike != null) this._strike.Cancel();
            if (this._ghost != null) this._ghost.RestoreAll();
        }

        private void FixedUpdate()
        {
            if (this._isInitialized) this.Step(Time.fixedDeltaTime);
        }

        /// <summary>One physics step. Public so the editor harness can step the rig with Physics2D.Simulate.</summary>
        public void Step(float dt)
        {
            this.UpdateGhosts();
            if (this.IsCollapsed) return;
            if (!this.core || !this.head || !this.head.IsPresent)
            {
                this.Collapse();
                return;
            }

            if (Time.fixedTime > this._reseatAfter) this.ReseatLimits();
            this.RefreshPresence();
            this.IsDragged = this.AnyGrabbed();
            this._jointGuard.Tick(this.bodySettings.SlipLimit);
            if (this.IntactLegCount < LegsToStand) this.GoDormant();
            if (this._isDormant) return;

            if (!this.CanStrike()) this._strike.Cancel();
            // Chilled: the cooldown runs slower, while a strike under way keeps its timeline (its legs move slower).
            this._strike.Tick(dt, dt * this._pace);

            if (this._limpLeft > 0f)
            {
                this._limpLeft -= dt;
                return;
            }

            this.DriveTails();
            this.UpdateInput(dt);
            // Held, it does not walk; the rest runs as on the ground (the reference's), so lifted a little the claws
            // keep their hold and the suspension pushes back; lifted clear, a claw takes hold of ground still within
            // reach, or hangs.
            float command = this.IsDragged ? 0f : this.CommandAlong();
            this._sensor.Sense(this.bodySettings, Mathf.Sign(command) * ((Mathf.Abs(command) > 0f) ? 1f : 0f), dt);
            this._sensor.Settle(this.bodySettings, this._gait.StandingNormalSum(), dt);
            command = Mathf.Clamp(command, -this._gait.SpeedLimit, this._gait.SpeedLimit);
            command = this.LimitCrossing(command, dt);
            float support = this._sensor.Support;
            this._airborneSeconds = (support > 0f) ? 0f : this._airborneSeconds + dt;
            this._landedSeconds = (support > 0f) ? this._landedSeconds + dt : 0f;
            // Falling or lifted clear, a leg just passes through; standing on something, whoever is in its way moves.
            if (support > 0f) this.PushCharactersClear(dt);

            float alignError = PrototypeSuspension.AlignError(this.core, this._sensor.AlignNormal, this._strike.Pitch * this.FacingSign) * Mathf.Rad2Deg;
            this._recovery.Tick(this.recoverySettings, this.core, this._rigBodies, this._rigBodyCount, this._inertia, support > SupportedShare,
                this.IsTouchingGround(), this.IsDragged, alignError, dt);
            this.DampHeldSwing(support);

            this.MarkTakenLegs();
            this.CarryBody(command, support, dt);
            this.StepLegs(command, dt);
            this.DrivePosture(dt);
        }

        /// <summary>
        /// Which legs pass through humans and zombies (<see cref="PrototypeLegGhost"/>), decided at the top of each
        /// step from the last one's state, before the physics step it applies to:
        /// <list type="bullet">
        /// <item>a striking leg, from the windup on (GD request 2026-11-26: a stabbing claw caught on its victim);</item>
        /// <item>every leg while the body has no ground under it (falling, lifted clear, afloat), and each one on
        /// until its claw stands on the ground again with the body sunk to its ride height, or for at most
        /// <see cref="LandingGhostSeconds"/> on the ground: dropped onto a character,
        /// hanging legs landed on and between its limbs and stayed caught there, front claws held up to 2 u off the
        /// floor 6 s on; let go at the claw's touchdown, a leg's arch still came down onto a head as the body sank
        /// (headless, 2026-11-27). Lifted by a drag or afloat counts too (GD 2026-11-27), so no zombie touch on the legs
        /// registers then, as on a striking leg.</item>
        /// <item>a leg sunk more than <see cref="SunkDepth"/> into a character, which only a character spawned or moved
        /// straight into it can be: the solver threw one spawned under the core 2-4 u up and shoved the monster up to
        /// 7 u, and knocked one spawned among the leg segments over (headless, 2026-11-27).</item>
        /// </list>
        /// A leg let go keeps passing through until no segment overlaps a character, so it never pops out of a body.
        /// Runs dead or dormant too, since a leg left ghosted there must still get its collisions back; neither stands
        /// again, so their legs stop counting as landing.
        /// </summary>
        private void UpdateGhosts()
        {
            bool isUnsupported = this._airborneSeconds > 0f;
            bool isSettled = this._sensor.Support >= SettledSupport;
            bool isLandingOver = this._landedSeconds >= LandingGhostSeconds;
            bool canStand = !this.IsCollapsed && !this._isDormant;
            // A step that does not reach the push (fallen, frozen, limp) pushes no one.
            this._push.Forget();
            for (int i = 0; i < this.legs.Length; i++)
            {
                // A leg losing a segment drops out: its cut pieces leave the rig and must collide as loose debris.
                bool isIntact = this.legs[i] && this.legs[i].IsIntact;
                if (!canStand || !isIntact || isLandingOver || (isSettled && this._gait.IsStanding(i))) this._isLanding[i] = false;
                if (canStand && isIntact && isUnsupported) this._isLanding[i] = true;
                this._isGhostKept[i] = this._isLanding[i] || this._strike.Takes(this.legs[i]);
            }

            this._ghost.UpdateClearance(this._isGhostKept);
            for (int i = 0; i < this.legs.Length; i++)
            {
                bool isSunk = canStand && !this._ghost.IsGhosted(i) && this.legs[i] && this.legs[i].IsIntact
                    && this._ghost.IsSunkIntoCharacter(i, SunkDepth);
                if (this._isGhostKept[i] || isSunk) this._ghost.Ghost(i);
                // A spawn ghost stays one until the leg collides again, through a strike too; only a landing (a drop onto
                // the character, which the push is for) makes it an ordinary ghost.
                this._isSpawnGhost[i] = this._ghost.IsGhosted(i) && !this._isLanding[i] && (isSunk || this._isSpawnGhost[i]);
            }
        }

        /// <summary>
        /// Slides a human or zombie out from inside a passing-through leg or from under the body
        /// (<see cref="PrototypeCharacterPush"/>), ON or OFF (GD 2026-11-27). Left out: a striking leg,
        /// whose strike knocks its victim itself, and a character spawned into a standing rig, which is only passed
        /// through and walks out on its own (GD 2026-11-27: pushed, it staggered past 75°). One the body rests on is
        /// pushed out however it got there, spawned too (GD 2026-11-27: left there, the core stayed on its head), and on
        /// through any leg it was spawned into, or it stayed inside that leg once clear of the body (headless, 2026-11-27).
        /// </summary>
        private void PushCharactersClear(float dt)
        {
            for (int i = 0; i < this.legs.Length; i++)
            {
                this._isPushSkipped[i] = this._strike.Takes(this.legs[i]);
            }
            this._push.Push(this.bodySettings, this.core, this.FacingSign, this.legs, this._ghost, this._isPushSkipped, this._isSpawnGhost,
                this._bodyPieces, dt);
        }

        /// <summary>
        /// Held by a drag clear of the ground, the rig hangs from the grip as one stiff pendulum: its legs keep their
        /// pose against the body and nothing in it loses energy, so a lift swung it through upside down and on round
        /// (Play Mode, 2026-11-25; the reference settles nose-down within a couple of swings). This slows the rig's
        /// turn by <see cref="PrototypeBodySettings.HeldSwingDamping"/> per second as a pure couple about its centre of
        /// mass (every body its share of one angular deceleration), which leaves the grip's pull alone. O(bodies).
        /// </summary>
        private void DampHeldSwing(float support)
        {
            float damping = this.bodySettings.HeldSwingDamping;
            if (!this.IsDragged || (support > 0f) || (damping <= 0f)) return;

            Vector2 pivot = Vector2.zero;
            float mass = 0f;
            for (int i = 0; i < this._rigBodyCount; i++)
            {
                Rigidbody2D body = this._rigBodies[i];
                pivot += LunaPhysicsCompat.WorldCenterOfMass(body) * body.mass;
                mass += body.mass;
            }
            if (mass <= 0f) return;

            pivot /= mass;
            float deceleration = -this.core.angularVelocity * Mathf.Deg2Rad * damping;
            for (int i = 0; i < this._rigBodyCount; i++)
            {
                Rigidbody2D body = this._rigBodies[i];
                Vector2 arm = LunaPhysicsCompat.WorldCenterOfMass(body) - pivot;
                body.AddTorque(deceleration * body.inertia);
                body.AddForce(new Vector2(-arm.y, arm.x) * (deceleration * body.mass));
            }
        }

        // The suspension pushes along the planted claws' normal; the body turns toward the alignment normal.
        private void CarryBody(float command, float support, float dt)
        {
            Vector2 normal = this._sensor.StanceNormal;
            Vector2 tangent = this._sensor.Tangent;
            this._traction.Drive(this.bodySettings, this.core, tangent, command, this._carriedMass, support);
            this.CancelGravity(support);
            this.MeasurePairs(normal);
            this._suspension.Hold(this.bodySettings, normal, support, this._carriedMass, this._pairPoints, this._pairHeights, this._pairStanding,
                this._pairBodies, this.core, this._sensor.Clearance, dt);
            float pitchRate;
            float pitch = this._strike.PitchMotion(out pitchRate) * this.FacingSign;
            // Landing from a roll, the reference adds the alignment torque partial footing withholds (× (1 − support)):
            // the stance aligns at full strength until it is steady.
            float alignShare = this._recovery.IsLanding ? 1f : support;
            PrototypeSuspension.Align(this.bodySettings, this.core, this._sensor.AlignNormal, pitch, pitchRate * this.FacingSign,
                this._inertia, alignShare);
        }

        /// <summary>While the claws stand on two surfaces the walk is held to the crossing speed; the ceiling then
        /// recovers at a bounded rate (the reference's).</summary>
        private float LimitCrossing(float command, float dt)
        {
            float top = this.bodySettings.MoveSpeed * this._pace;
            float ceiling = this._gait.IsCrossing ? Mathf.Min(top, this.bodySettings.CrossoverSpeed) : top;
            this._speedCeiling = (ceiling < this._speedCeiling) ? ceiling : Mathf.MoveTowards(this._speedCeiling, ceiling, this.bodySettings.CrossoverRecovery * dt);
            return Mathf.Sign(command) * Mathf.Min(Mathf.Abs(command), this._speedCeiling);
        }

        // The legs the gait and the suspension leave alone this step: the striking one and any held by a hand. Before
        // both, so a leg stops bearing weight on the step it is taken.
        private void MarkTakenLegs()
        {
            for (int i = 0; i < this.legs.Length; i++)
            {
                this._taken[i] = this._strike.Takes(this.legs[i]) || IsLegHeld(this.legs[i]);
            }
        }

        private void StepLegs(float command, float dt)
        {
            float along = Vector2.Dot(this.core.linearVelocity, this._sensor.Tangent);
            float sag = Mathf.Clamp(this._sensor.Clearance - this.bodySettings.RideHeight, -this.gaitSettings.MaxLegSag, this.gaitSettings.MaxLegSag);
            float tilt = PrototypeSuspension.AlignError(this.core, this._sensor.AlignNormal, this._strike.Pitch * this.FacingSign);
            this._gait.HangsWithBody = this.IsDragged;
            this._gait.Step(this.gaitSettings, this.bodySettings.GaitTopSpeed, command, along, this._pace, this._taken, sag, tilt, this.core.position, dt);
            float boostShare = Mathf.Lerp(this.gaitSettings.SwingBoostAtRest, 1f, this._gait.SpeedRatio);

            for (int i = 0; i < this.legs.Length; i++)
            {
                PrototypeLeg leg = this.legs[i];
                if (!leg.IsIntact || IsLegHeld(leg))
                {
                    leg.Release();
                    continue;
                }

                if (this._taken[i])
                {
                    Vector2 clawDirection;
                    Vector2 target = this._strike.ClawTarget(leg, out clawDirection);
                    leg.Solve(target, clawDirection, false, dt);
                    // Chilled, the striking leg's servo slows with the rest while the timeline keeps its pace (the
                    // reference's MotionScale scales the motors, not SpiderAttack's timer).
                    // SpiderAttack scales its motors' speed and torque alike.
                    float strike = this._strike.Boost(leg);
                    leg.Drive(dt, this.gaitSettings, strike, strike, this._pace);
                    continue;
                }

                float boost = 1f + ((this.gaitSettings.SwingBoost - 1f) * boostShare * PrototypeRig.Smooth(this._gait.SwingProgress(i) / SwingBoostRamp));
                if (!this._gait.IsSwinging(i)) boost = 1f;
                // A swing from one surface onto another (a wall's foot, a ledge's edge), or a claw letting go to step
                // over to one, runs faster (the reference's crossing scale). The reference scales the speed alone; ours
                // scales the torque (the give) as well: speed alone, the wall climb stopped short of its top (core at
                // 12.8 u against 13.0) and the ceiling crossing took longer (Editor PrototypeTests, 2026-11-26).
                bool isCrossingLeg = this._gait.IsChangingSurface(i, this.gaitSettings) || (this._gait.IsSwinging(i) && this._gait.IsCrossing)
                    || this._gait.IsTransferring(i);
                if (isCrossingLeg) boost *= this.gaitSettings.CrossingSwingScale;
                float speedBoost = boost;
                // A standing claw is squared on its surface last, except while the claws cross between two surfaces:
                // squared onto a wall's foot or a ledge's face it held the rig back (batchmode PrototypeTests,
                // 2026-11-26).
                bool isSquared = this._gait.IsStanding(i) && !this._gait.IsCrossing;
                if (this._gait.IsHangingWithBody(i)) leg.SolveRest(this._gait.Target(i), this._gait.ClawDirection(i), dt);
                else leg.Solve(this._gait.Target(i), this._gait.ClawDirection(i), isSquared, dt);
                leg.Drive(dt, this.gaitSettings, boost, speedBoost, this._pace);
            }
        }

        private void UpdateInput(float dt)
        {
            float wanted = (this._isWalkControlled && !this.IsActionLost && !this.IsFallen) ? this._moveInput : 0f;
            this._input = Mathf.MoveTowards(this._input, wanted, this.bodySettings.InputRate * dt);
            // Told to stop for a strike, the body stops at once rather than easing out of the walk: coasting carries
            // its front arms and the rising leg into the target and shoves it out of the strike's reach.
            if (this.IsAttacking && (wanted == 0f)) this._input = 0f;
        }

        // The walk input is a world x direction, toward the facing or away from it; the traction and the gait work
        // along the surface toward the facing.
        private float CommandAlong()
        {
            if (Mathf.Abs(this._input) <= InputDeadzone) return 0f;

            // Toward the facing, whichever way the surface runs: up a wall, along a ceiling.
            return this._input * this.bodySettings.MoveSpeed * this._pace * this.FacingSign;
        }

        private void CancelGravity(float support)
        {
            Vector2 gravity = Physics2D.gravity;
            for (int i = 0; i < this._carriedCount; i++)
            {
                Rigidbody2D body = this._carried[i];
                body.AddForce(-gravity * (body.gravityScale * body.mass * support));
            }
        }

        /// <summary>
        /// Each pair as the reference measures it: over its standing legs, the mean hip (where its spring pushes),
        /// the core origin's height over their mean claw anchor along the normal (each hip's height plus how far
        /// below the core's origin it sits), its share of whole legs standing and the body the hips hang from. A
        /// pair with no leg standing has no height.
        /// </summary>
        private void MeasurePairs(Vector2 normal)
        {
            Transform frame = this.core.transform;
            for (int pair = 0; pair < PrototypeSuspension.PairCount; pair++)
            {
                Vector2 hips = Vector2.zero;
                Vector2 anchors = Vector2.zero;
                float below = 0f;
                int whole = 0;
                int standing = 0;
                Rigidbody2D body = null;
                for (int i = 0; i < this.legs.Length; i++)
                {
                    PrototypeLeg leg = this.legs[i];
                    if ((leg.PairIndex != pair) || !leg.IsIntact || this._taken[i]) continue;

                    whole++;
                    body = leg.BaseBody;
                    if (!this._gait.IsStanding(i)) continue;

                    Vector2 hip = leg.HipWorld;
                    hips += hip;
                    anchors += this._gait.Anchor(i);
                    below -= frame.InverseTransformPoint(hip).y;
                    standing++;
                }

                this._pairHeights[pair] = -1f;
                this._pairStanding[pair] = (whole > 0) ? (standing / (float)whole) : 0f;
                if (standing == 0) continue;

                Vector2 point = hips / standing;
                this._pairPoints[pair] = point;
                this._pairBodies[pair] = body;
                this._pairHeights[pair] = Vector2.Dot(point - (anchors / standing), normal) + (below / standing);
            }
        }

        // A rider arm's servo, the reference's PrototypeArmPosture: no faster than it can brake from within the error
        // left, under its own ceiling and with a wider deadzone, so the arm settles instead of snapping.
        private float ArmRate(float error)
        {
            float braking = Mathf.Sqrt(2f * this.gaitSettings.ArmBrakeAcceleration * Mathf.Abs(error));
            float ceiling = Mathf.Min(this.gaitSettings.ArmMaxSpeed, braking) * this._pace;
            return PrototypeRig.ServoRate(error, this.gaitSettings.PostureGain * this._pace, ceiling, this.gaitSettings.ArmDeadzone);
        }

        private void DrivePosture(float dt)
        {
            float mirror = PrototypeRig.Mirror(this.transform);
            for (int i = 0; i < this._postureHinges.Length; i++)
            {
                HingeJoint2D hinge = this._postureHinges[i];
                if (!hinge || !hinge.enabled || !hinge.connectedBody) continue;

                float relative = Mathf.DeltaAngle(PrototypeRig.RigAngle(this.transform, hinge.connectedBody.transform), PrototypeRig.RigAngle(this.transform, hinge.transform));
                float error = Mathf.DeltaAngle(relative, this._postureRest[i]);
                float rate = (i >= ArmPostureStart) ? this.ArmRate(error) : PrototypeRig.ServoRate(error, this.gaitSettings.PostureGain * this._pace, this.gaitSettings.PostureMaxSpeed * this._pace);
                PrototypeRig.Drive(hinge, rate, this._postureTorque[i], mirror);
            }
        }

        // The reference's DriveSlidePosture: a velocity servo toward the rest place (translation 0, where the builder
        // puts each arm), its force ceiling scaled by the arm's mass.
        private void DriveTails()
        {
            float ceiling = this.gaitSettings.TailSlideMaxSpeed * this._pace;
            foreach (SliderJoint2D slider in this._tailSliders)
            {
                if (!slider || !slider.enabled || !slider.connectedBody) continue;

                float error = slider.jointTranslation;
                if (Mathf.Abs(error) < this.gaitSettings.TailSlideDeadzone) error = 0f;
                JointMotor2D motor = slider.motor;
                motor.motorSpeed = Mathf.Clamp(-error * this.gaitSettings.TailSlideGain * this._pace, -ceiling, ceiling);
                motor.maxMotorTorque = this.gaitSettings.TailSlideAcceleration * slider.attachedRigidbody.mass;
                slider.motor = motor;
                slider.useMotor = true;
            }
        }

        private bool CanStrike()
        {
            return !this.IsFallen && !this.IsDragged && !this.IsActionLost && (this._sensor.Support > SupportedShare);
        }

        private bool AreFrontLegsIntact()
        {
            foreach (PrototypeLeg leg in this._frontLegs)
            {
                if (!leg || !leg.IsIntact) return false;
            }
            return true;
        }

        // A leg the player holds by one of its pieces goes limp: its velocity drive would fight the drag's weld and
        // fling the rig (the reference's torque-limited motors yield to the drag instead).
        private static bool IsLegHeld(PrototypeLeg leg)
        {
            foreach (MonsterPart segment in leg.Segments)
            {
                if (segment && segment.IsPresent && (segment.GrabCount > 0)) return true;
            }
            return false;
        }

        private bool AnyGrabbed()
        {
            foreach (MonsterPart part in this._parts)
            {
                if (part.IsPresent && (part.GrabCount > 0)) return true;
            }
            return false;
        }

        private bool IsTouchingGround()
        {
            int mask = this._sensor.Mask;
            for (int i = 0; i < this._carriedCount; i++)
            {
                if (CatnapProbe.IsTouching(this._carried[i], mask)) return true;
            }
            return false;
        }

        private void GoDormant()
        {
            if (this._isDormant) return;

            this._isDormant = true;
            this._strike.Cancel();
            this.ReleaseMotors();
        }

        private void ReleaseMotors()
        {
            this.ReleaseLegs();
            if (this._postureHinges != null)
            {
                foreach (HingeJoint2D hinge in this._postureHinges)
                {
                    PrototypeRig.Release(hinge);
                }
            }
            if (this._tailSliders != null)
            {
                foreach (SliderJoint2D slider in this._tailSliders)
                {
                    if (slider) slider.useMotor = false;
                }
            }
        }

        private void ReleaseLegs()
        {
            foreach (PrototypeLeg leg in this.legs)
            {
                if (leg) leg.Release();
            }
        }

        /// <summary>Re-reads which bodies are still on the rig when a piece came off: the bodies the roll-over turns,
        /// the carried mass and the rig's rotational inertia about the core (Σ I + m r²). O(parts), only on a change.</summary>
        private void RefreshPresence()
        {
            int present = 0;
            foreach (MonsterPart part in this._parts)
            {
                if (part.IsPresent) present++;
            }
            if (present == this._presentCount) return;

            this._presentCount = present;
            this._rigBodyCount = 0;
            this._carriedCount = 0;
            this._carriedMass = 0f;
            this._inertia = 0f;
            Vector2 pivot = LunaPhysicsCompat.WorldCenterOfMass(this.core);
            foreach (MonsterPart part in this._parts)
            {
                if (!part.IsPresent) continue;

                Rigidbody2D body = part.Body;
                this._rigBodies[this._rigBodyCount++] = body;
                if (!this.IsMovingWithRig(part)) continue;

                this._carried[this._carriedCount++] = body;
                this._carriedMass += body.mass;
                this._inertia += body.inertia + (body.mass * (LunaPhysicsCompat.WorldCenterOfMass(body) - pivot).sqrMagnitude);
            }
        }

        // The core, the rider's body, the head and the leg segments are carried; the arms hang and the tails ride on
        // their sliders.
        private bool IsCarried(MonsterPart part)
        {
            return (part.Body == this.core) || (part == this.riderBody) || (part == this.head) || this.IsLegPart(part);
        }

        private bool IsLegPart(MonsterPart part)
        {
            foreach (PrototypeLeg leg in this.legs)
            {
                if (leg && leg.Contains(part.Body)) return true;
            }
            return false;
        }

        /// <summary>
        /// Flips the root's x scale around a pivot under the core, mirroring the velocity of every piece still on the
        /// rig with it. A severed piece is left alone: the root's flip no longer moves it, and it may already be
        /// destroyed.
        /// <para>
        /// The limits: the mirrored pose must sit as far from each limit as the pose did, on the other side, so each
        /// hinge's limits are re-seated around the angle it reads once physics has taken the mirrored transforms (source:
        /// negating them is right only for a hinge whose two bodies were authored at the same rotation, and the outer
        /// legs are posed bone by bone). The source read that angle right after <c>Physics2D.SyncTransforms</c>; Luna has
        /// none, so the limits are switched off for the step the flip is synced in and re-seated at the start of the next
        /// one (<see cref="ReseatLimits"/>), as <c>CatnapStance</c> does.
        /// </para>
        /// </summary>
        private void Mirror()
        {
            // A turn on the step after another: the earlier one's limits come back first (that step's physics is synced).
            this.ReseatLimits();
            this._reseatAfter = Time.fixedTime;
            for (int i = 0; i < this._parts.Length; i++)
            {
                MonsterPart part = this._parts[i];
                HingeJoint2D hinge = (part && part.IsPresent) ? part.Hinge : null;
                if (!hinge || !hinge.useLimits || !hinge.connectedBody) continue;

                this._reseatHinges.Add(hinge);
                this._reseatLimits.Add(hinge.limits);
                this._reseatBefore.Add(hinge.jointAngle);
                this._reseatRigTurn.Add(this.RigTurn(hinge));
                hinge.useLimits = false;
            }

            Transform root = this.transform;
            Vector3 pivot = new Vector3(this.core.position.x, root.position.y, root.position.z);
            Vector3 shift = pivot - root.position;
            root.position = pivot;
            for (int i = 0; i < root.childCount; i++)
            {
                root.GetChild(i).position -= shift;
            }

            Vector3 scale = root.localScale;
            scale.x = -scale.x;
            root.localScale = scale;

            for (int i = 0; i < this._parts.Length; i++)
            {
                MonsterPart part = this._parts[i];
                if (!part || !part.IsPresent || !part.transform.IsChildOf(root)) continue;

                Rigidbody2D body = part.Body;
                Vector2 velocity = body.linearVelocity;
                velocity.x = -velocity.x;
                body.linearVelocity = velocity;
                body.angularVelocity = -body.angularVelocity;
            }
            this._gait.Forget();
            this._traction.Forget();
            this._sensor.Forget();
        }

        /// <summary>
        /// Gives the hinges a turn switched off their limits back, re-seated about the angle each read at the flip:
        /// <c>min = after - (max - before)</c>, <c>max = after + (before - min)</c> (source Mirror). That angle is the one
        /// read now less what the joint turned meanwhile (see <c>CatnapStance.ReseatLimits</c>). O(hinges), only on the
        /// step after a turn.
        /// </summary>
        private void ReseatLimits()
        {
            float mirror = PrototypeRig.Mirror(this.transform);
            for (int i = 0; i < this._reseatHinges.Count; i++)
            {
                HingeJoint2D hinge = this._reseatHinges[i];
                if (!hinge || !hinge.connectedBody) continue;

                JointAngleLimits2D limits = this._reseatLimits[i];
                float before = this._reseatBefore[i];
                float moved = Mathf.DeltaAngle(this._reseatRigTurn[i], this.RigTurn(hinge));
                float after = hinge.jointAngle + (mirror * moved);
                hinge.limits = new JointAngleLimits2D { min = after - (limits.max - before), max = after + (before - limits.min) };
                hinge.useLimits = true;
            }
            this._reseatHinges.Clear();
            this._reseatLimits.Clear();
            this._reseatBefore.Clear();
            this._reseatRigTurn.Clear();
        }

        // The hinge's child turned from its connected body, rig-frame degrees.
        private float RigTurn(HingeJoint2D hinge)
        {
            return Mathf.DeltaAngle(PrototypeRig.RigAngle(this.transform, hinge.connectedBody.transform), PrototypeRig.RigAngle(this.transform, hinge.transform));
        }

        /// <summary>Builds the runtime parts once. False, with the component disabled, when the prefab's rig is
        /// incomplete.</summary>
        private bool BuildParts()
        {
            if (this._parts != null) return true;

            if (!this.HasRig())
            {
                Debug.LogError("[PrototypeStance] '" + this.name + "' is missing its core, head, rider's body or a leg; rebuild the prefab.", this);
                this.enabled = false;
                return false;
            }

            this._parts = this.GetComponentsInChildren<MonsterPart>(true);
            this._rigBodies = new Rigidbody2D[this._parts.Length];
            this._carried = new Rigidbody2D[this._parts.Length];
            this._taken = new bool[this.legs.Length];

            int front = 0;
            foreach (PrototypeLeg leg in this.legs)
            {
                leg.Build(this.transform);
                if (leg.PairIndex == 0) front++;
            }
            this._frontLegs = new PrototypeLeg[front];
            front = 0;
            foreach (PrototypeLeg leg in this.legs)
            {
                if (leg.PairIndex == 0) this._frontLegs[front++] = leg;
            }

            this.BuildPosture();

            // The claw arms' sliders; the middle legs' sliders are their legs' own.
            List<SliderJoint2D> sliders = new List<SliderJoint2D>();
            foreach (MonsterPart part in this._parts)
            {
                SliderJoint2D slider = part.Slider;
                if (slider && !this.IsLegPart(part)) sliders.Add(slider);
            }
            this._tailSliders = sliders.ToArray();

            this._sensor = new PrototypeGroundSensor(this.transform, this.core, this.groundMask);
            this._suspension = new PrototypeSuspension();
            this._traction = new PrototypeTraction();
            this._gait = new PrototypeGait(this.legs, this._sensor);
            this._strike = new PrototypeLegStrike(this, this.core.transform, this._frontLegs, this.strikeSettings);
            this._ghost = new PrototypeLegGhost(this.legs, this._strike.VictimMask);
            this._isGhostKept = new bool[this.legs.Length];
            this._isLanding = new bool[this.legs.Length];
            this._isSpawnGhost = new bool[this.legs.Length];
            this._push = new PrototypeCharacterPush(this._strike.VictimMask);
            this._bodyPieces = new[] { this.core, this.riderBody.Body };
            this._isPushSkipped = new bool[this.legs.Length];
            this._recovery = new PrototypeRecovery();
            this._jointGuard = new PrototypeJointGuard(this.transform);
            return true;
        }

        /// <summary>The posture servos (the reference's PostureJoints): the seat, the neck and the rider's arms, each
        /// held at its authored angle with a torque ceiling scaled by the mass it carries, so the light auto-mass rig
        /// feels as the reference's does.</summary>
        private void BuildPosture()
        {
            int count = ArmPostureStart + this.riderArms.Length;
            this._postureHinges = new HingeJoint2D[count];
            this._postureRest = new float[count];
            this._postureTorque = new float[count];
            this._postureHinges[0] = this.riderBody.Hinge;
            this._postureTorque[0] = this.gaitSettings.SeatTorquePerKilogram;
            this._postureHinges[1] = this.head.Hinge;
            this._postureTorque[1] = this.gaitSettings.NeckTorquePerKilogram;
            for (int i = 0; i < this.riderArms.Length; i++)
            {
                this._postureHinges[ArmPostureStart + i] = this.riderArms[i].Hinge;
                this._postureTorque[ArmPostureStart + i] = this.gaitSettings.ArmTorquePerKilogram;
            }

            for (int i = 0; i < count; i++)
            {
                HingeJoint2D hinge = this._postureHinges[i];
                if (!hinge || !hinge.connectedBody) continue;
                this._postureRest[i] = Mathf.DeltaAngle(PrototypeRig.RigAngle(this.transform, hinge.connectedBody.transform), PrototypeRig.RigAngle(this.transform, hinge.transform));
                this._postureTorque[i] *= CarriedMass(hinge.transform);
            }
        }

        // The mass of a piece and every piece hung from it: the hierarchy follows the joints.
        private static float CarriedMass(Transform piece)
        {
            float mass = 0f;
            foreach (Rigidbody2D body in piece.GetComponentsInChildren<Rigidbody2D>(true))
            {
                mass += body.mass;
            }
            return mass;
        }

        // The serialized rig, checked once: an unassigned slot is a broken prefab, not a state the stance handles.
        private bool HasRig()
        {
            if (!this.core || !this.head || !this.riderBody || (this.legs == null) || (this.legs.Length == 0) || (this.riderArms == null)) return false;

            foreach (MonsterPart arm in this.riderArms)
            {
                if (!arm || !arm.Hinge) return false;
            }

            foreach (PrototypeLeg leg in this.legs)
            {
                if (!leg || !leg.HasSegments) return false;
            }
            return true;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(Rigidbody2D coreBody, MonsterPart rider, MonsterPart headPart, PrototypeLeg[] rigLegs,
            MonsterPart[] armParts)
        {
            this.core = coreBody;
            this.riderBody = rider;
            this.head = headPart;
            this.legs = rigLegs;
            this.riderArms = armParts;
        }
#endif
    }
}
