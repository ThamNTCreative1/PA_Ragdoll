using System;
using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The punch (the reference's ArmPunchState), three phases.
    /// <list type="bullet">
    /// <item><b>Windup:</b> the elbow draws back and down from the shoulder on a soft spring, the fist turning toward
    /// the target.</item>
    /// <item><b>Strike:</b> the fist springs along the line to the target at <see cref="BoxyBooSettings.punchSpeed"/> on a
    /// stiff spring, the arm following it with its rest bend; it ends on arrival.</item>
    /// <item><b>Recover:</b> the arm springs back to rest on a soft spring for <see cref="BoxyBooSettings.punchRecoverTime"/>.</item>
    /// </list>
    /// The target is pulled in to the arm's punch reach. Through the strike and the recovery the fist and its fingers
    /// hit every character they touch, once per punch (<see cref="Landed"/> reports each overlap to the stance, which
    /// deals the damage). The box leans into the blow.
    /// </summary>
    public sealed class BoxyBooArmPunchState : BoxyBooLimbState
    {
        private enum Phase
        {
            Windup = 0,
            Strike = 1,
            Recover = 2,
        }

        private const float ArriveDistance = 0.2f;
        private const float MinDuration = 0.08f;
        private const float MinDirection = 0.0001f;

        private readonly List<Collider2D> _fist = new List<Collider2D>();
        private Phase _phase;
        private Vector2 _requestedTarget;
        private Vector2 _target;
        private Vector2 _start;
        private float _trackedAngle;
        private float _strikeToAngle;
        private float _timer;
        private float _duration;

        /// <summary>The fist's colliders and the strike's direction, every step the punch can hit.</summary>
        public event Action<IReadOnlyList<Collider2D>, Vector2> Landed;

        /// <summary>The fist is moving out or springing back, so it hurts what it touches.</summary>
        public bool IsDamaging => this.Context.Machine.IsIn<BoxyBooArmPunchState>() && (this._phase != Phase.Windup);

        public void SetTarget(Vector2 target)
        {
            this._requestedTarget = target;
        }

        public override void Enter()
        {
            BoxyBooSettings settings = this.Context.Settings;
            this._phase = Phase.Windup;
            this._timer = 0f;
            this.Context.SetMuscle(1f);
            this.Context.SetBodyCoupling(settings.punchBodyCoupling);
            this.Context.SetDriveReaction(settings.punchBodyCoupling);
            this.Context.SetStretchProfile(settings.punchStretch);

            Vector2 delta = this._requestedTarget - this.Context.AttachWorld;
            float reach = this.Context.RestLength + (settings.punchStretch.maxStretch * settings.punchReachFactor);
            this._target = (delta.magnitude > reach) ? this.Context.AttachWorld + (delta.normalized * reach) : this._requestedTarget;
            this.Context.SetMuscleBoost(settings.punchWindupSpringFactor * settings.punchMuscleBoost, settings.punchWindupSpringFactor * settings.punchSpeedBoost);
            this._trackedAngle = this.Context.Tip.rotation;
            this.Context.SetBodyLean(-Mathf.Sign(this._target.x - this.Context.AttachWorld.x) * settings.punchLeanAngle);
            this.Context.Tip.GetComponentsInChildren(this._fist);
        }

        public override void Exit()
        {
            this.Context.ResetStretchProfile();
            this.Context.SetMuscleBoost(1f, 1f);
            this.Context.SetBodyCoupling(1f);
            this.Context.SetDriveReaction(0f);
            this.Context.SetBodyLean(0f);
        }

        public override void Tick(float dt)
        {
            if (this.CheckCommonTransitions()) return;

            this._timer += dt;
            switch (this._phase)
            {
                case Phase.Windup:
                    this.TickWindup(dt);
                    break;
                case Phase.Strike:
                    this.TickStrike(dt);
                    break;
                case Phase.Recover:
                    this.Landed?.Invoke(this._fist, this.StrikeAxis());
                    this.Context.DrivePose();
                    if (this._timer >= this.Context.Settings.punchRecoverTime) this.Machine.Set<BoxyBooLimbRestState>();
                    break;
            }
        }

        private void TickWindup(float dt)
        {
            BoxyBooSettings settings = this.Context.Settings;
            int last = this.Context.SegmentCount - 1;
            int elbow = (this.Context.SegmentCount - 1) / 2;
            Vector2 axis = this.StrikeAxis();
            Vector2 elbowTarget = this.Context.AttachWorld - (axis * settings.punchWindupDistance) + (Vector2.down * settings.punchWindupHeight);
            float forearm = Vector2.Distance(this.Context.RestWorldPosition(last), this.Context.RestWorldPosition(elbow));
            float fistAngle = this.FistAngle(axis);
            this._trackedAngle = Mathf.MoveTowardsAngle(this._trackedAngle, fistAngle, settings.punchTurnSpeed * dt);
            this.Context.DriveSegmentTo(last, elbowTarget + (axis * forearm), this._trackedAngle, BoxyBooMuscleMode.SpringDamper);
            this.Context.DriveSegmentTo(elbow, elbowTarget, fistAngle, BoxyBooMuscleMode.SpringDamper);
            for (int i = 0; i < elbow; i++)
            {
                this.Context.DriveSegmentTo(i, Vector2.Lerp(this.Context.AttachWorld, elbowTarget, (i + 1f) / (elbow + 1f)), fistAngle, BoxyBooMuscleMode.SpringDamper);
            }
            if (this._timer < settings.punchWindupTime) return;

            this._phase = Phase.Strike;
            BoxyBooStance owner = this.Context.GetComponentInParent<BoxyBooStance>();
            if (owner) MonsterAttackEvents.RaiseAction(owner, MonsterActionCue.PunchRelease, this.Context.Tip.position);
            this._timer = 0f;
            this._start = this.Context.Tip.position;
            this._trackedAngle = this.Context.Tip.rotation;
            this._strikeToAngle = this.FistAngle(this._target - this._start);
            this._duration = Mathf.Max(MinDuration, Vector2.Distance(this._start, this._target) / settings.punchSpeed);
            this.Context.SetMuscleBoost(settings.punchStrikeSpringFactor * settings.punchMuscleBoost, settings.punchStrikeSpringFactor * settings.punchSpeedBoost);
        }

        private void TickStrike(float dt)
        {
            BoxyBooSettings settings = this.Context.Settings;
            int last = this.Context.SegmentCount - 1;
            this.Landed?.Invoke(this._fist, this.StrikeAxis());
            float progress = settings.punchProgressCurve.Evaluate(Mathf.Clamp01(this._timer / this._duration));
            this._trackedAngle = Mathf.MoveTowardsAngle(this._trackedAngle, this._strikeToAngle, settings.punchTurnSpeed * dt);
            this.Context.DriveSegmentTo(last, Vector2.Lerp(this._start, this._target, progress), this._trackedAngle, BoxyBooMuscleMode.SpringDamper);
            this.Context.DriveBentTentacle(last, this.Context.Tip.position, BoxyBooMuscleMode.SpringDamper);
            bool isArrived = Vector2.Distance(this.Context.Tip.position, this._target) <= ArriveDistance * settings.characterScale;
            if ((progress < 1f) && !isArrived) return;

            this._phase = Phase.Recover;
            this._timer = 0f;
            this.Context.SetMuscleBoost(settings.punchRecoverSpringFactor, settings.punchRecoverSpringFactor);
        }

        private Vector2 StrikeAxis()
        {
            Vector2 delta = this._target - this.Context.AttachWorld;
            return (delta.sqrMagnitude > MinDirection) ? delta.normalized : this.Context.RestDirWorld;
        }

        private float FistAngle(Vector2 direction)
        {
            if (direction.sqrMagnitude < MinDirection) return this.Context.RestWorldAngle(this.Context.SegmentCount - 1);

            return this.Context.BodyAngle + Vector2.SignedAngle(this.Context.RestDirWorld, direction.normalized);
        }
    }
}
