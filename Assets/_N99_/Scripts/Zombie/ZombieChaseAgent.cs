using Sandbox.Character;
using Sandbox.Combat;
using Sandbox.Core;
using Sandbox.Monster;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Zombie
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// Zombie behaviour (source ZombieChaseAgent = ReferenceEnemySystem.DriveEnemy + ReferenceEnemyDriver). Every
    /// physics tick, if the head is alive and the torso still exists:
    ///   1. advance the attack clock (<see cref="ZombieAttackClock"/>): a +/-15 triangle wave, 0.4 s half-period,
    ///      starting at -15 the instant the first target is seen and never stopping afterward;
    ///   2. find the nearest human HEAD within 25 u of its own head (<see cref="ZombieTargeting"/>);
    ///   3. if there is one: push the HEAD toward it with force DamageValue / 2 (scaled), face it, pull the TORSO
    ///      toward it with a constant 5.55 N, aim BOTH hands at it with torque gain 30 and offset +/-DamageValue, and
    ///      while the torso touches the ground (Tile layer) hop with 18.5 N s every 1 s (<see cref="ZombieJumpObserver"/>).
    /// Every force goes through <see cref="RagdollPose"/>; <see cref="CharacterTickSystem"/> runs this at
    /// <see cref="CharacterTickSystem.OrderPose"/>, ahead of the Ragdoll, which consumes the pose in the same tick.
    ///
    /// Port notes: the source's three config assets are inlined as fields with the source asset values
    /// (Settings/Zombie/ZombieArm, ZombieGait, ZombieSensing). the Rigidbody2D touching-layers query (missing in Luna) is
    /// replaced by the torso's <see cref="ZombiePartContact"/> Enter/Exit list. Dead (CharacterLife.IsDead), limp
    /// or frozen (Ragdoll.IsRigid, Ice Gun) zombies neither chase nor swing. Monster targets come with the monster
    /// task: a live, switched-ON monster nearer than the nearest human is chased instead (source FindTargetHead /
    /// AimPointOf, through <see cref="MonsterTargeting"/>). Not ported: the source's PullShare pounding of a fallen monster.
    /// </summary>
    [DisallowMultipleComponent]
    [RequireComponent(typeof(Ragdoll))]
    public class ZombieChaseAgent : MonoBehaviour, ICharacterTick, ICharacterSpawnReset
    {
        [Header("Sensing (source ZombieSensing.asset)")]
        [Tooltip("Layer(s) a target head must be on. RagdollPart (8) = human.")]
        public LayerMask TargetLayerMask = 1 << 8;
        [Tooltip("Head-to-head detection range (reference 2500 px = 25 u).")]
        public float DetectionRange = 25f;

        [Header("Arm (source ZombieArm.asset)")]
        [Min(0.001f)] public float AttackHalfPeriod = 0.4f;
        public float AttackSwing = 15f;
        public float HandAimGain = 30f;
        [Tooltip("Head push at the wave peak (reference 7.5 x ReferenceScale.Force).")]
        public float HeadShoveForce = 13.874f;

        [Header("Gait (source ZombieGait.asset)")]
        [Tooltip("Constant torso pull (reference 3 x ReferenceScale.Force).")]
        public float GlideForce = 5.55f;
        [Tooltip("Hop impulse while the torso touches the jump surface (reference 10 x ReferenceScale.Impulse).")]
        public float JumpImpulse = 18.499f;
        [Min(0f)] public float JumpCooldown = 1f;
        [Tooltip("Surface the torso must touch to hop: the Tile layer (floor and placed tiles).")]
        public LayerMask JumpSurfaceMask = 1 << 11;

        private Ragdoll _ragdoll;
        private CharacterLife _life;
        private ZombiePartContact _torsoContact;
        private readonly ZombieAttackClock _attack = new ZombieAttackClock();
        private readonly ZombieJumpObserver _jump = new ZombieJumpObserver();

        /// <summary>Writes the pose the Ragdoll consumes later in this same tick.</summary>
        public int TickOrder => CharacterTickSystem.OrderPose;

        /// <summary>The human targeted at the last tick; null when nobody is in range or a monster is targeted.</summary>
        public Ragdoll Target { get; private set; }
        /// <summary>The monster (alive and ON) targeted at the last tick; null when a human or nobody is targeted.</summary>
        public MonsterBrain TargetMonster { get; private set; }
        public bool Attacking => this._attack.Attacking;
        public float DamageValue => this._attack.DamageValue;
        /// <summary>Torso pull force applied at the last tick. Diagnostics.</summary>
        public Vector2 LastGlideForce { get; private set; }
        /// <summary>Hops so far. Diagnostics / tests.</summary>
        public int JumpCount { get; private set; }

        private void Awake() => this.Initialize();

        private void OnEnable() => CharacterTickSystem.Register(this);

        private void OnDisable() => CharacterTickSystem.Unregister(this);

        public void Initialize()
        {
            this._ragdoll = this.GetComponent<Ragdoll>();
            this._life = this.GetComponent<CharacterLife>();
            this._torsoContact = this._ragdoll && this._ragdoll.Torso ? this._ragdoll.Torso.GetComponent<ZombiePartContact>() : null;
            this._attack.Reset();
            this._jump.Reset();
            this.JumpCount = 0;
            this.Target = null;
            this.LastGlideForce = Vector2.zero;
        }

        /// <summary>One decision step, in DriveEnemy's order. Public so editor tests can run it without play mode.</summary>
        public void Tick(float dt)
        {
            if (!this._ragdoll) this.Initialize();
            if (!this._ragdoll) return;
            RagdollPose pose = RagdollPose.Stand;
            this.LastGlideForce = Vector2.zero;
            this.Target = null;
            this.TargetMonster = null;

            RagdollPart head = this._ragdoll.Head;
            RagdollPart torso = this._ragdoll.Torso;
            // Reference: !Alive(ZHead) || !ZBody -> return, before the attack clock advances. Frozen: nothing at all.
            bool alive = head && torso && !(this._life && this._life.IsDead)
                         && this._ragdoll.State != Ragdoll.BodyState.Limp && !this._ragdoll.IsRigid;
            if (!alive)
            {
                this._ragdoll.Apply(pose);
                return;
            }

            this._attack.Advance(dt, this.AttackSwing, this.AttackHalfPeriod);
            this._jump.Advance(dt);

            Vector2 headPos = head.Rigidbody.position;
            Ragdoll human = ZombieTargeting.FindNearestHead(headPos, this.DetectionRange, this.TargetLayerMask.value);
            RagdollPart humanHead = human ? human.Head : null;
            // Source FindTargetHead: a live, switched-ON monster whose head is nearer than the nearest human wins
            // (GDD Mechanic XIX §6); a tie goes to the monster.
            float monsterRange = humanHead ? Vector2.Distance(headPos, humanHead.Rigidbody.position) : this.DetectionRange;
            Rigidbody2D monsterHead;
            MonsterBrain monster = MonsterTargeting.FindNearestHostile(headPos, monsterRange, 0, out monsterHead);
            this.TargetMonster = monster;
            bool hasTarget = monster ? (bool)monsterHead : (bool)humanHead;
            if (hasTarget && !this._attack.Attacking) this._attack.Begin(this.AttackSwing);

            if (hasTarget)
            {
                this.Target = monster ? null : human;
                Vector2 targetPos = monster ? AimPointOf(monster, monsterHead, headPos) : humanHead.Rigidbody.position;
                float damage = this._attack.DamageValue;

                // ApplyHeadForce: the bobbing lunge.
                Vector2 toHead = targetPos - headPos;
                if (toHead.sqrMagnitude > 0.000001f && this.AttackSwing != 0f)
                    pose.HeadImpulse = toHead.normalized * (damage / this.AttackSwing) * this.HeadShoveForce * dt;

                // MirrorEnemy: face toward the target.
                CharacterMirror.FaceToward(this._ragdoll, headPos.x, targetPos.x);

                // ApplyTorsoAndHands: constant torso pull, both hands aimed with offset +/-DamageValue.
                Vector2 toBody = targetPos - torso.Rigidbody.position;
                if (toBody.sqrMagnitude > 0.000001f)
                {
                    this.LastGlideForce = toBody.normalized * this.GlideForce;
                    pose.TorsoImpulse = this.LastGlideForce * dt;
                }
                RagdollPart handRight = this._ragdoll.HandRight;
                if (handRight)
                {
                    pose.AimRightWorldAngle = HandAimAngle(handRight, targetPos, +damage);
                    pose.AimRightTorqueGain = this.HandAimGain;
                }
                RagdollPart handLeft = this._ragdoll.HandLeft;
                if (handLeft)
                {
                    pose.AimWorldAngle = HandAimAngle(handLeft, targetPos, -damage);
                    pose.AimTorqueGain = this.HandAimGain;
                }

                // ObserveJump: touching the jump surface -> hop, at most once per JumpCooldown.
                if (this._jump.Ready)
                {
                    bool touching = this.TorsoTouches(this.JumpSurfaceMask.value);
                    if (this._jump.ShouldJump(touching, targetPos.x != headPos.x, this.JumpCooldown))
                    {
                        pose.TorsoImpulse += Vector2.up * this.JumpImpulse;
                        this.JumpCount++;
                    }
                }
            }

            this._ragdoll.Apply(pose);
        }

        /// <summary>Source AimPointOf: a monster is aimed at where its brain names (the nearest piece while it stands,
        /// its head or body once down), not at its head, which stands far above a zombie's.</summary>
        private static Vector2 AimPointOf(MonsterBrain monster, Rigidbody2D head, Vector2 from)
        {
            Vector2 point;
            return monster.TryGetAimPoint(from, out point) ? point : head.position;
        }

        private bool TorsoTouches(int mask)
        {
            if (!this._torsoContact && this._ragdoll.Torso) this._torsoContact = this._ragdoll.Torso.GetComponent<ZombiePartContact>();
            return this._torsoContact && this._torsoContact.TouchesLayers(mask);
        }

        /// <summary>ReferenceEnemyDriver.AimHand: direction hand -> target, +90 (a hand at rotation 0 hangs down), plus
        /// the attack wave's offset.</summary>
        private static float HandAimAngle(RagdollPart hand, Vector2 targetPos, float offset)
        {
            Vector2 d = targetPos - hand.Rigidbody.position;
            return Mathf.Atan2(d.y, d.x) * Mathf.Rad2Deg + 90f + offset;
        }
    }
}
