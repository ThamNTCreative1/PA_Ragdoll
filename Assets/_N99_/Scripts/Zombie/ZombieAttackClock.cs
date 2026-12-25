using UnityEngine;

namespace Sandbox.Zombie
{
    /// <summary>
    /// The reference's attack clock (99Night-Unity, ReferenceEnemyDriver.BeginAttack / AdvanceAttack), extracted
    /// as a plain class so it can be tested without a scene: <see cref="DamageValue"/> is a triangle wave
    /// −swing → +swing → −swing, each half lasting <paramref name="halfPeriod"/>, starting at −swing when
    /// <see cref="Begin"/> is called and NEVER stopping afterward. This value is both the angular offset of the
    /// two hands (±) and the amplitude of the head-push force (÷ 2).
    /// </summary>
    public sealed class ZombieAttackClock
    {
        private float _elapsed;

        /// <summary>Whether it has started (reference: Attacking, never turned back off).</summary>
        public bool Attacking { get; private set; }

        /// <summary>The current wave value, within [−swing, +swing]; 0 before it has started.</summary>
        public float DamageValue { get; private set; }

        public void Begin(float swing)
        {
            this.Attacking = true;
            this._elapsed = 0f;
            this.DamageValue = -swing;
        }

        /// <summary>Advances the clock by <paramref name="dt"/> seconds. Does nothing before <see cref="Begin"/> is called.</summary>
        public void Advance(float dt, float swing, float halfPeriod)
        {
            if (!this.Attacking) return;
            float half = Mathf.Max(0.0001f, halfPeriod);
            this._elapsed = Mathf.Repeat(this._elapsed + Mathf.Max(0f, dt), half * 2f);
            float phase = this._elapsed <= half ? this._elapsed / half : 2f - this._elapsed / half;
            this.DamageValue = Mathf.Lerp(-swing, swing, phase);
        }

        public void Reset()
        {
            this.Attacking = false;
            this._elapsed = 0f;
            this.DamageValue = 0f;
        }
    }
}
