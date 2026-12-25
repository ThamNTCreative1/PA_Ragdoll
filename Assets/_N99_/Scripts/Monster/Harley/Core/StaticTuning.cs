using System;

namespace Sandbox.Monster.Harley.Core
{
    /// <summary>The one Static Body number a Core rule reads: the per-target cooldown. The zap's damage, stun
    /// and knockback are client settings.</summary>
    public struct StaticTuning
    {
        private const float DefaultTargetCooldownSeconds = 1f;

        public readonly float TargetCooldownSeconds;

        public StaticTuning(float targetCooldownSeconds)
        {
            this.TargetCooldownSeconds = Math.Max(targetCooldownSeconds, 0f);
        }

        /// <summary>A fixture holding the Tech Spec §4 number, for Core tests. Production code builds the
        /// tuning from <c>HarleyElectricSettings</c>.</summary>
        public static StaticTuning ForTests => new StaticTuning(DefaultTargetCooldownSeconds);
    }
}
