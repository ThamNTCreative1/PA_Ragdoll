using UnityEngine;

namespace Sandbox.Zombie
{
    /// <summary>
    /// The infection channel of one body part (source BodyPartHealth.InfectionLife, the human's "Life"): how many
    /// zombie contacts the part can take before its human turns into the matching zombie. Reference: 3. Separate
    /// from <see cref="Sandbox.Combat.PartHealth"/> — a bite never takes weapon hp. On every part of Base_Character
    /// (written by N99ZombieSetup); zombies inherit it but never use it (a zombie cannot infect a zombie).
    /// Brought back to full by <see cref="HumanInfection.Initialize"/> when the body is spawned.
    /// </summary>
    [DisallowMultipleComponent]
    public class InfectionCounter : MonoBehaviour
    {
        [Tooltip("Zombie contacts this part can take before the human converts (source maxInfectionLife = 3).")]
        [Min(0.5f)] public float MaxLife = 3f;

        [System.NonSerialized] private float _life;
        [System.NonSerialized] private bool _ready;

        public float Life
        {
            get
            {
                if (!this._ready) this.ResetLife();
                return this._life;
            }
        }

        public void ResetLife()
        {
            this._life = this.MaxLife;
            this._ready = true;
        }

        /// <summary>Takes <paramref name="amount"/> off, never below zero. True when the channel is now empty.</summary>
        public bool Take(float amount)
        {
            float life = this.Life;
            if (amount > 0f) this._life = Mathf.Max(0f, life - amount);
            return this._life <= 0f;
        }
    }
}
