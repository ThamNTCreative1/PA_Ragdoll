using System;
using System.Collections.Generic;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// What Catnap's blows do to a character (source CatnapStrike), shared by the stomp, the kick and the tail whip:
    /// damage through <see cref="Damage.Hit(RagdollPart, float, Vector2, Vector2, DamageKind)"/>
    /// (<see cref="DamageKind.Monster"/>), at most once per character per attack, and a throw that knocks the character
    /// down (<c>Ragdoll.KnockDown</c>) so it tumbles rather than lands on its feet. Also the stomp's shockwave, which
    /// throws without damage.
    /// <para>
    /// Luna port: <c>Collider2D.Overlap(filter)</c>, filtered <c>CircleCast</c> / <c>OverlapCircle</c> become layer-mask
    /// NonAlloc queries into 64-entry buffers (triggers skipped); <c>ClosestPoint</c> and <c>worldCenterOfMass</c> go
    /// through <see cref="MonsterGeometry"/> / <see cref="LunaPhysicsCompat"/>; the source's BodyPartHealth checks become
    /// the playable's RagdollPart / PartHealth / CharacterLife.
    /// </para>
    /// </summary>
    internal sealed class CatnapStrike
    {
        private static readonly Collider2D[] s_contacts = new Collider2D[64];
        private static readonly RaycastHit2D[] s_hits = new RaycastHit2D[64];

        private readonly Component _owner;
        private readonly HashSet<Ragdoll> _struck = new HashSet<Ragdoll>();
        private readonly HashSet<Ragdoll> _shocked = new HashSet<Ragdoll>();
        private readonly float _knockDownSeconds;
        private readonly Action<CatnapBlow, Vector2, Vector2> _onBlow;
        private readonly int _mask;

        public CatnapStrike(Component owner, int victimMask, float knockDownSeconds, Action<CatnapBlow, Vector2, Vector2> onBlow)
        {
            this._owner = owner;
            this._onBlow = onBlow;
            this._knockDownSeconds = knockDownSeconds;
            this._mask = victimMask;
        }

        /// <summary>The running attack's blow, reported with each hit.</summary>
        public CatnapBlow Blow { get; set; }

        /// <summary>How fast the running attack's throws tip a character over, degrees per second. 0 throws it upright.</summary>
        public float TipSpin { get; set; }

        /// <summary>Characters damaged since the last spawn. Diagnostics and tests.</summary>
        public int HitCount { get; private set; }

        /// <summary>The layers the blows look for victims on.</summary>
        public int Mask => this._mask;

        /// <summary>A new attack: every character may be struck again.</summary>
        public void Clear()
        {
            this._struck.Clear();
            this._shocked.Clear();
        }

        public void ResetCount()
        {
            this.HitCount = 0;
        }

        /// <summary>Strikes every character a collider of <paramref name="striker"/> overlaps. O(colliders × overlaps).</summary>
        public void Overlaps(IReadOnlyList<Collider2D> striker, float damage, Vector2 throwDirection, float speed)
        {
            for (int i = 0; i < striker.Count; i++)
            {
                Collider2D collider = striker[i];
                if (!collider || !collider.enabled) continue;

                int count = MonsterGeometry.OverlapShapeNonAlloc(collider, this._mask, 0.02f, s_contacts);
                Vector2 origin = collider.attachedRigidbody ? collider.attachedRigidbody.position : (Vector2)collider.transform.position;
                for (int c = 0; c < count; c++)
                {
                    this.Hit(s_contacts[c], origin, damage, throwDirection, speed);
                }
            }
        }

        /// <summary>Strikes every character a circle of <paramref name="radius"/> meets moving from
        /// <paramref name="from"/> to <paramref name="to"/>: the spade's sweep between two steps. O(hits).</summary>
        public void Sweep(Vector2 from, Vector2 to, float radius, float damage, Vector2 throwDirection, float speed)
        {
            Vector2 run = to - from;
            float length = run.magnitude;
            if (length <= 0f)
            {
                int found = Physics2D.OverlapCircleNonAlloc(to, radius, s_contacts, this._mask);
                for (int c = 0; c < found; c++)
                {
                    this.Hit(s_contacts[c], to, damage, throwDirection, speed);
                }
                return;
            }

            int count = Physics2D.CircleCastNonAlloc(from, radius, run / length, s_hits, length, this._mask);
            for (int i = 0; i < count; i++)
            {
                this.Hit(s_hits[i].collider, s_hits[i].point, damage, throwDirection, speed);
            }
        }

        /// <summary>
        /// Throws every character with a part within <paramref name="radius"/> of <paramref name="centre"/> away from it
        /// horizontally and up at <paramref name="speed"/>, and knocks it down, without damage: the stomp's shockwave.
        /// Each character once per attack. O(overlaps).
        /// </summary>
        public void Shockwave(Vector2 centre, float radius, float speed)
        {
            if (this._onBlow != null) this._onBlow(CatnapBlow.Shockwave, centre, Vector2.up);
            int count = Physics2D.OverlapCircleNonAlloc(centre, radius, s_contacts, this._mask);
            for (int c = 0; c < count; c++)
            {
                Collider2D contact = s_contacts[c];
                if (!contact || contact.isTrigger) continue;
                Rigidbody2D body = contact.attachedRigidbody;
                RagdollPart part = body ? body.GetComponent<RagdollPart>() : null;
                Ragdoll ragdoll = part ? part.Owner : null;
                if (!ragdoll || !ragdoll.TorsoRigidbody2D || !this._shocked.Add(ragdoll)) continue;

                float away = Mathf.Sign(ragdoll.TorsoRigidbody2D.position.x - centre.x);
                if (speed > 0f) this.Throw(ragdoll, body, new Vector2(away, 1f).normalized, speed);
            }
        }

        public ContactFilter2D Filter
        {
            get
            {
                var filter = new ContactFilter2D();
                filter.SetLayerMask(this._mask);
                filter.useTriggers = false;
                return filter;
            }
        }

        internal void Hit(Collider2D contact, Vector2 origin, float damage, Vector2 throwDirection, float speed)
        {
            if (!contact || contact.isTrigger) return;
            Rigidbody2D victimBody = contact.attachedRigidbody;
            RagdollPart part = victimBody ? victimBody.GetComponent<RagdollPart>() : null;
            if (!part || (part.Kind == PartKind.Gear)) return;

            Ragdoll ragdoll = part.Owner;
            if (!ragdoll || this._struck.Contains(ragdoll)) return;
            // A part that refuses the hit (dead body, 0 hp) leaves the character open to another of its parts this attack.
            if (!CanBeHit(part)) return;

            Vector2 point = MonsterGeometry.ClosestPoint(contact, origin);
            Damage.Hit(part, damage, point, Vector2.zero, DamageKind.Monster);
            this._struck.Add(ragdoll);
            this.HitCount++;
            MonsterAttackEvents.RaiseLanded(this._owner, point);
            if (this._onBlow != null) this._onBlow(this.Blow, point, throwDirection);
            this._shocked.Add(ragdoll);
            this.Throw(ragdoll, victimBody, throwDirection, speed);
        }

        private static bool CanBeHit(RagdollPart part)
        {
            Ragdoll owner = part.Owner;
            if (!owner || !owner.Torso) return false;
            CharacterLife life = owner.GetComponent<CharacterLife>();
            if (life && life.IsDead) return false;
            PartHealth health = part.GetComponent<PartHealth>();
            return !health || (health.Hp > 0f);
        }

        // The whole body flies as one, every piece set to the same speed; with a tip spin it also turns as one about its
        // torso, top first along the throw. O(parts).
        private void Throw(Ragdoll ragdoll, Rigidbody2D struck, Vector2 direction, float speed)
        {
            Vector2 velocity = direction * speed;
            if (!ragdoll)
            {
                if (struck) struck.linearVelocity = velocity;
                return;
            }

            ragdoll.KnockDown(this._knockDownSeconds);
            float spin = (this.TipSpin > 0f) ? -Mathf.Sign(direction.x) * this.TipSpin : 0f;
            float spinRadians = spin * Mathf.Deg2Rad;
            Vector2 centre = ragdoll.TorsoRigidbody2D ? LunaPhysicsCompat.WorldCenterOfMass(ragdoll.TorsoRigidbody2D) : Vector2.zero;
            IReadOnlyList<RagdollPart> parts = ragdoll.Parts;
            for (int i = 0; i < parts.Count; i++)
            {
                Rigidbody2D body = parts[i] ? parts[i].Rigidbody : null;
                if (!body) continue;

                if (spin == 0f)
                {
                    body.linearVelocity = velocity;
                    continue;
                }
                Vector2 arm = LunaPhysicsCompat.WorldCenterOfMass(body) - centre;
                body.linearVelocity = velocity + (new Vector2(-arm.y, arm.x) * spinRadians);
                body.angularVelocity = spin;
            }
            if (struck && !struck.transform.IsChildOf(ragdoll.transform)) struck.linearVelocity = velocity;
        }
    }
}
