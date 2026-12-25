
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// A monster's fire breath (Yarnaby, GD 2026-12-07): the mouth that opens for it and the decision to breathe. The
    /// flame itself is a <see cref="FlameJet"/>, the flamethrower's stream under <see cref="FlameSystem"/>; this only
    /// asks it for flame and poses the mouth. The body that carries the head (<see cref="CatnapStance"/>) ticks it once
    /// per physics step and turns the head onto <see cref="TryGetAim"/>.
    /// <list type="bullet">
    /// <item><b>Mouth:</b> shut by default. It opens only while a target is in reach of the flame, ahead and within the
    /// head's pitch, and shuts again once there is none: the target dead, gone or out of reach (GD rulings 8 and 9). It
    /// stays open through the rest between two bursts.</item>
    /// <item><b>Pose:</b> one number, <see cref="Openness"/>, 0 shut to 1 open. Shut, the jaws are turned in behind the
    /// face and the gun is drawn back inside (GD: state 1 is assembled from the state-2 sprites); they are sprites
    /// only, with no body or collider.</item>
    /// <item><b>Flame:</b> asked for every step the mouth is fully open, the target still in reach and the muzzle
    /// turned onto it; the jet's own clock makes the 2 s burst and the 1 s rest.</item>
    /// </list>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MonsterFireBreath : MonoBehaviour
    {
        // A held target keeps the mouth open this much past the limits that opened it, so one at the edge does not
        // open and shut it every step.
        private const float HeldPitchSlack = 5f;
        private const float MinSeconds = 0.01f;

        [SerializeField] private FlameJet jet;

        [Tooltip("The jaws, each a sprite pivoted on its hinge, and the gun; children of the head, drawn open.")]
        [SerializeField] private Transform upperJaw;
        [SerializeField] private Transform lowerJaw;
        [SerializeField] private Transform gun;

        [Tooltip("The jaws' turn from the drawn open pose to shut, degrees (counter-clockwise facing right).")]
        [SerializeField] private float upperJawShutAngle = -70f;
        [SerializeField] private float lowerJawShutAngle = 80f;

        [Tooltip("How far the gun is drawn back inside the head when shut, the head's space, units.")]
        [SerializeField] private Vector2 gunShutOffset = new Vector2(-0.52f, -0.04f);

        [Tooltip("Seconds the mouth takes to open, and to shut.")]
        [Min(MinSeconds)]
        [SerializeField] private float openSeconds = 0.35f;
        [Min(MinSeconds)]
        [SerializeField] private float shutSeconds = 0.45f;

        [Tooltip("A target opens the mouth within this share of the flame's reach from the muzzle; once open it holds to the full reach.")]
        [Range(0.1f, 1f)]
        [SerializeField] private float openReachShare = 0.9f;

        [Tooltip("How far the head pitches down and up from level to aim, degrees. A target past it is out of reach.")]
        [Min(0f)]
        [SerializeField] private float maxPitchDown = 50f;
        [Min(0f)]
        [SerializeField] private float maxPitchUp = 25f;

        [Tooltip("The muzzle must point within this of the target before flame is asked for, degrees.")]
        [Min(0f)]
        [SerializeField] private float aimTolerance = 12f;

        [Tooltip("A target nearer than this ahead of the muzzle, units, is under the head: out of reach.")]
        [Min(0f)]
        [SerializeField] private float minAhead = 0.4f;

        [Tooltip("Horizontal gap from the body to the target's head within which the brain calls for the attack, units: the muzzle's lead plus the flame's reach.")]
        [Min(0f)]
        [SerializeField] private float attackRange = 7f;

        private Quaternion _upperOpen;
        private Quaternion _lowerOpen;
        private Vector3 _gunOpen;
        private bool _isPoseRead;
        private Vector2 _aim;

        /// <summary>0 shut, 1 open.</summary>
        public float Openness { get; private set; }

        /// <summary>A target is in reach this step: the mouth is opening or open, and the head aims at it.</summary>
        public bool IsHoldingTarget { get; private set; }

        public bool IsSpraying => this.jet && this.jet.IsSpraying;

        public float AttackRange => this.attackRange;

        public float MaxPitchDown => this.maxPitchDown;

        public float MaxPitchUp => this.maxPitchUp;

        /// <summary>The muzzle's position and the way it points, for the body that turns the head.</summary>
        public Vector2 MuzzlePosition => this.jet ? this.jet.MuzzlePosition : (Vector2)this.transform.position;

        public Vector2 MuzzleAxis => this.jet ? this.jet.MuzzleAxis : Vector2.right;

        /// <summary>The point the head should turn the muzzle onto; false with no target in reach.</summary>
        public bool TryGetAim(out Vector2 point)
        {
            point = this._aim;
            return this.IsHoldingTarget;
        }

        /// <summary>A freshly spawned monster: mouth shut, no burst, the flame credited to this monster.</summary>
        public void ResetState()
        {
            this.ReadOpenPose();
            this.IsHoldingTarget = false;
            this.Openness = 0f;
            this.ApplyPose();
            if (!this.jet) return;

            this.jet.ResetBurst();
        }

        /// <summary>
        /// One physics step, from the body. <paramref name="canAct"/>: standing on its own feet and free to attack;
        /// <paramref name="hasTarget"/> and <paramref name="target"/>: the brain's target this step (its head);
        /// <paramref name="facing"/>: +1 right, -1 left.
        /// </summary>
        public void Tick(float dt, bool canAct, bool hasTarget, Vector2 target, float facing)
        {
            this.ReadOpenPose();
            this.IsHoldingTarget = canAct && hasTarget && this.jet && this.IsInReach(target, facing);
            if (this.IsHoldingTarget) this._aim = target;

            float step = dt / (this.IsHoldingTarget ? this.openSeconds : this.shutSeconds);
            this.Openness = Mathf.MoveTowards(this.Openness, this.IsHoldingTarget ? 1f : 0f, step);
            this.ApplyPose();

            if (this.IsHoldingTarget && (this.Openness >= 1f) && this.IsOnTarget(target)) this.jet.RequestSpray();
        }

        /// <summary>Frozen solid: no flame, and the mouth stays as it is.</summary>
        public void Hold()
        {
            this.IsHoldingTarget = false;
        }

        // Ahead of the muzzle, within the flame's reach from it, and within the pitch the head can turn to.
        private bool IsInReach(Vector2 target, float facing)
        {
            Vector2 offset = target - this.jet.MuzzlePosition;
            float ahead = offset.x * facing;
            if (ahead < this.minAhead) return false;

            bool isHeld = this.Openness > 0f;
            float reach = this.jet.Reach * (isHeld ? 1f : this.openReachShare);
            if (offset.sqrMagnitude > (reach * reach)) return false;

            float slack = isHeld ? HeldPitchSlack : 0f;
            float pitch = Mathf.Atan2(offset.y, ahead) * Mathf.Rad2Deg;
            return (pitch >= -(this.maxPitchDown + slack)) && (pitch <= (this.maxPitchUp + slack));
        }

        private bool IsOnTarget(Vector2 target)
        {
            Vector2 offset = target - this.jet.MuzzlePosition;
            return Vector2.Angle(this.jet.MuzzleAxis, offset) <= this.aimTolerance;
        }

        private void ReadOpenPose()
        {
            if (this._isPoseRead) return;

            this._isPoseRead = true;
            if (this.upperJaw) this._upperOpen = this.upperJaw.localRotation;
            if (this.lowerJaw) this._lowerOpen = this.lowerJaw.localRotation;
            if (this.gun) this._gunOpen = this.gun.localPosition;
        }

        private void ApplyPose()
        {
            // Eased, so the jaws start and settle gently.
            float shut = 1f - Mathf.SmoothStep(0f, 1f, this.Openness);
            if (this.upperJaw) this.upperJaw.localRotation = this._upperOpen * Quaternion.Euler(0f, 0f, this.upperJawShutAngle * shut);
            if (this.lowerJaw) this.lowerJaw.localRotation = this._lowerOpen * Quaternion.Euler(0f, 0f, this.lowerJawShutAngle * shut);
            if (this.gun) this.gun.localPosition = this._gunOpen + ((Vector3)this.gunShutOffset * shut);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder, with the mouth in its drawn open pose.</summary>
        public void EditorConfigure(FlameJet flameJet, Transform upper, Transform lower, Transform mouthGun, float range)
        {
            this.jet = flameJet;
            this.upperJaw = upper;
            this.lowerJaw = lower;
            this.gun = mouthGun;
            this.attackRange = range;
        }
#endif
    }
}
