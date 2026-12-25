namespace _Project.Scripts.World
{
    /// <summary>
    /// Something attached to a placed object (a helmet on a head, a weapon in a hand, a rope end) that must detach
    /// cleanly before that object is erased or reset. <see cref="PlacedObjects.Despawn"/> calls it on every
    /// implementer under the despawned root, before the root is released or destroyed.
    /// </summary>
    public interface IDespawnHandler
    {
        void OnDespawning();
    }
}
