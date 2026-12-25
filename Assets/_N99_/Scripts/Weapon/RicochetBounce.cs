using UnityEngine;

namespace _Project.Scripts.Ricochet
{
    /// <summary>
    /// The Ricochet Gun's bounce direction (port of the source Core/RicochetBounce, GDD Mechanic XII 3):
    /// <see cref="Reflect"/> is the mirror about the surface normal; <see cref="Solve"/> then turns it a random
    /// 15-60 degrees to the left or right, always leaving the surface.
    /// </summary>
    public static class RicochetBounce
    {
        /// <summary>The unit direction after mirroring <paramref name="dir"/> about <paramref name="normal"/> (unit).
        /// A direction already leaving the surface is kept.</summary>
        public static Vector2 Reflect(Vector2 dir, Vector2 normal)
        {
            float approach = dir.x * normal.x + dir.y * normal.y;
            Vector2 mirror = approach < 0f ? dir - 2f * approach * normal : dir;
            return mirror.sqrMagnitude > 1e-12f ? mirror.normalized : normal;
        }

        /// <summary>
        /// The direction after a bounce, as a unit vector (source RicochetBounce.Solve). <paramref name="offsetUnit"/>
        /// and <paramref name="sideUnit"/> are uniform draws in [0, 1): the first picks the turn between the min and
        /// max offset, the second the side (below 0.5 turns left). When the turn would point into the surface the other
        /// side is tried; when both would, the round leaves <paramref name="minSurfaceDegrees"/> above the surface.
        /// </summary>
        public static Vector2 Solve(Vector2 dir, Vector2 normal, float offsetUnit, float sideUnit,
                                    float minOffsetDegrees, float maxOffsetDegrees, float minSurfaceDegrees)
        {
            Vector2 mirror = Reflect(dir, normal);
            float offset = (minOffsetDegrees + (maxOffsetDegrees - minOffsetDegrees) * offsetUnit) * Mathf.Deg2Rad;
            float side = sideUnit < 0.5f ? 1f : -1f;
            float minimumLift = Mathf.Sin(minSurfaceDegrees * Mathf.Deg2Rad);

            Vector2 result = Rotate(mirror, side * offset);
            if (Vector2.Dot(result, normal) >= minimumLift) return result;

            Vector2 other = Rotate(mirror, -side * offset);
            if (Vector2.Dot(other, normal) >= minimumLift) return other;

            // Along the surface toward where the rejected direction was heading, raised by the minimum angle.
            Vector2 tangent = new Vector2(-normal.y, normal.x);
            if (Vector2.Dot(result, tangent) < 0f) tangent = -tangent;
            float radians = minSurfaceDegrees * Mathf.Deg2Rad;
            return tangent * Mathf.Cos(radians) + normal * Mathf.Sin(radians);
        }

        private static Vector2 Rotate(Vector2 v, float radians)
        {
            float cos = Mathf.Cos(radians);
            float sin = Mathf.Sin(radians);
            return new Vector2(v.x * cos - v.y * sin, v.x * sin + v.y * cos);
        }
    }
}
