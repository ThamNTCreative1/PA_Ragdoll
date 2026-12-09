using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The Prototype's overlap queries, without allocating (playable port). Luna has no <c>Rigidbody2D.Overlap(filter)</c>,
    /// <c>Rigidbody2D.Distance</c> or <c>Rigidbody2D.GetContacts(filter)</c>, which the source's ghost, push and strike
    /// read; these stand in with layer-mask <c>Physics2D.OverlapBoxNonAlloc</c> queries (64-entry buffer, triggers
    /// skipped). A box or capsule is taken as its box (<see cref="MonsterGeometry"/>); a polygon (every leg segment) as the
    /// box around its points in its own frame, cached per collider, which hugs a long thin segment where its world bounds
    /// would not.
    /// </summary>
    internal static class PrototypeProbe
    {
        private static readonly Collider2D[] s_overlaps = new Collider2D[64];
        private static readonly Collider2D[] s_attached = new Collider2D[16];
        private static readonly Dictionary<PolygonCollider2D, Rect> s_polygonBoxes = new Dictionary<PolygonCollider2D, Rect>();

        /// <summary>The solid colliders on <paramref name="mask"/> overlapping any solid collider of
        /// <paramref name="body"/>, each grown by <paramref name="margin"/> (negative shrinks it), into
        /// <paramref name="results"/> (cleared first). O(colliders) box queries.</summary>
        public static void Overlap(Rigidbody2D body, int mask, float margin, List<Collider2D> results)
        {
            results.Clear();
            if (!body) return;

            int count = body.GetAttachedColliders(s_attached);
            for (int c = 0; c < count; c++)
            {
                Collider2D collider = s_attached[c];
                if (!collider || !collider.enabled || collider.isTrigger) continue;

                int found = OverlapNonAlloc(collider, mask, margin, s_overlaps);
                for (int i = 0; i < found; i++)
                {
                    Collider2D other = s_overlaps[i];
                    if (other && !other.isTrigger && (other.attachedRigidbody != body) && !results.Contains(other)) results.Add(other);
                }
            }
        }

        /// <summary>Whether any solid collider of <paramref name="body"/> overlaps a solid collider on
        /// <paramref name="mask"/> other than its own.</summary>
        public static bool Overlaps(Rigidbody2D body, int mask, float margin)
        {
            if (!body) return false;

            int count = body.GetAttachedColliders(s_attached);
            for (int c = 0; c < count; c++)
            {
                Collider2D collider = s_attached[c];
                if (!collider || !collider.enabled || collider.isTrigger) continue;

                int found = OverlapNonAlloc(collider, mask, margin, s_overlaps);
                for (int i = 0; i < found; i++)
                {
                    Collider2D other = s_overlaps[i];
                    if (other && !other.isTrigger && (other.attachedRigidbody != body)) return true;
                }
            }
            return false;
        }

        private static int OverlapNonAlloc(Collider2D collider, int mask, float margin, Collider2D[] buffer)
        {
            PolygonCollider2D polygon = collider as PolygonCollider2D;
            if (!polygon) return MonsterGeometry.OverlapShapeNonAlloc(collider, mask, margin, buffer);

            Rect local = LocalBox(polygon);
            Transform frame = polygon.transform;
            Vector3 scale = frame.lossyScale;
            Vector2 size = new Vector2(Mathf.Abs(local.width * scale.x), Mathf.Abs(local.height * scale.y));
            size += new Vector2(margin * 2f, margin * 2f);
            if ((size.x <= 0f) || (size.y <= 0f)) return 0;

            Vector2 centre = frame.TransformPoint(local.center + polygon.offset);
            return Physics2D.OverlapBoxNonAlloc(centre, size, frame.eulerAngles.z, buffer, mask);
        }

        // The polygon's points never change at runtime, so its box is read once.
        private static Rect LocalBox(PolygonCollider2D polygon)
        {
            Rect box;
            if (s_polygonBoxes.TryGetValue(polygon, out box)) return box;

            Vector2[] points = polygon.points;
            if ((points == null) || (points.Length == 0))
            {
                box = new Rect(0f, 0f, 0f, 0f);
            }
            else
            {
                Vector2 min = points[0];
                Vector2 max = points[0];
                for (int i = 1; i < points.Length; i++)
                {
                    min = Vector2.Min(min, points[i]);
                    max = Vector2.Max(max, points[i]);
                }
                box = Rect.MinMaxRect(min.x, min.y, max.x, max.y);
            }

            if (s_polygonBoxes.Count > 512) s_polygonBoxes.Clear();
            s_polygonBoxes[polygon] = box;
            return box;
        }
    }
}
