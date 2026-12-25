using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Holds Boxy Boo's lid open on its hinge with a motor (the reference's BoxyBooLid, open only: the fold into the
    /// box that closed it is not ported). The motor holds the angle the lid had at spawn, re-read after every turn, so
    /// the hold does not depend on how a flip re-bases the hinge's angle.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class BoxyBooLid : MonoBehaviour
    {
        private const float FeedbackGain = 40f;

        [SerializeField] private HingeJoint2D hinge;

        private BoxyBooSettings _settings;
        private float _openAngle;

        public void Capture(BoxyBooSettings settings)
        {
            this._settings = settings;
        }

        /// <summary>Takes the lid's present angle on its hinge as the one to hold.</summary>
        public void HoldCurrentAngle()
        {
            if (this.hinge) this._openAngle = this.hinge.jointAngle;
        }

        /// <summary>Drives the hinge's motor toward the held angle, one physics step.</summary>
        public void Tick()
        {
            if (!this.hinge || !this.hinge.enabled || (this._settings == null)) return;

            JointMotor2D motor = this.hinge.motor;
            motor.maxMotorTorque = this._settings.lidMotorTorque;
            motor.motorSpeed = Mathf.Clamp((this._openAngle - this.hinge.jointAngle) * FeedbackGain, -this._settings.lidMotorSpeed, this._settings.lidMotorSpeed);
            this.hinge.motor = motor;
            this.hinge.useMotor = true;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(HingeJoint2D lidHinge)
        {
            this.hinge = lidHinge;
        }
#endif
    }
}
