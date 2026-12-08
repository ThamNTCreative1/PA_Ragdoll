namespace Sandbox.Interaction
{
    /// <summary>
    /// A dynamic body BodyPicker never picks - so it can never be dragged, erased or stand between a tap
    /// and what is behind it - while it still collides like any other body. For short-lived debris the
    /// reference's Pick never considers, such as a grenade's flying lever (it belongs to no pick family),
    /// where the Debris layer would also stop it touching characters and bombs.
    /// </summary>
    public interface IUnpickable
    {
    }
}
