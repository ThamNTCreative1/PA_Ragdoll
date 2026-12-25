namespace Sandbox.Interaction
{
    /// <summary>
    /// The reference's pick families that change who wins a click (99Night-Unity, SandboxGame.Pick): a
    /// click that touches a weapon or a piece of clothing never picks a human part under it, and a click that
    /// touches a live zombie part never picks a weapon under it. Body parts are recognised by RagdollPart;
    /// everything else that takes part in the rule declares its family here.
    /// </summary>
    public enum PickFamily
    {
        Weapon,
        Clothes,
    }

    /// <summary>Implemented by the component on a rigidbody's root that wants BodyPicker to apply its
    /// family's priority rule (a weapon, a helmet). A body without it is picked by draw order alone.</summary>
    public interface IPickFamily
    {
        PickFamily PickFamily { get; }
    }
}
