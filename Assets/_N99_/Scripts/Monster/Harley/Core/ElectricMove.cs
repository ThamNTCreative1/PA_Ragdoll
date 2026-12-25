namespace Sandbox.Monster.Harley.Core
{
    /// <summary>
    /// Doctor Harley's four cast moves (Ground Current was removed by the GD on 2026-12-09). Static Body is a passive, not a move, so it has no entry here.
    /// <see cref="None"/> means "no move" and is never a valid argument to a cooldown or tuning lookup.
    /// </summary>
    public enum ElectricMove
    {
        None,
        ChainArc,
        Pulse,
        Tether,
        SkyStrike,
    }
}
