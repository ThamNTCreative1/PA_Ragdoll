using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Ragdoll
{
    /// <summary>
    /// Stand-ins for Rigidbody2D calls Luna does not implement (IsTouchingLayers, GetContacts with a filter,
    /// worldCenterOfMass): answered from the body's own colliders, which Luna does support.
    /// </summary>
    public static class LunaPhysicsCompat
    {
        private const float ContactSkin = 0.02f;

        private static readonly Dictionary<Rigidbody2D, Collider2D[]> s_colliders = new Dictionary<Rigidbody2D, Collider2D[]>();

        /// <summary>True when any non-trigger collider of <paramref name="rb"/> touches a collider on <paramref name="layerMask"/>.</summary>
        public static bool IsTouchingLayers(Rigidbody2D rb, int layerMask)
        {
            if (!rb) return false;
            Collider2D[] colliders = CollidersOf(rb);
            for (int i = 0; i < colliders.Length; i++)
            {
                Collider2D c = colliders[i];
                if (!c || !c.enabled || c.isTrigger || !c.gameObject.activeInHierarchy) continue;
                if (OverlapsOther(c, rb, layerMask)) return true;
            }
            return false;
        }

        /// <summary>Luna has no Collider2D.IsTouchingLayers either: a contact is a collider on the mask
        /// overlapping this collider's bounds grown by a contact skin, other than the body's own ragdoll.</summary>
        private static bool OverlapsOther(Collider2D c, Rigidbody2D rb, int layerMask)
        {
            Bounds b = c.bounds;
            Vector2 size = new Vector2(b.size.x + 2f * ContactSkin, b.size.y + 2f * ContactSkin);
            Collider2D[] hits = Physics2D.OverlapBoxAll(b.center, size, 0f, layerMask);
            if (hits.Length == 0) return false;

            global::Sandbox.Ragdoll.Ragdoll own = rb.GetComponentInParent<global::Sandbox.Ragdoll.Ragdoll>();
            for (int i = 0; i < hits.Length; i++)
            {
                Collider2D hit = hits[i];
                if (!hit || hit.isTrigger) continue;
                Rigidbody2D other = hit.attachedRigidbody;
                if (other == rb) continue;
                if (own && other && other.GetComponentInParent<global::Sandbox.Ragdoll.Ragdoll>() == own) continue;
                return true;
            }
            return false;
        }

        /// <summary>Luna has no Rigidbody2D.IsSleeping / IsAwake: "resting" uses Box2D's own sleep thresholds
        /// (linear 0.01 u/s, angular 2 deg/s).</summary>
        public static bool IsResting(Rigidbody2D rb)
        {
            if (!rb) return true;
            return rb.linearVelocity.sqrMagnitude < 0.0001f && Mathf.Abs(rb.angularVelocity) < 2f;
        }

        /// <summary>Rigidbody2D.worldCenterOfMass (centerOfMass is local in 2D).</summary>
        public static Vector2 WorldCenterOfMass(Rigidbody2D rb)
        {
            return rb.transform.TransformPoint(rb.centerOfMass);
        }

        private static Collider2D[] CollidersOf(Rigidbody2D rb)
        {
            Collider2D[] cached;
            if (s_colliders.TryGetValue(rb, out cached) && cached.Length > 0 && cached[0]) return cached;

            Collider2D[] all = rb.GetComponentsInChildren<Collider2D>(true);
            List<Collider2D> mine = new List<Collider2D>(all.Length);
            for (int i = 0; i < all.Length; i++)
            {
                // a child collider with its own rigidbody belongs to that body, not this one
                Rigidbody2D owner = all[i].GetComponentInParent<Rigidbody2D>();
                if (owner == rb) mine.Add(all[i]);
            }
            cached = mine.ToArray();
            s_colliders[rb] = cached;
            return cached;
        }
    }
}
