using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// One of Boxy Boo's spring limbs (the neck and head, an arm, a leg): a chain of free bodies, a base segment and a
    /// tip, held to the box by forces alone. A port of the reference's BoxyBooLimb (Melon_Sandbox_Reconstructed,
    /// <c>Game/Prototypes/BoxyBoo/BoxyBooLimb.cs</c>); <see cref="BoxyBooStance"/> ticks it once per physics step.
    /// <para>
    /// Each segment has a rest offset from the limb's attach point on the box, captured from the prefab pose and
    /// mirrored with the box's facing. Its state (<see cref="Machine"/>) drives the segments toward targets: the rest
    /// pose, a step, a punch, or the pull of a drag on a held segment. Around that drive the limb always applies its
    /// spring physics: passive damping, a floor on how far it squeezes, a resistance that grows past a free stretch and,
    /// at the stretch limit or the tear force, tears the limb off (<see cref="TearOff"/>). A torn limb keeps its
    /// segments together on ragdoll springs. The freeze (<see cref="SetFreeze"/>) drags the segments with the box and
    /// makes them stiffer and more brittle.
    /// </para>
    /// <para>
    /// Left out of the reference: the fold into the box (retract, lock, emerge, deploy boost), the runtime rescale
    /// and the corruption tear; this game's damage and cuts reach the limb through <see cref="MonsterHealth"/>.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class BoxyBooLimb : MonoBehaviour
    {
        private const float BrakeMultiplier = 3f;
        private const float SettleTime = 0.35f;
        private const float MinSegmentMass = 0.01f;
        private const float MinJointFrequency = 1f;
        private const float MaxJointFrequency = 20f;
        private const float CompressionDampingShare = 0.25f;
        private const float TearStretchShare = 0.97f;
        private const float MinDirection = 0.0001f;
        private const float MinTargetDistance = 0.001f;
        private const float MinTentacleDistance = 0.01f;
        private const float MinBentProjection = 0.0001f;
        private const float MinBentStretch = 0.1f;
        private const float MinSpeedBoost = 0.01f;
        // Contact faces of static world colliders an arm segment touches that its own forces stay off, per segment.
        private const int MaxWallNormals = 2;
        private const int MaxContacts = 8;

        private static readonly Collider2D[] s_contacts = new Collider2D[MaxContacts];
        private static readonly RaycastHit2D[] s_wallHits = new RaycastHit2D[MaxContacts];

        [SerializeField] private BoxyBooLimbType limbType;

        [Tooltip("The box the limb hangs from.")]
        [SerializeField] private Rigidbody2D body;

        [Tooltip("Base segment first, tip last.")]
        [SerializeField] private Rigidbody2D[] segments = new Rigidbody2D[0];

        [Tooltip("Bodies hung on the tip (fingers, the jaw): a drag on one of them holds the tip.")]
        [SerializeField] private Rigidbody2D[] tipAttachments = new Rigidbody2D[0];

        [Tooltip("Where the limb attaches, the box's frame at the prefab's facing.")]
        [SerializeField] private Vector2 attachLocalRoot;

        [Tooltip("The limb's rest direction, the box's frame at the prefab's facing.")]
        [SerializeField] private Vector2 restDirRoot;

        [Tooltip("The spring drawn along the limb.")]
        [SerializeField] private LineRenderer line;

        private BoxyBooSettings _settings;
        private BoxyBooUprightStabilizer _upright;
        private BoxyBooBodySupport _support;
        private MonsterPart[] _segmentParts;
        private MonsterPart[] _attachmentParts;
        private SpringJoint2D _bodyJoint;
        private SpringJoint2D[] _linkJoints;
        private Vector2 _attachLocal;
        private Vector2[] _restOffsets;
        private float[] _restAngles;
        private Vector2 _restDir;
        private float _setupFacingSign = 1f;
        private float _restLength;
        private float _returnGain;
        private float _maxReturnSpeed;
        private float _muscleForce;
        private float _gravityCompensation;
        private float _rotationSwingLimit;
        private float _rotationStiffness;
        private float _rotationDamping;
        private float _springStiffness;
        private float _springDamping;
        private float _springAngularStiffness;
        private float _springAngularDamping;
        private float _springForce;
        private float _springTorque;
        private float _springGravityCompensation;
        private float _springSwingLimit;
        private float _resistanceX;
        private float _resistanceY;
        private float _ragdollFrequency;
        private float _ragdollDamping;
        private float _muscleScale = 1f;
        private float _muscleBoost = 1f;
        private float _speedBoost = 1f;
        private float _bodyCoupling = 1f;
        private float _driveReactionFactor;
        private float _lastStretchForce;
        private float _freeze;
        private BoxyBooStretchSettings _activeStretch;
        private ContactFilter2D _worldFilter;
        private Vector2[] _wallNormals;
        private int[] _wallNormalCounts;
        // How far each arm segment's collider reaches from its centre: its drive target stays that far off a wall.
        private float[] _segmentReach;
        private bool _isCaptured;
        private BoxyBooStance _soundOwner;

        public BoxyBooStateMachine<BoxyBooLimb> Machine { get; private set; }

        public BoxyBooLimbType Type => this.limbType;

        public BoxyBooSettings Settings => this._settings;

        public bool IsLeg => this.limbType == BoxyBooLimbType.Leg;

        public Rigidbody2D Box => this.body;

        public Rigidbody2D Tip { get; private set; }

        public LineRenderer Line => this.line;

        public int SegmentCount => this.segments.Length;

        public float RestLength => this._restLength;

        public Vector2 AttachWorld { get; private set; }

        public float BodyAngle { get; private set; }

        public float RestGroundSlope { get; private set; }

        /// <summary>The outermost segment a drag holds (a drag on a finger or the jaw holds the tip), or -1.</summary>
        public int HeldIndex { get; private set; } = -1;

        public bool IsHeld => this.HeldIndex >= 0;

        public bool IsBodyAirborne { get; private set; }

        public bool IsTorn { get; private set; }

        public bool IsDisabled => (this.Machine != null) && this.Machine.IsIn<BoxyBooLimbDisabledState>();

        /// <summary>0 warm to 1 frozen solid.</summary>
        public float Freeze01 => this._freeze;

        public float MirrorSign => (this.body ? Mathf.Sign(this.body.transform.lossyScale.x) : 1f) * this._setupFacingSign;

        /// <summary>A standing leg follows the box's wanted lean rather than its actual tilt, so a wobble does not swing
        /// the feet.</summary>
        public float PoseAngle => (this.IsLeg && !this.IsBodyAirborne && (this._upright != null)) ? this._upright.TargetAngle : this.BodyAngle;

        public Vector2 RestDirWorld => Rotate(this.MirrorOffset(this._restDir), this.PoseAngle);

        public float Stretch01 => (this._activeStretch == null) || (this._activeStretch.maxStretch <= 0f) ? 0f : Mathf.Clamp01(this.CurrentStretch / this._activeStretch.maxStretch);

        public float CurrentStretch
        {
            get
            {
                Rigidbody2D tip = this.segments[this.segments.Length - 1];
                if (!this.body || this.IsTorn || !tip) return 0f;

                return Mathf.Max(0f, Vector2.Distance(tip.position, this.body.transform.TransformPoint(this._attachLocal)) - this._restLength);
            }
        }

        public Rigidbody2D Segment(int index) => this.segments[index];

        public Vector2 SegmentPosition(int index) => this.segments[index].position;

        public Vector2 RestWorldPosition(int index)
        {
            Vector2 offset = this._restOffsets[index];
            if (this.MirrorSign < 0f) offset.x = -offset.x;
            return this.AttachWorld + Rotate(offset, this.PoseAngle);
        }

        public float RestWorldAngle(int index) => this.PoseAngle + (this._restAngles[index] * this.MirrorSign);

        /// <summary>
        /// Captures the rest pose from the prefab pose and builds the state machine and the ragdoll springs, once per
        /// instance. The box's transform is the frame <c>attachLocalRoot</c> and <c>restDirRoot</c> were authored in.
        /// </summary>
        public void Capture(BoxyBooSettings settings, BoxyBooBodySupport support, BoxyBooUprightStabilizer upright, int worldMask)
        {
            if (this._isCaptured) return;
            this._isCaptured = true;
            this._soundOwner = this.GetComponentInParent<BoxyBooStance>();

            this._settings = settings;
            this._support = support;
            this._upright = upright;
            this.ReadSettings();

            Transform frame = this.body.transform;
            Vector2 attachWorld = frame.TransformPoint(this.attachLocalRoot);
            this.Tip = this.segments[this.segments.Length - 1];
            this._attachLocal = frame.InverseTransformPoint(attachWorld);
            this._restDir = ((Vector2)frame.TransformDirection(this.restDirRoot)).normalized;
            this._setupFacingSign = Mathf.Sign(frame.lossyScale.x);
            this.AttachWorld = attachWorld;
            this.BodyAngle = this.body.rotation;

            this._restOffsets = new Vector2[this.segments.Length];
            this._restAngles = new float[this.segments.Length];
            this._segmentParts = new MonsterPart[this.segments.Length];
            for (int i = 0; i < this.segments.Length; i++)
            {
                this._restOffsets[i] = this.segments[i].position - attachWorld;
                this._restAngles[i] = Mathf.DeltaAngle(this.body.rotation, this.segments[i].rotation);
                this._segmentParts[i] = this.segments[i].GetComponent<MonsterPart>();
            }
            this._restLength = this._restOffsets[this._restOffsets.Length - 1].magnitude;
            this._worldFilter = new ContactFilter2D { useLayerMask = true, layerMask = worldMask, useTriggers = false };
            this._wallNormals = new Vector2[this.segments.Length * MaxWallNormals];
            this._wallNormalCounts = new int[this.segments.Length];
            this._segmentReach = new float[this.segments.Length];
            for (int i = 0; i < this.segments.Length; i++)
            {
                Collider2D shape = this.segments[i].GetComponent<Collider2D>();
                this._segmentReach[i] = shape ? shape.bounds.extents.magnitude : 0f;
            }

            this._attachmentParts = new MonsterPart[this.tipAttachments.Length];
            for (int i = 0; i < this.tipAttachments.Length; i++)
            {
                this._attachmentParts[i] = this.tipAttachments[i] ? this.tipAttachments[i].GetComponent<MonsterPart>() : null;
            }

            this.CreateRagdollJoints();
            this.Machine = new BoxyBooStateMachine<BoxyBooLimb>(this)
                .Add(new BoxyBooLimbRestState())
                .Add(new BoxyBooLimbHeldState())
                .Add(new BoxyBooLimbTornState())
                .Add(new BoxyBooLimbDisabledState());
            if (this.limbType == BoxyBooLimbType.Arm) this.Machine.Add(new BoxyBooArmPunchState());
            if (this.limbType == BoxyBooLimbType.Leg) this.Machine.Add(new BoxyBooLegStepState());
            this.Machine.Set<BoxyBooLimbRestState>();
        }

        /// <summary>A fresh spawn: at rest, warm, unheld, with no boost. The pool has already put the segments back in
        /// their prefab pose.</summary>
        public void ResetForSpawn()
        {
            this._freeze = 0f;
            this._muscleScale = 1f;
            this._muscleBoost = 1f;
            this._speedBoost = 1f;
            this._bodyCoupling = 1f;
            this._driveReactionFactor = 0f;
            this._activeStretch = this._settings.stretch;
            this.HeldIndex = -1;
            System.Array.Clear(this._wallNormalCounts, 0, this._wallNormalCounts.Length);
            this.SetRagdollJointsEnabled(false);
            this.Machine.Set<BoxyBooLimbRestState>();
        }

        /// <summary>One physics step: reads the attach point and holds, runs the state, then the spring physics.</summary>
        public void Tick(float dt)
        {
            if (!this.body || (this.Machine == null) || this.HasMissingSegment()) return;

            this.AttachWorld = this.body.transform.TransformPoint(this._attachLocal);
            this.BodyAngle = this.body.rotation;
            this.HeldIndex = this.FindHeldSegment();
            this.IsBodyAirborne = (this._support != null) && !this._support.IsGrounded;
            if (this.IsTorn) return;

            this.SenseWalls();
            this.Machine.Tick(dt);
            this.ApplyAxisResistance();
            this.ApplyCompressionLimit();
            this.ApplyStretchResistance();
            this.ApplyBodyPull();
            this.CheckTear();
            this.ApplyFreeze(dt);
        }

        public void SetFreeze(float freeze01)
        {
            this._freeze = Mathf.Clamp01(freeze01);
        }

        public void SetStretchProfile(BoxyBooStretchSettings profile)
        {
            this._activeStretch = profile ?? this._settings.stretch;
        }

        public void ResetStretchProfile()
        {
            this._activeStretch = this._settings.stretch;
        }

        public void SetMuscle(float scale)
        {
            this._muscleScale = Mathf.Clamp01(scale);
        }

        public void SetBodyCoupling(float coupling)
        {
            this._bodyCoupling = Mathf.Clamp01(coupling);
        }

        public void SetDriveReaction(float factor)
        {
            this._driveReactionFactor = Mathf.Clamp01(factor);
        }

        public void SetMuscleBoost(float forceBoost, float speedBoostFactor = 1f)
        {
            this._muscleBoost = Mathf.Max(0f, forceBoost);
            this._speedBoost = Mathf.Max(MinSpeedBoost, speedBoostFactor);
        }

        /// <summary>Leans the box while the limb acts (the punch's lean into the blow).</summary>
        public void SetBodyLean(float degrees)
        {
            this._upright?.SetActionLean(degrees);
        }

        /// <summary>Brings the muscle back up over <see cref="SettleTime"/>; true once at full strength.</summary>
        public bool RampMuscle(float dt)
        {
            this._muscleScale = Mathf.Min(1f, this._muscleScale + (dt / SettleTime));
            return this._muscleScale >= 1f;
        }

        /// <summary>Lets a dead limb hang on its ragdoll springs, or holds it by the muscles again.</summary>
        public void SetRagdollJointsEnabled(bool isEnabled)
        {
            if (this.IsTorn || (this._linkJoints == null)) return;

            if (this._bodyJoint) this._bodyJoint.enabled = isEnabled;
            foreach (SpringJoint2D joint in this._linkJoints)
            {
                if (joint) joint.enabled = isEnabled;
            }
        }

        /// <summary>
        /// The limb comes off the box for good: its segments stay together on the ragdoll springs and leave the rig's
        /// hierarchy. Idempotent: a cut (<see cref="MonsterHealth"/>) or an over-stretch may come first. Unlike the
        /// reference it keeps ignoring the rest of the rig: torn while it overlaps the box (the 2026-12-10 art is 2.4x
        /// the reference's), the restored contact threw the box 4 u in one step and tore the head off (measured).
        /// </summary>
        public void TearOff()
        {
            if (!this || this.IsTorn) return;

            this.IsTorn = true;
            BoxyBooStance owner = this._soundOwner ? this._soundOwner : this.GetComponentInParent<BoxyBooStance>();
            if (owner) MonsterAttackEvents.RaiseAction(owner, MonsterActionCue.SpringBreak, this.AttachWorld);
            if (this._bodyJoint)
            {
                DestroyJoint(this._bodyJoint);
                this._bodyJoint = null;
            }
            if (this._linkJoints != null)
            {
                foreach (SpringJoint2D joint in this._linkJoints)
                {
                    if (joint) joint.enabled = true;
                }
            }
            // The limb's own object (its spring line) rides under the base segment from now on, so it goes when the
            // torn limb's fade destroys that segment. The segment leaves this object first: a parent cannot sit
            // under its own child.
            Transform baseSegment = this.segments[0].transform;
            if (baseSegment.IsChildOf(this.transform)) baseSegment.SetParent(null, true);
            this.transform.SetParent(baseSegment, true);
            this.Machine?.Set<BoxyBooLimbTornState>();
        }

        /// <summary>Whether <paramref name="segment"/> is this limb's tip or one of the bodies hung on it.</summary>
        public bool IsTipBody(Rigidbody2D segment)
        {
            if (segment == this.Tip) return true;
            foreach (Rigidbody2D attachment in this.tipAttachments)
            {
                if (attachment == segment) return true;
            }
            return false;
        }

        /// <summary>The rest pose: every segment toward its rest point, a leg's lifted to the ground under it.</summary>
        public void DrivePose()
        {
            Vector2 shift = Vector2.zero;
            if (this.IsLeg)
            {
                this.SampleRestGround(out shift, out float slope);
                this.RestGroundSlope = slope;
            }

            int last = this.segments.Length - 1;
            for (int i = 0; i < this.segments.Length; i++)
            {
                Vector2 target = this.RestWorldPosition(i) + (shift * ((i + 1f) / this.segments.Length));
                float angle = this.RestWorldAngle(i);
                if (i == last) angle += this.RestGroundSlope;
                this.DriveSegmentSpringDamper(i, target, angle);
            }
        }

        /// <summary>
        /// Lays the chain on the straight line from the attach point to <paramref name="pullPos"/>, the segment
        /// <paramref name="pullIndex"/> at it: a held segment only turns, the rest follow. With
        /// <paramref name="skipPullSegment"/> the pulled segment is left to the caller.
        /// </summary>
        public void DriveTentacle(int pullIndex, Vector2 pullPos, bool skipPullSegment = false)
        {
            for (int i = 0; i < this.segments.Length; i++)
            {
                if (i == this.HeldIndex)
                {
                    this.GetTargetPose(i, pullIndex, pullPos, out _, out float heldAngle);
                    this.DriveSegmentRotation(this.segments[i], heldAngle);
                    continue;
                }
                if (skipPullSegment && (i == pullIndex)) continue;

                this.GetTargetPose(i, pullIndex, pullPos, out Vector2 position, out float angle);
                this.DriveSegment(i, position, angle, BoxyBooMuscleMode.VelocityServo);
            }
        }

        public void DriveSegmentTo(int index, Vector2 targetPos, float targetAngle, BoxyBooMuscleMode mode = BoxyBooMuscleMode.VelocityServo)
        {
            this.DriveSegment(index, targetPos, targetAngle, mode);
        }

        /// <summary>
        /// Keeps the chain's rest bend while it reaches <paramref name="pullPos"/>: each segment's rest offset is
        /// turned onto the pull and stretched along it, its sideways part kept (scaled by <paramref name="bendScale"/>)
        /// and flipped to the side the pull leaves free. The punch's arm follows its fist this way.
        /// </summary>
        public void DriveBentTentacle(int pullIndex, Vector2 pullPos, BoxyBooMuscleMode mode = BoxyBooMuscleMode.VelocityServo, float bendScale = 1f)
        {
            Vector2 delta = pullPos - this.AttachWorld;
            Vector2 localDirection = this.MirrorOffset(this._restDir);
            Vector2 worldDirection = Rotate(localDirection, this.BodyAngle);
            Vector2 direction = (delta.sqrMagnitude > MinDirection) ? delta.normalized : worldDirection;
            float turn = Vector2.SignedAngle(worldDirection, direction);
            float projection = Mathf.Abs(Vector2.Dot(localDirection, this.MirrorOffset(this._restOffsets[pullIndex])));
            if (projection < MinBentProjection) return;

            float stretch = Mathf.Max(MinBentStretch, delta.magnitude / projection);
            bool isFlipped = this.SideOffsetY(localDirection, turn) > 0f;
            float doubledAxisAngle = 2f * Mathf.Atan2(localDirection.y, localDirection.x) * Mathf.Rad2Deg;
            for (int i = 0; i < this.segments.Length; i++)
            {
                if ((i == pullIndex) || (i == this.HeldIndex)) continue;

                Vector2 local = this.MirrorOffset(this._restOffsets[i]);
                float along = Vector2.Dot(localDirection, local);
                Vector2 perpendicular = (local - (localDirection * along)) * bendScale;
                if (isFlipped) perpendicular = -perpendicular;
                Vector2 position = this.AttachWorld + Rotate((localDirection * (along * stretch)) + perpendicular, this.BodyAngle + turn);
                float angle = this.MirrorAngle(this._restAngles[i]);
                if (isFlipped) angle = doubledAxisAngle - angle;
                this.DriveSegment(i, position, this.BodyAngle + turn + (angle * bendScale), mode);
            }
        }

        private float SideOffsetY(Vector2 localDirection, float turn)
        {
            float sum = 0f;
            foreach (Vector2 offset in this._restOffsets)
            {
                Vector2 local = this.MirrorOffset(offset);
                Vector2 perpendicular = local - (localDirection * Vector2.Dot(localDirection, local));
                sum += Rotate(perpendicular, this.BodyAngle + turn).y;
            }
            return sum;
        }

        private void ReadSettings()
        {
            BoxyBooMuscleSettings muscle = this._settings.MuscleFor(this.limbType);
            this._returnGain = muscle.returnGain;
            this._maxReturnSpeed = muscle.maxReturnSpeed;
            this._muscleForce = muscle.muscleForcePerSegment;
            this._gravityCompensation = muscle.gravityCompensation;
            this._rotationSwingLimit = muscle.swingLimit;
            this._rotationStiffness = muscle.rotationStiffness;
            this._rotationDamping = muscle.rotationDamping;

            BoxyBooSpringSettings spring = this._settings.SpringFor(this.limbType);
            this._resistanceX = spring.resistanceX;
            this._resistanceY = spring.resistanceY;
            this._springStiffness = spring.stiffness;
            this._springDamping = spring.damping;
            this._springAngularStiffness = spring.angularStiffness;
            this._springAngularDamping = spring.angularDamping;
            this._springForce = spring.forcePerSegment;
            this._springTorque = spring.torquePerSegment;
            this._springGravityCompensation = spring.gravityCompensation;
            this._springSwingLimit = spring.swingLimit;
            this._ragdollFrequency = spring.ragdollFrequency;
            this._ragdollDamping = spring.ragdollDamping;
            this._activeStretch = this._settings.stretch;
        }

        private Vector2 MirrorOffset(Vector2 offset)
        {
            if (this.MirrorSign < 0f) offset.x = -offset.x;
            return offset;
        }

        private float MirrorAngle(float angle) => angle * this.MirrorSign;

        /// <summary>True when a segment is gone or has been cut off. Uses the parts captured at spawn. O(segments).</summary>
        public bool IsCut()
        {
            for (int i = 0; i < this.segments.Length; i++)
            {
                if (!this.segments[i]) return true;

                MonsterPart part = this._segmentParts[i];
                if (part && part.IsDetached) return true;
            }
            return false;
        }

        private bool HasMissingSegment()
        {
            foreach (Rigidbody2D segment in this.segments)
            {
                if (!segment) return true;
            }
            return false;
        }

        private int FindHeldSegment()
        {
            for (int i = this._segmentParts.Length - 1; i >= 0; i--)
            {
                MonsterPart part = this._segmentParts[i];
                if (part && (part.GrabCount > 0)) return i;
            }
            foreach (MonsterPart part in this._attachmentParts)
            {
                if (part && (part.GrabCount > 0)) return this.segments.Length - 1;
            }
            return -1;
        }

        private void ApplyFreeze(float dt)
        {
            if (this._freeze <= 0f) return;

            float t = Mathf.Clamp01(1f - Mathf.Exp(-this._settings.freezeDamping * this._freeze * dt));
            foreach (Rigidbody2D segment in this.segments)
            {
                segment.linearVelocity = Vector2.Lerp(segment.linearVelocity, MonsterGeometry.PointVelocity(this.body, segment.position), t);
                segment.angularVelocity = Mathf.Lerp(segment.angularVelocity, this.body.angularVelocity, t);
            }
        }

        /// <summary>
        /// Notes, for each arm segment, the faces of the static world colliders (tiles, walls, the floor) it touches at the
        /// start of the step, for <see cref="WithoutWallPush"/>. One touch check per segment, plus a contact read only
        /// while it touches. O(segments).
        /// </summary>
        /// <remarks>
        /// An arm's drive aims at a rest point about 1.9 u ahead of the box with no idea of a wall, so a box thrown at a
        /// wall drove its arm into the tiles with kilonewtons until a hand sat past a strip seam and could not get out
        /// (40-41 of 45 swipes, Edit Mode, 2026-12-12). Four guards keep an arm's own forces off static world geometry:
        /// its drive targets stop short of a wall (<see cref="ClampToWorld"/>), the compression push stops when a wall is
        /// what squeezes the arm (<see cref="IsWorldBetween"/>) and, near a wall, never pushes harder than one step back to
        /// its minimum (<see cref="CappedArmCompression"/>), and every force loses its part into a touched face. Contact
        /// with characters, props and other dynamic bodies is left alone, so a punch still lands. Legs and the head keep
        /// their forces: a leg must press on the ground.
        /// </remarks>
        private void SenseWalls()
        {
            if (this.limbType != BoxyBooLimbType.Arm) return;

            for (int i = 0; i < this.segments.Length; i++)
            {
                Rigidbody2D segment = this.segments[i];
                this._wallNormalCounts[i] = 0;
                var shape = segment.GetComponent<Collider2D>();
                if (!shape) continue;
                int contacts = MonsterGeometry.OverlapShapeNonAlloc(shape, this._worldFilter.layerMask, 0.02f, s_contacts);
                for (int c = 0; (c < contacts) && (this._wallNormalCounts[i] < MaxWallNormals); c++)
                {
                    var other = s_contacts[c];
                    if (!IsStaticWorld(other)) continue;
                    Vector2 normal = (segment.position - MonsterGeometry.ClosestPoint(other, segment.position)).normalized;
                    this._wallNormals[(i * MaxWallNormals) + this._wallNormalCounts[i]] = normal;
                    this._wallNormalCounts[i]++;
                }
            }
        }

        /// <summary><paramref name="force"/> without its part pressing arm segment <paramref name="index"/> into a static
        /// face it touched this step; along the face and away from it are kept. Two faces at an obtuse angle (a seam, a
        /// crevice) can leave no direction that presses into neither: then the force is dropped.</summary>
        private Vector2 WithoutWallPush(int index, Vector2 force)
        {
            if (this.limbType != BoxyBooLimbType.Arm) return force;

            int count = this._wallNormalCounts[index];
            for (int n = 0; n < count; n++)
            {
                Vector2 outward = this._wallNormals[(index * MaxWallNormals) + n];
                float into = Vector2.Dot(force, outward);
                if (into < 0f) force -= outward * into;
            }

            // Taking out the second face's part can push into the first again. The tolerance scales with the force: what is
            // left of a kilonewton push after its removal is float error, not a real push into the face.
            float tolerance = MinDirection * force.magnitude;
            for (int n = 0; n < count; n++)
            {
                if (Vector2.Dot(force, this._wallNormals[(index * MaxWallNormals) + n]) < -tolerance) return Vector2.zero;
            }
            return force;
        }

        /// <summary>
        /// An arm segment's drive target, moved back along the line from the attach point to just before the first static
        /// world collider on that line, <see cref="_segmentReach"/> short of it. A line rather than a shape cast: within
        /// Box2D's skin (~0.01 u) a shape cast from a hand resting on the wall reported no hit, and that step the capped
        /// drive (2880 N on 2 kg) threw the hand 11-40 u/s into the tiles (traced 2026-12-12). One line cast per call.
        /// </summary>
        private Vector2 ClampToWorld(int index, Vector2 target)
        {
            if (this.limbType != BoxyBooLimbType.Arm) return target;

            Vector2 delta = target - this.AttachWorld;
            float distance = delta.magnitude;
            if (distance < MinTargetDistance) return target;

            Vector2 direction = delta / distance;
            float reach = this._segmentReach[index];
            float hit = this.WorldHitDistance(this.AttachWorld, direction, distance + reach);
            return (hit < (distance + reach)) ? this.AttachWorld + (direction * Mathf.Max(0f, hit - reach)) : target;
        }

        /// <summary>Whether a static world collider lies on the line from the attach point out to
        /// <paramref name="length"/> along <paramref name="direction"/>.</summary>
        private bool IsWorldBetween(Vector2 direction, float length)
        {
            return (this.limbType == BoxyBooLimbType.Arm) && (this.WorldHitDistance(this.AttachWorld, direction, length) < length);
        }

        // Distance to the nearest static world collider along the ray, or length when there is none. A collider the ray
        // starts inside (queries start in colliders) is not ahead of it: counted, it pulled every arm target back to the
        // attach point, inside the tile, once the box centre ended past a wall face.
        private float WorldHitDistance(Vector2 origin, Vector2 direction, float length)
        {
            float nearest = length;
            int hits = Physics2D.Raycast(origin, direction, this._worldFilter, s_wallHits, length);
            for (int h = 0; h < hits; h++)
            {
                RaycastHit2D hit = s_wallHits[h];
                if ((hit.fraction > 0f) && IsStaticWorld(hit.collider) && (hit.distance < nearest)) nearest = hit.distance;
            }
            return nearest;
        }

        // Tiles, walls and the floor: no body, or a static one. Characters, props and loose items are dynamic.
        private static bool IsStaticWorld(Collider2D collider)
        {
            return collider && (!collider.attachedRigidbody || (collider.attachedRigidbody.bodyType == RigidbodyType2D.Static));
        }

        private void ApplyDriveReaction(Vector2 driveForceApplied)
        {
            if (this._driveReactionFactor > 0f) this.body.AddForceAtPosition(-driveForceApplied * this._driveReactionFactor, this.AttachWorld);
        }

        // Pushes the held (or tip) segment back out once it squeezes under minCompression of its rest distance.
        private void ApplyCompressionLimit()
        {
            if (this._settings.minCompression <= 0f) return;

            int index = (this.HeldIndex >= 0) ? this.HeldIndex : this.segments.Length - 1;
            Rigidbody2D segment = this.segments[index];
            float minimum = this._restOffsets[index].magnitude * this._settings.minCompression;
            if (minimum <= 0f) return;

            Vector2 delta = segment.position - this.AttachWorld;
            float distance = delta.magnitude;
            if ((distance < MinDirection) || (distance >= minimum)) return;

            Vector2 outward = delta / distance;
            // A wall between the arm and where it would be pushed out to is what squeezes it: pushing on drives it in.
            if (this.IsWorldBetween(outward, minimum + this._segmentReach[index])) return;

            float t = Mathf.Clamp01((minimum - distance) / minimum);
            float stiffness = this._settings.compressionStiffness;
            Vector2 force = outward * (stiffness * t * t);
            float inward = -Vector2.Dot(outward, segment.linearVelocity);
            if (inward > 0f) force += outward * this.StretchDamping(segment, inward, t * stiffness);
            force = this.WithoutWallPush(index, this.CappedArmCompression(index, force, outward, minimum - distance));
            segment.AddForce(force);
            if (this._bodyCoupling > 0f) this.body.AddForceAtPosition(-force * this._bodyCoupling, this.AttachWorld);
        }

        /// <summary>
        /// An arm's compression push near a wall, capped at what moves the segment back out to the minimum in one step,
        /// relative to the attach point. Uncapped, a box swinging onto its own hand pushed it with 18.8 kN (2 kg): the
        /// hand left at 120 u/s and went through the wall face in one step (traced 2026-12-12, 4 u/s swipe at 25°). Near
        /// a wall means the segment touches one or its uncapped move this step would reach one; in open space, and for
        /// other limbs, the push is as it was.
        /// </summary>
        private Vector2 CappedArmCompression(int index, Vector2 force, Vector2 outward, float shortfall)
        {
            if (this.limbType != BoxyBooLimbType.Arm) return force;

            Rigidbody2D segment = this.segments[index];
            float dt = Time.fixedDeltaTime;
            float outwardSpeed = Vector2.Dot(segment.linearVelocity - MonsterGeometry.PointVelocity(this.body, this.AttachWorld), outward);
            if (this._wallNormalCounts[index] == 0)
            {
                // The ray is in world space, so the move it checks is the segment's own, not relative to the box.
                float worldSpeed = Vector2.Dot(segment.linearVelocity, outward);
                float move = Mathf.Max(0f, worldSpeed + (force.magnitude * dt / Mathf.Max(MinSegmentMass, segment.mass))) * dt;
                float reach = move + this._segmentReach[index];
                if (this.WorldHitDistance(segment.position, outward, reach) >= reach) return force;
            }

            float wantedSpeed = shortfall / dt;
            float limit = Mathf.Max(0f, wantedSpeed - outwardSpeed) * segment.mass / dt;
            return Vector2.ClampMagnitude(force, limit);
        }

        private void ApplyAxisResistance()
        {
            if (((this._resistanceX <= 0f) && (this._resistanceY <= 0f)) || this.IsDisabled) return;

            foreach (Rigidbody2D segment in this.segments)
            {
                Vector2 velocity = segment.linearVelocity;
                segment.AddForce(new Vector2(-velocity.x * this._resistanceX, -velocity.y * this._resistanceY));
            }
        }

        // A held limb stretched toward its limit drags the box after it.
        private void ApplyBodyPull()
        {
            if ((this.HeldIndex < 0) || (this._bodyCoupling <= 0f) || (this._settings.bodyPullForce <= 0f) || (this._activeStretch.maxStretch <= 0f)) return;

            float weight = this._settings.bodyPullCurve.Evaluate(Mathf.Clamp01(this.CurrentStretch / this._activeStretch.maxStretch));
            if (weight <= 0f) return;

            Vector2 delta = this.segments[this.segments.Length - 1].position - this.AttachWorld;
            if (delta.sqrMagnitude < MinDirection) return;

            this.body.AddForceAtPosition(delta.normalized * (weight * this._settings.bodyPullForce * this._bodyCoupling), this.AttachWorld);
        }

        // Past the free stretch the held (or tip) segment is pulled back, with the square of the stretch beyond it.
        private void ApplyStretchResistance()
        {
            this._lastStretchForce = 0f;
            float free = this._activeStretch.freeStretch * (1f - this._freeze);
            if (this._activeStretch.maxStretch <= free) return;

            float stretch = this.CurrentStretch;
            if (stretch <= free) return;

            float t = Mathf.Clamp01((stretch - free) / (this._activeStretch.maxStretch - free));
            Rigidbody2D segment = this.segments[(this.HeldIndex >= 0) ? this.HeldIndex : this.segments.Length - 1];
            Vector2 inward = this.AttachWorld - segment.position;
            if (inward.sqrMagnitude < MinDirection) return;

            float resistance = this._activeStretch.stretchResistance * (1f + (this._freeze * this._settings.freezeStretchResistanceBoost));
            inward.Normalize();
            Vector2 force = inward * (resistance * t * t);
            float outward = -Vector2.Dot(inward, segment.linearVelocity);
            if (outward > 0f) force += inward * this.StretchDamping(segment, outward, t * resistance);
            this._lastStretchForce = force.magnitude;
            // Not in the reference: let go, a stretched spring is braked on its way back too. The reference damped only
            // the pull outward, so a limb released near its limit sprang back through the box and tore itself off on
            // the far side (measured 2026-12-10). The brake is left out of the tear force.
            if ((outward < 0f) && (this.HeldIndex < 0)) force += inward * this.StretchDamping(segment, outward, t * resistance);
            segment.AddForce(force);
        }

        // The stretch's (or the squeeze's) damping force along the spring for a speed of outward (negative inward), capped
        // at what stops that speed in one step. Not in the reference: its explicit damping exceeds mass / step past a quarter of the free
        // range at this project's 60 Hz, so a dragged limb rang up to 120 u/s, tore itself off and threw the box
        // (measured 2026-12-10); the cap keeps the force the reference's wherever the step can take it.
        private float StretchDamping(Rigidbody2D segment, float outward, float resistance)
        {
            float damping = outward * resistance * CompressionDampingShare;
            float stopping = Mathf.Abs(outward) * segment.mass / Time.fixedDeltaTime;
            return Mathf.Clamp(damping, -stopping, stopping);
        }

        // A frozen limb tears sooner: its brittleness takes a share off both limits.
        private void CheckTear()
        {
            if ((this._settings.tearForce <= 0f) || (this._activeStretch.maxStretch <= 0f)) return;

            float brittle = this._freeze * Mathf.Clamp01(this._settings.freezeBrittleness);
            bool isOverStretched = this.CurrentStretch >= this._activeStretch.maxStretch * TearStretchShare * (1f - brittle);
            bool isOverForced = this._lastStretchForce >= this._settings.tearForce * (1f - brittle);
            if (isOverStretched || isOverForced) this.TearOff();
        }

        private void CreateRagdollJoints()
        {
            this._linkJoints = new SpringJoint2D[Mathf.Max(0, this.segments.Length - 1)];
            for (int i = 0; i < this.segments.Length - 1; i++)
            {
                this._linkJoints[i] = this.CreateSpringJoint(this.segments[i], this.segments[i + 1], Vector2.zero, Vector2.Distance(this._restOffsets[i], this._restOffsets[i + 1]));
            }
            this._bodyJoint = this.CreateSpringJoint(this.segments[0], this.body, this._attachLocal, this._restOffsets[0].magnitude);
        }

        private SpringJoint2D CreateSpringJoint(Rigidbody2D owner, Rigidbody2D connected, Vector2 connectedAnchor, float distance)
        {
            SpringJoint2D joint = owner.gameObject.AddComponent<SpringJoint2D>();
            joint.enabled = false;
            joint.connectedBody = connected;
            
            joint.autoConfigureConnectedAnchor = false;
            joint.anchor = Vector2.zero;
            joint.connectedAnchor = connectedAnchor;
            joint.distance = distance;
            float lighter = Mathf.Max(MinSegmentMass, Mathf.Min(owner.mass, connected.mass));
            float automatic = Mathf.Clamp(Mathf.Sqrt(this._springStiffness / lighter) / (2f * Mathf.PI), MinJointFrequency, MaxJointFrequency);
            joint.frequency = (this._ragdollFrequency > 0f) ? this._ragdollFrequency : automatic;
            joint.dampingRatio = this._ragdollDamping;
            return joint;
        }

        private void SampleRestGround(out Vector2 shift, out float slopeAngle)
        {
            shift = Vector2.zero;
            slopeAngle = 0f;
            float reach = this._settings.legGroundReach;
            if ((this._support == null) || this.IsBodyAirborne || (reach <= 0f)) return;

            Vector2 rest = this.RestWorldPosition(this.segments.Length - 1);
            if (!this._support.TrySampleGround(rest + (Vector2.up * reach), reach * 2f, out float groundY, out Vector2 normal)) return;

            shift = Vector2.up * Mathf.Clamp(groundY + (this._settings.footSize.y * 0.5f) - rest.y, -reach, reach);
            slopeAngle = BoxyBooBodySupport.SlopeAngle(normal);
        }

        private void GetTargetPose(int index, int pullIndex, Vector2 pullPos, out Vector2 targetPos, out float targetAngle)
        {
            if (pullIndex < 0)
            {
                targetPos = this.RestWorldPosition(index);
                targetAngle = this.RestWorldAngle(index);
                return;
            }

            Vector2 delta = pullPos - this.AttachWorld;
            float distance = delta.magnitude;
            Vector2 rest = this.RestDirWorld;
            Vector2 direction = (distance > MinTentacleDistance) ? delta / distance : rest;
            targetAngle = this.PoseAngle + Vector2.SignedAngle(rest, direction);
            if (index == pullIndex) targetPos = pullPos;
            else if (index < pullIndex) targetPos = this.AttachWorld + (direction * (distance * (index + 1) / (pullIndex + 1)));
            else targetPos = pullPos + (direction * (this._restOffsets[index] - this._restOffsets[pullIndex]).magnitude);
        }

        // Velocity servo: aims for a speed toward the target that grows with the distance, capped; a force that brakes
        // is allowed three times the ceiling, so the segment stops on its target rather than overshooting it.
        private void DriveSegment(int index, Vector2 targetPos, float targetAngle, BoxyBooMuscleMode mode)
        {
            if (mode == BoxyBooMuscleMode.SpringDamper)
            {
                this.DriveSegmentSpringDamper(index, targetPos, targetAngle);
                return;
            }

            Rigidbody2D segment = this.segments[index];
            targetPos = this.ClampToWorld(index, targetPos);
            Vector2 delta = targetPos - segment.position;
            float distance = delta.magnitude;
            Vector2 desiredVelocity = (distance > MinTargetDistance)
                ? (delta / distance) * Mathf.Min(distance * this._returnGain * this._speedBoost, this._maxReturnSpeed * this._speedBoost)
                : Vector2.zero;
            float mass = segment.mass;
            Vector2 velocity = segment.linearVelocity;
            Vector2 force = ((desiredVelocity - velocity) * (mass / Time.fixedDeltaTime))
                - (Physics2D.gravity * (mass * segment.gravityScale * this._gravityCompensation));
            float limit = this._muscleForce * this._muscleScale * this._muscleBoost;
            if (Vector2.Dot(force, velocity) < 0f) limit *= BrakeMultiplier;
            force = this.WithoutWallPush(index, Vector2.ClampMagnitude(force, limit));
            segment.AddForce(force);
            this.ApplyDriveReaction(force);
            this.DriveSegmentRotation(segment, targetAngle);
        }

        private void DriveSegmentRotation(Rigidbody2D segment, float targetAngle)
        {
            float delta = Mathf.DeltaAngle(targetAngle, segment.rotation);
            if (Mathf.Abs(delta) > this._rotationSwingLimit)
            {
                float sign = Mathf.Sign(delta);
                segment.MoveRotation(targetAngle + (sign * this._rotationSwingLimit));
                if ((sign * segment.angularVelocity) > 0f) segment.angularVelocity = 0f;
                return;
            }
            segment.AddTorque(-((delta * this._rotationStiffness) + (segment.angularVelocity * this._rotationDamping)) * Mathf.Deg2Rad * segment.inertia);
        }

        private void DriveSegmentSpringDamper(int index, Vector2 targetPos, float targetAngle)
        {
            Rigidbody2D segment = this.segments[index];
            targetPos = this.ClampToWorld(index, targetPos);
            float stiffness = this._springStiffness * this._speedBoost;
            float segmentMass = segment.mass;
            Vector2 velocity = segment.linearVelocity;
            Vector2 force = ((targetPos - segment.position) * stiffness) - (velocity * this._springDamping)
                - (Physics2D.gravity * (segmentMass * segment.gravityScale * this._springGravityCompensation));
            // The reference reconstruction's stability fix, kept: the punch's stiff spring is integrated implicitly,
            // since the explicit one overshoots and tears its own arm at a normal fixed step.
            if ((this.Machine != null) && this.Machine.IsIn<BoxyBooArmPunchState>() && (this.HeldIndex < 0))
            {
                float dt = Time.fixedDeltaTime;
                float mass = Mathf.Max(MinSegmentMass, segmentMass);
                force = (force - (velocity * (stiffness * dt))) / (1f + (dt * this._springDamping / mass) + (dt * dt * stiffness / mass));
            }
            force = this.WithoutWallPush(index, Vector2.ClampMagnitude(force, this._springForce * this._muscleScale * this._muscleBoost));
            segment.AddForce(force);
            this.ApplyDriveReaction(force);
            this.DriveSegmentRotationSpringDamper(segment, targetAngle);
        }

        private void DriveSegmentRotationSpringDamper(Rigidbody2D segment, float targetAngle)
        {
            float delta = Mathf.DeltaAngle(targetAngle, segment.rotation);
            if (Mathf.Abs(delta) > this._springSwingLimit)
            {
                float sign = Mathf.Sign(delta);
                segment.MoveRotation(targetAngle + (sign * this._springSwingLimit));
                if ((segment.angularVelocity * sign) > 0f) segment.angularVelocity = 0f;
                return;
            }

            float torque = -((delta * this._springAngularStiffness) + (segment.angularVelocity * this._springAngularDamping)) * Mathf.Deg2Rad;
            float limit = this._springTorque * this._muscleScale * this._muscleBoost;
            segment.AddTorque(Mathf.Clamp(torque, -limit, limit));
        }

        private static void DestroyJoint(Joint2D joint)
        {
            if (Application.isPlaying) Destroy(joint);
            else DestroyImmediate(joint);
        }

        private static Vector2 Rotate(Vector2 vector, float degrees)
        {
            float radians = degrees * Mathf.Deg2Rad;
            float cos = Mathf.Cos(radians);
            float sin = Mathf.Sin(radians);
            return new Vector2((vector.x * cos) - (vector.y * sin), (vector.x * sin) + (vector.y * cos));
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(BoxyBooLimbType type, Rigidbody2D box, Rigidbody2D[] chain, Rigidbody2D[] attachments, Vector2 attachLocal, Vector2 restDirection, LineRenderer spring)
        {
            this.limbType = type;
            this.body = box;
            this.segments = chain;
            this.tipAttachments = attachments;
            this.attachLocalRoot = attachLocal;
            this.restDirRoot = restDirection;
            this.line = spring;
        }
#endif
    }
}
