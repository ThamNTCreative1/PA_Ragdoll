using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The Deer's claw attacks at run time (GDD Mechanic §17), behind the stance's <see cref="IMonsterStanceAttack"/>.
    /// <list type="bullet">
    /// <item>Begin: picks the move once for the turn (§17.2). Both arms whole: the thrust with
    /// <see cref="DeerClawAttack.ThrustChance"/>, else the slap; one arm whole: the slap with it; none: no attack. The
    /// slap's hands take turns while both are whole.</item>
    /// <item>Windup and strike: the move's key poses are written over the clip's rest angles - each arm bone's, each
    /// leg bone's, the trunk's - and the pelvis is lunged and lowered through <see cref="Lunge"/> and
    /// <see cref="Squat"/>. The legs stand: they are posed to the keys' (standing) angles, the near foot sliding free
    /// (<see cref="LiftedFoot"/>) so a hoof caught mid-stride settles, and locked at the move's BraceSeconds. The arm
    /// bones are moved by their motors and pose drive only, so a wall or a body can stop or deflect them (§17.7).</item>
    /// <item>Damage, from the move's DamageStart to its DamageEnd only: whatever the striking forearm, hand or the swept
    /// fingertips touch takes the settings' damage, once per character per attack, however many hands, claws or
    /// phases touch it (§17.4, §17.5). In the thrust the arms pass through humans and zombies from the start of the
    /// attack until they are clear of every one after it; the slap's arm collides (GD 2026-12-16). No push or throw is
    /// scripted.</item>
    /// <item>After: the cooldown starts and the pose eases back to the clip over the settings' recovery. The pelvis pin
    /// takes the body where the blow left it (<see cref="ConsumePinRebase"/>) rather than pulling it back to where the
    /// attack began, which threw the monster 1.7 u back (headless 2026-12-16). Both legs stay locked for the first
    /// fifth of it, then are freed and eased back to the clip.</item>
    /// </list>
    /// The legs are held stiffer (<see cref="DeerClawAttack.LegTorqueScale"/>) from the start of an attack to the end
    /// of its recovery, and locked below the hip from BraceSeconds to early in the recovery (GD 2026-12-16: they were
    /// soft and loose; a knee swung 45-54 degrees and a hoof up to 108 while planted).
    /// A striking arm that loses a piece cancels the attack into its cooldown (§17.6); a fall aborts it.
    /// </summary>
    public sealed class DeerClawAttackRunner : IMonsterStanceAttack
    {
        private const float DegreesFromHanging = -90f;

        private static readonly Collider2D[] s_contacts = new Collider2D[48];

        private readonly MonsterStance _stance;
        private readonly Rigidbody2D _torso;
        private readonly MonsterAttackSettings _settings;
        private readonly DeerClawAttack _source;
        // The monster blow's damage rule, shared with Catnap, Boxy Boo and Kissy Missy; the claws never throw.
        private readonly CatnapStrike _strike;
        // For a move that passes through characters (the thrust, GD 2026-12-16), both arms pass through humans and
        // zombies from the start of the attack until they are clear of every one after it.
        private readonly CatnapGhost _ghost;
        private readonly PosedArm _near;
        private readonly PosedArm _far;
        private readonly PosedLeg _nearLeg;
        private readonly PosedLeg _farLeg;
        private readonly PosedAngle _trunk = new PosedAngle();
        private DeerClawMove _move;
        private PosedArm _lead;
        private PosedArm _other;
        private bool _isSlapNearNext = true;
        private float _timer;
        private float _cooldownLeft;
        private float _recoveryLeft;
        private float _squatEnd;
        private bool _isRebasePending;

        public DeerClawAttackRunner(MonsterStance stance, Rigidbody2D torso, MonsterPart torsoPart, MonsterAttackSettings settings, DeerClawAttack source)
        {
            this._stance = stance;
            this._torso = torso;
            this._settings = settings;
            this._source = source;
            this._strike = new CatnapStrike(stance, settings.VictimMask, settings.KnockDownSeconds, this.OnStruck);
            this._near = new PosedArm(stance, source.NearArm);
            this._far = new PosedArm(stance, source.FarArm);
            this._nearLeg = new PosedLeg(stance, source.NearLeg);
            this._farLeg = new PosedLeg(stance, source.FarLeg);
            this._trunk.Part = torsoPart;
            this._ghost = new CatnapGhost(new[]
            {
                source.NearArm.UpperArm, source.NearArm.Forearm, source.NearArm.Hand,
                source.FarArm.UpperArm, source.FarArm.Forearm, source.FarArm.Hand,
            }, settings.VictimMask);
        }

        public MonsterAttackPhase Phase { get; private set; }

        public bool IsActive => this.Phase != MonsterAttackPhase.Idle;

        public bool IsDamaging => this.Phase == MonsterAttackPhase.Strike;

        public bool IsRooted => this.IsActive || (this._recoveryLeft > 0f);

        public bool IsPosing => this.IsRooted;

        public bool HoldsLimbsFirm => this.IsRooted;

        // While a leg is locked the ground-reach IK has nothing to solve on it.
        public bool IsPosingLegs => this._nearLeg.IsLocked || this._farLeg.IsLocked;

        public bool NeedsArms => true;

        public float PinLead { get; private set; }

        public float PinScale { get; private set; } = 1f;

        public float Squat { get; private set; }

        public float Lunge { get; private set; }

        // The near foot slides free while the legs settle into their stance, so a hoof caught mid-stride gets there; a
        // loaded hoof let slide later splits outward.
        public int LiftedFoot
        {
            get
            {
                return (this.IsActive && (this._timer < this._move.BraceSeconds)) ? this._source.SettlingFoot : -1;
            }
        }

        // Recovery timeline, as shares of it: both legs locked while the blow's jolt dies away, then freed and eased back
        // to the clip by the end of it. Freed at the blow's end, the knees buckled 85 and 43 degrees (headless 2026-12-16).
        private const float FreedShare = 0.2f;
        private const float EasedShare = 0.95f;

        public float GroundY { set { } }

        public int ArmIndex => -1;

        public int HitCount => this._strike.HitCount;

        /// <summary>The move the running or last attack used: the slap or the thrust. Diagnostics and tests.</summary>
        public DeerClawMove CurrentMove => this._move;

        public bool ConsumePinRebase()
        {
            bool isPending = this._isRebasePending;
            this._isRebasePending = false;
            return isPending;
        }

        public bool IsStrikingWith(Rigidbody2D body)
        {
            return this.IsDamaging && (this._lead.Owns(body) || (this._move.IsTwoHanded && this._other.Owns(body)));
        }

        // The moves are tuned to strike ahead at a standing human's height from the brain's reach.
        public void Aim(Vector2 point)
        {
        }

        public void ClearAim()
        {
        }

        public void Reset()
        {
            this.Abort();
            this._cooldownLeft = 0f;
            this._isSlapNearNext = true;
            this._strike.ResetCount();
            this._ghost.Restore();
            // A spawn collects the rig's bones anew: the ones looked up last spawn are no longer driven.
            this._near.ForgetBones();
            this._far.ForgetBones();
            this._nearLeg.ForgetBones();
            this._farLeg.ForgetBones();
            this._isRebasePending = false;
        }

        public bool Begin()
        {
            if (this.IsActive || (this._cooldownLeft > 0f)) return false;
            if (!this.TryPickMove()) return false;

            this.Release();
            this._strike.Clear();
            this._lead.Take();
            this._other.Take();
            this._nearLeg.Take();
            this._farLeg.Take();
            this._nearLeg.SetStiffness(this._source.LegTorqueScale, this._source.LegDriveScale);
            this._farLeg.SetStiffness(this._source.LegTorqueScale, this._source.LegDriveScale);
            this._trunk.Take();
            this.SetDrive(this._move.WindupDriveScale);
            if (this._move.PassesThroughCharacters) this._ghost.Ghost();
            this._timer = 0f;
            this.Phase = MonsterAttackPhase.Windup;
            this.PinLead = 1f;
            this.PinScale = this._move.PinScale;
            MonsterAttackEvents.RaiseStarted(this, this._stance, this._torso.position);
            return true;
        }

        public void Cancel()
        {
            if (!this.IsActive) return;

            this.Finish();
            MonsterAttackEvents.RaiseCancelled(this);
        }

        public void Abort()
        {
            bool wasActive = this.IsActive;
            if (wasActive) this._cooldownLeft = this._settings.CooldownSeconds;
            this.Phase = MonsterAttackPhase.Idle;
            this.Release();
            if (wasActive) MonsterAttackEvents.RaiseCancelled(this);
        }

        public void Tick(float dt)
        {
            if (!this.IsActive)
            {
                this._cooldownLeft = Mathf.Max(0f, this._cooldownLeft - dt);
                if (this._recoveryLeft > 0f) this.Recover(dt);
                else this._ghost.RestoreWhenClear();
                return;
            }

            // §17.6: losing a piece of a striking arm ends the attack.
            if (!this._lead.Arm.IsWhole || (this._move.IsTwoHanded && !this._other.Arm.IsWhole))
            {
                this.Cancel();
                return;
            }

            // What the last physics step swept through.
            if (this.IsDamaging) this.ResolveHits();

            this._timer += dt;
            if ((this.Phase == MonsterAttackPhase.Windup) && (this._timer >= this._move.DamageStart))
            {
                this.Phase = MonsterAttackPhase.Strike;
                MonsterAttackEvents.RaiseCancelled(this);
                this.SetDrive(this._move.StrikeDriveScale);
                this.SampleTips();
                MonsterAttackEvents.RaiseStruck(this._stance, this._move.IsTwoHanded ? MonsterBlow.ThrustRake : MonsterBlow.Swing, this._lead.Tip);
            }

            if (!this._nearLeg.IsLocked && (this._timer >= this._move.BraceSeconds))
            {
                this._nearLeg.Lock();
                this._farLeg.Lock();
            }

            if (this.IsDamaging && (this._timer >= this._move.DamageEnd))
            {
                this.Finish();
                return;
            }

            this.WritePose();
        }

        private bool TryPickMove()
        {
            bool isNearWhole = this._near.Arm.IsWhole;
            bool isFarWhole = this._far.Arm.IsWhole;
            if (!isNearWhole && !isFarWhole) return false;

            bool isThrust = isNearWhole && isFarWhole && (Random.value < this._source.ThrustChance);
            this._move = isThrust ? this._source.Thrust : this._source.Slap;
            bool isNearLead = isThrust || !isFarWhole || (isNearWhole && this._isSlapNearNext);
            if (!isThrust && isNearWhole && isFarWhole) this._isSlapNearNext = !this._isSlapNearNext;

            this._lead = isNearLead ? this._near : this._far;
            this._other = isNearLead ? this._far : this._near;
            return this._move.Keys.Length > 0;
        }

        private void WritePose()
        {
            DeerClawKey key = this._move.Sample(this._timer, out float weight);
            float facing = this._stance.FacingSign;
            float trunk = this._torso.rotation * facing;
            this._lead.Pose(key.arm, trunk, facing, weight);
            this._other.Pose(key.otherArm, trunk, facing, weight);
            // The thighs turn against the trunk's lean, so the body bends at the hips and the legs keep standing: turning
            // with it, the locked legs swung back and lifted a hoof 0.38 u off the floor in the slap (headless 2026-12-16).
            this._nearLeg.Pose(key.nearLeg, key.lean, weight);
            this._farLeg.Pose(key.farLeg, key.lean, weight);
            // The trunk's rest angle is positive leaning back.
            this._trunk.Blend(this._trunk.Clip - key.lean, weight);
            this.Lunge = key.lunge * weight;
            this.Squat = key.squat * weight;
        }

        private void Finish()
        {
            this.Phase = MonsterAttackPhase.Idle;
            this._cooldownLeft = this._settings.CooldownSeconds;
            this.SetDrive(1f);
            this._lead.Hold();
            this._other.Hold();
            this._nearLeg.Hold();
            this._farLeg.Hold();
            this._trunk.Hold();
            this._squatEnd = this.Squat;
            // The body stays where the blow carried it: the pin is moved there, and no lunge is added from it.
            this.Lunge = 0f;
            this._isRebasePending = true;
            this._recoveryLeft = this._settings.RecoverySeconds;
            if (this._recoveryLeft <= 0f) this.Release();
        }

        private void Recover(float dt)
        {
            this._recoveryLeft -= dt;
            if (this._recoveryLeft <= 0f)
            {
                this.Release();
                return;
            }

            float recovery = this._settings.RecoverySeconds;
            float elapsed = recovery - this._recoveryLeft;
            if (elapsed >= recovery * FreedShare)
            {
                this._nearLeg.Unlock(this._source.LegDriveScale, this._stance.FacingSign);
                this._farLeg.Unlock(this._source.LegDriveScale, this._stance.FacingSign);
            }
            float share = Mathf.SmoothStep(0f, 1f, this._recoveryLeft / recovery);
            this._lead.Ease(share);
            this._other.Ease(share);
            float legs = Mathf.InverseLerp(FreedShare, EasedShare, elapsed / recovery);
            this._nearLeg.EaseHome(legs);
            this._farLeg.EaseHome(legs);
            this._trunk.Ease(share);
            this.Squat = this._squatEnd * share;
            this.PinLead = share;
            this.PinScale = Mathf.Lerp(1f, this._move.PinScale, share);
        }

        /// <summary>Hands the arms and the trunk back to the clip.</summary>
        private void Release()
        {
            this.SetDrive(1f);
            this._near.Release();
            this._far.Release();
            this._nearLeg.Unlock(1f, this._stance.FacingSign);
            this._farLeg.Unlock(1f, this._stance.FacingSign);
            this._nearLeg.Release();
            this._farLeg.Release();
            this._nearLeg.SetStiffness(1f, 1f);
            this._farLeg.SetStiffness(1f, 1f);
            this._trunk.Release();
            this._recoveryLeft = 0f;
            this.PinLead = 0f;
            this.PinScale = 1f;
            this.Lunge = 0f;
            this.Squat = 0f;
        }

        /// <summary>Both arms take the scale through the windup; while striking, a one-handed move's other arm keeps
        /// the windup's. The striking arms' motors are weakened only while striking.</summary>
        private void SetDrive(float scale)
        {
            if (this._move == null) return;

            float motor = this.IsDamaging ? this._move.StrikeMotorScale : 1f;
            this._lead.SetDrive(scale, motor);
            bool isOtherStriking = this.IsDamaging && this._move.IsTwoHanded;
            if (isOtherStriking) this._other.SetDrive(scale, motor);
            else this._other.SetDrive(this.IsDamaging ? this._move.WindupDriveScale : scale, 1f);
        }

        private void SampleTips()
        {
            this._lead.SampleTip();
            this._other.SampleTip();
        }

        /// <summary>O(striking pieces × contacts). The fingertips are swept from the last step, so a fast claw passes
        /// through nobody; the forearm and the hand are read where they now touch or overlap.</summary>
        private void ResolveHits()
        {
            this.StrikeWith(this._lead);
            if (this._move.IsTwoHanded) this.StrikeWith(this._other);
        }

        // The thrust has no effect of its own.
        private void OnStruck(CatnapBlow blow, Vector2 point, Vector2 direction)
        {
            if (!this._move.IsTwoHanded) MonsterAttackEvents.RaiseClawed(this._stance, point);
        }

        private void StrikeWith(PosedArm arm)
        {
            this.Overlap(arm.Arm.Forearm);
            this.Overlap(arm.Arm.Hand);

            Vector2 from = arm.Tip;
            arm.SampleTip();
            Vector2 run = arm.Tip - from;
            float length = run.magnitude;
            if (length <= 0f) return;

            float radius = this._source.FingertipRadius * Mathf.Abs(this._stance.transform.lossyScale.y);
            foreach (RaycastHit2D hit in Physics2D.CircleCastAll(from, radius, run / length, length, this._strike.Mask))
            {
                this._strike.Hit(hit.collider, hit.point, this._settings.Damage, run / length, 0f);
            }
        }

        /// <summary>Whatever the piece touches or overlaps: the slap's forearm resting on a head only touches it, which
        /// an overlap test misses (headless 2026-12-16); the thrust's ghosted arms are found by the overlap.</summary>
        private void Overlap(MonsterPart piece)
        {
            Rigidbody2D body = piece.Body;
            if (!body) return;

            foreach (var shape in body.GetComponents<Collider2D>())
            {
                if (!shape.enabled) continue;
                int count = MonsterGeometry.OverlapShapeNonAlloc(shape, this._strike.Mask, 0.025f, s_contacts);
                for (int i = 0; i < count; i++)
                    this._strike.Hit(s_contacts[i], body.position, this._settings.Damage, Vector2.zero, 0f);
            }
        }

        /// <summary>
        /// One arm's three bones posed by direction. Each bone's direction is turned into its rest angle - its rotation
        /// relative to the bone above, facing right - from the direction its own joint-to-next-joint line points in
        /// its sprite (its axis), against where the bone above really is. Against where the pose puts it instead, a
        /// forearm whose upper arm lagged a thrust swung down through hanging (headless 2026-12-16); this way each bone
        /// keeps pointing where the key says while the one above catches up.
        /// </summary>
        private sealed class PosedArm
        {
            private readonly PosedAngle _upper = new PosedAngle();
            private readonly PosedAngle _forearm = new PosedAngle();
            private readonly PosedAngle _hand = new PosedAngle();
            private readonly float _upperAxis;
            private readonly float _forearmAxis;
            private readonly float _handAxis;
            private readonly MonsterStance _stance;
            private readonly MonsterFollowBone[] _bones = new MonsterFollowBone[3];

            public PosedArm(MonsterStance stance, DeerClawArm arm)
            {
                this._stance = stance;
                this.Arm = arm;
                this._upper.Part = arm.UpperArm;
                this._forearm.Part = arm.Forearm;
                this._hand.Part = arm.Hand;
                // Each bone hangs its child from the joint the child's hinge names on it; the hand ends at the fingertips.
                this._upperAxis = Axis(arm.Forearm.Hinge.connectedAnchor);
                this._forearmAxis = Axis(arm.Hand.Hinge.connectedAnchor);
                this._handAxis = Axis(arm.Fingertips);
            }

            public DeerClawArm Arm { get; }

            /// <summary>The fingertips in the world, as last sampled.</summary>
            public Vector2 Tip { get; private set; }

            public bool Owns(Rigidbody2D body)
            {
                return body && ((body == this.Arm.UpperArm.Body) || (body == this.Arm.Forearm.Body) || (body == this.Arm.Hand.Body));
            }

            public void Take()
            {
                this._upper.Take();
                this._forearm.Take();
                this._hand.Take();
            }

            /// <param name="directions">Upper arm, forearm and hand, degrees from hanging, forward positive.</param>
            /// <param name="trunk">The trunk's rotation, facing right, degrees.</param>
            /// <param name="facing">+1 facing right, -1 facing left.</param>
            public void Pose(Vector3 directions, float trunk, float facing, float weight)
            {
                this._upper.Blend(Mathf.DeltaAngle(trunk, Rotation(directions.x, this._upperAxis)), weight);
                this._forearm.Blend(Mathf.DeltaAngle(Facing(this.Arm.UpperArm, facing), Rotation(directions.y, this._forearmAxis)), weight);
                this._hand.Blend(Mathf.DeltaAngle(Facing(this.Arm.Forearm, facing), Rotation(directions.z, this._handAxis)), weight);
            }

            // A body's rotation as the clips read it, facing right.
            private static float Facing(MonsterPart part, float facing) => part.Body.rotation * facing;

            public void Hold()
            {
                this._upper.Hold();
                this._forearm.Hold();
                this._hand.Hold();
            }

            public void Ease(float share)
            {
                this._upper.Ease(share);
                this._forearm.Ease(share);
                this._hand.Ease(share);
            }

            public void Release()
            {
                this._upper.Release();
                this._forearm.Release();
                this._hand.Release();
            }

            public void ForgetBones()
            {
                System.Array.Clear(this._bones, 0, this._bones.Length);
            }

            /// <param name="scale">Multiplier on the pose drive's rate.</param>
            /// <param name="motor">Multiplier on the motors' torque ceiling.</param>
            public void SetDrive(float scale, float motor)
            {
                // The rig's bones are collected after the attack is made, so they are looked up on first use.
                if (this._bones[0] == null)
                {
                    this._bones[0] = this._stance.BoneOf(this.Arm.UpperArm);
                    this._bones[1] = this._stance.BoneOf(this.Arm.Forearm);
                    this._bones[2] = this._stance.BoneOf(this.Arm.Hand);
                }

                Drive(this.Arm.UpperArm, this._bones[0], scale, motor);
                Drive(this.Arm.Forearm, this._bones[1], scale, motor);
                Drive(this.Arm.Hand, this._bones[2], scale, motor);
            }

            private static void Drive(MonsterPart part, MonsterFollowBone bone, float scale, float motor)
            {
                if (part) part.DriveRateScale = scale;
                if (bone != null) bone.TorqueScale = motor;
            }

            public void SampleTip()
            {
                if (this.Arm.Hand) this.Tip = this.Arm.Hand.transform.TransformPoint(this.Arm.Fingertips);
            }

            private static float Axis(Vector2 local) => Mathf.Atan2(local.y, local.x) * Mathf.Rad2Deg;

            /// <summary>The bone's rotation, facing right, that points its axis <paramref name="fromHanging"/> degrees
            /// forward of straight down.</summary>
            private static float Rotation(float fromHanging, float axis) => DegreesFromHanging + fromHanging - axis;
        }

        /// <summary>One leg's bones posed by rest angle, as a clip writes them: relative to the bone above, facing
        /// right. The ground-reach IK lands a standing foot on the floor until the leg locks; while it is locked the IK
        /// stands aside (<see cref="IsPosingLegs"/>).</summary>
        private sealed class PosedLeg
        {
            private readonly PosedAngle[] _bones;
            private readonly MonsterPart[] _parts;
            private readonly MonsterFollowBone[] _followBones;
            private readonly float[] _lockedTorque;
            private readonly MonsterStance _stance;

            // Thigh, shin, cannon and hoof: a key's Vector4 holds no more.
            private const int MaxBones = 4;

            public PosedLeg(MonsterStance stance, MonsterPart[] parts)
            {
                this._stance = stance;
                this._parts = parts;
                this._followBones = new MonsterFollowBone[parts.Length];
                this._lockedTorque = new float[parts.Length];

                this._bones = new PosedAngle[Mathf.Min(parts.Length, MaxBones)];
                for (int i = 0; i < this._bones.Length; i++)
                {
                    this._bones[i] = new PosedAngle { Part = parts[i] };
                }
            }

            public void Take()
            {
                foreach (PosedAngle bone in this._bones)
                {
                    bone.Take();
                }
            }

            public void ForgetBones()
            {
                System.Array.Clear(this._followBones, 0, this._followBones.Length);
            }

            public bool IsLocked { get; private set; }

            /// <summary>
            /// Locks the leg below the hip where it stands: the shin, the cannon and the hoof turn Kinematic (posed, so a
            /// drag, a blast or a cut still treat them as the rig's moving parts, and a cut makes a piece Dynamic again),
            /// still and without a pose drive, a post planted on the floor. The hip stays free, so the thigh and the body
            /// still pitch over it. Closing the hinges' limits instead gave way by 20 degrees and let the hoof slide 0.3
            /// u: the leg's bones weigh 0.1-0.3 against arms flung at full speed (headless 2026-12-16). Their motors are
            /// switched off too: a motor that cannot turn its Kinematic bone would push its whole torque back onto the
            /// thigh and the body for as long as the lock lasts. <see cref="Unlock"/> makes them Dynamic again and gives
            /// the motors back their torque.
            /// </summary>
            public void Lock()
            {
                for (int i = 1; i < this._parts.Length; i++)
                {
                    MonsterPart part = this._parts[i];
                    Rigidbody2D body = part ? part.Body : null;
                    if (!body || !part.IsPresent || (body.bodyType != RigidbodyType2D.Dynamic)) continue;

                    body.linearVelocity = Vector2.zero;
                    body.angularVelocity = 0f;
                    body.bodyType = RigidbodyType2D.Kinematic;
                    part.IsPosedKinematic = true;
                    part.DriveRateScale = 0f;

                    MonsterFollowBone bone = this._followBones[i] ?? (this._followBones[i] = this._stance.BoneOf(part));
                    if (bone == null) continue;

                    this._lockedTorque[i] = bone.TorqueScale;
                    bone.TorqueScale = 0f;
                }
                this.IsLocked = true;
            }

            /// <summary>Frees the leg, and eases it back to the clip from where it really stands rather than from the
            /// key it was locked under: locked, the trunk pitched the hip 18 degrees past the key, which the hip motor
            /// snapped back on release, buckling the knee 78 degrees (headless 2026-12-16).</summary>
            /// <param name="drive">The pose drive scale the leg goes back to.</param>
            /// <param name="facing">+1 facing right, -1 facing left: rest angles are written facing right.</param>
            public void Unlock(float drive, float facing)
            {
                if (!this.IsLocked) return;

                for (int i = 0; i < this._bones.Length; i++)
                {
                    MonsterPart part = this._parts[i];
                    if (part && part.Lead && part.Body) this._bones[i].HoldAt(Mathf.DeltaAngle(part.Lead.rotation, part.Body.rotation) * facing);
                }

                for (int i = 1; i < this._parts.Length; i++)
                {
                    MonsterPart part = this._parts[i];
                    if (!part) continue;

                    part.DriveRateScale = drive;
                    if (!part.IsPosedKinematic) continue;

                    part.IsPosedKinematic = false;
                    if (this._followBones[i] != null) this._followBones[i].TorqueScale = this._lockedTorque[i];
                    Rigidbody2D body = part.Body;
                    if (!body) continue;

                    body.bodyType = RigidbodyType2D.Dynamic;
                    body.linearVelocity = Vector2.zero;
                    body.angularVelocity = 0f;
                }
                this.IsLocked = false;
            }

            /// <summary>Scales every leg bone's motor torque and pose drive; 1 and 1 hand it back as the stance has it.
            /// The rig's bones are collected after the attack is made, so they are looked up on first use.</summary>
            public void SetStiffness(float torque, float drive)
            {
                for (int i = 0; i < this._parts.Length; i++)
                {
                    MonsterPart part = this._parts[i];
                    if (!part) continue;

                    if (this._followBones[i] == null) this._followBones[i] = this._stance.BoneOf(part);
                    if (this._followBones[i] != null) this._followBones[i].TorqueScale = torque;
                    part.DriveRateScale = drive;
                }
            }

            /// <summary>Back to the clip from the angles the leg was freed at, eased in and out, at
            /// <paramref name="progress"/> 0..1. Nothing while locked or before it starts.</summary>
            public void EaseHome(float progress)
            {
                if (this.IsLocked || (progress <= 0f)) return;

                float share = 1f - Mathf.SmoothStep(0f, 1f, progress);
                foreach (PosedAngle bone in this._bones)
                {
                    bone.Ease(share);
                }
            }

            /// <param name="angles">Thigh, shin, cannon and hoof rest angles, degrees.</param>
            /// <param name="thighOffset">Added to the thigh's angle, degrees, forward positive.</param>
            public void Pose(Vector4 angles, float thighOffset, float weight)
            {
                for (int i = 0; i < this._bones.Length; i++)
                {
                    this._bones[i].Blend(angles[i] + ((i == 0) ? thighOffset : 0f), weight);
                }
            }

            public void Hold()
            {
                foreach (PosedAngle bone in this._bones)
                {
                    bone.Hold();
                }
            }

            public void Release()
            {
                foreach (PosedAngle bone in this._bones)
                {
                    bone.Release();
                }
            }
        }

        /// <summary>
        /// One rest angle written over the clip's. The Animator rewrites rest angles once per frame and physics may
        /// step several times in between, so a rest angle equal to the last write is this attack's own value, not the
        /// clip's; anything else is the clip again.
        /// </summary>
        private sealed class PosedAngle
        {
            private float _clip;
            private float _written;
            private float _held;
            private bool _isWritten;

            public MonsterPart Part { private get; set; }

            /// <summary>The clip's rest angle under the pose, as last read.</summary>
            public float Clip
            {
                get
                {
                    this.ReadClip();
                    return this._clip;
                }
            }

            public void Take()
            {
                if (!this.Part) return;
                this._clip = this.Part.RestRotation;
                this._isWritten = false;
            }

            public void Blend(float angle, float weight)
            {
                if (!this.Part || !this.Part.IsPresent) return;

                this.ReadClip();
                this.Write(Mathf.LerpAngle(this._clip, angle, weight));
            }

            /// <summary>Keeps the last written angle as the one the recovery eases from.</summary>
            public void Hold()
            {
                this._held = this._isWritten ? this._written : this.Clip;
            }

            /// <summary>Holds <paramref name="angle"/> as the one the recovery eases from.</summary>
            public void HoldAt(float angle)
            {
                this._held = angle;
            }

            /// <summary>Back toward the clip: <paramref name="share"/> 1 is the held angle, 0 the clip's.</summary>
            public void Ease(float share)
            {
                if (!this.Part || !this.Part.IsPresent) return;

                this.ReadClip();
                this.Write(Mathf.LerpAngle(this._clip, this._held, share));
            }

            public void Release()
            {
                if (this._isWritten && this.Part) this.Part.RestRotation = this._clip;
                this._isWritten = false;
            }

            private void ReadClip()
            {
                if (!this.Part) return;

                float rest = this.Part.RestRotation;
                if (!this._isWritten || (rest != this._written)) this._clip = rest;
            }

            private void Write(float angle)
            {
                this.Part.RestRotation = angle;
                this._written = angle;
                this._isWritten = true;
            }
        }
    }
}
