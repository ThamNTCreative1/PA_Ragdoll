using System.Collections.Generic;
using Sandbox.Core;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Zombie
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// Finds the nearest character by HEAD (source ZombieTargeting, ReferenceEnemySystem.DriveEnemy): a zombie aims
    /// at the nearest human Head. Side is read from the RagdollPart/EnemyPart layer of each head, so this is purely a
    /// spatial query over the ragdoll registry (<see cref="Ragdoll.ActiveCount"/>), one candidate per character.
    ///
    /// Inside a <see cref="CharacterTickSystem"/> step the registry is read once into a snapshot bucketed by head
    /// layer, so N zombies cost N reads instead of N x N. Outside a step (an editor test driving one Tick by hand)
    /// the search reads the registry live.
    /// Luna port: the source's occluder variant (armed humans) is not needed here, and isActiveAndEnabled (missing in
    /// Luna) is replaced by enabled + activeInHierarchy.
    /// </summary>
    public static class ZombieTargeting
    {
        private const int LayerCount = 32;

        private struct Candidate
        {
            public Ragdoll Owner;
            public Vector2 HeadPosition;
            /// <summary>Position in the registry, so ties break the same way as the live walk.</summary>
            public int RegistryIndex;
        }

        private static readonly List<Candidate>[] s_byLayer = CreateBuckets();
        private static int s_snapshotStep = -1;

        /// <summary>
        /// The ragdoll whose HEAD is nearest <paramref name="fromWorldPos"/> within <paramref name="range"/>. Skips a
        /// detached head, a Limp (dead) body and a disabled body. Null if nobody qualifies.
        /// </summary>
        public static Ragdoll FindNearestHead(Vector2 fromWorldPos, float range, int targetLayerMask)
        {
            if (!CharacterTickSystem.IsTicking) return FindNearestHeadLive(fromWorldPos, range, targetLayerMask);
            if (s_snapshotStep != CharacterTickSystem.StepIndex) TakeSnapshot();
            return NearestInSnapshot(fromWorldPos, range * range, targetLayerMask);
        }

        /// <summary>The registry walk, every filter read live per candidate.</summary>
        public static Ragdoll FindNearestHeadLive(Vector2 fromWorldPos, float range, int targetLayerMask)
        {
            Ragdoll best = null;
            float bestSqr = range * range;
            for (int i = 0; i < Ragdoll.ActiveCount; i++)
            {
                Ragdoll owner = Ragdoll.ActiveAt(i);
                RagdollPart head;
                if (!TryReadHead(owner, out head)) continue;
                if ((targetLayerMask & (1 << head.gameObject.layer)) == 0) continue;

                float sqr = (head.Rigidbody.position - fromWorldPos).sqrMagnitude;
                if (sqr > bestSqr) continue;
                bestSqr = sqr;
                best = owner;
            }
            return best;
        }

        /// <summary>Reads the registry into the per-layer buckets; O(ragdolls).</summary>
        public static void TakeSnapshot()
        {
            for (int layer = 0; layer < LayerCount; layer++) s_byLayer[layer].Clear();
            for (int i = 0; i < Ragdoll.ActiveCount; i++)
            {
                Ragdoll owner = Ragdoll.ActiveAt(i);
                RagdollPart head;
                if (!TryReadHead(owner, out head)) continue;
                Candidate c;
                c.Owner = owner;
                c.HeadPosition = head.Rigidbody.position;
                c.RegistryIndex = i;
                s_byLayer[head.gameObject.layer].Add(c);
            }
            s_snapshotStep = CharacterTickSystem.StepIndex;
        }

        private static Ragdoll NearestInSnapshot(Vector2 fromWorldPos, float rangeSqr, int targetLayers)
        {
            Ragdoll best = null;
            float bestSqr = rangeSqr;
            int bestIndex = -1;
            for (int layer = 0; layer < LayerCount; layer++)
            {
                if ((targetLayers & (1 << layer)) == 0) continue;
                List<Candidate> bucket = s_byLayer[layer];
                for (int i = 0; i < bucket.Count; i++)
                {
                    Candidate candidate = bucket[i];
                    float sqr = (candidate.HeadPosition - fromWorldPos).sqrMagnitude;
                    bool better = sqr < bestSqr || (sqr == bestSqr && candidate.RegistryIndex > bestIndex);
                    if (!better) continue;
                    // Converted or erased earlier in this same step: the snapshot still holds it.
                    if (!candidate.Owner || !candidate.Owner.gameObject.activeInHierarchy) continue;
                    bestSqr = sqr;
                    bestIndex = candidate.RegistryIndex;
                    best = candidate.Owner;
                }
            }
            return best;
        }

        private static bool TryReadHead(Ragdoll owner, out RagdollPart head)
        {
            head = null;
            if (!owner || !owner.enabled || !owner.gameObject.activeInHierarchy) return false;
            if (owner.State == Ragdoll.BodyState.Limp) return false;
            // Null once the head has been detached, and while its GameObject is inactive.
            head = owner.Head;
            return head && head.Rigidbody;
        }

        private static List<Candidate>[] CreateBuckets()
        {
            List<Candidate>[] buckets = new List<Candidate>[LayerCount];
            for (int layer = 0; layer < LayerCount; layer++) buckets[layer] = new List<Candidate>(16);
            return buckets;
        }

        /// <summary>Drops a snapshot left over from the last play session when domain reload is disabled.</summary>
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            for (int layer = 0; layer < LayerCount; layer++) s_byLayer[layer].Clear();
            s_snapshotStep = -1;
        }
    }
}
