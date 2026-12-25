using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Carries the torso to the point the clip puts the pelvis at (reference: HuggyPelvisPin). The clip's distance
    /// track, measured from an anchor laid down when the pin takes hold, gives x; the ground reference plus the
    /// height track gives y. A damped spring pulls the torso there with an acceleration capped per axis and scaled
    /// by the whole rig's mass, and a second capped spring holds the torso at the angle the clip asks for. The
    /// caps are what let a hard enough hit win and knock the rig over.
    /// </summary>
    public sealed class MonsterPelvisPin
    {
        // Track jumps faster than this many units per second (scaled) are seams, not motion.
        private const float TrackSeamRate = 20f;
        // Units per second (scaled) the carried height eases back to the clip's. A walk stopped at the low point of
        // its bob carried 6 cm below the stand height for good; the straight stand legs could not reach it, the pin
        // read that as drift and, a second later, dropped the monster into a ragdoll while it stood slamming.
        private const float HeightCarryEaseRate = 0.2f;
        // A torso moving further than this in one step (scaled) was teleported; the anchor follows it.
        private const float TeleportDistance = 0.5f;

        private readonly MonsterTrackBlend _distanceTrack = new MonsterTrackBlend(true);
        private readonly MonsterTrackBlend _heightTrack = new MonsterTrackBlend(false);
        private readonly Rigidbody2D _torso;
        private readonly MonsterClipState _clip;
        private readonly MonsterFollowSettings _follow;
        private readonly MonsterPelvisSettings _settings;
        private float _rigMass;
        private float _massShare;
        private float _anchorX;
        private Vector2 _target;
        private Vector2 _carryTarget;
        private bool _hasCarry;
        private float _heightCarry;
        private float _drop;
        private Vector2 _previousBodyPosition;
        private bool _hadBodyPosition;
        private float _previousGround;

        public MonsterPelvisPin(Transform root, Rigidbody2D torso, MonsterClipState clip, MonsterFollowSettings follow, MonsterPelvisSettings settings)
        {
            this._torso = torso;
            this._clip = clip;
            this._follow = follow;
            this._settings = settings;
            this.Facing = settings.Facing;
            float mass = 0f;
            foreach (Rigidbody2D body in root.GetComponentsInChildren<Rigidbody2D>())
            {
                mass += body.mass;
            }
            this.SetRigMass(mass);
        }

        public float Facing { get; private set; }

        public float Scale { get; set; } = 1f;

        public Vector2 Target => this._target;

        /// <summary>Where the pin wants the pelvis this step.</summary>
        public Vector2 Intent { get; private set; }

        public bool HasTarget { get; private set; }

        public void SetRigMass(float mass)
        {
            this._rigMass = mass;
            this._massShare = mass / this._torso.mass;
        }

        public void SetFacing(float value)
        {
            this.Facing = value;
        }

        /// <summary>
        /// Moves the set point along the clip's tracks. While the Animator crossfades, the set point only follows
        /// the ground, so blending two clips' tracks never drags it between their origins. <paramref name="drop"/>
        /// lowers it outside the tracks' blend, so it takes effect on the step it changes (an uppercut's squat and
        /// its rise out of it).
        /// </summary>
        public void UpdateTarget(float dt, float torsoGround, float distance, float height, float drop, float lunge = 0f)
        {
            Vector2 position = this._torso.position;
            if (this.HasTarget && this._clip.InTransition)
            {
                this._target.y += torsoGround - this._previousGround - (drop - this._drop);
                this._drop = drop;
                this._previousGround = torsoGround;
                this._previousBodyPosition = position;
                this._hadBodyPosition = true;
                this.Intent = this._target;
                return;
            }

            float sign = Mathf.Approximately(this.Facing, 0f) ? 1f : Mathf.Sign(this.Facing);
            float seam = TrackSeamRate * this.Scale * dt;
            float path = this._distanceTrack.Sample(distance, dt, seam, this._settings.TrackBlendSeconds);
            float altitude = this._heightTrack.Sample(height, dt, seam, this._settings.TrackBlendSeconds);
            if (!this.HasTarget)
            {
                this._anchorX = (this._hasCarry ? this._carryTarget.x : position.x) - (sign * path);
                this._heightCarry = this._hasCarry ? this._carryTarget.y - (altitude + torsoGround) : 0f;
                this._hasCarry = false;
                this.HasTarget = true;
            }

            this._heightCarry = Mathf.MoveTowards(this._heightCarry, 0f, HeightCarryEaseRate * this.Scale * dt);
            this._target = new Vector2(this._anchorX + (sign * path) + lunge, torsoGround + altitude + this._heightCarry - drop);
            this._drop = drop;
            this._previousGround = torsoGround;
            float teleport = TeleportDistance * this.Scale;
            if (this._hadBodyPosition && ((position - this._previousBodyPosition).sqrMagnitude > teleport * teleport))
            {
                this._anchorX = position.x - (sign * path);
                this._target.x = position.x;
            }

            this._previousBodyPosition = position;
            this._hadBodyPosition = true;
            this.Intent = this._target;
        }

        /// <summary>Pulls the torso toward the set point. <paramref name="scale"/> is 1 while the clip leads the
        /// pelvis and the stand scale otherwise.</summary>
        public void Apply(float lift, float scale)
        {
            if (scale <= 0f) return;

            float stiffness = this._follow.Stiffness(this._follow.PinStiffness) * scale / this.Scale;
            float damping = this._follow.Damping(this._follow.PinDamping, this._massShare) * Mathf.Sqrt(scale / this.Scale);
            Vector2 acceleration = ((this._target - this._torso.position) * stiffness) - (this._torso.linearVelocity * damping);
            float maximum = this._follow.MaxPinAccel * scale;
            acceleration.x = Mathf.Clamp(acceleration.x, -maximum, maximum);
            acceleration.y = Mathf.Clamp(acceleration.y, -maximum, maximum);
            this._torso.AddForce(acceleration * this._rigMass * lift);
        }

        /// <summary>Turns the torso toward <paramref name="targetAngle"/> with a capped spring sized for the whole rig.</summary>
        public void HoldUpright(float lift, float targetAngle)
        {
            float stiffness = this._follow.Stiffness(this._follow.AlignStiffness) / this.Scale;
            float damping = this._follow.Damping(this._follow.AlignDamping, this._massShare) / Mathf.Sqrt(this.Scale);
            float acceleration = (Mathf.DeltaAngle(this._torso.rotation, targetAngle) * Mathf.Deg2Rad * stiffness)
                                 - (this._torso.angularVelocity * Mathf.Deg2Rad * damping);
            float maximum = this._follow.MaxAlignAccel / this.Scale;
            acceleration = Mathf.Clamp(acceleration, -maximum, maximum);
            this._torso.AddTorque(acceleration * this._torso.inertia * this._massShare * lift);
        }

        /// <summary>Slides the set point along x, the clip's tracks kept: the pelvis follows the feet.</summary>
        public void Shift(float deltaX)
        {
            if (!this.HasTarget) return;
            this._anchorX += deltaX;
            this._target.x += deltaX;
            this.Intent = this._target;
        }

        /// <summary>The next clip starts from where this one left the set point.</summary>
        public void Carry()
        {
            if (this.HasTarget) this.CarryTo(this._target);
            else this.Forget();
        }

        /// <summary>The next set point starts at the torso's x, at the current height (after a drag).</summary>
        public void Rebase()
        {
            if (this.HasTarget) this.CarryTo(new Vector2(this._torso.position.x, this._target.y));
            else this.Forget();
        }

        public void Forget()
        {
            this.HasTarget = false;
            this._hadBodyPosition = false;
            this._hasCarry = false;
            this._heightCarry = 0f;
            this._distanceTrack.Reset();
            this._heightTrack.Reset();
        }

        private void CarryTo(Vector2 point)
        {
            this._carryTarget = point;
            this._hasCarry = true;
            this._distanceTrack.Reset();
            this._heightTrack.Reset();
            this.HasTarget = false;
            this._hadBodyPosition = false;
        }
    }
}
