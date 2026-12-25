using System;
using System.Collections.Generic;
using _Project.Scripts.World;
using Sandbox.Combat;
using Sandbox.Interaction;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The monster's health as a whole (source MonsterHealth, GDD Mechanic XIX §4.3, §7): what happens when one of
    /// its <see cref="MonsterPartHealth"/> pools runs out. There is no shared health bar.
    /// <list type="bullet">
    /// <item>The head or the body (<see cref="IMonsterBody.Core"/>) at zero kills the monster: the body is let go of for
    /// good (<see cref="IMonsterBody.Collapse"/>), every limb comes off it and the neck is cut, and the corpse lies as
    /// a ragdoll, then fades and leaves like a character's (<see cref="CharacterLife.CorpseDelay"/> +
    /// <see cref="CharacterLife.CorpseFade"/>, through <see cref="PlacedObjects.Despawn"/>).</item>
    /// <item>A limb piece at zero comes off with every piece further out, which stays jointed to it, and fades like a
    /// character's lost limb (<see cref="CharacterLife.LimbDelay"/>). A leg piece lost leaves the monster unable to
    /// stand; an arm lost ends its attacks (<see cref="IMonsterLocomotion.IsActionLost"/>).</item>
    /// </list>
    /// Playable port: the source's config asset and DetachedPart become the characters' own timings and
    /// <see cref="PartFade"/>; a severed piece is registered in <see cref="PlacedObjects"/> so Erase / Reset reach it.
    /// A monster is not pooled: it is instantiated on placement and destroyed on despawn. On the root it is also the
    /// <see cref="IDespawnHandler"/>, which lets go of any drag on the body before it leaves.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MonsterHealth : MonoBehaviour, IDespawnHandler
    {
        private readonly List<MonsterPartHealth> _pieces = new List<MonsterPartHealth>();
        private readonly List<MonsterPartHealth> _severed = new List<MonsterPartHealth>();
        private IMonsterBody _body;
        private bool _isInitialized;

        /// <summary>This monster took a hit (lived or not).</summary>
        public event Action Damaged;

        /// <summary>This monster died from losing its head's or body's HP.</summary>
        public event Action<MonsterHealth> Died;

        public bool IsDead { get; private set; }

        /// <summary>Every piece the monster spawned with, including the ones it has since lost.</summary>
        public IReadOnlyList<MonsterPartHealth> Pieces
        {
            get
            {
                if (!this._isInitialized) this.Initialize();
                return this._pieces;
            }
        }

        /// <summary>Binds every piece at full health. Awake calls it; editor tests call it directly.</summary>
        public void Initialize()
        {
            this._body = this.GetComponent<IMonsterBody>();
            this.GetComponentsInChildren(true, this._pieces);
            foreach (MonsterPartHealth piece in this._pieces)
            {
                piece.Bind(this);
            }

            this.IsDead = false;
            this._isInitialized = true;
        }

        private void Awake()
        {
            if (!this._isInitialized) this.Initialize();
        }

        /// <summary>Lets go of every drag on the body before Erase, Reset or the corpse fade removes it.</summary>
        public void OnDespawning()
        {
            DragController.ReleaseGrabsOnAll(this.transform);
        }

        /// <summary>A piece's pool just ran out; decides whether the monster dies (true) or the piece comes off.</summary>
        internal bool OnPieceDepleted(MonsterPartHealth piece)
        {
            if (this.IsVital(piece))
            {
                this.Die();
                return true;
            }

            this.Sever(piece, CharacterLife.LimbDelay, CharacterLife.LimbFade);
            return false;
        }

        internal void NotifyDamaged(MonsterPartHealth piece, bool died)
        {
            Action damaged = this.Damaged;
            if (damaged != null) damaged();
            if (!died) return;
            Action<MonsterHealth> handler = this.Died;
            if (handler != null) handler(this);
        }

        /// <summary>
        /// The piece that can still be hit nearest <paramref name="from"/>, and the point on it nearest
        /// <paramref name="from"/>, among the vital pieces alone (the head and the core body) when
        /// <paramref name="isVitalOnly"/>, and skipping pieces marked <see cref="MonsterPart.IsOutOfReach"/> when
        /// <paramref name="isReachableOnly"/>. False when no such piece can be hit. O(pieces x colliders).
        /// </summary>
        public bool TryGetNearestHittablePiece(Vector2 from, bool isVitalOnly, bool isReachableOnly, out MonsterPartHealth nearest, out Vector2 point)
        {
            nearest = null;
            point = from;
            float best = float.MaxValue;
            foreach (MonsterPartHealth piece in this._pieces)
            {
                // A severed piece fades out and is destroyed while it stays listed here.
                if (!piece || !piece.CanBeHit || (isVitalOnly && !this.IsVital(piece))) continue;
                if (isReachableOnly && piece.Part.IsOutOfReach) continue;
                Vector2 candidate;
                float sqr;
                if (!piece.TryGetNearestPoint(from, out candidate, out sqr) || (sqr >= best)) continue;

                nearest = piece;
                point = candidate;
                best = sqr;
            }

            return nearest;
        }

        internal bool IsStriking(MonsterPartHealth piece)
        {
            return (this._body != null) && this._body.IsStrikingWith(piece.Part.Body);
        }

        private void Die()
        {
            this.IsDead = true;
            this._body.Collapse();

            bool isShedding = !this._body.KeepsLimbsOnDeath;
            if (isShedding) this.ShedLimbs();

            // The head stays the body's transform parent (the clips bind through it); cutting the neck is enough.
            foreach (MonsterPartHealth piece in this._pieces)
            {
                if (!piece || piece.IsDetached) continue;

                if (isShedding && piece.Part.IsHead) DestroyJoint(piece.Part.Hinge);
                piece.MarkDetached();
            }

            PartFade.Begin(this.gameObject, CharacterLife.CorpseDelay, CharacterLife.CorpseFade);
        }

        // The limbs leave the hierarchy before the corpse's own fade starts, so that fade does not sweep up sprites
        // that already fade on their own.
        private void ShedLimbs()
        {
            foreach (MonsterPartHealth piece in this._pieces)
            {
                if (piece && !piece.IsDetached && this.IsLimbRoot(piece)) this.Sever(piece, CharacterLife.CorpseDelay, CharacterLife.CorpseFade);
            }
        }

        /// <summary>
        /// Cuts <paramref name="piece"/> off its lead. The pieces further out stay jointed to it and come off with it,
        /// limp: every one of them is marked off the rig and loses its motor, and the whole limb fades as one.
        /// </summary>
        internal void Tear(MonsterPartHealth piece)
        {
            if (piece && piece.CanBeHit) this.Sever(piece, CharacterLife.LimbDelay, CharacterLife.LimbFade);
        }

        private void Sever(MonsterPartHealth piece, float delay, float fadeTime)
        {
            piece.GetComponentsInChildren(true, this._severed);
            foreach (MonsterPartHealth outer in this._severed)
            {
                outer.MarkDetached();
                HingeJoint2D hinge = outer.Part.Hinge;
                if (hinge) hinge.useMotor = false;
                SliderJoint2D slider = outer.Part.Slider;
                if (slider) slider.useMotor = false;
            }
            this._severed.Clear();

            DestroyJoint(piece.Part.Hinge);
            DestroyJoint(piece.Part.Slider);
            piece.transform.SetParent(null, true);
            // Registered so Erase / Reset reach it; the fade leaves through PlacedObjects.Despawn.
            PlacedObjects.Register(piece.gameObject);
            PartFade.Begin(piece.gameObject, delay, fadeTime);
        }

        private bool IsVital(MonsterPartHealth piece)
        {
            MonsterPart part = piece.Part;
            return part.IsHead || part.IsVital || ((this._body != null) && (part.Body == this._body.Core));
        }

        /// <summary>A limb's first piece: hung from a vital body. O(pieces); only run on death.</summary>
        private bool IsLimbRoot(MonsterPartHealth piece)
        {
            if (this.IsVital(piece)) return false;

            Rigidbody2D lead = piece.Part.Lead;
            if (lead == this._body.Core) return true;
            foreach (MonsterPartHealth other in this._pieces)
            {
                if (other && (other.Part.Body == lead)) return this.IsVital(other);
            }
            return false;
        }

        private static void DestroyJoint(Joint2D joint)
        {
            if (!joint) return;

            joint.enabled = false;
            if (Application.isPlaying) Destroy(joint);
            else DestroyImmediate(joint);
        }
    }
}
