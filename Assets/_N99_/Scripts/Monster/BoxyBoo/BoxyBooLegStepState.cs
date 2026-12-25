using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// One step of a leg (the reference's LegStepState): the foot travels from where it stood to its target along an
    /// arc lifted away from the step, its sole tilting with <see cref="BoxyBooSettings.footTiltCurve"/>, while the
    /// knee bows out to the facing side. Ends on arrival, or at the step timeout.
    /// </summary>
    public sealed class BoxyBooLegStepState : BoxyBooLimbState
    {
        private const float ArriveDistance = 0.2f;
        private const float MinDuration = 0.15f;
        private const float MinFootSpeed = 0.01f;
        private const float MinStepX = 0.01f;
        private const float MinLiftY = 0.2f;
        private const float MinChord = 0.01f;
        private const float MinDirection = 0.0001f;

        private Vector2 _start;
        private Vector2 _target;
        private float _footSpeed;
        private float _arcHeight;
        private float _startSlope;
        private float _landingSlope;
        private float _time;
        private float _duration;

        /// <summary>0 to 1 along the step's progress curve.</summary>
        public float Progress { get; private set; }

        public void SetStep(Vector2 target, float footSpeed, float arcHeight, float landingSlope)
        {
            this._target = target;
            this._footSpeed = Mathf.Max(MinFootSpeed, footSpeed);
            this._arcHeight = arcHeight;
            this._landingSlope = landingSlope;
        }

        public override void Enter()
        {
            this._start = this.Context.Tip.position;
            this._startSlope = this.Context.RestGroundSlope;
            this._time = 0f;
            this.Progress = 0f;
            this._duration = Mathf.Max(MinDuration, Vector2.Distance(this._start, this._target) / this._footSpeed);
            this.Context.SetMuscle(1f);
        }

        public override void Tick(float dt)
        {
            if (this.CheckCommonTransitions()) return;

            BoxyBooSettings settings = this.Context.Settings;
            this._time += dt;
            if (this._time >= settings.stepTimeout)
            {
                this.Machine.Set<BoxyBooLimbRestState>();
                return;
            }

            this.Progress = settings.stepProgressCurve.Evaluate(Mathf.Clamp01(this._time / this._duration));
            int last = this.Context.SegmentCount - 1;
            this.Context.DriveSegmentTo(last, this.PathPoint(this.Progress), this.FootAngle(settings));
            this.DriveChainWithKneeBend(settings);
            if ((this.Progress >= 1f) && (Vector2.Distance(this.Context.Tip.position, this._target) <= ArriveDistance * settings.characterScale))
            {
                this.Machine.Set<BoxyBooLimbRestState>();
            }
        }

        private float FootAngle(BoxyBooSettings settings)
        {
            float angle = this.Context.RestWorldAngle(this.Context.SegmentCount - 1) + Mathf.LerpAngle(this._startSlope, this._landingSlope, this.Progress);
            float run = this._target.x - this._start.x;
            if (Mathf.Abs(run) <= MinStepX) return angle;

            float tilt = settings.footTiltAngle * settings.footTiltCurve.Evaluate(this.Progress);
            float mirror = this.Context.MirrorSign;
            return angle + (((run * mirror) > 0f) ? tilt : -tilt) * mirror;
        }

        // The upper segments lie on the hip-to-foot chord, bowed sideways by a sine that peaks mid-step.
        private void DriveChainWithKneeBend(BoxyBooSettings settings)
        {
            Vector2 attach = this.Context.AttachWorld;
            Vector2 delta = this.Context.Tip.position - attach;
            float length = delta.magnitude;
            if (length < MinChord) return;

            Vector2 direction = delta / length;
            float angle = this.Context.PoseAngle + Vector2.SignedAngle(this.Context.RestDirWorld, direction);
            Vector2 bend = new Vector2(-direction.y, direction.x);
            if ((bend.x * this.Context.MirrorSign) < 0f) bend = -bend;
            float amplitude = settings.stepKneeBend * Mathf.Sin(this.Progress * Mathf.PI);
            int count = this.Context.SegmentCount;
            for (int i = 0; i < count - 1; i++)
            {
                if (i == this.Context.HeldIndex) continue;

                float t = (i + 1f) / count;
                this.Context.DriveSegmentTo(i, attach + (direction * (length * t)) + (bend * (amplitude * Mathf.Sin(t * Mathf.PI))), angle);
            }
        }

        private Vector2 PathPoint(float progress)
        {
            return Vector2.Lerp(this._start, this._target, progress) + (this.ArcLiftDirection() * (Mathf.Sin(progress * Mathf.PI) * this._arcHeight));
        }

        private Vector2 ArcLiftDirection()
        {
            Vector2 delta = this._target - this._start;
            if (delta.sqrMagnitude < MinDirection) return Vector2.up;

            Vector2 lift = new Vector2(-delta.y, delta.x).normalized;
            if (lift.y < 0f) lift = -lift;
            return (lift.y < MinLiftY) ? Vector2.up : lift;
        }
    }
}
