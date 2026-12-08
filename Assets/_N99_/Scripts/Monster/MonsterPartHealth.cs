using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The HP of one monster piece (source MonsterPartHealth, GDD Mechanic XIX §4.1, §7): every piece has its own
    /// pool, and only the piece that was hit loses health. Every source subtracts from it - weapons, blasts, zombie
    /// touches - through <see cref="Sandbox.Combat.Damage.Hit(MonsterPart, float, Vector2, Vector2, Sandbox.Combat.DamageKind)"/>,
    /// and nothing converts a monster. A pool run out hands the outcome to <see cref="MonsterHealth"/>.
    /// </summary>
    [DisallowMultipleComponent]
    [RequireComponent(typeof(MonsterPart))]
    public sealed class MonsterPartHealth : MonoBehaviour
    {
        [Tooltip("HP of this piece. Huggy Wuggy Monster: head 12, body 24, every arm and leg piece 60.")]
        [Min(0.5f)] [SerializeField] private float maxHealth = 8f;

        // This piece's own colliders, gathered once per spawn so the per-tick nearest-point query allocates nothing.
        private readonly List<Collider2D> _colliders = new List<Collider2D>();

        public float MaxHealth => this.maxHealth;

        public float Health { get; private set; }

        public MonsterHealth Owner { get; private set; }

        public MonsterPart Part { get; private set; }

        /// <summary>Off the living body: cut off, or torn off when the monster died.</summary>
        public bool IsDetached { get; private set; }

        /// <summary>Takes damage: still on the body of a monster that is alive.</summary>
        public bool CanBeHit => this.Owner && !this.Owner.IsDead && !this.IsDetached;

        /// <summary>Part of the monster's own blow right now: a zombie this piece touches is being hit, so the touch
        /// costs the piece nothing (source GD ruling, 2026-11-23).</summary>
        public bool IsStriking => this.Owner && this.Owner.IsStriking(this);

        /// <summary>
        /// Takes <paramref name="amount"/> off this piece and returns the HP actually removed (0 when the piece
        /// cannot be hit or the amount is not positive). At zero the owner decides what follows: the monster dies
        /// (head, body) or the piece comes off (a limb).
        /// </summary>
        public float Apply(float amount)
        {
            if (!this.Owner) this.BindToRoot();
            if (!this.CanBeHit || (amount <= 0f)) return 0f;

            float removed = Mathf.Min(this.Health, amount);
            this.Health = Mathf.Max(0f, this.Health - amount);
            bool died = false;
            if (this.Health <= 0f) died = this.Owner.OnPieceDepleted(this);
            this.Owner.NotifyDamaged(this, died);
            return removed;
        }

        /// <summary>Joins <paramref name="owner"/> at full health. Called on every spawn.</summary>
        internal void Bind(MonsterHealth owner)
        {
            this.Owner = owner;
            this.Part = this.GetComponent<MonsterPart>();
            this.Health = this.maxHealth;
            this.IsDetached = false;
            this.GetComponents(this._colliders);
        }

        // A piece hit before its monster's Awake ran (editor tests) binds itself through the root's health.
        private void BindToRoot()
        {
            MonsterHealth owner = this.GetComponentInParent<MonsterHealth>();
            if (owner) owner.Initialize();
        }

        /// <summary>Whether this piece has a solid collider, and the point on it nearest <paramref name="from"/> (that
        /// point itself when it is inside).</summary>
        internal bool TryGetNearestPoint(Vector2 from, out Vector2 point, out float sqrDistance)
        {
            point = from;
            sqrDistance = float.MaxValue;
            bool isFound = false;
            for (int i = 0; i < this._colliders.Count; i++)
            {
                Collider2D collider = this._colliders[i];
                if (!collider || !collider.enabled || collider.isTrigger) continue;

                Vector2 candidate = MonsterGeometry.ClosestPoint(collider, from);
                float sqr = (candidate - from).sqrMagnitude;
                if (sqr >= sqrDistance) continue;

                point = candidate;
                sqrDistance = sqr;
                isFound = true;
            }

            return isFound;
        }

        internal void MarkDetached()
        {
            this.IsDetached = true;
            this.Health = 0f;
            this.Part.MarkDetached();
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(float health)
        {
            this.maxHealth = health;
        }
#endif
    }
}
