using Sandbox.Combat;

namespace _Project.Scripts.Breakable
{
    /// <summary>
    /// Pure break rules for a furniture prop (source Breakable.Core.BreakRules + BreakTuning, collapsed onto this
    /// port's <see cref="DamageKind"/>). An immunity mask holds one bit per <see cref="DamageKind"/>
    /// (<see cref="MaskOf"/>); the source's Explosion bit maps to <see cref="DamageKind.Blast"/>, its Projectile bit
    /// to <see cref="DamageKind.Bullet"/>, its Melee bit to <see cref="DamageKind.Melee"/> (source Ice/Beam/Ricochet
    /// bits have no kind here and are dropped).
    /// </summary>
    public static class BreakRules
    {
        /// <summary>Source BreakTuning.BreakSpeed: a new contact faster than 3.5 u/s breaks the prop.</summary>
        public const float BreakSpeed = 3.5f;
        public const float BreakSpeedSquared = BreakSpeed * BreakSpeed;

        /// <summary>Source BreakTuning: shards hold for 2 s, then fade over 0.25 s.</summary>
        public const float PieceHoldSeconds = 2f;
        public const float PieceFadeSeconds = 0.25f;

        /// <summary>Small outward kick (u/s) added to each shard on top of the prop's own velocity.</summary>
        public const float ScatterSpeed = 1.5f;

        /// <summary>The cause a plain physical impact (ground, a body, a shard) is checked against: a blunt hit.</summary>
        public const DamageKind ImpactCause = DamageKind.Melee;

        public static int MaskOf(DamageKind kind)
        {
            return 1 << (int)kind;
        }

        public static bool IsImmune(int immunityMask, DamageKind cause)
        {
            return (immunityMask & MaskOf(cause)) != 0;
        }

        /// <summary>
        /// One new contact: never while held (source EvaluateContact's hold gate), never for an immune cause,
        /// otherwise iff the relative speed exceeds <see cref="BreakSpeed"/> (squared, no square root).
        /// </summary>
        public static bool ShouldBreak(float relativeSpeedSq, bool held, int immunityMask, DamageKind cause)
        {
            if (held) return false;
            if (IsImmune(immunityMask, cause)) return false;
            return relativeSpeedSq > BreakSpeedSquared;
        }
    }
}
