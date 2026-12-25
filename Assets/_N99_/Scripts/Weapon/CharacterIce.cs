using System.Collections.Generic;
using Sandbox.Character;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Ice
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// The Ice Gun's freeze on one character (source CharacterIce, cut down to the Frozen phase): while frozen the
    /// body is rigid (<see cref="Ragdoll.SetRigid"/>, so it falls like a block and zombies neither chase nor bite),
    /// every part's sprite carries the ice tint, and after <c>seconds</c> the limits and colours come back exactly.
    /// The clock runs in FixedUpdate, so Slow Motion / Pause slow or stop it with the physics. Death thaws (the corpse
    /// goes soft like any other); a pooled body comes back clean (spawn reset) and on disable.
    /// Lives on Base_Character (written by N99WeaponSetup), so humans and zombies both carry it.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class CharacterIce : MonoBehaviour, ICharacterSpawnReset
    {
        /// <summary>Source IceTint frozen colour.</summary>
        public static readonly Color FrozenTint = new Color(0.55f, 0.8f, 1f, 1f);

        private readonly List<SpriteRenderer> _sprites = new List<SpriteRenderer>(12);
        private readonly List<Color> _original = new List<Color>(12);
        private Ragdoll _ragdoll;
        private CharacterLife _life;
        private bool _subscribed;
        private float _remaining;

        public bool IsFrozen { get; private set; }

        public float Remaining => this._remaining;

        private void Awake() => this.Initialize();

        private void OnEnable()
        {
            this.Bind();
        }

        private void OnDisable()
        {
            this.Thaw();
            if (this._life && this._subscribed) this._life.Died -= this.OnDied;
            this._subscribed = false;
        }

        /// <summary>Spawn reset: not frozen, nothing tinted, joints free.</summary>
        public void Initialize()
        {
            this.Thaw();
            this.Bind();
        }

        private void Bind()
        {
            if (!this._ragdoll) this._ragdoll = this.GetComponent<Ragdoll>();
            if (!this._life) this._life = this.GetComponent<CharacterLife>();
            if (this._life && !this._subscribed)
            {
                this._life.Died += this.OnDied;
                this._subscribed = true;
            }
        }

        private void OnDied(CharacterLife life) => this.Thaw();

        /// <summary>Freezes the body for <paramref name="seconds"/>; a hit while frozen restarts the clock.</summary>
        public void Freeze(float seconds)
        {
            this.Bind();
            if (!this._ragdoll || seconds <= 0f) return;
            if (this._life && this._life.IsDead) return;

            this._remaining = seconds;
            if (this.IsFrozen) return;
            this.IsFrozen = true;
            this._ragdoll.SetRigid(true);
            this.CaptureAndTint();
        }

        /// <summary>One clock step (FixedUpdate; the EditMode test drives it by hand).</summary>
        public void Tick(float dt)
        {
            if (!this.IsFrozen) return;
            this._remaining -= dt;
            if (this._remaining <= 0f) this.Thaw();
        }

        private void FixedUpdate() => this.Tick(Time.fixedDeltaTime);

        /// <summary>Back to normal: joints get their previous limits, sprites their previous colour.</summary>
        public void Thaw()
        {
            this._remaining = 0f;
            bool was = this.IsFrozen;
            this.IsFrozen = false;
            if (was && this._ragdoll) this._ragdoll.SetRigid(false);
            for (int i = 0; i < this._sprites.Count; i++)
            {
                SpriteRenderer s = this._sprites[i];
                if (!s) continue;
                // Keep the alpha: a corpse fade may have changed it while frozen.
                Color o = this._original[i];
                s.color = new Color(o.r, o.g, o.b, s.color.a);
            }
            this._sprites.Clear();
            this._original.Clear();
        }

        private void CaptureAndTint()
        {
            this._sprites.Clear();
            this._original.Clear();
            IReadOnlyList<RagdollPart> parts = this._ragdoll.Parts;
            for (int i = 0; i < parts.Count; i++)
            {
                SpriteRenderer s = parts[i] ? parts[i].Sprite : null;
                if (!s) continue;
                this._sprites.Add(s);
                this._original.Add(s.color);
                s.color = s.color * FrozenTint;
            }
        }
    }
}
