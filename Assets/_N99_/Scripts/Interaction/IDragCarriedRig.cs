namespace Sandbox.Interaction
{
    /// <summary>
    /// A jointed rig a drag carries whole by one of its bodies and that is not a
    /// <see cref="Sandbox.Ragdoll.Ragdoll"/> (The Prototype). <see cref="DragController"/> looks for it on the
    /// grabbed body's parents when it lets go, and asks it the two things a release does to a body.
    /// </summary>
    public interface IDragCarriedRig
    {
        /// <summary>Whether the grabbed body takes the release's flick toward the pointer. False leaves the rig
        /// with the momentum it was carried at and nothing more.</summary>
        bool IsFlickedOnRelease { get; }

        /// <summary>Slows the rig's travel to <paramref name="scale"/> of the velocity it was carried at, in one
        /// piece: how its bodies move against each other is the rig's own to keep or lose.</summary>
        void ScaleCarriedVelocity(float scale);
    }
}
