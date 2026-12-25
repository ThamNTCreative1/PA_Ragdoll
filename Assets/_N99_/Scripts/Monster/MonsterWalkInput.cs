using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Turns a move input into Walk and Stand (reference: HuggyWalkInput, which a joystick drove). Input along the
    /// facing plays the walk forwards; against it plays the same walk backwards, so the rig backs up without
    /// turning. No walk starts while the rig is a ragdoll or getting up.
    /// </summary>
    public sealed class MonsterWalkInput
    {
        public const float DeadZone = 0.1f;
        private const float ForwardSpeed = 1f;
        private const float BackwardSpeed = -1f;

        private readonly Func<float> _facingSign;
        private readonly MonsterClipState _clip;
        private readonly MonsterPelvisPin _pin;
        private readonly MonsterGetUpSequence _getUp;
        private readonly MonsterRagdollSwitch _ragdoll;
        private bool _isSuspended;

        public MonsterWalkInput(Func<float> facingSign, MonsterClipState clip, MonsterPelvisPin pin, MonsterGetUpSequence getUp, MonsterRagdollSwitch ragdoll)
        {
            this._facingSign = facingSign;
            this._clip = clip;
            this._pin = pin;
            this._getUp = getUp;
            this._ragdoll = ragdoll;
        }

        /// <summary>-1..1, world x.</summary>
        public float MoveInput { get; set; }

        public bool IsControlled { get; private set; }

        public void SetControlled(bool isControlled)
        {
            if (this._isSuspended || (this.IsControlled == isControlled)) return;
            this.IsControlled = isControlled;
            this.MoveInput = 0f;
            this.Halt();
        }

        /// <summary>Stops taking input for good: the rig has collapsed.</summary>
        public void Suspend()
        {
            this.IsControlled = false;
            this._isSuspended = true;
            this.MoveInput = 0f;
        }

        /// <summary>Takes input again, for a body spawned again from the pool.</summary>
        public void Resume()
        {
            this._isSuspended = false;
            this.IsControlled = false;
            this.MoveInput = 0f;
        }

        public void Tick()
        {
            if (this._isSuspended || !this.IsControlled) return;

            if (Mathf.Abs(this.MoveInput) > DeadZone)
            {
                if (this._ragdoll.IsActive || this._getUp.IsGettingUp) return;
                float direction = (this.MoveInput < 0f) ? -1f : 1f;
                this._clip.SetSpeed(Mathf.Approximately(direction, this._facingSign()) ? ForwardSpeed : BackwardSpeed);
                if (this._clip.Current != MonsterClipState.Walk) this.StartWalk();
            }
            else if (this._clip.Current == MonsterClipState.Walk)
            {
                this.Halt();
            }
        }

        private void StartWalk()
        {
            this._clip.Enter(MonsterClipState.Walk);
            this._pin.Forget();
        }

        private void Halt()
        {
            this._clip.SetSpeed(ForwardSpeed);
            if (this._ragdoll.IsActive || this._getUp.IsGettingUp) return;
            if (this._clip.Current == MonsterClipState.Stand) return;
            this._clip.Enter(MonsterClipState.Stand);
            this._pin.Carry();
        }
    }
}
