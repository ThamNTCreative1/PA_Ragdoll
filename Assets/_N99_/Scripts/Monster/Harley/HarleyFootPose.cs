using System;
using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Doctor Harley's foot while walking, ported from the reference's HarleyFootPose: the ankle holds the foot level
    /// on the ground and lifts the toe in the swing, and on push-off the toe joints curl (shared by how far each may
    /// turn) while the heel rolls back. Every turn stays inside the joint's authored range.
    /// </summary>
    internal sealed class HarleyFootPose
    {
        private sealed class FootJoint
        {
            public Transform Bone;
            public Rigidbody2D Body;
            public Vector2 AnchorLocal;
            public Vector3 LocalScale;
            public float Lower;
            public float Upper;
        }

        // A joint with no limits may still turn this far either way.
        private const float JointRangeWhenUnlimited = 10f;
        private const float MinDrivenJointTurn = 0.0001f;
        private const float MinSpreadCapacity = 0.001f;
        private const float LiftOffBlendShare = 0.2f;
        private const float LandingBlendStart = 0.65f;
        private const float LandingBlendShare = 0.35f;
        private const float ToePushShare = 0.3f;
        private const float ToePushStart = 0.7f;
        private const float ToeReleaseShare = 0.35f;
        private const float ToeTipCounterShare = 0.4f;
        private static readonly string[] s_toeBoneNames = { "Toe_bone_1", "Toe_bone_2" };

        private readonly FootJoint[] _toeJoints;
        private readonly FootJoint _toeTipJoint;
        private readonly FootJoint _heelJoint;
        private readonly HarleyRigJoints _limits;
        private readonly Func<Rigidbody2D, bool> _isPoseDriven;
        private readonly float _restRotationZ;
        private readonly float _restRotationRelativeToShin;
        private readonly float _angleLimitLower;
        private readonly float _angleLimitUpper;

        public HarleyFootPose(Transform foot, Transform shin, HarleyRigJoints limits, Func<Rigidbody2D, bool> isPoseDriven)
        {
            this._limits = limits;
            this._isPoseDriven = isPoseDriven;
            this._restRotationZ = foot.eulerAngles.z;
            this._restRotationRelativeToShin = Mathf.DeltaAngle(shin.eulerAngles.z, this._restRotationZ);
            this.ReadRestRelativeRange(foot, out this._angleLimitLower, out this._angleLimitUpper);
            List<FootJoint> toes = new List<FootJoint>(s_toeBoneNames.Length);
            foreach (string name in s_toeBoneNames)
            {
                FootJoint joint = this.MakeJoint(HarleyRigMath.FindBone(foot, name));
                if (joint != null) toes.Add(joint);
            }
            this._toeJoints = toes.ToArray();
            this._toeTipJoint = this.MakeJoint(HarleyRigMath.FindBone(foot, "Toe"));
            this._heelJoint = this.MakeJoint(HarleyRigMath.FindBone(foot, "Heel"));
        }

        /// <summary>How much the foot keeps to the ground: 1 planted, falling off at lift-off, back before landing.</summary>
        public static float ContactWeight(bool isInSwing, float u)
        {
            if (!isInSwing) return 1f;
            return (1f - HarleyRigMath.SmoothStep01(u / LiftOffBlendShare)) + HarleyRigMath.SmoothStep01((u - LandingBlendStart) / LandingBlendShare);
        }

        /// <summary>The push-off share: rising at the end of the stance, released early in the swing.</summary>
        public static float PushProgress(float local, bool isInSwing, float u)
        {
            return isInSwing ? 1f - HarleyRigMath.SmoothStep01(u / ToeReleaseShare) : HarleyRigMath.SmoothStep01((local - ToePushStart) / ToePushShare);
        }

        /// <summary>The foot's world rotation for a shin at <paramref name="shinRotation"/>.</summary>
        public float AnkleRotation(float shinRotation, float contactWeight, float swingDeviation, float facingSign)
        {
            float rest = shinRotation + this._restRotationRelativeToShin;
            float turn = Mathf.Lerp(swingDeviation, Mathf.DeltaAngle(rest, this._restRotationZ) * facingSign, contactWeight);
            return rest + (Mathf.Clamp(turn, this._angleLimitLower, this._angleLimitUpper) * facingSign);
        }

        public void ApplyToeOff(float curlDegrees, float heelRollDegrees)
        {
            this.SpreadOverToeJoints(curlDegrees);
            this.RotateJoint(this._toeTipJoint, -ToeTipCounterShare * curlDegrees);
            this.RotateJoint(this._heelJoint, -heelRollDegrees);
        }

        private FootJoint MakeJoint(Transform bone)
        {
            if (!bone) return null;
            FootJoint joint = new FootJoint()
            {
                Bone = bone,
                Body = bone.GetComponent<Rigidbody2D>(),
                AnchorLocal = HarleyRigMath.JointAnchor(bone),
                LocalScale = bone.localScale,
            };
            this.ReadRestRelativeRange(bone, out joint.Lower, out joint.Upper);
            return joint;
        }

        private void ReadRestRelativeRange(Transform bone, out float lower, out float upper)
        {
            lower = -JointRangeWhenUnlimited;
            upper = JointRangeWhenUnlimited;
            if (!bone.TryGetComponent(out HingeJoint2D hinge) || !this._limits.TryGetAuthoredLimits(hinge, out JointAngleLimits2D limits, out bool usesLimits) || !usesLimits) return;

            lower = Mathf.Min(0f, Mathf.Min(limits.min, limits.max));
            upper = Mathf.Max(0f, Mathf.Max(limits.min, limits.max));
        }

        private bool IsJointDrivable(FootJoint joint)
        {
            return (joint != null) && joint.Bone && (!joint.Body || this._isPoseDriven(joint.Body));
        }

        private static float JointCapacity(FootJoint joint, float degrees) => (degrees < 0f) ? -joint.Lower : joint.Upper;

        private void RotateJoint(FootJoint joint, float degrees)
        {
            if ((Mathf.Abs(degrees) < MinDrivenJointTurn) || !this.IsJointDrivable(joint)) return;
            HarleyRigMath.RotateBoneAroundOwnPoint(joint.Bone, joint.AnchorLocal, joint.LocalScale, Mathf.Clamp(degrees, joint.Lower, joint.Upper));
        }

        private void SpreadOverToeJoints(float degrees)
        {
            float capacity = 0f;
            foreach (FootJoint joint in this._toeJoints)
            {
                if (this.IsJointDrivable(joint)) capacity += JointCapacity(joint, degrees);
            }
            if (capacity <= MinSpreadCapacity) return;

            foreach (FootJoint joint in this._toeJoints)
            {
                if (this.IsJointDrivable(joint)) this.RotateJoint(joint, (degrees * JointCapacity(joint, degrees)) / capacity);
            }
        }
    }
}
