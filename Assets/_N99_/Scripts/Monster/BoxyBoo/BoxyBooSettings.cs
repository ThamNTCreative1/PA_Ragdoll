using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>Which job a <see cref="BoxyBooLimb"/> does: its muscle and spring set, and the moves it can make.</summary>
    public enum BoxyBooLimbType
    {
        Arm = 0,
        Leg = 1,
        Head = 2,
    }

    /// <summary>How a limb segment is pulled to its target: a speed-capped velocity servo (the rest pose and the
    /// step) or a stiff spring-damper (the punch).</summary>
    public enum BoxyBooMuscleMode
    {
        VelocityServo = 0,
        SpringDamper = 1,
    }

    /// <summary>How far a limb's spring may stretch past its rest length, and how hard it pulls back.</summary>
    [Serializable]
    public sealed class BoxyBooStretchSettings
    {
        [Tooltip("Stretch, units, before the spring starts to resist.")]
        public float freeStretch;

        [Tooltip("Stretch, units, at which the limb tears off.")]
        public float maxStretch;

        [Tooltip("Pull back at the full stretch, newtons, rising with the square of the stretch past the free part.")]
        public float stretchResistance;
    }

    /// <summary>A limb's spring-damper muscle (the punch's drive and the ragdoll springs it falls back on).</summary>
    [Serializable]
    public sealed class BoxyBooSpringSettings
    {
        [Min(0f)] public float stiffness;
        [Min(0f)] public float damping;
        [Min(0f)] public float angularStiffness;
        [Min(0f)] public float angularDamping;
        public float forcePerSegment;
        public float torquePerSegment;
        [Range(0f, 1f)] public float gravityCompensation;

        [Tooltip("Degrees a segment may turn off its target before it is held there outright.")]
        [Range(0f, 90f)] public float swingLimit;

        [Tooltip("Passive damping of every segment's motion along x and y, newton-seconds per unit.")]
        [Min(0f)] public float resistanceX;
        [Min(0f)] public float resistanceY;

        [Tooltip("Frequency of the springs that hold a dead limb together, hertz.")]
        [Min(0f)] public float ragdollFrequency;
        [Range(0f, 1f)] public float ragdollDamping;
    }

    /// <summary>A limb's velocity-servo muscle: the rest pose and the walk.</summary>
    [Serializable]
    public sealed class BoxyBooMuscleSettings
    {
        [Tooltip("Wanted return speed per unit off target: the further off, the faster.")]
        public float returnGain;

        [Tooltip("Ceiling on the return speed, units per second.")]
        public float maxReturnSpeed;

        public float muscleForcePerSegment;
        public float muscleTorquePerSegment;
        [Range(0f, 1f)] public float gravityCompensation;

        [Tooltip("Degrees a segment may turn off its target before it is held there outright.")]
        [Range(0f, 90f)] public float swingLimit;

        [Min(0f)] public float rotationStiffness;
        [Min(0f)] public float rotationDamping;
    }

    /// <summary>
    /// Boxy Boo's tuning: the reference's BoxyBooConfig (Melon_Sandbox_Reconstructed,
    /// <c>MonoBehaviour/BoxyBooConfig.asset</c>). Every length and speed is already multiplied by the reference's
    /// <c>characterScale</c> of 0.6, which its config applied at runtime (<c>CreateScaled</c>); forces, curves and
    /// ratios are its own. Only what the ported moves use is kept: the fold into the box, the bite and the head dash
    /// are not ported.
    /// </summary>
    [Serializable]
    public sealed class BoxyBooSettings
    {
        private const float ReferenceScale = 0.6f;

        [Tooltip("The reference's characterScale: scales its arrival and dead-zone distances.")]
        public float characterScale = ReferenceScale;

        [Header("Stretch and tear")]
        public BoxyBooStretchSettings stretch = new BoxyBooStretchSettings() { freeStretch = 0.06f, maxStretch = 1.2f, stretchResistance = 2500f };

        [Tooltip("Shortest a limb may squeeze, as a share of its rest length.")]
        [Range(0f, 1f)] public float minCompression = 0.5f;

        public float compressionStiffness = 12000f;

        [Tooltip("Stretch resistance, newtons, at which the limb tears off.")]
        public float tearForce = 10500f;

        [Tooltip("Pull on the box, newtons, from a held limb near its full stretch.")]
        public float bodyPullForce = 520f;

        public AnimationCurve bodyPullCurve = new AnimationCurve(new Keyframe(0f, 0f, 1.7832321f, 1.7832321f), new Keyframe(0.7729741f, 1f, 0f, 0f), new Keyframe(1f, 1f, 0f, 0f));

        [Header("Freeze (the Ice Gun)")]
        [Min(0f)] public float freezeStretchResistanceBoost = 6.5f;
        [Min(0f)] public float freezeDamping = 16f;
        [Range(0f, 1f)] public float freezeBrittleness = 0.7f;
        [Range(0f, 1f)] public float freezeStabilizationInfluence = 1f;

        [Header("Box")]
        public float uprightSpring = 120f;
        public float uprightDamping = 80f;

        [Tooltip("Share of the standing forces kept while airborne.")]
        [Range(0f, 1f)] public float airborneStabilization = 1f;

        [Header("Neck")]
        public BoxyBooSpringSettings neckSpring = new BoxyBooSpringSettings()
        {
            stiffness = 1000f, damping = 20f, angularStiffness = 8f, angularDamping = 0.6f, forcePerSegment = 480f, torquePerSegment = 600f,
            gravityCompensation = 0.9f, swingLimit = 25f, resistanceX = 1f, resistanceY = 10f, ragdollFrequency = 15f, ragdollDamping = 0.9f,
        };

        public BoxyBooMuscleSettings neckMuscle = new BoxyBooMuscleSettings()
        {
            returnGain = 44f, maxReturnSpeed = 44f * ReferenceScale, muscleForcePerSegment = 480f, muscleTorquePerSegment = 600f,
            gravityCompensation = 0.9f, swingLimit = 25f, rotationStiffness = 200f, rotationDamping = 28f,
        };

        [Header("Arms")]
        public BoxyBooSpringSettings armSpring = new BoxyBooSpringSettings()
        {
            stiffness = 2500f, damping = 20f, angularStiffness = 8f, angularDamping = 0.6f, forcePerSegment = 1200f, torquePerSegment = 300f,
            gravityCompensation = 0.9f, swingLimit = 25f, resistanceX = 5f, resistanceY = 5f, ragdollFrequency = 15f, ragdollDamping = 0.9f,
        };

        public BoxyBooMuscleSettings armMuscle = new BoxyBooMuscleSettings()
        {
            returnGain = 44f, maxReturnSpeed = 120f * ReferenceScale, muscleForcePerSegment = 600f, muscleTorquePerSegment = 600f,
            gravityCompensation = 0.9f, swingLimit = 25f, rotationStiffness = 200f, rotationDamping = 28f,
        };

        [Header("Punch")]
        public float punchWindupTime = 0.2f;
        public float punchWindupDistance = 0.4f * ReferenceScale;
        public float punchWindupHeight = 0.5f * ReferenceScale;

        [Tooltip("Fist speed, units per second.")]
        public float punchSpeed = 200f * ReferenceScale;

        public AnimationCurve punchProgressCurve = new AnimationCurve(new Keyframe(0f, 0f, 0f, 0.2f), new Keyframe(1f, 1f, 2.4f, 0f));

        [Tooltip("Degrees per second the fist turns toward its strike.")]
        [Min(0f)] public float punchTurnSpeed = 600f;

        public float punchLeanAngle = 5f;
        public float punchRecoverTime = 0.7f;
        [Min(0f)] public float punchRecoverSpringFactor = 0.4f;
        [Range(0.1f, 1f)] public float punchWindupSpringFactor = 0.1f;
        [Range(0.1f, 1f)] public float punchStrikeSpringFactor = 0.7f;
        public float punchMuscleBoost = 2f;
        public float punchSpeedBoost = 2f;
        [Range(0f, 1f)] public float punchBodyCoupling = 0.704f;
        [Range(0.1f, 1f)] public float punchReachFactor = 1f;
        public BoxyBooStretchSettings punchStretch = new BoxyBooStretchSettings() { freeStretch = 1.5f * ReferenceScale, maxStretch = 2f * ReferenceScale, stretchResistance = 2500f };

        [Header("Legs and walk")]
        [Tooltip("The foot's collision size, units: its half height lifts the foot target off the ground.")]
        public Vector2 footSize = new Vector2(0.48f * ReferenceScale, 0.26f * ReferenceScale);

        public BoxyBooSpringSettings legSpring = new BoxyBooSpringSettings()
        {
            stiffness = 400f, damping = 40f, angularStiffness = 8f, angularDamping = 0.6f, forcePerSegment = 200f, torquePerSegment = 600f,
            gravityCompensation = 0.9f, swingLimit = 25f, resistanceX = 4f, resistanceY = 10f, ragdollFrequency = 15f, ragdollDamping = 0.9f,
        };

        public BoxyBooMuscleSettings legMuscle = new BoxyBooMuscleSettings()
        {
            returnGain = 25f, maxReturnSpeed = 100f * ReferenceScale, muscleForcePerSegment = 250f, muscleTorquePerSegment = 100f,
            gravityCompensation = 1f, swingLimit = 20f, rotationStiffness = 200f, rotationDamping = 8f,
        };

        [Tooltip("Walking speed, units per second.")]
        public float moveSpeed = 1.5f * ReferenceScale;

        public float moveForce = 600f;
        public float bodyCenteringSpeed = 10f * ReferenceScale;
        public float stepLength = 0.85f * ReferenceScale;
        public float stepOvertake = 0.85f * ReferenceScale;

        [Tooltip("How far through a step the box may move on.")]
        [Range(0f, 1f)] public float bodyMoveStepProgress;

        public float stanceWidth = 1f * ReferenceScale;
        public float stepUnderBodyRange = 1f * ReferenceScale;
        public float stepVelocityLead = 0.1f;
        public float stepSpeedMin = 2f * ReferenceScale;
        public float stepSpeedMax = 3f * ReferenceScale;
        public float stepSpeedFactor = 1.2f;
        [Range(0f, 1f)] public float stepArcFactor = 0.25f;
        public AnimationCurve stepProgressCurve = new AnimationCurve(new Keyframe(0f, 0f, 0f, 0f), new Keyframe(1f, 1f, 0f, 0f));
        public float stepTimeout = 1f;
        [Range(0f, 1f)] public float stepBounceFactor = 0.06f;
        [Range(0f, 30f)] public float moveLeanAngle = 10.6f;
        [Min(0f)] public float legGroundReach = 0.6f * ReferenceScale;
        [Range(0f, 90f)] public float footTiltAngle = 45f;
        public AnimationCurve footTiltCurve = FootTilt();
        public float stepKneeBend = 0.15f * ReferenceScale;

        [Header("Lid")]
        public float lidMotorSpeed = 500f;
        public float lidMotorTorque = 10000f;

        /// <summary>
        /// Rescales this tuning for a rig <paramref name="scale"/> times the reference's size, by the reference's own
        /// rule for a resized Boxy Boo (BoxyBooConfig.CreateScaled with a runtime scale): lengths and speeds grow with
        /// the scale, forces with the scale, torques with its square (but the upright damping, see below) and the tear force
        /// with its square past 1. Spring
        /// stiffness and damping, masses, times, angles and curves stay as they are. The editor builder calls it once on
        /// a fresh instance.
        /// </summary>
        public void ScaleBy(float scale)
        {
            float torque = scale * scale;
            this.characterScale *= scale;
            ScaleStretch(this.stretch, scale);
            ScaleStretch(this.punchStretch, scale);
            this.compressionStiffness *= scale;
            this.tearForce *= scale * Mathf.Max(1f, scale);
            this.bodyPullForce *= scale;
            this.uprightSpring *= torque;
            // The reference scaled this with the square too, but its torque is applied explicitly and goes unstable past
            // 2 x inertia / step: at this project's 60 Hz that is about 260 for the 2.4x box, against 461 (measured
            // 2026-12-10: the box spun at the solver's rotation cap). Grown with the scale it stays inside.
            this.uprightDamping *= scale;
            ScaleSpring(this.neckSpring, scale, torque);
            ScaleSpring(this.armSpring, scale, torque);
            ScaleSpring(this.legSpring, scale, torque);
            ScaleMuscle(this.neckMuscle, scale, torque);
            ScaleMuscle(this.armMuscle, scale, torque);
            ScaleMuscle(this.legMuscle, scale, torque);
            this.punchWindupDistance *= scale;
            this.punchWindupHeight *= scale;
            this.punchSpeed *= scale;
            this.footSize *= scale;
            this.moveSpeed *= scale;
            this.moveForce *= scale;
            this.bodyCenteringSpeed *= scale;
            this.stepLength *= scale;
            this.stepOvertake *= scale;
            this.stanceWidth *= scale;
            this.stepUnderBodyRange *= scale;
            this.stepSpeedMin *= scale;
            this.stepSpeedMax *= scale;
            this.legGroundReach *= scale;
            this.stepKneeBend *= scale;
            this.lidMotorTorque *= torque;
        }

        private static void ScaleStretch(BoxyBooStretchSettings stretch, float scale)
        {
            stretch.freeStretch *= scale;
            stretch.maxStretch *= scale;
            stretch.stretchResistance *= scale;
        }

        private static void ScaleSpring(BoxyBooSpringSettings spring, float scale, float torque)
        {
            spring.angularStiffness *= torque;
            spring.angularDamping *= torque;
            spring.forcePerSegment *= scale;
            spring.torquePerSegment *= torque;
        }

        private static void ScaleMuscle(BoxyBooMuscleSettings muscle, float scale, float torque)
        {
            muscle.maxReturnSpeed *= scale;
            muscle.muscleForcePerSegment *= scale;
            muscle.muscleTorquePerSegment *= torque;
        }

        public BoxyBooMuscleSettings MuscleFor(BoxyBooLimbType type)
        {
            return (type == BoxyBooLimbType.Arm) ? this.armMuscle : (type == BoxyBooLimbType.Leg) ? this.legMuscle : this.neckMuscle;
        }

        public BoxyBooSpringSettings SpringFor(BoxyBooLimbType type)
        {
            return (type == BoxyBooLimbType.Arm) ? this.armSpring : (type == BoxyBooLimbType.Leg) ? this.legSpring : this.neckSpring;
        }

        // The reference's weighted curve: the toe dips at lift-off, then the sole levels and tips on landing.
        private static AnimationCurve FootTilt()
        {
            Keyframe liftOff = new Keyframe(0f, 0f, -6.6884556f, -6.6884556f);
            Keyframe swing = new Keyframe(0.35f, -0.5f, 0.016918167f, 0.15917683f);
            Keyframe landing = new Keyframe(1f, 1f, 2.9439719f, 1.1549398f);
            return new AnimationCurve(liftOff, swing, landing);
        }
    }
}
