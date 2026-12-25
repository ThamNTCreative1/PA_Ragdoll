using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Drives every bone's hinge motor toward its target angle (reference: HuggyBoneMuscles). The target is the
    /// clip's rest angle (mirrored with the rig), replaced by the leg IK's angle when it solved one, turned toward
    /// the ground's slope for a foot blending onto it, and blended from the lying pose at the start of a get-up.
    /// The motor speed is the error past a small deadband times Kp, plus the target's own speed as feedforward; the
    /// torque ceiling is the only strength the muscle has.
    /// </summary>
    public sealed class MonsterBoneMuscles
    {
        private const float MotorDeadband = 1.5f;
        // Fastest target motion fed forward, degrees/s.
        private const float MaxTargetRate = 900f;

        private readonly MonsterRigBoneSet _boneSet;
        private readonly MonsterFootContact _feet;
        private readonly MonsterMuscleSettings _settings;

        public MonsterBoneMuscles(MonsterRigBoneSet boneSet, MonsterFootContact feet, MonsterMuscleSettings settings)
        {
            this._boneSet = boneSet;
            this._feet = feet;
            this._settings = settings;
        }

        public void Drive(float lift, float facingSign, float blend, float torqueScale)
        {
            float dt = Time.fixedDeltaTime;
            float torque = this._settings.MaxTorque * torqueScale * lift;
            foreach (MonsterFollowBone bone in this._boneSet.Bones)
            {
                if ((lift <= 0f) || !bone.IsDriveable)
                {
                    bone.ReleaseMotor();
                    continue;
                }

                float target = this.TargetAngle(bone, facingSign, blend);
                float rate = bone.HasTarget ? Mathf.DeltaAngle(bone.PreviousTarget, target) / dt : 0f;
                bone.PreviousTarget = target;
                bone.HasTarget = true;
                rate = Mathf.Clamp(rate, -MaxTargetRate, MaxTargetRate);

                float error = Mathf.DeltaAngle(bone.RelativeAngle, target + (dt * rate));
                error = Mathf.Sign(error) * Mathf.Max(Mathf.Abs(error) - MotorDeadband, 0f);

                JointMotor2D motor = bone.Hinge.motor;
                motor.motorSpeed = bone.MotorSign() * ((error * this._settings.Kp) + (rate * this._settings.Feedforward));
                motor.maxMotorTorque = torque * bone.TorqueScale;
                bone.Hinge.motor = motor;
                bone.Hinge.useMotor = true;
            }
        }

        private float TargetAngle(MonsterFollowBone bone, float facingSign, float blend)
        {
            float target = bone.HasIk ? bone.IkTarget : bone.Part.RestRotation * facingSign;
            bone.HasIk = false;

            float weight = this._feet.Weight(bone.FootIndex);
            if (weight > 0f)
            {
                // Vector2.SignedAngle(up, normal) written out (Luna port).
                Vector2 normal = this._feet.Normal(bone.FootIndex);
                float slope = Mathf.Atan2(-normal.x, normal.y) * Mathf.Rad2Deg;
                float relative = Mathf.DeltaAngle(bone.Lead.rotation, slope);
                target = Mathf.LerpAngle(target, relative, weight);
            }

            if ((blend < 1f) && bone.HasBlendFrom) target = Mathf.LerpAngle(bone.BlendFrom, target, blend);
            return target;
        }
    }
}
