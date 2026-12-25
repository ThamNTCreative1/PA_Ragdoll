using System;

namespace Sandbox.Monster.Harley.Core
{
    /// <summary>
    /// Everything one decision reads that is a number: each move's <see cref="MoveTuning"/>, the global
    /// cooldown, the upright requirement, and the selection thresholds of Tech Spec §5. Holding the four
    /// move tunings here keeps a single source for costs and cooldowns, which both the selector and
    /// <see cref="ElectricCooldowns"/> read. The host builds one from <c>HarleyElectricSettings</c>, the only
    /// production source of these numbers. <see cref="ForTests"/> is a fixture, not a second source.
    /// <see cref="ElectricCooldowns"/> copies its durations at construction, so after a change the host
    /// creates a new one.
    /// </summary>
    public struct SelectorTuning
    {
        private const float DefaultGlobalCooldownSeconds = 1f;
        private const float DefaultMinSecondsUpright = 0.5f;
        private const int DefaultPulseEnemyCount = 2;
        private const int DefaultSkyStrikeClusterCount = 2;
        private const float DefaultSkyStrikeFarDistance = 3.5f;
        private const float DefaultSkyStrikeMaxDistance = 4f;
        private const float DefaultPulseMinCharge = 0.6f;

        public readonly MoveTuning ChainArc;
        public readonly MoveTuning Pulse;
        public readonly MoveTuning Tether;
        public readonly MoveTuning SkyStrike;

        /// <summary>Started by every move that begins; no move is ready while it runs.</summary>
        public readonly float GlobalCooldownSeconds;

        /// <summary>Pulse needs the stance to have stood this long.</summary>
        public readonly float MinSecondsUpright;

        public readonly DistanceBand ChainArcRange;
        public readonly DistanceBand TetherRange;

        /// <summary>Sky Strike is chosen for a target at or beyond this distance.</summary>
        public readonly float SkyStrikeFarDistance;

        /// <summary>Sky Strike's cast range: no target farther than this is ever selected for it.</summary>
        public readonly float SkyStrikeMaxDistance;

        /// <summary>The charge Pulse needs to begin, separate from its cost (Tech Spec §4 lists both).</summary>
        public readonly float PulseMinCharge;

        /// <summary>Enemies near Harley that trigger Pulse.</summary>
        public readonly int PulseEnemyCount;

        /// <summary>Other enemies near the target (not counting the target) that make Sky Strike the answer.</summary>
        public readonly int SkyStrikeClusterCount;

        public SelectorTuning(
            MoveTuning chainArc,
            MoveTuning pulse,
            MoveTuning tether,
            MoveTuning skyStrike,
            float globalCooldownSeconds,
            float minSecondsUpright,
            DistanceBand chainArcRange,
            DistanceBand tetherRange,
            float skyStrikeFarDistance,
            float skyStrikeMaxDistance,
            int pulseEnemyCount,
            int skyStrikeClusterCount,
            float pulseMinCharge)
        {
            this.ChainArc = chainArc;
            this.Pulse = pulse;
            this.Tether = tether;
            this.SkyStrike = skyStrike;
            this.GlobalCooldownSeconds = Math.Max(globalCooldownSeconds, 0f);
            this.MinSecondsUpright = Math.Max(minSecondsUpright, 0f);
            this.ChainArcRange = chainArcRange;
            this.TetherRange = tetherRange;
            this.SkyStrikeFarDistance = skyStrikeFarDistance;
            this.SkyStrikeMaxDistance = skyStrikeMaxDistance;
            this.PulseMinCharge = Math.Max(pulseMinCharge, 0f);
            this.PulseEnemyCount = Math.Max(pulseEnemyCount, 1);
            this.SkyStrikeClusterCount = Math.Max(skyStrikeClusterCount, 1);
        }

        /// <summary>A fixture holding the Tech Spec §4 numbers, for Core tests. Production code builds the
        /// tuning from <c>HarleyElectricSettings</c> and never reads this.</summary>
        public static SelectorTuning ForTests => new SelectorTuning(
            chainArc: new MoveTuning(0.50f, 0.17f, 0.05f, 1.0f, 3f, 0.6f),
            pulse: new MoveTuning(0.50f, 0.22f, 0.05f, 0.9f, 6f, 0.6f),
            tether: new MoveTuning(0.40f, 0f, 0.05f, 0.5f, 5f, 0.6f),
            skyStrike: new MoveTuning(0.45f, 0.13f, 0.07f, 0.8f, 7f, 0.8f),
            globalCooldownSeconds: DefaultGlobalCooldownSeconds,
            minSecondsUpright: DefaultMinSecondsUpright,
            chainArcRange: new DistanceBand(1.2f, 2.5f),
            tetherRange: new DistanceBand(1.2f, 2.5f),
            skyStrikeFarDistance: DefaultSkyStrikeFarDistance,
            skyStrikeMaxDistance: DefaultSkyStrikeMaxDistance,
            pulseEnemyCount: DefaultPulseEnemyCount,
            skyStrikeClusterCount: DefaultSkyStrikeClusterCount,
            pulseMinCharge: DefaultPulseMinCharge);

        /// <summary>The tuning of one move. <see cref="ElectricMove.None"/> has none and is refused.</summary>
        public MoveTuning For(ElectricMove move)
        {
            switch (move)
            {
                case ElectricMove.ChainArc:
                    return this.ChainArc;
                case ElectricMove.Pulse:
                    return this.Pulse;
                case ElectricMove.Tether:
                    return this.Tether;
                case ElectricMove.SkyStrike:
                    return this.SkyStrike;
                default:
                    throw new ArgumentOutOfRangeException(nameof(move), move, "No move has no tuning.");
            }
        }
    }
}
