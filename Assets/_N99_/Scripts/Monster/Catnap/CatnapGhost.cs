using System.Collections.Generic;

namespace Sandbox.Monster
{
    internal sealed class CatnapGhost
    {
        private readonly MonsterGhost ghost;

        public CatnapGhost(IReadOnlyList<MonsterPart> parts, int mask)
        {
            ghost = new MonsterGhost(new List<MonsterPart>(parts), mask, MonsterGhost.Mode.Characters);
        }

        public bool IsGhosted => ghost.IsGhosted;
        public void Ghost() => ghost.Ghost(UnityEngine.Vector2.zero, 0);
        public void Restore() => ghost.Restore();
        public void RestoreWhenClear() => ghost.RestoreWhenClear();
    }
}
