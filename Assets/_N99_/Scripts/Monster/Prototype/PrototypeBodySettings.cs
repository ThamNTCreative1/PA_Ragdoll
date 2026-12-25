using System;
using UnityEngine;
using UnityEngine.Serialization;

namespace Sandbox.Monster
{
    /// <summary>
    /// How The Prototype's body is carried: ride height, the per-pair suspension, the alignment to the surface and
    /// the traction toward the commanded speed. The suspension and traction gains are the reference's
    /// (<c>SpiderLocomotion</c> on its Prototype prefab); they are accelerations, so they hold at this project's 60 Hz.
    /// The alignment is a PD on the rig's rotational inertia, retuned for 60 Hz. Move Speed is GDD Config → Monster.
    /// </summary>
    [Serializable]
    public sealed class PrototypeBodySettings
    {
        [Tooltip("Walking speed along the surface, units/s: Config -> Monster Move Speed 4 (GD 2026-11-27; the reference's 2.56 before).")]
        [Min(0f)]
        [SerializeField] private float moveSpeed = 4f;

        [Tooltip("The speed the gait reaches its longest stride and shortest duty at, units/s. Below it the steps shorten and the feet stand longer. 5, over Move Speed 4 (2026-11-27): at the reference's MaxSpeed 4 the back legs, walking at 4, swung up to 3 u over the floor, their servos too slow for the longest stride.")]
        [Min(0.1f)]
        [SerializeField] private float gaitTopSpeed = 5f;

        [Tooltip("How fast the walk input follows the brain's command, per second (reference 5).")]
        [Min(0f)]
        [SerializeField] private float inputRate = 5f;

        [Tooltip("Height of the core's origin over the planted claws the body is held at, units. The reference's core stands 1.62 over the floor with its hips 1.41 up, half its leg's length (2.84); ours stands where its hips are the same share of our longer legs (3.38): hips 1.68 up, core 1.89 (GD 2026-11-25, measured against the reference's proportions).")]
        [Min(0.1f)]
        [FormerlySerializedAs("hipHeight")]
        [SerializeField] private float rideHeight = 1.92f;

        [Tooltip("The ground probes reach this many ride heights below the body (reference ProbeRange 2.4).")]
        [Min(1f)]
        [SerializeField] private float probeRangeFactor = 2.4f;

        [Tooltip("A core higher over the ground than this many ride heights counts as no support at all; support fades in linearly below it (reference LiftReleaseFactor 2).")]
        [Min(1.01f)]
        [SerializeField] private float liftReleaseFactor = 2f;

        [Tooltip("Ground probe stations along the core's x axis through its origin, units (reference SensorSpan 0.9: -0.9, 0, 0.9).")]
        [SerializeField] private float[] stations = { -0.9f, 0f, 0.9f };

        [Tooltip("Suspension spring, 1/s² (reference 80).")]
        [Min(0f)]
        [SerializeField] private float suspensionStiffness = 80f;

        [Tooltip("Suspension damping, 1/s (reference 14).")]
        [Min(0f)]
        [SerializeField] private float suspensionDamping = 14f;

        [Tooltip("Suspension integral gain, 1/s³ (reference 8); it carries the loose parts' weight.")]
        [Min(0f)]
        [SerializeField] private float suspensionIntegral = 8f;

        [Tooltip("Clamp of the suspension integral, units/s² (reference 12).")]
        [Min(0f)]
        [SerializeField] private float maxSuspensionIntegral = 12f;

        [Tooltip("Clamp of each pair's suspension acceleration, units/s² (reference 30).")]
        [Min(0f)]
        [SerializeField] private float maxSuspensionAccel = 30f;

        [Tooltip("Seconds a pair's share of the suspension takes to follow its standing legs (reference 0.08).")]
        [Min(0.001f)]
        [SerializeField] private float suspensionLead = 0.08f;

        [Tooltip("Alignment to the surface, 1/s² on the rig's rotational inertia.")]
        [Min(0f)]
        [SerializeField] private float alignStiffness = 60f;

        [Tooltip("Alignment damping, 1/s.")]
        [Min(0f)]
        [SerializeField] private float alignDamping = 14f;

        [Tooltip("Clamp of the alignment's angular acceleration, rad/s².")]
        [Min(0f)]
        [SerializeField] private float maxAlignAccel = 120f;

        [Tooltip("Traction gain on the speed error, 1/s (reference AccelGain 10).")]
        [Min(0f)]
        [SerializeField] private float tractionGain = 10f;

        [Tooltip("Clamp of the traction acceleration, units/s² (reference MaxAccel 20).")]
        [Min(0f)]
        [SerializeField] private float maxTraction = 20f;

        [Tooltip("Standing, the body is held over the spot it stopped at with this gain, 1/s² (reference StandGain 20).")]
        [Min(0f)]
        [SerializeField] private float standGain = 20f;

        [Tooltip("Standing, a drift past this many units re-captures the spot instead of pulling back (reference 2).")]
        [Min(0f)]
        [SerializeField] private float standRecapture = 2f;

        [Tooltip("Speed error at which traction starts to yield to an outside push, units/s (reference YieldSpeed 3).")]
        [Min(0.5f)]
        [SerializeField] private float yieldSpeed = 3f;

        [Tooltip("Traction is gone at this many yield speeds of error (reference YieldFadeEnd 2).")]
        [Min(1f)]
        [SerializeField] private float yieldFadeEnd = 2f;

        [Tooltip("The surface normal's target follows the probes at this rate, per second (reference 5).")]
        [Min(0f)]
        [SerializeField] private float normalFollow = 5f;

        [Tooltip("The surface normal turns toward its target at up to this rate, degrees/s (reference 260).")]
        [Min(0f)]
        [SerializeField] private float normalTurnSpeed = 260f;

        [Tooltip("Seconds without support after which the surface normal snaps back to straight up (reference 0.2).")]
        [Min(0f)]
        [SerializeField] private float forgetDelay = 0.2f;

        [Tooltip("Walking, a wall within this many units ahead tilts the surface normal toward it so the body climbs (reference WallLookAhead 2.6).")]
        [Min(0f)]
        [SerializeField] private float wallProbeLength = 2.6f;

        [Tooltip("Weight of a wall right ahead against the ground probes' normals, fading to 0 at the probe's end (reference WallNormalWeight 5).")]
        [Min(0f)]
        [SerializeField] private float wallWeight = 5f;

        [Tooltip("Wall probes cast forward from the front station, from the core's origin down to this many units below it (reference WallProbeDepth 0.5, 3 rows).")]
        [Min(0f)]
        [SerializeField] private float wallProbeDepth = 0.5f;

        [Tooltip("A station whose ray down finds nothing casts again this many degrees back from the motion, so the body wraps over an edge (reference CornerSeekAngle 60).")]
        [Range(0f, 90f)]
        [SerializeField] private float cornerSeekAngle = 60f;

        [Tooltip("Walking, the drop probe looks this many ride heights past the front station for ground ahead (reference DropLook 1).")]
        [Min(0f)]
        [SerializeField] private float dropLook = 1f;

        [Tooltip("With no ground ahead, the ledge's face is looked for this many ride heights below the surface (reference DropFaceDepth 1).")]
        [Min(0f)]
        [SerializeField] private float dropFaceDepth = 1f;

        [Tooltip("Weight of a ledge's face, as a share of the wall weight (reference DropWeight 0.6).")]
        [Min(0f)]
        [SerializeField] private float dropWeight = 0.6f;

        [Tooltip("Weight of the planted claws' mean normal against the probes' normal in the alignment (reference StanceNormalWeight 2).")]
        [Min(0f)]
        [SerializeField] private float stanceNormalWeight = 2f;

        [Tooltip("Coming down from no support, a surface steeper than this normal y is not caught while the body moves faster than the catch speed (reference SteepCatchNormalY 0.5).")]
        [Range(-1f, 1f)]
        [SerializeField] private float steepCatchNormalY = 0.5f;

        [Tooltip("Units/s above which a steep surface is not caught (reference WallCatchSpeed 2.5).")]
        [Min(0f)]
        [SerializeField] private float wallCatchSpeed = 2.5f;

        [Tooltip("Coming down from no support, a surface whose normal is this far against the body's up is not caught (reference InvertedCatchDot -0.1).")]
        [Range(-1f, 1f)]
        [SerializeField] private float invertedCatchDot = -0.1f;

        [Tooltip("How fast the remembered top speed fades, units/s² (reference ThrowMemoryFade 8).")]
        [Min(0f)]
        [SerializeField] private float speedMemoryFade = 8f;

        [Tooltip("While the claws stand on two surfaces, the walk is held to this speed, units/s (reference CrossoverSpeedLimit 2.8).")]
        [Min(0.1f)]
        [SerializeField] private float crossoverSpeed = 2.8f;

        [Tooltip("The walk's speed ceiling recovers at this rate after a crossing, units/s² (reference CrossoverSpeedRecovery 6).")]
        [Min(0.1f)]
        [SerializeField] private float crossoverRecovery = 6f;

        [Tooltip("A slider pulled this far past its limits (a telescope leg yanked out by a drag) is put back on them, units (reference JointGuard SlipLimit 0.25).")]
        [Min(0f)]
        [SerializeField] private float slipLimit = 0.25f;

        [Tooltip("Held by a drag off the ground, the rig's swing about the grip loses this share of its turn rate per second (a couple about its centre of mass). The reference settles hanging nose-down within a couple of swings; undamped, ours swung through upside down and on round.")]
        [Min(0f)]
        [SerializeField] private float heldSwingDamping = 3f;

        [Tooltip("A human or zombie inside a leg that passes through it, or under the body, is moved sideways away from the core at up to this speed, units/s (GD 2026-11-27), so the leg can collide with it again.")]
        [Min(0f)]
        [SerializeField] private float clearPushSpeed = 1.5f;

        [Tooltip("How fast each of that character's parts is brought up to the push speed, units/s²: low enough that a standing character slides rather than falls.")]
        [Min(0f)]
        [SerializeField] private float clearPushAcceleration = 15f;

        public float MoveSpeed => this.moveSpeed;
        public float GaitTopSpeed => this.gaitTopSpeed;
        public float InputRate => this.inputRate;
        public float RideHeight => this.rideHeight;
        public float ProbeRangeFactor => this.probeRangeFactor;
        public float LiftReleaseFactor => this.liftReleaseFactor;
        public float[] Stations => this.stations;
        public float SuspensionStiffness => this.suspensionStiffness;
        public float SuspensionDamping => this.suspensionDamping;
        public float SuspensionIntegral => this.suspensionIntegral;
        public float MaxSuspensionIntegral => this.maxSuspensionIntegral;
        public float MaxSuspensionAccel => this.maxSuspensionAccel;
        public float SuspensionLead => this.suspensionLead;
        public float AlignStiffness => this.alignStiffness;
        public float AlignDamping => this.alignDamping;
        public float MaxAlignAccel => this.maxAlignAccel;
        public float TractionGain => this.tractionGain;
        public float MaxTraction => this.maxTraction;
        public float StandGain => this.standGain;
        public float StandRecapture => this.standRecapture;
        public float YieldSpeed => this.yieldSpeed;
        public float YieldFadeEnd => this.yieldFadeEnd;
        public float NormalFollow => this.normalFollow;
        public float NormalTurnSpeed => this.normalTurnSpeed;
        public float ForgetDelay => this.forgetDelay;
        public float WallProbeLength => this.wallProbeLength;
        public float WallWeight => this.wallWeight;
        public float WallProbeDepth => this.wallProbeDepth;
        public float CornerSeekAngle => this.cornerSeekAngle;
        public float DropLook => this.dropLook;
        public float DropFaceDepth => this.dropFaceDepth;
        public float DropWeight => this.dropWeight;
        public float StanceNormalWeight => this.stanceNormalWeight;
        public float SteepCatchNormalY => this.steepCatchNormalY;
        public float WallCatchSpeed => this.wallCatchSpeed;
        public float InvertedCatchDot => this.invertedCatchDot;
        public float SpeedMemoryFade => this.speedMemoryFade;
        public float CrossoverSpeed => this.crossoverSpeed;
        public float CrossoverRecovery => this.crossoverRecovery;

        public float SlipLimit => this.slipLimit;
        public float HeldSwingDamping => this.heldSwingDamping;
        public float ClearPushSpeed => this.clearPushSpeed;
        public float ClearPushAcceleration => this.clearPushAcceleration;
    }
}
