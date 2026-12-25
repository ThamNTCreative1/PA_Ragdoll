using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Boxy Boo's walk (the reference's BoxyBooGait): one leg steps at a time.
    /// <list type="bullet">
    /// <item>Walking, the trailing leg steps a stride ahead of its rest point, never short of the other foot plus the
    /// overtake; the box moves on only once that step is past <see cref="BoxyBooSettings.bodyMoveStepProgress"/>.</item>
    /// <item>Standing, the leg furthest from its rest point (preferring the one that did not step last) steps back
    /// under the box, led by the box's drift.</item>
    /// <item>Every step bobs the box up with a sine over the step, and the box leans into its speed.</item>
    /// </list>
    /// A leg steps only while it rests, stands on the ground, is under the box and is not frozen solid.
    /// </summary>
    public sealed class BoxyBooGait
    {
        private const float MoveDeadZone = 0.1f;
        private const float RhythmRate = 12f;
        private const float MinSpeed = 0.01f;
        private const float StandingRangeShare = 0.25f;
        private const float LagShare = 0.5f;

        private readonly BoxyBooSettings _settings;
        private readonly Rigidbody2D _body;
        private readonly BoxyBooLimb[] _legs;
        private readonly BoxyBooBodySupport _support;
        private readonly BoxyBooBodyMover _mover;
        private readonly BoxyBooUprightStabilizer _upright;
        private BoxyBooLimb _steppingLeg;
        private BoxyBooLimb _lastSteppedLeg;
        private float _stepTimer;
        private float _bounceOffset;
        private float _bounceAmplitude;
        private float _leanAngle;

        public BoxyBooGait(BoxyBooSettings settings, Rigidbody2D body, BoxyBooLimb[] legs, BoxyBooBodySupport support, BoxyBooBodyMover mover, BoxyBooUprightStabilizer upright)
        {
            this._settings = settings;
            this._body = body;
            this._legs = legs;
            this._support = support;
            this._mover = mover;
            this._upright = upright;
        }

        public void ResetForSpawn()
        {
            this._steppingLeg = null;
            this._lastSteppedLeg = null;
            this._stepTimer = 0f;
            this._bounceOffset = 0f;
            this._bounceAmplitude = 0f;
            this._leanAngle = 0f;
        }

        public void Tick(float dt, float moveInput, bool canWalk, bool isAnyLimbHeld)
        {
            this.UpdateBodyRhythm(dt);
            this.UpdateMoveGate(moveInput);
            this.UpdateCentering();
            if (!canWalk) return;

            if (this._steppingLeg != null)
            {
                this._stepTimer += dt;
                if (this._steppingLeg.Machine.IsIn<BoxyBooLegStepState>() && (this._stepTimer < this._settings.stepTimeout)) return;
                this._steppingLeg = null;
            }

            if (Mathf.Abs(moveInput) > MoveDeadZone) this.CommandWalkStep(Mathf.Sign(moveInput));
            else if (!isAnyLimbHeld) this.CommandLagStep();
        }

        public bool CanStep(BoxyBooLimb leg)
        {
            return leg && leg.Tip && !leg.IsTorn && (leg.Freeze01 < 1f) && leg.Machine.IsIn<BoxyBooLimbRestState>()
                && (Mathf.Abs(leg.Tip.position.x - this._body.position.x) <= this._settings.stepUnderBodyRange)
                && this._support.IsFootGrounded(leg);
        }

        private void UpdateMoveGate(float moveInput)
        {
            bool isOpen = true;
            if (Mathf.Abs(moveInput) > MoveDeadZone)
            {
                isOpen = (this._steppingLeg != null) && this._steppingLeg.Machine.IsIn<BoxyBooLegStepState>()
                    && (this._steppingLeg.Machine.Get<BoxyBooLegStepState>().Progress >= this._settings.bodyMoveStepProgress);
            }
            this._mover.SetStepGate(isOpen);
        }

        private void UpdateCentering()
        {
            float sum = 0f;
            int count = 0;
            foreach (BoxyBooLimb leg in this._legs)
            {
                if (!leg || leg.IsTorn || !leg.Tip) continue;
                sum += leg.Tip.position.x;
                count++;
            }
            this._mover.SetCenterOffset((count > 0) ? this._body.position.x - (sum / count) : 0f);
        }

        private void CommandWalkStep(float direction)
        {
            BoxyBooLimb leg = this.FindTrailingLeg(direction);
            if (!leg) return;

            Vector2 target = leg.RestWorldPosition(leg.SegmentCount - 1);
            target.x += direction * this._settings.stepLength;
            foreach (BoxyBooLimb other in this._legs)
            {
                if (!other || (other == leg) || other.IsTorn || !other.Tip) continue;

                float overtaken = other.Tip.position.x + (direction * this._settings.stepOvertake);
                if (((target.x - overtaken) * direction) < 0f) target.x = overtaken;
            }
            this.CommandStep(leg, target);
        }

        private void CommandLagStep()
        {
            BoxyBooLimb leg = this.FindMostLaggingLeg();
            if (!leg) return;

            Vector2 target = leg.RestWorldPosition(leg.SegmentCount - 1);
            float range = this._settings.stanceWidth * StandingRangeShare;
            target.x = Mathf.Clamp(leg.Tip.position.x, target.x - range, target.x + range) + (this._body.linearVelocity.x * this._settings.stepVelocityLead);
            this.CommandStep(leg, target);
        }

        private void CommandStep(BoxyBooLimb leg, Vector2 target)
        {
            target = this.SnapTargetToGround(target, out float slope);
            float distance = Vector2.Distance(leg.Tip.position, target);
            this._bounceAmplitude = distance * this._settings.stepBounceFactor;
            float speed = Mathf.Clamp(Mathf.Abs(this._body.linearVelocity.x) * this._settings.stepSpeedFactor, this._settings.stepSpeedMin, this._settings.stepSpeedMax);
            leg.Machine.Get<BoxyBooLegStepState>().SetStep(target, Mathf.Max(MinSpeed, speed), distance * this._settings.stepArcFactor, slope);
            leg.Machine.Set<BoxyBooLegStepState>();
            this._steppingLeg = leg;
            this._lastSteppedLeg = leg;
            this._stepTimer = 0f;
        }

        private BoxyBooLimb FindTrailingLeg(float direction)
        {
            BoxyBooLimb best = null;
            float minimum = float.PositiveInfinity;
            foreach (BoxyBooLimb leg in this._legs)
            {
                if (!this.CanStep(leg)) continue;

                float along = leg.Tip.position.x * direction;
                if (along >= minimum) continue;
                minimum = along;
                best = leg;
            }
            return best;
        }

        // The foot's target dropped onto the ground under it: from the box's height, then from one stand height
        // above it if nothing is found below.
        private Vector2 SnapTargetToGround(Vector2 target, out float slopeAngle)
        {
            slopeAngle = 0f;
            Vector2 origin = new Vector2(target.x, this._body.position.y);
            float height = this._support.RestStandHeight;
            if (!this._support.TrySampleGround(origin, height * 2f, out float groundY, out Vector2 normal))
            {
                origin.y += height;
                if (!this._support.TrySampleGround(origin, height * 3f, out groundY, out normal)) return target;
            }

            target.y = groundY + (this._settings.footSize.y * 0.5f);
            slopeAngle = BoxyBooBodySupport.SlopeAngle(normal);
            return target;
        }

        private BoxyBooLimb FindMostLaggingLeg()
        {
            BoxyBooLimb best = null;
            BoxyBooLimb alternate = null;
            float score = 0f;
            float alternateScore = 0f;
            foreach (BoxyBooLimb leg in this._legs)
            {
                if (!this.CanStep(leg)) continue;

                float lag = Mathf.Abs(leg.Tip.position.x - leg.RestWorldPosition(leg.SegmentCount - 1).x) - (this._settings.stanceWidth * LagShare);
                if (lag > score)
                {
                    score = lag;
                    best = leg;
                }
                if ((leg != this._lastSteppedLeg) && (lag > alternateScore))
                {
                    alternateScore = lag;
                    alternate = leg;
                }
            }
            return alternate ? alternate : best;
        }

        private void UpdateBodyRhythm(float dt)
        {
            bool isStepping = (this._steppingLeg != null) && this._steppingLeg.Machine.IsIn<BoxyBooLegStepState>();
            float bounce = isStepping ? Mathf.Sin(this._steppingLeg.Machine.Get<BoxyBooLegStepState>().Progress * Mathf.PI) * this._bounceAmplitude : 0f;
            float lean = -Mathf.Clamp(this._body.linearVelocity.x / Mathf.Max(this._settings.moveSpeed, MinSpeed), -1f, 1f) * this._settings.moveLeanAngle;
            float blend = 1f - Mathf.Exp(-RhythmRate * dt);
            this._bounceOffset = Mathf.Lerp(this._bounceOffset, bounce, blend);
            this._leanAngle = Mathf.Lerp(this._leanAngle, lean, blend);
            this._support.SetStandHeightOffset(this._bounceOffset);
            this._upright.SetLean(this._leanAngle);
        }
    }
}
