using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Doctor Harley's walk and posture tuning. Defaults are the reference prefab's HarleyLocomotion values
    /// (Melon_Sandbox_Reconstructed, <c>GameObject/DoctorHarley.prefab</c>); distances are in the reference's units
    /// and scale with the root and with <see cref="bodyScale"/>.
    /// </summary>
    [Serializable]
    public sealed class HarleySettings
    {
        [Tooltip("The rig's size against the reference's (2026-12-10 art at 100 px per unit: 1.84). Every distance here and in the electric settings that is Harley's own (gait, reach, attack ranges and radii) is multiplied by it.")]
        [Min(0.01f)] public float bodyScale = 1f;

        [Header("Walk")]
        [Tooltip("Walking speed, rig units per second, toward the facing.")]
        [Min(0f)] public float walkSpeed = 1f;

        [Tooltip("Seconds from standing to full speed and back. A blocked step or a fall stops it at once.")]
        [Min(0f)] public float speedRampDuration = 0.5f;

        [Tooltip("Distance between footprints.")]
        [Min(0.05f)] public float stepLength = 0.8f;

        [Min(0f)] public float stepHeight = 0.15f;

        [Tooltip("Share of the cycle a foot spends in the air. Under 0.5 leaves a moment on both feet.")]
        [Range(0.25f, 0.5f)] public float swingDuty = 0.4f;

        [Tooltip("Step rate against speed.")]
        [Min(0f)] public float cadenceScale = 1f;

        [Min(0f)] public float minCadence = 0.1f;

        [Tooltip("Longest a leg stretches, as a share of its length: the robot leg always stays a little bent.")]
        [Range(0.7f, 0.99f)] public float legMaxExtend = 0.95f;

        [Tooltip("Crouch at placement so the legs can reach a full stride.")]
        public bool autoCrouch = true;

        [Range(-0.4f, 0.4f)] public float legFoldKneeBias = 0.15f;

        [Range(90f, 160f)] public float legMaxJointTurn = 135f;

        [Header("Foot")]
        [Range(0f, 25f)] public float ankleSwingToeUp = 10f;

        [Range(0f, 40f)] public float toeOffCurl = 16f;

        [Range(0f, 20f)] public float heelCounterRoll = 6f;

        [Header("Ground")]
        [Tooltip("How far ahead of the trunk an obstacle stops the walk.")]
        [Min(0f)] public float obstacleLookAhead = 0.7f;

        [Tooltip("How far below the feet the ground is looked for.")]
        [Min(0f)] public float groundProbeDistance = 6f;

        [Tooltip("How far the ground may drop under the feet before the robot falls.")]
        [Min(0f)] public float groundStick = 0.6f;

        [Tooltip("Highest step up the feet take; higher ground ahead stops the walk.")]
        [Min(0f)] public float maxStepUp = 0.25f;

        [Tooltip("Height band above standing height in which a lying pelvis may get up.")]
        [Min(0f)] public float standBand = 0.4f;

        [Header("Trunk")]
        [Tooltip("Forward lean while walking, degrees.")]
        public float leanAngle = 35f;

        [Tooltip("Lean rocking on each step, degrees.")]
        public float wobbleAngle = 7f;

        [Tooltip("How far the trunk sinks as the weight shifts.")]
        [Min(0f)] public float bodySagDepth = 0.07f;

        [Min(0f)] public float springStiffness = 70f;

        [Min(0f)] public float springDamping = 10f;

        [Tooltip("Share of the spawn fall's speed the trunk spring takes on at touchdown, so the body sinks and rebounds instead of stopping dead.")]
        [Range(0f, 1f)] public float landingGive = 0.5f;

        [Tooltip("Fastest the trunk is pushed down at a touchdown, reference units per second (scaled with the body): caps how deep a high drop sinks him.")]
        [Min(0f)] public float landingMaxSpeed = 3f;

        [Tooltip("Head nod with the arm swing, degrees.")]
        public float headSwing = 20f;

        [Range(0f, 1f)] public float headSwingPhase = 0.5f;

        [Tooltip("Upper trunk turn after the arms, degrees.")]
        public float torsoFollow = 5f;

        [Range(0f, 1f)] public float torsoFollowPhase = 0.4f;

        [Header("Arms")]
        [Tooltip("Hand height below the shoulder at the low point of the swing.")]
        [Min(0f)] public float armHangDrop = 1.3f;

        [Tooltip("Forward/back reach of the hand swing.")]
        [Min(0f)] public float armSwingForward = 0.75f;

        [Tooltip("Hand lift on the back swing: the arm folds, the elbow rises behind.")]
        [Min(0f)] public float armBackLift = 0.8f;

        [Range(0.7f, 1f)] public float armMaxExtend = 0.92f;

        [Min(0f)] public float armBendSmoothing = 10f;

        [Min(0f)] public float armPassDip = 0.3f;

        [Tooltip("How fast the hands follow their swing target; lower is looser.")]
        [Range(1f, 20f)] public float armLagSpeed = 7f;

        [Header("Drag")]
        [Tooltip("Horizontal pull, units, a drag must exceed before the robot steps after the pointer.")]
        [Min(0f)] public float dragFollowDeadZone = 0.1f;

        [Tooltip("Walk speed share gained per unit of horizontal pull past the dead zone.")]
        [Min(0f)] public float dragFollowSpeedGain = 3f;

        [Tooltip("Fastest it steps after a drag, as a share of its walk speed.")]
        [Min(0f)] public float dragMaxFollowSpeedScale = 1.5f;

        [Tooltip("Horizontal pull, units, past which a drag tips it over into a ragdoll.")]
        [Min(0f)] public float dragBalanceDistance = 0.8f;

        [Tooltip("Lift, units, past which a drag pulls it off its feet into a ragdoll.")]
        [Min(0f)] public float dragLiftDistance = 0.3f;

        [Header("Getting up")]
        [Tooltip("Gets up on its own once settled upright on the ground.")]
        public bool autoStand = true;

        [Tooltip("Seconds it lies at least before getting up. The reference had none: its knock-downs came with a knock-back that kept the pelvis moving, while a hit here (a bullet, a zombie) carries none and the robot would stand again at once. The port's own value.")]
        [Min(0f)] public float minDownSeconds = 1.5f;

        [Tooltip("Settled: pelvis slower than this, units per second.")]
        [Min(0f)] public float settleSpeed = 2f;

        [Tooltip("Settled: pelvis turning slower than this, degrees per second.")]
        [Min(0f)] public float settleAngularSpeed = 200f;

        [Tooltip("Seconds lying settled after which it gets up however it lies. The reference had no such rule: a robot fallen flat stayed down until a player stood it up; a monster here has no player to do that. The port's own value.")]
        [Min(0f)] public float getUpAnywaySeconds = 2.5f;

        [Tooltip("How far from upright the trunk may lie and still get up, degrees.")]
        [Range(0f, 180f)] public float uprightTolerance = 60f;

        [Tooltip("Seconds of the blend from the lying pose into the standing one.")]
        [Min(0.01f)] public float standUpDuration = 1f;

        [Header("Knock-down")]
        [Tooltip("Seconds after a spawn during which nothing knocks the robot down, as the reference's spawn landing.")]
        [Min(0f)] public float spawnProtectionSeconds = 1f;

        [Header("Electric attacks")]
        public HarleyElectricSettings electric = new HarleyElectricSettings();
    }
}
