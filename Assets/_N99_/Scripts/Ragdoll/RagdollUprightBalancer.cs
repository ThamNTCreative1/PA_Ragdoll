using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Ragdoll
{
    /// <summary>
    /// The reference's (99Night-Unity, RagdollActor.Step) upright mechanism, carried over verbatim.
    ///
    /// No PID, no concept of "the torso is the axis": each part rotates ITSELF toward world angle 0 with a
    /// torque proportional to its own angular error, using the same gain for every part. The two hands are
    /// exempt — they hang loose and swing. Precisely because the other four parts (torso, head, both feet)
    /// all pull toward 0, the body levers itself upright from a prone pose on its own: that is the reference's
    /// entire getting-up mechanism — no GettingUp state, nothing else.
    ///
    /// The gain (the reference's BalanceFactor) ramps up from 0 to <see cref="RagdollConfig.MaxBalanceGain"/>
    /// at <see cref="RagdollConfig.BalanceGainRamp"/> per second, and is RESET TO 0 every time the player
    /// grabs the body. This is the detail that gives the reference its feel: the moment the player lets go,
    /// the body goes limp and drops, then gradually stiffens back up and crawls to standing over a few seconds.
    /// </summary>
    public class RagdollUprightBalancer
    {
        /// <summary>The upright gain currently in use this tick (the reference's BalanceFactor). Diagnostic only.</summary>
        public float Gain { get; private set; }

        /// <summary>Resets the gain to 0 — call this the moment the player grabs or releases the body.</summary>
        public void Reset() => this.Gain = 0f;

        /// <summary>
        /// One upright step. <paramref name="grabbed"/> holds the gain at 0 for the entire time it's held;
        /// <paramref name="alive"/> = false (dead) still runs the ramp as the reference does, but applies no
        /// torque at all (ReferenceLife.ShouldApplyUprightTorque returns false).
        ///
        /// <paramref name="resting"/> skips the torque, never the ramp, once the gain is at full strength. The
        /// caller passes it only for a body Box2D has put to sleep, upright, with nothing commanded — and any
        /// AddTorque wakes a sleeping body, so applying it there kept every idle character awake forever. A body
        /// only sleeps after holding still for Time To Sleep under this same full torque, so skipping it changes
        /// nothing until something touches the body, which Box2D wakes on its own. Below full gain the torque
        /// always runs: that is a body still getting up, and it may doze off lying down between two increments.
        /// </summary>
        public void Drive(IReadOnlyList<RagdollPart> parts, float dt, RagdollConfig cfg, bool grabbed, bool alive, bool resting)
        {
            if (grabbed) this.Gain = 0f;
            if (this.Gain < cfg.MaxBalanceGain)
                this.Gain = Mathf.Min(cfg.MaxBalanceGain, this.Gain + cfg.BalanceGainRamp * dt);
            if (!alive || this.Gain <= 0f) return;
            if (resting && this.Gain >= cfg.MaxBalanceGain) return;

            for (int i = 0; i < parts.Count; i++)
            {
                RagdollPart part = parts[i];
                if (!Rights(part)) continue;
                Rigidbody2D rb = part.Rigidbody;
                rb.AddTorque(Mathf.DeltaAngle(rb.rotation, 0f) * this.Gain * Mathf.Deg2Rad);
            }
        }

        /// <summary>Which parts receive upright torque: the four body parts (torso, head, both feet) that are
        /// active. Both hands are excluded, exactly like the reference (it filters out names containing
        /// "Hand"), and so is gear — the reference only keeps the six body parts in the actor's list.</summary>
        private static bool Rights(RagdollPart part)
        {
            if (part == null || !part.Rigidbody || !part.gameObject.activeInHierarchy) return false;
            switch (part.Kind)
            {
                case PartKind.Torso:
                case PartKind.Head:
                case PartKind.FootLeft:
                case PartKind.FootRight:
                    return true;
                default:
                    return false;
            }
        }
    }
}
