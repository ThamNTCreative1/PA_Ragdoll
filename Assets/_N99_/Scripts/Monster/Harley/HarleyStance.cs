using System;
using System.Collections.Generic;
using Sandbox.Character;
using Sandbox.Interaction;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Doctor Harley's body controller on its root: <see cref="IMonsterBody"/>, <see cref="IMonsterLocomotion"/> and
    /// <see cref="ICharacterSpawnReset"/>. A port of the reference's HarleyLocomotion (Melon_Sandbox_Reconstructed,
    /// <c>MelonPrototype/HarleyLocomotion.cs</c>) onto this project's monster seams.
    /// <para>
    /// The robot has three modes. <b>Walking</b>: every rig bone is posed by code each physics step (Transforms
    /// written, momentum cleared, hinge limits off), the root slides along the ground, the legs fold onto planted or
    /// swinging foot points (<see cref="HarleyLegFold"/>), the arms swing on arcs and the trunk leans, sags and
    /// nods. <b>Ragdoll</b>: nothing is posed; the bodies fall under physics with the authored limits re-seated
    /// (<see cref="HarleyRigJoints"/>). <b>Standing</b>: a blend from the lying pose into the standing one, after
    /// which it walks again. A hit, a hard impact, a drag, a float or a freeze drops it to Ragdoll; it gets up once
    /// settled upright on the ground. A lost leg or trunk piece leaves it down for good (<see cref="IsActionLost"/>).
    /// </para>
    /// <para>
    /// Its attacks are electric and live on an optional <see cref="IHarleyAttackHost"/> on the root
    /// (<see cref="HarleyElectricAttack"/>): this controller ticks it once per physics step, before posing the rig, and
    /// poses the crouch, lean, tremble and arm reach it publishes. With no host on the root it has no attack
    /// (GD, 2026-12-08: "Giống ref, chưa có đòn"): <see cref="AttackRange"/> is 0, so the brain walks it to a target and
    /// stands there.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class HarleyStance : MonoBehaviour, IMonsterBody, IMonsterLocomotion, ICharacterSpawnReset
    {
        private sealed class Limb
        {
            public Transform[] Segments;
            public Transform End;
            public Vector2[] AnchorLocal;
            public float[] AngleOffset;
            public float[] BoneLength;
            public Vector2[] RestRelative;
            public Vector3[] Points;
            public float TotalLength;
            public Vector2 EndAnchorLocal;
            public float EndAngleOffset;
            public float[] RestJointTurnDegrees;
            public HarleyLegFold Fold;
            public HarleyFootPose Foot;
            public int Slot;
        }

        private enum Mode
        {
            Walking = 0,
            Ragdoll = 1,
            Standing = 2,
        }

        private const int SegmentCount = 3;
        private const int NoArm = -1;
        private const float OppositeLegPhaseOffset = 0.5f;
        private const float StepFinishSpeedScale = 0.5f;
        private const float MinArmChord = 0.05f;
        private const float MaxLegChordShare = 0.985f;
        private const float LegChordSlack = 0.015f;
        private const float StrayFootFollowRate = 12f;
        private const float PlantedFootSpread = 0.25f;
        private const float CrouchStrideMargin = 1.05f;
        private const float CrouchHeightShare = 0.99f;
        private const float MinCadenceStride = 0.05f;
        private const float BlockedProbeShare = 0.9f;
        private const float MinProbeSize = 0.05f;
        private const float ArcCurvatureLimitShare = 0.98f;
        private const int ArcBisectionSteps = 24;
        private const float StraightArcCurvature = 0.00001f;
        private const float TurnableGait = 0.05f;
        private const int FrontArmSlot = 0;
        private const int BackArmSlot = 1;
        // An attack's arm closes on its target fast: the walk's own lag would smear a release that lasts 0.05 s.
        private const float AttackArmLagSpeed = 25f;
        private const float TrembleRate = 240f;
        private const float TrembleDegrees = 2.5f;
        private const float TrembleDrop = 0.03f;
        // Share of the stand-up blend over which the legs pass from the blended pose to the folded one.
        private const float StandFootEaseIn = 0.3f;
        private const string PelvisName = "BottomBody";
        private const string ChestName = "UpperBody";
        private const string HeadName = "Head";
        private const string NeckName = "Neck";
        private const string MiddleName = "MiddleBody";

        [SerializeField] private HarleySettings settings = new HarleySettings();

        [Tooltip("Ground and obstacles: everything but characters and monsters.")]
        [SerializeField] private LayerMask groundMask = ~0;

        private readonly List<Rigidbody2D> _scratchBodies = new List<Rigidbody2D>();

        private Limb[] _legs;
        private Limb[] _arms;
        private float[] _armBend;
        private Transform _pelvis;
        private Transform _chest;
        private Transform _headBone;
        private Transform _neckBone;
        private Transform _middleBone;
        private Rigidbody2D _pelvisBody;
        private Rigidbody2D _chestBody;
        private Rigidbody2D _headBody;
        private Vector2 _neckPivotLocal;
        private Vector2 _chestPivotLocal;
        private Vector2[] _hipLocal;
        private Vector2[] _shoulderLocal;
        private Vector2[] _footPosition;
        private Vector2[] _stepFrom;
        private Vector2[] _stepTo;
        private Vector2[] _armTarget;
        private bool[] _isSwinging;

        private Transform[] _bones;
        private Vector3[] _boneRestPosition;
        private Quaternion[] _boneRestRotation;
        private Vector3[] _boneRestScale;
        private Rigidbody2D[] _boneBody;
        private bool[] _isKinematicApplied;
        private MonsterPart[] _bonePart;
        private bool[] _isRigBone;
        private bool[] _isPosedBone;
        private Dictionary<Rigidbody2D, int> _boneIndexByBody;
        private Vector3[] _standStartPositions;
        private Quaternion[] _standStartRotations;
        private float[] _standStartAngles;
        private Vector3[] _standTargetPositions;
        private Quaternion[] _standTargetRotations;
        private float[] _standTargetAngles;
        private Vector3 _standStartRoot;
        private Vector3 _standTargetRoot;
        private Vector2[] _standStartAnkle;
        private Vector2[] _standTargetAnkle;
        private readonly Vector3[] _standLegPoints = new Vector3[SegmentCount + 1];
        private float _standProgress;
        private int _headIndex;
        private int _neckIndex;
        private int _chestIndex;
        private int _middleIndex;
        private Vector3 _pelvisInHead;
        private Transform[] _carriers;
        private MonsterPart[] _parts;
        private HarleyRigJoints _joints;
        // IsBonePoseDriven as a delegate, made once: passing the method group every step allocated 128 B a physics step.
        private Func<int, bool> _isBonePosed;
        private HarleyLight _light;
        private HarleyCoat _coat;
        private bool _isCaptured;
        private IHarleyAttackHost _attackHost;
        private HarleyAttackPose _attackPose;
        private float _secondsUpright;

        private Mode _mode;
        private bool _isPlaced;
        private bool _isRigLost;
        private bool _isCollapsed;
        private bool _isRigid;
        private bool _isFloating;
        private bool _isDescending;
        private float _spawnProtectionLeft;
        private float _downSeconds;
        // The drag the robot answers while it walks (the reference's dragJoint), where it holds the rig, and which arm
        // reaches after the pointer when the grab is on an arm.
        private DragHandle _drag;
        private Vector2 _dragGrabPointInRoot;
        private int _heldArm = NoArm;
        private float _heldArmReachScale = 1f;
        private float _pace = 1f;
        private float _moveInput;
        private float _phase;
        private float _floorY;
        private float _springY;
        private float _springVelocity;
        private float _travelFactor;
        private float _travelSign = 1f;
        private float _gaitFactor;
        private float _postureWeight;
        private float _groundOffset;
        private float _standPelvisHeight;
        private float _standUprightAngle;
        private Vector3 _pelvisRestOffsetLocal;
        private Vector3 _probeOffsetLocal;
        private Vector2 _probeSize = new Vector2(0.5f, 1f);
        private float _facingSign = 1f;
        private bool _isGroundStepBlocked;

        /// <summary>Raised when a foot lands from a swing, with the foot bone.</summary>
        public event Action<Transform> FootLanded;

        /// <summary>Raised when the spawn descent touches down, with how hard: 0 for a spawn already on the floor, 1 at
        /// <see cref="HarleySettings.landingMaxSpeed"/>.</summary>
        public event Action<float> SpawnLanded;

        private float Scale => Mathf.Abs(this.transform.lossyScale.y) * this.settings.bodyScale;

        private float MotionScale => this._pace;

        private bool IsDrivingPose => this._isPlaced && !this._isRigLost && (this._mode != Mode.Ragdoll);

        private bool IsSpawnProtected => this._spawnProtectionLeft > 0f;

        // ---- IMonsterBody / IMonsterLocomotion -------------------------------------------------------------------

        public Rigidbody2D Core => this._chestBody;

        public Rigidbody2D Torso => this._chestBody;

        public Rigidbody2D Head => (this._headBody && this.IsBodyOnRig(this._headBody)) ? this._headBody : null;

        public float FacingSign => (this.transform.lossyScale.x < 0f) ? -1f : 1f;

        public bool IsCollapsed => this._isCollapsed;

        public bool KeepsLimbsOnDeath => true;

        public bool IsDragged
        {
            get
            {
                if (this._parts == null) return false;
                foreach (MonsterPart part in this._parts)
                {
                    if (part && !part.IsDetached && (part.GrabCount > 0)) return true;
                }
                return false;
            }
        }

        public bool IsVortexDrifting => false;

        public bool IsRigid => this._isRigid;

        public bool IsFallen => this._isRigLost || (this._mode != Mode.Walking) || !this._isPlaced;

        public bool IsWalking => (this._mode == Mode.Walking) && !this._isRigLost && (this._gaitFactor > 0f);

        public bool IsAttacking => (this._attackHost != null) && this._attackHost.IsAttacking;

        public bool IsStriking => (this._attackHost != null) && this._attackHost.IsStriking;

        public bool CanTurn => (this._mode == Mode.Walking) && this._isPlaced && !this._isRigLost && (this._gaitFactor < TurnableGait) && !this.IsAttacking;

        public bool IsActionLost => this._isRigLost;

        public float AttackRange => (this._attackHost != null) ? this._attackHost.AttackRange : 0f;

        /// <summary>Seconds it has been standing and walking under its own control without a break.</summary>
        public float SecondsUpright => this._secondsUpright;

        public HarleySettings Settings => this.settings;

        /// <summary>What counts as ground for its probes and its attacks' sight lines.</summary>
        public LayerMask GroundMask => this.groundMask;

        /// <summary>Standing upright and walking under its own control (the reference's IsUpright).</summary>
        public bool IsUpright => !this._isRigLost && (this._mode == Mode.Walking) && this._isPlaced;

        public bool IsStrikingWith(Rigidbody2D body) => false;

        public void SetRigid(bool isRigid)
        {
            if (this._isRigid == isRigid) return;
            this._isRigid = isRigid;
            if (isRigid) this.DropToRagdoll();
            this._joints?.SetLocked(isRigid);
        }

        public void SetPace(float pace)
        {
            this._pace = Mathf.Max(0f, pace);
        }

        public void SetFloating(bool isFloating)
        {
            this._isFloating = isFloating;
            if (isFloating) this.DropToRagdoll();
        }

        public void Collapse()
        {
            this._isCollapsed = true;
            this.LoseWalking();
            // Dead, the whole coat comes off (GD, 2026-12-09; the reference kept it on).
            if (this._coat) this._coat.ReleaseAll();
        }

        public void Face(float sign)
        {
            // A flip mirrors every bone about the root: only the posed stance can take it, never a lying body.
            if (Mathf.Approximately(sign, 0f) || (this._isPlaced && (this._mode != Mode.Walking))) return;

            Vector3 scale = this.transform.localScale;
            float wanted = Mathf.Abs(scale.x) * Mathf.Sign(sign);
            if (Mathf.Approximately(wanted, scale.x)) return;
            scale.x = wanted;
            this.transform.localScale = scale;
        }

        public void SetWalk(bool isControlled, float moveInput)
        {
            this._moveInput = (isControlled && !Mathf.Approximately(moveInput, 0f)) ? Mathf.Sign(moveInput) : 0f;
        }

        public bool Attack() => (this._attackHost != null) && this._attackHost.Attack();

        public void CancelAttack()
        {
            this._attackHost?.CancelAttack();
        }

        public void AimAttack(Vector2 point)
        {
        }

        public void ClearAttackAim()
        {
        }

        public bool Knockdown()
        {
            if (this._isRigLost || (this._mode == Mode.Ragdoll)) return false;
            this.DropToRagdoll();
            return true;
        }

        // ---- Lifecycle --------------------------------------------------------------------------------------------

        /// <summary>A fresh spawn: facing right, dynamic, every bone on the rig, hinges as authored. The pool puts the
        /// bones back in their prefab pose before this runs (<see cref="CharacterHandle"/>).</summary>
        public void Initialize()
        {
            this.CaptureOnce();
            Vector3 scale = this.transform.localScale;
            scale.x = Mathf.Abs(scale.x);
            this.transform.localScale = scale;

            for (int i = 0; i < this._bones.Length; i++)
            {
                this._isRigBone[i] = IsRigBone(this._bones[i]);
            }
            foreach (MonsterPart part in this._parts)
            {
                if (part) part.ClearGrabs();
            }
            this._joints.Reset();

            this._mode = Mode.Walking;
            this._isPlaced = false;
            this._isRigLost = false;
            this._isCollapsed = false;
            this._isRigid = false;
            this._isFloating = false;
            this._isDescending = false;
            this._spawnProtectionLeft = this.settings.spawnProtectionSeconds;
            this._pace = 1f;
            this._moveInput = 0f;
            this._travelFactor = 0f;
            this._travelSign = 1f;
            this._gaitFactor = 0f;
            this._postureWeight = 0f;
            this._legs = null;
            this._arms = null;
            this._secondsUpright = 0f;
            this._attackPose = HarleyAttackPose.None;
            if (this._light) this._light.Initialize();
            if (this._coat) this._coat.Initialize();

            this._drag = null;
            this._heldArm = NoArm;

            if (Application.isPlaying && this.isActiveAndEnabled) this.BeginPhysicsSpawn();
        }

        private void Awake()
        {
            this.CaptureOnce();
            if (this.isActiveAndEnabled) this.BeginPhysicsSpawn();
        }


        private void FixedUpdate()
        {
            this.Step(Time.fixedDeltaTime);
        }

        // A disabled stance no longer steps (death, despawn into the pool): its bodies must not stay Kinematic.
        private void OnDisable()
        {
            this.RestoreDynamicBodies();
        }

        /// <summary>One physics step of the controller. Public so the editor harness can run it outside play mode.</summary>
        public void Step(float dt)
        {
            this.CaptureOnce();
            this.Clock += dt;
            this._spawnProtectionLeft = Mathf.Max(0f, this._spawnProtectionLeft - dt);
            this.CheckLostParts();
            this._secondsUpright = this.IsUpright ? this._secondsUpright + dt : 0f;
            bool isCaughtByDrag = (this._mode == Mode.Standing) && this.IsDragged;
            if ((this._mode != Mode.Ragdoll) && (this._isRigid || this._isFloating || isCaughtByDrag)) this.DropToRagdoll();

            this.TickAttackHost(dt);
            if (this.DrivePose(dt)) this.ClearPoseDrivenMomentum();
            this._joints.Refresh(this.IsBonePosedCheck);
            this.SyncPoseBodyTypes();
        }

        // The host decides after this step's mode change and before the pose is written, so its pose is this step's.
        private void TickAttackHost(float dt)
        {
            if (this._attackHost == null) return;

            this._attackHost.Tick(dt);
            this._attackPose = this._attackHost.Pose;
        }

        /// <summary>Seconds this robot has been stepped: the clock its parts time their hit cooldown by (edit mode
        /// runs no <c>Time.time</c>).</summary>
        internal float Clock { get; private set; }

        /// <summary>Whether a collision may hurt it now: not while landing from a spawn nor while floating (the
        /// reference ignored hits while spawn-protected or ballooned).</summary>
        internal bool CanTakeImpact => !this.IsSpawnProtected && !this._isFloating;

        /// <summary>
        /// A collision past a part's threshold (<see cref="HarleyImpact"/>), the reference's order: the robot drops to
        /// a ragdoll (which clears the posed bodies' motion), the struck part is thrown at <paramref name="knockback"/>,
        /// then the coat pieces hanging on it come off with that motion (the reference's HarleyClothRelease).
        /// A hit on a piece welded onto <paramref name="struck"/> (<paramref name="isWeldedPiece"/>: a battery)
        /// adds <paramref name="knockback"/> to the carrier's motion instead, so a robot already tumbling keeps
        /// it, and releases no coat: none hangs on the piece.
        /// </summary>
        internal void OnHardHit(Rigidbody2D struck, Vector2 knockback, bool isWeldedPiece)
        {
            if (this._mode != Mode.Ragdoll) this.DropToRagdoll();
            if (isWeldedPiece)
            {
                struck.linearVelocity += knockback;
                return;
            }

            struck.linearVelocity = knockback;
            if (this._coat) this._coat.ReleaseAnchoredTo(struck);
        }

        // ---- Rest pose capture -------------------------------------------------------------------------------------

        // Runs once per instance, from the prefab pose: Awake on a spawned one, the first Step or Initialize in the
        // editor harness (which instantiates without Awake).
        private void CaptureOnce()
        {
            if (this._isCaptured) return;
            this._isCaptured = true;

            Transform[] all = this.GetComponentsInChildren<Transform>(true);
            List<Transform> list = new List<Transform>(all.Length);
            foreach (Transform bone in all)
            {
                if (bone != this.transform) list.Add(bone);
            }
            this._bones = list.ToArray();
            int count = this._bones.Length;
            this._boneRestPosition = new Vector3[count];
            this._boneRestRotation = new Quaternion[count];
            this._boneRestScale = new Vector3[count];
            this._boneBody = new Rigidbody2D[count];
            this._bonePart = new MonsterPart[count];
            this._isKinematicApplied = new bool[count];
            this._isRigBone = new bool[count];
            this._isPosedBone = new bool[count];
            this._standStartPositions = new Vector3[count];
            this._standStartRotations = new Quaternion[count];
            this._standStartAngles = new float[count];
            this._standTargetPositions = new Vector3[count];
            this._standTargetRotations = new Quaternion[count];
            this._standTargetAngles = new float[count];
            this._boneIndexByBody = new Dictionary<Rigidbody2D, int>();
            for (int i = 0; i < count; i++)
            {
                Transform bone = this._bones[i];
                this._boneRestPosition[i] = bone.localPosition;
                this._boneRestRotation[i] = bone.localRotation;
                this._boneRestScale[i] = bone.localScale;
                this._boneBody[i] = bone.GetComponent<Rigidbody2D>();
                this._bonePart[i] = bone.GetComponent<MonsterPart>();
                this._isRigBone[i] = IsRigBone(bone);
                if (this._boneBody[i]) this._boneIndexByBody[this._boneBody[i]] = i;
            }

            List<Transform> carriers = new List<Transform>();
            foreach (Transform child in this.transform)
            {
                if (IsRigBone(child)) carriers.Add(child);
            }
            this._carriers = carriers.ToArray();
            this._parts = this.GetComponentsInChildren<MonsterPart>(true);
            this._joints = new HarleyRigJoints(this.transform);
            this._joints.BindBodies(this._boneIndexByBody);
            this._light = this.GetComponentInChildren<HarleyLight>(true);
            this._coat = this.GetComponent<HarleyCoat>();
            this._attackHost = this.GetComponent<IHarleyAttackHost>();
            this._chest = HarleyRigMath.FindBone(this.transform, ChestName);
            this._headBone = HarleyRigMath.FindBone(this.transform, HeadName);
            this._chestBody = this._chest ? this._chest.GetComponent<Rigidbody2D>() : null;
            this._headBody = this._headBone ? this._headBone.GetComponent<Rigidbody2D>() : null;
        }

        // A rig bone carries a body and a sprite; a coat panel's sprite sits on a child of its hang point.
        private static bool IsRigBone(Transform bone)
        {
            return bone.GetComponent<Rigidbody2D>() && bone.GetComponent<SpriteRenderer>();
        }

        // ---- Part loss --------------------------------------------------------------------------------------------

        private void CheckLostParts()
        {
            for (int i = 0; i < this._bones.Length; i++)
            {
                MonsterPart part = this._bonePart[i];
                if (!this._isRigBone[i] || !part || !part.IsDetached) continue;
                this.OnBoneLost(this._bones[i]);
            }
        }

        // The reference's BodyPart_OnLost: the bone and everything under it leave the rig. A trunk piece or a leg
        // piece ends walking for good; an arm piece only stops that arm's swing.
        private void OnBoneLost(Transform lost)
        {
            for (int i = 0; i < this._bones.Length; i++)
            {
                if (this._isRigBone[i] && (!this._bones[i] || (this._bones[i] == lost) || this._bones[i].IsChildOf(lost))) this._isRigBone[i] = false;
            }
            // A lost bone flies on its own: it must not stay Kinematic until the next step.
            this.SyncPoseBodyTypes();
            if (this._coat) this._coat.ReleaseAnchoredUnder(lost);

            if ((this._legs == null) || (this._arms == null) || (lost == this._headBone) || (lost == this._neckBone) || (lost == this._chest)
                || (lost == this._middleBone) || (lost == this._pelvis))
            {
                if (IsTrunkBone(lost.name)) this.LoseWalking();
                return;
            }

            foreach (Limb leg in this._legs)
            {
                if (!IsLimbBone(leg, lost)) continue;
                this.LoseWalking();
                return;
            }

            for (int i = 0; i < this._arms.Length; i++)
            {
                if (!IsLimbBone(this._arms[i], lost)) continue;
                this.SetLimbPosed(this._arms[i], false);
                this._arms[i] = null;
                return;
            }
        }

        private static bool IsTrunkBone(string name)
        {
            return (name == HeadName) || (name == NeckName) || (name == ChestName) || (name == MiddleName) || (name == PelvisName);
        }

        private static bool IsLimbBone(Limb limb, Transform bone)
        {
            if (limb == null) return false;
            if (limb.End == bone) return true;
            foreach (Transform segment in limb.Segments)
            {
                if (segment == bone) return true;
            }
            return false;
        }

        private void LoseWalking()
        {
            this._isRigLost = true;
            if (this._mode != Mode.Ragdoll) this.DropToRagdoll();
        }

        /// <summary>
        /// Puts each authored-Dynamic rig body on Kinematic while the stance poses it, and back on Dynamic otherwise
        /// (ragdoll, a lost bone). The stance rewrites every rig bone each step; as Dynamic bodies they sagged under
        /// gravity, took solver work and contacts and were overwritten again, which made Harley the costliest monster
        /// on the A20s (GD, 2026-12-14). Writes a body type only on a change. O(bones).
        /// </summary>
        private void SyncPoseBodyTypes()
        {
            if (this._boneBody == null) return;

            for (int i = 0; i < this._boneBody.Length; i++)
            {
                Rigidbody2D body = this._boneBody[i];
                if (!body) continue;

                bool isKinematic = this.IsBonePoseDriven(i);
                if (isKinematic == this._isKinematicApplied[i]) continue;
                // Bodies authored Kinematic (the coat pieces) are never touched.
                if (!this._isKinematicApplied[i] && (body.bodyType != RigidbodyType2D.Dynamic)) continue;

                body.bodyType = isKinematic ? RigidbodyType2D.Kinematic : RigidbodyType2D.Dynamic;
                this._isKinematicApplied[i] = isKinematic;
                if (this._bonePart[i]) this._bonePart[i].IsPosedKinematic = isKinematic;
            }
        }

        // Every body this stance made Kinematic goes back to Dynamic, for a stance that stops stepping.
        private void RestoreDynamicBodies()
        {
            if (this._boneBody == null) return;

            for (int i = 0; i < this._boneBody.Length; i++)
            {
                if (!this._isKinematicApplied[i]) continue;

                if (this._boneBody[i]) this._boneBody[i].bodyType = RigidbodyType2D.Dynamic;
                if (this._bonePart[i]) this._bonePart[i].IsPosedKinematic = false;
                this._isKinematicApplied[i] = false;
            }
        }

        private bool IsBodyOnRig(Rigidbody2D body)
        {
            return body && this._boneIndexByBody.TryGetValue(body, out int index) && this._isRigBone[index];
        }

        // ---- Pose drive -------------------------------------------------------------------------------------------

        private bool IsPoseDriven(Rigidbody2D body)
        {
            return body && this._boneIndexByBody.TryGetValue(body, out int index) && this.IsBonePoseDriven(index);
        }

        private bool IsBonePoseDriven(int index) => this.IsDrivingPose && this._isRigBone[index] && this._bones[index];

        // The reference's rule, applied in HarleyRigJoints.Refresh: a hinge is physical as soon as either of its two
        // bodies is.
        private Func<int, bool> IsBonePosedCheck => this._isBonePosed ?? (this._isBonePosed = this.IsBonePoseDriven);

        private void ClearPoseDrivenMomentum()
        {
            for (int i = 0; i < this._bones.Length; i++)
            {
                if (!this.TryGetPoseDrivenBody(i, out Rigidbody2D body)) continue;
                body.linearVelocity = Vector2.zero;
                body.angularVelocity = 0f;
            }
        }

        private bool TryGetPoseDrivenBody(int index, out Rigidbody2D body)
        {
            body = this._boneBody[index];
            return this.IsBonePoseDriven(index) && body && (body.bodyType != RigidbodyType2D.Static);
        }

        private bool DrivePose(float dt)
        {
            if (this._isRigLost) return false;

            if (this._mode == Mode.Standing)
            {
                this.AdvanceStandUp(dt);
                return true;
            }

            if (this._mode == Mode.Ragdoll)
            {
                this._downSeconds += dt;
                if (this.settings.autoStand && (this._downSeconds >= this.settings.minDownSeconds) && this._isPlaced && !this._isRigid && !this._isFloating && !this.IsDragged && this.CanStandNow()) this.BeginStandUp();
                return this._mode == Mode.Standing;
            }

            if (!this._isPlaced)
            {
                this.BeginPhysicsSpawn();
                return this.IsDrivingPose;
            }

            if (!this.GroundBelow())
            {
                this.DropToRagdoll();
                return false;
            }

            float facing = this.FacingSign;
            if (!Mathf.Approximately(facing, this._facingSign) && !this.Reflect(facing)) return false;

            bool isHeld = false;
            float target;
            if (this.TryGetDragPull(out Vector2 pull))
            {
                if (this.IsPulledOffFeet(pull))
                {
                    this.DropToRagdoll();
                    return false;
                }
                this.SteerDraggedArm();
                // The robot follows on its own feet; the weld would haul the grabbed part out of the pose.
                this._drag.Weld.enabled = false;
                target = this.FollowTravel(pull.x);
                isHeld = Mathf.Approximately(target, 0f);
            }
            else
            {
                this.SteerDraggedArm();
                // It stands through every phase of an attack: the crouch and the lean are posed on a planted body.
                target = this.IsAttacking ? 0f : this._moveInput * this.MotionScale;
            }

            bool isBlocked = this._isGroundStepBlocked || (!Mathf.Approximately(target, 0f) && this.IsBlockedAhead(Mathf.Sign(target)));
            this.AdvanceTravel(target, isBlocked, isHeld, dt);
            this._postureWeight = this.RampTowards(this._postureWeight, this.ForwardPostureWeight(facing), dt);
            if (isBlocked)
            {
                this.ApplyPose(dt, true, facing);
                return true;
            }

            if (this._gaitFactor > 0f)
            {
                this._phase = Mathf.Repeat(this._phase + (this.Cadence() * dt), 1f);
                if (!isHeld) this.transform.position += Vector3.right * (this._gaitFactor * this.settings.walkSpeed * this.Scale * this._travelSign * dt);
            }
            this.ApplyPose(dt, false, facing);
            return true;
        }

        private void AdvanceTravel(float targetTravel, bool isBlocked, bool isHeldInPlace, float dt)
        {
            this._travelFactor = (isBlocked || isHeldInPlace) ? 0f : this.RampTowards(this._travelFactor, targetTravel, dt);
            if (!Mathf.Approximately(this._travelFactor, 0f)) this._travelSign = Mathf.Sign(this._travelFactor);
            this._gaitFactor = Mathf.Abs(this._travelFactor);
            // A foot caught mid-swing as the walk stops finishes its step at half speed.
            float finish = StepFinishSpeedScale * this.MotionScale;
            if (!isBlocked && Mathf.Approximately(targetTravel, 0f) && (this._gaitFactor < finish) && this.IsAnyFootMidSwing()) this._gaitFactor = finish;
        }

        private float ForwardPostureWeight(float facing)
        {
            return Mathf.Approximately(this._travelSign, facing) ? Mathf.Clamp01(Mathf.Abs(this._travelFactor) / Mathf.Max(this.MotionScale, 0.0001f)) : 0f;
        }

        private float LegCyclePhase(int leg) => Mathf.Repeat(this._phase - ((leg == 0) ? 0f : OppositeLegPhaseOffset), 1f);

        private bool IsInSwing(float legPhase) => (legPhase > 0f) && (legPhase < this.settings.swingDuty);

        private bool IsAnyFootMidSwing()
        {
            for (int i = 0; i < this._legs.Length; i++)
            {
                if (this.IsInSwing(this.LegCyclePhase(i))) return true;
            }
            return false;
        }

        private float FullCadence()
        {
            HarleySettings s = this.settings;
            return Mathf.Max(s.minCadence, (s.cadenceScale * Mathf.Abs(s.walkSpeed)) / Mathf.Max(2f * s.stepLength, MinCadenceStride));
        }

        private float Cadence() => this._gaitFactor * this.FullCadence();

        private float TravelPerCycle() => (this.settings.walkSpeed * this.Scale) / this.FullCadence();

        private float RampTowards(float current, float target, float dt)
        {
            float ramp = this.settings.speedRampDuration;
            return (ramp <= 0f) ? target : Mathf.MoveTowards(current, target, dt / ramp);
        }

        /// <summary>
        /// One posed frame of the walk (the reference's ApplyPose): the trunk spring and lean, then each leg's foot
        /// point (planted, or on its swing arc from the last print to the next) folded into the leg, then each arm's
        /// hand point on its pendulum arc solved as a constant-curvature arc. O(bones).
        /// </summary>
        private void ApplyPose(float dt, bool isBlocked, float facing)
        {
            HarleySettings s = this.settings;
            float scale = this.Scale;
            float cycle = this._phase * 2f * Mathf.PI;
            float sag = -s.bodySagDepth * scale * this._postureWeight * (0.5f + (0.5f * Mathf.Cos(2f * cycle)));
            this._springVelocity += ((s.springStiffness * (sag - this._springY)) - (s.springDamping * this._springVelocity)) * dt;
            this._springY += this._springVelocity * dt;
            this.RestoreRestPoseExceptPosedBones();
            // An attack's crouch and tremble drop the trunk directly, not through the spring: the spring is too slow
            // for a tremor and would lag a crouch that has to be down by the end of the wind-up.
            HarleyAttackPose attack = this._attackPose;
            float tremor = attack.Tremble * Mathf.Sin(this.Clock * TrembleRate);
            float lean = (-this._postureWeight * (s.leanAngle + (s.wobbleAngle * Mathf.Sin(2f * cycle)))) + attack.Lean + (tremor * TrembleDegrees);
            float headTurn = (this._postureWeight * s.headSwing * Mathf.Sin(cycle + (s.headSwingPhase * 2f * Mathf.PI))) + attack.HeadTurn;
            float torsoTurn = this._postureWeight * s.torsoFollow * Mathf.Sin(cycle + (s.torsoFollowPhase * 2f * Mathf.PI));
            float drop = -((attack.Crouch + (tremor * TrembleDrop)) * scale);
            this.PoseTorsoFromRest(lean, headTurn, torsoTurn, drop);
            // The crouch goes only as deep as the legs fold: past that the fold solver keeps its shortest chord and
            // pushes the planted feet into the floor (0.9 u on the 2026-12-10 rig's Pulse, 2026-12-10).
            // A landing's spring dip is held to the same fold (the trunk spring rides on top of the drop).
            float shortfall = this.LegFoldShortfall();
            float sink = this._springY + drop;
            if ((sink < 0f) && (shortfall > 0f)) this.PoseTorsoFromRest(lean, headTurn, torsoTurn, Mathf.Min(0f, sink + shortfall) - this._springY);

            for (int i = 0; i < this._legs.Length; i++)
            {
                this.PoseLeg(i, dt, isBlocked);
            }

            for (int i = 0; i < this._arms.Length; i++)
            {
                this.PoseArm(i, dt, facing, scale);
            }
        }

        // How far the hips sit below the lowest height from which every leg still folds onto its foot point on the
        // floor; zero or less when every leg reaches. O(legs).
        private float LegFoldShortfall()
        {
            float shortfall = 0f;
            for (int i = 0; i < this._legs.Length; i++)
            {
                Vector2 hip = this._pelvis.TransformPoint(this._hipLocal[i]);
                float side = this._footPosition[i].x - hip.x;
                float chord = this._legs[i].Fold.MinChord;
                float needed = (chord > Mathf.Abs(side)) ? Mathf.Sqrt((chord * chord) - (side * side)) : 0f;
                shortfall = Mathf.Max(shortfall, needed - (hip.y - this._floorY));
            }
            return shortfall;
        }

        // How far a leg may reach from a hip this high above the floor: just past the height, short of straight.
        private float LegReach(Limb leg, float hipHeight)
        {
            return leg.TotalLength * Mathf.Min(this.settings.legMaxExtend, Mathf.Min(MaxLegChordShare, (Mathf.Abs(hipHeight) / leg.TotalLength) + LegChordSlack));
        }

        private void PoseLeg(int i, float dt, bool isBlocked)
        {
            HarleySettings s = this.settings;
            Limb leg = this._legs[i];
            Vector2 hip = this._pelvis.TransformPoint(this._hipLocal[i]);
            float local = this.LegCyclePhase(i);
            bool isInSwing = !isBlocked && this.IsInSwing(local);
            float u = isInSwing ? local / s.swingDuty : 0f;
            float dy = hip.y - this._floorY;
            float reach = this.LegReach(leg, dy);
            float horizontal = (reach > Mathf.Abs(dy)) ? Mathf.Sqrt((reach * reach) - (dy * dy)) : 0f;
            if (isInSwing)
            {
                if (!this._isSwinging[i])
                {
                    this._stepFrom[i] = this._footPosition[i];
                    float lead = Mathf.Clamp(s.stepLength * (1f - s.swingDuty) * this.Scale * this._travelSign, -horizontal, horizontal);
                    this._stepTo[i] = new Vector2(hip.x + (this._travelSign * this.TravelPerCycle() * (s.swingDuty - local)) + lead, this._floorY);
                    this._isSwinging[i] = true;
                }
                float lift = (1f - Mathf.Cos(2f * Mathf.PI * u)) * 0.5f * s.stepHeight * this.Scale;
                this._footPosition[i] = Vector2.Lerp(this._stepFrom[i], this._stepTo[i], HarleyRigMath.SmoothStep01(u)) + (Vector2.up * lift);
            }
            else
            {
                if (this._isSwinging[i])
                {
                    if (!isBlocked) this._footPosition[i] = this._stepTo[i];
                    this._isSwinging[i] = false;
                    this.FootLanded?.Invoke(leg.End);
                }
                this._footPosition[i].y = this._floorY;
                if (Vector2.Distance(this._footPosition[i], hip) > reach)
                {
                    float x = hip.x + ((horizontal > 0f) ? Mathf.Clamp(this._footPosition[i].x - hip.x, -horizontal, horizontal) : 0f);
                    this._footPosition[i] = new Vector2(Mathf.Lerp(this._footPosition[i].x, x, 1f - Mathf.Exp(-StrayFootFollowRate * dt)), this._floorY);
                }
            }

            leg.Fold.Solve(leg.Points, hip, this._footPosition[i], reach);
            this.ApplyForwardKinematics(leg, false, HarleyFootPose.ContactWeight(isInSwing, u), s.ankleSwingToeUp);
            float push = this._postureWeight * HarleyFootPose.PushProgress(local, isInSwing, u);
            leg.Foot?.ApplyToeOff(push * s.toeOffCurl, push * s.heelCounterRoll);
        }

        private void PoseArm(int i, float dt, float facing, float scale)
        {
            HarleySettings s = this.settings;
            Limb arm = this._arms[i];
            if (arm == null) return;

            Vector2 shoulder = this._chest.TransformPoint(this._shoulderLocal[i]);
            float wave = Mathf.Sin((this._phase + ((i == 0) ? 0.5f : 0f)) * 2f * Mathf.PI);
            bool isHeldArm = (i == this._heldArm) && (this._drag != null);
            if (isHeldArm)
            {
                // The arm held by a drag reaches after the pointer, as far out as it was held.
                this._armTarget[i] = shoulder + ((this._drag.PointerPosition - shoulder) * this._heldArmReachScale);
            }
            else
            {
                Vector2 target = shoulder + new Vector2(
                    wave * s.armSwingForward * this._postureWeight * facing * scale,
                    (-s.armHangDrop + (this._postureWeight * Mathf.Max(0f, -wave) * s.armBackLift) - (this._postureWeight * (1f - Mathf.Abs(wave)) * s.armPassDip)) * scale);
                HarleyArmPose attackArm = (arm.Slot == FrontArmSlot) ? this._attackPose.FrontArm : this._attackPose.BackArm;
                bool isPosedByAttack = attackArm.Weight > 0f;
                if (isPosedByAttack) target = Vector2.Lerp(target, attackArm.Target, attackArm.Weight);
                this._armTarget[i] = Vector2.Lerp(this._armTarget[i], target, 1f - Mathf.Exp(-(isPosedByAttack ? AttackArmLagSpeed : s.armLagSpeed) * dt));
            }
            Vector2 delta = this._armTarget[i] - shoulder;
            float chord = Mathf.Clamp(delta.magnitude, MinArmChord * scale, arm.TotalLength * s.armMaxExtend);
            Vector2 point = shoulder + (delta.normalized * chord);
            // An elbow only folds one way: a positive curvature bows the arc to the right of shoulder-to-hand, which
            // puts the elbow behind the body for every swing, attack and drag pose. Following the swing's sign
            // instead flipped the elbow forward on every forward swing.
            this._armBend[i] = Mathf.Lerp(this._armBend[i], facing * CurvatureForChord(arm.TotalLength, chord), 1f - Mathf.Exp(-s.armBendSmoothing * dt));
            SolveArmArc(arm, shoulder, point, this._armBend[i]);
            this.ApplyForwardKinematics(arm, true, 1f, 0f);
        }

        // Lean the whole rig about the pelvis, nod the head about the neck (the neck turning back), and turn the
        // chest with the middle turning back, all from the rest pose.
        private void PoseTorsoFromRest(float leanTurn, float headTurn, float torsoTurn, float directDrop)
        {
            Vector3 hp = this._boneRestPosition[this._headIndex] + (Vector3.up * (this._springY + directDrop));
            Quaternion hr = this._boneRestRotation[this._headIndex];
            Vector3 pivot = HarleyRigMath.PointToParent(hp, hr, this._boneRestScale[this._headIndex], this._pelvisInHead);
            HarleyRigMath.RotatePoseAround(ref hp, ref hr, pivot, leanTurn);

            Vector3 np = this._boneRestPosition[this._neckIndex];
            Quaternion nr = this._boneRestRotation[this._neckIndex];
            Vector3 neckPivot = HarleyRigMath.PointToParent(np, nr, this._boneRestScale[this._neckIndex], this._neckPivotLocal);
            pivot = HarleyRigMath.PointToParent(hp, hr, this._boneRestScale[this._headIndex], neckPivot);
            HarleyRigMath.RotatePoseAround(ref hp, ref hr, pivot, headTurn);
            HarleyRigMath.RotatePoseAround(ref np, ref nr, neckPivot, -headTurn);

            Vector3 cp = this._boneRestPosition[this._chestIndex];
            Quaternion cr = this._boneRestRotation[this._chestIndex];
            pivot = HarleyRigMath.PointToParent(cp, cr, this._boneRestScale[this._chestIndex], this._chestPivotLocal);
            HarleyRigMath.RotatePoseAround(ref cp, ref cr, pivot, torsoTurn);
            Vector3 mp = this._boneRestPosition[this._middleIndex];
            Quaternion mr = this._boneRestRotation[this._middleIndex];
            HarleyRigMath.RotatePoseAround(ref mp, ref mr, this._chestPivotLocal, -torsoTurn);

            HarleyRigMath.SetLocalPose(this._headBone, hp, hr);
            HarleyRigMath.SetLocalPose(this._neckBone, np, nr);
            HarleyRigMath.SetLocalPose(this._chest, cp, cr);
            HarleyRigMath.SetLocalPose(this._middleBone, mp, mr);
        }

        private void RestoreRestPose()
        {
            for (int i = 0; i < this._bones.Length; i++)
            {
                if (this._isRigBone[i] && this._bones[i]) HarleyRigMath.SetLocalPose(this._bones[i], this._boneRestPosition[i], this._boneRestRotation[i]);
            }
        }

        private void RestoreRestPoseExceptPosedBones()
        {
            for (int i = 0; i < this._bones.Length; i++)
            {
                if (this._isRigBone[i] && !this._isPosedBone[i] && this._bones[i]) HarleyRigMath.SetLocalPose(this._bones[i], this._boneRestPosition[i], this._boneRestRotation[i]);
            }
        }

        // ---- Placement --------------------------------------------------------------------------------------------

        private void BeginPhysicsSpawn()
        {
            this._mode = Mode.Ragdoll;
            this._downSeconds = 0f;
            this._spawnProtectionLeft = this.settings.spawnProtectionSeconds;
            this._isDescending = true;
            this.RestoreDynamicBodies();
            this.PlaceRig(true);
        }

        // Measure the rest pose for recovery, but leave the spawn position and all limbs to physics.
        private void PlaceRig(bool measureOnly = false)
        {
            HarleySettings s = this.settings;
            if (!measureOnly) this.RestoreRestPose();
            this._facingSign = this.FacingSign;
            if (!this.BuildRig())
            {
                Debug.LogWarning("[HarleyStance] missing pelvis, legs or the expected trunk hierarchy; the controller is switched off.", this);
                this.enabled = false;
                return;
            }

            float hips = 0f;
            float ends = 0f;
            float length = 0f;
            for (int i = 0; i < this._legs.Length; i++)
            {
                Vector2 hip = this._pelvis.TransformPoint(this._hipLocal[i]);
                hips += hip.y;
                ends += hip.y + this._legs[i].RestRelative[SegmentCount].y;
                length += this._legs[i].TotalLength;
            }
            this._floorY = ends / this._legs.Length;
            this._standPelvisHeight = this._pelvis.position.y - (this._floorY - this._groundOffset);
            this._standUprightAngle = this.UprightAngle();
            this._pelvisRestOffsetLocal = this.transform.InverseTransformVector(this._pelvis.position - this.transform.position);
            if (measureOnly)
            {
                this._isPlaced = true;
                return;
            }
            this.LiftOutOfGround();

            if (s.autoCrouch)
            {
                float reach = (length / this._legs.Length) * s.legMaxExtend;
                float span = s.stepLength * (1f - s.swingDuty) * this.Scale * CrouchStrideMargin;
                float allowed = (reach > span) ? Mathf.Sqrt((reach * reach) - (span * span)) * CrouchHeightShare : reach * 0.5f;
                float current = (hips / this._legs.Length) - (ends / this._legs.Length);
                if (current > allowed) this.transform.position -= Vector3.up * (current - allowed);
            }

            this.PlantFeet(this._facingSign);
            this.ResetArms();
            this.ComputeProbe();
            this._phase = 0f;
            this._springY = 0f;
            this._springVelocity = 0f;
            this._isPlaced = true;
        }

        private void LiftOutOfGround()
        {
            float sole = this._floorY - this._groundOffset;
            Vector2 from = new Vector2(this._pelvis.position.x, sole + this._standPelvisHeight);
            if (!CatnapProbe.Cast(from, Vector2.down, this._standPelvisHeight, this.groundMask, out RaycastHit2D hit) || (hit.point.y <= sole)) return;

            float lift = hit.point.y - sole;
            this.transform.position += Vector3.up * lift;
            this._floorY += lift;
        }

        internal void OnSpawnContact(int layer, float speed)
        {
            if (!this._isDescending || (this.groundMask.value & (1 << layer)) == 0) return;
            this._isDescending = false;
            float cap = this.settings.landingMaxSpeed * this.Scale;
            this.SpawnLanded?.Invoke(cap > 0f ? Mathf.Clamp01(speed / cap) : 0f);
        }

        /// <summary>Finds the named bones, builds the limbs and the per-leg solvers, and marks the posed bones.
        /// False when the trunk is not the reference's Head → Neck → UpperBody → MiddleBody → BottomBody chain.</summary>
        private bool BuildRig()
        {
            this._pelvis = HarleyRigMath.FindBone(this.transform, PelvisName);
            this._chest = HarleyRigMath.FindBone(this.transform, ChestName);
            this._headBone = HarleyRigMath.FindBone(this.transform, HeadName);
            this._neckBone = HarleyRigMath.FindBone(this.transform, NeckName);
            this._middleBone = HarleyRigMath.FindBone(this.transform, MiddleName);
            this._legs = Filter(this.BuildLimb("LegF", "Foot"), this.BuildLimb("LegB", "Foot"));
            // A lost arm is off the rig, so BuildLimb leaves it out.
            Limb frontArm = this.BuildLimb("ArmF", "Hand");
            Limb backArm = this.BuildLimb("ArmB", "Hand");
            if (frontArm != null) frontArm.Slot = FrontArmSlot;
            if (backArm != null) backArm.Slot = BackArmSlot;
            this._arms = Filter(frontArm, backArm);
            if (!this._pelvis || (this._legs.Length == 0) || !this.TryResolveTorsoIndices() || !this.IsTorsoHierarchyExpected()) return false;

            this._pelvisBody = this._pelvis.GetComponent<Rigidbody2D>();
            this._neckPivotLocal = HarleyRigMath.JointAnchor(this._neckBone);
            this._chestPivotLocal = HarleyRigMath.JointAnchor(this._chest);
            this._hipLocal = new Vector2[this._legs.Length];
            if ((this._footPosition == null) || (this._footPosition.Length != this._legs.Length))
            {
                this._footPosition = new Vector2[this._legs.Length];
                this._stepFrom = new Vector2[this._legs.Length];
                this._stepTo = new Vector2[this._legs.Length];
                this._isSwinging = new bool[this._legs.Length];
                this._standStartAnkle = new Vector2[this._legs.Length];
                this._standTargetAnkle = new Vector2[this._legs.Length];
            }

            HarleySettings s = this.settings;
            for (int i = 0; i < this._legs.Length; i++)
            {
                Limb leg = this._legs[i];
                this._hipLocal[i] = this._pelvis.InverseTransformPoint(leg.Segments[0].TransformPoint(leg.AnchorLocal[0]));
                leg.Fold = new HarleyLegFold(leg.BoneLength, leg.RestJointTurnDegrees, leg.TotalLength, s.legFoldKneeBias, s.legMaxJointTurn);
                leg.Foot = leg.End ? new HarleyFootPose(leg.End, leg.Segments[SegmentCount - 1], this._joints, this.IsPoseDriven) : null;
            }

            this._shoulderLocal = new Vector2[this._arms.Length];
            this._armTarget = new Vector2[this._arms.Length];
            this._armBend = new float[this._arms.Length];
            for (int i = 0; i < this._arms.Length; i++)
            {
                Limb arm = this._arms[i];
                if (arm != null) this._shoulderLocal[i] = this._chest.InverseTransformPoint(arm.Segments[0].TransformPoint(arm.AnchorLocal[0]));
            }

            this.MarkPosedBones();
            this._groundOffset = this.MeasureSoleOffset();
            return true;
        }

        private bool Reflect(float facing)
        {
            this._facingSign = facing;
            this.RestoreRestPose();
            if (!this.BuildRig())
            {
                this._isPlaced = false;
                return false;
            }

            float x = this.transform.position.x;
            MirrorPointsAcross(this._footPosition, x);
            MirrorPointsAcross(this._stepFrom, x);
            MirrorPointsAcross(this._stepTo, x);
            this.ResetArms();
            this._travelSign = facing;
            this._travelFactor = Mathf.Abs(this._travelFactor) * facing;
            this.ComputeProbe();
            return true;
        }

        private static void MirrorPointsAcross(Vector2[] points, float axisX)
        {
            for (int i = 0; i < points.Length; i++)
            {
                points[i].x = (2f * axisX) - points[i].x;
            }
        }

        private void PlantFeet(float facing)
        {
            for (int i = 0; i < this._legs.Length; i++)
            {
                Vector2 hip = this._pelvis.TransformPoint(this._hipLocal[i]);
                this._footPosition[i] = new Vector2(hip.x + (((i == 0) ? -PlantedFootSpread : PlantedFootSpread) * this.settings.stepLength * this.Scale * facing), this._floorY);
                this._isSwinging[i] = false;
            }
        }

        private void ResetArms()
        {
            for (int i = 0; i < this._arms.Length; i++)
            {
                this._armTarget[i] = (Vector2)this._chest.TransformPoint(this._shoulderLocal[i]) + (Vector2.down * this.settings.armHangDrop * this.Scale);
                this._armBend[i] = 0f;
            }
        }

        private float MeasureSoleOffset()
        {
            float sum = 0f;
            int count = 0;
            foreach (Limb leg in this._legs)
            {
                if (!leg.End || !HarleyRigMath.TryFindLowestColliderPointY(leg.End, out float lowest)) continue;
                sum += leg.End.TransformPoint(leg.EndAnchorLocal).y - lowest;
                count++;
            }
            return (count > 0) ? sum / count : 0f;
        }

        private void MarkPosedBones()
        {
            Array.Clear(this._isPosedBone, 0, this._isPosedBone.Length);
            foreach (Limb leg in this._legs)
            {
                this.SetLimbPosed(leg, true);
            }
            foreach (Limb arm in this._arms)
            {
                this.SetLimbPosed(arm, true);
            }
            this._pelvisInHead = this._headBone.InverseTransformPoint(this._pelvis.position);
            this._isPosedBone[this._headIndex] = true;
            this._isPosedBone[this._neckIndex] = true;
            this._isPosedBone[this._chestIndex] = true;
            this._isPosedBone[this._middleIndex] = true;
        }

        private bool TryResolveTorsoIndices()
        {
            if (!this._headBone || !this._neckBone || !this._chest || !this._middleBone) return false;
            this._headIndex = Array.IndexOf(this._bones, this._headBone);
            this._neckIndex = Array.IndexOf(this._bones, this._neckBone);
            this._chestIndex = Array.IndexOf(this._bones, this._chest);
            this._middleIndex = Array.IndexOf(this._bones, this._middleBone);
            return (this._headIndex >= 0) && (this._neckIndex >= 0) && (this._chestIndex >= 0) && (this._middleIndex >= 0);
        }

        private bool IsTorsoHierarchyExpected()
        {
            return (this._carriers.Length == 1) && (this._carriers[0] == this._headBone) && (this._neckBone.parent == this._headBone)
                && (this._middleBone.parent == this._chest) && this._pelvis.IsChildOf(this._headBone);
        }

        private void SetLimbPosed(Limb limb, bool isPosed)
        {
            if (limb == null) return;
            foreach (Transform segment in limb.Segments)
            {
                this.SetBonePosed(segment, isPosed);
            }
            this.SetBonePosed(limb.End, isPosed);
        }

        private void SetBonePosed(Transform bone, bool isPosed)
        {
            if (!bone) return;
            int index = Array.IndexOf(this._bones, bone);
            if (index >= 0) this._isPosedBone[index] = isPosed;
        }

        private Limb BuildLimb(string prefix, string endName)
        {
            Transform a = HarleyRigMath.FindBone(this.transform, prefix + "_1");
            if (!a || !this.IsOnRig(a)) return null;
            Transform b = HarleyRigMath.FindBone(a, prefix + "_2");
            Transform c = b ? HarleyRigMath.FindBone(b, prefix + "_3") : null;
            if (!b || !c) return null;

            Transform end = HarleyRigMath.FindBone(c, endName);
            Limb limb = new Limb()
            {
                Segments = new[] { a, b, c },
                End = end,
                AnchorLocal = new Vector2[SegmentCount],
                AngleOffset = new float[SegmentCount],
                BoneLength = new float[SegmentCount],
                RestRelative = new Vector2[SegmentCount + 1],
                Points = new Vector3[SegmentCount + 1],
                RestJointTurnDegrees = new float[SegmentCount - 1],
            };
            Vector2[] points = new Vector2[SegmentCount + 1];
            for (int i = 0; i < SegmentCount; i++)
            {
                limb.AnchorLocal[i] = HarleyRigMath.JointAnchor(limb.Segments[i]);
                points[i] = limb.Segments[i].TransformPoint(limb.AnchorLocal[i]);
            }
            limb.EndAnchorLocal = end ? HarleyRigMath.JointAnchor(end) : Vector2.zero;
            points[SegmentCount] = end ? (Vector2)end.TransformPoint(limb.EndAnchorLocal) : (Vector2)c.TransformPoint(-limb.AnchorLocal[SegmentCount - 1]);

            float[] angles = new float[SegmentCount];
            for (int i = 0; i < SegmentCount; i++)
            {
                Vector2 delta = points[i + 1] - points[i];
                limb.BoneLength[i] = Mathf.Max(0.0001f, delta.magnitude);
                limb.TotalLength += limb.BoneLength[i];
                angles[i] = Mathf.Atan2(delta.y, delta.x) * Mathf.Rad2Deg;
                limb.AngleOffset[i] = limb.Segments[i].eulerAngles.z - angles[i];
            }
            for (int i = 0; i < SegmentCount - 1; i++)
            {
                limb.RestJointTurnDegrees[i] = Mathf.DeltaAngle(angles[i], angles[i + 1]);
            }
            for (int i = 0; i <= SegmentCount; i++)
            {
                limb.RestRelative[i] = points[i] - points[0];
            }
            if (end) limb.EndAngleOffset = end.eulerAngles.z - angles[SegmentCount - 1];
            return limb;
        }

        private bool IsOnRig(Transform bone)
        {
            int index = Array.IndexOf(this._bones, bone);
            return (index >= 0) && this._isRigBone[index];
        }

        private static Limb[] Filter(params Limb[] limbs)
        {
            List<Limb> result = new List<Limb>(limbs.Length);
            foreach (Limb limb in limbs)
            {
                if (limb != null) result.Add(limb);
            }
            return result.ToArray();
        }

        // ---- Ground ------------------------------------------------------------------------------------------------

        private Vector2 ProbeCenter() => this.transform.position + this.transform.TransformVector(this._probeOffsetLocal);

        // The trunk's sprites' bounds: the box swept ahead for an obstacle.
        private void ComputeProbe()
        {
            Bounds bounds = default(Bounds);
            bool has = false;
            AddRendererBounds(this._headBone, ref bounds, ref has);
            AddRendererBounds(this._neckBone, ref bounds, ref has);
            AddRendererBounds(this._chest, ref bounds, ref has);
            AddRendererBounds(this._middleBone, ref bounds, ref has);
            AddRendererBounds(this._pelvis, ref bounds, ref has);
            if (!has) return;

            this._probeOffsetLocal = this.transform.InverseTransformVector(new Vector3(bounds.center.x - this.transform.position.x, bounds.center.y - this.transform.position.y, 0f));
            this._probeSize = new Vector2(Mathf.Max(MinProbeSize, bounds.size.x), Mathf.Max(MinProbeSize, bounds.size.y));
        }

        private static void AddRendererBounds(Transform bone, ref Bounds bounds, ref bool has)
        {
            if (!bone || !bone.TryGetComponent(out SpriteRenderer renderer) || !renderer.sprite) return;
            if (has) bounds.Encapsulate(renderer.bounds);
            else
            {
                bounds = renderer.bounds;
                has = true;
            }
        }

        /// <summary>
        /// Whether the trunk's box, swept ahead, meets an obstacle. A box that starts inside a collider meets it at
        /// distance 0 whichever way it is swept, so such a hit blocks only when the collider lies ahead of the box's
        /// centre: a robot turned away from the wall it walked into walks off it again.
        /// </summary>
        private bool IsBlockedAhead(float direction)
        {
            int filter = this.groundMask;
            Vector2 centre = this.ProbeCenter();
            int count = Physics2D.BoxCastNonAlloc(centre, this._probeSize * BlockedProbeShare, 0f, Vector2.right * direction, s_boxHits, this.settings.obstacleLookAhead * this.Scale, filter);
            for (int i = 0; i < count; i++)
            {
                RaycastHit2D hit = s_boxHits[i];
                if (hit.distance > 0f) return true;
                if (((MonsterGeometry.ClosestPoint(hit.collider, centre).x - centre.x) * direction) > 0f) return true;
            }
            return false;
        }

        private static readonly RaycastHit2D[] s_boxHits = new RaycastHit2D[4];

        private bool TryFindGroundTarget(out float target)
        {
            float up = this.settings.maxStepUp * this.Scale;
            Vector2 from = new Vector2(this.ProbeCenter().x, this._floorY + up);
            bool isFound = CatnapProbe.Cast(from, Vector2.down, up + (this.settings.groundProbeDistance * this.Scale), this.groundMask, out RaycastHit2D hit);
            target = isFound ? hit.point.y + this._groundOffset : 0f;
            return isFound;
        }

        /// <summary>The ground under the trunk: follows a small step up or down, stops at a high edge (the pelvis
        /// still has ground under it), and false when the ground dropped away (the robot falls).</summary>
        private bool GroundBelow()
        {
            this._isGroundStepBlocked = false;
            if (!this.TryFindGroundTarget(out float target)) return false;

            float up = this.settings.maxStepUp * this.Scale;
            float down = this.settings.groundStick * this.Scale;
            if (target > this._floorY + up)
            {
                // A high edge ahead is an obstacle, not a loss of support, while the pelvis still has ground below.
                if (!CatnapProbe.Cast(this._pelvis.position, Vector2.down, this.settings.groundProbeDistance * this.Scale, this.groundMask, out RaycastHit2D support)) return false;
                target = support.point.y + this._groundOffset;
                if ((target > this._floorY + up) || (target < this._floorY - down)) return false;
                this._isGroundStepBlocked = true;
            }
            if (target < this._floorY - down) return false;

            float shift = target - this._floorY;
            if (Mathf.Abs(shift) > 0.0001f)
            {
                this._floorY = target;
                this.transform.position += Vector3.up * shift;
            }
            return true;
        }

        // ---- Drag (the reference's drag follow) ------------------------------------------------------------------

        /// <summary>
        /// The pull of the drag on the rig, pointer minus where it holds: on an arm the grabbed point itself (the arm
        /// reaches after the pointer), elsewhere the grab point fixed in the root's frame, so the walk's own sway does
        /// not read as a pull. False when no drag holds a part of the rig.
        /// </summary>
        private bool TryGetDragPull(out Vector2 pull)
        {
            this.TrackDrag();
            if (this._drag == null)
            {
                pull = Vector2.zero;
                return false;
            }

            Transform grabbed = this._drag.Target.transform;
            Vector2 anchor = (this.FindArm(grabbed) != NoArm)
                ? (Vector2)grabbed.TransformPoint(this._drag.GrabPointLocal)
                : (Vector2)this.transform.TransformPoint(this._dragGrabPointInRoot);
            pull = this._drag.PointerPosition - anchor;
            return true;
        }

        // Keeps the drag being answered current: lets go of one that ended or whose part left the rig, and takes the
        // first live drag on a rig part. A linear scan of the live drags: one per finger on the screen.
        private void TrackDrag()
        {
            if ((this._drag != null) && (!this._drag.Alive || !this.IsBodyOnRig(this._drag.Target))) this.LetGoOfDrag();
            if (this._drag != null) return;

            IReadOnlyList<DragHandle> live = DragHandle.Live;
            for (int i = 0; i < live.Count; i++)
            {
                DragHandle drag = live[i];
                if (!drag.Alive || !this.IsBodyOnRig(drag.Target)) continue;

                this._drag = drag;
                this._dragGrabPointInRoot = this.transform.InverseTransformPoint(drag.Target.transform.TransformPoint(drag.GrabPointLocal));
                return;
            }
        }

        // Hands the grabbed part back to the drag's weld (the reference's dragJoint.enabled = true).
        private void LetGoOfDrag()
        {
            if ((this._drag != null) && this._drag.Alive && this._drag.Weld) this._drag.Weld.enabled = true;
            this._drag = null;
            this._heldArm = NoArm;
        }

        private bool IsPulledOffFeet(Vector2 pull)
        {
            float scale = this.Scale;
            return (pull.y > this.settings.dragLiftDistance * scale) || (Mathf.Abs(pull.x) > this.settings.dragBalanceDistance * scale);
        }

        // Steps after a horizontal pull past the dead zone, faster the further it pulls, up to a cap.
        private float FollowTravel(float pullX)
        {
            HarleySettings s = this.settings;
            float scale = this.Scale;
            float distance = Mathf.Abs(pullX) - (s.dragFollowDeadZone * scale);
            if (distance <= 0f) return 0f;
            return Mathf.Sign(pullX) * Mathf.Min(s.dragMaxFollowSpeedScale, (distance / scale) * s.dragFollowSpeedGain) * this.MotionScale;
        }

        private void SteerDraggedArm()
        {
            int arm = (this._drag != null) ? this.FindArm(this._drag.Target.transform) : NoArm;
            if (this._heldArm == arm) return;
            this._heldArm = arm;
            if (arm != NoArm) this._heldArmReachScale = this.MeasureReachScale(arm);
        }

        private int FindArm(Transform bone)
        {
            for (int i = 0; i < this._arms.Length; i++)
            {
                if ((this._arms[i] != null) && bone.IsChildOf(this._arms[i].Segments[0])) return i;
            }
            return NoArm;
        }

        // How far out the hand sits compared with the grab point, so the held arm keeps that reach toward the pointer.
        private float MeasureReachScale(int arm)
        {
            Limb limb = this._arms[arm];
            Vector2 shoulder = this._chest.TransformPoint(this._shoulderLocal[arm]);
            Vector2 anchor = this._drag.Target.transform.TransformPoint(this._drag.GrabPointLocal);
            float distance = Vector2.Distance(shoulder, anchor);
            if (distance <= MinArmChord * this.Scale) return 1f;
            return Vector2.Distance(shoulder, limb.End.TransformPoint(limb.EndAnchorLocal)) / distance;
        }

        // ---- Ragdoll and getting up --------------------------------------------------------------------------------

        private void DropToRagdoll()
        {
            if (this._mode == Mode.Ragdoll) return;
            this.LetGoOfDrag();
            this.ClearPoseDrivenMomentum();
            this._travelFactor = 0f;
            this._gaitFactor = 0f;
            this._postureWeight = 0f;
            this._isDescending = false;
            this._downSeconds = 0f;
            this._mode = Mode.Ragdoll;
            this._joints.Refresh(this.IsBonePosedCheck);
            // Dynamic again before anything sets a knockback on a part (OnHardHit sets it right after this).
            this.SyncPoseBodyTypes();
        }

        private bool CanStandNow()
        {
            if (!this._pelvis || !this._pelvisBody || !this.IsBodyOnRig(this._pelvisBody)) return false;

            HarleySettings s = this.settings;
            if (this._pelvisBody.linearVelocity.magnitude > s.settleSpeed * this.Scale) return false;
            if (Mathf.Abs(this._pelvisBody.angularVelocity) > s.settleAngularSpeed) return false;
            bool isTooLong = this._downSeconds >= s.getUpAnywaySeconds;
            if (!isTooLong && (Mathf.Abs(Mathf.DeltaAngle(this.UprightAngle(), this._standUprightAngle)) > s.uprightTolerance)) return false;
            if (!CatnapProbe.Cast(this._pelvis.position, Vector2.down, s.groundProbeDistance * this.Scale, this.groundMask, out RaycastHit2D hit)) return false;
            return (this._pelvis.position.y - hit.point.y) <= this._standPelvisHeight + (s.standBand * this.Scale);
        }

        private float UprightAngle()
        {
            Vector3 direction = this._headBone ? this._headBone.position - this._pelvis.position : this._pelvis.up;
            return Mathf.Atan2(direction.y, direction.x) * Mathf.Rad2Deg;
        }

        /// <summary>The reference's StandUpAsync, stepped: remember the lying pose, place the standing pose over the
        /// pelvis's ground, then blend bone by bone (positions linearly, world angles the short way round) over
        /// <see cref="HarleySettings.standUpDuration"/>.</summary>
        private void BeginStandUp()
        {
            this._isDescending = false;
            this._mode = Mode.Standing;
            this.CaptureRigPose(this._standStartPositions, this._standStartRotations);
            this.CaptureRigWorldAngles(this._standStartAngles);
            this._standStartRoot = this.transform.position;
            this.CaptureAnkles(this._standStartAnkle);
            if (!this.PlaceForStandUp())
            {
                this._mode = Mode.Walking;
                this.DropToRagdoll();
                return;
            }

            this.CaptureRigPose(this._standTargetPositions, this._standTargetRotations);
            this.CaptureRigWorldAngles(this._standTargetAngles);
            this.CaptureAnkles(this._standTargetAnkle);
            this._standTargetRoot = this.transform.position;
            this.ApplyRigPose(this._standStartPositions, this._standStartRotations);
            this.transform.position = this._standStartRoot;
            this._standProgress = 0f;
            this._joints.Refresh(this.IsBonePosedCheck);
        }

        private void AdvanceStandUp(float dt)
        {
            this._standProgress += dt / Mathf.Max(0.01f, this.settings.standUpDuration);
            float blend = HarleyRigMath.SmoothStep01(Mathf.Clamp01(this._standProgress));
            this.transform.position = Vector3.Lerp(this._standStartRoot, this._standTargetRoot, blend);
            for (int i = 0; i < this._bones.Length; i++)
            {
                if (!this._isRigBone[i] || !this._bones[i]) continue;
                this._bones[i].localPosition = Vector3.Lerp(this._standStartPositions[i], this._standTargetPositions[i], blend);
                float angle = this._standStartAngles[i] + (Mathf.DeltaAngle(this._standStartAngles[i], this._standTargetAngles[i]) * blend);
                this._bones[i].rotation = Quaternion.Euler(0f, 0f, angle);
            }
            this.FoldLegsOntoStandLine(blend);
            if (this._standProgress < 1f) return;

            // The gait state (floor, footprints) is still the one PlaceForStandUp measured for this pose.
            this.ApplyRigPose(this._standTargetPositions, this._standTargetRotations);
            this.transform.position = this._standTargetRoot;
            this._mode = Mode.Walking;
        }

        /// <summary>
        /// Keeps the feet out of the floor while standing up. The blend above turns every bone to its own world angle
        /// down a chain rooted at the head, so the legs straightened faster than the pelvis rose and the feet swung up
        /// to 0.53 u through the floor halfway (the posed bodies are Kinematic: nothing stops them). Here each leg is
        /// folded (<see cref="HarleyLegFold"/>, as in the walk) onto an ankle point moving straight from where it lay
        /// to where it stands, which stays above the lower of the two. The rig first rises by what the hips lack for the
        /// legs to fold that short (<see cref="HarleyLegFold.MinChord"/>), and an ankle still too near slides sideways
        /// (<see cref="OutsideFold"/>). Over the first <see cref="StandFootEaseIn"/> of the blend the joints pass from the
        /// blended pose to the folded one, so the lying leg does not snap; at the end the fold reaches the standing pose
        /// itself, which was solved the same way. The foot turns from its blended angle to the walk's planted one.
        /// O(legs × fold solve).
        /// </summary>
        private void FoldLegsOntoStandLine(float blend)
        {
            float weight = HarleyRigMath.SmoothStep01(Mathf.Clamp01(blend / StandFootEaseIn));
            // The hips must stand high enough over the ankles for the legs to fold onto them at all (the walk's crouch
            // rule, CrouchShortfall): the rig rises by what is missing.
            float shortfall = 0f;
            for (int i = 0; i < this._legs.Length; i++)
            {
                Limb leg = this._legs[i];
                if ((leg == null) || !leg.End) continue;

                Vector2 hip = this._pelvis.TransformPoint(this._hipLocal[i]);
                Vector2 ankle = Vector2.Lerp(this._standStartAnkle[i], this._standTargetAnkle[i], blend);
                float chord = leg.Fold.MinChord;
                float side = ankle.x - hip.x;
                float needed = (chord > Mathf.Abs(side)) ? Mathf.Sqrt((chord * chord) - (side * side)) : 0f;
                shortfall = Mathf.Max(shortfall, needed - (hip.y - ankle.y));
            }
            if (shortfall > 0f) this.transform.position += Vector3.up * (shortfall * weight);

            for (int i = 0; i < this._legs.Length; i++)
            {
                Limb leg = this._legs[i];
                if ((leg == null) || !leg.End) continue;

                int n = leg.Segments.Length;
                for (int p = 0; p < n; p++)
                {
                    this._standLegPoints[p] = leg.Segments[p].TransformPoint(leg.AnchorLocal[p]);
                }
                this._standLegPoints[n] = leg.End.TransformPoint(leg.EndAnchorLocal);
                float footAngle = leg.End.eulerAngles.z;

                Vector2 hip = this._standLegPoints[0];
                Vector2 ankle = OutsideFold(leg, hip, Vector2.Lerp(this._standStartAnkle[i], this._standTargetAnkle[i], blend));
                leg.Fold.Solve(leg.Points, hip, ankle, this.LegReach(leg, hip.y - this._floorY));
                for (int p = 0; p <= n; p++)
                {
                    leg.Points[p] = Vector3.Lerp(this._standLegPoints[p], leg.Points[p], weight);
                }

                for (int p = 0; p < n; p++)
                {
                    Vector2 delta = leg.Points[p + 1] - leg.Points[p];
                    if (delta.sqrMagnitude < 1e-9f) continue;
                    PlaceBone(leg.Segments[p], (Mathf.Atan2(delta.y, delta.x) * Mathf.Rad2Deg) + leg.AngleOffset[p], leg.AnchorLocal[p], leg.Points[p]);
                }
                // The foot turns from its blended angle to the walk's planted one (level on the floor).
                float planted = (leg.Foot != null) ? leg.Foot.AnkleRotation(EndSegmentRotation(leg), 1f, 0f, this._facingSign) : footAngle;
                PlaceBone(leg.End, Mathf.LerpAngle(footAngle, planted, weight), leg.EndAnchorLocal, leg.Points[n]);
            }
        }

        // A leg folds no shorter than its MinChord, so an ankle nearer the hip would be pushed out along the line from
        // the hip, below the floor while the hip is still low. It slides sideways along its own height instead, out on
        // the side it already lies.
        private static Vector2 OutsideFold(Limb leg, Vector2 hip, Vector2 ankle)
        {
            float chord = leg.Fold.MinChord;
            Vector2 delta = ankle - hip;
            float drop = Mathf.Abs(delta.y);
            if ((delta.sqrMagnitude >= chord * chord) || (drop >= chord)) return ankle;

            float side = (delta.x >= 0f) ? 1f : -1f;
            return new Vector2(hip.x + (side * Mathf.Sqrt((chord * chord) - (drop * drop))), ankle.y);
        }

        // Each leg's ankle: where its foot bone hangs on the last segment.
        private void CaptureAnkles(Vector2[] ankles)
        {
            for (int i = 0; i < this._legs.Length; i++)
            {
                Limb leg = this._legs[i];
                if ((leg != null) && leg.End) ankles[i] = leg.End.TransformPoint(leg.EndAnchorLocal);
            }
        }

        private bool PlaceForStandUp()
        {
            Vector3 position = this._pelvis.position;
            if (CatnapProbe.Cast(position, Vector2.down, this.settings.groundProbeDistance * this.Scale, this.groundMask, out RaycastHit2D hit))
            {
                position.y = hit.point.y + this._standPelvisHeight;
            }
            Vector3 offset = this.transform.TransformVector(this._pelvisRestOffsetLocal);
            this.transform.position = new Vector3(position.x - offset.x, position.y - offset.y, this.transform.position.z);
            this._isPlaced = false;
            this.PlaceRig();
            if (this._isPlaced) this.ApplyPose(0f, false, this._facingSign);
            return this._isPlaced;
        }

        private void CaptureRigPose(Vector3[] localPositions, Quaternion[] localRotations)
        {
            for (int i = 0; i < this._bones.Length; i++)
            {
                if (!this._isRigBone[i] || !this._bones[i]) continue;
                localPositions[i] = this._bones[i].localPosition;
                localRotations[i] = this._bones[i].localRotation;
            }
        }

        private void CaptureRigWorldAngles(float[] worldAngles)
        {
            for (int i = 0; i < this._bones.Length; i++)
            {
                if (this._isRigBone[i] && this._bones[i]) worldAngles[i] = this._bones[i].eulerAngles.z;
            }
        }

        private void ApplyRigPose(Vector3[] localPositions, Quaternion[] localRotations)
        {
            for (int i = 0; i < this._bones.Length; i++)
            {
                if (this._isRigBone[i] && this._bones[i]) HarleyRigMath.SetLocalPose(this._bones[i], localPositions[i], localRotations[i]);
            }
        }

        // ---- Arms --------------------------------------------------------------------------------------------------

        private static void SolveArmArc(Limb limb, Vector2 root, Vector2 target, float curvature)
        {
            float distance = 0f;
            int n = limb.Segments.Length;
            for (int i = 0; i <= n; i++)
            {
                limb.Points[i] = ArcPoint(curvature, distance);
                if (i < n) distance += limb.BoneLength[i];
            }

            Vector2 delta = target - root;
            float angle = Mathf.Atan2(delta.y, delta.x) - Mathf.Atan2(limb.Points[n].y, limb.Points[n].x);
            float c = Mathf.Cos(angle);
            float s = Mathf.Sin(angle);
            for (int i = 0; i <= n; i++)
            {
                Vector3 p = limb.Points[i];
                limb.Points[i] = new Vector3(root.x + (c * p.x) - (s * p.y), root.y + (s * p.x) + (c * p.y), 0f);
            }
        }

        private static Vector2 ArcPoint(float curvature, float length)
        {
            if (Mathf.Abs(curvature) < StraightArcCurvature) return new Vector2(length, 0f);
            return new Vector2(Mathf.Sin(curvature * length) / curvature, (1f - Mathf.Cos(curvature * length)) / curvature);
        }

        private static float ArcChordLength(float curvature, float length)
        {
            if (Mathf.Abs(curvature) < StraightArcCurvature) return length;
            return Mathf.Abs((2f / curvature) * Mathf.Sin(curvature * length * 0.5f));
        }

        // The curvature at which an arc of the arm's length spans the chord. Bisection, O(24).
        private static float CurvatureForChord(float length, float chord)
        {
            float lo = 0f;
            float hi = ((2f * Mathf.PI) / length) * ArcCurvatureLimitShare;
            for (int i = 0; i < ArcBisectionSteps; i++)
            {
                float mid = (lo + hi) * 0.5f;
                if (ArcChordLength(mid, length) > chord) lo = mid;
                else hi = mid;
            }
            return (lo + hi) * 0.5f;
        }

        /// <summary>Turns and places each segment along the solved points, then the end bone: a foot by its ankle
        /// rule, a hand along its last segment.</summary>
        private void ApplyForwardKinematics(Limb limb, bool isEndAlongSegment, float endContactWeight, float endSwingDeviation)
        {
            int n = limb.Segments.Length;
            for (int i = 0; i < n; i++)
            {
                Vector2 delta = limb.Points[i + 1] - limb.Points[i];
                if (delta.sqrMagnitude < 1e-9f) continue;
                float segmentAngle = (Mathf.Atan2(delta.y, delta.x) * Mathf.Rad2Deg) + limb.AngleOffset[i];
                PlaceBone(limb.Segments[i], segmentAngle, limb.AnchorLocal[i], limb.Points[i]);
            }
            if (!limb.End) return;

            Vector2 last = limb.Points[n] - limb.Points[n - 1];
            float angle = (!isEndAlongSegment && (limb.Foot != null))
                ? limb.Foot.AnkleRotation(EndSegmentRotation(limb), endContactWeight, endSwingDeviation, this._facingSign)
                : (Mathf.Atan2(last.y, last.x) * Mathf.Rad2Deg) + limb.EndAngleOffset;
            PlaceBone(limb.End, angle, limb.EndAnchorLocal, limb.Points[n]);
        }

        /// <summary>
        /// Turns <paramref name="bone"/> to <paramref name="worldAngle"/> and moves it so its own point
        /// <paramref name="anchorLocal"/> sits on <paramref name="target"/> in x and y, unless it already does to within
        /// float noise. The world setters round-trip through the parent and never give back the same values, so every
        /// step dirtied every limb transform (and Physics2D re-synced its body) even when the pose stood still.
        /// </summary>
        private static void PlaceBone(Transform bone, float worldAngle, Vector2 anchorLocal, Vector2 target)
        {
            Quaternion rotation = Quaternion.Euler(0f, 0f, worldAngle);
            if (HarleyRigMath.IsSameTurn(bone.rotation, rotation) && HarleyRigMath.IsSamePoint((Vector2)bone.TransformPoint(anchorLocal), target)) return;

            bone.rotation = rotation;
            Vector2 shift = target - (Vector2)bone.TransformPoint(anchorLocal);
            bone.position += (Vector3)shift;
        }

        private static float EndSegmentRotation(Limb limb)
        {
            int n = limb.Segments.Length;
            Vector3 delta = limb.Points[n] - limb.Points[n - 1];
            return (Mathf.Atan2(delta.y, delta.x) * Mathf.Rad2Deg) + limb.AngleOffset[n - 1];
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(LayerMask ground)
        {
            this.groundMask = ground;
        }
#endif
    }
}
