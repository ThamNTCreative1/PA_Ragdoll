using UnityEngine;

namespace _Project.Scripts.World
{
    /// <summary>
    /// Destroys placed tiles caught in a blast. Implemented by the tile grid (Task 7) and wired through
    /// <c>BombBlast.TileDamage</c>; null until then, so bombs simply leave tiles alone.
    /// </summary>
    public interface ITileGridDamage
    {
        void DamageCircle(Vector2 center, float radius);

        /// <summary>Removes placed tiles whose centre is inside the axis-aligned box (the bomb's damage area -
        /// the source damages tiles by the blast's grid area, not its actor radius).</summary>
        void DamageBox(Vector2 center, Vector2 size);
    }
}
