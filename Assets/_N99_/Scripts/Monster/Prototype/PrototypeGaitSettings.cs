using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The six-leg gait and the leg drive. The step rhythm (duty, cadence, stride, pair stagger), the stance target
    /// (sag, press, tilt) and the servo gain and speed ceiling are the reference's <c>SpiderLocomotion</c> and Prototype
    /// prefab's; the body is the reference's length, so its lengths carry over 1:1. The outer legs are driven by
    /// velocity (see <see cref="PrototypeHingeLeg.Drive"/>); their give is the reference motors' angular acceleration
    /// ceiling, torque over the inertia each joint moves.
    /// </summary>
    [Serializable]
    public sealed class PrototypeGaitSettings
    {
        // The hip's acceleration ceiling, degrees/s²: the reference's hip motor torque over the leg's inertia.
        private const float HipAcceleration = 48400f;

        [Tooltip("Peak foot lift of a step at full speed, units (reference StepLift 0.6). Half of it at a crawl.")]
        [Min(0f)]
        [SerializeField] private float stepHeight = 0.6f;

        [Tooltip("A planted foot is aimed this far into the ground, units, but never more than 0.85 of how far it already is above its anchor (reference FootPress 0.15).")]
        [Min(0f)]
        [SerializeField] private float press = 0.15f;

        [Tooltip("A planted foot's target follows the body's height error along the normal up to this far, units, so the legs flex with the suspension instead of fighting it (reference MaxLegSag 0.35).")]
        [Min(0f)]
        [SerializeField] private float maxLegSag = 0.35f;

        [Tooltip("A planted foot's target moves along the normal by the body's tilt error times its distance from the body, times this, so the legs lean into a correction (reference TiltCompensation 0.8).")]
        [Min(0f)]
        [SerializeField] private float tiltCompensation = 0.8f;

        [Tooltip("Shortest half stride, units (reference 0.15).")]
        [Min(0.01f)]
        [SerializeField] private float minStride = 0.15f;

        [Tooltip("Standing, while any foot is planted further than this along the surface from its plant spot, every leg steps in its window, units (reference RegroomTolerance 0.3).")]
        [Min(0f)]
        [SerializeField] private float regroomDrift = 0.3f;

        [Tooltip("Walking, a foot left further than this many working ranges from its plant spot along the surface steps out of turn (reference OutOfTurnStretch 1.2).")]
        [Min(0f)]
        [SerializeField] private float outOfTurnStretch = 1.2f;

        [Tooltip("How fast the speed the rhythm follows tracks the body's actual speed, 1/s (reference SpeedFollow 6). Unfiltered, every jolt of the suspension moved the landing spots.")]
        [Min(0f)]
        [SerializeField] private float speedFollow = 6f;

        [Tooltip("The stations' height spread at which the ground counts as fully rough, units (reference ScrambleSpread 0.25). Over it, no two legs swing at once.")]
        [Min(0.01f)]
        [SerializeField] private float scrambleSpread = 0.25f;

        [Tooltip("How fast the roughness follows the ground, 1/s (reference RoughFollow 4).")]
        [Min(0f)]
        [SerializeField] private float roughFollow = 4f;

        [Tooltip("The stride's share on fully rough ground (reference RoughStride 0.3).")]
        [Range(0f, 1f)]
        [SerializeField] private float roughStride = 0.3f;

        [Tooltip("The step height's multiplier on fully rough ground (reference RoughLift 1.8).")]
        [Min(1f)]
        [SerializeField] private float roughLift = 1.8f;

        [Tooltip("A landing is laid no further along the surface than the leg reaches at this share of its reach, at its hip's height (reference PlantReach 0.9): a straightened leg lands and jitters there.")]
        [Range(0f, 1f)]
        [SerializeField] private float plantReach = 0.9f;

        [Tooltip("A landing's offset along the surface from the hip is held within this many working ranges (reference HipSpan 1.5).")]
        [Min(0f)]
        [SerializeField] private float hipSpan = 1.5f;

        [Tooltip("A step is refused, and the leg stays planted, while its landing's surface lies further below the hip than this share of the leg's reach (reference SwingReachLimit 1).")]
        [Min(0f)]
        [SerializeField] private float swingReachLimit = 1f;

        [Tooltip("A planted claw lets go once its surface lies deeper below the hip than this share of the leg's reach (reference UnreachEnter 0.97).")]
        [Range(0f, 1f)]
        [SerializeField] private float unreachEnter = 0.97f;

        [Tooltip("An unplanted claw takes hold again once its surface lies within this share of the leg's reach below the hip (reference UnreachExit 0.95); below the letting-go share, so it does not chatter.")]
        [Range(0f, 1f)]
        [SerializeField] private float unreachExit = 0.95f;

        [Tooltip("The rhythm counts the tracked speed up to this many times the commanded one, so a body carried faster than it walks still steps fast enough (reference GaitSpeedHeadroom 1.6).")]
        [Min(1f)]
        [SerializeField] private float speedHeadroom = 1.6f;

        [Tooltip("Slowest step cadence, Hz (reference CadenceFloor 0.7). Also the cadence of re-grooming steps while standing.")]
        [Min(0.01f)]
        [SerializeField] private float cadenceFloor = 0.7f;

        [Tooltip("Fastest step cadence, Hz (reference 3.5).")]
        [Min(0.01f)]
        [SerializeField] private float maxCadence = 3.5f;

        [Tooltip("Phase stagger between leg pairs, front to back, as a share of the cycle (reference PairStagger 0.1).")]
        [Range(0f, 0.5f)]
        [SerializeField] private float pairStagger = 0.1f;

        [Tooltip("Two claws stand on different surfaces when their normals' dot is below this (reference CrossoverPlantDot 0.7).")]
        [Range(-1f, 1f)]
        [SerializeField] private float surfaceDot = 0.7f;

        [Tooltip("Walking, a leg looks this many of its reaches ahead of its hip, along the surface, for a surface to grab (reference ObstacleProbeSpan 1.25).")]
        [Min(0f)]
        [SerializeField] private float grabLook = 1.25f;

        [Tooltip("A surface ahead is grabbed within this share of the leg's reach from its hip (reference GrabReach 0.8).")]
        [Min(0f)]
        [SerializeField] private float grabReach = 0.8f;

        [Tooltip("A claw put on a surface ahead climbs it no higher than this share of the leg's reach above the hip (reference ClawRise 0.9).")]
        [Min(0f)]
        [SerializeField] private float clawRise = 0.9f;

        [Tooltip("With claws on two surfaces, the rearmost one stretched past this share of its reach steps over to the new surface (reference CrossoverReleaseReach 0.82).")]
        [Min(0f)]
        [SerializeField] private float transferStretch = 0.82f;

        [Tooltip("A swing from one surface to another, or a claw letting go to step over to one, is driven this many times faster and stiffer (reference CrossoverSwingSpeedScale 1.5, which scales the speed alone; on the speed alone ours stopped short of a wall's top).")]
        [Min(1f)]
        [SerializeField] private float crossingSwingScale = 1.5f;

        [Tooltip("A planted claw keeps its anchor while it is within this share of the leg's grab reach from the hip; further, it is re-planted on ground within reach (half a lead ahead when walking), and lets go and hangs only with none (reference ReplantTrigger 1.05).")]
        [Min(0f)]
        [SerializeField] private float replantTrigger = 1.05f;

        [Tooltip("Leg servo gain on the angle error, 1/s (reference prefab 30).")]
        [Min(0f)]
        [SerializeField] private float legGain = 30f;

        [Tooltip("Leg servo speed ceiling, degrees/s (reference prefab 600).")]
        [Min(0f)]
        [SerializeField] private float legMaxSpeed = 600f;

        [Tooltip("Gain and acceleration multiplier on a swinging leg, ramping in over the first 12 % of the swing (reference SwingSpeedScale and SwingTorqueScale 3). An outer leg's speed ceiling is not boosted, as the reference's motor keeps its own; a middle leg's shift and slide speeds are, as the reference's are.")]
        [Min(1f)]
        [SerializeField] private float swingBoost = 3f;

        [Tooltip("Share of the swing boost a step gets at a standstill, rising to all of it at full speed (reference SwingBoostAtRest 0.5).")]
        [Range(0f, 1f)]
        [SerializeField] private float swingBoostAtRest = 0.5f;

        [Tooltip("The give of an outer leg's joints, hip to claw: how fast each joint can change its turn rate, degrees/s². The reference's motor torque (150 at the hip, × 0.9 per joint down the chain) over the inertia of the segment it turns about its joint, which is what a 2D solver's joint motor moves; a push or a load harder than that bends the joint until its drive catches up.")]
        [Min(0f)]
        [SerializeField] private float[] legAcceleration = { HipAcceleration, 31300f, 51100f, 50700f, 31300f };

        [Tooltip("Gain of the motors that hold the rider's body on the core, the head on the rider and the rider's arms, 1/s (reference posture servo 20).")]
        [Min(0f)]
        [SerializeField] private float postureGain = 20f;

        [Tooltip("Speed ceiling of the posture motors, degrees/s (reference 600).")]
        [Min(0f)]
        [SerializeField] private float postureMaxSpeed = 600f;

        [Tooltip("Speed ceiling of the rider arms' posture motors, degrees/s (reference PrototypeArmPosture 200).")]
        [Min(0f)]
        [SerializeField] private float armMaxSpeed = 200f;

        [Tooltip("A rider arm's posture motor asks for no more speed than it can brake from at this deceleration within the error left, degrees/s² (reference 90): the arm settles into its pose instead of snapping to it.")]
        [Min(0f)]
        [SerializeField] private float armBrakeAcceleration = 90f;

        [Tooltip("Angle error below which a rider arm's posture motor holds instead of chasing, degrees (reference 2).")]
        [Min(0f)]
        [SerializeField] private float armDeadzone = 2f;

        [Tooltip("Torque ceiling of the seat's posture motor per kilogram it carries (the rider, its head and arms), N·m/kg. 27.8 is the reference's 200 on its 7.2 kg, so the lighter auto-mass rider here feels the same.")]
        [Min(0f)]
        [SerializeField] private float seatTorquePerKilogram = 27.8f;

        [Tooltip("Torque ceiling of the neck's posture motor per kilogram of head, N·m/kg: the reference's 10000 on 3 kg, a head held rigid.")]
        [Min(0f)]
        [SerializeField] private float neckTorquePerKilogram = 3333f;

        [Tooltip("Torque ceiling of each rider arm's posture motor per kilogram of arm, N·m/kg: the reference's 80 on its 1.6 kg arm.")]
        [Min(0f)]
        [SerializeField] private float armTorquePerKilogram = 50f;

        [Tooltip("Gain of the servo that slides each claw arm back to its rest place, 1/s (reference PostureSlideGain 12).")]
        [Min(0f)]
        [SerializeField] private float tailSlideGain = 12f;

        [Tooltip("Speed ceiling of the claw arms' slide servo, u/s (reference 6).")]
        [Min(0f)]
        [SerializeField] private float tailSlideMaxSpeed = 6f;

        [Tooltip("Slide error below which a claw arm's servo holds instead of chasing, u (reference 0.01).")]
        [Min(0f)]
        [SerializeField] private float tailSlideDeadzone = 0.01f;

        [Tooltip("Force ceiling of the claw arms' slide servo per kilogram of arm, m/s². This is the stiffness: lower, an arm yields further to a push before it springs back. 50 is the reference's force 50 on its 1 kg arm, so the lighter auto-mass arms here feel the same.")]
        [Min(0f)]
        [SerializeField] private float tailSlideAcceleration = 50f;

        public float StepHeight => this.stepHeight;
        public float Press => this.press;
        public float MaxLegSag => this.maxLegSag;
        public float TiltCompensation => this.tiltCompensation;
        public float SpeedHeadroom => this.speedHeadroom;
        public float SwingBoostAtRest => this.swingBoostAtRest;
        public float MinStride => this.minStride;
        public float RegroomDrift => this.regroomDrift;
        public float OutOfTurnStretch => this.outOfTurnStretch;
        public float SpeedFollow => this.speedFollow;
        public float ScrambleSpread => this.scrambleSpread;
        public float RoughFollow => this.roughFollow;
        public float RoughStride => this.roughStride;
        public float RoughLift => this.roughLift;
        public float PlantReach => this.plantReach;
        public float HipSpan => this.hipSpan;
        public float SwingReachLimit => this.swingReachLimit;
        public float UnreachEnter => this.unreachEnter;
        public float UnreachExit => this.unreachExit;
        public float CadenceFloor => this.cadenceFloor;
        public float MaxCadence => this.maxCadence;
        public float PairStagger => this.pairStagger;
        public float SurfaceDot => this.surfaceDot;
        public float GrabLook => this.grabLook;
        public float GrabReach => this.grabReach;
        public float ClawRise => this.clawRise;
        public float TransferStretch => this.transferStretch;
        public float CrossingSwingScale => this.crossingSwingScale;

        public float ReplantTrigger => this.replantTrigger;
        public float LegGain => this.legGain;
        public float LegMaxSpeed => this.legMaxSpeed;
        public float SwingBoost => this.swingBoost;

        /// <summary>The acceleration ceiling of an outer leg's joint <paramref name="joint"/> (0 at the hip),
        /// degrees/s²; the last entry serves any joint past the list, and a list emptied in the Inspector falls back
        /// to the hip's authored ceiling rather than throwing every step.</summary>
        public float LegAcceleration(int joint)
        {
            if (this.legAcceleration.Length == 0) return HipAcceleration;
            return Mathf.Max(0f, this.legAcceleration[Mathf.Min(joint, this.legAcceleration.Length - 1)]);
        }

        public float PostureGain => this.postureGain;
        public float PostureMaxSpeed => this.postureMaxSpeed;
        public float ArmMaxSpeed => this.armMaxSpeed;
        public float ArmBrakeAcceleration => this.armBrakeAcceleration;
        public float ArmDeadzone => this.armDeadzone;
        public float SeatTorquePerKilogram => this.seatTorquePerKilogram;
        public float NeckTorquePerKilogram => this.neckTorquePerKilogram;
        public float ArmTorquePerKilogram => this.armTorquePerKilogram;
        public float TailSlideGain => this.tailSlideGain;
        public float TailSlideMaxSpeed => this.tailSlideMaxSpeed;
        public float TailSlideDeadzone => this.tailSlideDeadzone;
        public float TailSlideAcceleration => this.tailSlideAcceleration;
    }
}
