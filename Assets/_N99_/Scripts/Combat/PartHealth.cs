using UnityEngine;

namespace Sandbox.Combat
{
    /// <summary>
    /// Hit points of one ragdoll part (head, torso, hand, foot, monster part). Defaults come from the source
    /// <c>BodyPartHealth.maxHealth</c>: every human part 3; zombie head 4, torso 10, left hand/foot 3, right
    /// hand/foot 6. The editor step <c>N99DamageSetup</c> writes them into Base_Character / Base_Zombie.
    /// Hp is set lazily on the first read, so a part built in an editor test (no Awake) starts full too.
    /// </summary>
    [DisallowMultipleComponent]
    public class PartHealth : MonoBehaviour
    {
        [Tooltip("Hit points of this part when whole (source BodyPartHealth.maxHealth).")]
        public float MaxHp = 3f;

        [Tooltip("0..1 share of every hit that is absorbed (a helmet sets 0.3 on the head).")]
        [Range(0f, 1f)] public float Protection;

        [System.NonSerialized] private float _hp;
        [System.NonSerialized] private bool _ready;

        public float Hp
        {
            get
            {
                if (!this._ready) this.ResetHp();
                return this._hp;
            }
        }

        public bool IsDepleted => this.Hp <= 0f;

        /// <summary>Back to full hit points.</summary>
        public void ResetHp()
        {
            this._hp = this.MaxHp;
            this._ready = true;
        }

        /// <summary>Subtracts <paramref name="amount"/> × (1 − Protection), never below zero. Returns the hp
        /// actually removed (0 for a part that is already depleted or a non-positive amount).</summary>
        public float Apply(float amount)
        {
            float hp = this.Hp;
            if (amount <= 0f || hp <= 0f) return 0f;
            float effective = amount * (1f - Mathf.Clamp01(this.Protection));
            float removed = Mathf.Min(hp, effective);
            this._hp = hp - removed;
            return removed;
        }
    }
}
