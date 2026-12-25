namespace Sandbox.Monster.Harley.Core
{
    /// <summary>
    /// The facts for one decision (Tech Spec §5), measured by the client's sensing and handed to
    /// <see cref="ElectricMoveSelector"/>. Every argument is optional so a caller states only what is true;
    /// <c>default</c> is "cannot act".
    /// </summary>
    /// <remarks>
    /// Names follow the project's boolean prefix rule, so the spec's <c>TargetHasLineOfSight</c> reads
    /// <see cref="HasLineOfSight"/>, <c>TargetSameLevel</c> reads <see cref="IsSameLevel"/> and
    /// <c>BittenRecently</c> reads <see cref="HasBeenBittenRecently"/>. <see cref="HasTarget"/> and
    /// <see cref="SecondsUpright"/> are additions: Pulse can fire with no target, and Pulse's availability
    /// reads the upright time. The target-specific fields mean nothing while <see cref="HasTarget"/> is false.
    /// </remarks>
    public struct ElectricSituation
    {
        public ElectricSituation(
            bool canAct = false,
            bool hasTarget = false,
            float targetDistance = 0f,
            bool hasLineOfSight = false,
            bool isSameLevel = false,
            bool isTargetDisabled = false,
            bool isTargetStunImmune = false,
            bool isTargetMovingAway = false,
            int enemiesNearSelf = 0,
            int enemiesNearTarget = 0,
            bool isSecondEnemyClosing = false,
            bool hasBeenBittenRecently = false,
            float secondsUpright = 0f)
        {
            this.CanAct = canAct;
            this.HasTarget = hasTarget;
            this.TargetDistance = targetDistance;
            this.HasLineOfSight = hasLineOfSight;
            this.IsSameLevel = isSameLevel;
            this.IsTargetDisabled = isTargetDisabled;
            this.IsTargetStunImmune = isTargetStunImmune;
            this.IsTargetMovingAway = isTargetMovingAway;
            this.EnemiesNearSelf = enemiesNearSelf;
            this.EnemiesNearTarget = enemiesNearTarget;
            this.IsSecondEnemyClosing = isSecondEnemyClosing;
            this.HasBeenBittenRecently = hasBeenBittenRecently;
            this.SecondsUpright = secondsUpright;
        }

        public bool CanAct { get; }

        public bool HasTarget { get; }

        public float TargetDistance { get; }

        /// <summary>Linecast from chest to head against the ground mask is clear.</summary>
        public bool HasLineOfSight { get; }

        /// <summary>The ground under Harley and under the target is within 0.3 u.</summary>
        public bool IsSameLevel { get; }

        /// <summary>The target is knocked down, immobilised or adrift.</summary>
        public bool IsTargetDisabled { get; }

        public bool IsTargetStunImmune { get; }

        /// <summary>Carried for the host and the tests; no selection rule reads it (see the selector's remarks).</summary>
        public bool IsTargetMovingAway { get; }

        /// <summary>Enemies within the Pulse radius of Harley.</summary>
        public int EnemiesNearSelf { get; }

        /// <summary>Enemies within the chain radius of the target, not counting the target.</summary>
        public int EnemiesNearTarget { get; }

        /// <summary>Another character within 2 u of Harley, moving toward him.</summary>
        public bool IsSecondEnemyClosing { get; }

        /// <summary>A zombie bit Harley within the bite window.</summary>
        public bool HasBeenBittenRecently { get; }

        public float SecondsUpright { get; }
    }
}
