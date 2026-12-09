using System.Collections.Generic;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// Moves humans and zombies out from where The Prototype stands on them (GD 2026-11-27): a character inside a leg
    /// that passes through it (<see cref="PrototypeLegGhost"/>), or one the body rests on, is slid sideways away from
    /// the core until it is clear, so the legs can collide with it again and the body can sink to its ride height.
    /// Every part of the character is brought up to <see cref="PrototypeBodySettings.ClearPushSpeed"/> away from the
    /// core at no more than <see cref="PrototypeBodySettings.ClearPushAcceleration"/>; a part already moving away
    /// faster is left alone. The floor's friction holds the feet back, so a pushed character staggers (dropped on, its
    /// torso leaned 39-64° and stood straight again within about a second; spawned among the legs and pushed, 46-86°,
    /// so a spawn among the legs is no longer pushed, while one under the body still is; headless 2026-11-27); pushing only its lower
    /// half leaned it less but left one under the body stuck for 5 s, and a gentler push did not beat the friction.
    /// A character right under the core goes the way the rig faces. Severed pieces have no owner and are not pushed.
    /// <para>
    /// Luna port: <c>Rigidbody2D.Overlap(filter)</c> and <c>Rigidbody2D.GetContacts(filter)</c> are not in Luna. The
    /// overlaps go through <see cref="PrototypeProbe"/>; a contact under a body piece is read from each character
    /// collider within the contact skin of the piece: its point nearest the piece's centre of mass
    /// (<see cref="MonsterGeometry.ClosestPoint"/>) and the direction from there to that centre as the normal.
    /// </para>
    /// </summary>
    internal sealed class PrototypeCharacterPush
    {
        // A torso within this of the core's x, units, counts as right under it.
        private const float CenteredGap = 0.05f;

        // |normal.y| above which a contact is across a level face (below 45° from it).
        private const float LevelNormal = 0.7f;

        // How far past a piece's outline a character collider counts as touching it, units (Box2D's skin is about 0.01).
        private const float ContactSkin = 0.02f;

        private static readonly List<Collider2D> s_contacts = new List<Collider2D>();

        private readonly List<Ragdoll> _characters = new List<Ragdoll>(4);
        // The characters pushed in the step before the last Forget.
        private readonly List<Ragdoll> _lastPushed = new List<Ragdoll>(4);
        private readonly int _mask;

        public PrototypeCharacterPush(int characterMask)
        {
            this._mask = characterMask;
        }

        /// <summary>Characters pushed by the last <see cref="Push"/> since the last <see cref="Forget"/>.</summary>
        public int PushedCount => this._characters.Count;

        /// <summary>Starts a step: the characters pushed so far become the last step's.</summary>
        public void Forget()
        {
            this._lastPushed.Clear();
            this._lastPushed.AddRange(this._characters);
            this._characters.Clear();
        }

        /// <summary>Drops every record: a spawn or the rig leaving play.</summary>
        public void ForgetAll()
        {
            this._lastPushed.Clear();
            this._characters.Clear();
        }

        /// <summary>
        /// One step, after <see cref="Forget"/>: collects the characters a ghosted leg not in <paramref name="isSkipped"/>
        /// or <paramref name="isSpawnGhost"/> overlaps, or a body piece in <paramref name="bodyPieces"/> rests on, then pushes
        /// each once. A leg spawned into pushes only a character already being pushed, this step or the last: one pushed out
        /// from under the body into such a leg is pushed on through it, or it stayed inside the leg (headless, 2026-11-27),
        /// while one spawned among the legs alone is never pushed (GD 2026-11-27). O(legs × segments + pieces) queries plus
        /// O(characters × parts).
        /// </summary>
        public void Push(PrototypeBodySettings settings, Rigidbody2D core, float facingSign, PrototypeLeg[] legs, PrototypeLegGhost ghost,
            bool[] isSkipped, bool[] isSpawnGhost, Rigidbody2D[] bodyPieces, float dt)
        {
            this._characters.Clear();
            for (int i = 0; i < legs.Length; i++)
            {
                if (ghost.IsGhosted(i) && !isSkipped[i] && !isSpawnGhost[i]) this.CollectInside(legs[i], false);
            }
            foreach (Rigidbody2D piece in bodyPieces)
            {
                if (piece) this.CollectUnder(piece);
            }
            for (int i = 0; i < legs.Length; i++)
            {
                if (ghost.IsGhosted(i) && !isSkipped[i] && isSpawnGhost[i]) this.CollectInside(legs[i], true);
            }

            float speed = settings.ClearPushSpeed;
            float step = settings.ClearPushAcceleration * dt;
            if ((speed <= 0f) || (step <= 0f)) return;

            foreach (Ragdoll character in this._characters)
            {
                PushAway(character, core.position.x, facingSign, speed, step);
            }
        }

        private static void PushAway(Ragdoll character, float coreX, float facingSign, float speed, float step)
        {
            Rigidbody2D torso = character.TorsoRigidbody2D;
            float gap = torso ? (torso.position.x - coreX) : 0f;
            float sign = (Mathf.Abs(gap) > CenteredGap) ? Mathf.Sign(gap) : facingSign;
            IReadOnlyList<RagdollPart> parts = character.Parts;
            for (int i = 0; i < parts.Count; i++)
            {
                Rigidbody2D body = parts[i] ? parts[i].Rigidbody : null;
                if (!body || (body.bodyType != RigidbodyType2D.Dynamic)) continue;

                float along = body.linearVelocity.x * sign;
                if (along >= speed) continue;

                float change = Mathf.Min(speed - along, step);
                body.AddForce(new Vector2(sign * change * body.mass, 0f), ForceMode2D.Impulse);
            }
        }

        // The characters inside the leg's segments; with isPushedOnly, only those already being pushed.
        private void CollectInside(PrototypeLeg leg, bool isPushedOnly)
        {
            if (!leg) return;

            foreach (MonsterPart segment in leg.Segments)
            {
                if (!segment || !segment.IsPresent) continue;

                PrototypeProbe.Overlap(segment.Body, this._mask, 0f, s_contacts);
                foreach (Collider2D contact in s_contacts)
                {
                    Ragdoll owner = OwnerOf(contact);
                    if (owner && (!isPushedOnly || this._characters.Contains(owner) || this._lastPushed.Contains(owner))) this.Add(owner);
                }
                s_contacts.Clear();
            }
        }

        // A character the piece rests on: touching it from below, across a face that is closer to level than upright.
        // One beside the body (a zombie pounding the core) or riding on its back is not under it.
        private void CollectUnder(Rigidbody2D piece)
        {
            PrototypeProbe.Overlap(piece, this._mask, ContactSkin, s_contacts);
            Vector2 center = LunaPhysicsCompat.WorldCenterOfMass(piece);
            foreach (Collider2D contact in s_contacts)
            {
                Vector2 point = MonsterGeometry.ClosestPoint(contact, center);
                Vector2 normal = center - point;
                if (normal.sqrMagnitude < 1e-8f) continue;
                normal.Normalize();
                if ((point.y < center.y) && (Mathf.Abs(normal.y) > LevelNormal)) this.Add(OwnerOf(contact));
            }
            s_contacts.Clear();
        }

        private static Ragdoll OwnerOf(Collider2D contact)
        {
            Rigidbody2D body = contact ? contact.attachedRigidbody : null;
            RagdollPart part = body ? body.GetComponent<RagdollPart>() : null;
            return part ? part.Owner : null;
        }

        private void Add(Ragdoll owner)
        {
            if (owner && !this._characters.Contains(owner)) this._characters.Add(owner);
        }
    }
}
