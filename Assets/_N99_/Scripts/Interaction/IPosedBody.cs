namespace Sandbox.Interaction
{
    /// <summary>
    /// A body a controller turns Kinematic only while it poses it (Doctor Harley's walking rig).
    /// BodyPicker still picks it then, as it would the Dynamic body it is the rest of the time, so a tap still grabs
    /// it, holds it for the monster switch and erases it.
    /// </summary>
    public interface IPosedBody
    {
        bool IsPosedKinematic { get; }
    }
}
