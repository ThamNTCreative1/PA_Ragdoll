using System.Collections.Generic;
using _Project.Scripts.Combat.Core;
using Sandbox.Character;
using Sandbox.Monster.Harley.Core;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>What an electric hit does to a character besides its damage: how long it is knocked down and the
    /// velocity every part of it is set to (zero leaves it alone).</summary>
    internal struct ElectricHitEffect
    {
        public readonly ElectricMove Move;
        public readonly float StunSeconds;
        public readonly Vector2 Velocity;

        public ElectricHitEffect(ElectricMove move, float stunSeconds, Vector2 velocity)
        {
            this.Move = move;
            this.StunSeconds = stunSeconds;
            this.Velocity = velocity;
        }
    }

    /// <summary>
    /// The only path from an electric attack into a character (Tech Spec section 6.1): damage on the Electric source
    /// credited to Harley, a knock-down under the shared stun-immunity ledger, the whole-body throw, and the Hit cue.
    /// Never writes a transform. The caller decides who may be hit and how often; this only carries a hit out.
    /// </summary>
    internal sealed class ElectricHitApplier
    {
        private readonly Component _owner;

        public ElectricHitApplier(Component owner)
        {
            this._owner = owner;
            
        }

        /// <summary>Characters damaged since the last reset. Diagnostics and tests.</summary>
        public int HitCount { get; private set; }

        /// <summary>
        /// Damages <paramref name="part"/> and applies the stun and the throw. Returns the damage result; None means the
        /// part refused the hit (already dead or detached), so nothing else happened and the character stays eligible.
        /// </summary>
        public bool Hit(Sandbox.Ragdoll.RagdollPart part, Vector2 origin, float damage, ElectricHitEffect effect)
        {
            // Read before the damage: a hit that kills detaches the part, which then no longer knows its body.
            Sandbox.Ragdoll.Ragdoll ragdoll = part ? part.Owner : null;
            Vector2 point = part && part.Rigidbody ? part.Rigidbody.position : origin;
            bool result = MonsterHit.Apply(part, damage, origin);
            if (result == false) return result;

            this.HitCount++;
            this.Stun(ragdoll, effect.StunSeconds);
            Throw(ragdoll, effect.Velocity);
            HarleyElectricEvents.Cue(this._owner, effect.Move, ElectricCue.Hit, point, 1f);
            return result;
        }

        public void ResetCount()
        {
            this.HitCount = 0;
        }

        // A stun inside an earlier electric stun or its immunity window is dropped, not extended (section 6.3).
        private void Stun(Sandbox.Ragdoll.Ragdoll ragdoll, float seconds)
        {
            if (!ragdoll || (seconds <= 0f)) return;

            float now = HarleyElectricGates.FixedNow;
            int id = ragdoll.GetInstanceID();
            if (!HarleyElectricGates.Stun.CanStun(id, now)) return;

            ragdoll.KnockDown(seconds);
            HarleyElectricGates.Stun.RecordStun(id, now, seconds);
        }

        // Every part set to the same velocity, as Catnap's throw does: pushed at one limb the body would spin about it.
        // O(parts).
        private static void Throw(Sandbox.Ragdoll.Ragdoll ragdoll, Vector2 velocity)
        {
            if (!ragdoll || (velocity == Vector2.zero)) return;

            IReadOnlyList<RagdollPart> parts = ragdoll.Parts;
            for (int i = 0; i < parts.Count; i++)
            {
                Rigidbody2D body = parts[i] ? parts[i].Rigidbody : null;
                if (body) body.linearVelocity = velocity;
            }
        }
    }
}
