using System;

namespace Sandbox.Monster.Harley.Core
{
    /// <summary>The battery's numbers (Tech Spec §4, Shared). Copied from the settings by the host.</summary>
    public struct ChargeTuning
    {
        private const float DefaultMax = 1f;
        private const float DefaultRatePerSecond = 0.25f;
        private const float DefaultIdleArcRateMin = 2f;
        private const float DefaultIdleArcRateMax = 8f;

        // Keeps Fraction's division finite when a serialized max is left at zero.
        private const float SmallestMax = 0.0001f;

        public readonly float Max;
        public readonly float RatePerSecond;

        /// <summary>Ambient battery arcs per second at an empty charge.</summary>
        public readonly float IdleArcRateMin;

        /// <summary>Ambient battery arcs per second at a full charge.</summary>
        public readonly float IdleArcRateMax;

        public ChargeTuning(float max, float ratePerSecond, float idleArcRateMin, float idleArcRateMax)
        {
            this.Max = Math.Max(max, SmallestMax);
            this.RatePerSecond = Math.Max(ratePerSecond, 0f);
            this.IdleArcRateMin = Math.Max(idleArcRateMin, 0f);
            this.IdleArcRateMax = Math.Max(idleArcRateMax, 0f);
        }

        /// <summary>A fixture holding the Tech Spec §4 numbers, for Core tests. Production code builds the
        /// tuning from <c>HarleyElectricSettings</c>.</summary>
        public static ChargeTuning ForTests => new ChargeTuning(
            DefaultMax,
            DefaultRatePerSecond,
            DefaultIdleArcRateMin,
            DefaultIdleArcRateMax);
    }
}
