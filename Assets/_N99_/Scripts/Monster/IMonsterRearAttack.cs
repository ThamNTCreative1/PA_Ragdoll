using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// An optional attack at a target behind the monster, tried by <see cref="MonsterBrain"/> before it turns around:
    /// Catnap's kick and tail whip (GD 2026-12-01). A monster without it turns to a target behind, as before.
    /// </summary>
    public interface IMonsterRearAttack
    {
        /// <summary>Starts an attack at <paramref name="point"/> (the target's torso) behind; false when nothing
        /// reaches it or the body cannot attack now, and the brain turns instead.</summary>
        bool AttackBehind(Vector2 point);
    }
}
