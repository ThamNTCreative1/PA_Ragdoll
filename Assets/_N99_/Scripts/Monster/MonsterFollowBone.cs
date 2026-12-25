using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// One motor-driven joint of the rig: a part, the body it hangs from and the hinge between them, plus the
    /// per-step state the muscles and the leg IK leave on it (reference: HuggyFollowBone).
    /// </summary>
    public sealed class MonsterFollowBone
    {
        public MonsterPart Part;
        public Rigidbody2D Body;
        public Rigidbody2D Lead;
        public HingeJoint2D Hinge;
        public bool IsArm;
        public float PreviousTarget;
        public bool HasTarget;
        public readonly MonsterJointSign Sign = new MonsterJointSign();
        public float BlendFrom;
        public bool HasBlendFrom;
        public int FootIndex = -1;
        public float IkTarget;
        public bool HasIk;
        // Multiplier on the muscles' torque ceiling for this bone; the slam raises it on the striking arm.
        public float TorqueScale = 1f;
        public MonsterFollowBone Parent;

        public Vector2 Anchor => this.Hinge.anchor;
        public bool IsPresent => this.Part.IsPresent && this.Body;

        /// <summary>This bone and every bone above it are still on the rig.</summary>
        public bool IsConnected
        {
            get
            {
                for (MonsterFollowBone bone = this; bone != null; bone = bone.Parent)
                {
                    if (!bone.IsPresent) return false;
                }
                return true;
            }
        }

        public bool IsDriveable => !this.Part.IsPosedKinematic && this.IsConnected && this.Hinge && this.Lead;

        /// <summary>The body's angle relative to its lead, degrees.</summary>
        public float RelativeAngle => Mathf.DeltaAngle(this.Lead.rotation, this.Body.rotation);

        public void ReleaseMotor()
        {
            this.HasTarget = false;
            if (this.Hinge && this.Hinge.useMotor) this.Hinge.useMotor = false;
        }

        /// <summary>Takes the pose the rig is lying in as the start of a blend into a new clip.</summary>
        public void CaptureBlendPose()
        {
            if (!this.Body || !this.Lead)
            {
                this.HasBlendFrom = false;
                return;
            }

            this.BlendFrom = this.RelativeAngle;
            this.HasBlendFrom = true;
            this.PreviousTarget = this.BlendFrom;
            this.HasTarget = true;
        }

        /// <summary>
        /// Whether a positive motor speed turns the body's relative angle down (-1) or up (+1). Unity flips a
        /// hinge's angle on a mirrored rig, so the sign is measured from the joint itself (<see cref="MonsterJointSign"/>;
        /// Luna port: measured from motion, since Luna's HingeJoint2D has no referenceAngle).
        /// </summary>
        public float MotorSign()
        {
            return this.Sign.Read(this.RelativeAngle, this.Hinge.jointAngle, MonsterJointSign.LimbFallback);
        }

        /// <summary>Forgets the measured sign (after a mirror).</summary>
        public void ForgetMotorSign()
        {
            this.Sign.Forget();
        }
    }
}
