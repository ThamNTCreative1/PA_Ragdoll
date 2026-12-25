using System.Collections.Generic;
using Sandbox.Ragdoll;
using Sandbox.Zombie;
using UnityEngine;

namespace Sandbox.Monster
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// What a player's joystick did for the reference's Huggy (source MonsterBrain): this decides where the monster
    /// walks. It looks for the nearest head on its target layers (humans, plus zombies) within its detection range and
    /// walks toward it, stopping once within reach. The body only turns while standing calmly, so a human behind a
    /// walking monster first stops it, then turns it. Once the head is within
    /// <see cref="IMonsterLocomotion.AttackRange"/> ahead it starts an attack, keeps walking in through the windup, and
    /// stands still while the blow comes down. All the movement itself is the body's
    /// <see cref="IMonsterLocomotion"/> (<see cref="MonsterStance"/>).
    /// <para>
    /// The ON/OFF switch gates the hunt: ON looks for a target, walks to it and slams; OFF stands still. Playable port
    /// (spec §9.1): a placed monster is switched ON (<see cref="activeOnSpawn"/> on, and the placement calls
    /// <see cref="SetOn"/>); there is no switch button, no manual drive (cheats) and no ice / balloon hold. Targets
    /// are found through the shared <see cref="ZombieTargeting"/> registry search (humans on RagdollPart, zombies on
    /// EnemyPart).
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MonsterBrain : MonoBehaviour
    {
        // A monster that stopped within reach walks again only past this much more distance, so it does not
        // stutter between walking and standing at the edge of its reach; never past its attack range.
        private const float ResumeFactor = 1.3f;
        // A target this little behind the torso still counts as under it, so the monster backs off without turning.
        private const float BehindSlack = 0.2f;
        // Trunk tilt at which a back-off counts as climbing a wall.
        private const float BackOffTilt = 12f;
        private static readonly float BackOffUpright = Mathf.Cos(BackOffTilt * Mathf.Deg2Rad);

        private static readonly List<MonsterBrain> s_live = new List<MonsterBrain>();

        [Tooltip("Layers whose heads the hunt targets: humans (RagdollPart). Source: the zombies' sensing config.")]
        [SerializeField] private LayerMask targetLayers = 1 << 8;

        [Tooltip("How far from the torso a target's head is noticed, units (source 22).")]
        [Min(0f)]
        [SerializeField] private float detectionRange = 22f;

        [Tooltip("Layers whose heads the hunt also targets, on top of targetLayers: EnemyPart (zombies).")]
        [SerializeField] private LayerMask extraTargetLayers;

        [Tooltip("Horizontal gap to the target's head at which the monster stops walking, units.")]
        [Min(0f)]
        [SerializeField] private float reach = 1.1f;

        [Tooltip("Nearest horizontal gap to the target's head at which the monster's attack still lands, units; 0 = any. Closer than this it backs away.")]
        [Min(0f)]
        [SerializeField] private float minReach;

        [Tooltip("How far behind the torso a target's head must be before the hunt turns to it, units.")]
        [Min(0f)]
        [SerializeField] private float turnSlack = 0.8f;

        [Tooltip("Seconds after a hunt turn before the next one.")]
        [Min(0f)]
        [SerializeField] private float turnCooldown = 0.8f;

        [Tooltip("Whether a freshly placed monster starts switched ON. Playable: on (spec §9.1; the source prefabs default OFF).")]
        [SerializeField] private bool activeOnSpawn = true;

        public LayerMask TargetLayers => this.targetLayers.value | this.extraTargetLayers.value;
        private IMonsterLocomotion _locomotion;
        private IMonsterRearAttack _rearAttack;
        private MonsterHealth _health;
        private bool _isBackingOff;
        private bool _isBackOffReversed;
        private bool _isBackOffTiltLatched;
        private bool _isBackOffBlocked;
        private float _backOffSign;
        private float _turnCooldownLeft;
        private bool _isInitialized;

        /// <summary>The human or zombie targeted at the last step; null when nobody is in range.</summary>
        public Ragdoll Target { get; private set; }

        /// <summary>The ON/OFF switch: ON hunts and slams, OFF stands still. Set by <see cref="SetOn"/>.</summary>
        public bool IsOn { get; private set; }

        /// <summary>Raised when <see cref="IsOn"/> changes, with the new value.</summary>
        public event System.Action<bool> Switched;

        /// <summary>Every enabled monster brain, for <see cref="MonsterTargeting"/>.</summary>
        public static IReadOnlyList<MonsterBrain> Live => s_live;

        /// <summary>The body this brain drives; null only on a misbuilt root.</summary>
        public IMonsterLocomotion Locomotion => this._locomotion;

        public bool IsDragged => (this._locomotion != null) && this._locomotion.IsDragged;

        /// <summary>Dead or headless; a brain with no body counts as collapsed.</summary>
        public bool IsCollapsed => (this._locomotion == null) || this._locomotion.IsCollapsed;

        /// <summary>Alive and switched ON: the only state in which humans and zombies pick it as a target.</summary>
        public bool IsHostile => this.IsOn && !this.IsCollapsed && !(this.Health && this.Health.IsDead);

        /// <summary>The head's body, where a target search measures to; null once the neck is cut.</summary>
        public Rigidbody2D Head => (this._locomotion != null) ? this._locomotion.Head : null;

        /// <summary>Down on the ground, not standing.</summary>
        public bool IsFallen => (this._locomotion == null) || this._locomotion.IsFallen;

        /// <summary>
        /// Where an attacker that hurts by touch (a zombie) should go for this monster, measured from
        /// <paramref name="from"/>. Standing, the nearest piece that can still be hit; fallen, the centre of the nearer
        /// of the head and the body. False when nothing can be hit.
        /// </summary>
        public bool TryGetAimPoint(Vector2 from, out Vector2 point)
        {
            point = from;
            if (!this.Health) return false;

            MonsterPartHealth vital;
            Vector2 unused;
            if (this.IsFallen && this.Health.TryGetNearestHittablePiece(from, true, false, out vital, out unused))
            {
                point = LunaPhysicsCompat.WorldCenterOfMass(vital.Part.Body);
                return true;
            }

            MonsterPartHealth piece;
            return this.Health.TryGetNearestHittablePiece(from, false, !this.IsFallen, out piece, out point);
        }

        private MonsterHealth Health
        {
            get
            {
                if (!this._health) this._health = this.GetComponent<MonsterHealth>();
                return this._health;
            }
        }

        /// <summary>A freshly placed monster: switched to <see cref="activeOnSpawn"/>. Awake runs it; editor tests
        /// (Instantiate without Awake) call it by hand.</summary>
        public void Initialize()
        {
            this._isInitialized = true;
            if (!this.TryResolveLocomotion()) return;

            Register(this);
            this._turnCooldownLeft = 0f;
            this.SetOn(this.activeOnSpawn);
        }

        /// <summary>
        /// Flips the switch. Turning OFF drops the target, stops walking and cancels a running slam. Turning ON does
        /// not start anything by itself: the next decision looks for a target.
        /// </summary>
        public void SetOn(bool isOn)
        {
            if (this.IsOn == isOn) return;

            this.IsOn = isOn;
            if (!isOn && (this._locomotion != null)) this.Rest(this._locomotion);
            System.Action<bool> handler = this.Switched;
            if (handler != null) handler(isOn);
        }

        private void Awake()
        {
            if (!this._isInitialized) this.Initialize();
        }

        private void FixedUpdate()
        {
            this.Think();
        }

        /// <summary>One decision. Public so the editor harness can run it outside play mode.</summary>
        public void Think()
        {
            IMonsterLocomotion body = this._locomotion;
            if ((body == null) || body.IsCollapsed) return;
            if (body.IsActionLost)
            {
                this.Idle(body);
                return;
            }

            this._turnCooldownLeft = Mathf.Max(0f, this._turnCooldownLeft - Time.fixedDeltaTime);
            if (this.IsOn) this.Hunt(body);
            else body.SetWalk(false, 0f);

            if (!this.IsOn || !this.Target || !this.Target.Head) body.ClearAttackAim();
            else body.AimAttack(this.Target.Head.Rigidbody.position);
        }

        /// <summary>Finds the body on this root once. A root without one is misbuilt: the brain logs it once and
        /// switches itself off, so it never registers and never thinks.</summary>
        private bool TryResolveLocomotion()
        {
            if (this._locomotion == null) this._locomotion = this.GetComponent<IMonsterLocomotion>();
            if (this._rearAttack == null) this._rearAttack = this._locomotion as IMonsterRearAttack;
            if (this._locomotion != null) return true;

            Debug.LogError("[MonsterBrain] '" + this.name + "' has no IMonsterLocomotion; the brain is switched off.", this);
            this.enabled = false;
            return false;
        }

        private void Idle(IMonsterLocomotion body)
        {
            this.Target = null;
            body.SetWalk(false, 0f);
            body.ClearAttackAim();
        }

        private void OnEnable()
        {
            if (this._locomotion != null) Register(this);
        }

        private void OnDisable()
        {
            s_live.Remove(this);
        }

        private static void Register(MonsterBrain brain)
        {
            // Outside play mode Unity runs neither OnDisable nor OnDestroy, so a destroyed monster lingers in the list
            // until it is pruned here.
            for (int i = s_live.Count - 1; i >= 0; i--)
            {
                if (!s_live[i]) s_live.RemoveAt(i);
            }
            if (!s_live.Contains(brain)) s_live.Add(brain);
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            s_live.Clear();
        }

        private void Rest(IMonsterLocomotion body)
        {
            this.Target = null;
            this.EndBackOff();
            body.SetWalk(false, 0f);
            body.CancelAttack();
        }

        private void Hunt(IMonsterLocomotion body)
        {
            Vector2 from = body.Torso.position;
            int layers = this.targetLayers.value | this.extraTargetLayers.value;
            this.Target = ZombieTargeting.FindNearestHead(from, this.detectionRange, layers);
            if (!this.Target || !this.Target.Head)
            {
                this.EndBackOff();
                body.SetWalk(false, 0f);
                return;
            }

            float gap = this.Target.Head.Rigidbody.position.x - from.x;
            // A monster with an attack behind it (Catnap's kick and tail whip) strikes a target there instead of
            // turning to it (source).
            if (this.IsBehind(body, gap) && this.AttacksBehind())
            {
                body.SetWalk(false, 0f);
                return;
            }
            if (this.BacksOff(body, gap)) return;

            // A windup keeps closing to the full reach, so the slam lands where it was tuned to.
            float resumeAt = Mathf.Max(this.reach, Mathf.Min(this.reach * ResumeFactor, body.AttackRange));
            float stopAt = (body.IsWalking || body.IsAttacking) ? this.reach : resumeAt;
            bool isFacing = !this.IsBehind(body, gap);
            float direction = isFacing ? body.FacingSign : -body.FacingSign;
            if (!isFacing && body.CanTurn && (this._turnCooldownLeft <= 0f))
            {
                body.Face(direction);
                this._turnCooldownLeft = this.turnCooldown;
            }

            if (isFacing && (Mathf.Abs(gap) <= body.AttackRange)) body.Attack();

            var reachCheck = body as IMonsterAttackReach;
            bool tooFar = reachCheck != null && reachCheck.IsTargetBeyondReach && Mathf.Abs(gap) > this.minReach * ResumeFactor;
            if ((Mathf.Abs(gap) <= stopAt && !tooFar) || !isFacing || body.IsStriking)
            {
                body.SetWalk(false, 0f);
                return;
            }

            body.SetWalk(true, direction);
        }

        private bool AttacksBehind()
        {
            Rigidbody2D torso = this.Target.TorsoRigidbody2D;
            return (this._rearAttack != null) && torso && this._rearAttack.AttackBehind(torso.position);
        }

        /// <summary>A target past <see cref="turnSlack"/> behind the torso; nearer behind it is under the monster and
        /// counts as ahead.</summary>
        private bool IsBehind(IMonsterLocomotion body, float gap)
        {
            return (gap * body.FacingSign) < -this.turnSlack;
        }

        /// <summary>
        /// Walks the monster away from a target closer than <see cref="minReach"/>, and true while it does (source
        /// BacksOff; with minReach 0, as on both Huggy prefabs, it never runs).
        /// </summary>
        private bool BacksOff(IMonsterLocomotion body, float gap)
        {
            float distance = Mathf.Abs(gap);
            float limit = this._isBackingOff ? (this.minReach * ResumeFactor) : this.minReach;
            if (distance >= limit)
            {
                this.EndBackOff();
                return false;
            }

            if (this._isBackOffBlocked) return false;

            if (!this._isBackingOff)
            {
                bool isBehind = (gap * body.FacingSign) < -BehindSlack;
                this._backOffSign = isBehind ? body.FacingSign : -body.FacingSign;
                this._isBackingOff = true;
            }

            bool isTilted = body.Torso.transform.up.y < BackOffUpright;
            if (!isTilted)
            {
                this._isBackOffTiltLatched = false;
            }
            else if (!this._isBackOffTiltLatched)
            {
                if (this._isBackOffReversed)
                {
                    this._isBackOffBlocked = true;
                    return false;
                }

                this._backOffSign = -this._backOffSign;
                this._isBackOffReversed = true;
                this._isBackOffTiltLatched = true;
            }

            body.SetWalk(!body.IsStriking, this._backOffSign);
            return true;
        }

        private void EndBackOff()
        {
            this._isBackingOff = false;
            this._isBackOffReversed = false;
            this._isBackOffTiltLatched = false;
            this._isBackOffBlocked = false;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab setup: switched ON at spawn, targets humans (+ extra).</summary>
        public void EditorConfigure(bool onAtSpawn, LayerMask targets, LayerMask extraTargets)
        {
            this.activeOnSpawn = onAtSpawn;
            this.targetLayers = targets;
            this.extraTargetLayers = extraTargets;
        }
#endif
    }
}
