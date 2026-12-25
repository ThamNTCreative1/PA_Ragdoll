using UnityEngine;

namespace _Project.Scripts.Bomb
{
    /// <summary>
    /// Blast geometry, as the source BlastResolver: the push is FLAT (the prefab's knockbackImpulse, no distance
    /// falloff) along the direction away from the centre, and its reach is decided by the actor-radius overlap, not by
    /// this function; damage is flat inside the damageArea box on the 0.64 tile grid anchored at
    /// <see cref="GridOrigin"/>.
    /// </summary>
    public static class BlastMath
    {
        /// <summary>
        /// Source ApplyKnockback: <c>normalize(body − center) × knockback</c>, the same at every distance; zero for a
        /// body (almost) exactly at the centre (|body − center|² &lt; 0.0001). <paramref name="radius"/> is not used:
        /// the source reaches every collider the <c>OverlapCircle(center, radius)</c> returns, even one whose pivot lies
        /// just outside the circle.
        /// </summary>
        public static Vector2 Impulse(Vector2 center, Vector2 body, float radius, float knockback)
        {
            Vector2 outward = body - center;
            if (knockback == 0f || outward.sqrMagnitude < 0.0001f) return Vector2.zero;
            return outward.normalized * knockback;
        }

        /// <summary>Origin of the 0.64 tile grid the damage box snaps to (the level's grid: −16 = −25 × 0.64). Task 7's
        /// tile grid must use the same origin.</summary>
        public static readonly Vector2 GridOrigin = Vector2.zero;

        /// <summary>Tile cell size (m); the damage area snaps to this grid, anchored at <see cref="GridOrigin"/>.</summary>
        public const float CellSize = 0.64f;

        /// <summary>Source DamageAreaGrid.IsPoint: (0,0) or (1,1) hits only the target at the contact point.</summary>
        public static bool IsPointArea(Vector2Int area) => area.x <= 1 && area.y <= 1;

        /// <summary>Source DamageAreaGrid.HalfExtentOf: an even span rounds up to the next odd one.</summary>
        public static int HalfExtentOf(int size)
        {
            int odd = size <= 1 ? 1 : (size % 2 == 0 ? size + 1 : size);
            return (odd - 1) / 2;
        }

        /// <summary>Centre of the 0.64 cell that contains <paramref name="point"/>.</summary>
        public static Vector2 SnapToCellCentre(Vector2 point)
        {
            Vector2 local = point - GridOrigin;
            return GridOrigin + new Vector2((Mathf.Floor(local.x / CellSize) + 0.5f) * CellSize, (Mathf.Floor(local.y / CellSize) + 0.5f) * CellSize);
        }

        /// <summary>World size of a <paramref name="area"/>-cell damage box (source BlastResolver.ApplyBoxDamage).</summary>
        public static Vector2 DamageBoxSize(Vector2Int area)
        {
            return new Vector2(((2 * HalfExtentOf(area.x)) + 1) * CellSize, ((2 * HalfExtentOf(area.y)) + 1) * CellSize);
        }

        /// <summary><paramref name="damage"/> × (1 − d/r), clamped to [0, damage]. Brief interface only: the blast
        /// itself deals the source's flat damage inside the damage box and does not call this.</summary>
        public static float DamageAt(float distance, float radius, float damage)
        {
            if (radius <= 0f) return 0f;
            return damage * Mathf.Clamp01(1f - (distance / radius));
        }
    }
}
