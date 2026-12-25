using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Weapon
{
    /// <summary>
    /// The per-bullet-type hit hook (source class name): a component on a bullet prefab that sees every hit of that
    /// bullet before the ordinary round's push + damage. The Ice Gun's shard (Task 11) is the first one: it deals its
    /// damage and freezes the target instead of pushing it.
    /// </summary>
    public abstract class BulletHitBehaviour : MonoBehaviour
    {
        /// <summary>A body part was hit at <paramref name="point"/>. Return true when this behaviour handled the
        /// hit itself (no default push / damage), false to let the ordinary round's hit follow.</summary>
        public virtual bool OnPartHit(BulletBody bullet, RagdollPart part, Vector2 point) => false;

        /// <summary>A monster piece was hit (Task 10). Return true when this behaviour handled the hit itself, false to
        /// let the ordinary round's push + damage follow (source OnMonsterHit; the ice shard's freeze has no monster
        /// effect in the playable).</summary>
        public virtual bool OnMonsterHit(BulletBody bullet, Sandbox.Monster.MonsterPart piece, Vector2 point) => false;

        /// <summary>The bullet was stopped by a tile or the level frame.</summary>
        public virtual void OnGroundHit(BulletBody bullet, Vector2 point)
        {
        }

        /// <summary>Anything else on the bullet mask (a bomb). Return true to skip the default (setting the bomb off).</summary>
        public virtual bool OnOtherHit(BulletBody bullet, Collider2D hit, Vector2 point) => false;
    }
}
