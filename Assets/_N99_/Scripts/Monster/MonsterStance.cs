using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The monster's body controller: a port of the reference's HuggyStance, its own mechanism rather than the
    /// project's character ragdoll. An Animator plays clips that write each part's rest angle and four tracks on this
    /// component - distance walked, pelvis height, and whether each foot is down - and every physics step turns
    /// those into forces on a fully dynamic rig:
    /// <list type="number">
    /// <item>each part's own pose drive turns it toward its rest angle (<see cref="MonsterPart.DrivePose"/>);</item>
    /// <item>the feet take grip or slip from the foot tracks (<see cref="MonsterFootContact"/>);</item>
    /// <item>the pelvis pin carries the torso to the point the tracks give, the upright hold keeps its angle, the leg
    /// IK aims the legs at the real ground, and the hinge motors follow the clip (<see cref="MonsterPelvisPin"/>,
    /// <see cref="MonsterLegReach"/>, <see cref="MonsterBoneMuscles"/>);</item>
    /// <item>a pin lost for too long drops the rig into a real ragdoll, which gets back up through a get-up clip
    /// once it has settled (<see cref="MonsterRagdollSwitch"/>, <see cref="MonsterGetUpSequence"/>).</item>
    /// </list>
    /// The rig faces by the sign of its root's x scale, as the reference does, so hinge limits and offsets mirror
    /// with it. Everything is measured against the root's scale (<c>rigScale</c>), the way the reference supports a
    /// resized Huggy.
    /// <para>
    /// Playable port (Huggy Wuggy Monster and Nightmare only): the Ice Gun freeze, the balloon float, the chill pace
    /// and the vortex drift are not ported; a monster is instantiated on placement (no pool), so it initializes in
    /// Start. Luna: worldCenterOfMass goes through <see cref="LunaPhysicsCompat"/>.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MonsterStance : MonoBehaviour, IMonsterBody, IMonsterLocomotion
    {
        private const float RescaleEpsilon = 0.001f;
        private const float RescaleSettleSeconds = 0.5f;
        // Standing, the pelvis moves over the feet at up to this speed (units/s at rig scale 1), and lets a gap this
        // small (units at rig scale 1) be: a weight shift, not a slide.
        private const float StanceShiftRate = 0.4f;
        private const float StanceDeadband = 0.01f;
        // The pelvis counts as caught up with the pin's set point within this distance, units, and below this speed,
        // units per second, both at rig scale 1 (see CenterOverFeet).
        private const float SettledDistance = 0.05f;
        private const float SettledSpeed = 0.1f;
        // How close below its set point (units at rig scale 1) the pelvis counts as risen out of a squat.
        private const float SquatRisenDistance = 0.1f;

        [Header("Bones")]
        [SerializeField] private Rigidbody2D torso;
        [SerializeField] private HingeJoint2D neck;
        [Tooltip("Near foot first (name ending NF), then far foot (FF).")]
        [SerializeField] private Rigidbody2D[] feet;
        [SerializeField] private Animator animator;
        [SerializeField] private LayerMask groundMask = ~0;

        [Header("Clip tracks (written by the animation clips; the field names are the clips' bindings)")]
        [Tooltip("Distance walked, units. Its growth per second is the walking speed. A clip without the track holds it.")]
        [SerializeField] private float distance;

        [Tooltip("Pelvis height over the ground, units. A clip without the track holds this value.")]
        [SerializeField] private float height = 2.15f;

        [Tooltip("Is the near foot supporting the body? On: grip and it lies along the ground. Off: it swings frictionless.")]
        [SerializeField] private bool nearFootGrounded = true;

        [Tooltip("The same for the far foot.")]
        [SerializeField] private bool farFootGrounded = true;

        [Header("Settings")]
        [SerializeField] private MonsterFollowSettings follow = new MonsterFollowSettings();
        [SerializeField] private MonsterMuscleSettings muscleSettings = new MonsterMuscleSettings();
        [SerializeField] private MonsterFootSettings footSettings = new MonsterFootSettings();
        [SerializeField] private MonsterPelvisSettings pelvisSettings = new MonsterPelvisSettings();
        [SerializeField] private MonsterRagdollSettings ragdollSettings = new MonsterRagdollSettings();
        [SerializeField] private MonsterGetUpSettings getUpSettings = new MonsterGetUpSettings();
        [SerializeField] private MonsterAttackSettings attackSettings = new MonsterAttackSettings();

        private MonsterPart _torsoPart;
        private MonsterPart[] _parts;
        private Rigidbody2D[] _bodies;
        private MonsterClipState _clip;
        private MonsterRigBoneSet _boneSet;
        private MonsterGroundProbe _probe;
        private MonsterFootContact _footContact;
        private MonsterBoneMuscles _muscles;
        private MonsterLegReach _legReach;
        private MonsterPelvisPin _pin;
        private MonsterGetUpSequence _getUp;
        private MonsterRagdollSwitch _ragdoll;
        private MonsterWalkInput _walkInput;
        private IMonsterStanceAttack _attack;

        public MonsterFollowBone BoneOf(MonsterPart part)
        {
            foreach (var bone in this._boneSet.Bones)
                if (bone.Part == part) return bone;
            return null;
        }
        private bool _isInitialized;
        private bool _isIncapacitated;
        private bool _isRelaxLimp;
        private bool _isInSquat;
        private float _rigScale = 1f;
        private float _rescaleSettleLeft;
        private float _rescaledDriftAllowance;

        public Rigidbody2D Torso => this.torso;

        Rigidbody2D IMonsterBody.Core => this.torso;

        /// <summary>The head's body (the neck hinge sits on it); null once the neck is cut on death.</summary>
        public Rigidbody2D Head => this.neck ? this.neck.attachedRigidbody : null;

        // Private: callers walk the body through SetWalk (IMonsterLocomotion).
        private MonsterWalkInput WalkInput
        {
            get
            {
                this.BuildParts();
                return this._walkInput;
            }
        }

        /// <summary>Dead or headless: the rig has been let go of for good.</summary>
        public bool IsCollapsed { get; private set; }

        public bool KeepsLimbsOnDeath => false;

        /// <summary>A piece of an arm is gone.</summary>
        public bool IsArmLost => this._isInitialized && !this._boneSet.HasEveryArm;

        /// <summary>
        /// The arms can no longer strike, so the monster stops moving on its own as well; the body still moves under
        /// physics. By default a piece of either arm lost is enough (GDD Mechanic XIX §4.2). A monster set to fight
        /// one-armed (<see cref="MonsterAttackSettings.FightsOneArmed"/>, GD 2026-12-03) is disarmed only once no arm
        /// is whole, and until then walks, turns and strikes with the arm left.
        /// </summary>
        public bool IsDisarmed => this._isInitialized && this._attack.NeedsArms
                                  && (this.attackSettings.FightsOneArmed ? !this._boneSet.HasWholeArm : !this._boneSet.HasEveryArm);

        bool IMonsterLocomotion.IsActionLost => this.IsDisarmed;

        public bool IsIncapacitated => this._isIncapacitated;

        public bool IsRagdoll => (this._ragdoll != null) && this._ragdoll.IsActive;

        public bool IsGettingUp => (this._getUp != null) && this._getUp.IsGettingUp;

        public bool IsFallen => this.IsCollapsed || this._isIncapacitated || this.IsRagdoll || this.IsGettingUp;

        // A collapsed rig's Animator is off, so its clip state is frozen at whatever it was playing.
        public bool IsWalking => !this.IsCollapsed && (this._clip != null) && (this._clip.Current == MonsterClipState.Walk);

        public bool IsDragged { get; private set; }

        /// <summary>Standing calmly on its own, where a turn cannot disturb a clip or a fall, and still able to move
        /// on its own (not disarmed).</summary>
        public bool CanTurn => this._isInitialized && !this.IsFallen && !this.IsDragged && !this._attack.IsActive && !this._attack.IsRooted && !this.IsDisarmed
                               && (this._clip.Current == MonsterClipState.Stand) && !this._clip.InTransition;

        /// <summary>Horizontal gap to a target's head within which the brain starts a slam, units.</summary>
        public float AttackRange => this.attackSettings.AttackRange;

        public MonsterAttackPhase AttackPhase => (this._attack != null) ? this._attack.Phase : MonsterAttackPhase.Idle;

        /// <summary>A slam is winding up, striking or holding.</summary>
        public bool IsAttacking => (this._attack != null) && this._attack.IsActive;

        /// <summary>The arms are coming down or holding down; the brain keeps the monster standing meanwhile.</summary>
        public bool IsStriking => (this._attack != null) && this._attack.IsDamaging;

        public bool IsStrikingWith(Rigidbody2D body) => (this._attack != null) && this._attack.IsStrikingWith(body);

        /// <summary>The arm slamming now, in rig order (0 or 1 on Verity Monster), or -1 while idle. Hands alternate between slams.</summary>
        public int AttackArm => (this._attack != null) ? this._attack.ArmIndex : -1;

        /// <summary>Characters the slams have damaged since the last spawn. Diagnostics and tests.</summary>
        public int AttackHits => (this._attack != null) ? this._attack.HitCount : 0;

        /// <summary>+1 facing right, -1 facing left.</summary>
        public float FacingSign => (this.torso.transform.lossyScale.x < 0f) ? -1f : 1f;

        /// <summary>The leg IK's current weight per leg, for diagnostics and tests.</summary>
        public MonsterIkLeg[] Legs => this._boneSet != null ? this._boneSet.Legs : new MonsterIkLeg[0];

        private float TorsoTargetAngle => this._torsoPart ? this._torsoPart.RestRotation * this.FacingSign : 0f;

        private MonsterFootTracks FootTracks => new MonsterFootTracks(this.nearFootGrounded, this.farFootGrounded);

        /// <summary>
        /// Builds the rig's runtime parts once and puts the body into the state a freshly placed monster is in:
        /// standing clip, no pin, no ragdoll, facing right, nothing grabbed. Runs from Start (a placed monster is a
        /// fresh instance); editor tests call it directly.
        /// </summary>
        public void Initialize()
        {
            this.BuildParts();
            if (this._torsoPart) this._torsoPart.IsRelaxed = true;
            this._boneSet.Collect();
            this._ragdoll.CollectParts();

            if (this.animator) this.animator.enabled = true;
            this.IsCollapsed = false;
            this._isIncapacitated = false;
            this._isRelaxLimp = false;
            this.IsDragged = false;
            this._walkInput.Resume();
            this._ragdoll.Release();
            this._getUp.Interrupt();
            this._boneSet.ReleaseMotors();
            this._boneSet.ForgetMotorSigns();
            this._footContact.Restore();
            this._probe.Forget();
            this._pin.Forget();
            this._clip.SetSpeed(1f);
            this._clip.SetPace(1f);
            this._clip.Enter(MonsterClipState.Stand);
            this._attack.Reset();
            foreach (MonsterPart part in this._parts)
            {
                if (part) part.ClearGrabs();
            }

            if (this.FacingSign < 0f) this.Mirror();
            this._isInitialized = true;
        }

        /// <summary>
        /// Turns the rig to face <paramref name="sign"/> (+1 right, -1 left). The reference mirrors a character by
        /// flipping its root's x scale; the root's pivot is moved under the torso first, so the body mirrors in
        /// place rather than jumping across the spawn point.
        /// </summary>
        public void Face(float sign)
        {
            this.BuildParts();
            if (Mathf.Approximately(Mathf.Sign(sign), this.FacingSign)) return;
            this.Mirror();
        }

        /// <summary>
        /// Drops the rig into a ragdoll now, as if its pin had been lost: limp, motors off, clip back to Stand. It
        /// gets back up on its own once it settles. False when it is already down or not set up yet.
        /// </summary>
        public bool Knockdown()
        {
            if (!this._isInitialized || this.IsCollapsed || this._isIncapacitated || this._ragdoll.IsActive) return false;
            this._ragdoll.Enter();
            return true;
        }

        /// <summary>
        /// Starts a one-handed slam with the next hand in turn: the arm rises for the windup, then the fist comes
        /// down like a drum stick. False while it cannot swing (down, grabbed, missing a leg), while a slam runs, or
        /// during the cooldown.
        /// </summary>
        public bool Attack()
        {
            if (!this._isInitialized || !this.CanSwing()) return false;
            return this._attack.Begin();
        }

        /// <summary>Brings the next strike down on <paramref name="point"/> (a target's head), whatever the monster's
        /// size. Re-aimed every step while the target moves; without an aim the strike uses the fixed pose.</summary>
        public void AimAttack(Vector2 point)
        {
            this._attack?.Aim(point);
        }

        public void ClearAttackAim()
        {
            this._attack?.ClearAim();
        }

        /// <summary>Stops a running slam where it is and switches its damage off, the way a miss ends: the
        /// cooldown starts. Damage already dealt stays. Nothing happens while no slam runs.</summary>
        public void CancelAttack()
        {
            this._attack?.Cancel();
        }

        /// <summary>Walks toward world x sign <paramref name="moveInput"/> while controlled, through
        /// <see cref="WalkInput"/>; uncontrolled, it stands.</summary>
        public void SetWalk(bool isControlled, float moveInput)
        {
            // A squat plants both feet; the stride's momentum carries the body in. Squatting mid-stride on one
            // supporting leg sank 1.0-1.2 u for a 0.8 u squat, and the monster fell (headless 2026-11-30).
            if (this._isInSquat) isControlled = false;
            if ((this._attack != null) && this._attack.IsRooted) isControlled = false;
            MonsterWalkInput input = this.WalkInput;
            input.SetControlled(isControlled);
            if (isControlled) input.MoveInput = moveInput;
        }

        private void Start()
        {
            if (!this._isInitialized) this.Initialize();
        }

        private void OnEnable()
        {
            if (this._torsoPart) this._torsoPart.IsRelaxed = true;
        }

        private void OnDisable()
        {
            if (!this.IsCollapsed) this._ragdoll?.Release();
            this._boneSet?.ReleaseMotors();
            this._footContact?.Restore();
            this._getUp?.Abort();
            this._pin?.Forget();
            this._attack?.Abort();
        }

        private void OnDestroy()
        {
            this._footContact?.Dispose();
        }

        private void FixedUpdate()
        {
            if (this._isInitialized) this.Step(Time.fixedDeltaTime);
        }

        /// <summary>
        /// One physics step of the stance, in the reference's order. Public so the editor harness can step the
        /// rig with Physics2D.Simulate outside play mode.
        /// </summary>
        public void Step(float dt)
        {
            if (this.IsCollapsed) return;
            if (!this.torso || this._boneSet.IsHeadLost)
            {
                this.Collapse();
                return;
            }

            this._boneSet.RefreshPresence();
            if (this._boneSet.HasPresenceChanged) this._pin.SetRigMass(this._boneSet.PresentMass);

            this.FollowRigScale(dt);
            this._isIncapacitated = !this.HasEveryLeg();
            bool isRelaxed = this._isIncapacitated;
            this.UpdateRelaxLimp(isRelaxed);
            if (!isRelaxed) this._walkInput.Tick();
            this.IsDragged = this.AnyGrabbed();
            if (!this.CanSwing()) this._attack.Abort();
            this._attack.Tick(dt);

            this.DrivePoses(dt);

            float groundY;
            if (!this._probe.UpdateReference(dt, this.torso.position, this._getUp.IsGettingUp, out groundY))
            {
                this._pin.Forget();
                return;
            }

            this._footContact.Update(dt, this._ragdoll.IsActive, this.FootTracks, this.footSettings, this._probe, this._attack.LiftedFoot);
            this._attack.GroundY = groundY;
            this.UpdateClipState();
            this._getUp.UpdateHold(dt);
            this.FollowFacing();

            float torsoY = this.torso.position.y;
            float tilt = Mathf.Abs(Mathf.DeltaAngle(this.torso.rotation, this.TorsoTargetAngle));
            float lift = this._getUp.UpdateHoldWeight(isRelaxed, this._ragdoll.IsActive, tilt);
            if (this._ragdoll.IsActive)
            {
                this._rescaledDriftAllowance = 0f;
                this._ragdoll.UpdateSettle(dt, !isRelaxed);
                return;
            }

            bool isCarried = !this._getUp.IsGettingUp && (torsoY - groundY > this._rigScale * this.height * this.pelvisSettings.LiftReleaseFactor);
            if ((lift <= 0f) || isCarried)
            {
                this._pin.Forget();
                return;
            }

            if (this.IsDragged || this._attack.ConsumePinRebase()) this._pin.Rebase();
            // An uppercut squats by lowering the pelvis set point; the leg IK folds the knees to keep the feet down.
            this._pin.UpdateTarget(dt, groundY, this.distance * this._rigScale, this.height * this._rigScale, this._attack.Squat * this._rigScale,
                this._attack.Lunge * this._rigScale * this.FacingSign);
            this.TrackSquat();
            // A squat leads the pelvis like a clip until the body is back up: at the standing pin scale a monster
            // standing still sank 0.25 u of a 0.8 u squat, and one out of a squat stalled half risen, knees at
            // 110 degrees, and fell (headless 2026-11-30).
            bool isClipLed = this._clip.IsWalk || this._getUp.IsGettingUp || this._isInSquat;
            this.CenterOverFeet(dt);
            if (!this._attack.IsPosingLegs) this._legReach.Solve(dt, this._pin.Target, this.TorsoTargetAngle, this.torso.transform.lossyScale);
            this.CompensateNeckGravity();
            this._pin.HoldUpright(lift * this._attack.PinScale, this.TorsoTargetAngle);
            this._muscles.Drive(lift, this.FacingSign, this._getUp.Blend, this._getUp.TorqueScale * this._rigScale);

            this.WatchForFall(dt, tilt);
            if (!this.IsDragged && (this.follow.PinStiffness > 0f)) this._pin.Apply(lift * this._attack.PinScale,
                isClipLed ? 1f : Mathf.Lerp(this.follow.StandPinScale, 1f, this._attack.PinLead));
        }

        /// <summary>From the first step of a squat until the pelvis is back within
        /// <see cref="SquatRisenDistance"/> of its set point.</summary>
        private void TrackSquat()
        {
            if (this._attack.Squat > 0f)
            {
                this._isInSquat = true;
                return;
            }

            if (this._isInSquat && (this.torso.position.y >= this._pin.Target.y - (SquatRisenDistance * this._rigScale)))
            {
                this._isInSquat = false;
            }
        }

        /// <summary>
        /// Standing still, eases the pin's set point over the feet, as a person shifts their weight back over their
        /// soles. A slam that lands, a shove or a stop mid-stride can leave the soles planted away from where the
        /// Stand clip puts them; the pin and the soles' grip then held the legs slanted for good (measured in Play
        /// Mode after slamming a human: feet 0.3 u behind the pelvis, trunk 2.6° forward).
        /// </summary>
        private void CenterOverFeet(float dt)
        {
            if ((this._clip.Current != MonsterClipState.Stand) || this._clip.InTransition || this._getUp.IsGettingUp
                || this._attack.IsPosing || this.IsDragged)
            {
                return;
            }
            // Only once the pelvis has caught up with the set point: it follows through a spring, a beat late, and
            // shifted on while it lagged, the set point ran past the feet, reversed and never settled - after a drop from
            // 2-12 u Verity Monster swayed 0.3 u back and forth at about 1.5 Hz for as long as it stood (Play Mode
            // 2026-12-03). Measured from the set point instead, the shove that should move it was ignored and the rig
            // got up after a knockdown in 4 of 9 cases against 9 of 9.
            if (!this.HasPelvisSettled()) return;
            // Against the clip's trunk angle, not the actual one: a trunk leaning with slanted legs would otherwise
            // read as feet in place.
            float offset;
            if (!this._legReach.TryFootOffset(this.torso.position, this.TorsoTargetAngle, this.torso.transform.lossyScale, out offset)) return;

            float deadband = StanceDeadband * this._rigScale;
            if (Mathf.Abs(offset) <= deadband) return;
            float shift = Mathf.Min(Mathf.Abs(offset) - deadband, StanceShiftRate * this._rigScale * dt);
            this._pin.Shift(Mathf.Sign(offset) * shift);
        }

        private bool HasPelvisSettled()
        {
            float near = SettledDistance * this._rigScale;
            float slow = SettledSpeed * this._rigScale;
            return ((this.torso.position - this._pin.Target).sqrMagnitude <= (near * near)) && (this.torso.linearVelocity.sqrMagnitude <= (slow * slow));
        }

        /// <summary>
        /// Counts the pin as lost when the pelvis drifted past the allowance (outside a squat) or (outside a get-up)
        /// leaned past the clip's angle. Right after a resize the allowance absorbs the drift the new size caused, then only shrinks.
        /// </summary>
        private void WatchForFall(float dt, float tilt)
        {
            float drift = Vector2.Distance(this._pin.Intent, this.torso.position);
            float maxDrift = this.ragdollSettings.MaxPinDrift * this._rigScale;
            this._rescaledDriftAllowance = (this._rescaleSettleLeft > 0f)
                ? Mathf.Min(drift, maxDrift)
                : Mathf.Min(this._rescaledDriftAllowance, drift);

            // A squat moves the set point on purpose, faster or slower than the body follows it, so the gap is no sign of
            // a lost pin: rising from a ground pound's squat read as a fall within 0.3 s, the body upright (headless
            // 2026-12-02). The lean still catches a real fall.
            bool isDrifting = (this._rescaleSettleLeft <= 0f) && !this._isInSquat && (drift > maxDrift + this._rescaledDriftAllowance);
            bool isLeaning = !this._getUp.IsGettingUp && (tilt > this.ragdollSettings.MaxPinTilt);
            this._ragdoll.UpdateDrift(dt, isDrifting || isLeaning);
        }

        private bool CanSwing() => !this.IsFallen && !this.IsDragged && !this.IsDisarmed;

        private void DrivePoses(float dt)
        {
            // A slam needs the arms held firmly, as a walk does, or the loose arms would trail the swing.
            bool isFirm = this._clip.IsWalk || this._attack.HoldsLimbsFirm;
            foreach (MonsterPart part in this._parts)
            {
                if (part.IsPresent) part.DrivePose(isFirm, dt);
            }
        }

        private bool AnyGrabbed()
        {
            foreach (MonsterPart part in this._parts)
            {
                // A severed piece dragged around is not the monster being carried.
                if (part && part.IsPresent && (part.GrabCount > 0)) return true;
            }
            return false;
        }

        /// <summary>A rig smaller than authored still carries its head's full weight on a neck motor sized for
        /// the authored rig; this cancels the share of the head's gravity torque the size removed.</summary>
        private void CompensateNeckGravity()
        {
            if (!this.neck || !this.neck.enabled || !this.neck.connectedBody || Mathf.Approximately(this._rigScale, 1f)) return;

            Rigidbody2D head = this.neck.attachedRigidbody;
            Vector2 lever = LunaPhysicsCompat.WorldCenterOfMass(head) - (Vector2)this.neck.transform.TransformPoint(this.neck.anchor);
            Vector2 force = Physics2D.gravity * head.mass * head.gravityScale;
            float torque = ((lever.x * force.y) - (lever.y * force.x)) * (1f - this._rigScale);
            head.AddTorque(-torque);
            this.neck.connectedBody.AddTorque(torque);
        }

        private void FollowRigScale(float dt)
        {
            this._rescaleSettleLeft = Mathf.Max(0f, this._rescaleSettleLeft - dt);
            Vector3 scale = this.transform.lossyScale;
            float value = Mathf.Sqrt(Mathf.Abs(scale.x * scale.y));
            if ((value <= 0f) || (Mathf.Abs(value - this._rigScale) <= this._rigScale * RescaleEpsilon)) return;

            this._rigScale = value;
            this._rescaleSettleLeft = RescaleSettleSeconds;
            this._probe.Scale = value;
            this._pin.Scale = value;
            this._ragdoll.Scale = value;
            this._pin.Forget();
        }

        private void UpdateRelaxLimp(bool isRelaxed)
        {
            if (isRelaxed) this._ragdoll.SetLimp(true);
            if (this._isRelaxLimp == isRelaxed) return;

            this._isRelaxLimp = isRelaxed;
            if (isRelaxed)
            {
                this._boneSet.ReleaseMotors();
                this._footContact.Restore();
                this._pin.Forget();
            }
            else if (!this._ragdoll.IsActive)
            {
                this._ragdoll.SetLimp(false);
            }
        }

        private void UpdateClipState()
        {
            if (!this._clip.Sync()) return;
            if (this._clip.Current == MonsterClipState.Walk) this._pin.Forget();
            else this._pin.Carry();
        }

        /// <summary>Lets the rig go for good: limp, no clip, no motors, no slam. A lost head ends here, and so does
        /// <see cref="MonsterHealth"/> when the monster dies. Nothing undoes it but a fresh spawn.</summary>
        public void Collapse()
        {
            if (this.IsCollapsed) return;

            this.BuildParts();
            this.IsCollapsed = true;
            this._attack.Abort();
            this._walkInput.Suspend();
            this._boneSet.ReleaseMotors();
            this._footContact.Restore();
            this._getUp.Abort();
            this._pin.Forget();
            this._ragdoll.SetLimp(true);
            if (this.animator) this.animator.enabled = false;
        }

        private void FollowFacing()
        {
            float value = this.pelvisSettings.Facing * this.FacingSign;
            if (this._getUp.IsGettingUp) return;
            if (Mathf.Approximately(value, this._pin.Facing)) return;
            this._pin.SetFacing(value);
            this._pin.Rebase();
        }

        private bool HasEveryLeg()
        {
            foreach (MonsterIkLeg leg in this._boneSet.Legs)
            {
                if (!leg.IsIntact) return false;
            }
            return true;
        }

        /// <summary>
        /// Flips the root's x scale around a pivot moved under the torso, mirroring every body's velocity with it.
        /// Unity re-creates the joints for the mirrored transforms; motor signs are measured again and motor targets
        /// restart, so no feedforward spike carries across the flip.
        /// </summary>
        private void Mirror()
        {
            Transform root = this.transform;
            Vector3 pivot = new Vector3(this.torso.position.x, root.position.y, root.position.z);
            Vector3 shift = pivot - root.position;
            root.position = pivot;
            for (int i = 0; i < root.childCount; i++)
            {
                root.GetChild(i).position -= shift;
            }

            Vector3 scale = root.localScale;
            scale.x = -scale.x;
            root.localScale = scale;

            // Only bodies still on the rig: a severed piece has left the hierarchy (it is not mirrored) and may already
            // have been destroyed by its fade.
            foreach (Rigidbody2D body in this._bodies)
            {
                if (!body || !body.transform.IsChildOf(root)) continue;
                Vector2 velocity = body.linearVelocity;
                velocity.x = -velocity.x;
                body.linearVelocity = velocity;
                body.angularVelocity = -body.angularVelocity;
            }

            this.MirrorLimits();
            this._boneSet.ForgetMotorSigns();
            this._boneSet.ReleaseMotors();
            this._pin.Forget();
        }

        /// <summary>
        /// A hinge's angle keeps its world sense on a mirrored rig, so a bend that reads -134 facing right reads
        /// +134 facing left, while the limits stay where they were: an elbow limited to -150..20 could only fold
        /// 20 degrees facing left. Mirroring the limits keeps the same anatomical range either way.
        /// </summary>
        private void MirrorLimits()
        {
            foreach (MonsterPart part in this._parts)
            {
                // A severed (possibly destroyed) piece keeps its own, unmirrored limits.
                if (!part || part.IsDetached || !part.transform.IsChildOf(this.transform)) continue;
                HingeJoint2D hinge = part.Hinge;
                if (!hinge || !hinge.useLimits) continue;
                JointAngleLimits2D limits = hinge.limits;
                hinge.limits = new JointAngleLimits2D { min = -limits.max, max = -limits.min };
            }
        }

        private void BuildParts()
        {
            if (this._boneSet != null) return;

            this._parts = this.GetComponentsInChildren<MonsterPart>(true);
            if (!this.animator) this.animator = this.GetComponentInChildren<Animator>(true);
            this._bodies = this.GetComponentsInChildren<Rigidbody2D>(true);
            this._torsoPart = this.torso ? this.torso.GetComponent<MonsterPart>() : null;
            this._clip = new MonsterClipState(this.animator);
            this._boneSet = new MonsterRigBoneSet(this.transform, this.torso, this.feet);
            this._probe = new MonsterGroundProbe(this.transform, this.groundMask, this.feet);
            this._footContact = new MonsterFootContact(this.feet);
            this._muscles = new MonsterBoneMuscles(this._boneSet, this._footContact, this.muscleSettings);
            this._legReach = new MonsterLegReach(this._boneSet, this._footContact, this._probe, this.footSettings);
            this._pin = new MonsterPelvisPin(this.transform, this.torso, this._clip, this.follow, this.pelvisSettings);
            this._getUp = new MonsterGetUpSequence(this.torso, () => this.FacingSign, this._clip, this.getUpSettings, this._boneSet, this._pin);
            this._ragdoll = new MonsterRagdollSwitch(this.transform, this.torso, this._clip, this._boneSet, this._getUp, this._pin, this.ragdollSettings);
            this._walkInput = new MonsterWalkInput(() => this.FacingSign, this._clip, this._pin, this._getUp, this._ragdoll);
            var special = this.GetComponent<IMonsterStanceAttackSource>();
            this._attack = special != null
                ? special.Create(this, this.torso, this._torsoPart, this.attackSettings)
                : (IMonsterStanceAttack)new MonsterSlamAttack(this, this._boneSet, this.torso, this._torsoPart, this.neck, this.attackSettings);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(Rigidbody2D torsoBody, HingeJoint2D neckJoint, Rigidbody2D[] footBodies, Animator rigAnimator)
        {
            this.torso = torsoBody;
            this.neck = neckJoint;
            this.feet = footBodies;
            this.animator = rigAnimator;
        }
#endif
    }
}
