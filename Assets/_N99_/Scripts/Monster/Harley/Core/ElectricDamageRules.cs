using System;

namespace Sandbox.Monster.Harley.Core
{
    /// <summary>The damage arithmetic of Tech Spec §4: the Chain Arc's per-bounce falloff and the Tether's tick schedule.</summary>
    public static class ElectricDamageRules
    {
        // Absorbs float accumulation in a caller's hold timer, so a tick due at exactly 1.6 s is not lost at 1.5999999.
        private const float TickToleranceInTicks = 0.0001f;

        /// <summary>
        /// Damage of the bounce at <paramref name="bounceIndex"/> (0 is the first hit): the base damage times
        /// the falloff once per bounce, so 3 with 0.7 gives 3, 2.1, 1.47. Multiplied in a loop, not with a
        /// power function, so the result is the same on every platform. O(index), and the index is at most 2.
        /// </summary>
        public static float BounceDamage(float baseDamage, float falloff, int bounceIndex)
        {
            float damage = baseDamage;
            for (int bounce = 0; bounce < bounceIndex; bounce++)
            {
                damage *= falloff;
            }

            return damage;
        }

        /// <summary>
        /// How many Tether ticks are due after <paramref name="elapsedSeconds"/> of hold: one per
        /// <paramref name="intervalSeconds"/>, none at t = 0, and never more than the hold length covers
        /// (0.4 s ticks over a 1.6 s hold give 4). The host applies the difference from the ticks it has
        /// already applied.
        /// </summary>
        public static int TetherTicksDue(float elapsedSeconds, float intervalSeconds, float holdSeconds)
        {
            if ((intervalSeconds <= 0f) || (elapsedSeconds <= 0f))
            {
                return 0;
            }

            float counted = Math.Min(elapsedSeconds, holdSeconds);
            return (int)((counted / intervalSeconds) + TickToleranceInTicks);
        }
    }
}
