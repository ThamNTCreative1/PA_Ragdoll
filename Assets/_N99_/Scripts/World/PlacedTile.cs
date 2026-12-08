using Sandbox.Interaction;
using UnityEngine;

namespace _Project.Scripts.World
{
    /// <summary>Marker on a Tile-tab tile (owned by <see cref="PlacedTileGrid"/>): static, Tile layer, never picked or
    /// dragged.</summary>
    public sealed class PlacedTile : MonoBehaviour, IUnpickable
    {
    }
}
