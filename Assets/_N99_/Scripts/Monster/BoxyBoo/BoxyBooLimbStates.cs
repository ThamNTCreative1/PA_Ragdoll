namespace Sandbox.Monster
{
    /// <summary>A limb state with the reference's common exits: torn goes to Torn, held goes to Held.</summary>
    public abstract class BoxyBooLimbState : BoxyBooState<BoxyBooLimb>
    {
        protected bool CheckCommonTransitions()
        {
            if (this.Context.IsTorn)
            {
                this.Machine.Set<BoxyBooLimbTornState>();
                return true;
            }
            if (this.Context.HeldIndex >= 0)
            {
                this.Machine.Set<BoxyBooLimbHeldState>();
                return true;
            }
            return false;
        }
    }

    /// <summary>Holds the rest pose, bringing the muscle back up after a hold or a fall.</summary>
    public sealed class BoxyBooLimbRestState : BoxyBooLimbState
    {
        public override void Tick(float dt)
        {
            if (this.CheckCommonTransitions()) return;

            this.Context.RampMuscle(dt);
            this.Context.DrivePose();
        }
    }

    /// <summary>A drag holds a segment: the rest of the chain lines up on it, then the limb lets go to rest.</summary>
    public sealed class BoxyBooLimbHeldState : BoxyBooLimbState
    {
        public override void Enter()
        {
            this.Context.SetMuscle(1f);
        }

        public override void Tick(float dt)
        {
            if (this.Context.IsTorn)
            {
                this.Machine.Set<BoxyBooLimbTornState>();
                return;
            }
            if (this.Context.HeldIndex >= 0)
            {
                this.Context.DriveTentacle(this.Context.HeldIndex, this.Context.SegmentPosition(this.Context.HeldIndex));
                return;
            }

            this.Context.SetMuscle(0f);
            this.Machine.Set<BoxyBooLimbRestState>();
        }
    }

    /// <summary>Off the box for good: no muscle.</summary>
    public sealed class BoxyBooLimbTornState : BoxyBooLimbState
    {
        public override void Enter()
        {
            this.Context.SetMuscle(0f);
        }
    }

    /// <summary>The monster is dead: no muscle, the segments hang on the ragdoll springs.</summary>
    public sealed class BoxyBooLimbDisabledState : BoxyBooLimbState
    {
        public override void Enter()
        {
            this.Context.SetMuscle(0f);
            this.Context.SetRagdollJointsEnabled(true);
        }

        public override void Exit()
        {
            this.Context.SetRagdollJointsEnabled(false);
        }

        public override void Tick(float dt)
        {
            if (this.Context.IsTorn) this.Machine.Set<BoxyBooLimbTornState>();
        }
    }
}
