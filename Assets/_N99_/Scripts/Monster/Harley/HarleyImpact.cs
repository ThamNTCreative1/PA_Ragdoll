using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// On each of Doctor Harley's rig bodies: the reference's HarleyBodyPart collision hit. A collision's damage force
    /// is <c>√(relative speed) × contact normal impulse</c> (the reference's CustomCharacterDamage.GetDamageForce), cut
    /// to <see cref="heldDamageScale"/> while the robot is held. Past this part's <see cref="damageForceThreshold"/>
    /// it is a hard hit: the robot drops to a ragdoll and this part is thrown along the contact normal at the closing
    /// speed (× <see cref="knockbackScale"/>). After a hit the part ignores further ones for
    /// <see cref="damageCooldown"/>, so one fall is not counted twice. A light touch does nothing.
    /// </summary>
    /// <remarks>
    /// A piece welded onto its carrier's body (the back batteries since 2026-12-15: colliders of the chest body, no body or hinge of their own) keeps its own threshold. Unity sends a contact on such a collider to
    /// both its own and its body's GameObject, so each impact answers only for the colliders on its own GameObject.
    /// Its force and knockback are scaled to <see cref="weldedMass"/>, the mass it had as a body of its own, which its
    /// threshold was set against.
    /// </remarks>
    [DisallowMultipleComponent]
    public sealed class HarleyImpact : MonoBehaviour
    {
        [SerializeField] private HarleyStance stance;

        [Tooltip("Damage force past which a collision knocks the robot down: the reference's per-part value (trunk 88-100, limbs 50-100, toes 20).")]
        [Min(0f)] [SerializeField] private float damageForceThreshold = 100f;

        [Tooltip("The struck part leaves at the closing speed times this, along the contact normal.")]
        [Min(0f)] [SerializeField] private float knockbackScale = 1f;

        [Tooltip("Seconds after a hard hit during which this part ignores further hits.")]
        [Min(0f)] [SerializeField] private float damageCooldown = 0.5f;

        [Tooltip("Share of the damage force a hit carries while the robot is held by a drag.")]
        [Range(0f, 1f)] [SerializeField] private float heldDamageScale = 0.3f;

        [Tooltip("A piece welded onto its carrier's body (a battery): the mass it had as a body of its own. 0 for a part that is a body itself.")]
        [Min(0f)] [SerializeField] private float weldedMass;

        private MonsterPart _carrier;
        private float _ignoredUntil;

        private bool IsWelded => this.weldedMass > 0f;

        // The rig part whose body carries this piece's colliders: its own, or the hand's or chest's for a welded piece.
        private MonsterPart Carrier => this._carrier ? this._carrier : this._carrier = this.GetComponentInParent<MonsterPart>();

        private void OnCollisionEnter2D(Collision2D collision)
        {
            if (collision.contactCount == 0) return;
            if (collision.otherCollider.gameObject != this.gameObject) return;

            ContactPoint2D contact = collision.GetContact(collision.contactCount - 1);
            if (this.stance && contact.normal.y > 0f)
                this.stance.OnSpawnContact(collision.gameObject.layer, Mathf.Abs(collision.relativeVelocity.y));
            float impulse = contact.normalImpulse * this.ImpulseShare(collision.rigidbody);
            this.Hit(collision.relativeVelocity.magnitude, impulse, contact.normal);
        }

        /// <summary>
        /// The share of a contact impulse this piece would have taken as the free Dynamic body of the mass its threshold
        /// was set for (its own body's mass, or <see cref="weldedMass"/>). Against a Dynamic body of mass M, Box2D's
        /// impulse carries the pair's effective mass m_hit·M / (m_hit + M), or M against a static or Kinematic hitter;
        /// against a Kinematic body (posed by HarleyStance.SyncPoseBodyTypes) it carries the hitter's whole mass. The
        /// share is the intended effective mass over the one the impulse carried: 1 for an unwelded part that is Dynamic.
        /// </summary>
        private float ImpulseShare(Rigidbody2D hitter)
        {
            MonsterPart carrier = this.Carrier;
            if (!carrier) return 1f;

            float carried = carrier.Body.mass;
            float own = this.IsWelded ? this.weldedMass : carried;
            bool isHitterDynamic = hitter && (hitter.bodyType == RigidbodyType2D.Dynamic);
            if (carrier.IsPosedKinematic) return isHitterDynamic ? own / (hitter.mass + own) : 1f;
            if (!isHitterDynamic) return own / carried;

            return (own * (hitter.mass + carried)) / (carried * (hitter.mass + own));
        }

        /// <summary>
        /// One collision on this part: true when it was a hard hit (the robot dropped and this part was thrown).
        /// Public so the editor harness, where Unity sends no collision messages, can deliver one.
        /// </summary>
        public bool Hit(float relativeSpeed, float normalImpulse, Vector2 normal)
        {
            MonsterPart carrier = this.Carrier;
            if (!carrier || !this.stance || !this.stance.CanTakeImpact || (this.stance.Clock < this._ignoredUntil)) return false;

            float rawForce = DamageForce(relativeSpeed, normalImpulse);
            // A held scale in [0, 1] only ever cuts a non-negative force, so a raw force already under the threshold
            // cannot become a hit and the per-part IsDragged scan can be skipped.
            if ((rawForce >= 0f) && (rawForce <= this.damageForceThreshold) && (this.heldDamageScale >= 0f) && (this.heldDamageScale <= 1f)) return false;

            float force = rawForce * (this.stance.IsDragged ? this.heldDamageScale : 1f);
            if (force <= this.damageForceThreshold) return false;

            this._ignoredUntil = this.stance.Clock + this.damageCooldown;
            Rigidbody2D body = carrier.Body;
            Vector2 knockback = normal * (relativeSpeed * this.knockbackScale);
            // A welded piece adds to its carrier the momentum it would have left with alone, and frees no coat: none
            // hangs on it.
            if (this.IsWelded) this.stance.OnHardHit(body, knockback * (this.weldedMass / body.mass), true);
            else this.stance.OnHardHit(body, knockback, false);
            return true;
        }

        /// <summary>The reference's damage force of an impact.</summary>
        public static float DamageForce(float impactSpeed, float impulse) => Mathf.Sqrt(impactSpeed) * impulse;

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(HarleyStance owner, float threshold)
        {
            this.stance = owner;
            this.damageForceThreshold = threshold;
        }
#endif
    }
}
