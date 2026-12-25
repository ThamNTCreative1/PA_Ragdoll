using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Catnap's ground queries, without allocating (source CatnapProbe). Luna port: the source's
    /// <c>ContactFilter2D</c> queries, <c>Rigidbody2D.IsTouching(filter)</c>, <c>Rigidbody2D.GetContacts</c> and
    /// <c>Rigidbody2D.Cast</c> are not in Luna; these use layer-mask NonAlloc queries (64-entry buffers) and skip
    /// trigger colliders, as the source's filter (useTriggers false) did.
    /// </summary>
    internal static class CatnapProbe
    {
        // How far past a collider's outline counts as touching, units (Box2D's contact skin is about 0.01).
        private const float TouchMargin = 0.02f;

        private static readonly RaycastHit2D[] s_hits = new RaycastHit2D[64];
        private static readonly Collider2D[] s_overlaps = new Collider2D[64];
        private static readonly Collider2D[] s_attached = new Collider2D[16];

        /// <summary>
        /// A solid collider that is not a monster's own piece. Monster pieces live on the MonsterPart layer, which the
        /// ground mask leaves out, but a piece ghosted through characters (<see cref="MonsterGhost"/>) sits on the Debris
        /// layer meanwhile, and Catnap's own ghosted paws must not read as ground under it.
        /// </summary>
        private static bool IsGround(Collider2D collider)
        {
            if (!collider || collider.isTrigger) return false;
            Rigidbody2D body = collider.attachedRigidbody;
            return !body || !body.GetComponent<MonsterPart>();
        }

        /// <summary>The nearest solid hit on <paramref name="mask"/> along the ray.</summary>
        public static bool Cast(Vector2 origin, Vector2 direction, float distance, int mask, out RaycastHit2D hit)
        {
            hit = new RaycastHit2D();
            int count = Physics2D.RaycastNonAlloc(origin, direction, s_hits, distance, mask);
            float best = float.MaxValue;
            bool isFound = false;
            for (int i = 0; i < count; i++)
            {
                RaycastHit2D candidate = s_hits[i];
                if (!IsGround(candidate.collider) || (candidate.distance >= best)) continue;
                best = candidate.distance;
                hit = candidate;
                isFound = true;
            }
            return isFound;
        }

        /// <summary>Whether any solid collider of <paramref name="body"/> touches a solid collider on <paramref name="mask"/>.</summary>
        public static bool IsTouching(Rigidbody2D body, int mask)
        {
            if (!body) return false;
            int count = body.GetAttachedColliders(s_attached);
            for (int i = 0; i < count; i++)
            {
                if (IsTouching(s_attached[i], mask)) return true;
            }
            return false;
        }

        /// <summary>Whether <paramref name="collider"/> touches a solid collider on <paramref name="mask"/>.</summary>
        public static bool IsTouching(Collider2D collider, int mask)
        {
            if (!collider || !collider.enabled || collider.isTrigger) return false;
            int count = MonsterGeometry.OverlapShapeNonAlloc(collider, mask, TouchMargin, s_overlaps);
            for (int i = 0; i < count; i++)
            {
                if (IsGround(s_overlaps[i])) return true;
            }
            return false;
        }

        /// <summary>
        /// How far each solid collider of <paramref name="body"/> can move along <paramref name="direction"/> before a
        /// solid collider on <paramref name="mask"/>, up to <paramref name="distance"/> (source <c>Rigidbody2D.Cast</c>),
        /// and the normal of the nearest face met. Each collider is cast as its box.
        /// </summary>
        public static float Room(Rigidbody2D body, Vector2 direction, float distance, int mask, out Vector2 normal)
        {
            normal = Vector2.zero;
            float room = distance;
            if (!body) return room;
            int count = body.GetAttachedColliders(s_attached);
            for (int c = 0; c < count; c++)
            {
                Collider2D collider = s_attached[c];
                if (!collider || !collider.enabled || collider.isTrigger) continue;

                Transform frame = collider.transform;
                Vector2 local = MonsterGeometry.ShapeSize(collider);
                bool isBox = local != Vector2.zero;
                Vector3 scale = frame.lossyScale;
                Vector2 size = isBox ? new Vector2(Mathf.Abs(local.x * scale.x), Mathf.Abs(local.y * scale.y)) : (Vector2)collider.bounds.size;
                Vector2 centre = isBox ? (Vector2)frame.TransformPoint(collider.offset) : (Vector2)collider.bounds.center;
                float angle = isBox ? frame.eulerAngles.z : 0f;
                int hits = Physics2D.BoxCastNonAlloc(centre, size, angle, direction, s_hits, distance, mask);
                for (int i = 0; i < hits; i++)
                {
                    RaycastHit2D hit = s_hits[i];
                    // A collider already overlapping at the start reads distance 0 with no useful normal; the source's
                    // Rigidbody2D.Cast skipped those too.
                    if (!IsGround(hit.collider) || (hit.distance <= 0f) || (hit.distance >= room)) continue;
                    room = hit.distance;
                    normal = hit.normal;
                }
            }
            return room;
        }
    }
}
