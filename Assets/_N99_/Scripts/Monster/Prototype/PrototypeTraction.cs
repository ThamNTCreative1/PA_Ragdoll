using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Drives The Prototype's body along the surface toward the commanded speed, the reference's traction law:
    /// <c>accel = clamp(hold + (command − speed) × gain, ±max) × fade</c>, pushed on the core as carried mass ×
    /// support. Standing, <c>hold</c> pulls the body back over the spot it stopped at, re-captured after a long
    /// shove or a loss of support. <c>fade</c> lets a large outside push (a blast, a drag) win instead of being fought:
    /// full traction up to the yield speed of error, none at <see cref="PrototypeBodySettings.YieldFadeEnd"/> times it,
    /// except while the command opposes the motion, where the body always brakes.
    /// </summary>
    internal sealed class PrototypeTraction
    {
        // The yield speed never divides by less than this, whatever the serialized value, units/s.
        private const float MinYieldSpeed = 0.5f;

        private Vector2 _anchor;
        private bool _hasAnchor;

        public void Forget()
        {
            this._hasAnchor = false;
        }

        public void Drive(PrototypeBodySettings settings, Rigidbody2D core, Vector2 tangent, float command, float mass, float support)
        {
            if (support <= 0f)
            {
                this._hasAnchor = false;
                return;
            }

            Vector2 position = LunaPhysicsCompat.WorldCenterOfMass(core);
            float speed = Vector2.Dot(core.linearVelocity, tangent);
            float hold = 0f;
            if (Mathf.Approximately(command, 0f))
            {
                // Re-captured once the body is that far from the spot in any direction (the reference's), so a body
                // carried or knocked off along the normal does not haul itself back to a spot it was moved away from.
                float recapture = settings.StandRecapture;
                if (!this._hasAnchor || ((this._anchor - position).sqrMagnitude > (recapture * recapture)))
                {
                    this._anchor = position;
                    this._hasAnchor = true;
                }
                hold = Vector2.Dot(this._anchor - position, tangent) * settings.StandGain;
            }
            else
            {
                this._hasAnchor = false;
            }

            float error = command - speed;
            bool isBraking = (Mathf.Abs(command) > 0f) && (Mathf.Sign(command) != Mathf.Sign(speed));
            float fade = isBraking ? 1f : Mathf.Clamp01(settings.YieldFadeEnd - (Mathf.Abs(error) / Mathf.Max(MinYieldSpeed, settings.YieldSpeed)));
            float accel = Mathf.Clamp(hold + (error * settings.TractionGain), -settings.MaxTraction, settings.MaxTraction) * fade;
            core.AddForce(tangent * (accel * mass * support));
        }
    }
}
