using UnityEngine;

namespace _Project.Scripts.World
{
    /// <summary>Removes placed tiles (implemented by the placed-tile grid).</summary>
    public interface ITileEraser
    {
        /// <summary>Removes the placed tile at a world point; false when no tile is there.</summary>
        bool TryErase(Vector2 world);

        /// <summary>Reset: removes every placed tile.</summary>
        void Clear();
    }
}
