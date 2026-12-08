using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// One of Catnap's attacks as a timeline of phases, each a fixed length (<see cref="CatnapStomp"/>,
    /// <see cref="CatnapKick"/>, <see cref="CatnapTailWhip"/>). The stance reads the running attack's pose through the
    /// virtual queries; each default is "this attack does not touch that", so an attack overrides only what it moves.
    /// </summary>
    internal abstract class CatnapMove
    {
        private CatnapAttackPhase[] _phases = new CatnapAttackPhase[0];
        private float[] _lengths = new float[0];
        private int _index;

        public CatnapAttackPhase Phase { get; private set; }

        public bool IsActive => this.Phase != CatnapAttackPhase.Idle;

        /// <summary>Seconds into the current phase.</summary>
        protected float Clock { get; private set; }

        /// <summary>How far through the current phase, 0..1.</summary>
        protected float Progress => (this._index < this._lengths.Length) && (this._lengths[this._index] > 0f)
            ? Mathf.Clamp01(this.Clock / this._lengths[this._index])
            : 1f;

        /// <summary>How much lower the hind pair rides, units.</summary>
        public virtual float Crouch => 0f;

        /// <summary>How much lower the fore pair rides, units.</summary>
        public virtual float ForeCrouch => this.Crouch;

        /// <summary>The blow can land right now.</summary>
        public virtual bool IsDamaging => false;

        public virtual bool IsStrikingWith(Rigidbody2D body) => false;

        /// <summary>Sets leg <paramref name="index"/>'s target if this attack moves it; false leaves it to the gait.</summary>
        public virtual bool PoseLeg(int index) => false;

        /// <summary>Share of <see cref="CatnapAttackSettings.AttackLegBoost"/> the posed legs move with right now.</summary>
        public virtual float LegBoostShare => 1f;

        /// <summary>The posed legs take their joints' rates at once rather than ramping to them (see
        /// <see cref="CatnapLeg.Drive"/>).</summary>
        public virtual bool BracesLegs => false;

        /// <summary>Where the hind hips should be and the body's pitch (rig degrees, nose-up), when this attack carries
        /// the body itself instead of the suspension.</summary>
        public virtual bool TryGetBodyPose(out Vector2 pivot, out float pitch)
        {
            pivot = Vector2.zero;
            pitch = 0f;
            return false;
        }

        public virtual bool TryGetTailPose(out float a0, out float a5, out float blend)
        {
            a0 = 0f;
            a5 = 0f;
            blend = 0f;
            return false;
        }

        /// <summary>One step of the timeline, then the attack's own work for the phase it is in.</summary>
        public void Tick(float dt)
        {
            if (!this.IsActive) return;

            this.Clock += dt;
            while (this.IsActive && (this.Clock >= this._lengths[this._index]))
            {
                this.Clock -= this._lengths[this._index];
                this._index++;
                this.Phase = (this._index < this._phases.Length) ? this._phases[this._index] : CatnapAttackPhase.Idle;
                this.OnPhase(this.Phase);
            }
            if (this.IsActive) this.Run(dt);
        }

        /// <summary>Stops at once, as on a cancel.</summary>
        public void Stop()
        {
            if (!this.IsActive) return;

            this.Phase = CatnapAttackPhase.Idle;
            this.OnPhase(CatnapAttackPhase.Idle);
        }

        /// <summary>Every step, active or not: lets go of what the attack held once it is safe to (a leg's character
        /// exclusion).</summary>
        public virtual void Settle()
        {
        }

        protected void Play(CatnapAttackPhase[] phases, float[] lengths)
        {
            this._phases = phases;
            this._lengths = lengths;
            this._index = 0;
            this.Clock = 0f;
            this.Phase = phases[0];
            this.OnPhase(this.Phase);
        }

        /// <summary>Entered <paramref name="phase"/> (Idle: the attack is over or stopped).</summary>
        protected virtual void OnPhase(CatnapAttackPhase phase)
        {
        }

        protected abstract void Run(float dt);

        protected static float Smooth(float u) => u * u * (3f - (2f * u));
    }
}
