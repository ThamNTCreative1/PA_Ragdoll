using System;

namespace Sandbox.Monster.Harley.Core
{
    /// <summary>
    /// The numbers the Core itself reads for one move: the timeline's four timed phases, the cooldown and the
    /// charge cost. Damage, stun, knockback and geometry are not here because no Core rule reads them; the
    /// client settings own those. The Active phase has no length, because the move's executor ends it.
    /// </summary>
    public struct MoveTuning
    {
        public readonly float WindUpSeconds;
        public readonly float TrembleSeconds;
        public readonly float ReleaseSeconds;
        public readonly float RecoverSeconds;
        public readonly float CooldownSeconds;
        public readonly float Cost;

        /// <summary>Negative values are clamped to zero: they come from serialized settings.</summary>
        public MoveTuning(
            float windUpSeconds,
            float trembleSeconds,
            float releaseSeconds,
            float recoverSeconds,
            float cooldownSeconds,
            float cost)
        {
            this.WindUpSeconds = Math.Max(windUpSeconds, 0f);
            this.TrembleSeconds = Math.Max(trembleSeconds, 0f);
            this.ReleaseSeconds = Math.Max(releaseSeconds, 0f);
            this.RecoverSeconds = Math.Max(recoverSeconds, 0f);
            this.CooldownSeconds = Math.Max(cooldownSeconds, 0f);
            this.Cost = Math.Max(cost, 0f);
        }
    }
}
