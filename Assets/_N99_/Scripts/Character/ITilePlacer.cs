using UnityEngine;

namespace Sandbox.Character
{
    /// <summary>Places a tile on the world grid for the Tile tab (implemented by the tile grid).</summary>
    public interface ITilePlacer
    {
        /// <summary>Places <paramref name="tilePrefab"/> on the grid cell under <paramref name="world"/>; false when refused.</summary>
        bool TryPlace(Vector2 world, GameObject tilePrefab);
    }
}
