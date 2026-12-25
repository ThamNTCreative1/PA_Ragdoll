using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>Where one arm is drawn to while an attack poses it, and how firmly (0 leaves the walk's swing, 1 owns the arm).</summary>
    public struct HarleyArmPose
    {
        public readonly Vector2 Target;
        public readonly float Weight;

        public HarleyArmPose(Vector2 target, float weight)
        {
            this.Target = target;
            this.Weight = weight;
        }
    }

    /// <summary>
    /// The body language of an attack for one physics step, published by the host and read by <see cref="HarleyStance"/>'s
    /// <c>ApplyPose</c> (Walking mode only): sink, lean the trunk back (positive) or forward (negative), tip the head,
    /// tremble (0..1) and the two arms' targets in world space.
    /// </summary>
    public struct HarleyAttackPose
    {
        public readonly float Crouch;
        public readonly float Lean;
        public readonly float HeadTurn;
        public readonly float Tremble;
        public readonly HarleyArmPose FrontArm;
        public readonly HarleyArmPose BackArm;

        public HarleyAttackPose(float crouch, float lean, float headTurn, float tremble, HarleyArmPose frontArm, HarleyArmPose backArm)
        {
            this.Crouch = crouch;
            this.Lean = lean;
            this.HeadTurn = headTurn;
            this.Tremble = tremble;
            this.FrontArm = frontArm;
            this.BackArm = backArm;
        }

        public static HarleyAttackPose None => default(HarleyAttackPose);

        /// <summary>A pose that owns the front arm only; the back arm keeps the walk's swing.</summary>
        public static HarleyAttackPose WithFrontArm(float crouch, float lean, float headTurn, float tremble, HarleyArmPose frontArm)
        {
            return new HarleyAttackPose(crouch, lean, headTurn, tremble, frontArm, new HarleyArmPose(frontArm.Target, 0f));
        }
    }

    /// <summary>
    /// What <see cref="HarleyStance"/> needs of an attack host on its root. The stance ticks it once per physics step,
    /// before it poses the rig, so the pose it reads is that step's.
    /// </summary>
    public interface IHarleyAttackHost
    {
        float AttackRange { get; }

        /// <summary>A move is running, any phase.</summary>
        bool IsAttacking { get; }

        /// <summary>From the release through the active phase.</summary>
        bool IsStriking { get; }

        HarleyAttackPose Pose { get; }

        void Tick(float dt);

        /// <summary>Latches a request for the host's next decision; true while attacking or requested.</summary>
        bool Attack();

        void CancelAttack();
    }
}
