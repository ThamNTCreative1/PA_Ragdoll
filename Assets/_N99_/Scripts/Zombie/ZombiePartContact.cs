using System.Collections.Generic;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Zombie
{
    /// <summary>
    /// On every zombie body part (Base_Zombie, written by N99ZombieSetup). Luna has neither Rigidbody2D.GetContacts
    /// with a filter nor IsTouchingLayers, so contacts come from collision events instead:
    ///   - OnCollisionEnter2D is a pair that is NEWLY touching — exactly the source infector's "entry" — and is
    ///     forwarded to the owner's <see cref="ZombieInfector"/>;
    ///   - Enter/Exit keep the list of colliders this part touches right now, which the chase agent reads on the
    ///     torso in place of IsTouchingLayers (the hop check).
    /// A collider erased or disabled without an Exit is pruned on read.
    /// </summary>
    [DisallowMultipleComponent]
    public class ZombiePartContact : MonoBehaviour
    {
        private readonly List<Collider2D> _touching = new List<Collider2D>(8);
        private ZombieInfector _infector;
        private RagdollPart _part;

        /// <summary>Colliders tracked right now (before pruning). Diagnostics / tests only.</summary>
        public int TrackedCount => this._touching.Count;

        /// <summary>True when this part touches an enabled, active collider on <paramref name="layerMask"/>.</summary>
        public bool TouchesLayers(int layerMask)
        {
            for (int i = this._touching.Count - 1; i >= 0; i--)
            {
                Collider2D c = this._touching[i];
                if (!c || !c.enabled || !c.gameObject.activeInHierarchy)
                {
                    this._touching.RemoveAt(i);
                    continue;
                }
                if ((layerMask & (1 << c.gameObject.layer)) != 0) return true;
            }
            return false;
        }

        /// <summary>Forgets every contact (spawn reset, disable).</summary>
        public void ClearContacts() => this._touching.Clear();

        private void OnDisable() => this._touching.Clear();

        private void OnCollisionEnter2D(Collision2D collision)
        {
            Collider2D other = collision.collider;
            if (!other) return;
            if (!this._touching.Contains(other)) this._touching.Add(other);

            ZombieInfector infector = this.Infector;
            if (infector) infector.OnContact(this.Part, other);
        }

        private void OnCollisionExit2D(Collision2D collision)
        {
            Collider2D other = collision.collider;
            if (other) this._touching.Remove(other);
        }

        private RagdollPart Part
        {
            get
            {
                if (!this._part) this._part = this.GetComponent<RagdollPart>();
                return this._part;
            }
        }

        private ZombieInfector Infector
        {
            get
            {
                // A detached zombie limb is no longer under its body: it bites nothing.
                if (!this._infector || !this.transform.IsChildOf(this._infector.transform))
                    this._infector = this.GetComponentInParent<ZombieInfector>();
                return this._infector;
            }
        }
    }
}
