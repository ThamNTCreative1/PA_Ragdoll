using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Finds the nearest monster that humans and zombies may pick as a target: alive and switched ON (GDD 1.0.6
    /// Mechanic XIX §6). Measured to the head, as ZombieTargeting measures characters,
    /// so a search can weigh a monster against the nearest character on the same scale. Walks
    /// <see cref="MonsterBrain.Live"/>, one candidate per monster: O(monsters), and the linecast runs only for a
    /// head that beats the running best.
    /// </summary>
    public static class MonsterTargeting
    {
        /// <summary>
        /// The hostile monster whose head is nearest <paramref name="fromWorldPos"/> within <paramref name="range"/>,
        /// skipping a head occluded by <paramref name="blockingLayerMask"/> (0 = nothing occludes). Null, with a null
        /// <paramref name="head"/>, if none qualifies.
        /// </summary>
        public static MonsterBrain FindNearestHostile(Vector2 fromWorldPos, float range, LayerMask blockingLayerMask, out Rigidbody2D head)
        {
            IReadOnlyList<MonsterBrain> live = MonsterBrain.Live;
            MonsterBrain best = null;
            head = null;
            float bestSqr = range * range;
            int count = live.Count;
            for (int i = 0; i < count; i++)
            {
                MonsterBrain brain = live[i];
                // Outside play mode a destroyed monster stays listed until the next registration prunes it.
                if (!brain || !brain.IsHostile) continue;

                Rigidbody2D candidateHead = brain.Head;
                if (!candidateHead) continue;

                Vector2 headPosition = candidateHead.position;
                float sqr = (headPosition - fromWorldPos).sqrMagnitude;
                if (sqr > bestSqr) continue;
                if ((blockingLayerMask.value != 0) && Physics2D.Linecast(fromWorldPos, headPosition, blockingLayerMask)) continue;

                bestSqr = sqr;
                best = brain;
                head = candidateHead;
            }
            return best;
        }
    }
}
