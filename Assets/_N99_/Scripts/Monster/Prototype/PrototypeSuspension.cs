using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Holds The Prototype's body at ride height and square to the surface. As in the reference's
    /// <c>SpiderLocomotion.DriveBody</c>, the legs carry no load: the body is pushed directly.
    /// <list type="bullet">
    /// <item>Per leg pair, a spring, a damper and a shared clamped integral push the core's origin toward ride
    /// height over that pair's planted claws along the surface normal, at the pair's standing hips, on the body those
    /// hips hang from. A pair's share ramps toward how many of its legs are standing, so a stepping pair hands its
    /// weight over within the suspension lead, pushing at its last height meanwhile. With no pair standing (just
    /// spawned, or every claw lifted), one spring holds the core over the probes' clearance instead, as the
    /// reference's does. The integral carries what the spring alone leaves sagging (the loose arms and tails), only
    /// winds while a spring is unclamped, and is dropped while the body has no support.</item>
    /// <item>A PD on the rig's rotational inertia turns the core's up axis toward the surface normal, pitched by
    /// the attack's bias.</item>
    /// </list>
    /// Both scale with the support share, so a body lifted off the ground is let go of gradually. Gravity is cancelled
    /// by <see cref="PrototypeStance"/> per carried body, not here.
    /// </summary>
    internal sealed class PrototypeSuspension
    {
        public const int PairCount = 3;

        private readonly float[] _weights = new float[PairCount];
        // Each pair's height, push point and body when it last stood.
        private readonly float[] _heights = new float[PairCount];
        private readonly Vector2[] _points = new Vector2[PairCount];
        private readonly Rigidbody2D[] _bodies = new Rigidbody2D[PairCount];
        private float _integral;

        public void Reset()
        {
            this._integral = 0f;
            for (int i = 0; i < PairCount; i++)
            {
                this._weights[i] = 0f;
                this._bodies[i] = null;
            }
        }

        /// <summary>
        /// Pushes every pair toward ride height. <paramref name="heights"/> holds the core's origin height over each
        /// pair's planted claws, or a negative value where none of the pair stands; <paramref name="standing"/> its
        /// share of whole legs planted (0..1). <paramref name="mass"/> is the carried mass the push accelerates;
        /// <paramref name="clearance"/> the probes' height, used on <paramref name="core"/> while no pair stands.
        /// </summary>
        public void Hold(PrototypeBodySettings settings, Vector2 normal, float support, float mass,
            Vector2[] points, float[] heights, float[] standing, Rigidbody2D[] bodies, Rigidbody2D core, float clearance, float dt)
        {
            float follow = dt / Mathf.Max(settings.SuspensionLead, 1e-4f);
            float total = 0f;
            bool isAnyStanding = false;
            for (int i = 0; i < PairCount; i++)
            {
                bool isStanding = heights[i] >= 0f;
                this._weights[i] = Mathf.MoveTowards(this._weights[i], isStanding ? standing[i] : 0f, follow);
                if (isStanding)
                {
                    this._heights[i] = heights[i];
                    this._points[i] = points[i];
                    this._bodies[i] = bodies[i];
                    isAnyStanding = true;
                }
                total += this._weights[i];
            }

            // Every pair lifted: a fading weight must not keep pushing off stale claws (the reference's guard).
            if (!isAnyStanding)
            {
                System.Array.Clear(this._weights, 0, PairCount);
                total = 0f;
            }

            if (support <= 0f)
            {
                this._integral = 0f;
                return;
            }

            float ride = settings.RideHeight;
            float limit = settings.MaxSuspensionAccel;
            if (total <= 1e-4f)
            {
                this.HoldOnProbes(settings, normal, support, mass, core, ride - clearance, dt);
                return;
            }

            float weightedError = 0f;
            bool isAnyFree = false;
            for (int i = 0; i < PairCount; i++)
            {
                float weight = this._weights[i];
                Rigidbody2D body = this._bodies[i];
                if ((weight <= 0f) || !body) continue;

                // A pair that just lifted keeps pushing at its last height while its weight fades (the reference's).
                float error = ride - this._heights[i];
                float rise = Vector2.Dot(MonsterGeometry.PointVelocity(body, this._points[i]), normal);
                float raw = (error * settings.SuspensionStiffness) + this._integral - (rise * settings.SuspensionDamping);
                float accel = Mathf.Clamp(raw, -limit, limit);
                isAnyFree |= Mathf.Abs(raw) < limit;
                weightedError += error * weight;
                body.AddForceAtPosition(normal * (accel * mass * support * (weight / total)), this._points[i]);
            }

            if (isAnyFree) this.Integrate(settings, weightedError / total, dt);
        }

        private void HoldOnProbes(PrototypeBodySettings settings, Vector2 normal, float support, float mass, Rigidbody2D core, float error, float dt)
        {
            float limit = settings.MaxSuspensionAccel;
            float rise = Vector2.Dot(core.linearVelocity, normal);
            float raw = (error * settings.SuspensionStiffness) + this._integral - (rise * settings.SuspensionDamping);
            core.AddForce(normal * (Mathf.Clamp(raw, -limit, limit) * mass * support));
            if (Mathf.Abs(raw) < limit) this.Integrate(settings, error, dt);
        }

        private void Integrate(PrototypeBodySettings settings, float error, float dt)
        {
            float max = settings.MaxSuspensionIntegral;
            this._integral = Mathf.Clamp(this._integral + (error * settings.SuspensionIntegral * dt), -max, max);
        }

        /// <summary>The angle, radians, that turns the core's up axis onto <paramref name="normal"/> rotated by
        /// <paramref name="pitch"/> degrees; positive counter-clockwise.</summary>
        public static float AlignError(Rigidbody2D core, Vector2 normal, float pitch)
        {
            Vector2 up = core.transform.TransformVector(Vector3.up);
            return MonsterGeometry.SignedAngle(up, PrototypeRig.Rotate(normal, pitch)) * Mathf.Deg2Rad;
        }

        /// <summary>
        /// Turns the core's up axis toward <paramref name="normal"/> rotated by <paramref name="pitch"/> degrees in the
        /// world: a PD on the angle (rad/s² per radian) times the rig's inertia about the core. The damping acts on
        /// the spin relative to <paramref name="pitchRate"/> (°/s), so a pitch that moves (the strike's) is followed
        /// rather than braked against: the reference's far stiffer alignment keeps its body on the bias, while this
        /// one, soft enough not to ring at 60 Hz, reached 1.3° of the 3° chasing it (2.6° following it; adding the
        /// bias's acceleration as well overshot to −1.5° on the way down, headless probe 2026-11-26).
        /// </summary>
        public static void Align(PrototypeBodySettings settings, Rigidbody2D core, Vector2 normal, float pitch, float pitchRate,
            float inertia, float support)
        {
            float error = AlignError(core, normal, pitch);
            float spin = (core.angularVelocity - pitchRate) * Mathf.Deg2Rad;
            float accel = Mathf.Clamp((error * settings.AlignStiffness) - (spin * settings.AlignDamping), -settings.MaxAlignAccel, settings.MaxAlignAccel);
            // Rigidbody2D torque is inertia (kg·u²) × rad/s².
            core.AddTorque(accel * inertia * support);
        }
    }
}
