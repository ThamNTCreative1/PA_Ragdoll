using System.Collections.Generic;
using Sandbox.Interaction;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Catnap's body (GD 2026-11-30): a two-piece torso (hindquarters and chest on the waist), a head on the neck and
    /// four three-part legs, carried the way <see cref="PrototypeStance"/> carries The Prototype. Forces hold the body
    /// up and walk it (<see cref="CatnapSuspension"/>); the legs only step (<see cref="CatnapGait"/>,
    /// <see cref="CatnapLeg"/>), so twelve light leg joints stay stable at 60 Hz. This component owns the order of each
    /// physics step and the body's states; each concern lives in its own class.
    /// <list type="bullet">
    /// <item><b>Step order:</b> presence and drags, the joint guard, the attack's timeline, then (when the body is its
    /// own) the input, ground probes, roll-over, the air-righting reflex, traction, gravity cancel, suspension, the gait,
    /// the legs and the posture of the waist and the neck.</item>
    /// <item><b>Cat traits:</b> the head is held level against the body's tilt, the spine sways a few degrees with the
    /// step cycle, and the tail rides the hindquarters.</item>
    /// <item><b>Speeds:</b> walking, and chasing a target farther than the chase distance (GD: 1.2 and 2 u/s); a
    /// missing leg halves them.</item>
    /// <item><b>Attacks</b> (<see cref="CatnapAttack"/>): the stomp ahead, the kick and the tail whip behind
    /// (<see cref="IMonsterRearAttack"/>). The stomp carries the body itself while it rears and slams
    /// (<see cref="CarryRear"/>); the others crouch the suspension and take a leg or the tail.</item>
    /// <item><b>Limb loss</b> (GD option A): any leg lost, a limp at half speed; two or more lost, dormant (limp for
    /// good, still hittable).</item>
    /// <item><b>Facing</b> flips the root's x scale around the waist, as The Prototype does; every pose is solved in
    /// the rig frame.</item>
    /// <item><b>Knocked down</b> or <b>frozen</b>, the body is left to physics; <b>afloat</b> or held clear of the
    /// ground, the legs hang. <b>Overturned</b> on the ground, the roll-over (<see cref="CatnapRecovery"/>) hops it clear
    /// and the air-righting reflex turns it feet-down in the air, as it does for any fall with nothing under it.</item>
    /// </list>
    /// <para>
    /// Playable port: the Ice Gun freeze, the balloon float, the chill pace and the vortex drift are not ported (spec
    /// non-goals); a monster is instantiated on placement, so it initializes in Start. Luna: the ground queries
    /// (<c>ContactFilter2D</c> rays, <c>Rigidbody2D.Cast</c> / <c>GetContacts</c> / <c>IsTouching</c>) go through
    /// <see cref="CatnapProbe"/>'s layer-mask NonAlloc queries; <c>worldCenterOfMass</c>, <c>Vector2.SignedAngle</c>
    /// through <see cref="LunaPhysicsCompat"/> / <see cref="MonsterGeometry"/>; Luna has no
    /// <c>Physics2D.SyncTransforms</c>, so a turn re-seats the hinge limits on the next step (see <see cref="Mirror"/>).
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class CatnapStance : MonoBehaviour, IMonsterBody, IMonsterLocomotion, IMonsterAttackReach, IMonsterRearAttack, IDragCarriedRig
    {
        // Share of the body's rear pitch the head turns back while the stomp carries it (the GD-accepted mock-up's).
        private const float RearHeadCounterTurn = 0.7f;
        // Share of the gait's overreach a planted leg may stand stretched to, and how far under the art's height the hips
        // stand still, units: enough slack for a step to land.
        private const float StandReach = 0.98f;
        private const float StandSlack = 0.08f;
        // The stomp's body follows its hip point at this rate, per second, and no faster than this, units/s.
        private const float RearFollowRate = 20f;
        private const float MaxRearSpeed = 6f;
        // A contact normal at least this far from vertical, facing back against the facing, is a wall (about 45 degrees).
        private const float WallNormal = 0.7f;
        // A wall is looked for this much farther ahead of the body than the stomp's lunge, units.
        private const float LungeWallMargin = 0.2f;

        // How far ahead of each rig body a wall it presses against is looked for, units (stands in for its contacts).
        private const float WallTouch = 0.05f;

        private const int LegsLostToDormant = 2;
        private const float AirborneFallSeconds = 0.3f;
        private const float InputDeadzone = 0.05f;
        private const float SupportedShare = 0.5f;
        private const float TurnUpright = 0.7f;
        private const float SlipLimit = 0.25f;
        // A ray must meet the ground within this of square to read as standing over it: lying on its side, the body's
        // own down axis runs along the floor and finds no footing.
        private const float SquareHit = 0.5f;
        // The steepest ground it stands on: 50 degrees.
        private const float MinGroundUp = 0.64f;
        [SerializeField] private MonsterPart hindquarters;
        [SerializeField] private MonsterPart chest;
        [SerializeField] private MonsterPart head;

        [Tooltip("Fore near, hind near, hind far, fore far: the builder's order. The second kicks.")]
        [SerializeField] private CatnapLeg[] legs;

        [Tooltip("What the probes and the paws stand on. The builder excludes the characters' and the monsters' own layers.")]
        [SerializeField] private LayerMask groundMask = ~0;

        [SerializeField] private CatnapBodySettings bodySettings = new CatnapBodySettings();
        [SerializeField] private CatnapGaitSettings gaitSettings = new CatnapGaitSettings();
        [SerializeField] private CatnapAttackSettings attackSettings = new CatnapAttackSettings();
        [SerializeField] private PrototypeRecoverySettings recoverySettings = new PrototypeRecoverySettings();

        // A turn's hinge limits, re-seated on the step after the flip (Luna has no Physics2D.SyncTransforms).
        private readonly List<HingeJoint2D> _reseatHinges = new List<HingeJoint2D>();
        private readonly List<JointAngleLimits2D> _reseatLimits = new List<JointAngleLimits2D>();
        private readonly List<float> _reseatBefore = new List<float>();
        // Each re-seated hinge's turn in the rig frame at the flip, which the flip itself leaves unchanged: what the
        // joint moved during the step it waited is taken back out of the angle read then.
        private readonly List<float> _reseatRigTurn = new List<float>();
        // Time.fixedTime of the step the last turn happened in: limits are re-seated only on a later step, once the
        // physics step has synced the flip, whatever order the brain's and the stance's FixedUpdates run in.
        private float _reseatAfter = float.NegativeInfinity;
        private readonly Rigidbody2D[] _pairBodies = new Rigidbody2D[CatnapSuspension.PairCount];
        private readonly Vector2[] _pairPoints = new Vector2[CatnapSuspension.PairCount];
        private readonly float[] _pairHeights = new float[CatnapSuspension.PairCount];
        private readonly float[] _pairMasses = new float[CatnapSuspension.PairCount];
        private readonly float[] _baseRides = new float[CatnapSuspension.PairCount];
        private readonly float[] _rides = new float[CatnapSuspension.PairCount];
        // How far over the walking ride height the hips stand: the art's height standing still, none while walking.
        private float _standLift;
        private MonsterPart[] _torso;
        private MonsterPart[] _parts;
        private float[] _anglesBeforeMirror;
        private Rigidbody2D[] _rigBodies;
        private int _rigBodyCount;
        private Rigidbody2D[] _carried;
        private int _carriedCount;
        private int _presentCount = -1;
        private bool[] _skip;
        private bool[] _attackPosed;
        private CatnapGait _gait;
        private CatnapSuspension _suspension;
        private CatnapAttack _attack;
        private CatnapRecovery _recovery;
        private PrototypeJointGuard _jointGuard;
        private MonsterBrain _brain;
        private int _groundMask;
        private HingeJoint2D _waist;
        private HingeJoint2D _neck;
        private float _waistRest;
        private float _neckRest;
        private float _chestRest;
        private float _waistTorque;
        private float _neckTorque;
        private Vector2 _normal = Vector2.up;
        private Vector2 _aim;
        private MonsterFireBreath _breath;
        private ICatnapHostedAttack _hosted;
        private bool _hasAim;
        private bool _isInitialized;
        private bool _isDormant;
        private bool _isWalkControlled;
        private float _moveInput;
        private float _input;
        // Chilled (Ice Gun) is not ported: the pace stays normal.
        private readonly float _pace = 1f;
        private float _support;
        private float _limpLeft;
        private float _airborneSeconds;
        private float _carriedMass;
        private float _inertia;

        public Rigidbody2D Core => this.chest ? this.chest.Body : null;

        public Rigidbody2D Torso => this.Core;

        public Rigidbody2D Head => (this.head && this.head.IsPresent) ? this.head.Body : null;

        public bool IsCollapsed { get; private set; }

        public bool IsDragged { get; private set; }


        /// <summary>Two or more legs lost: limp for good (GD 2026-11-30, option A).</summary>
        public bool IsDormant => this._isDormant;

        public bool IsFallen => this.IsCollapsed || this._isDormant || (this._limpLeft > 0f)
            || ((this._recovery != null) && (this._recovery.IsRolling || this._recovery.IsOverturned))
            || ((this._airborneSeconds > AirborneFallSeconds) && !this.IsRearing);

        public bool IsWalking => this._isInitialized && !this.IsFallen && !this.IsDragged && (Mathf.Abs(this._input) > InputDeadzone);

        public bool IsAttacking => (this._attack != null && this._attack.IsActive) || (this._hosted != null && this._hosted.IsActive) || (this._breath && this._breath.IsSpraying);

        /// <summary>Every attack stands still: the brain stops the walk meanwhile.</summary>
        public bool IsStriking => this.IsAttacking;

        public bool IsActionLost => this._isDormant;

        public bool CanTurn => this._isInitialized && !this.IsFallen && !this.IsDragged && !this.IsAttacking
            && (this.Core.transform.TransformVector(Vector3.up).normalized.y > TurnUpright);

        public bool IsTargetBeyondReach => this._hosted != null && this._hosted.IsTargetBeyondReach(this.FacingSign);

        public float AttackRange => this._hosted != null ? this._hosted.AttackRange : (this._breath ? this._breath.AttackRange : this.attackSettings.StompRange);

        public float FacingSign => (this.transform.lossyScale.x < 0f) ? -1f : 1f;

        public bool KeepsLimbsOnDeath => true;

        public bool IsFlickedOnRelease => false;

        /// <summary>A blow landed, or a stomp came down (<see cref="CatnapBlow"/>): what, where and the direction it
        /// throws. Presentation only (<see cref="CatnapAttackEffects"/>).</summary>
        public event System.Action<CatnapBlow, Vector2, Vector2> BlowLanded;

        public CatnapAttackPhase AttackPhase => (this._attack != null) ? this._attack.Current : CatnapAttackPhase.Idle;

        /// <summary>Characters the attacks have damaged since the last spawn. Diagnostics and tests.</summary>
        public int AttackHits => (this._attack != null) ? this._attack.HitCount : 0;

        /// <summary>The filtered support share under the body, 0..1. Diagnostics and tests.</summary>
        public float Support => this._support;

        public IReadOnlyList<CatnapLeg> Legs => this.legs;

        public int LostLegCount
        {
            get
            {
                if (this._parts == null) return 0;

                int count = 0;
                foreach (CatnapLeg leg in this.legs)
                {
                    if (!leg.IsIntact) count++;
                }
                return count;
            }
        }

        /// <summary>The stomp holds the body up itself: the suspension and the fall checks stand aside.</summary>
        private bool IsRearing => (this._attack != null) && this._attack.HoldsBody;

        /// <summary>The tail whip's tail pose, for <see cref="CatnapTail"/>: arc angles at root and tip in the
        /// hindquarters' frame, and how far the tail is blended onto the arc.</summary>
        public bool TryGetTailPose(out float a0, out float a5, out float blend)
        {
            a0 = 0f;
            a5 = 0f;
            blend = 0f;
            return (this._attack != null) && this._attack.TryGetTailPose(out a0, out a5, out blend);
        }

        public bool IsStrikingWith(Rigidbody2D body)
        {
            return (this._attack != null) && this._attack.IsStrikingWith(body);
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
            this._support = 0f;
            this._hasAim = false;
            if (this._breath) this._breath.ResetState();
            this._hosted?.ResetState();
            this._normal = Vector2.up;
            this._attack.Reset();
            this._gait.Forget();
            this._suspension.Reset();
            this._recovery.Forget();
            foreach (MonsterPart part in this._parts)
            {
                if (part) part.ClearGrabs();
            }
            foreach (CatnapLeg leg in this.legs)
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
            if (!this._isInitialized || !this.CanAttack() || !this._hasAim) return false;
            if (this._breath) return this._breath.IsHoldingTarget;
            if (this._hosted != null)
            {
                int intact = 0;
                foreach (var leg in this.legs) if (leg.IsFront && leg.IsIntact) intact++;
                return this._hosted.TryBegin(this.FacingSign, intact);
            }

            float facing = this.FacingSign;
            float gap = (this._aim.x - this.chest.Body.position.x) * facing;
            Vector2 hips;
            if (!this.MeanHip(1, out hips)) return false;

            return this._attack.BeginAhead(this._aim, gap, hips, facing, this.RoomAhead(facing));
        }

        // How far the hindquarters, chest and head can move ahead before a wall, units, looked for as far as the stomp's
        // lunge and a margin. O(torso colliders).
        private float RoomAhead(float facing)
        {
            float reach = this.attackSettings.Lunge + LungeWallMargin;
            float room = reach;
            Vector2 ahead = new Vector2(facing, 0f);
            foreach (MonsterPart part in this._torso)
            {
                if (!part || !part.IsPresent) continue;

                Vector2 normal;
                room = Mathf.Min(room, CatnapProbe.Room(part.Body, ahead, reach, this._groundMask, out normal));
            }
            return room;
        }

        /// <summary>
        /// The kick or the tail whip at <paramref name="point"/> (the target's torso) behind: the kick close, the whip
        /// farther off. False when neither reaches or the body cannot attack now.
        /// </summary>
        public bool AttackBehind(Vector2 point)
        {
            Vector2 paw;
            float groundY;
            if (!this._isInitialized || !this.CanAttack() || this._breath || this._hosted != null || !this.MeanHindPaw(out paw, out groundY)) return false;

            float facing = this.FacingSign;
            return this._attack.BeginBehind(point, (paw.x - point.x) * facing, groundY, facing);
        }

        // The hind paws' mean ankle, and the ground under it.
        private bool MeanHindPaw(out Vector2 paw, out float groundY)
        {
            paw = Vector2.zero;
            groundY = 0f;
            int count = 0;
            foreach (CatnapLeg leg in this.legs)
            {
                if (leg.IsFront || !leg.IsIntact) continue;

                paw += leg.AnkleWorld;
                groundY += leg.AnkleWorld.y - leg.AnkleHeight;
                count++;
            }
            if (count == 0) return false;

            paw /= count;
            groundY /= count;
            return true;
        }

        public void CancelAttack()
        {
            if (this._attack != null) this._attack.Cancel();
            this._hosted?.Cancel();
        }

        /// <summary>The target's head: the stomp aims its fore paws at it.</summary>
        public void AimAttack(Vector2 point)
        {
            this._aim = point;
            this._hasAim = true;
        }

        /// <summary>No target to measure from: a hand-started attack has nothing to choose by, so none starts.</summary>
        public void ClearAttackAim()
        {
            this._hasAim = false;
        }

        /// <summary>Goes limp now for the knockdown time, then stands back up (rolling over if it landed on its
        /// back). False when it is already down or not set up.</summary>
        public bool Knockdown()
        {
            if (!this._isInitialized || this.IsCollapsed || this._isDormant || (this._limpLeft > 0f)) return false;

            this._limpLeft = this.recoverySettings.KnockdownSeconds;
            this._attack.Cancel();
            this.ReleaseMotors();
            this._gait.Forget();
            this._suspension.ForgetAnchor();
            return true;
        }

        /// <summary>A drag letting go: the rig's travel keeps <paramref name="scale"/> of its velocity, every dynamic
        /// piece losing the same velocity so the rig keeps the turn the sweep gave it (as The Prototype's). O(pieces).</summary>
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

        /// <summary>Lets the rig go for good, on death: limp, no attack, no pin.</summary>
        public void Collapse()
        {
            if (this.IsCollapsed || !this.BuildParts()) return;

            this.IsCollapsed = true;
            this._attack.Cancel();
            // A death right after a turn must not leave the hinges without limits, nor a ghosted leg on Debris.
            this.ReseatLimits();
            this._attack.Restore();
            this._hosted?.Cancel();
            if (this._breath) this._breath.ResetState();
            this.ReleaseMotors();
        }

        private void Start()
        {
            if (!this._isInitialized) this.Initialize();
        }

        private void OnDisable()
        {
            // Delete and Reset disable the body: no attack may stay running (ghosted legs are restored by the cancel).
            if (this._attack != null)
            {
                this._attack.Cancel();
                this._attack.Restore();
            this._hosted?.Cancel();
            if (this._breath) this._breath.ResetState();
            }
        }

        private void FixedUpdate()
        {
            if (this._isInitialized) this.Step(Time.fixedDeltaTime);
        }

        /// <summary>One physics step. Public so the editor harness can step the rig with Physics2D.Simulate.</summary>
        public void Step(float dt)
        {
            if (this.IsCollapsed) return;
            if (!this.Core || !this.hindquarters.IsPresent || !this.chest.IsPresent || !this.head.IsPresent)
            {
                this.Collapse();
                return;
            }

            if (Time.fixedTime > this._reseatAfter) this.ReseatLimits();
            this.RefreshPresence();
            this.IsDragged = this.AnyGrabbed();
            this._jointGuard.Tick(SlipLimit);
            if (this.LostLegCount >= LegsLostToDormant) this.GoDormant();
            if (this._isDormant) return;

            if (!this.CanAttack()) this._attack.Cancel();
            this._attack.Tick(dt, dt * this._pace);
            if (this._breath) this._breath.Tick(dt * this._pace, this.CanAttack(), this._hasAim, this._aim, this.FacingSign);
            this._hosted?.Tick(dt * this._pace, this.CanAttack(), this.FacingSign);

            if (this._limpLeft > 0f)
            {
                this._limpLeft -= dt;
                return;
            }

            this.UpdateInput(dt);
            this.Sense(dt);
            float support = this._support;
            this._airborneSeconds = (support > 0f) ? 0f : this._airborneSeconds + dt;

            bool isTouching = this.IsTouchingGround();
            this._recovery.Tick(this.recoverySettings, this.bodySettings.RollClearance, this.Core, this._rigBodies, this._rigBodyCount,
                support > SupportedShare, isTouching, this.IsDragged, dt);
            this.DampHeldSwing(support);
            bool isAloft = (support <= 0f) && !isTouching && !this.IsDragged;
            // The roll-over's hop only lifts; this reflex is what turns the rig feet-down in the air.
            if (isAloft && !this.IsRearing) this.RightInAir();

            // The legs are driven by setting their velocities, which on the ground pushes against the footing but in
            // the air would push the rig along with nothing to push on (it flew off after a roll-over): aloft, the
            // drive keeps the rig's momentum it found. The stomp carries its body itself (see CarryRear).
            // Over on its back or turning over, the legs hang and keep the rig's momentum too: walking them there kicked
            // against the floor and flung the hop 5 to 15 u higher than it rose (headless 2026-12-01).
            bool isOver = this._recovery.IsRolling || this._recovery.IsOverturned;
            bool keepsMomentum = (isAloft || isOver) && !this.IsRearing;
            float unusedMass;
            Vector2 momentum = keepsMomentum ? this.RigMomentum(out unusedMass) : Vector2.zero;
            if (isOver && !this.IsRearing)
            {
                this.HangLegs(dt);
            }
            else if (this.IsRearing)
            {
                this.CarryRear(dt);
                this.StepLegs(0f, dt);
            }
            else
            {
                float command = this.IsDragged ? 0f : this.CommandAlong();
                this.CarryBody(command, support, dt);
                this.StepLegs(command, dt);
            }
            if (keepsMomentum) this.KeepMomentum(momentum);
            this.DrivePosture();
        }

        private Vector2 RigMomentum(out float mass)
        {
            Vector2 momentum = Vector2.zero;
            mass = 0f;
            for (int i = 0; i < this._rigBodyCount; i++)
            {
                Rigidbody2D body = this._rigBodies[i];
                momentum += body.linearVelocity * body.mass;
                mass += body.mass;
            }
            return momentum;
        }

        // Shifts every rig body by the same velocity so the rig's linear momentum is back to momentum. O(bodies).
        private void KeepMomentum(Vector2 momentum)
        {
            float mass;
            Vector2 now = this.RigMomentum(out mass);
            if (mass <= 0f) return;

            Vector2 excess = (now - momentum) / mass;
            for (int i = 0; i < this._rigBodyCount; i++)
            {
                this._rigBodies[i].linearVelocity -= excess;
            }
        }

        private bool CanAttack()
        {
            // Reared up, the fore probes find no ground: the stomp goes on on its hind paws.
            return !this.IsFallen && !this.IsDragged && !this._isDormant && ((this._support > SupportedShare) || this.IsRearing);
        }

        private void UpdateInput(float dt)
        {
            float wanted = (this._isWalkControlled && !this.IsFallen) ? this._moveInput : 0f;
            // Every attack stands still, at once rather than easing out of the walk.
            if (this.IsStriking) wanted = 0f;
            this._input = Mathf.MoveTowards(this._input, wanted, this.bodySettings.InputRate * dt);
            if (this.IsStriking) this._input = 0f;
        }

        // World x speed: the input's direction at the speed the moment calls for.
        private float CommandAlong()
        {
            if (Mathf.Abs(this._input) <= InputDeadzone) return 0f;

            return this._input * this.WalkSpeed() * this._pace;
        }

        private float WalkSpeed()
        {
            float speed = this.IsChasing() ? this.bodySettings.ChaseSpeed : this.bodySettings.WalkSpeed;
            return (this.LostLegCount > 0) ? speed * this.bodySettings.LimpSpeedShare : speed;
        }

        // Hunting a target farther than the chase distance; a manual walk always walks.
        private bool IsChasing()
        {
            if (!this._brain || !this._brain.Target || !this._brain.Target.TorsoRigidbody2D) return false;

            return Mathf.Abs(this._brain.Target.TorsoRigidbody2D.position.x - this.Core.position.x) > this.bodySettings.ChaseDistance;
        }

        /// <summary>
        /// One ray per pair from its mean hip along its own body's down axis: the pair's height over the ground, the
        /// ground's normal, and the support share, full within the slack over ride height and fading to none at the
        /// probe's range. A ray that meets the ground far from square finds no footing. The share follows the probes
        /// within the support lead. O(pairs).
        /// </summary>
        private void Sense(float dt)
        {
            Vector2 normals = Vector2.zero;
            float share = 0f;
            for (int pair = 0; pair < CatnapSuspension.PairCount; pair++)
            {
                this._pairHeights[pair] = -1f;
                Rigidbody2D body = this._pairBodies[pair];
                Vector2 hip;
                if (!this.MeanHip(pair, out hip)) hip = LunaPhysicsCompat.WorldCenterOfMass(body);
                this._pairPoints[pair] = hip;

                Vector2 down = ((Vector2)body.transform.TransformVector(Vector3.down)).normalized;
                float ride = this._rides[pair];
                float range = this._baseRides[pair] * this.bodySettings.ProbeRangeFactor;
                RaycastHit2D hit;
                if (!CatnapProbe.Cast(hip, down, range, this._groundMask, out hit)) continue;
                if (Vector2.Dot(hit.normal, -down) < SquareHit) continue;
                // No wall climbing (GD 2026-11-30): a body thrown against a wall would otherwise read the wall as its
                // floor and stand on it sideways for good (seen in Play Mode).
                if (hit.normal.y < MinGroundUp) continue;

                this._pairHeights[pair] = hit.distance;
                normals += hit.normal;
                float full = ride + this.bodySettings.SupportSlack;
                share += 1f - Mathf.Clamp01((hit.distance - full) / Mathf.Max(range - full, 0.01f));
            }

            this._normal = (normals.sqrMagnitude > 0f) ? normals.normalized : Vector2.up;
            float target = share / CatnapSuspension.PairCount;
            this._support = Mathf.MoveTowards(this._support, target, dt / this.bodySettings.SupportLead);
        }

        private bool MeanHip(int pair, out Vector2 hip)
        {
            hip = Vector2.zero;
            int count = 0;
            foreach (CatnapLeg leg in this.legs)
            {
                if ((leg.IsFront != (pair == 0)) || !leg.Upper.IsPresent) continue;

                hip += leg.HipWorld;
                count++;
            }
            if (count == 0) return false;

            hip /= count;
            return true;
        }

        private void CarryBody(float command, float support, float dt)
        {
            Vector2 tangent = new Vector2(this._normal.y, -this._normal.x);
            float dip = this.bodySettings.ChestDip * this._gait.ForeSwingArc();
            this._standLift = Mathf.MoveTowards(this._standLift, this.StandLift(), this.bodySettings.StandRiseRate * dt);
            this._rides[0] = this._baseRides[0] + this._standLift - ((this._attack != null) ? this._attack.ForeCrouch : 0f) - dip;
            this._rides[1] = this._baseRides[1] + this._standLift - ((this._attack != null) ? this._attack.Crouch : 0f);
            // The yield lets a body shoved by a blow or a drag go with it.
            this._suspension.Drive(this.bodySettings, this.Core, this._pairBodies, this._pairMasses, tangent, command, support, true);
            this.CancelGravity(support);
            this._suspension.Hold(this.bodySettings, this._normal, support, this._pairBodies, this._pairPoints, this._pairHeights,
                this._rides, this._pairMasses, dt);
        }

        /// <summary>
        /// How far over the walking ride height the hips should stand: just under the art's height standing still or
        /// attacking, as in the accepted mock-ups (GD 2026-12-02); none walking. The art's own height is the legs' full
        /// stretch (0.98 of their reach): a step could not land there, and the body bobbed 0.3 u at every step it sank for
        /// (headless 2026-12-02). Never so high either that a planted paw would pass the gait's overreach and step again.
        /// O(legs).
        /// </summary>
        private float StandLift()
        {
            if (this.IsWalking) return 0f;

            float lift = Mathf.Max(0f, this.bodySettings.RideDrop - StandSlack);
            float share = this.gaitSettings.Overreach * StandReach;
            for (int i = 0; i < this.legs.Length; i++)
            {
                CatnapLeg leg = this.legs[i];
                if (!leg.IsIntact || !this._gait.IsPlanted(i) || this._gait.IsSwinging(i)) continue;

                Vector2 hip = leg.HipWorld;
                Vector2 ankle = leg.AnkleWorld;
                float reach = leg.Reach * share;
                float across = Mathf.Abs(hip.x - ankle.x);
                if (across >= reach) return 0f;

                float room = (ankle.y + Mathf.Sqrt((reach * reach) - (across * across))) - hip.y;
                lift = Mathf.Min(lift, this._standLift + room);
            }
            return Mathf.Max(lift, 0f);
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

        // A leg the attack moves (the kick's, the stomp's) is posed by it and left out of the step cycle.
        private void StepLegs(float command, float dt)
        {
            for (int i = 0; i < this.legs.Length; i++)
            {
                CatnapLeg leg = this.legs[i];
                bool isLost = !leg.IsIntact || leg.IsHeld();
                this._attackPosed[i] = !isLost && this._attack.PoseLeg(i);
                this._skip[i] = isLost || this._attackPosed[i];
            }

            bool isChasing = this.IsChasing();
            float duty = isChasing ? this.gaitSettings.ChaseDuty : this.gaitSettings.WalkDuty;
            float stride = isChasing ? this.gaitSettings.ChaseStride : this.gaitSettings.Stride;
            float facing = this.FacingSign;
            this._gait.Step(this.gaitSettings, command * facing, duty, stride, facing, this._skip, true, this._pace, dt);

            for (int i = 0; i < this.legs.Length; i++)
            {
                CatnapLeg leg = this.legs[i];
                if (!leg.IsIntact || leg.IsHeld())
                {
                    leg.Release();
                    continue;
                }

                if (this._attackPosed[i])
                {
                    leg.Drive(this.gaitSettings, this._pace * this.attackSettings.AttackLegBoost * this._attack.LegBoostShare, dt,
                        this._attack.BracesLegs);
                    continue;
                }

                leg.Solve(this._gait.AnkleTarget(i, this.gaitSettings, this.transform), this._gait.PawAngle(i, this.gaitSettings, this.transform));
                leg.Drive(this.gaitSettings, this._pace, dt);
            }
        }

        // Afloat: every leg not held hangs in its authored pose.
        private void HangLegs(float dt)
        {
            this._suspension.ForgetAnchor();
            this._gait.Forget();
            foreach (CatnapLeg leg in this.legs)
            {
                if (!leg.IsIntact || leg.IsHeld())
                {
                    leg.Release();
                    continue;
                }

                leg.Pose(0f, 0f, 0f);
                leg.Drive(this.gaitSettings, this._pace, dt);
            }
        }

        /// <summary>
        /// The stomp's body: the hindquarters, chest and head turn as one about the hind hips toward the attack's pitch,
        /// the hips held on the attack's pivot (where they stood, moved forward by the lunge), every body's velocity set
        /// directly. Reared up, the fore probes find no footing, so the suspension could not hold the chest up; the
        /// planted hind legs only steer. O(torso).
        /// </summary>
        private void CarryRear(float dt)
        {
            float facing = this.FacingSign;
            float pitch = MonsterGeometry.SignedAngle(Vector2.up, this.Core.transform.up) * facing;
            if (this.IsRigAgainstWall()) this._attack.BlockRear(pitch);
            Vector2 pivot;
            float targetPitch;
            Vector2 hips;
            if (!this._attack.TryGetBodyPose(out pivot, out targetPitch) || !this.MeanHip(1, out hips)) return;

            this._gait.Forget();
            this._suspension.ForgetAnchor();
            float limit = this.attackSettings.MaxRearSpin;
            float spin = Mathf.Clamp(Mathf.DeltaAngle(pitch, targetPitch) / dt, -limit, limit) * facing;
            float spinRadians = spin * Mathf.Deg2Rad;
            Vector2 follow = Vector2.ClampMagnitude((pivot - hips) * RearFollowRate, MaxRearSpeed);
            // The head turns back most of the body's pitch, so it keeps looking ahead (the mock-up's 0.7): spun with the
            // body it stared at the sky at the top, and left to the neck's servo it lagged the slam and swung into a wall
            // ahead (Play Mode and headless 2026-12-02). Steered to its own pitch rather than given a share of the
            // body's spin: the share overshot as the slam stopped and nodded the head 21 degrees down at the impact.
            float headPitch = MonsterGeometry.SignedAngle(Vector2.up, this.head.transform.up) * facing;
            float headTarget = targetPitch * (1f - RearHeadCounterTurn);
            float headSpin = Mathf.Clamp(Mathf.DeltaAngle(headPitch, headTarget) / dt, -limit, limit) * facing;
            for (int i = 0; i < this._torso.Length; i++)
            {
                if (this._torso[i] == this.head) continue;

                Rigidbody2D body = this._torso[i].Body;
                Vector2 arm = LunaPhysicsCompat.WorldCenterOfMass(body) - hips;
                body.linearVelocity = follow + (new Vector2(-arm.y, arm.x) * spinRadians);
                body.angularVelocity = spin;
            }
            // Turned about the neck on the moving chest; the neck's posture motor is off meanwhile (DrivePosture).
            if (this._neck && this._neck.connectedBody)
            {
                PrototypeRig.SetTurn(this._neck.connectedBody, this.head.Body, PrototypeRig.JointPoint(this._neck), headSpin);
            }
        }

        // Any body of the rig against the ground layers, the contact's normal facing back against the facing: a wall or a
        // ledge's side, not the floor. The tucked fore legs reach farthest ahead as it rears. O(bodies × contacts).
        private bool IsRigAgainstWall()
        {
            // Luna port: a short cast ahead of each body stands in for its contacts.
            Vector2 ahead = new Vector2(this.FacingSign, 0f);
            for (int i = 0; i < this._rigBodyCount; i++)
            {
                Vector2 normal;
                float room = CatnapProbe.Room(this._rigBodies[i], ahead, WallTouch, this._groundMask, out normal);
                if ((room < WallTouch) && ((normal.x * this.FacingSign) < -WallNormal)) return true;
            }
            return false;
        }

        /// <summary>
        /// The waist and the neck, each a velocity servo toward its target under a torque ceiling scaled by the mass it
        /// carries. The waist sways with the step cycle while walking; the neck turns against the chest's tilt, so the
        /// head stays level as a cat's does.
        /// </summary>
        private void DrivePosture()
        {
            float mirror = PrototypeRig.Mirror(this.transform);
            float sway = this.IsWalking ? this.bodySettings.SpineSway * Mathf.Sin(this._gait.Clock * 2f * Mathf.PI) : 0f;
            float chestTilt = Mathf.DeltaAngle(this._chestRest, PrototypeRig.RigAngle(this.transform, this.chest.transform));
            float waistTarget = this._waistRest + sway;
            float neckTarget = this._neckRest - (this.bodySettings.HeadStabilization * chestTilt);
            Vector2 aim;
            if (this._breath && this._breath.TryGetAim(out aim))
            {
                float relative = Mathf.DeltaAngle(PrototypeRig.RigAngle(this.transform, this.chest.transform), PrototypeRig.RigAngle(this.transform, this.head.transform));
                float error = Vector2.SignedAngle(this._breath.MuzzleAxis, aim - this._breath.MuzzlePosition) * mirror;
                neckTarget = this._neckRest + Mathf.Clamp(Mathf.DeltaAngle(this._neckRest, relative + error), -this._breath.MaxPitchDown, this._breath.MaxPitchUp);
            }
            this.Servo(this._waist, waistTarget, this._waistTorque, mirror);
            // The stomp steers the head itself (CarryRear): the motor fought it and the head nodded 15-21 degrees
            // down at the impact.
            if (this.IsRearing) PrototypeRig.Release(this._neck);
            else this.Servo(this._neck, neckTarget, this._neckTorque, mirror);
        }

        private void Servo(HingeJoint2D hinge, float target, float torque, float mirror)
        {
            if (!hinge || !hinge.enabled || !hinge.connectedBody) return;

            float relative = Mathf.DeltaAngle(PrototypeRig.RigAngle(this.transform, hinge.connectedBody.transform), PrototypeRig.RigAngle(this.transform, hinge.transform));
            float error = Mathf.DeltaAngle(relative, target);
            float rate = PrototypeRig.ServoRate(error, this.bodySettings.PostureGain * this._pace, this.bodySettings.PostureMaxSpeed * this._pace);
            PrototypeRig.Drive(hinge, rate, torque, mirror);
        }

        /// <summary>The air-righting reflex (GD 2026-11-30): with nothing under it and nothing touching, a PD on the
        /// rig's inertia turns the chest's up axis toward world up, so the legs, hanging in their authored pose, meet
        /// the ground first.</summary>
        private void RightInAir()
        {
            Rigidbody2D core = this.Core;
            float tilt = MonsterGeometry.SignedAngle(core.transform.TransformVector(Vector3.up), Vector2.up) * Mathf.Deg2Rad;
            float spin = core.angularVelocity * Mathf.Deg2Rad;
            float max = this.bodySettings.MaxRightingAccel;
            float accel = Mathf.Clamp((tilt * this.bodySettings.RightingStiffness) - (spin * this.bodySettings.RightingDamping), -max, max);
            this.TurnRig(accel);
        }

        // Turns the whole rig as one about its centre of mass at angularAcceleration rad/s²: each body gets its share of
        // the couple. The rig's whole torque put on the core alone spun it at 700 degrees/s in one step, and its joints
        // flung the rig 30 u/s up (headless 2026-12-01). O(bodies).
        private void TurnRig(float angularAcceleration)
        {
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
            for (int i = 0; i < this._rigBodyCount; i++)
            {
                Rigidbody2D body = this._rigBodies[i];
                Vector2 arm = LunaPhysicsCompat.WorldCenterOfMass(body) - pivot;
                body.AddTorque(angularAcceleration * body.inertia);
                body.AddForce(new Vector2(-arm.y, arm.x) * (angularAcceleration * body.mass));
            }
        }

        /// <summary>A dragged rig clear of the ground loses its turn rate as a pure couple about its centre of mass, so
        /// it settles hanging instead of swinging on round (The Prototype's). O(bodies).</summary>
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
            float deceleration = -this.Core.angularVelocity * Mathf.Deg2Rad * damping;
            for (int i = 0; i < this._rigBodyCount; i++)
            {
                Rigidbody2D body = this._rigBodies[i];
                Vector2 arm = LunaPhysicsCompat.WorldCenterOfMass(body) - pivot;
                body.AddTorque(deceleration * body.inertia);
                body.AddForce(new Vector2(-arm.y, arm.x) * (deceleration * body.mass));
            }
        }

        private bool AnyGrabbed()
        {
            foreach (MonsterPart part in this._parts)
            {
                if (part && part.IsPresent && (part.GrabCount > 0)) return true;
            }
            return false;
        }

        private bool IsTouchingGround()
        {
            for (int i = 0; i < this._carriedCount; i++)
            {
                if (CatnapProbe.IsTouching(this._carried[i], this._groundMask)) return true;
            }
            return false;
        }

        private void GoDormant()
        {
            if (this._isDormant) return;

            this._isDormant = true;
            this._attack.Cancel();
            this._attack.Restore();
            this._hosted?.Cancel();
            if (this._breath) this._breath.ResetState();
            this.ReleaseMotors();
        }

        private void ReleaseMotors()
        {
            foreach (CatnapLeg leg in this.legs)
            {
                leg.Release();
            }
            PrototypeRig.Release(this._waist);
            PrototypeRig.Release(this._neck);
        }

        private bool IsMovingWithRig(MonsterPart part)
        {
            return part && part.IsPresent && part.transform.IsChildOf(this.transform) && (part.Body.bodyType == RigidbodyType2D.Dynamic);
        }

        /// <summary>Re-reads which bodies are still on the rig when a piece came off: the bodies the roll-over and the
        /// leap move, the mass each pair carries and the rig's rotational inertia about the chest (Σ I + m r²).
        /// O(parts), only on a change.</summary>
        private void RefreshPresence()
        {
            int present = 0;
            foreach (MonsterPart part in this._parts)
            {
                if (part && part.IsPresent) present++;
            }
            if (present == this._presentCount) return;

            this._presentCount = present;
            this._rigBodyCount = 0;
            this._carriedCount = 0;
            this._carriedMass = 0f;
            this._inertia = 0f;
            this._pairMasses[0] = 0f;
            this._pairMasses[1] = 0f;
            Vector2 pivot = LunaPhysicsCompat.WorldCenterOfMass(this.Core);
            Transform front = this.chest.transform;
            foreach (MonsterPart part in this._parts)
            {
                if (!this.IsMovingWithRig(part)) continue;

                Rigidbody2D body = part.Body;
                this._rigBodies[this._rigBodyCount++] = body;
                this._carried[this._carriedCount++] = body;
                this._carriedMass += body.mass;
                this._pairMasses[part.transform.IsChildOf(front) ? 0 : 1] += body.mass;
                this._inertia += body.inertia + (body.mass * (LunaPhysicsCompat.WorldCenterOfMass(body) - pivot).sqrMagnitude);
            }
        }

        /// <summary>
        /// Flips the root's x scale around a pivot under the waist, mirroring the velocity of every piece still on the
        /// rig with it, as <c>PrototypeStance.Mirror</c> does. The source then re-seated each hinge's limits around the
        /// angle it reads after the flip (Physics2D.SyncTransforms first). Luna has no SyncTransforms, so here the limits
        /// are switched off for the step the flip is synced in and re-seated at the start of the next one
        /// (<see cref="ReseatLimits"/>), from the angle each hinge reads then: the same rule, one step later.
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
                this._reseatRigTurn.Add(RigTurn(hinge));
                hinge.useLimits = false;
            }

            Transform root = this.transform;
            Vector3 pivot = new Vector3(this.Core.position.x, root.position.y, root.position.z);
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
            this._suspension.ForgetAnchor();
        }

        /// <summary>
        /// Gives the hinges a turn switched off their limits back, re-seated about the angle each read at the flip:
        /// <c>min = after - (max - before)</c>, <c>max = after + (before - min)</c> (source Mirror). That angle is the one
        /// read now less what the joint turned meanwhile: the rig-frame turn (unchanged by the flip) moved by Δ, and a
        /// rig-frame turn reads as <c>-mirror × Δ</c> on the hinge (PrototypeRig.Drive's measured rule), so
        /// <c>after = jointAngle + mirror × Δ</c>. Read without that, each turn of a moving rig shifted the limits by a few
        /// degrees and the shift added up over turns (review 2026-12-08). O(hinges), only on the step after a turn.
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
                float moved = Mathf.DeltaAngle(this._reseatRigTurn[i], RigTurn(hinge));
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

        /// <summary>Builds the runtime parts once, on the rig as authored. False, with the component disabled, when the
        /// prefab's rig is incomplete.</summary>
        private bool BuildParts()
        {
            if (this._parts != null) return true;

            if (!this.HasRig())
            {
                Debug.LogError("[CatnapStance] '" + this.name + "' is missing a torso piece, the head or a leg; rebuild the prefab.", this);
                this.enabled = false;
                return false;
            }

            this._parts = this.GetComponentsInChildren<MonsterPart>(true);
            this._rigBodies = new Rigidbody2D[this._parts.Length];
            this._carried = new Rigidbody2D[this._parts.Length];
            this._skip = new bool[this.legs.Length];
            this._attackPosed = new bool[this.legs.Length];
            this._brain = this.GetComponent<MonsterBrain>();
            this._groundMask = this.groundMask.value;
            this._pairBodies[0] = this.chest.Body;
            this._pairBodies[1] = this.hindquarters.Body;

            Transform rig = this.transform;
            for (int pair = 0; pair < CatnapSuspension.PairCount; pair++)
            {
                float height = 0f;
                Vector2 rest = Vector2.zero;
                int count = 0;
                foreach (CatnapLeg leg in this.legs)
                {
                    if (leg.IsFront != (pair == 0)) continue;

                    leg.Build(rig);
                    height += rig.InverseTransformPoint(leg.HipWorld).y;
                    rest += leg.RestOffset;
                    count++;
                }

                // Both legs of a pair stand on one rest spot, so the far side steps as the near side does. Each drawn
                // its own, the far fore paw sat 0.36 u further ahead: its led landing fell past its reach every step
                // and it landed under its hip instead, 0.76 u short of the near one (headless 2026-12-01).
                rest /= Mathf.Max(count, 1);
                foreach (CatnapLeg leg in this.legs)
                {
                    if (leg.IsFront == (pair == 0)) leg.ShareRest(rest);
                }
                // The root sits on the soles as built: a hip's height in the rig frame is its height over the ground.
                this._baseRides[pair] = (height / Mathf.Max(count, 1)) - this.bodySettings.RideDrop;
                this._rides[pair] = this._baseRides[pair];
            }
            this._standLift = this.bodySettings.RideDrop;

            this._waist = this.chest.Hinge;
            this._neck = this.head.Hinge;
            this._chestRest = PrototypeRig.RigAngle(rig, this.chest.transform);
            this._waistRest = Mathf.DeltaAngle(PrototypeRig.RigAngle(rig, this.hindquarters.transform), this._chestRest);
            this._neckRest = Mathf.DeltaAngle(this._chestRest, PrototypeRig.RigAngle(rig, this.head.transform));
            this._waistTorque = this.bodySettings.WaistTorquePerKilogram * CarriedMass(this.chest.transform);
            this._neckTorque = this.bodySettings.NeckTorquePerKilogram * CarriedMass(this.head.transform);

            this._gait = new CatnapGait(this.legs, this.groundMask.value);
            this._suspension = new CatnapSuspension();
            this._torso = new[] { this.hindquarters, this.chest, this.head };
            CatnapTail tail = this.GetComponent<CatnapTail>();
            this._breath = this.GetComponent<MonsterFireBreath>();
            this._hosted = this.GetComponent<ICatnapHostedAttack>();
            this._attack = new CatnapAttack(this, this.attackSettings, this.legs, rig, this.hindquarters.transform, tail ? tail.Chain : null,
                this.groundMask.value, this.OnBlow);
            this._recovery = new CatnapRecovery();
            this._jointGuard = new PrototypeJointGuard(rig);
            return true;
        }

        private void OnBlow(CatnapBlow blow, Vector2 point, Vector2 direction)
        {
            System.Action<CatnapBlow, Vector2, Vector2> handler = this.BlowLanded;
            if (handler != null) handler(blow, point, direction);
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
            if (!this.hindquarters || !this.chest || !this.head || !this.chest.Hinge || !this.head.Hinge) return false;
            if ((this.legs == null) || (this.legs.Length != 4)) return false;

            foreach (CatnapLeg leg in this.legs)
            {
                if ((leg == null) || !leg.HasParts) return false;
            }
            return true;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(MonsterPart hindquartersPart, MonsterPart chestPart, MonsterPart headPart, CatnapLeg[] rigLegs, LayerMask ground)
        {
            this.hindquarters = hindquartersPart;
            this.chest = chestPart;
            this.head = headPart;
            this.legs = rigLegs;
            this.groundMask = ground;
        }
#endif
    }
}
