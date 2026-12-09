using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Rolls The Prototype back onto its legs, the reference's <c>SpiderLocomotion.UpdateRollOver</c> (GD ruling
    /// 2026-11-25, plan §1.6):
    /// <list type="bullet">
    /// <item>Lying overturned and at rest on the ground for the roll-over delay, every rig body gets a spin toward
    /// upright and a hop, turning the rig as one about its centre of mass. Upside down and unsupported for twice that
    /// however it moves (its own motors can keep it from ever resting), it rolls too, with a hop at least enough to
    /// clear the rig's own radius and to stay up while it turns.</item>
    /// <item>A PD on the rig's inertia then keeps turning the core upright while it is still in the air or tilted
    /// over; once it lands roughly upright on its claws the stance aligns it, and the assist ends after it has stood
    /// steady for half a second.</item>
    /// <item>After a roll the next one waits at least the delay and the hop's flight time. Dragged, nothing happens.</item>
    /// </list>
    /// </summary>
    internal sealed class PrototypeRecovery
    {
        // Steady enough, for long enough, for the assist to hand back to the stance (the reference's).
        private const float SteadyTilt = 8f;
        private const float SteadySpin = 30f;
        private const float SteadySeconds = 0.5f;
        // Up within about 45° of straight up: landed, the stance aligns it rather than the assist.
        private const float LandedUp = 0.7f;
        private const float InvertedDelayFactor = 2f;
        private const float MinInvertedSeconds = 0.8f;

        private static readonly Collider2D[] s_attached = new Collider2D[8];

        private float _restSeconds;
        private float _invertedSeconds;
        private float _steadySeconds;
        private float _cooldown;
        private bool _isAssisting;
        private bool _isLanded;

        /// <summary>The roll has fired and the body is still turning over, not yet back on its claws.</summary>
        public bool IsRolling => this._isAssisting && !this._isLanded;

        /// <summary>The roll has put the body back on its claws and it is not steady yet: the reference then adds the
        /// alignment torque that partial footing does not give, so the stance aligns at full strength meanwhile.</summary>
        public bool IsLanding => this._isAssisting && this._isLanded;

        /// <summary>Tilted past the overturn angle with no support at the last step.</summary>
        public bool IsOverturned { get; private set; }

        public void Forget()
        {
            this._restSeconds = 0f;
            this._invertedSeconds = 0f;
            this._steadySeconds = 0f;
            this._cooldown = 0f;
            this._isAssisting = false;
            this._isLanded = false;
            this.IsOverturned = false;
        }

        /// <summary>One step. <paramref name="bodies"/>: the first <paramref name="bodyCount"/> are the bodies still on
        /// the rig, the only ones the roll turns. <paramref name="isTouching"/>: some rig body touches the ground.
        /// <paramref name="alignError"/>: the stance's alignment error, degrees.</summary>
        public void Tick(PrototypeRecoverySettings settings, Rigidbody2D core, Rigidbody2D[] bodies, int bodyCount, float inertia,
            bool isSupported, bool isTouching, bool isDragged, float alignError, float dt)
        {
            Vector2 up = ((Vector2)core.transform.TransformVector(Vector3.up)).normalized;
            float tilt = MonsterGeometry.SignedAngle(up, Vector2.up);
            // Tilted on a wall or a ceiling the claws hold it; only an unsupported body is overturned (the reference's).
            this.IsOverturned = (Mathf.Abs(tilt) > settings.OverturnedAngle) && !isSupported;
            this._isLanded = isSupported && (up.y > LandedUp);
            this._cooldown = Mathf.Max(0f, this._cooldown - dt);
            bool isInverted = up.y < 0f;
            this._invertedSeconds = (isInverted && !isSupported && !isDragged) ? this._invertedSeconds + dt : 0f;

            if (isDragged)
            {
                this._isAssisting = false;
                this._cooldown = 0f;
                this._restSeconds = 0f;
                return;
            }

            if (this._isAssisting) this.Assist(settings, core, inertia, tilt, alignError, dt);

            float persistent = Mathf.Max(settings.RollOverDelay * InvertedDelayFactor, MinInvertedSeconds);
            if ((this._invertedSeconds >= persistent) && (this._cooldown <= 0f) && isTouching)
            {
                this.Roll(settings, core, bodies, bodyCount, tilt, true);
                return;
            }

            bool isResting = this.IsOverturned && isTouching && (core.linearVelocity.magnitude < settings.RestSpeed)
                && (Mathf.Abs(core.angularVelocity) < settings.RestSpin);
            this._restSeconds = isResting ? this._restSeconds + dt : 0f;
            if ((this._restSeconds >= settings.RollOverDelay) && (this._cooldown <= 0f)) this.Roll(settings, core, bodies, bodyCount, tilt, false);
        }

        // Turns the core toward upright while it is still over; landed, it only waits for the stance to steady it (at
        // full alignment strength, see IsLanding).
        private void Assist(PrototypeRecoverySettings settings, Rigidbody2D core, float inertia, float tilt, float alignError, float dt)
        {
            bool isSteady = this._isLanded && (Mathf.Abs(alignError) < SteadyTilt) && (Mathf.Abs(core.angularVelocity) < SteadySpin);
            this._steadySeconds = isSteady ? this._steadySeconds + dt : 0f;
            if (this._steadySeconds >= SteadySeconds)
            {
                this._isAssisting = false;
                return;
            }
            if (this._isLanded) return;

            float error = tilt * Mathf.Deg2Rad;
            float turnRate = core.angularVelocity * Mathf.Deg2Rad;
            float accel = Mathf.Clamp((error * settings.AssistStiffness) - (turnRate * settings.AssistDamping), -settings.MaxAssistAccel, settings.MaxAssistAccel);
            core.AddTorque(accel * inertia);
        }

        /// <summary>
        /// Spins every rig body toward upright about the rig's centre of mass, with the tangential speed of that turn,
        /// and hops them. A roll from rest hops the reference's hop; one for a rig stuck upside down (<paramref
        /// name="isForced"/>) hops at least the speed that lifts the rig's radius clear and keeps it up for the turn's
        /// duration (the reference's). O(bodies × colliders).
        /// </summary>
        private void Roll(PrototypeRecoverySettings settings, Rigidbody2D core, Rigidbody2D[] bodies, int bodyCount, float tilt, bool isForced)
        {
            float spin = Mathf.Sign(tilt) * settings.RollSpin;
            Vector2 pivot = CenterOfMass(bodies, bodyCount, core);
            float gravity = Physics2D.gravity.magnitude * Mathf.Abs(core.gravityScale);
            float hop = settings.RollHop;
            if (isForced)
            {
                float radius = 0f;
                for (int i = 0; i < bodyCount; i++)
                {
                    radius = Mathf.Max(radius, Radius(bodies[i], pivot));
                }
                float flight = Mathf.Abs(tilt) / Mathf.Max(settings.RollSpin, 1f);
                // Nested: the three-value overload takes a params array and would allocate inside the physics step.
                hop = Mathf.Max(hop, Mathf.Max(Mathf.Sqrt(2f * gravity * radius), gravity * flight * 0.5f));
            }
            for (int i = 0; i < bodyCount; i++)
            {
                Rigidbody2D body = bodies[i];
                Vector2 arm = LunaPhysicsCompat.WorldCenterOfMass(body) - pivot;
                body.angularVelocity += spin;
                body.linearVelocity += (Vector2.up * hop) + (new Vector2(-arm.y, arm.x) * (spin * Mathf.Deg2Rad));
            }

            this._isAssisting = true;
            this._steadySeconds = 0f;
            this._restSeconds = 0f;
            this._invertedSeconds = 0f;
            this._cooldown = Mathf.Max(settings.RollOverDelay, 2f * hop / Mathf.Max(gravity, 0.01f));
        }

        private static Vector2 CenterOfMass(Rigidbody2D[] bodies, int bodyCount, Rigidbody2D core)
        {
            Vector2 sum = Vector2.zero;
            float mass = 0f;
            for (int i = 0; i < bodyCount; i++)
            {
                sum += LunaPhysicsCompat.WorldCenterOfMass(bodies[i]) * bodies[i].mass;
                mass += bodies[i].mass;
            }
            return (mass > 0f) ? sum / mass : LunaPhysicsCompat.WorldCenterOfMass(core);
        }

        // How far the body's solid colliders reach from the pivot, bounds-wise.
        private static float Radius(Rigidbody2D body, Vector2 pivot)
        {
            float radius = 0f;
            int count = body.GetAttachedColliders(s_attached);
            for (int i = 0; i < count; i++)
            {
                Collider2D collider = s_attached[i];
                if (!collider.enabled || collider.isTrigger) continue;

                Bounds bounds = collider.bounds;
                radius = Mathf.Max(radius, Vector2.Distance(pivot, bounds.center) + ((Vector2)bounds.extents).magnitude);
            }
            return radius;
        }
    }
}
