using UnityEngine;

namespace Sandbox.Ragdoll
{
    /// <summary>
    /// All the body layer's parameters, packaged as an asset so a parameter sweep can change them without
    /// touching the prefab. Every value comes from the reference (99Night-Unity, RagdollActor) or is
    /// converted from it via <see cref="ReferenceScale"/>; none of these numbers are custom tuning.
    /// </summary>
    [CreateAssetMenu(menuName = "Sandbox/Ragdoll Config", fileName = "RagdollConfig")]
    public class RagdollConfig : ScriptableObject
    {
        [Header("Upright balance (RagdollActor.Step)")]
        [Tooltip("Maximum upright gain — the reference's BalanceFactor, capped at 30. Each body part receives " +
                 "torque = its own angular error (degrees) × this gain × Deg2Rad. See RagdollUprightBalancer.")]
        public float MaxBalanceGain = 30f;
        [Tooltip("How much the upright gain increases per second, from 0 to MaxBalanceGain (reference: 6, i.e. " +
                 "5 seconds to fully stiffen). Reset to 0 every time the body is held, so letting go leaves the " +
                 "body limp before it slowly crawls back to standing.")]
        public float BalanceGainRamp = 6f;
        [Tooltip("Largest torso tilt, degrees, at which a sleeping, uncommanded body at full gain stops receiving " +
                 "upright torque, so Box2D can keep it asleep. Not from the reference: the reference has no " +
                 "sleep handling, and this only decides when a torque that would change nothing is skipped. " +
                 "See RagdollUprightBalancer.Drive.")]
        public float SleepTiltTolerance = 10f;

        [Header("Spawn (RagdollActor.Spawn)")]
        [Tooltip("Amplitude of the random torque injected into EACH limb exactly at spawn, in the reference's " +
                 "units: draws an integer in [-1000, 1000) then applies -value × Deg2Rad. " +
                 "Ragdoll.ApplySpawnTorques takes a seed so the result is reproducible; 0 = off.")]
        public float SpawnLimbTorque = 1000f;

        [Header("Scale (ReferenceScale)")]
        [Tooltip("Rigidbody2D.gravityScale written onto the six body parts during Ragdoll.Initialize (gear " +
                 "doesn't get this). 0.5 = ReferenceScale.GravityScale: sprites here are 100 px/unit versus the " +
                 "reference's 50, so −10 u/s² is 1000 px/s², double the reference's 500 px/s²; halving gravity " +
                 "brings the character's falls, tips, and jumps back to the reference's exact pixels/second², " +
                 "and keeps the upright gain of 30 (copied verbatim) correctly proportional to gravity torque. " +
                 "1 = project-wide gravity.")]
        public float GravityScale = ReferenceScale.GravityScale;

        [Header("Joint limits (RagdollActor.Join)")]
        [Tooltip("Lower limit of the neck joint, degrees. The reference uses an ASYMMETRIC [-30, 0] range " +
                 "rather than ±30: the head can only bend to one side. Since the head is this rig's heaviest " +
                 "part, that constraint determines the whole body's static standing posture. " +
                 "Ragdoll.ConfigureJointLimits writes it onto the joint during Initialize.")]
        public float NeckAngleMin = -30f;
        [Tooltip("Upper limit of the neck joint, degrees. Reference: 0.")]
        public float NeckAngleMax;
        [Tooltip("Hip angle limit, degrees (±). Reference: ±45, a HARD limit enforced by the solver even while " +
                 "the body is limp or held; written onto the joint during Initialize so the prefab's number can " +
                 "never drift from this value. The shoulder has no limit (reference: Join(..., limited: false)).")]
        public float LegAngleLimit = 45f;
    }
}
