namespace Sandbox.Monster
{
    /// <summary>
    /// Optional, for a body that keeps striking after it has lost what it needs to move
    /// (<see cref="IMonsterLocomotion.IsActionLost"/>): Evil Doey lying where it fell still lashes its mouth tentacles
    /// at whoever comes into reach (GD 2026-12-11). <see cref="MonsterBrain"/> then keeps targeting and calling the
    /// attack, never walking or turning the body. A monster without it, or one that answers false, idles as before.
    /// </summary>
    public interface IMonsterDownedStrike
    {
        /// <summary>Action is lost and the body can still start or carry on an attack where it lies.</summary>
        bool StrikesWhileDown { get; }
    }
}
