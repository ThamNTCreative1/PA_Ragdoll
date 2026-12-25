using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Gets Catnap off its back (GD 2026-12-01): a straight hop high enough for the rig to turn over clear of the ground,
    /// and the stance's air-righting reflex turns it feet-down in the air, as a cat does.
    /// <list type="bullet">
    /// <item>Lying overturned and at rest on the ground for the roll-over delay, or upside down and unsupported for
    /// twice that however it moves, every rig body gets the same upward speed: enough to lift the rig's centre of mass
    /// by its radius over the ground, plus the clearance. No spin is given.</item>
    /// <item>The hop is rolling until the rig is supported upright, or touches the ground on the way down; still over
    /// then, it hops again once it has rested for the delay.</item>
    /// </list>
    /// <see cref="PrototypeRecovery"/>'s roll, a spin and a hop in one impulse, landed Catnap upright from 12 of 15 starts
    /// and flung it 11 to 18 u high from some (headless 2026-12-01): the spin met the ground with the legs at whatever
    /// pose they had. Dragged, nothing happens.
    /// </summary>
    internal sealed class CatnapRecovery
    {
        // Up within about 45 degrees of straight up and supported: back on its feet.
        private const float LandedUp = 0.7f;
        private const float InvertedDelayFactor = 2f;
        private const float MinInvertedSeconds = 0.8f;

        private static readonly Collider2D[] s_attached = new Collider2D[8];

        private float _restSeconds;
        private float _invertedSeconds;
        private float _cooldown;

        /// <summary>The hop has fired and the body is not back on its feet or the ground yet.</summary>
        public bool IsRolling { get; private set; }

        /// <summary>Tilted past the overturn angle with no support at the last step.</summary>
        public bool IsOverturned { get; private set; }

        public void Forget()
        {
            this._restSeconds = 0f;
            this._invertedSeconds = 0f;
            this._cooldown = 0f;
            this.IsRolling = false;
            this.IsOverturned = false;
        }

        /// <summary>One step. <paramref name="bodies"/>: the first <paramref name="bodyCount"/> are the bodies still on
        /// the rig, the only ones the hop lifts. <paramref name="isTouching"/>: some rig body touches the ground.</summary>
        public void Tick(PrototypeRecoverySettings settings, float clearance, Rigidbody2D core, Rigidbody2D[] bodies, int bodyCount,
            bool isSupported, bool isTouching, bool isDragged, float dt)
        {
            Vector2 up = ((Vector2)core.transform.TransformVector(Vector3.up)).normalized;
            float tilt = MonsterGeometry.SignedAngle(up, Vector2.up);
            this.IsOverturned = (Mathf.Abs(tilt) > settings.OverturnedAngle) && !isSupported;
            this._cooldown = Mathf.Max(0f, this._cooldown - dt);
            bool isInverted = up.y < 0f;
            this._invertedSeconds = (isInverted && !isSupported && !isDragged) ? this._invertedSeconds + dt : 0f;

            if (isDragged)
            {
                this.IsRolling = false;
                this._cooldown = 0f;
                this._restSeconds = 0f;
                return;
            }

            // Back on its feet, or down on the ground again after the hop's apex (the cooldown covers the rise).
            if (this.IsRolling && ((isSupported && (up.y > LandedUp)) || (isTouching && (this._cooldown <= 0f))))
            {
                this.IsRolling = false;
            }
            if (this.IsRolling) return;

            float persistent = Mathf.Max(settings.RollOverDelay * InvertedDelayFactor, MinInvertedSeconds);
            bool isResting = this.IsOverturned && isTouching && (core.linearVelocity.magnitude < settings.RestSpeed)
                && (Mathf.Abs(core.angularVelocity) < settings.RestSpin);
            this._restSeconds = isResting ? this._restSeconds + dt : 0f;
            bool isStuck = (this._invertedSeconds >= persistent) && isTouching;
            if ((isStuck || (this._restSeconds >= settings.RollOverDelay)) && (this._cooldown <= 0f))
            {
                this.Hop(clearance, core, bodies, bodyCount);
            }
        }

        // Every rig body rises at the speed that lifts the centre of mass by the rig's radius over its lowest point, plus
        // the clearance: room to turn end over end without touching. O(bodies x colliders).
        private void Hop(float clearance, Rigidbody2D core, Rigidbody2D[] bodies, int bodyCount)
        {
            Vector2 pivot = CenterOfMass(bodies, bodyCount, core);
            float radius = 0f;
            float lowest = pivot.y;
            for (int i = 0; i < bodyCount; i++)
            {
                Reach(bodies[i], pivot, ref radius, ref lowest);
            }

            float gravity = Physics2D.gravity.magnitude * Mathf.Abs(core.gravityScale);
            float rise = Mathf.Max(0f, radius - (pivot.y - lowest)) + clearance;
            float speed = Mathf.Sqrt(2f * gravity * rise);
            for (int i = 0; i < bodyCount; i++)
            {
                bodies[i].linearVelocity += Vector2.up * speed;
            }

            this.IsRolling = true;
            this._restSeconds = 0f;
            this._invertedSeconds = 0f;
            // Rolling holds through the rise: touching the ground at take-off is not a landing.
            this._cooldown = speed / Mathf.Max(gravity, 0.01f);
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

        // How far the body's solid colliders reach from the pivot, and how low they go, bounds-wise.
        private static void Reach(Rigidbody2D body, Vector2 pivot, ref float radius, ref float lowest)
        {
            int count = body.GetAttachedColliders(s_attached);
            for (int i = 0; i < count; i++)
            {
                Collider2D collider = s_attached[i];
                if (!collider.enabled || collider.isTrigger) continue;

                Bounds bounds = collider.bounds;
                radius = Mathf.Max(radius, Vector2.Distance(pivot, bounds.center) + ((Vector2)bounds.extents).magnitude);
                lowest = Mathf.Min(lowest, bounds.min.y);
            }
        }
    }
}
