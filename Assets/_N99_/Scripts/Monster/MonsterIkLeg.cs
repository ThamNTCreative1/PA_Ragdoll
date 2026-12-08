using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>One leg as a chain hip - knee - foot (thigh, shin, foot), for the ground-reach IK (reference: HuggyIkLeg).</summary>
    public sealed class MonsterIkLeg
    {
        // Slack on the knee limit check, degrees.
        private const float LimitSlack = 0.5f;

        public MonsterFollowBone Hip;
        public MonsterFollowBone Knee;
        public MonsterFollowBone Foot;
        public MonsterFollowBone[] Chain;
        public int FootIndex = -1;
        public float Weight;

        public bool IsIntact => this.Hip.IsDriveable && this.Knee.IsDriveable && this.Foot.IsDriveable;

        /// <summary>Would the knee sit inside its hinge limits with these world angles of thigh and shin?</summary>
        public bool KneeWithinLimits(float hipWorldAngle, float kneeWorldAngle)
        {
            JointAngleLimits2D limits = this.Knee.Hinge.limits;
            float angle = -Mathf.DeltaAngle(hipWorldAngle, kneeWorldAngle);
            return (angle >= limits.min - LimitSlack) && (angle <= limits.max + LimitSlack);
        }
    }
}
