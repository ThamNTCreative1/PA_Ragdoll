using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Luna port of <c>Collider2D.ClosestPoint</c>, which Luna's Collider2D does not have: the point on a collider
    /// nearest a world point (that point itself when it lies inside). Exact for boxes and circles; a capsule is
    /// taken as its box (the rounded ends ignored); any other shape as its world bounds.
    /// </summary>
    public static class MonsterGeometry
    {
        public static Vector2 ClosestPoint(Collider2D collider, Vector2 point)
        {
            if (!collider) return point;

            Transform frame = collider.transform;
            BoxCollider2D box = collider as BoxCollider2D;
            CapsuleCollider2D capsule = box ? null : collider as CapsuleCollider2D;
            if (box || capsule)
            {
                Vector2 size = box ? box.size : capsule.size;
                Vector2 offset = collider.offset;
                Vector2 local = frame.InverseTransformPoint(point);
                Vector2 half = size * 0.5f;
                local.x = Mathf.Clamp(local.x, offset.x - half.x, offset.x + half.x);
                local.y = Mathf.Clamp(local.y, offset.y - half.y, offset.y + half.y);
                return frame.TransformPoint(local);
            }

            CircleCollider2D circle = collider as CircleCollider2D;
            if (circle)
            {
                Vector2 centre = frame.TransformPoint(circle.offset);
                Vector3 scale = frame.lossyScale;
                float radius = circle.radius * Mathf.Max(Mathf.Abs(scale.x), Mathf.Abs(scale.y));
                Vector2 d = point - centre;
                return (d.sqrMagnitude <= radius * radius) ? point : centre + (d.normalized * radius);
            }

            Bounds bounds = collider.bounds;
            return new Vector2(Mathf.Clamp(point.x, bounds.min.x, bounds.max.x), Mathf.Clamp(point.y, bounds.min.y, bounds.max.y));
        }

        /// <summary>Box and capsule sizes, local; zero for any other shape.</summary>
        public static Vector2 ShapeSize(Collider2D collider)
        {
            BoxCollider2D box = collider as BoxCollider2D;
            if (box) return box.size;
            CapsuleCollider2D capsule = collider as CapsuleCollider2D;
            if (capsule) return capsule.size;
            return Vector2.zero;
        }

        /// <summary>The colliders on <paramref name="mask"/> overlapping <paramref name="shape"/>'s box (a capsule is
        /// taken as its box, anything else as its bounds), grown by <paramref name="margin"/> on each side. Luna
        /// stand-in for <c>Collider2D.Overlap(ContactFilter2D, list)</c> / <c>Rigidbody2D.GetContacts</c>.</summary>
        public static Collider2D[] OverlapShape(Collider2D shape, int mask, float margin)
        {
            Vector2 centre;
            Vector2 size;
            float angle;
            Box(shape, margin, out centre, out size, out angle);
            return Physics2D.OverlapBoxAll(centre, size, angle, mask);
        }

        /// <summary>As <see cref="OverlapShape"/>, into <paramref name="buffer"/> (no allocation, for per-step use);
        /// returns how many colliders were written.</summary>
        public static int OverlapShapeNonAlloc(Collider2D shape, int mask, float margin, Collider2D[] buffer)
        {
            Vector2 centre;
            Vector2 size;
            float angle;
            Box(shape, margin, out centre, out size, out angle);
            return Physics2D.OverlapBoxNonAlloc(centre, size, angle, buffer, mask);
        }

        private static void Box(Collider2D shape, float margin, out Vector2 centre, out Vector2 size, out float angle)
        {
            Transform frame = shape.transform;
            Vector3 scale = frame.lossyScale;
            Vector2 local = ShapeSize(shape);
            bool isBox = local != Vector2.zero;
            size = isBox
                ? new Vector2(Mathf.Abs(local.x * scale.x), Mathf.Abs(local.y * scale.y))
                : (Vector2)shape.bounds.size;
            size += new Vector2(margin * 2f, margin * 2f);
            centre = isBox ? (Vector2)frame.TransformPoint(shape.offset) : (Vector2)shape.bounds.center;
            angle = isBox ? frame.eulerAngles.z : 0f;
        }

        /// <summary>Luna stand-in for <c>Rigidbody2D.GetPointVelocity</c>: the body's velocity plus its spin about its
        /// centre of mass at <paramref name="point"/>.</summary>
        public static Vector2 PointVelocity(Rigidbody2D body, Vector2 point)
        {
            Vector2 arm = point - LunaPhysicsCompat.WorldCenterOfMass(body);
            float spin = body.angularVelocity * Mathf.Deg2Rad;
            return body.linearVelocity + new Vector2(-arm.y * spin, arm.x * spin);
        }

        /// <summary>Luna-safe <c>Vector2.SignedAngle</c>: degrees from <paramref name="from"/> to <paramref name="to"/>,
        /// counter-clockwise positive.</summary>
        public static float SignedAngle(Vector2 from, Vector2 to)
        {
            float cross = (from.x * to.y) - (from.y * to.x);
            float dot = (from.x * to.x) + (from.y * to.y);
            return Mathf.Atan2(cross, dot) * Mathf.Rad2Deg;
        }
    }
}
