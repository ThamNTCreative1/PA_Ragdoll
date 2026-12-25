using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>Keeps the box upright on the ground, leaning with the walk and the punch (the reference's
    /// BoxyBooUprightStabilizer): a torsional spring-damper toward the wanted lean.</summary>
    public sealed class BoxyBooUprightStabilizer
    {
        private readonly Rigidbody2D _body;
        private readonly float _spring;
        private readonly float _damping;
        private float _lean;
        private float _actionLean;
        private float _forceFactor = 1f;

        public BoxyBooUprightStabilizer(Rigidbody2D body, float spring, float damping)
        {
            this._body = body;
            this._spring = spring;
            this._damping = damping;
        }

        /// <summary>The box's wanted tilt, degrees: the walk's lean plus the punch's.</summary>
        public float TargetAngle => this._lean + this._actionLean;

        public void SetForceFactor(float factor)
        {
            this._forceFactor = Mathf.Clamp01(factor);
        }

        public void SetLean(float degrees)
        {
            this._lean = degrees;
        }

        public void SetActionLean(float degrees)
        {
            this._actionLean = degrees;
        }

        public void ResetForSpawn()
        {
            this._lean = 0f;
            this._actionLean = 0f;
            this._forceFactor = 1f;
        }

        public void Tick(bool isGrounded)
        {
            if (!isGrounded) return;

            float error = Mathf.DeltaAngle(this.TargetAngle, this._body.rotation);
            this._body.AddTorque(-((error * this._spring) + (this._body.angularVelocity * this._damping)) * Mathf.Deg2Rad * this._forceFactor);
        }
    }

    /// <summary>
    /// Moves the box sideways (the reference's BoxyBooBodyMover): toward the walk speed while the gait's step gate is
    /// open, plus a pull back over the feet once the box drifts past a dead zone off their centre. Works only with a
    /// foot on the ground and no drag on the box.
    /// </summary>
    public sealed class BoxyBooBodyMover
    {
        private const float CenteringGain = 3f;
        private const float CenteringDeadzonePerScale = 0.08333333f;

        private readonly Rigidbody2D _body;
        private readonly float _moveSpeed;
        private readonly float _moveForce;
        private readonly float _centeringSpeed;
        private readonly float _centeringDeadzone;
        private float _moveInput;
        private bool _isStepGateOpen = true;
        private float _centerOffset;
        private float _forceFactor = 1f;

        public BoxyBooBodyMover(Rigidbody2D body, BoxyBooSettings settings)
        {
            this._body = body;
            this._moveSpeed = settings.moveSpeed;
            this._moveForce = settings.moveForce;
            this._centeringSpeed = settings.bodyCenteringSpeed;
            this._centeringDeadzone = settings.characterScale * CenteringDeadzonePerScale;
        }

        public void SetForceFactor(float factor)
        {
            this._forceFactor = Mathf.Clamp01(factor);
        }

        public void SetMoveInput(float input)
        {
            this._moveInput = Mathf.Clamp(input, -1f, 1f);
        }

        public void SetStepGate(bool isOpen)
        {
            this._isStepGateOpen = isOpen;
        }

        /// <summary>The box's x minus the mean x of its standing feet.</summary>
        public void SetCenterOffset(float offsetX)
        {
            this._centerOffset = offsetX;
        }

        public void ResetForSpawn()
        {
            this._moveInput = 0f;
            this._isStepGateOpen = true;
            this._centerOffset = 0f;
            this._forceFactor = 1f;
        }

        public void Tick(float dt, bool isStanding)
        {
            if (!isStanding) return;

            float desired = this._isStepGateOpen ? this._moveInput * this._moveSpeed : 0f;
            if (Mathf.Abs(this._centerOffset) > this._centeringDeadzone)
            {
                desired += Mathf.Clamp(-CenteringGain * this._centerOffset, -this._centeringSpeed, this._centeringSpeed);
            }

            float force = Mathf.Clamp((desired - this._body.linearVelocity.x) * this._body.mass / dt, -this._moveForce, this._moveForce);
            this._body.AddForce(Vector2.right * (this._forceFactor * force));
        }
    }
}
