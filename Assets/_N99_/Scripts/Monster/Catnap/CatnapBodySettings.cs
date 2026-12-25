using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// How Catnap's body is carried (GD 2026-11-30): two suspension springs, one per leg pair, hold each torso piece at
    /// ride height over its own paws, a traction law walks it, and posture servos hold the waist and the neck. The
    /// spring, traction and stand-hold gains start from The Prototype's tuned values.
    /// </summary>
    [Serializable]
    public sealed class CatnapBodySettings
    {
        [Tooltip("Walking speed, units/s (GD 2026-11-30): a manual walk and a hunt near its target.")]
        [Min(0f)]
        [SerializeField] private float walkSpeed = 1.2f;

        [Tooltip("Chasing speed, units/s (GD 2026-11-30): a hunt toward a target farther than the chase distance.")]
        [Min(0f)]
        [SerializeField] private float chaseSpeed = 2f;

        [Tooltip("A hunted target farther than this, units, is chased; nearer, walked to.")]
        [Min(0f)]
        [SerializeField] private float chaseDistance = 5f;

        [Tooltip("Share of the walk speed left with a leg missing (GD 2026-11-30, option A: half).")]
        [Range(0f, 1f)]
        [SerializeField] private float limpSpeedShare = 0.5f;

        [Tooltip("How fast the walk command follows the input, input units per second.")]
        [Min(0f)]
        [SerializeField] private float inputRate = 4f;

        [Tooltip("How much lower than the art the hips ride, units (GD 2026-12-01: 0.30, was 0.18). Bent legs reach farther "
            + "along the ground: at 0.18 the legs ran out of reach mid-stance and stepped twice a cycle.")]
        [Min(0f)]
        [SerializeField] private float rideDrop = 0.3f;

        [Tooltip("How fast the hips rise back to the art's height once Catnap stops walking, and sink to the walking "
            + "height when it sets off, units per second (GD 2026-12-02: it stands and attacks at the art's height, as "
            + "in the accepted mock-ups, and walks lower).")]
        [Min(0.01f)]
        [SerializeField] private float standRiseRate = 0.75f;

        [Tooltip("How far the chest sinks while one fore leg carries it alone, units: deepest at the other fore paw's "
            + "mid-swing, none as it lands. A cat's chest sinks between its shoulders onto the loaded leg.")]
        [Min(0f)]
        [SerializeField] private float chestDip = 0.06f;

        [Tooltip("Suspension spring, (units/s²) per unit of height error.")]
        [Min(0f)]
        [SerializeField] private float suspensionStiffness = 80f;

        [Tooltip("Suspension damping, (units/s²) per unit/s along the normal.")]
        [Min(0f)]
        [SerializeField] private float suspensionDamping = 14f;

        [Tooltip("Suspension integral gain, per second; carries the sag the spring alone leaves.")]
        [Min(0f)]
        [SerializeField] private float suspensionIntegral = 8f;

        [Tooltip("Ceiling of the suspension integral, units/s².")]
        [Min(0f)]
        [SerializeField] private float maxSuspensionIntegral = 12f;

        [Tooltip("Ceiling of one pair's suspension acceleration, units/s².")]
        [Min(0f)]
        [SerializeField] private float maxSuspensionAccel = 30f;

        [Tooltip("Traction gain, (units/s²) per unit/s of speed error.")]
        [Min(0f)]
        [SerializeField] private float tractionGain = 10f;

        [Tooltip("Traction ceiling, units/s².")]
        [Min(0f)]
        [SerializeField] private float maxTraction = 20f;

        [Tooltip("Standing, the pull back over the spot it stopped at, (units/s²) per unit.")]
        [Min(0f)]
        [SerializeField] private float standGain = 20f;

        [Tooltip("Standing, a body moved this far off its spot takes the new place as its spot, units.")]
        [Min(0f)]
        [SerializeField] private float standRecapture = 2f;

        [Tooltip("Speed error past which traction starts yielding to an outside push, units/s.")]
        [Min(0.5f)]
        [SerializeField] private float yieldSpeed = 3f;

        [Tooltip("Traction is gone at this many yield speeds of error.")]
        [Min(1f)]
        [SerializeField] private float yieldFadeEnd = 2f;

        [Tooltip("How far below the hips the ground probes reach, in ride heights.")]
        [Min(1f)]
        [SerializeField] private float probeRangeFactor = 1.6f;

        [Tooltip("Posture servo gain (waist and neck), degrees/s per degree.")]
        [Min(0f)]
        [SerializeField] private float postureGain = 12f;

        [Tooltip("Posture servo speed ceiling, degrees/s.")]
        [Min(0f)]
        [SerializeField] private float postureMaxSpeed = 360f;

        [Tooltip("Waist motor torque ceiling per kg carried by the chest.")]
        [Min(0f)]
        [SerializeField] private float waistTorquePerKilogram = 60f;

        [Tooltip("Neck motor torque ceiling per kg of the head.")]
        [Min(0f)]
        [SerializeField] private float neckTorquePerKilogram = 40f;

        [Tooltip("Spine sway with the gait, degrees either way at the waist (a cat's undulation).")]
        [Min(0f)]
        [SerializeField] private float spineSway = 4f;

        [Tooltip("Share of the body's tilt the neck turns against, so the head stays level as a cat's does.")]
        [Range(0f, 1f)]
        [SerializeField] private float headStabilization = 1f;

        [Tooltip("A dragged rig clear of support loses this many times its turn rate per second, so it settles hanging.")]
        [Min(0f)]
        [SerializeField] private float heldSwingDamping = 3f;

        [Tooltip("A pair counts fully standing up to this much above its ride height, units; its support fades out to the probe's range.")]
        [Min(0f)]
        [SerializeField] private float supportSlack = 0.4f;

        [Tooltip("How fast the support share follows the probes, seconds to swing fully.")]
        [Min(0.01f)]
        [SerializeField] private float supportLead = 0.08f;

        [Tooltip("Air-righting reflex: turn toward upright, (rad/s²) per radian, on the rig's inertia (GD 2026-11-30: lands on its feet).")]
        [Min(0f)]
        [SerializeField] private float rightingStiffness = 30f;

        [Tooltip("Air-righting damping, (rad/s²) per rad/s.")]
        [Min(0f)]
        [SerializeField] private float rightingDamping = 8f;

        [Tooltip("Ceiling of the air-righting angular acceleration, rad/s².")]
        [Min(0f)]
        [SerializeField] private float maxRightingAccel = 100f;

        [Tooltip("Getting off its back, how far over its own radius the hop lifts the rig, units: room for the air-righting "
            + "reflex to turn it feet-down clear of the ground.")]
        [Min(0f)]
        [SerializeField] private float rollClearance = 0.3f;

        public float SupportSlack => this.supportSlack;

        public float SupportLead => this.supportLead;

        public float RightingStiffness => this.rightingStiffness;

        public float RightingDamping => this.rightingDamping;

        public float MaxRightingAccel => this.maxRightingAccel;

        public float RollClearance => this.rollClearance;

        public float WalkSpeed => this.walkSpeed;

        public float ChaseSpeed => this.chaseSpeed;

        public float ChaseDistance => this.chaseDistance;

        public float LimpSpeedShare => this.limpSpeedShare;

        public float InputRate => this.inputRate;

        public float RideDrop => this.rideDrop;

        public float StandRiseRate => this.standRiseRate;

        public float ChestDip => this.chestDip;

        public float SuspensionStiffness => this.suspensionStiffness;

        public float SuspensionDamping => this.suspensionDamping;

        public float SuspensionIntegral => this.suspensionIntegral;

        public float MaxSuspensionIntegral => this.maxSuspensionIntegral;

        public float MaxSuspensionAccel => this.maxSuspensionAccel;

        public float TractionGain => this.tractionGain;

        public float MaxTraction => this.maxTraction;

        public float StandGain => this.standGain;

        public float StandRecapture => this.standRecapture;

        public float YieldSpeed => this.yieldSpeed;

        public float YieldFadeEnd => this.yieldFadeEnd;

        public float ProbeRangeFactor => this.probeRangeFactor;

        public float PostureGain => this.postureGain;

        public float PostureMaxSpeed => this.postureMaxSpeed;

        public float WaistTorquePerKilogram => this.waistTorquePerKilogram;

        public float NeckTorquePerKilogram => this.neckTorquePerKilogram;

        public float SpineSway => this.spineSway;

        public float HeadStabilization => this.headStabilization;

        public float HeldSwingDamping => this.heldSwingDamping;
    }
}
