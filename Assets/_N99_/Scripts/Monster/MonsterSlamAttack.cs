using System.Collections.Generic;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>Where a slam is in its timeline.</summary>
    public enum MonsterAttackPhase
    {
        Idle,
        Windup,
        Strike,
        Hold,
    }

    /// <summary>
    /// A monster's arm attack (source MonsterSlamAttack), timed the way the reference's SpiderAttack times a claw
    /// strike: wind up, strike, hold, then a cooldown. The striking arm is driven by two-bone IK along a path through
    /// the aim (the target's head), written over the clip's rest angles before the muscles read them.
    /// <list type="bullet">
    /// <item>One-handed slam (default): the fist rises to <see cref="MonsterAttackSettings.RaiseHeight"/> above the aim
    /// and is driven straight down through it; the other arm hangs back as a guard.</item>
    /// <item>Two-handed slam (<see cref="MonsterAttackSettings.IsTwoHanded"/>, Huggy Wuggy Nightmare): both fists are
    /// tucked in front of the face, pushed up over the head (<see cref="MonsterAttackSettings.OverheadPoint"/>), then
    /// driven together down to the aim's line; what either arm touches is hit.</item>
    /// <item>Uppercut (<see cref="MonsterAttackSettings.IsUppercut"/>, Huggy Wuggy Monster): the monster squats
    /// (<see cref="Squat"/>) with the fist drawn low under the aim, then rises as the fist drives up through it; a hit
    /// launches the character at <see cref="MonsterAttackSettings.LaunchAngle"/> and knocks it down.</item>
    /// <item>Sweep (<see cref="MonsterAttackSettings.IsSweep"/>, Mama Long Legs): the windup squats and draws the arm back
    /// behind the shoulder; the strike swings it forward round the shoulder, skimming the floor in front, while its
    /// forearm telescopes out (<see cref="MonsterArmStretch"/>). Every character it touches is launched and knocked down,
    /// once each per sweep; the hand passes through the floor and through what it has struck.</item>
    /// <item>Ground pound (<see cref="MonsterAttackSettings.IsGroundPound"/>, Verity Monster): both fists swing up over the
    /// head (passing through characters and walls), the body squats, and the strike swings them down round the front to
    /// the floor <see cref="MonsterAttackSettings.PoundAhead"/> ahead. The fists damage what they meet on the way down
    /// (swept, so a fast arm cannot skip a head); where they land a shockwave damages and throws every character within
    /// <see cref="MonsterAttackSettings.ShockwaveRadius"/> away from the monster.</item>
    /// </list>
    /// Damage goes through <see cref="Damage.Hit(RagdollPart, float, Vector2, Vector2, DamageKind)"/>
    /// (<see cref="DamageKind.Monster"/>), once per character per attack. After the attack the body eases back to the
    /// clip during the cooldown.
    /// <para>
    /// Luna port: <c>Rigidbody2D.GetContacts(filter)</c> / <c>Collider2D.Overlap</c> become
    /// <c>Physics2D.OverlapBoxAll</c> on each piece's own box, a hair larger so touching counts
    /// (<see cref="MonsterGeometry.OverlapShape"/>); filtered <c>CircleCast</c> / <c>OverlapCircle</c> become the
    /// layer-mask <c>All</c> queries; <c>excludeLayers</c> ghosting becomes <see cref="MonsterGhost"/>;
    /// <c>GetPointVelocity</c>, <c>ClosestPoint</c> and <c>worldCenterOfMass</c> go through
    /// <see cref="MonsterGeometry"/> / <see cref="LunaPhysicsCompat"/>; the neck motor's sign is measured from motion
    /// (<see cref="MonsterJointSign"/>).
    /// </para>
    /// </summary>
    public sealed class MonsterSlamAttack : IMonsterStanceAttack
    {
        // Units kept off a fully straight or fully folded arm, where the IK's elbow angle has no unique answer.
        private const float ReachMargin = 0.01f;
        // Share of the windup by which the arm is cocked at the top and the trunk fully back; the rest is a held beat.
        private const float WindupPeakShare = 0.7f;
        // Share of the windup left when the trunk starts forward, back to upright by the strike.
        private const float TrunkLeadShare = 0.2f;
        // While posing, the neck motor holds the head: speed per degree of error (1/s), and a torque ceiling sized from
        // the head's inertia about the neck.
        private const float NeckBraceRate = 30f;
        private const float NeckBraceFrequency = 30f;
        // Two-handed: the direction, facing right in the trunk's frame, the fists are tucked toward before going up.
        private static readonly Vector2 s_tuckDirection = new Vector2(0.85f, 0.5f).normalized;
        private const float TuckDistance = 0.1f;
        // Ground pound: the reach goes as the fall's share to this power, and the arms are folded in by this share of the rise.
        private const float PoundExtendPower = 4f;
        private const float PoundFoldShare = 0.33f;
        // Ground pound: how far over the floor each fist is held for the rest of the hold, units at rig scale 1.
        private const float PoundHoldLift = 0.05f;
        private const string FloorLayerName = "Tile";
        // Ground pound: how far short of a wall face a fist target is held, and how squarely a face must turn back
        // toward the monster to count as a wall.
        private const float PoundWallMargin = 0.7f;
        private const float PoundFloorWallMargin = 0.25f;
        private const float PoundWallMarginHeight = 1.5f;
        private const float WallFacing = 0.5f;
        // Ground pound: spacing of the points swept along each arm piece, units at rig scale 1.
        private const float SweepSpacing = 0.2f;
        // Ground pound: share of the windup from which the body squats.
        private const float PoundSquatStart = 0.4f;
        // Ground pound: the fists count as on the floor this close above PoundClearance, units at rig scale 1.
        private const float PoundLandingSlack = 0.25f;
        // Ground pound: in the hold, a fist falling slower than this has come down as far as the arm reaches.
        private const float PoundStopSpeed = 0.4f;
        // Uppercut: the lowest the drawn-back fist goes, above the ground under the torso.
        private const float ChamberClearance = 0.5f;
        // Sweep: degrees past straight down over which the forearm telescopes out to full stretch.
        private const float StretchSpan = 50f;
        // Sweep: how high over the floor the fist is held while the arm is still behind the body, units at rig scale 1.
        private const float BehindLift = 1.2f;
        // Sweep: the swing's target sits this far past the stretched arm's reach, so the arm swings straight.
        private const float SweepOverreach = 1.05f;
        // Sweep: the fingertips count as skimming the floor this close above it, reported once per SkimSpacing.
        private const float SkimHeight = 0.45f;
        private const float SkimSpacing = 0.5f;
        // Luna port: how much the overlap box is grown on each side so a part touching the arm counts as a contact.
        private const float ContactMargin = 0.04f;
        // Luna port: margin past the arm's reach within which tiles are paired off by the floor/wall ghost, units.
        private const float GhostReachMargin = 1f;

        /// <summary>An arm as a two-bone chain, world units and authored (facing-right) degrees from straight down.</summary>
        private sealed class ArmChain
        {
            public MonsterFollowBone Shoulder;
            public MonsterFollowBone Forearm;
            public float UpperLength;
            public float ForearmLength;
            public float UpperAxis;
            public float ForearmAxis;
            // The forearm's telescope, on an arm built with one (Mama Long Legs); null otherwise.
            public MonsterArmStretch Stretch;
            // The forearm's collider, whose far end is the fist.
            public Collider2D ForearmShape;
        }

        // A swept hit, sorted by when along the step the piece met it.
        private struct SweepHit
        {
            public float Fraction;
            public Rigidbody2D Arm;
            public Collider2D Hit;
        }

        // A character in a shockwave's reach and its part nearest the landing.
        private struct WaveTarget
        {
            public RagdollPart Part;
            public float Distance;
        }

        private readonly MonsterRigBoneSet _boneSet;
        private readonly Rigidbody2D _torso;
        private readonly MonsterPart _torsoPart;
        private readonly HingeJoint2D _neck;
        private readonly MonsterAttackSettings _settings;
        private readonly HashSet<Ragdoll> _struck = new HashSet<Ragdoll>();
        private readonly HashSet<Ragdoll> _shocked = new HashSet<Ragdoll>();
        private static readonly List<Collider2D> s_armColliders = new List<Collider2D>();
        private static readonly List<Collider2D> s_victimColliders = new List<Collider2D>();
        private static readonly List<Collider2D> s_partColliders = new List<Collider2D>();
        private static readonly List<WaveTarget> s_waveTargets = new List<WaveTarget>();
        private static readonly List<SweepHit> s_sweepHits = new List<SweepHit>();
        // Per-step buffers: the pound's swept casts and every striking piece's contact overlap.
        private static readonly RaycastHit2D[] s_castHits = new RaycastHit2D[64];
        private static readonly Collider2D[] s_contactHits = new Collider2D[64];
        private static readonly System.Comparison<SweepHit> s_byFraction = CompareFraction;
        private readonly List<MonsterFollowBone> _shoulders = new List<MonsterFollowBone>();
        private readonly MonsterJointSign _neckSign = new MonsterJointSign();
        // Ground pound: per bone, the points along its arm piece where they were last step (see SweepHits).
        private Vector2[][] _sweepPrevious;
        private MonsterFollowBone[] _shoulderSource;
        private MonsterFollowBone _striker;
        private MonsterFollowBone _guard;
        // Two-handed slams and the ground pound: the other arm, striking beside the first.
        private MonsterFollowBone _partner;
        private int _nextArm;
        private int _victimMask = -1;
        // Per bone: the clip's angle under the pose, the angle the slam last wrote, and the pose at the start of
        // the windup and at the end of the slam (the recovery's start).
        private float[] _clipAngles = new float[0];
        private float[] _written = new float[0];
        private bool[] _isWritten = new bool[0];
        private float[] _startAngles = new float[0];
        private float[] _endAngles = new float[0];
        private float _torsoClip;
        private float _torsoWritten;
        private bool _isTorsoWritten;
        private float _torsoEnd;
        private float _headGaze;
        private bool _isNeckBraced;
        private bool _neckUsedMotor;
        private JointMotor2D _neckMotor;
        private float _timer;
        private float _recoveryLeft;
        private Vector2 _aim;
        private bool _hasAim;
        // Sweep: the striking forearm's telescope now, world units, and where the strike left it for the recovery.
        private float _stretch;
        private float _stretchEnd;
        // Sweep: where the last skim was reported this swing; NaN before the first.
        private float _lastSkimX = float.NaN;
        private readonly ArmChain _strikerChain = new ArmChain();
        private readonly ArmChain _partnerChain = new ArmChain();
        private bool _isCocked;
        // Ground pound: where the strike drives the striking fist, kept for the landing.
        private Vector2 _poundPoint;
        private bool _hasPounded;
        private Vector2 _windupFrom;
        // Ground pound: the arms pass through characters (and walls) through the windup; the sweep's hand and the
        // landed fists pass through the floor.
        private MonsterGhost _armGhost;
        private MonsterGhost _wallGhost;
        private MonsterGhost _floorGhost;
        // Ground pound and sweep: arm / character collider pairs set to ignore each other this attack (IgnoreStruck).
        private readonly List<Collider2D> _ignoredArms = new List<Collider2D>();
        private readonly List<Collider2D> _ignoredOthers = new List<Collider2D>();
        private float _poundOriginX;
        private Vector2 _landedFist;
        private Vector2 _landedPartnerFist;
        private float _squatEnd;

        // The monster's root, reported with MonsterAttackEvents.
        private readonly Component _owner;

        public MonsterSlamAttack(Component owner, MonsterRigBoneSet boneSet, Rigidbody2D torso, MonsterPart torsoPart, HingeJoint2D neck, MonsterAttackSettings settings)
        {
            this._owner = owner;
            this._boneSet = boneSet;
            this._torso = torso;
            this._torsoPart = torsoPart;
            this._neck = neck;
            this._settings = settings;
        }

        public MonsterAttackPhase Phase { get; private set; }

        public float CooldownLeft { get; private set; }

        public bool IsActive => this.Phase != MonsterAttackPhase.Idle;

        public bool IsReady => !this.IsActive && (this.CooldownLeft <= 0f);

        /// <summary>The slam or its recovery is posing the body, so the joints should be held firmly.</summary>
        public bool IsPosing => this.IsActive || (this._recoveryLeft > 0f);

        /// <summary>A ground pound plants the feet from its windup to the end of its hold.</summary>
        public bool IsRooted => this._settings.IsGroundPound && this.IsActive;

        /// <summary>The arm is coming down or holding down: contacts damage and the monster stands still.</summary>
        public bool IsDamaging => (this.Phase == MonsterAttackPhase.Strike) || (this.Phase == MonsterAttackPhase.Hold);

        /// <summary>Whether <paramref name="body"/> belongs to the striking arm while the blow can land.</summary>
        public bool IsStrikingWith(Rigidbody2D body)
        {
            if (!this.IsDamaging) return false;

            foreach (MonsterFollowBone bone in this._boneSet.Bones)
            {
                if ((bone.Body == body) && this.IsStriking(bone)) return true;
            }

            return false;
        }

        /// <summary>How far the body should sit below the clip's pelvis height now, units at rig scale 1.</summary>
        public bool HoldsLimbsFirm => this.IsPosing;
        public bool IsPosingLegs => false;
        public bool NeedsArms => true;
        public float PinLead => 0f;
        public float PinScale => 1f;
        public float Lunge => 0f;
        public int LiftedFoot => -1;
        public bool ConsumePinRebase() => false;
        public float Squat { get; private set; }

        /// <summary>The ground under the torso, as the stance last probed it.</summary>
        public float GroundY { get; set; } = float.NegativeInfinity;

        /// <summary>The striking arm's index in rig order (0 = first arm found), or -1 while idle.</summary>
        public int ArmIndex => this.IsActive ? this._shoulders.IndexOf(this._striker) : -1;

        /// <summary>Characters damaged since the rig was set up. Diagnostics and tests.</summary>
        public int HitCount { get; private set; }

        /// <summary>Ground pounds landed since the rig was set up. Diagnostics and tests.</summary>
        public int PoundCount { get; private set; }

        /// <summary>The world point the strike brings the fist down on, until <see cref="ClearAim"/>.</summary>
        public void Aim(Vector2 point)
        {
            this._aim = point;
            this._hasAim = true;
        }

        public void ClearAim()
        {
            this._hasAim = false;
        }

        /// <summary>Back to a fresh rig: no slam, no cooldown, the first arm strikes next.</summary>
        public void Reset()
        {
            this.Abort();
            this.CooldownLeft = 0f;
            this.HitCount = 0;
            this.PoundCount = 0;
            this._nextArm = 0;
        }

        /// <summary>Starts winding up the next arm in turn. False while a slam runs, the cooldown has not run out,
        /// or no arm is left on the rig.</summary>
        public bool Begin()
        {
            if (!this.IsReady || !this.PickStriker()) return false;

            this.EnsureBuffers();
            this.ReadClip();
            MonsterFollowBone[] bones = this._boneSet.Bones;
            for (int i = 0; i < bones.Length; i++)
            {
                // A slam begun while the last one still recovers starts from where the body is now.
                this._startAngles[i] = this._isWritten[i] ? this._written[i] : this._clipAngles[i];
            }

            this._recoveryLeft = 0f;
            this._struck.Clear();
            this._shocked.Clear();
            this._isCocked = false;
            this._hasPounded = false;
            this._windupFrom = this.FistOf(this._strikerChain) - this._striker.Body.position;
            this._poundOriginX = this._torso.position.x;
            this._sweepPrevious = null;
            if (this._settings.IsGroundPound) this.GhostArms();
            this._timer = 0f;
            this.Phase = MonsterAttackPhase.Windup;
            MonsterAttackEvents.RaiseStarted(this, this._owner, this._torso.position);
            return true;
        }

        /// <summary>Ends a running slam the way a miss ends: the cooldown starts and the body eases back to the clip.</summary>
        public void Cancel()
        {
            if (!this.IsActive) return;

            this.Finish();
            MonsterAttackEvents.RaiseCancelled(this);
        }

        /// <summary>Ends a running slam and any recovery at once, the pose handed straight back to the clip, for a
        /// body that fell or was grabbed. A running slam still starts the cooldown.</summary>
        public void Abort()
        {
            bool wasActive = this.IsActive;
            if (wasActive) this.CooldownLeft = this._settings.CooldownSeconds;
            this.Phase = MonsterAttackPhase.Idle;
            this._recoveryLeft = 0f;
            if (this._armGhost != null) this._armGhost.Restore();
            this._armGhost = null;
            this.RestoreFloor(false);
            // Before the striker is forgotten: its telescope is drawn back in with the pose.
            this.ReleasePose();
            this._striker = null;
            this._guard = null;
            this._partner = null;
            this._struck.Clear();
            if (wasActive) MonsterAttackEvents.RaiseCancelled(this);
        }

        /// <summary>
        /// One physics step, run before the pose drive and the muscles read the rest angles. Counts the cooldown
        /// down, advances the phase, writes the posed joints and the striking arm's torque, and while damaging
        /// resolves what that arm touches.
        /// </summary>
        public void Tick(float dt)
        {
            // A limb lost mid-slam rebuilds the bone list; the per-bone pose no longer lines up with it.
            if (this.IsPosing && (this._written.Length != this._boneSet.Bones.Length)) this.Abort();

            if (!this.IsActive)
            {
                this.CooldownLeft = Mathf.Max(0f, this.CooldownLeft - dt);
                if (this._recoveryLeft > 0f) this.Recover(dt);
                this.RestoreFloorWhenClear();
                return;
            }

            this._timer += dt;
            this.AdvancePhase();
            if (!this.IsActive) return;

            this.ReadClip();
            this.WritePose();
            this.BraceNeck(1f);
            if ((this._wallGhost != null) && (this.Phase != MonsterAttackPhase.Windup))
            {
                this._wallGhost.RestoreWhenClear();
                if (!this._wallGhost.IsGhosted) this._wallGhost = null;
            }
            if (!this.IsDamaging) return;

            this.ResolveHits();
            if (this._settings.IsSweep) this.ReportSkim();
            if (this._settings.IsGroundPound && !this._hasPounded && this.AreFistsDown()) this.Pound();
        }

        /// <summary>Takes the next connected arm in turn, so consecutive slams alternate hands; the next connected
        /// arm after it becomes the guard, or the partner in a two-handed slam.</summary>
        private bool PickStriker()
        {
            // The last sweep's arm may still be recovering, telescoped; the other hand strikes next.
            this.ApplyStretch(0f);
            this._lastSkimX = float.NaN;
            this.CollectShoulders();
            int count = this._shoulders.Count;
            this._striker = null;
            this._guard = null;
            this._partner = null;
            for (int tried = 0; tried < count; tried++)
            {
                MonsterFollowBone shoulder = this._shoulders[this._nextArm % count];
                this._nextArm = (this._nextArm + 1) % count;
                // A cut arm's stump cannot strike; the whole arm left does.
                if (!this._boneSet.IsArmWhole(shoulder)) continue;

                this._striker = shoulder;
                break;
            }
            if (this._striker == null) return false;
            this.Measure(this._strikerChain, this._striker);

            foreach (MonsterFollowBone shoulder in this._shoulders)
            {
                if ((shoulder != this._striker) && this._boneSet.IsArmWhole(shoulder)) this._guard = shoulder;
            }

            if (this._settings.IsTwoHanded && !this._settings.IsLaunching && (this._guard != null))
            {
                this._partner = this._guard;
                this._guard = null;
                this.Measure(this._partnerChain, this._partner);
            }
            return true;
        }

        private void CollectShoulders()
        {
            MonsterFollowBone[] bones = this._boneSet.Bones;
            if (this._shoulderSource == bones) return;

            this._shoulderSource = bones;
            this._shoulders.Clear();
            foreach (MonsterFollowBone bone in bones)
            {
                if (bone.IsArm && (bone.Lead == this._torso)) this._shoulders.Add(bone);
            }
        }

        private static MonsterFollowBone ArmRoot(MonsterFollowBone bone)
        {
            if (!bone.IsArm) return null;
            MonsterFollowBone root = bone;
            while (root.Parent != null)
            {
                root = root.Parent;
            }
            return root;
        }

        private bool IsStriking(MonsterFollowBone bone)
        {
            return this.IsStrikingArm(ArmRoot(bone));
        }

        private bool IsStrikingArm(MonsterFollowBone root)
        {
            return (root != null) && ((root == this._striker) || (root == this._partner));
        }

        private void AdvancePhase()
        {
            MonsterAttackSettings settings = this._settings;
            if ((this.Phase == MonsterAttackPhase.Windup) && (this._timer >= settings.WindupSeconds)) this.Enter(MonsterAttackPhase.Strike);
            if ((this.Phase == MonsterAttackPhase.Strike) && (this._timer >= settings.StrikeSeconds)) this.Enter(MonsterAttackPhase.Hold);
            if ((this.Phase == MonsterAttackPhase.Hold) && (this._timer >= settings.HoldSeconds))
            {
                // Fists held off the floor (a body under them) still land the pound when the hold runs out.
                if (settings.IsGroundPound && !this._hasPounded) this.Pound();
                this.Finish();
            }
        }

        private void Enter(MonsterAttackPhase phase)
        {
            this._timer = 0f;
            this.Phase = phase;
            if (phase != MonsterAttackPhase.Strike) return;

            // The blow itself hits: the arms collide with characters again from the strike on.
            if (this._armGhost != null) this._armGhost.Restore();
            // A sweep's hand lags under its path into the floor; it passes through the tiles instead of digging in.
            if (this._settings.IsSweep) this.GhostFloor();
            MonsterAttackEvents.RaiseStruck(this._owner, MonsterBlow.Swing, this.FistOf(this._strikerChain));
        }

        /// <summary>Ground pound: both arms pass through characters until the strike, and through walls until clear.</summary>
        private void GhostArms()
        {
            List<MonsterPart> parts = this.StrikingArmParts();
            this._armGhost = new MonsterGhost(parts, this.VictimMask(), MonsterGhost.Mode.Characters);
            this._armGhost.Ghost(this._torso.position, 0f);
            this._wallGhost = new MonsterGhost(parts, this.WallLayers(), MonsterGhost.Mode.Tiles);
            this._wallGhost.Ghost(this._striker.Body.position, this.GhostRadius());
        }

        private void GhostFloor()
        {
            // The windup's wall ghost shares the floor layer: restored after the floor's ghost, it would clear it for both.
            if (this._wallGhost != null) this._wallGhost.Restore();
            this._wallGhost = null;
            if ((this._floorGhost != null) && this._floorGhost.IsGhosted) return;
            this._floorGhost = new MonsterGhost(this.StrikingArmParts(), LayerMask.GetMask(FloorLayerName), MonsterGhost.Mode.Tiles);
            this._floorGhost.Ghost(this._striker.Body.position, this.GhostRadius());
        }

        // The striking arm's full reach (stretch included) plus a margin: every tile it could swing into.
        private float GhostRadius()
        {
            float reach = this._strikerChain.UpperLength + this._strikerChain.ForearmLength + (this._settings.SweepStretch * this.RigScale);
            return reach + GhostReachMargin;
        }

        /// <summary>Ground pound and sweep: the striking arms stop colliding with <paramref name="colliders"/> - a
        /// character the blow has struck, or a body it cannot hurt - for the rest of the attack.</summary>
        private void IgnoreStruck(List<Collider2D> colliders)
        {
            foreach (MonsterPart arm in this.StrikingArmParts())
            {
                arm.GetComponents(s_armColliders);
                foreach (Collider2D armCollider in s_armColliders)
                {
                    foreach (Collider2D other in colliders)
                    {
                        if (!other || Physics2D.GetIgnoreCollision(armCollider, other)) continue;

                        Physics2D.IgnoreCollision(armCollider, other, true);
                        this._ignoredArms.Add(armCollider);
                        this._ignoredOthers.Add(other);
                    }
                }
            }
            s_armColliders.Clear();
        }

        /// <param name="isFloorWhenClear">A sweep's hand can end the hold just under the floor: the floor comes back
        /// once the recovery has lifted it clear.</param>
        private void RestoreFloor(bool isFloorWhenClear)
        {
            if (isFloorWhenClear) this.RestoreFloorWhenClear();
            else
            {
                if (this._floorGhost != null) this._floorGhost.Restore();
                this._floorGhost = null;
            }
            for (int i = 0; i < this._ignoredArms.Count; i++)
            {
                Collider2D arm = this._ignoredArms[i];
                Collider2D other = this._ignoredOthers[i];
                if (arm && other) Physics2D.IgnoreCollision(arm, other, false);
            }
            this._ignoredArms.Clear();
            this._ignoredOthers.Clear();
            if (this._wallGhost != null) this._wallGhost.Restore();
            this._wallGhost = null;
        }

        private void RestoreFloorWhenClear()
        {
            if (this._floorGhost == null) return;

            this._floorGhost.RestoreWhenClear();
            if (!this._floorGhost.IsGhosted) this._floorGhost = null;
        }

        private List<MonsterPart> StrikingArmParts()
        {
            List<MonsterPart> parts = new List<MonsterPart>();
            foreach (MonsterFollowBone bone in this._boneSet.Bones)
            {
                if (this.IsStrikingArm(ArmRoot(bone))) parts.Add(bone.Part);
            }
            return parts;
        }

        private void Finish()
        {
            this.Phase = MonsterAttackPhase.Idle;
            this.CooldownLeft = this._settings.CooldownSeconds;
            // A pound cancelled in its windup still has its arms ghosted.
            if (this._armGhost != null) this._armGhost.Restore();
            this._armGhost = null;
            this.RestoreFloor(this._settings.IsSweep);
            this.ResetTorque();
            // A pound's deep squat is let go over the recovery: dropped at once, the body sprang up and fell.
            this._squatEnd = this._settings.IsGroundPound ? this.Squat : 0f;
            this.Squat = this._squatEnd;

            MonsterFollowBone[] bones = this._boneSet.Bones;
            for (int i = 0; i < bones.Length; i++)
            {
                this._endAngles[i] = this._isWritten[i] ? this._written[i] : this._clipAngles[i];
            }
            this._torsoEnd = this._isTorsoWritten ? this._torsoWritten : this._torsoClip;
            this._stretchEnd = this._stretch;
            this._recoveryLeft = this._settings.RecoverySeconds;
            if (this._recoveryLeft <= 0f) this.ReleasePose();
        }

        private void ResetTorque()
        {
            foreach (MonsterFollowBone bone in this._boneSet.Bones)
            {
                bone.TorqueScale = 1f;
                bone.Part.DriveRateScale = 1f;
            }
        }

        /// <summary>Forgets every written angle: the Animator's next write is the clip again.</summary>
        private void ReleasePose()
        {
            this.ResetTorque();
            this.ReleaseNeck();
            this.RestoreFloor(false);
            this.Squat = 0f;
            this._squatEnd = 0f;
            this.ApplyStretch(0f);
            for (int i = 0; i < this._isWritten.Length; i++)
            {
                this._isWritten[i] = false;
            }
            this._isTorsoWritten = false;
        }

        private void EnsureBuffers()
        {
            int count = this._boneSet.Bones.Length;
            if (this._clipAngles.Length == count) return;

            this._clipAngles = new float[count];
            this._written = new float[count];
            this._isWritten = new bool[count];
            this._startAngles = new float[count];
            this._endAngles = new float[count];
        }

        /// <summary>
        /// Takes each rest angle as the clip's unless it still holds what the slam wrote. The Animator rewrites the
        /// rest angles once per frame and physics may step several times in between, so a rest angle equal to the
        /// last write is the slam's own value, not the clip's.
        /// </summary>
        private void ReadClip()
        {
            MonsterFollowBone[] bones = this._boneSet.Bones;
            for (int i = 0; i < bones.Length; i++)
            {
                float rest = bones[i].Part.RestRotation;
                if (!this._isWritten[i] || (rest != this._written[i])) this._clipAngles[i] = rest;
            }

            if (!this._torsoPart) return;
            float torsoRest = this._torsoPart.RestRotation;
            if (!this._isTorsoWritten || (torsoRest != this._torsoWritten)) this._torsoClip = torsoRest;
        }

        private void Write(int index, float angle)
        {
            MonsterFollowBone bone = this._boneSet.Bones[index];
            bone.Part.RestRotation = angle;
            this._written[index] = angle;
            this._isWritten[index] = true;
        }

        private void WriteTorso(float angle)
        {
            if (!this._torsoPart) return;
            this._torsoPart.RestRotation = angle;
            this._torsoWritten = angle;
            this._isTorsoWritten = true;
        }

        /// <summary>
        /// Poses the striking arm (and the partner or the guard), the head and the trunk for the current phase. All
        /// angles are the facing-right values the clips use (shoulder 0 hangs down, positive swings forward; elbow
        /// positive folds the forearm up; trunk and head positive lean back).
        /// </summary>
        private void WritePose()
        {
            MonsterAttackSettings settings = this._settings;
            float windupProgress = Mathf.Clamp01(this._timer / settings.WindupSeconds);
            float windupShare = Mathf.SmoothStep(0f, 1f, windupProgress / WindupPeakShare);
            float torsoOffset;
            float drop;
            float strikeProgress = 0f;
            if (this.Phase == MonsterAttackPhase.Windup)
            {
                float trunkLead = Mathf.SmoothStep(0f, 1f, (windupProgress - (1f - TrunkLeadShare)) / TrunkLeadShare);
                torsoOffset = settings.TorsoLean.x * windupShare * (1f - trunkLead);
                drop = 0f;
            }
            else
            {
                strikeProgress = (this.Phase == MonsterAttackPhase.Strike) ? Mathf.Clamp01(this._timer / settings.StrikeSeconds) : 1f;
                torsoOffset = settings.TorsoLean.y * (1f - Cube(1f - strikeProgress));
                drop = strikeProgress * strikeProgress;
            }

            bool isWindup = this.Phase == MonsterAttackPhase.Windup;
            float share = isWindup ? windupShare : 1f;
            Vector2 aim = this.SlamAim();
            Vector2 bottom = new Vector2(aim.x, aim.y - settings.StrikeDepth);
            Vector2 top = settings.IsTwoHanded ? this.OverheadPoint() : new Vector2(aim.x, aim.y + settings.RaiseHeight);
            Vector2 fist = Vector2.Lerp(top, bottom, drop);
            Vector2 partnerFist = fist + this.SecondFistOffset();
            if (settings.IsGroundPound)
            {
                this._poundPoint = this.PoundPoint(aim);
                // Down through the windup, so the legs have bent by the time the fists come down.
                this.Squat = settings.SquatDepth * (isWindup ? Mathf.SmoothStep(0f, 1f, (windupProgress - PoundSquatStart) / (1f - PoundSquatStart)) : 1f);
            }
            if (settings.IsSweep)
            {
                // Drawn back behind the shoulder while the body squats, then swung forward round the shoulder, fastest
                // at the bottom, the forearm telescoping out once it is in front. The squat is held to the end of the hold.
                float sweep = isWindup ? 0f : Mathf.SmoothStep(0f, 1f, strikeProgress);
                float angle = Mathf.Lerp(settings.SweepAngles.x, settings.SweepAngles.y, sweep);
                this._stretch = isWindup ? 0f : settings.SweepStretch * this.RigScale * Mathf.SmoothStep(0f, 1f, angle / StretchSpan);
                this.ApplyStretch(this._stretch);
                fist = this.SweepPoint(angle);
                this.Squat = settings.SquatDepth * (isWindup ? windupShare : 1f);
            }
            else if (settings.IsUppercut)
            {
                // The fist is drawn back by the hip while the body squats, then driven up through the chin while the
                // body stands back up, fastest at the top. Never into the floor.
                Vector2 chamber = this.UppercutPoint(settings.UppercutLow, new Vector2(this._striker.Body.position.x, aim.y));
                chamber.y = Mathf.Max(chamber.y, this.GroundY + ChamberClearance);
                fist = Vector2.Lerp(chamber, this.UppercutPoint(settings.UppercutHigh, aim), drop);
                this.Squat = settings.SquatDepth * (isWindup ? windupShare : (1f - strikeProgress));
            }
            else if (isWindup && settings.IsTwoHanded && !settings.IsGroundPound)
            {
                // The fists are first tucked in front of the face, the elbows folded, then pushed straight up over the
                // head; swung straight up from hanging, a long arm knocks the target away before the blow.
                float half = windupShare * 2f;
                float rise = Mathf.Clamp01(half - 1f);
                fist = Vector2.Lerp(this.TuckPoint(this._strikerChain), top, rise);
                if (this._partner != null)
                {
                    partnerFist = Vector2.Lerp(this.TuckPoint(this._partnerChain), top + this.SecondFistOffset(), rise);
                }
                share = Mathf.Min(half, 1f);
            }

            float shoulderAngle;
            float elbowAngle;
            float partnerShoulder = 0f;
            float partnerElbow = 0f;
            if (settings.IsGroundPound)
            {
                // Both phases swing the fists round the front of the shoulders, the arms folded close in on the way and
                // held to the path by their raised pose drive: up over the head in the windup, down into the floor in
                // the strike, straightening at the end.
                Vector2 shoulder = this._striker.Body.position;
                Vector2 swung = isWindup
                    ? this.Swing(shoulder + this._windupFrom, top, windupShare, Mathf.Clamp01(windupShare / PoundFoldShare), true)
                    : this.Swing(top, this._poundPoint, drop, Mathf.Pow(drop, PoundExtendPower), false);
                Vector2 offset = isWindup ? this.SecondFistOffset() * windupShare : this.SecondFistOffset();
                Vector2 partnerTarget = swung + offset;
                swung = this.ShortOfWall(swung);
                partnerTarget = this.ShortOfWall(partnerTarget);
                if (this._hasPounded)
                {
                    swung = this._landedFist;
                    partnerTarget = this._landedPartnerFist;
                }
                this.Solve(this._strikerChain, swung, out shoulderAngle, out elbowAngle);
                if (this._partner != null) this.Solve(this._partnerChain, partnerTarget, out partnerShoulder, out partnerElbow);
                share = 1f;
            }
            else
            {
                this.Solve(this._strikerChain, fist, out shoulderAngle, out elbowAngle);
                if (this._partner != null)
                {
                    this.Solve(this._partnerChain, partnerFist, out partnerShoulder, out partnerElbow);
                }
            }

            if (isWindup && !this._isCocked && (windupProgress >= WindupPeakShare))
            {
                this._isCocked = true;
                MonsterAttackEvents.RaiseCocked(this._owner, this.FistOf(this._strikerChain));
            }

            float elbowTorque = isWindup ? settings.WindupTorqueScale : settings.StrikeTorqueScale;
            float shoulderTorque = (this.Phase == MonsterAttackPhase.Strike) ? settings.StrikeShoulderTorqueScale : elbowTorque;
            float armDrive = settings.IsGroundPound ? (isWindup ? settings.PoundWindupArmDrive : settings.PoundArmDrive) : 1f;
            MonsterFollowBone[] bones = this._boneSet.Bones;
            for (int i = 0; i < bones.Length; i++)
            {
                MonsterFollowBone bone = bones[i];
                MonsterFollowBone root = ArmRoot(bone);
                if (this.IsStrikingArm(root)) bone.Part.DriveRateScale = armDrive;
                if ((root != null) && (root == this._striker))
                {
                    bone.TorqueScale = (bone == root) ? shoulderTorque : elbowTorque;
                    this.Write(i, this.ChainAngle(i, bone, this._strikerChain, shoulderAngle, elbowAngle, share));
                }
                else if ((root != null) && (root == this._partner))
                {
                    bone.TorqueScale = (bone == root) ? shoulderTorque : elbowTorque;
                    this.Write(i, this.ChainAngle(i, bone, this._partnerChain, partnerShoulder, partnerElbow, share));
                }
                else if ((root != null) && (root == this._guard))
                {
                    float guard = (bone == root) ? settings.GuardPose.x : settings.GuardPose.y;
                    this.Write(i, Mathf.Lerp(this._startAngles[i], guard, windupShare));
                }
            }
            this.WriteTorso(this._torsoClip + torsoOffset);
            // Leaning back, the head turns against the trunk so the eyes stay on the target.
            this._headGaze = -Mathf.Max(torsoOffset, 0f) * settings.HeadGaze;
        }

        /// <summary>
        /// Holds the head at <c>_headGaze</c> from the trunk (facing-right degrees) with the neck's motor, its torque
        /// ceiling scaled by the head's inertia about the neck and by <paramref name="weight"/>, which fades the brace
        /// out during the recovery. The neck's own motor settings are restored when the pose is released.
        /// </summary>
        private void BraceNeck(float weight)
        {
            if (!this._neck || !this._neck.enabled) return;
            if (weight <= 0f)
            {
                this.ReleaseNeck();
                return;
            }

            Rigidbody2D head = this._neck.attachedRigidbody;
            Rigidbody2D trunk = this._neck.connectedBody;
            if (!head || !trunk) return;

            if (!this._isNeckBraced)
            {
                this._neckUsedMotor = this._neck.useMotor;
                this._neckMotor = this._neck.motor;
                this._isNeckBraced = true;
            }

            float facing = Mathf.Sign(this._torso.transform.lossyScale.x);
            float relative = Mathf.DeltaAngle(trunk.rotation, head.rotation);
            float error = Mathf.DeltaAngle(relative, this._headGaze * facing);
            // The head turns about the neck, not its own centre: parallel-axis inertia.
            Vector2 lever = LunaPhysicsCompat.WorldCenterOfMass(head) - (Vector2)this._neck.transform.TransformPoint(this._neck.anchor);
            float inertia = head.inertia + (head.mass * lever.sqrMagnitude);

            // Source NeckSign: measured from the joint; until it can be told, a right-facing rig reads it negated.
            float sign = this._neckSign.Read(relative, this._neck.jointAngle, -facing);
            JointMotor2D motor = this._neck.motor;
            motor.motorSpeed = sign * error * NeckBraceRate;
            motor.maxMotorTorque = weight * inertia * NeckBraceFrequency * NeckBraceFrequency;
            this._neck.motor = motor;
            this._neck.useMotor = true;
        }

        private void ReleaseNeck()
        {
            if (!this._isNeckBraced) return;
            this._isNeckBraced = false;
            this._neckSign.Forget();
            if (!this._neck) return;
            this._neck.motor = this._neckMotor;
            this._neck.useMotor = this._neckUsedMotor;
        }

        /// <summary>One striking-arm joint's angle: the IK solution for the shoulder or the forearm of
        /// <paramref name="chain"/>, unwrapped against the start so a solution across +/-180 does not swing the arm
        /// the long way, and eased in from the start by <paramref name="share"/>.</summary>
        private float ChainAngle(int index, MonsterFollowBone bone, ArmChain chain, float shoulderAngle, float elbowAngle, float share)
        {
            float start = this._startAngles[index];
            float solved = start;
            if (bone == chain.Shoulder) solved = shoulderAngle;
            else if (bone == chain.Forearm) solved = elbowAngle;

            solved = start + Mathf.DeltaAngle(start, solved);
            return Mathf.Lerp(start, solved, share);
        }

        /// <summary>Ground pound: the fists are down - either one within <see cref="PoundLandingSlack"/> of the height
        /// the strike drives it to, or, in the hold, the striking fist below the torso and no longer falling.</summary>
        private bool AreFistsDown()
        {
            if (!float.IsNegativeInfinity(this.GroundY))
            {
                float floor = this.GroundY + this._settings.PoundClearance + (PoundLandingSlack * this.RigScale);
                if (this.FistOf(this._strikerChain).y <= floor) return true;
                if ((this._partner != null) && (this.FistOf(this._partnerChain).y <= floor)) return true;
            }

            MonsterFollowBone forearm = this._strikerChain.Forearm;
            if ((this.Phase != MonsterAttackPhase.Hold) || (forearm == null)) return false;
            Vector2 fist = this.FistOf(this._strikerChain);
            if (fist.y >= this._torso.position.y) return false;
            return MonsterGeometry.PointVelocity(forearm.Body, fist).y > -(PoundStopSpeed * this.RigScale);
        }

        /// <summary>
        /// Ground pound: a fist target swung round the striking shoulder through the front, from <paramref name="from"/>
        /// to <paramref name="to"/>: the angle about the shoulder goes <paramref name="turn"/> of the way, the distance
        /// from it <paramref name="reach"/> of the way; up over the front when <paramref name="isRising"/>, else down.
        /// </summary>
        private Vector2 Swing(Vector2 from, Vector2 to, float turn, float reach, bool isRising)
        {
            float facing = Mathf.Sign(this._torso.transform.lossyScale.x);
            Vector2 shoulder = this._striker.Body.position;
            Vector2 start = from - shoulder;
            Vector2 end = to - shoulder;
            float startAngle = Mathf.Atan2(start.x * facing, -start.y) * Mathf.Rad2Deg;
            float endAngle = Mathf.Atan2(end.x * facing, -end.y) * Mathf.Rad2Deg;
            if (isRising) endAngle = startAngle + Mathf.Repeat(endAngle - startAngle, 360f);
            else startAngle = endAngle + Mathf.Repeat(startAngle - endAngle, 360f);
            float angle = Mathf.Lerp(startAngle, endAngle, turn) * Mathf.Deg2Rad;
            float radius = Mathf.Lerp(start.magnitude, end.magnitude, reach);
            return shoulder + (new Vector2(Mathf.Sin(angle) * facing, -Mathf.Cos(angle)) * radius);
        }

        /// <summary>Ground pound: where the strike drives the striking fist - over the floor under the aim, kept within
        /// <see cref="MonsterAttackSettings.PoundAhead"/> ahead of the torso.</summary>
        private Vector2 PoundPoint(Vector2 aim)
        {
            float facing = Mathf.Sign(this._torso.transform.lossyScale.x);
            Vector2 range = this._settings.PoundAhead;
            float ahead = Mathf.Clamp((aim.x - this._poundOriginX) * facing, range.x, range.y);
            float y = float.IsNegativeInfinity(this.GroundY) ? aim.y - this._settings.StrikeDepth : this.GroundY + this._settings.PoundClearance;
            return this.ShortOfWall(new Vector2(this._poundOriginX + (ahead * facing), y));
        }

        /// <summary>Ground pound: a fist target pulled back short of a wall between the shoulder and it.</summary>
        private Vector2 ShortOfWall(Vector2 target)
        {
            Vector2 shoulder = this._striker.Body.position;
            RaycastHit2D hit = Physics2D.Linecast(shoulder, target, this.WallLayers());
            float facing = Mathf.Sign(this._torso.transform.lossyScale.x);
            // Only a face turned back toward the monster: the floor under a fist is not a wall.
            if (!hit.collider || ((hit.normal.x * facing) > -WallFacing)) return target;

            float limit = hit.point.x - (facing * this.WallMargin(target.y) * this.RigScale);
            float x = (facing > 0f) ? Mathf.Min(target.x, limit) : Mathf.Max(target.x, limit);
            return new Vector2(x, target.y);
        }

        private float WallMargin(float targetY)
        {
            if (float.IsNegativeInfinity(this.GroundY)) return PoundWallMargin;

            float height = (targetY - this.GroundY) / (PoundWallMarginHeight * this.RigScale);
            return Mathf.Lerp(PoundFloorWallMargin, PoundWallMargin, height);
        }

        private int WallLayers()
        {
            int mask = this._settings.WallMask.value;
            return (mask != 0) ? mask : LayerMask.GetMask(FloorLayerName);
        }

        /// <summary>
        /// Ground pound: the fists have landed. Every character within the shockwave's reach that the fists have not
        /// struck takes <see cref="MonsterAttackSettings.ShockwaveDamage"/>, then each is thrown away from the monster
        /// and knocked down, once per pound; then <see cref="MonsterAttackEvents.Pounded"/> reports the landing.
        /// </summary>
        private void Pound()
        {
            MonsterAttackSettings settings = this._settings;
            this._hasPounded = true;
            this.PoundCount++;
            this._landedFist = this.OnFloor(this.FistOf(this._strikerChain));
            this._landedPartnerFist = (this._partner != null) ? this.OnFloor(this.FistOf(this._partnerChain)) : this._landedFist;
            // Only fists that came down to the floor pass into it; stopped higher up (a wall, a body) they stay solid.
            if (this.IsNearFloor(this.LowestFist())) this.GhostFloor();
            float floor = float.IsNegativeInfinity(this.GroundY) ? this._poundPoint.y : this.GroundY;
            float x = this.FistOf(this._strikerChain).x;
            if (this._partner != null) x = (x + this.FistOf(this._partnerChain).x) * 0.5f;
            Vector2 point = new Vector2(x, floor);
            // Damage first: the throw that follows reads each body as the blow left it.
            if (settings.ShockwaveDamage > 0f) this.DamageInWave(point, settings.ShockwaveRadius, settings.ShockwaveDamage);
            this.Shockwave(point, settings.ShockwaveRadius, settings.ShockwaveSpeed, this._torso.position.x);
            MonsterAttackEvents.RaisePounded(this._owner, point, settings.ShockwaveRadius);
        }

        /// <summary>Ground pound: each character with a part within <paramref name="radius"/> of <paramref name="centre"/>
        /// takes <paramref name="damage"/> on its part nearest the landing, once per pound and not on top of a fist hit.</summary>
        private void DamageInWave(Vector2 centre, float radius, float damage)
        {
            Collider2D[] contacts = Physics2D.OverlapCircleAll(centre, radius, this.VictimMask());
            s_waveTargets.Clear();
            for (int c = 0; c < contacts.Length; c++)
            {
                Collider2D contact = contacts[c];
                if (!contact || contact.isTrigger) continue;
                Rigidbody2D body = contact.attachedRigidbody;
                RagdollPart part = body ? body.GetComponent<RagdollPart>() : null;
                if (!part || (part.Kind == PartKind.Gear) || !part.Owner || this._struck.Contains(part.Owner)) continue;

                float distance = (MonsterGeometry.ClosestPoint(contact, centre) - centre).sqrMagnitude;
                int index = -1;
                for (int i = 0; i < s_waveTargets.Count; i++)
                {
                    if (s_waveTargets[i].Part.Owner == part.Owner) index = i;
                }
                WaveTarget target = new WaveTarget { Part = part, Distance = distance };
                if (index < 0) s_waveTargets.Add(target);
                else if (distance < s_waveTargets[index].Distance) s_waveTargets[index] = target;
            }

            for (int i = 0; i < s_waveTargets.Count; i++)
            {
                RagdollPart part = s_waveTargets[i].Part;
                Ragdoll owner = part.Owner;
                if (!CanBeHit(part)) continue;
                CollidersOf(owner, part.Rigidbody, s_victimColliders);
                Damage.Hit(part, damage, MonsterGeometry.ClosestPoint(part.Collider, centre), Vector2.zero, DamageKind.Monster);
                this._struck.Add(owner);
                // The fists then pass through it, as through one they struck themselves.
                this.IgnoreStruck(s_victimColliders);
                this.HitCount++;
                s_victimColliders.Clear();
            }
            s_waveTargets.Clear();
        }

        /// <summary>
        /// Ground pound (source CatnapStrike.Shockwave): throws every character with a part within
        /// <paramref name="radius"/> of <paramref name="centre"/> away from <paramref name="awayFromX"/> horizontally and
        /// up at <paramref name="speed"/>, tipping over, and knocks it down. Each character once per pound.
        /// </summary>
        private void Shockwave(Vector2 centre, float radius, float speed, float awayFromX)
        {
            Collider2D[] contacts = Physics2D.OverlapCircleAll(centre, radius, this.VictimMask());
            for (int c = 0; c < contacts.Length; c++)
            {
                Collider2D contact = contacts[c];
                if (!contact || contact.isTrigger) continue;
                Rigidbody2D body = contact.attachedRigidbody;
                RagdollPart part = body ? body.GetComponent<RagdollPart>() : null;
                Ragdoll ragdoll = part ? part.Owner : null;
                if (!ragdoll || !ragdoll.TorsoRigidbody2D || !this._shocked.Add(ragdoll)) continue;

                float away = Mathf.Sign(ragdoll.TorsoRigidbody2D.position.x - awayFromX);
                this.Throw(ragdoll, new Vector2(away, 1f).normalized, speed);
            }
        }

        // The whole body flies as one, every piece set to the same speed, and turns about its torso top first along the
        // throw (source CatnapStrike.Throw). O(parts).
        private void Throw(Ragdoll ragdoll, Vector2 direction, float speed)
        {
            Vector2 velocity = direction * speed;
            ragdoll.KnockDown(this._settings.KnockDownSeconds);
            float tip = this._settings.ShockwaveTipSpin;
            float spin = (tip > 0f) ? -Mathf.Sign(direction.x) * tip : 0f;
            float spinRadians = spin * Mathf.Deg2Rad;
            Vector2 centre = LunaPhysicsCompat.WorldCenterOfMass(ragdoll.TorsoRigidbody2D);
            IReadOnlyList<RagdollPart> parts = ragdoll.Parts;
            for (int i = 0; i < parts.Count; i++)
            {
                Rigidbody2D body = parts[i] ? parts[i].Rigidbody : null;
                if (!body) continue;

                if (spin == 0f)
                {
                    body.linearVelocity = velocity;
                    continue;
                }
                Vector2 arm = LunaPhysicsCompat.WorldCenterOfMass(body) - centre;
                body.linearVelocity = velocity + (new Vector2(-arm.y, arm.x) * spinRadians);
                body.angularVelocity = spin;
            }
        }

        // Every collider of the struck character, read before the damage: a kill detaches its parts from the ragdoll.
        private static void CollidersOf(Ragdoll ragdoll, Rigidbody2D struck, List<Collider2D> into)
        {
            into.Clear();
            if (!ragdoll)
            {
                if (struck) struck.GetComponents(into);
                return;
            }

            IReadOnlyList<RagdollPart> parts = ragdoll.Parts;
            for (int i = 0; i < parts.Count; i++)
            {
                if (!parts[i]) continue;

                parts[i].GetComponents(s_partColliders);
                into.AddRange(s_partColliders);
            }
            s_partColliders.Clear();
        }

        // A fist that came down near the floor is held on it; one stopped higher up is held where it stopped.
        private Vector2 OnFloor(Vector2 fist)
        {
            if (float.IsNegativeInfinity(this.GroundY) || !this.IsNearFloor(fist.y)) return this.ShortOfWall(fist);

            return this.ShortOfWall(new Vector2(fist.x, Mathf.Min(fist.y, this.GroundY + (PoundHoldLift * this.RigScale))));
        }

        private bool IsNearFloor(float fistY)
        {
            if (float.IsNegativeInfinity(this.GroundY)) return false;

            return fistY <= (this.GroundY + this._settings.PoundClearance + (2f * PoundLandingSlack * this.RigScale));
        }

        private float LowestFist()
        {
            float lowest = this.FistOf(this._strikerChain).y;
            if (this._partner != null) lowest = Mathf.Min(lowest, this.FistOf(this._partnerChain).y);
            return lowest;
        }

        private Vector2 FistOf(ArmChain chain)
        {
            if (chain.Forearm == null) return chain.Shoulder.Body.position;
            return chain.Forearm.Body.transform.TransformPoint(FarEnd(chain.ForearmShape));
        }

        /// <summary>Two-handed: a point just ahead of and above the chain's own shoulder, too close to reach, so the
        /// IK folds that arm as tight as it goes and the fist sits in front of the face.</summary>
        private Vector2 TuckPoint(ArmChain chain)
        {
            Vector2 direction = s_tuckDirection;
            direction.x *= Mathf.Sign(this._torso.transform.lossyScale.x);
            return chain.Shoulder.Body.position + Rotate(direction * TuckDistance, this._torso.rotation);
        }

        /// <summary>Two-handed: where the second fist rides relative to the first, in the trunk's frame.</summary>
        private Vector2 SecondFistOffset()
        {
            Vector2 offset = this._settings.SecondFistOffset;
            offset.x *= Mathf.Sign(this._torso.transform.lossyScale.x);
            return Rotate(offset, this._torso.rotation);
        }

        /// <summary>Two-handed: the world point over the monster's own head the windup raises the fists to.</summary>
        private Vector2 OverheadPoint()
        {
            Vector2 offset = this._settings.OverheadPoint;
            offset.x *= Mathf.Sign(this._torso.transform.lossyScale.x);
            return this._striker.Body.position + Rotate(offset, this._torso.rotation);
        }

        /// <summary>Sweep: the world point the swing aims the fist at for an arm angle of <paramref name="angle"/>
        /// (degrees from straight down, facing right, positive forward): just past the stretched arm's reach round the
        /// striking shoulder, never below <see cref="MonsterAttackSettings.SweepClearance"/> over the ground, and held
        /// higher behind the body.</summary>
        private Vector2 SweepPoint(float angle)
        {
            float facing = Mathf.Sign(this._torso.transform.lossyScale.x);
            float radius = (this._strikerChain.UpperLength + this._strikerChain.ForearmLength + this._stretch) * SweepOverreach;
            float radians = angle * Mathf.Deg2Rad;
            Vector2 point = this._striker.Body.position + (new Vector2(Mathf.Sin(radians) * facing, -Mathf.Cos(radians)) * radius);
            float lift = BehindLift * this.RigScale * Mathf.Clamp01(-angle / 90f);
            point.y = Mathf.Max(point.y, this.GroundY + this._settings.SweepClearance + lift);
            return point;
        }

        // The root's scale: the rig's size against the one its settings were authored at.
        private float RigScale => Mathf.Abs(this._torso.transform.lossyScale.y);

        /// <summary>Sweep: telescopes the striking forearm to <paramref name="worldUnits"/>, on an arm that has one.</summary>
        private void ApplyStretch(float worldUnits)
        {
            if (worldUnits <= 0f) this._stretch = 0f;
            MonsterArmStretch telescope = this._strikerChain.Stretch;
            if (telescope) telescope.SetStretch(worldUnits);
        }

        /// <summary>Sweep: reports the striking hand skimming the floor, for the dust it raises.</summary>
        private void ReportSkim()
        {
            MonsterFollowBone forearm = this._strikerChain.Forearm;
            if ((forearm == null) || !forearm.IsConnected || float.IsNegativeInfinity(this.GroundY)) return;

            Vector2 tip = forearm.Body.transform.TransformPoint(FarEnd(this._strikerChain.ForearmShape));
            if ((tip.y - this.GroundY) > (SkimHeight * this.RigScale)) return;
            if (!float.IsNaN(this._lastSkimX) && (Mathf.Abs(tip.x - this._lastSkimX) < (SkimSpacing * this.RigScale))) return;

            this._lastSkimX = tip.x;
            MonsterAttackEvents.RaiseSweepSkimmed(this._owner, new Vector2(tip.x, this.GroundY));
        }

        /// <summary>Uppercut: a point given as an offset from <paramref name="origin"/>, facing right, mirrored with
        /// the rig. In the world's frame, so the trunk's lean does not tip the path.</summary>
        private Vector2 UppercutPoint(Vector2 offset, Vector2 origin)
        {
            offset.x *= Mathf.Sign(this._torso.transform.lossyScale.x);
            return origin + offset;
        }

        /// <summary>The world point the line runs through: the aim, or without one the unaimed point off the
        /// striking shoulder.</summary>
        private Vector2 SlamAim()
        {
            if (this._hasAim) return this._aim;

            Vector2 offset = this._settings.UnaimedPoint;
            offset.x *= Mathf.Sign(this._torso.transform.lossyScale.x);
            return this._striker.Body.position + Rotate(offset, this._torso.rotation);
        }

        /// <summary>
        /// Two-bone IK for one arm: the shoulder and elbow angles (authored, facing-right degrees) that put its fist
        /// on <paramref name="point"/>, the elbow on its natural side. A point out of reach is reached for along the
        /// same line: a straight arm past full reach, the tightest fold inside it.
        /// </summary>
        private void Solve(ArmChain chain, Vector2 point, out float shoulderAngle, out float elbowAngle)
        {
            float facing = Mathf.Sign(this._torso.transform.lossyScale.x);
            Vector2 local = Rotate(point - chain.Shoulder.Body.position, -this._torso.rotation);
            local.x *= facing;
            float toward = Mathf.Atan2(local.x, -local.y) * Mathf.Rad2Deg;

            float upper = chain.UpperLength;
            // A telescoped forearm reaches that much further, so the fist still lands on the point.
            float forearm = chain.ForearmLength + ((chain == this._strikerChain) ? this._stretch : 0f);
            if (forearm <= 0f)
            {
                shoulderAngle = toward - chain.UpperAxis;
                elbowAngle = 0f;
                return;
            }

            float distance = Mathf.Clamp(local.magnitude, Mathf.Abs(upper - forearm) + ReachMargin, upper + forearm - ReachMargin);
            float atShoulder = Mathf.Acos(Mathf.Clamp(((upper * upper) + (distance * distance) - (forearm * forearm)) / (2f * upper * distance), -1f, 1f)) * Mathf.Rad2Deg;
            float atElbow = Mathf.Acos(Mathf.Clamp(((upper * upper) + (forearm * forearm) - (distance * distance)) / (2f * upper * forearm), -1f, 1f)) * Mathf.Rad2Deg;
            shoulderAngle = toward - atShoulder - chain.UpperAxis;
            elbowAngle = (180f - atElbow) + chain.UpperAxis - chain.ForearmAxis;
        }

        /// <summary>
        /// Reads an arm's chain off the rig into <paramref name="chain"/>: the forearm hinged to the shoulder
        /// segment, both lengths in world units and the direction of each segment at a joint angle of 0.
        /// </summary>
        private void Measure(ArmChain chain, MonsterFollowBone shoulder)
        {
            chain.Shoulder = shoulder;
            chain.Forearm = null;
            Rigidbody2D upperBody = shoulder.Body;
            Vector2 upperReach = FarEnd(upperBody.GetComponent<Collider2D>());
            foreach (MonsterFollowBone bone in this._boneSet.Bones)
            {
                if ((bone.Parent != shoulder) || !bone.Hinge || !bone.Body) continue;

                chain.Forearm = bone;
                upperReach = bone.Hinge.connectedAnchor;
                break;
            }

            chain.UpperLength = upperReach.magnitude * Mathf.Abs(upperBody.transform.lossyScale.y);
            chain.UpperAxis = Mathf.Atan2(upperReach.x, -upperReach.y) * Mathf.Rad2Deg;
            chain.ForearmLength = 0f;
            chain.ForearmAxis = 0f;
            chain.Stretch = null;
            chain.ForearmShape = null;
            if (chain.Forearm == null) return;

            chain.ForearmShape = chain.Forearm.Body.GetComponent<Collider2D>();
            chain.Stretch = chain.Forearm.Body.GetComponent<MonsterArmStretch>();
            // At rest: a telescope left out would read as the forearm's own length.
            if (chain.Stretch) chain.Stretch.SetStretch(0f);
            Vector2 fist = FarEnd(chain.ForearmShape);
            chain.ForearmLength = fist.magnitude * Mathf.Abs(chain.Forearm.Body.transform.lossyScale.y);
            chain.ForearmAxis = Mathf.Atan2(fist.x, -fist.y) * Mathf.Rad2Deg;
        }

        /// <summary>The end of a limb segment's collider away from its joint (the segment's pivot), local.</summary>
        private static Vector2 FarEnd(Collider2D collider)
        {
            Vector2 offset = collider ? collider.offset : Vector2.zero;
            Vector2 size = MonsterGeometry.ShapeSize(collider);
            return offset + new Vector2(0f, Mathf.Sign(offset.y) * size.y * 0.5f);
        }

        private static Vector2 Rotate(Vector2 value, float degrees)
        {
            float radians = degrees * Mathf.Deg2Rad;
            float cos = Mathf.Cos(radians);
            float sin = Mathf.Sin(radians);
            return new Vector2((value.x * cos) - (value.y * sin), (value.x * sin) + (value.y * cos));
        }

        /// <summary>
        /// Eases every posed joint from where the slam left it back to the clip (smoothstep), the striking elbow
        /// folding by up to <see cref="MonsterAttackSettings.RecoveryElbowFold"/> on the way, the squat and the
        /// telescope let go over the same time. Hands the pose back to the clip when it ends.
        /// </summary>
        private void Recover(float dt)
        {
            this._recoveryLeft = Mathf.Max(0f, this._recoveryLeft - dt);
            if (this._recoveryLeft <= 0f)
            {
                this.ReleasePose();
                return;
            }

            this.ReadClip();
            float progress = 1f - (this._recoveryLeft / this._settings.RecoverySeconds);
            float share = Mathf.SmoothStep(0f, 1f, progress);
            float fold = this._settings.RecoveryElbowFold * Mathf.Sin(progress * Mathf.PI);
            MonsterFollowBone[] bones = this._boneSet.Bones;
            for (int i = 0; i < bones.Length; i++)
            {
                if (!this._isWritten[i]) continue;

                MonsterFollowBone bone = bones[i];
                float angle = Mathf.Lerp(this._endAngles[i], this._clipAngles[i], share);
                MonsterFollowBone root = ArmRoot(bone);
                bool isStrikingElbow = this.IsStrikingArm(root) && (bone != root);
                this.Write(i, isStrikingElbow ? angle + fold : angle);
            }
            if (this._isTorsoWritten) this.WriteTorso(Mathf.Lerp(this._torsoEnd, this._torsoClip, share));
            if (this._squatEnd > 0f) this.Squat = this._squatEnd * (1f - share);
            if (this._stretchEnd > 0f)
            {
                this._stretch = this._stretchEnd * (1f - share);
                this.ApplyStretch(this._stretch);
            }
            this._headGaze = 0f;
            this.BraceNeck(1f - share);
        }

        private static float Cube(float value)
        {
            return value * value * value;
        }

        /// <summary>Every character part each striking arm piece touches this step is struck (once per character).</summary>
        private void ResolveHits()
        {
            if (this._settings.IsGroundPound) this.SweepHits();

            int mask = this.VictimMask();
            foreach (MonsterFollowBone bone in this._boneSet.Bones)
            {
                if (!this.IsStriking(bone) || !bone.IsConnected) continue;

                bone.Body.GetComponents(s_armColliders);
                for (int c = 0; c < s_armColliders.Count; c++)
                {
                    Collider2D shape = s_armColliders[c];
                    if (!shape || !shape.enabled || shape.isTrigger) continue;
                    int found = MonsterGeometry.OverlapShapeNonAlloc(shape, mask, ContactMargin, s_contactHits);
                    for (int h = 0; h < found; h++)
                    {
                        this.TryStrike(bone.Body, s_contactHits[h]);
                    }
                }
                s_armColliders.Clear();
            }
        }

        /// <summary>
        /// Ground pound: the body parts the striking arm pieces passed through since the last step, struck in the order
        /// the pieces reached them. Each piece is sampled every <see cref="SweepSpacing"/> along its long axis, and a
        /// circle of its width is cast from each sample's last position to its new one (CircleCastNonAlloc), earliest first.
        /// </summary>
        private void SweepHits()
        {
            MonsterFollowBone[] bones = this._boneSet.Bones;
            if ((this._sweepPrevious == null) || (this._sweepPrevious.Length != bones.Length)) this._sweepPrevious = new Vector2[bones.Length][];

            s_sweepHits.Clear();
            for (int i = 0; i < bones.Length; i++)
            {
                MonsterFollowBone bone = bones[i];
                BoxCollider2D box = (this.IsStriking(bone) && bone.IsConnected) ? bone.Part.GetComponent<BoxCollider2D>() : null;
                if (!box)
                {
                    this._sweepPrevious[i] = null;
                    continue;
                }

                this.SweepPiece(bone.Body, box, i);
            }

            s_sweepHits.Sort(s_byFraction);
            for (int i = 0; i < s_sweepHits.Count; i++)
            {
                this.TryStrike(s_sweepHits[i].Arm, s_sweepHits[i].Hit);
            }
            s_sweepHits.Clear();
        }

        private static int CompareFraction(SweepHit a, SweepHit b)
        {
            return a.Fraction.CompareTo(b.Fraction);
        }

        // One piece of SweepHits: the box's long axis (its local y) sampled, each sample cast from where it was.
        private void SweepPiece(Rigidbody2D arm, BoxCollider2D box, int boneIndex)
        {
            Transform frame = box.transform;
            Vector2 half = new Vector2(0f, box.size.y * 0.5f);
            Vector2 top = frame.TransformPoint(box.offset + half);
            Vector2 bottom = frame.TransformPoint(box.offset - half);
            float radius = box.size.x * 0.5f * Mathf.Abs(frame.lossyScale.x);
            int count = Mathf.Max(2, Mathf.CeilToInt(Vector2.Distance(top, bottom) / (SweepSpacing * this.RigScale)) + 1);
            Vector2[] previous = this._sweepPrevious[boneIndex];
            bool hasPrevious = (previous != null) && (previous.Length == count);
            if (!hasPrevious)
            {
                previous = new Vector2[count];
                this._sweepPrevious[boneIndex] = previous;
            }

            int mask = this.VictimMask();
            for (int k = 0; k < count; k++)
            {
                Vector2 point = Vector2.Lerp(top, bottom, k / (float)(count - 1));
                Vector2 move = point - previous[k];
                float distance = move.magnitude;
                if (hasPrevious && (distance > Mathf.Epsilon))
                {
                    // NonAlloc: about 28 casts per step during the strike and the hold. Its order is not relied on:
                    // every hit's fraction is kept and SweepHits sorts them.
                    int found = Physics2D.CircleCastNonAlloc(previous[k], radius, move / distance, s_castHits, distance, mask);
                    for (int h = 0; h < found; h++)
                    {
                        Collider2D collider = s_castHits[h].collider;
                        if (!collider || collider.isTrigger) continue;
                        s_sweepHits.Add(new SweepHit { Fraction = s_castHits[h].fraction, Arm = arm, Hit = collider });
                    }
                }
                previous[k] = point;
            }
        }

        private void TryStrike(Rigidbody2D arm, Collider2D contact)
        {
            if (!contact || contact.isTrigger) return;
            Rigidbody2D victimBody = contact.attachedRigidbody;
            RagdollPart part = victimBody ? victimBody.GetComponent<RagdollPart>() : null;
            if (!part || (part.Kind == PartKind.Gear)) return;

            Ragdoll owner = part.Owner;
            if (owner && this._struck.Contains(owner)) return;

            // A pound's fists and a sweep's hand pass through what they have met.
            bool passesStruck = this._settings.IsGroundPound || this._settings.IsSweep;
            // Source BodyPartHealth.CanBeHit: a part that refuses the hit (dead body, severed, 0 hp) leaves the character
            // open to another of its parts this attack; a pound's fists / a sweep's hand pass through it.
            if (!owner || !CanBeHit(part))
            {
                if (passesStruck)
                {
                    victimBody.GetComponents(s_victimColliders);
                    this.IgnoreStruck(s_victimColliders);
                }
                s_victimColliders.Clear();
                return;
            }

            // Read before the damage: a blow that kills detaches the struck part, which then no longer knows its body.
            float bodyMass = this._settings.IsLaunching ? MassOf(owner, victimBody) : 0f;
            if (passesStruck) CollidersOf(owner, victimBody, s_victimColliders);
            Vector2 origin = arm.position;
            Vector2 point = MonsterGeometry.ClosestPoint(contact, origin);
            Damage.Hit(part, this._settings.Damage, point, Vector2.zero, DamageKind.Monster);

            this._struck.Add(owner);
            if (passesStruck) this.IgnoreStruck(s_victimColliders);
            s_victimColliders.Clear();
            this.HitCount++;
            MonsterAttackEvents.RaiseLanded(this._owner, point);
            if (this._settings.IsLaunching)
            {
                Vector2 launch = this.Launch(owner, victimBody, bodyMass);
                if (this._settings.IsSweep) MonsterAttackEvents.RaiseSweepHit(this._owner, point, launch);
                return;
            }

            Vector2 motion = arm.linearVelocity;
            Vector2 direction = (motion.sqrMagnitude > 0f) ? motion.normalized : Vector2.down;
            victimBody.AddForce(direction * (this._settings.HitImpulse * ReferenceScale.Impulse), ForceMode2D.Impulse);
        }

        private static bool CanBeHit(RagdollPart part)
        {
            Ragdoll owner = part.Owner;
            if (!owner || !owner.Torso) return false;
            CharacterLife life = owner.GetComponent<CharacterLife>();
            if (life && life.IsDead) return false;
            PartHealth health = part.GetComponent<PartHealth>();
            return !health || (health.Hp > 0f);
        }

        /// <summary>
        /// Uppercut and sweep: throws the struck character up and away from the monster along
        /// <see cref="MonsterAttackSettings.LaunchAngle"/> and knocks it down. The uppercut pushes the part the fist met
        /// (the torso when a wall stands right behind); the sweep sets every piece to the same speed, so the body flies
        /// as one. A blow that kills detaches the struck part, so then the torso and the struck part each take their
        /// share of the speed the whole body (<paramref name="bodyMass"/>, weighed before the damage) would have got.
        /// </summary>
        /// <returns>The launch's direction.</returns>
        private Vector2 Launch(Ragdoll ragdoll, Rigidbody2D struck, float bodyMass)
        {
            Rigidbody2D torso = (ragdoll && ragdoll.TorsoRigidbody2D) ? ragdoll.TorsoRigidbody2D : struck;
            float side = torso.position.x - this._torso.position.x;
            float facing = Mathf.Sign(this._torso.transform.lossyScale.x);
            // A sweep throws everything it catches the way it swings.
            float away = (this._settings.IsSweep || (Mathf.Abs(side) <= 0f)) ? facing : Mathf.Sign(side);
            float radians = this._settings.LaunchAngle * Mathf.Deg2Rad;
            Vector2 impulse = new Vector2(Mathf.Cos(radians) * away, Mathf.Sin(radians)) * (this._settings.HitImpulse * ReferenceScale.Impulse);
            if (ragdoll) ragdoll.KnockDown(this._settings.KnockDownSeconds);

            if (ragdoll && this._settings.IsSweep && struck.transform.IsChildOf(ragdoll.transform))
            {
                LaunchWhole(ragdoll, impulse / Mathf.Max(bodyMass, struck.mass));
                return impulse.normalized;
            }

            if (ragdoll && !struck.transform.IsChildOf(ragdoll.transform))
            {
                Vector2 speed = impulse / Mathf.Max(bodyMass, torso.mass);
                torso.AddForce(speed * torso.mass, ForceMode2D.Impulse);
                struck.AddForce(speed * struck.mass, ForceMode2D.Impulse);
                return impulse.normalized;
            }

            Rigidbody2D pushed = this.IsWallBehind(torso.position, away) ? torso : struck;
            pushed.AddForce(impulse, ForceMode2D.Impulse);
            return impulse.normalized;
        }

        // O(parts). Once per hit, never per step.
        internal static float MassOf(Ragdoll ragdoll, Rigidbody2D struck)
        {
            if (!ragdoll) return struck.mass;

            float mass = 0f;
            IReadOnlyList<RagdollPart> parts = ragdoll.Parts;
            for (int i = 0; i < parts.Count; i++)
            {
                if (parts[i] && parts[i].Rigidbody) mass += parts[i].Rigidbody.mass;
            }
            return mass;
        }

        // O(parts). Once per hit, never per step.
        internal static void LaunchWhole(Ragdoll ragdoll, Vector2 speed)
        {
            IReadOnlyList<RagdollPart> parts = ragdoll.Parts;
            for (int i = 0; i < parts.Count; i++)
            {
                Rigidbody2D body = parts[i] ? parts[i].Rigidbody : null;
                if (body) body.linearVelocity = speed;
            }
        }

        private bool IsWallBehind(Vector2 torso, float away)
        {
            return Physics2D.Raycast(torso, new Vector2(away, 0f), this._settings.WallProbeDistance, this.WallLayers()).collider;
        }

        private int VictimMask()
        {
            if (this._victimMask >= 0) return this._victimMask;
            int mask = this._settings.VictimMask.value;
            this._victimMask = (mask != 0) ? mask : LayerMask.GetMask("RagdollPart", "EnemyPart");
            return this._victimMask;
        }
    }
}
