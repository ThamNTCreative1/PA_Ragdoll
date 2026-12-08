using System.Collections.Generic;
using Sandbox.Core;
using UnityEngine;

namespace Sandbox.Ragdoll
{
    /// <summary>
    /// The body layer of an actor: a 2D ragdoll made of six parts (torso, head, two hands, two feet, each a
    /// rigid segment hinge-jointed to the torso) plus any welded-on gear.
    ///
    /// Exactly the reference's body (99Night-Unity, RagdollActor): no joint motors at all. Each physics tick
    /// it does only three things:
    ///   1. rights the four body parts (torso, head, both feet) using the reference's torque
    ///      (<see cref="RagdollUprightBalancer"/>), off when dead, reset when held;
    ///   2. applies whatever impulses the pose requests on the torso / head (<see cref="RagdollPose.TorsoImpulse"/> /
    ///      <see cref="RagdollPose.HeadImpulse"/>);
    ///   3. rotates each hand toward the world angle the pose requests, with torque applied directly to the
    ///      rigidbody (<see cref="RagdollPose.AimTorqueGain"/> / <see cref="RagdollPose.AimRightTorqueGain"/>).
    /// Everything above this layer (zombie behavior, human weapon aiming) only interacts with it by writing a
    /// pose through <see cref="Apply"/>.
    ///
    /// Attached to the prefab root. Children are found by name: Torso, Head, Hand_Left, Hand_Right, Foot_Left,
    /// Foot_Right. Any other child with a Rigidbody2D is treated as gear.
    /// </summary>
    [DisallowMultipleComponent]
    public class Ragdoll : MonoBehaviour, ICharacterTick
    {
        /// <summary>The body consumes the pose the behavior layer wrote earlier this same tick.</summary>
        public int TickOrder => CharacterTickSystem.OrderBody;

        /// <summary>The three states the reference distinguishes, no more: standing (rights itself), being
        /// held by the player (RagdollActor.Dragging), and dead (upright torque off).</summary>
        public enum BodyState { Standing, Held, Limp }

        [Tooltip("All parameters live in this asset. If left empty, a default instance is created at runtime.")]
        public RagdollConfig Config;

        private RagdollConfig _defaultConfig;

        /// <summary>The parameter set currently in use: the assigned asset, or a default value when none is assigned.</summary>
        public RagdollConfig Cfg
        {
            get
            {
                if (this.Config) return this.Config;
                if (!this._defaultConfig) this._defaultConfig = ScriptableObject.CreateInstance<RagdollConfig>();
                return this._defaultConfig;
            }
        }

        /// <summary>Re-evaluated at the start of every <see cref="Tick"/>, so a <see cref="SetLimp"/> call or a new
        /// grab shows here from the next tick on. No timers: the reference has none.</summary>
        public BodyState State { get; private set; } = BodyState.Standing;

        public RagdollPose Pose { get; private set; } = RagdollPose.Stand;

        public Rigidbody2D TorsoRigidbody2D { get; private set; }
        public RagdollPart Torso { get; private set; }

        private RagdollPart _head, _handLeft, _handRight, _footLeft, _footRight;

        /// <summary>Treats a limb as "present" only when its GameObject is active in the hierarchy: a limb
        /// manually SetActive(false) is no longer simulated by Physics2D, while the backing field still holds
        /// the old reference. Reads activeInHierarchy on every access so it self-recovers the moment the
        /// GameObject is reactivated. DetachPart sets the backing field to null, so a limb that has actually
        /// been detached never becomes "present" again.</summary>
        private static RagdollPart Active(RagdollPart part) => part && part.gameObject.activeInHierarchy ? part : null;

        public RagdollPart Head => Active(this._head);
        public RagdollPart HandLeft => Active(this._handLeft);
        public RagdollPart HandRight => Active(this._handRight);
        public RagdollPart FootLeft => Active(this._footLeft);
        public RagdollPart FootRight => Active(this._footRight);
        public IReadOnlyList<RagdollPart> Parts => this._parts;

        private readonly List<RagdollPart> _parts = new List<RagdollPart>();
        private readonly RagdollUprightBalancer _uprightBalancer = new RagdollUprightBalancer();
        private bool _limp;
        private bool _rigid;
        private bool _floating;
        private bool _offBalance;
        // Seconds left of a knockdown (see KnockDown).
        private float _knockDownLeft;
        // Each hinge SetRigid locked, with the limits it had, so unlocking gives back exactly what was there.
        private readonly List<HingeJoint2D> _lockedHinges = new List<HingeJoint2D>(8);
        private readonly List<JointAngleLimits2D> _lockedLimits = new List<JointAngleLimits2D>(8);
        private readonly List<bool> _lockedUseLimits = new List<bool>(8);

        /// <summary>Every joint locked at its current angle and every muscle off (see <see cref="SetRigid"/>).</summary>
        public bool IsRigid => this._rigid;

        /// <summary>Weightless and soft, with no upright torque (see <see cref="SetFloating"/>).</summary>
        public bool IsFloating => this._floating;

        /// <summary>No upright torque while slipping (see <see cref="SetOffBalance"/>).</summary>
        public bool IsOffBalance => this._offBalance;

        /// <summary>Knocked off its feet by a blow, with no upright torque (see <see cref="KnockDown"/>).</summary>
        public bool IsKnockedDown => this._knockDownLeft > 0f;

        /// <summary>Every ragdoll currently in the scene, so a target search can walk the characters directly
        /// instead of asking the physics engine for colliders and resolving a component per hit. Exposed by
        /// index rather than as a list so no caller can mutate it, and so walking it allocates nothing.</summary>
        private static readonly List<Ragdoll> s_active = new List<Ragdoll>(32);

        public static int ActiveCount => s_active.Count;

        public static Ragdoll ActiveAt(int index) => s_active[index];

        private static void Register(Ragdoll ragdoll)
        {
            // Outside play mode Unity runs neither OnDisable nor OnDestroy, so a destroyed body lingers in
            // here until the next registration clears it out.
            for (int i = s_active.Count - 1; i >= 0; i--)
            {
                if (!s_active[i]) s_active.RemoveAt(i);
            }
            if (!s_active.Contains(ragdoll)) s_active.Add(ragdoll);
        }

        /// <summary>Drops stale entries when domain reload is disabled in Enter Play Mode options.</summary>
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => s_active.Clear();

        private Sandbox.Combat.CharacterLife _life;

        /// <summary>The body's CharacterLife, cached (null when it has none); target checks run every physics step.</summary>
        public Sandbox.Combat.CharacterLife Life
        {
            get
            {
                if (!this._life) this._life = this.GetComponent<Sandbox.Combat.CharacterLife>();
                return this._life;
            }
        }

        private void Awake() => this.Initialize();

        private void OnEnable()
        {
            Register(this);
            CharacterTickSystem.Register(this);
        }

        private void OnDisable()
        {
            s_active.Remove(this);
            CharacterTickSystem.Unregister(this);
        }

        /// <summary>Finds and labels the parts, and writes joint limits and gravityScale from the config.
        /// Idempotent; safe to call from an editor tool.</summary>
        public void Initialize()
        {
            this._parts.Clear();
            // A pooled body never comes back locked.
            this.UnlockHinges();
            this._rigid = false;
            this._floating = false;
            this._offBalance = false;
            this._knockDownLeft = 0f;

            foreach (Rigidbody2D rb in this.GetComponentsInChildren<Rigidbody2D>())
            {
                RagdollPart part = rb.GetComponent<RagdollPart>();
                if (!part) part = rb.gameObject.AddComponent<RagdollPart>();
                part.Owner = this;
                part.Rigidbody = rb;
                part.Kind = RagdollPart.KindFromName(rb.name);
                part.HingeJoint = part.IsLimb ? rb.GetComponent<HingeJoint2D>() : null;
                this.ConfigureBodyPart(part);
                this._parts.Add(part);

                switch (part.Kind)
                {
                    case PartKind.Torso:     this.TorsoRigidbody2D = rb; this.Torso = part; break;
                    case PartKind.Head:      this._head = part;      break;
                    case PartKind.HandLeft:  this._handLeft = part;  break;
                    case PartKind.HandRight: this._handRight = part; break;
                    case PartKind.FootLeft:  this._footLeft = part;  break;
                    case PartKind.FootRight: this._footRight = part; break;
                }
            }

            if (!this.TorsoRigidbody2D) Debug.LogError($"[Ragdoll] {this.name}: no child named Torso", this);
            // Also registered from OnEnable; editor tests build a body with Instantiate, which runs neither
            // Awake nor OnEnable, and they call this by hand instead.
            Register(this);
        }

        /// <summary>
        /// Pushes the config's parameter set onto a part, so the asset (and a parameter sweep in tests) can
        /// change values without touching the prefab — numbers in the prefab can never drift from the config.
        /// The reference's joint limits (RagdollActor.Join): an asymmetric [NeckAngleMin, NeckAngleMax] neck,
        /// a hard ±LegAngleLimit hip, and a free shoulder. Assigning limits makes Unity recreate the joint, so
        /// this is only called from Initialize, never every tick. Gear (weapons welded to a hand) keeps the
        /// weapon system's gravity.
        /// </summary>
        private void ConfigureBodyPart(RagdollPart part)
        {
            RagdollConfig cfg = this.Cfg;
            if (part.Kind != PartKind.Gear) part.Rigidbody.gravityScale = cfg.GravityScale;
            HingeJoint2D hinge = part.HingeJoint;
            if (!hinge) return;
            switch (part.Kind)
            {
                case PartKind.Head:
                    hinge.useLimits = true;
                    hinge.limits = new JointAngleLimits2D { min = cfg.NeckAngleMin, max = cfg.NeckAngleMax };
                    break;
                case PartKind.FootLeft:
                case PartKind.FootRight:
                    hinge.useLimits = true;
                    hinge.limits = new JointAngleLimits2D { min = -cfg.LegAngleLimit, max = cfg.LegAngleLimit };
                    break;
                case PartKind.HandLeft:
                case PartKind.HandRight:
                    hinge.useLimits = false;
                    break;
            }
        }

        /// <summary>Sets the control command for the body over the upcoming ticks. Total replacement: fully overrides the previous pose.</summary>
        public void Apply(RagdollPose pose) => this.Pose = pose;

        /// <summary>
        /// Injects a random torque into each limb, exactly once, right after the body is created — the
        /// reference does this in RagdollActor.Spawn so a character that just appeared twitches its limbs
        /// slightly. Same limb order and same conversion as the reference (an integer in
        /// [-SpawnLimbTorque, SpawnLimbTorque) then -value × Deg2Rad). Takes a seed so one spawn is
        /// reproducible; called from the SPAWN site rather than Awake, because editor tests build the
        /// character from this same prefab and need reproducible measurements.
        /// </summary>
        public void ApplySpawnTorques(int seed)
        {
            float amplitude = this.Cfg.SpawnLimbTorque;
            if (amplitude <= 0f) return;
            var random = new System.Random(seed);
            foreach (RagdollPart limb in new[] { this.HandLeft, this.HandRight, this.FootLeft, this.FootRight })
            {
                float value = (float)System.Math.Floor(random.NextDouble() * (amplitude * 2f) - amplitude);
                if (limb) limb.Rigidbody.AddTorque(-value * Mathf.Deg2Rad);
            }
        }

        /// <summary>Turn off all muscles (dead) or turn everything back on.</summary>
        public void SetLimp(bool limp) => this._limp = limp;

        /// <summary>
        /// Locks the body solid, or lets it go again — the Ice Gun's Frozen state (GDD Mechanic IX 3.2).
        /// Locked: every hinge is pinned at the angle it has now, and the upright torque, the pose's impulses
        /// and the hand aim all stop, while gravity, collisions, a drag and an explosion still move the whole
        /// block. Released: every hinge gets back the limits it had when it locked, and the upright gain restarts
        /// from zero so the body gets up gradually, the way it does after the player lets go of it. Assigning limits makes Unity
        /// recreate the joint, which is why this runs on the transition only, never per tick.
        /// </summary>
        public void SetRigid(bool rigid)
        {
            if (rigid == this._rigid) return;
            this._rigid = rigid;

            if (!rigid)
            {
                this.UnlockHinges();
                this._uprightBalancer.Reset();
                return;
            }

            for (int i = 0; i < this._parts.Count; i++)
            {
                HingeJoint2D hinge = this._parts[i] ? this._parts[i].HingeJoint : null;
                if (!hinge) continue;

                this._lockedHinges.Add(hinge);
                this._lockedLimits.Add(hinge.limits);
                this._lockedUseLimits.Add(hinge.useLimits);
                float angle = hinge.jointAngle;
                hinge.limits = new JointAngleLimits2D { min = angle, max = angle };
                hinge.useLimits = true;
            }
        }

        /// <summary>
        /// Stops the body righting itself, or lets it again — the Ballooning Staff's float (GDD Mechanic XI 4.2).
        /// The joints, the hand aim and the pose's impulses are untouched; only the upright torque is off, so a
        /// floating body tumbles as it is pushed. Released, the upright gain restarts from zero so the body gets
        /// up gradually, the way it does after the player lets go of it. Gravity is the caller's to change.
        /// </summary>
        public void SetFloating(bool floating)
        {
            if (floating == this._floating) return;
            this._floating = floating;
            if (!floating) this._uprightBalancer.Reset();
        }

        /// <summary>
        /// Stops the body righting itself, or lets it again — the Banana Peel's slip (GDD Mechanic XIII 3). The
        /// same upright switch as <see cref="SetFloating"/>, kept as its own flag so a float and a slip that overlap
        /// never end each other. Released, the upright gain restarts from zero so the body gets up gradually.
        /// </summary>
        public void SetOffBalance(bool offBalance)
        {
            if (offBalance == this._offBalance) return;
            this._offBalance = offBalance;
            if (!offBalance) this._uprightBalancer.Reset();
        }

        /// <summary>
        /// Stops the body righting itself for <paramref name="seconds"/>, so a blow that throws it tumbles it to the
        /// ground instead of landing it on its feet (Huggy Wuggy Monster's uppercut, GD 2026-11-30). The clock runs
        /// in <see cref="Tick"/> and belongs to the body, so knockdowns from several attackers overlap rather than
        /// end each other: a new one only ever extends the time left. Over, the upright gain restarts from zero so
        /// the body gets up gradually.
        /// </summary>
        public void KnockDown(float seconds)
        {
            this._knockDownLeft = Mathf.Max(this._knockDownLeft, seconds);
        }

        // A hinge destroyed while locked (a limb lost on death) is skipped; the rest get their own limits back.
        private void UnlockHinges()
        {
            for (int i = 0; i < this._lockedHinges.Count; i++)
            {
                HingeJoint2D hinge = this._lockedHinges[i];
                if (!hinge) continue;

                hinge.limits = this._lockedLimits[i];
                hinge.useLimits = this._lockedUseLimits[i];
            }

            this._lockedHinges.Clear();
            this._lockedLimits.Clear();
            this._lockedUseLimits.Clear();
        }

        /// <summary>
        /// Detaches a part (hand/foot/head/gear) from the body: removes its joints, takes it out of the
        /// hierarchy and every control list, then returns that part's GameObject for the caller to handle
        /// (dropping, fading, destroying...). Cannot detach the torso. Never call this from inside Tick
        /// (which is iterating _parts).
        /// </summary>
        public GameObject DetachPart(RagdollPart part)
        {
            if (!part || part.Owner != this || part.Kind == PartKind.Torso) return null;

            // Remove every joint on this part itself (the hinge to the torso, or the gear's FixedJoint).
            foreach (Joint2D joint in part.GetComponents<Joint2D>()) DestroyJoint(joint);
            // Gear welded to this part (e.g. a weapon welded to a hand) must come off with it, otherwise
            // FixedJoint2D would pull the detached part back toward the body.
            foreach (RagdollPart other in this._parts)
            {
                if (other == part || other.Kind != PartKind.Gear) continue;
                foreach (AnchoredJoint2D joint in other.GetComponents<AnchoredJoint2D>())
                    if (joint.connectedBody == part.Rigidbody) DestroyJoint(joint);
            }

            part.HingeJoint = null;
            part.Owner = null;
            this._parts.Remove(part);

            switch (part.Kind)
            {
                case PartKind.Head:      this._head = null;      break;
                case PartKind.HandLeft:  this._handLeft = null;  break;
                case PartKind.HandRight: this._handRight = null; break;
                case PartKind.FootLeft:  this._footLeft = null;  break;
                case PartKind.FootRight: this._footRight = null; break;
            }

            part.transform.SetParent(null, true);
            return part.gameObject;
        }

        private static void DestroyJoint(Joint2D joint)
        {
            joint.enabled = false;
            if (Application.isPlaying) Destroy(joint); else DestroyImmediate(joint);
        }

        public bool AnyGrabbed
        {
            get
            {
                foreach (RagdollPart p in this._parts) if (p.IsGrabbed) return true;
                return false;
            }
        }

        /// <summary>The torso's tilt from vertical, in signed degrees. Positive = the upper body leans toward -x.</summary>
        public float Tilt => this.TorsoRigidbody2D ? Mathf.DeltaAngle(0f, this.TorsoRigidbody2D.rotation) : 0f;

        /// <summary>One control step. Driven by CharacterTickSystem in play mode; editor tests call it
        /// directly and run Physics2D.Simulate themselves.</summary>
        public void Tick(float dt)
        {
            if (!this.TorsoRigidbody2D) return;

            bool anyGrabbed = this.AnyGrabbed;
            this.State = this._limp ? BodyState.Limp
                : anyGrabbed ? BodyState.Held
                : BodyState.Standing;
            // A rigid (frozen) body is alive but drives no muscle at all, the same as a corpse here.
            bool alive = (this.State != BodyState.Limp) && !this._rigid;
            RagdollPose pose = this.Pose;

            if (!this._rigid && (pose.TorsoImpulse.sqrMagnitude > RagdollPose.ImpulseEpsilonSqr))
                this.TorsoRigidbody2D.AddForce(pose.TorsoImpulse, ForceMode2D.Impulse);
            if (!this._rigid && (pose.HeadImpulse.sqrMagnitude > RagdollPose.ImpulseEpsilonSqr) && this.Head)
                this.Head.Rigidbody.AddForce(pose.HeadImpulse, ForceMode2D.Impulse);

            this.CountKnockDown(dt);

            // Upright behavior per the reference: a torque on EACH body part pulling toward world angle 0,
            // with a shared gain that ramps up and resets whenever the body is held. This is also the getting-up mechanism.
            bool isUpright = alive && !this._floating && !this._offBalance && !this.IsKnockedDown;
            this._uprightBalancer.Drive(this._parts, dt, this.Cfg, anyGrabbed, isUpright,
                this.IsResting(anyGrabbed, pose));

            // The reference's hand rotation command: torque proportional to the error, applied directly to
            // the hand. Same path as the upright torque, so it turns off at the same time — a corpse doesn't raise its hands.
            if (alive)
            {
                AimHand(this.HandLeft, pose.AimWorldAngle, pose.AimTorqueGain);
                AimHand(this.HandRight, pose.AimRightWorldAngle, pose.AimRightTorqueGain);
            }
        }

        private void CountKnockDown(float dt)
        {
            if (!this.IsKnockedDown) return;

            this._knockDownLeft = Mathf.Max(0f, this._knockDownLeft - dt);
            if (!this.IsKnockedDown) this._uprightBalancer.Reset();
        }

        /// <summary>Asleep in Box2D, upright, and given nothing to do: the one state in which the upright torque is
        /// skipped. The parts share one island through their joints, so the torso's sleep is the whole body's.</summary>
        private bool IsResting(bool anyGrabbed, RagdollPose pose)
        {
            if (anyGrabbed || !pose.IsIdle) return false;
            if (!LunaPhysicsCompat.IsResting(this.TorsoRigidbody2D)) return false;
            return Mathf.Abs(this.Tilt) <= this.Cfg.SleepTiltTolerance;
        }

        /// <summary>Exactly one line from the reference (ReferenceEnemySystem.AimHand / ReferenceWeapon.ProcessMeleeAim):
        /// <c>AddTorque(DeltaAngle(rb.rotation, desired) × gain × Deg2Rad)</c>.</summary>
        private static void AimHand(RagdollPart hand, float worldAngle, float gain)
        {
            if (gain <= 0f || !hand) return;
            float error = Mathf.DeltaAngle(hand.Rigidbody.rotation, worldAngle);
            hand.Rigidbody.AddTorque(error * gain * Mathf.Deg2Rad);
        }
    }
}
