namespace Sandbox.Monster.Harley.Core
{
    /// <summary>
    /// Picks the next move from one <see cref="ElectricSituation"/> (Tech Spec §5), and answers the two
    /// Pulse questions the host's evaluation order asks outside the selector. Pure: it reads the charge and
    /// the cooldowns and changes nothing, so the host spends and starts only what it then begins.
    /// </summary>
    /// <remarks>
    /// A move qualifies when its row's condition holds, its cooldown (own and global) is over, and the charge
    /// covers its cost. The result is the highest-priority qualifying move other than <c>last</c>
    /// ("no repeat while another move qualifies"); <c>last</c> is returned only when it is the sole qualifier.
    /// With nothing qualifying the result is <see cref="ElectricMove.None"/>, and the caller keeps walking.
    /// Cost is O(1): four fixed rows.
    /// <para>Two spec gaps are resolved here. "Two or more targets within about 1 of it" for Sky Strike counts
    /// enemies near the target excluding the target (<see cref="SelectorTuning.SkyStrikeClusterCount"/>), because
    /// counting the target would make Chain Arc's "another target within 1" unreachable. "Preferred when it
    /// moves away" for Tether has no outcome the priority order does not already give, so
    /// <see cref="ElectricSituation.IsTargetMovingAway"/> is not read.</para>
    /// </remarks>
    public static class ElectricMoveSelector
    {
        private const int ChainArcMinNeighbours = 1;

        // Highest priority first (Tech Spec §5): Pulse, Sky Strike, Chain Arc, Tether.
        private static readonly ElectricMove[] s_priority =
        {
            ElectricMove.Pulse,
            ElectricMove.SkyStrike,
            ElectricMove.ChainArc,
            ElectricMove.Tether,
        };

        public static ElectricMove Select(
            ElectricSituation situation,
            HarleyCharge charge,
            ElectricCooldowns cooldowns,
            ElectricMove last,
            SelectorTuning tuning)
        {
            if (!situation.CanAct)
            {
                return ElectricMove.None;
            }

            int qualifying = QualifyingMask(situation, charge, cooldowns, tuning);
            foreach (ElectricMove move in s_priority)
            {
                if ((move != last) && IsInMask(qualifying, move))
                {
                    return move;
                }
            }

            return IsInMask(qualifying, last) ? last : ElectricMove.None;
        }

        /// <summary>The Pulse trigger: enough enemies near Harley, or a zombie bite on him.</summary>
        public static bool IsPulseTriggered(ElectricSituation situation, SelectorTuning tuning)
        {
            return (situation.EnemiesNearSelf >= tuning.PulseEnemyCount) || situation.HasBeenBittenRecently;
        }

        /// <summary>
        /// Pulse is ready, charge is at <see cref="SelectorTuning.PulseMinCharge"/> and covers its cost, and
        /// Harley has been upright long enough. It does not look at the timeline: Pulse begins from Idle only
        /// (GD ruling R1), so the host evaluates this only when no move is running.
        /// </summary>
        public static bool IsPulseAvailable(
            ElectricSituation situation,
            HarleyCharge charge,
            ElectricCooldowns cooldowns,
            SelectorTuning tuning)
        {
            return cooldowns.IsReady(ElectricMove.Pulse)
                && charge.CanAfford(tuning.PulseMinCharge)
                && charge.CanAfford(tuning.Pulse.Cost)
                && (situation.SecondsUpright >= tuning.MinSecondsUpright);
        }

        /// <summary>
        /// Static Body's arming rule (GD rulings A7 and R1): armed when Pulse did not fire this step and either
        /// a move is running (Pulse never pre-empts, so Static answers a bite or contact while the move
        /// continues) or Pulse is unavailable. The caller has already applied the step-2 gate.
        /// </summary>
        public static bool IsStaticArmed(
            bool hasPulseFiredThisStep,
            bool isMoveRunning,
            ElectricSituation situation,
            HarleyCharge charge,
            ElectricCooldowns cooldowns,
            SelectorTuning tuning)
        {
            return !hasPulseFiredThisStep
                && (isMoveRunning || !IsPulseAvailable(situation, charge, cooldowns, tuning));
        }

        private static int QualifyingMask(
            ElectricSituation situation,
            HarleyCharge charge,
            ElectricCooldowns cooldowns,
            SelectorTuning tuning)
        {
            int mask = 0;
            foreach (ElectricMove move in s_priority)
            {
                if (MeetsCondition(move, situation, tuning) && IsCastable(move, situation, charge, cooldowns, tuning))
                {
                    mask |= 1 << (int)move;
                }
            }

            return mask;
        }

        private static bool IsInMask(int mask, ElectricMove move)
        {
            return (mask & (1 << (int)move)) != 0;
        }

        private static bool IsCastable(
            ElectricMove move,
            ElectricSituation situation,
            HarleyCharge charge,
            ElectricCooldowns cooldowns,
            SelectorTuning tuning)
        {
            if (move == ElectricMove.Pulse)
            {
                return IsPulseAvailable(situation, charge, cooldowns, tuning);
            }

            return cooldowns.IsReady(move) && charge.CanAfford(tuning.For(move).Cost);
        }

        private static bool MeetsCondition(ElectricMove move, ElectricSituation situation, SelectorTuning tuning)
        {
            switch (move)
            {
                case ElectricMove.Pulse:
                    return IsPulseTriggered(situation, tuning);
                case ElectricMove.SkyStrike:
                    return SkyStrikeFits(situation, tuning);
                case ElectricMove.ChainArc:
                    return ChainArcFits(situation, tuning);
                case ElectricMove.Tether:
                    return TetherFits(situation, tuning);
                default:
                    return false;
            }
        }

        // Within cast range, and the target is far, unseen, on another level, disabled, or one of a cluster.
        private static bool SkyStrikeFits(ElectricSituation situation, SelectorTuning tuning)
        {
            if (!situation.HasTarget || (situation.TargetDistance > tuning.SkyStrikeMaxDistance))
            {
                return false;
            }

            return (situation.TargetDistance >= tuning.SkyStrikeFarDistance)
                || !situation.HasLineOfSight
                || !situation.IsSameLevel
                || situation.IsTargetDisabled
                || (situation.EnemiesNearTarget >= tuning.SkyStrikeClusterCount);
        }

        private static bool ChainArcFits(ElectricSituation situation, SelectorTuning tuning)
        {
            return situation.HasTarget
                && tuning.ChainArcRange.Contains(situation.TargetDistance)
                && situation.HasLineOfSight
                && (situation.EnemiesNearTarget >= ChainArcMinNeighbours);
        }

        // A single isolated target, seen, with no second enemy closing, and not immune to the stun.
        private static bool TetherFits(ElectricSituation situation, SelectorTuning tuning)
        {
            return situation.HasTarget
                && tuning.TetherRange.Contains(situation.TargetDistance)
                && situation.HasLineOfSight
                && (situation.EnemiesNearTarget == 0)
                && !situation.IsSecondEnemyClosing
                && !situation.IsTargetStunImmune;
        }
    }
}
