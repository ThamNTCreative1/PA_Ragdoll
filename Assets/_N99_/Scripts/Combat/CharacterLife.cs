using System;
using _Project.Scripts.World;
using Sandbox.Character;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Combat
{
    /// <summary>
    /// Life of one character (on the prefab root, next to <see cref="Sandbox.Ragdoll.Ragdoll"/>): decides what a
    /// depleted part means. Head or torso at 0 → <see cref="Kill"/>: muscles limp, the body stays a draggable
    /// ragdoll, fades after <see cref="CorpseDelay"/> and leaves through <see cref="PlacedObjects.Despawn"/>.
    /// A hand or foot at 0 → it comes off (<see cref="Sandbox.Ragdoll.Ragdoll.DetachPart"/>) and fades after
    /// <see cref="LimbDelay"/> (<see cref="PartFade"/>). A body that lost a limb is no longer recyclable
    /// (CharacterHandle.CanRecycle), so the pool destroys it on release.
    /// Pool reuse: <see cref="Initialize"/> (an <see cref="ICharacterSpawnReset"/>) brings the life, every
    /// part's hp/protection and the sprites' alpha back.
    /// </summary>
    [DisallowMultipleComponent]
    public class CharacterLife : MonoBehaviour, ICharacterSpawnReset
    {
        /// <summary>Seconds a corpse lies untouched before it starts fading.</summary>
        public const float CorpseDelay = 5f;
        /// <summary>Seconds of fade (source CharacterHealthConfig.CorpseFadeTime = 1).</summary>
        public const float CorpseFade = 1f;
        /// <summary>Seconds a lost limb lies before it starts fading (spec 5.2).</summary>
        public const float LimbDelay = 2f;
        /// <summary>Seconds of fade (source CharacterHealthConfig.DetachedFadeTime = 1).</summary>
        public const float LimbFade = 1f;

        public bool IsDead { get; private set; }

        public event Action<CharacterLife> Died;

        private Sandbox.Ragdoll.Ragdoll _ragdoll;
        private float _deadFor;
        private SpriteRenderer[] _fading;
        private float[] _fadingAlpha;

        private void Awake() => this.Initialize();

        /// <summary>Alive, every part at full hp and no protection, sprites at their alpha from before any fade.
        /// Idempotent; run on spawn by CharacterSystem.ResetComponents and by editor tests.</summary>
        public void Initialize()
        {
            this._ragdoll = this.GetComponent<Sandbox.Ragdoll.Ragdoll>();
            this.RestoreAlpha();
            this.IsDead = false;
            this._deadFor = 0f;
            foreach (PartHealth part in this.GetComponentsInChildren<PartHealth>(true))
            {
                part.ResetHp();
                part.Protection = 0f;
            }
        }

        /// <summary>Dies once: limp, pose cleared, <see cref="Died"/> raised, corpse fade clock started.</summary>
        public void Kill()
        {
            if (this.IsDead) return;
            this.IsDead = true;
            this._deadFor = 0f;
            Sandbox.Ragdoll.Ragdoll ragdoll = this.Body;
            if (ragdoll)
            {
                // RagdollPose has no Limp preset: Stand is the idle pose (no impulse, no hand aim), and SetLimp
                // turns the upright torque off.
                ragdoll.SetLimp(true);
                ragdoll.Apply(RagdollPose.Stand);
            }
            Action<CharacterLife> handler = this.Died;
            if (handler != null) handler(this);
        }

        /// <summary>Called by <see cref="Damage.Hit"/> when one of this character's parts reached 0 hp.</summary>
        internal void OnPartDepleted(RagdollPart part)
        {
            if (!part || this.IsDead) return;
            if (part.Kind == PartKind.Head || part.Kind == PartKind.Torso)
            {
                this.Kill();
                return;
            }
            if (!part.IsLimb) return;

            Sandbox.Ragdoll.Ragdoll ragdoll = this.Body;
            GameObject limb = ragdoll ? ragdoll.DetachPart(part) : null;
            if (!limb) return;
            // Registered so Erase / Reset reach it; its fade leaves through PlacedObjects.Despawn, which also lets
            // anything attached to it (a weapon in that hand) detach first.
            PlacedObjects.Register(limb);
            PartFade.Begin(limb, LimbDelay, LimbFade);
        }

        private Sandbox.Ragdoll.Ragdoll Body
        {
            get
            {
                if (!this._ragdoll) this._ragdoll = this.GetComponent<Sandbox.Ragdoll.Ragdoll>();
                return this._ragdoll;
            }
        }

        private void Update()
        {
            if (!this.IsDead) return;
            this._deadFor += Time.deltaTime;
            if (this._deadFor < CorpseDelay) return;

            if (this._fading == null) this.CaptureAlpha();
            float t = Mathf.Clamp01((this._deadFor - CorpseDelay) / CorpseFade);
            PartFade.SetAlpha(this._fading, this._fadingAlpha, 1f - t);
            if (t < 1f) return;
            // Full alpha again in the frame it leaves (Release deactivates it at once), so a pooled body never
            // comes back see-through and nothing it drops on the way out is left faded.
            this.RestoreAlpha();
            PlacedObjects.Despawn(this.gameObject);
        }

        private void CaptureAlpha() => PartFade.Capture(this.transform, out this._fading, out this._fadingAlpha);

        private void RestoreAlpha()
        {
            if (this._fading != null) PartFade.SetAlpha(this._fading, this._fadingAlpha, 1f);
            this._fading = null;
            this._fadingAlpha = null;
        }
    }
}
