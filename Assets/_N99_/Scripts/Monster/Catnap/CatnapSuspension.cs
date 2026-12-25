using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Carries Catnap's body the way <see cref="PrototypeSuspension"/> and <see cref="PrototypeTraction"/> carry The
    /// Prototype's, with two springs instead of three (GD 2026-11-30): the legs carry no load.
    /// <list type="bullet">
    /// <item><b>Springs.</b> Per pair, a spring, a damper and a shared clamped integral push the pair's torso piece at its
    /// mean hip along the ground normal toward that pair's ride height over the ground under it. Two springs at the two
    /// ends of a two-piece body hold its pitch as well as its height, so no separate alignment is needed on the ground.
    /// The integral carries the sag the spring alone leaves, winds only while a spring is unclamped, and is dropped while
    /// the body has no support.</item>
    /// <item><b>Traction.</b> The reference's law, <c>accel = clamp(hold + (command − speed) × gain, ±max) × fade</c>, on
    /// both torso pieces, each with the mass it carries: standing, <c>hold</c> pulls the body back over the spot it
    /// stopped at; <c>fade</c> lets a large outside push win instead of being fought, except while braking.</item>
    /// </list>
    /// Everything scales with the support share, so a body lifted off the ground is let go of gradually. O(1).
    /// Luna port: GetPointVelocity / worldCenterOfMass through <see cref="MonsterGeometry"/> / <see cref="LunaPhysicsCompat"/>.
    /// </summary>
    internal sealed class CatnapSuspension
    {
        public const int PairCount = 2;

        private float _integral;
        private Vector2 _anchor;
        private bool _hasAnchor;

        public void Reset()
        {
            this._integral = 0f;
            this._hasAnchor = false;
        }

        public void ForgetAnchor()
        {
            this._hasAnchor = false;
        }

        /// <summary>
        /// Pushes each standing pair toward its ride height. <paramref name="heights"/> holds each pair's hip height over
        /// the ground along the normal, or a negative value where the pair has no ground under it;
        /// <paramref name="masses"/> what each pair's piece carries.
        /// </summary>
        public void Hold(CatnapBodySettings settings, Vector2 normal, float support, Rigidbody2D[] bodies, Vector2[] points,
            float[] heights, float[] rides, float[] masses, float dt)
        {
            if (support <= 0f)
            {
                this._integral = 0f;
                return;
            }

            float limit = settings.MaxSuspensionAccel;
            float error = 0f;
            int standing = 0;
            bool isAnyFree = false;
            for (int i = 0; i < PairCount; i++)
            {
                if ((heights[i] < 0f) || !bodies[i]) continue;

                float pairError = rides[i] - heights[i];
                float rise = Vector2.Dot(MonsterGeometry.PointVelocity(bodies[i], points[i]), normal);
                float raw = (pairError * settings.SuspensionStiffness) + this._integral - (rise * settings.SuspensionDamping);
                float accel = Mathf.Clamp(raw, -limit, limit);
                isAnyFree |= Mathf.Abs(raw) < limit;
                error += pairError;
                standing++;
                bodies[i].AddForceAtPosition(normal * (accel * masses[i] * support), points[i]);
            }

            if (!isAnyFree || (standing == 0)) return;

            float max = settings.MaxSuspensionIntegral;
            this._integral = Mathf.Clamp(this._integral + ((error / standing) * settings.SuspensionIntegral * dt), -max, max);
        }

        /// <summary>Drives both pieces along <paramref name="tangent"/> toward <paramref name="command"/> units/s,
        /// measured on <paramref name="core"/>.</summary>
        public void Drive(CatnapBodySettings settings, Rigidbody2D core, Rigidbody2D[] bodies, float[] masses, Vector2 tangent,
            float command, float support, bool yields)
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
            float fade = (isBraking || !yields) ? 1f : Mathf.Clamp01(settings.YieldFadeEnd - (Mathf.Abs(error) / settings.YieldSpeed));
            float accel = Mathf.Clamp(hold + (error * settings.TractionGain), -settings.MaxTraction, settings.MaxTraction) * fade;
            for (int i = 0; i < PairCount; i++)
            {
                if (bodies[i]) bodies[i].AddForce(tangent * (accel * masses[i] * support));
            }
        }
    }
}
