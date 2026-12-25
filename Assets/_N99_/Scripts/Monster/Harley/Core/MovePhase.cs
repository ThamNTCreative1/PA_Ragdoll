namespace Sandbox.Monster.Harley.Core
{
    /// <summary>The phases one move passes through, order. <see cref="Idle"/> means no move is running.</summary>
    public enum MovePhase
    {
        Idle,
        WindUp,
        Tremble,
        Release,
        Active,
        Recover,
    }
}
