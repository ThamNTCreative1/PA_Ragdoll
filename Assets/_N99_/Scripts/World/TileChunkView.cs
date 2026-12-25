namespace _Project.Scripts.World
{
    /// <summary>
    /// Playable port: the game's tile chunk renderer is not ported (the playable builds a fixed floor), only the
    /// name of the physics layer the ground lives on, which the tutorial's foot-on-ground check and the impact
    /// sensor read.
    /// </summary>
    public static class TileChunkView
    {
        public const string TileLayerName = "Tile";
    }
}
