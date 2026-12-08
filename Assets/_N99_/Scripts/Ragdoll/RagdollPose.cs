using UnityEngine;

namespace Sandbox.Ragdoll
{
    /// <summary>
    /// What the layers above require the body to do in one physics tick. The reference (99Night-Unity) puts
    /// no motor on the character at all, so a pose consists of exactly what it applies directly to the
    /// rigidbody: rotation commands for both hands toward a world angle, and one-shot impulses on the torso / head.
    /// Fully replaced every tick, so no value is ever left over unintentionally.
    /// </summary>
    public struct RagdollPose
    {
        /// <summary>WORLD angle (degrees, Rigidbody2D.rotation convention) that the LEFT HAND must rotate
        /// toward when <see cref="AimTorqueGain"/> &gt; 0. World, not joint angle: the reference compares
        /// <c>rb.rotation</c> directly against the aim angle, and comparing at the joint would shift the
        /// command by exactly one degree per degree the torso sways — measured 2026-09-12: a ±25° torso sway
        /// pumps energy into the arm, making it spin forever without ever settling.</summary>
        public float AimWorldAngle;

        /// <summary>
        /// Gain (N·m per radian of error) for the LEFT HAND rotation command applied DIRECTLY to the hand's
        /// rigidbody: <c>AddTorque(DeltaAngle(rb.rotation, AimWorldAngle) × gain)</c>. 0 = apply nothing.
        /// Matches the reference's mechanism exactly (ReferenceWeapon.ProcessMeleeAim: gain 20 while holding a
        /// weapon, 7 while swinging; ReferenceEnemySystem.AimHand: 30 for the zombie's hand) and is the same
        /// path <see cref="RagdollUprightBalancer"/> uses for upright torque.
        /// </summary>
        public float AimTorqueGain;

        /// <summary>WORLD angle the RIGHT HAND must rotate toward when <see cref="AimRightTorqueGain"/> &gt; 0
        /// — same convention as <see cref="AimWorldAngle"/>. The reference's zombie drives both hands.</summary>
        public float AimRightWorldAngle;

        /// <summary>Gain for the RIGHT HAND rotation command, same meaning as <see cref="AimTorqueGain"/>. 0 = apply nothing.</summary>
        public float AimRightTorqueGain;

        /// <summary>Instantaneous impulse (world-space, N·s) applied directly to the Torso for exactly ONE
        /// tick when nonzero (not Vector2.zero). Every FORCE on the torso goes through here: the zombie's 3 N
        /// pull (force × dt) and the 10 N·s bounce when the torso touches the ground (ReferenceEnemyDriver.ObserveJump).</summary>
        public Vector2 TorsoImpulse;

        /// <summary>Instantaneous impulse (world-space, N·s) applied directly to the HEAD for exactly one
        /// tick when nonzero — the zombie's bite (ReferenceEnemyDriver.ApplyHeadForce).</summary>
        public Vector2 HeadImpulse;

        /// <summary>Squared magnitude below which an impulse counts as none, so float noise never wakes a body.</summary>
        public const float ImpulseEpsilonSqr = 0.0001f;

        /// <summary>Rest pose: no commands at all. The body is kept upright purely by the per-part upright
        /// torque (<see cref="RagdollUprightBalancer"/>), with limbs hanging under gravity and joint limits.</summary>
        public static RagdollPose Stand => default;

        /// <summary>True when this pose would apply nothing: no impulse and no hand command.</summary>
        public bool IsIdle => this.TorsoImpulse.sqrMagnitude <= ImpulseEpsilonSqr
                              && this.HeadImpulse.sqrMagnitude <= ImpulseEpsilonSqr
                              && this.AimTorqueGain <= 0f
                              && this.AimRightTorqueGain <= 0f;
    }
}
