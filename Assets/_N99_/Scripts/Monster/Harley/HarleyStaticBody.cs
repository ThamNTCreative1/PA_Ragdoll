using Sandbox.Character;
using Sandbox.Monster.Harley.Core;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Static Body (Tech Spec section 6.5): the passive discharge that answers a zombie biting him and any character
    /// touching his frame. It is ticked by the host with the arming verdict the Core's selector gave, uses no charge
    /// and never touches the move timeline. Armed, it shows its tell while an enemy is close, and zaps each
    /// character that touches a contact body or bit him, once per per-target cooldown (the Core's
    /// <see cref="StaticZapLedger"/>). Contacts and the tell are polled at 10 Hz, bites are answered the step they
    /// are seen. O(contact bodies x contacts) per poll.
    /// </summary>
    internal sealed class HarleyStaticBody
    {
        private const float PollSeconds = 0.1f;
        private const int ContactCapacity = 16;
        // The zap throws mostly away, with a little lift so a character at his feet leaves the floor.
        private const float KnockLift = 0.3f;

        private readonly IElectricCaster _caster;
        private readonly Rigidbody2D[] _contactBodies;
        private readonly StaticZapLedger _ledger;
        private readonly Collider2D[] _contacts = new Collider2D[ContactCapacity];
        private float _pollLeft;

        public HarleyStaticBody(IElectricCaster caster, Rigidbody2D[] contactBodies, StaticZapLedger ledger)
        {
            this._caster = caster;
            this._contactBodies = contactBodies;
            this._ledger = ledger;
        }

        /// <summary>Characters zapped since the last reset. Diagnostics and tests.</summary>
        public int ZapCount { get; private set; }

        /// <summary>Bites whose biter was found and answered (or held back by its cooldown). Tells the bite path from the contact path.</summary>
        public int BiteAnswerCount { get; private set; }

        public void Reset()
        {
            this._pollLeft = 0f;
            this.ZapCount = 0;
            this.BiteAnswerCount = 0;
        }

        /// <summary>One step. <paramref name="isArmed"/> is the host's verdict; unarmed, nothing happens and bites wait out their window.</summary>
        public void Tick(float dt, bool isArmed, HarleyBiteBuffer bites, float now)
        {
            if (!isArmed) return;

            this._pollLeft -= dt;

            float window = this._caster.Settings.biteWindow;
            while (bites.TryTake(now, window, out Vector2 origin))
            {
                if (!this._caster.Sensing.TryResolveBiter(origin, out Sandbox.Ragdoll.RagdollPart biter)) continue;

                this.BiteAnswerCount++;
                this.Zap(biter, origin);
            }

            if (this._pollLeft > 0f) return;

            this._pollLeft = PollSeconds;
            Vector2 chest = this._caster.ChestPosition;
            if (this._caster.Sensing.HasCharacterWithin(this._caster.RangeOrigin, this._caster.Settings.staticTellRadius))
            {
                this._caster.Cue(ElectricMove.None, ElectricCue.StaticTell, chest, 1f);
            }

            this.ZapContacts();
        }

        private void ZapContacts()
        {
            ContactFilter2D filter = this._caster.Sensing.Filter;
            for (int i = 0; i < this._contactBodies.Length; i++)
            {
                Rigidbody2D body = this._contactBodies[i];
                if (!body) continue;

                var shape = body.GetComponent<Collider2D>();
                if (!shape) continue;
                int count = MonsterGeometry.OverlapShapeNonAlloc(shape, filter.layerMask, 0.03f, this._contacts);
                for (int c = 0; c < count; c++)
                {
                    if (HarleyElectricSensing.TryResolve(this._contacts[c], out Sandbox.Ragdoll.RagdollPart touched)) this.Zap(touched, body.position);
                }
            }
        }

        private void Zap(Sandbox.Ragdoll.RagdollPart part, Vector2 from)
        {
            Sandbox.Ragdoll.Ragdoll victim = part.Owner;
            int id = victim.GetInstanceID();
            if (!this._ledger.CanZap(id)) return;

            HarleyElectricSettings s = this._caster.Settings;
            Vector2 at = part.Rigidbody ? part.Rigidbody.position : from;
            float away = (at.x >= this._caster.ChestPosition.x) ? 1f : -1f;
            Vector2 knockback = new Vector2(away, KnockLift).normalized * s.staticKnockbackSpeed;
            ElectricHitEffect effect = new ElectricHitEffect(ElectricMove.None, s.staticStunSeconds, knockback);
            if (this._caster.Applier.Hit(part, from, s.staticDamage, effect) == false) return;

            this._ledger.RecordZap(id);
            this.ZapCount++;
            this._caster.Cue(ElectricMove.None, ElectricCue.StaticZap, at, 1f);
            HarleyElectricFx fx = this._caster.Fx;
            if (fx) fx.ShowZap(from, at);
        }
    }
}
