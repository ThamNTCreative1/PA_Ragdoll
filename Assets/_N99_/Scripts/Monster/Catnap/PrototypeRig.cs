using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Geometry and motor helpers shared by The Prototype's parts (ported for Catnap, which reuses them). Luna port:
    /// GetPointVelocity / worldCenterOfMass go through <see cref="MonsterGeometry"/> / <see cref="LunaPhysicsCompat"/>. Every angle here is measured in the rig root's
    /// own frame, the frame the prefab was authored in facing right. Facing left flips the root's x scale, and the
    /// rig frame flips with it, so a pose solved in that frame is the same pose either way.
    /// </summary>
    internal static class PrototypeRig
    {
        // Reference SpiderJointMotor: no servo inside half a degree of the target.
        private const float ServoDeadzone = 0.5f;
        private const string HumanPartLayer = "RagdollPart";
        private const string ZombiePartLayer = "EnemyPart";

        /// <summary>+1 facing right, -1 mirrored (the root's x scale is negative).</summary>
        public static float Mirror(Transform rig)
        {
            return (rig.lossyScale.x < 0f) ? -1f : 1f;
        }

        /// <summary>Angle of <paramref name="part"/>'s x axis in the rig frame, degrees. TransformVector, unlike
        /// TransformDirection, carries the scale, so a mirrored root's flip cancels out.</summary>
        public static float RigAngle(Transform rig, Transform part)
        {
            Vector3 axis = rig.InverseTransformVector(part.TransformVector(Vector3.right));
            return Mathf.Atan2(axis.y, axis.x) * Mathf.Rad2Deg;
        }

        public static Vector2 ToRig(Transform rig, Vector2 world)
        {
            return rig.InverseTransformPoint(world);
        }

        public static Vector2 ToWorld(Transform rig, Vector2 local)
        {
            return rig.TransformPoint(local);
        }

        /// <summary>The world point a hinge sits on, from its own body's side.</summary>
        public static Vector2 JointPoint(HingeJoint2D hinge)
        {
            return hinge.transform.TransformPoint(hinge.anchor);
        }

        public static Vector2 Direction(float degrees)
        {
            float radians = degrees * Mathf.Deg2Rad;
            return new Vector2(Mathf.Cos(radians), Mathf.Sin(radians));
        }

        public static Vector2 Rotate(Vector2 vector, float degrees)
        {
            float radians = degrees * Mathf.Deg2Rad;
            float cos = Mathf.Cos(radians);
            float sin = Mathf.Sin(radians);
            return new Vector2((vector.x * cos) - (vector.y * sin), (vector.x * sin) + (vector.y * cos));
        }

        public static float Smooth(float t)
        {
            t = Mathf.Clamp01(t);
            return t * t * (3f - (2f * t));
        }

        /// <summary>
        /// Runs a hinge's motor so its child body turns at <paramref name="rigRate"/> degrees/s relative to the
        /// connected body, in the rig frame. The hinge must sit on the child with the parent as its connected body.
        /// Measured 2026-11-25: <c>jointAngle = parent − child − referenceAngle</c> in world degrees and a positive
        /// motor speed raises <c>jointAngle</c>, with or without a mirrored root. A rig-frame turn is the world turn
        /// times the mirror, hence motor speed = −mirror × rate.
        /// </summary>
        public static void Drive(HingeJoint2D hinge, float rigRate, float maxTorque, float mirror)
        {
            JointMotor2D motor = hinge.motor;
            motor.motorSpeed = -mirror * rigRate;
            motor.maxMotorTorque = maxTorque;
            hinge.motor = motor;
            if (!hinge.useMotor) hinge.useMotor = true;
        }

        public static void Release(HingeJoint2D hinge)
        {
            if (hinge && hinge.useMotor) hinge.useMotor = false;
        }

        /// <summary>Sets <paramref name="body"/> turning at <paramref name="spin"/> (world degrees/s) about the world
        /// point <paramref name="joint"/> it shares with <paramref name="parent"/>, carried along by the parent: a
        /// hinge's velocity drive, which already satisfies the hinge.</summary>
        public static void SetTurn(Rigidbody2D parent, Rigidbody2D body, Vector2 joint, float spin)
        {
            Vector2 arm = LunaPhysicsCompat.WorldCenterOfMass(body) - joint;
            body.angularVelocity = spin;
            body.linearVelocity = MonsterGeometry.PointVelocity(parent, joint) + (new Vector2(-arm.y, arm.x) * (spin * Mathf.Deg2Rad));
        }

        /// <summary>Sets <paramref name="body"/> sliding at <paramref name="rate"/> (units/s) along the world direction
        /// <paramref name="axis"/> on <paramref name="parent"/>, turning with it: a slider's velocity drive.</summary>
        public static void SetSlide(Rigidbody2D parent, Rigidbody2D body, Vector2 axis, float rate)
        {
            body.angularVelocity = parent.angularVelocity;
            body.linearVelocity = MonsterGeometry.PointVelocity(parent, LunaPhysicsCompat.WorldCenterOfMass(body)) + (axis * rate);
        }

        /// <summary>
        /// The hinge's authored limits as a range of rig-frame deflection of the child from its authored angle.
        /// Read on the rig as authored, facing right: a mirrored rig's limits are re-seated around the mirrored pose
        /// (<c>PrototypeStance.Mirror</c>) and no longer say where the authored angle is. Without limits, a full turn
        /// either way.
        /// </summary>
        public static Vector2 DeflectionRange(HingeJoint2D hinge)
        {
            if (!hinge.useLimits) return new Vector2(-180f, 180f);

            JointAngleLimits2D limits = hinge.limits;
            return new Vector2(-limits.max, -limits.min);
        }

        /// <summary>A servo step toward <paramref name="error"/> degrees: proportional speed under a ceiling, with
        /// a small deadzone so a held joint does not buzz.</summary>
        public static float ServoRate(float error, float gain, float maxSpeed)
        {
            return ServoRate(error, gain, maxSpeed, ServoDeadzone);
        }

        public static float ServoRate(float error, float gain, float maxSpeed, float deadzone)
        {
            if (Mathf.Abs(error) < deadzone) return 0f;
            return Mathf.Clamp(error * gain, -maxSpeed, maxSpeed);
        }

        /// <summary>The layers a strike looks for victims on when its own mask is left empty: human and zombie
        /// body parts.</summary>
        public static int CharacterMask() => LayerMask.GetMask(HumanPartLayer, ZombiePartLayer);
    }
}
