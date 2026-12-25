namespace Sandbox.Monster
{
    /// <summary>
    /// Optional, for a body whose attack measures its own reach to the target: <see cref="MonsterBrain"/> stops by the
    /// horizontal gap alone, and a body pitched on uneven ground stood inside that gap with its attack refusing to
    /// start (Evil Doey with its hind legs in a pit, Play Mode 2026-12-07). A monster without it stops by the gap, as
    /// before.
    /// </summary>
    public interface IMonsterAttackReach
    {
        /// <summary>The brain's target is ahead and farther than the attack reaches from where the body stands now.</summary>
        bool IsTargetBeyondReach { get; }
    }
}
