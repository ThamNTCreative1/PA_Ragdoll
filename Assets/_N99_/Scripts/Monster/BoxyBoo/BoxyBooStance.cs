using System.Collections.Generic;
using Sandbox.Character;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Boxy Boo's body controller on its root: <see cref="IMonsterBody"/>, <see cref="IMonsterLocomotion"/> and
    /// <see cref="ICharacterSpawnReset"/>. A port of the reference's BoxyBooCharacter and its assembler
    /// (Melon_Sandbox_Reconstructed, <c>Game/Prototypes/BoxyBoo/</c>) onto this project's monster seams.
    /// <para>
    /// Nothing is posed: every piece is a free body moved by forces. The box stands on its two spring legs
    /// (<see cref="BoxyBooBodySupport"/>), kept upright and leaning with its speed (<see cref="BoxyBooUprightStabilizer"/>),
    /// and is pushed along by <see cref="BoxyBooBodyMover"/> while <see cref="BoxyBooGait"/> steps the legs. Each limb
    /// (<see cref="BoxyBooLimb"/>) holds its rest pose on its own muscles and tears off when stretched too far. The
    /// brain's attack is the punch (<see cref="BoxyBooPunch"/>). Every physics step runs, order: lost parts, the lid,
    /// the support, the mode (and the gait while grounded), the upright hold, the mover, the limbs.
    /// </para>
    /// <para>
    /// Modes, as the reference's character states: <b>Grounded</b> walks; <b>Airborne</b> keeps the airborne share of
    /// the standing forces; <b>Held</b> (a drag on the box) lets go of the upright hold and the mover and puts every
    /// free limb back to rest; <b>Dead</b> drops every force and lets the limbs hang. This project adds three ways to
    /// lose the standing forces for a while: a knock-down (<see cref="Knockdown"/>, it rights itself after), a float
    /// (the Ballooning Staff) and a freeze, which is the reference's own limb freeze at full strength
    /// (<see cref="SetRigid"/>; the Ice Gun's chill freezes the limbs part way, <see cref="SetPace"/>).
    /// </para>
    /// <para>
    /// A cut piece (<see cref="MonsterHealth"/>) tears its limb off; a limb torn by stretching is handed to
    /// <see cref="MonsterHealth.Tear"/>, which kills for the head. Fewer than two legs leave it unable to walk
    /// (<see cref="IsActionLost"/>). A turn flips the root about the box, mirroring every body's motion and re-seating
    /// the jaw's limits, the fingers' holds and the lid's hold around their new pose.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class BoxyBooStance : MonoBehaviour, IMonsterBody, IMonsterLocomotion, ICharacterSpawnReset
    {
        private enum Mode
        {
            Grounded = 0,
            Airborne = 1,
            Held = 2,
            Dead = 3,
        }

        // Tilt of the box past which the brain treats it as fallen, degrees.
        private const float FallenTilt = 50f;
        private const float MoveDeadZone = 0.1f;
        private const int MinWalkingLegs = 2;

        [SerializeField] private BoxyBooSettings settings = new BoxyBooSettings();
        [SerializeField] private BoxyBooPunchSettings punch = new BoxyBooPunchSettings();

        [Tooltip("Seconds a knock-down leaves the box without its standing forces.")]
        [Min(0f)] [SerializeField] private float knockdownSeconds = 1.5f;

        [Tooltip("Ground and obstacles: everything but characters, monsters and debris.")]
        [SerializeField] private LayerMask groundMask = ~0;

        [SerializeField] private Rigidbody2D box;

        [Tooltip("The head limb first is not required; the head is found by type.")]
        [SerializeField] private BoxyBooLimb[] limbs = new BoxyBooLimb[0];

        [SerializeField] private BoxyBooLid lid;

        private readonly List<Collider2D> _colliderScratch = new List<Collider2D>();
        private readonly HashSet<Collider2D> _ownColliders = new HashSet<Collider2D>();
        private readonly List<Rigidbody2D> _scratchBodies = new List<Rigidbody2D>();

        private MonsterHealth _health;
        private MonsterPart[] _parts;
        private MonsterPart _boxPart;
        private BoxyBooLimb _headLimb;
        private BoxyBooLimb[] _legs;
        private BoxyBooLimb[] _arms;
        private MonsterPartHealth[] _limbPieces;
        private HingeJoint2D[] _limitedHinges;
        private float[] _anglesBeforeMirror;
        private RelativeJoint2D[] _holds;
        private BoxyBooBodySupport _support;
        private BoxyBooUprightStabilizer _upright;
        private BoxyBooBodyMover _mover;
        private BoxyBooGait _gait;
        private BoxyBooPunch _punch;
        private Mode _mode;
        private float _moveInput;
        private float _knockdownLeft;
        private float _pace = 1f;
        private bool _isRigid;
        private bool _isFloating;
        private bool _isCollapsed;
        private bool _isCaptured;

        // ---- IMonsterBody / IMonsterLocomotion -------------------------------------------------------------------

        public Rigidbody2D Core => this.box;

        public Rigidbody2D Torso => this.box;

        public Rigidbody2D Head => (this._headLimb && !this._headLimb.IsTorn) ? this._headLimb.Tip : null;

        public float FacingSign => (this.transform.lossyScale.x < 0f) ? -1f : 1f;

        public bool IsCollapsed => this._isCollapsed;

        // The reference's lethal blow tears every limb off.
        public bool KeepsLimbsOnDeath => false;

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

        public bool IsFallen => (this._mode != Mode.Grounded) || !this.IsStabilizing || (Mathf.Abs(Mathf.DeltaAngle(0f, this.box.rotation)) > FallenTilt);

        public bool IsWalking => !this.IsFallen && this.CanWalk && (Mathf.Abs(this._moveInput) > MoveDeadZone);

        public bool IsAttacking => (this._punch != null) && this._punch.IsAttacking;

        public bool IsStriking => (this._punch != null) && this._punch.IsStriking;

        public bool CanTurn => !this.IsFallen && !this.IsAttacking;

        public bool IsActionLost => !this.CanWalk;

        public float AttackRange => this.punch.attackRange;

        /// <summary>Characters struck by its punches since the last spawn. Diagnostics and tests.</summary>
        public int HitCount => (this._punch != null) ? this._punch.HitCount : 0;

        public BoxyBooSettings Settings => this.settings;

        public IReadOnlyList<BoxyBooLimb> Limbs => this.limbs;

        /// <summary>At least two legs still on: it can walk.</summary>
        public bool CanWalk
        {
            get
            {
                int count = 0;
                foreach (BoxyBooLimb leg in this._legs)
                {
                    if (leg && !leg.IsTorn) count++;
                }
                return count >= MinWalkingLegs;
            }
        }

        /// <summary>The standing forces are on: alive, not knocked down, floating nor frozen solid.</summary>
        public bool IsStabilizing => (this._mode != Mode.Dead) && (this._knockdownLeft <= 0f) && !this._isFloating && !this._isRigid;

        private bool IsBodyHeld => this._boxPart && (this._boxPart.GrabCount > 0);

        private bool IsAnyLimbHeld
        {
            get
            {
                foreach (BoxyBooLimb limb in this.limbs)
                {
                    if (limb && !limb.IsTorn && limb.IsHeld) return true;
                }
                return false;
            }
        }

        // 1 with warm legs, 0 with frozen ones.
        private float FreezeMobility
        {
            get
            {
                float sum = 0f;
                int count = 0;
                foreach (BoxyBooLimb leg in this._legs)
                {
                    if (!leg || leg.IsTorn) continue;
                    sum += leg.Freeze01;
                    count++;
                }
                return (count > 0) ? 1f - (sum / count) : 1f;
            }
        }

        public bool IsStrikingWith(Rigidbody2D body) => (this._punch != null) && this._punch.IsStrikingWith(body);

        public void SetRigid(bool isRigid)
        {
            this._isRigid = isRigid;
            this.ApplyFreeze();
            if (isRigid) this._punch?.Cancel();
        }

        public void SetPace(float pace)
        {
            this._pace = Mathf.Clamp01(pace);
            this.ApplyFreeze();
        }

        public void SetFloating(bool isFloating)
        {
            this._isFloating = isFloating;
            if (isFloating) this._punch?.Cancel();
        }

        public void Collapse()
        {
            this._isCollapsed = true;
            this.SetMode(Mode.Dead);
        }

        public void Face(float sign)
        {
            if (Mathf.Approximately(sign, 0f) || (this._mode == Mode.Dead) || this.IsBodyHeld) return;
            if (Mathf.Approximately(Mathf.Sign(sign), this.FacingSign)) return;

            this.CaptureOnce();
            this.Mirror();
        }

        public void SetWalk(bool isControlled, float moveInput)
        {
            this._moveInput = (isControlled && !Mathf.Approximately(moveInput, 0f)) ? Mathf.Sign(moveInput) : 0f;
        }

        public bool Attack()
        {
            if (this.IsFallen || (this._punch == null)) return false;
            return this._punch.TryBegin(this.FacingSign);
        }

        public void CancelAttack()
        {
            this._punch?.Cancel();
        }

        public void AimAttack(Vector2 point)
        {
            this._punch?.Aim(point);
        }

        public void ClearAttackAim()
        {
            this._punch?.ClearAim();
        }

        public bool Knockdown()
        {
            if (this._mode == Mode.Dead) return false;

            this._knockdownLeft = this.knockdownSeconds;
            this._punch?.Cancel();
            return true;
        }

        // ---- Lifecycle --------------------------------------------------------------------------------------------

        /// <summary>A fresh spawn: facing right, standing, every limb at rest and warm. The pool puts the bodies back in
        /// their prefab pose before this runs (<see cref="CharacterHandle"/>).</summary>
        public void Initialize()
        {
            this.CaptureOnce();
            Vector3 scale = this.transform.localScale;
            scale.x = Mathf.Abs(scale.x);
            this.transform.localScale = scale;

            foreach (MonsterPart part in this._parts)
            {
                if (part) part.ClearGrabs();
            }
            this._support.ResetForSpawn();
            this._upright.ResetForSpawn();
            this._mover.ResetForSpawn();
            this._gait.ResetForSpawn();
            this._punch.Reset();
            this._mode = Mode.Grounded;
            this._moveInput = 0f;
            this._knockdownLeft = 0f;
            this._pace = 1f;
            this._isRigid = false;
            this._isFloating = false;
            this._isCollapsed = false;
            foreach (BoxyBooLimb limb in this.limbs)
            {
                if (limb && !limb.IsTorn) limb.ResetForSpawn();
            }
            if (this.lid) this.lid.HoldCurrentAngle();
        }

        private void Awake()
        {
            this.CaptureOnce();
        }

        private void OnDestroy()
        {
            this._punch?.Unbind();
        }

        private void FixedUpdate()
        {
            this.Step(Time.fixedDeltaTime);
        }

        /// <summary>One physics step of the controller. Public so the editor harness can run it outside play mode.</summary>
        public void Step(float dt)
        {
            this.CaptureOnce();
            this.CheckLostParts();
            this._knockdownLeft = Mathf.Max(0f, this._knockdownLeft - dt);
            this._punch.Tick(dt);
            if (this.lid) this.lid.Tick();

            bool isStabilizing = this.IsStabilizing;
            float factor = isStabilizing ? this.StabilizationFactor() : 0f;
            this._support.SetForceFactor(factor);
            this._upright.SetForceFactor(factor);
            this._mover.SetForceFactor(factor);
            this._support.Tick(isStabilizing);
            this.TickMode(dt);

            bool isHeld = this._mode == Mode.Held;
            this._upright.Tick(isStabilizing && !isHeld && this._support.IsGrounded);
            this._mover.Tick(dt, isStabilizing && !isHeld && this._support.IsGrounded && this._support.AnyFootGrounded);
            foreach (BoxyBooLimb limb in this.limbs)
            {
                if (limb) limb.Tick(dt);
            }
        }

        private float StabilizationFactor()
        {
            float factor = (this._mode == Mode.Airborne) ? this.settings.airborneStabilization : 1f;
            return factor * Mathf.Lerp(1f, this.FreezeMobility, this.settings.freezeStabilizationInfluence);
        }

        private void TickMode(float dt)
        {
            switch (this._mode)
            {
                case Mode.Grounded:
                    if (this.IsBodyHeld) this.SetMode(Mode.Held);
                    else if (!this._support.IsGrounded) this.SetMode(Mode.Airborne);
                    else this.Walk(dt);
                    break;
                case Mode.Airborne:
                    if (this.IsBodyHeld) this.SetMode(Mode.Held);
                    else if (this._support.IsGrounded) this.SetMode(Mode.Grounded);
                    break;
                case Mode.Held:
                    if (!this.IsBodyHeld)
                    {
                        this.SetMode(this._support.IsGrounded ? Mode.Grounded : Mode.Airborne);
                        break;
                    }
                    this.RestFreeLimbs();
                    break;
            }
        }

        private void Walk(float dt)
        {
            bool canWalk = this.CanWalk && this.IsStabilizing;
            this._mover.SetMoveInput(canWalk ? this._moveInput * this.FreezeMobility : 0f);
            if (this.IsStabilizing) this._gait.Tick(dt, this._moveInput, canWalk, this.IsAnyLimbHeld);
        }

        private void SetMode(Mode mode)
        {
            if (this._mode == mode) return;

            this._mode = mode;
            if ((mode == Mode.Held) || (mode == Mode.Dead)) this._punch?.Cancel();
            if (mode != Mode.Dead) return;

            foreach (BoxyBooLimb limb in this.limbs)
            {
                if (limb && !limb.IsTorn) limb.Machine.Set<BoxyBooLimbDisabledState>();
            }
        }

        // The reference's held state: every limb not held itself goes back to its rest pose.
        private void RestFreeLimbs()
        {
            foreach (BoxyBooLimb limb in this.limbs)
            {
                if (limb && !limb.IsTorn && !limb.IsHeld && !limb.Machine.IsIn<BoxyBooLimbRestState>()) limb.Machine.Set<BoxyBooLimbRestState>();
            }
        }

        private void ApplyFreeze()
        {
            float freeze = this._isRigid ? 1f : 1f - this._pace;
            foreach (BoxyBooLimb limb in this.limbs)
            {
                if (limb && !limb.IsTorn) limb.SetFreeze(freeze);
            }
        }

        // ---- Part loss --------------------------------------------------------------------------------------------

        // A cut piece tears its limb off; a limb torn by stretching takes its pieces off the health (the head's limb
        // through the head itself, which kills). O(limbs x segments).
        private void CheckLostParts()
        {
            for (int i = 0; i < this.limbs.Length; i++)
            {
                BoxyBooLimb limb = this.limbs[i];
                MonsterPartHealth piece = this._limbPieces[i];
                if (!limb || !piece) continue;

                bool isCut = limb.IsCut();
                if (isCut && !limb.IsTorn) limb.TearOff();
                else if (!isCut && limb.IsTorn && this._health) this._health.Tear(piece);
            }
        }

        // ---- Facing -----------------------------------------------------------------------------------------------

        // Flips the root's x scale about the box, as CatnapStance.Mirror does: the root moves under the box first, its
        // children shifted back, so the flip mirrors the rig in place. Every body's motion mirrors with it; the jaw's
        // limits and the fingers' holds are re-seated around the pose each reads after the flip.
        private void Mirror()
        {
            for (int i = 0; i < this._limitedHinges.Length; i++)
            {
                if (this._limitedHinges[i]) this._anglesBeforeMirror[i] = this._limitedHinges[i].jointAngle;
            }

            Transform root = this.transform;
            Vector3 pivot = new Vector3(this.box.position.x, root.position.y, root.position.z);
            Vector3 shift = pivot - root.position;
            root.position = pivot;
            for (int i = 0; i < root.childCount; i++)
            {
                root.GetChild(i).position -= shift;
            }
            Vector3 scale = root.localScale;
            scale.x = -scale.x;
            root.localScale = scale;

            root.GetComponentsInChildren(true, this._scratchBodies);
            foreach (Rigidbody2D body in this._scratchBodies)
            {
                Vector2 velocity = body.linearVelocity;
                velocity.x = -velocity.x;
                body.linearVelocity = velocity;
                body.angularVelocity = -body.angularVelocity;
            }
            for (int i = 0; i < this._limitedHinges.Length; i++)
            {
                HingeJoint2D hinge = this._limitedHinges[i];
                if (!hinge) continue;
                JointAngleLimits2D limits = hinge.limits;
                float before = this._anglesBeforeMirror[i];
                float after = hinge.jointAngle;
                hinge.limits = new JointAngleLimits2D { min = after - (limits.max - before), max = after + (before - limits.min) };
            }
            foreach (RelativeJoint2D hold in this._holds)
            {
                if (hold && hold.connectedBody) ReseatHold(hold);
            }
            if (this.lid) this.lid.HoldCurrentAngle();
        }

        // The hold's offsets are its body's pose in the connected body's frame: taken from where it is now.
        private static void ReseatHold(RelativeJoint2D hold)
        {
            Rigidbody2D connected = hold.connectedBody;
            Rigidbody2D body = hold.attachedRigidbody;
            Vector2 offset = (Vector2)(Quaternion.Inverse(Quaternion.Euler(0f, 0f, connected.rotation)) * (body.position - connected.position));
            hold.autoConfigureOffset = false;
            hold.linearOffset = offset;
            hold.angularOffset = Mathf.DeltaAngle(connected.rotation, body.rotation);
        }

        // ---- Capture ----------------------------------------------------------------------------------------------

        // Runs once per instance, from the prefab pose: Awake on a spawned one, the first Step or Initialize in the
        // editor harness (which instantiates without Awake).
        private void CaptureOnce()
        {
            if (this._isCaptured) return;
            this._isCaptured = true;

            this._health = this.GetComponent<MonsterHealth>();
            this._parts = this.GetComponentsInChildren<MonsterPart>(true);
            this._boxPart = this.box.GetComponent<MonsterPart>();
            this.IgnoreOwnCollisions();

            List<BoxyBooLimb> legs = new List<BoxyBooLimb>();
            List<BoxyBooLimb> arms = new List<BoxyBooLimb>();
            this._limbPieces = new MonsterPartHealth[this.limbs.Length];
            for (int i = 0; i < this.limbs.Length; i++)
            {
                BoxyBooLimb limb = this.limbs[i];
                if (limb.Type == BoxyBooLimbType.Leg) legs.Add(limb);
                if (limb.Type == BoxyBooLimbType.Arm) arms.Add(limb);
                if (limb.Type == BoxyBooLimbType.Head) this._headLimb = limb;
                // The head limb is torn through the head itself, so its tearing kills; any other through its base.
                Rigidbody2D piece = (limb.Type == BoxyBooLimbType.Head) ? limb.Segment(limb.SegmentCount - 1) : limb.Segment(0);
                this._limbPieces[i] = piece.GetComponent<MonsterPartHealth>();
            }
            this._legs = legs.ToArray();
            this._arms = arms.ToArray();

            float scale = this.settings.characterScale;
            Rigidbody2D foot = this._legs[0].Segment(this._legs[0].SegmentCount - 1);
            float standHeight = this.box.position.y - (foot.position.y - (this.settings.footSize.y * 0.5f));
            float legRestLength = Vector2.Distance(this.box.position, foot.position);
            this._support = new BoxyBooBodySupport(this.box, this._ownColliders, standHeight, this.settings.legSpring, this._legs, legRestLength, scale, this.groundMask);
            this._upright = new BoxyBooUprightStabilizer(this.box, this.settings.uprightSpring, this.settings.uprightDamping);
            this._mover = new BoxyBooBodyMover(this.box, this.settings);
            foreach (BoxyBooLimb limb in this.limbs)
            {
                limb.Capture(this.settings, this._support, this._upright, this.groundMask);
            }
            this._gait = new BoxyBooGait(this.settings, this.box, this._legs, this._support, this._mover, this._upright);
            this._punch = new BoxyBooPunch(this, this.punch, this._arms, this._ownColliders, this.groundMask);
            this._punch.Bind();
            if (this.lid) this.lid.Capture(this.settings);

            List<HingeJoint2D> limited = new List<HingeJoint2D>();
            foreach (HingeJoint2D hinge in this.GetComponentsInChildren<HingeJoint2D>(true))
            {
                if (hinge.useLimits) limited.Add(hinge);
            }
            this._limitedHinges = limited.ToArray();
            this._anglesBeforeMirror = new float[this._limitedHinges.Length];
            this._holds = this.GetComponentsInChildren<RelativeJoint2D>(true);
        }

        // No piece of the rig touches another. The reference let its lid rest on the box; the GD's art (2026-12-10) draws
        // the lid open with its hinge end inside the box, so that contact would fight the lid's motor. O(colliders²),
        // about 100 pairs, once per instance.
        private void IgnoreOwnCollisions()
        {
            this.GetComponentsInChildren(true, this._colliderScratch);
            this._ownColliders.Clear();
            foreach (Collider2D collider in this._colliderScratch)
            {
                this._ownColliders.Add(collider);
            }

            for (int i = 0; i < this._colliderScratch.Count; i++)
            {
                for (int j = i + 1; j < this._colliderScratch.Count; j++)
                {
                    Physics2D.IgnoreCollision(this._colliderScratch[i], this._colliderScratch[j], true);
                }
            }
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(Rigidbody2D boxBody, BoxyBooLimb[] rigLimbs, BoxyBooLid boxLid, LayerMask ground, LayerMask victims,
            BoxyBooSettings tuning, BoxyBooPunchSettings punchTuning)
        {
            this.settings = tuning;
            this.punch = punchTuning;
            this.box = boxBody;
            this.limbs = rigLimbs;
            this.lid = boxLid;
            this.groundMask = ground;
            this.punch.victimMask = victims;
        }
#endif
    }
}
