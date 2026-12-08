using System.Collections.Generic;
using _Project.Scripts.World;
using UnityEngine;

namespace _Project.Scripts.Rope
{
    /// <summary>
    /// One rope: a DistanceJoint2D (maxDistanceOnly) between body A and either body B or a fixed world point, plus a
    /// stretched/tiled sprite redrawn every LateUpdate. The rope is a registered placed object (Erase, Reset).
    /// The joint lives on body A's GameObject (a DistanceJoint2D needs a Rigidbody2D owner), so it is destroyed
    /// whenever the rope ends: erased, reset, or either body despawned / pooled-away (checked each LateUpdate,
    /// so a released character never keeps a rope joint). The rope has no collider: <see cref="TryEraseNear"/>
    /// lets the Erase tool pick the line itself.
    /// </summary>
    public sealed class RopeLink : MonoBehaviour, IDespawnHandler
    {
        public const float Thickness = 0.1f;
        public const float EraseRadius = 0.25f;
        private const int SortingOrder = 30000;

        private static readonly List<RopeLink> s_live = new List<RopeLink>();

        private Rigidbody2D _a, _b;
        private Vector2 _localA, _localB, _worldPoint;
        private DistanceJoint2D _joint;
        private SpriteRenderer _line, _anchor;

        /// <summary>Creates and registers a rope. <paramref name="b"/> null = fixed point <paramref name="worldB"/>.</summary>
        public static RopeLink Create(Rigidbody2D a, Vector2 worldA, Rigidbody2D b, Vector2 worldB,
            Sprite ropeSprite, Sprite anchorSprite, Material material, Transform parent)
        {
            if (!a) return null;
            var go = new GameObject("Rope");
            if (parent) go.transform.SetParent(parent, false);
            RopeLink link = go.AddComponent<RopeLink>();
            link._a = a;
            link._b = b;
            link._localA = a.transform.InverseTransformPoint(worldA);
            link._localB = b ? (Vector2)b.transform.InverseTransformPoint(worldB) : Vector2.zero;
            link._worldPoint = worldB;

            DistanceJoint2D j = a.gameObject.AddComponent<DistanceJoint2D>();
            j.autoConfigureConnectedAnchor = false;
            j.autoConfigureDistance = false;
            j.anchor = link._localA;
            j.connectedBody = b;
            j.connectedAnchor = b ? link._localB : worldB;
            j.distance = Mathf.Max(0.05f, Vector2.Distance(worldA, worldB));
            j.maxDistanceOnly = true;
            j.enableCollision = true;
            link._joint = j;

            link._line = NewRenderer(go.transform, "Line", ropeSprite, material);
            if (link._line) link._line.drawMode = SpriteDrawMode.Tiled;
            if (!b) link._anchor = NewRenderer(go.transform, "Anchor", anchorSprite, material);
            link.Redraw();
            if (!s_live.Contains(link)) s_live.Add(link);
            PlacedObjects.Register(go);
            return link;
        }

        private static SpriteRenderer NewRenderer(Transform parent, string name, Sprite sprite, Material material)
        {
            if (!sprite) return null;
            var child = new GameObject(name);
            child.transform.SetParent(parent, false);
            SpriteRenderer sr = child.AddComponent<SpriteRenderer>();
            sr.sprite = sprite;
            if (material) sr.sharedMaterial = material;
            sr.sortingOrder = SortingOrder;
            return sr;
        }

        /// <summary>Erases the rope whose line passes within <see cref="EraseRadius"/> of <paramref name="world"/> (nearest first).</summary>
        public static bool TryEraseNear(Vector2 world)
        {
            RopeLink best = null;
            float bestDist = EraseRadius;
            for (int i = s_live.Count - 1; i >= 0; i--)
            {
                RopeLink r = s_live[i];
                if (!r) { s_live.RemoveAt(i); continue; }
                if (!r.Alive) continue;
                float d = DistanceToSegment(world, r.PointA(), r.PointB());
                if (d <= bestDist) { bestDist = d; best = r; }
            }
            if (!best) return false;
            PlacedObjects.Despawn(best.gameObject);
            return true;
        }

        /// <summary>
        /// A character is being released (erase, corpse fade, conversion; called from CharacterSystem.Release):
        /// despawns every rope with an end under <paramref name="characterRoot"/> and cancels a pending end A there,
        /// so a pooled body never keeps a rope joint. The LateUpdate sweep stays as a backstop.
        /// </summary>
        public static void OnBodyReleased(GameObject characterRoot)
        {
            if (!characterRoot) return;
            Transform root = characterRoot.transform;
            RopeTool.CancelPendingUnder(root);
            for (int i = s_live.Count - 1; i >= 0; i--)
            {
                RopeLink r = s_live[i];
                if (!r) { s_live.RemoveAt(i); continue; }
                bool hitA = r._a && r._a.transform.IsChildOf(root);
                bool hitB = r._b && r._b.transform.IsChildOf(root);
                if (hitA || hitB) PlacedObjects.Despawn(r.gameObject);
            }
        }

        /// <summary>True when a live rope has an end on a body under <paramref name="root"/>.</summary>
        public static bool IsReferencing(Transform root)
        {
            for (int i = 0; i < s_live.Count; i++)
            {
                RopeLink r = s_live[i];
                if (!r) continue;
                if ((r._a && r._a.transform.IsChildOf(root)) || (r._b && r._b.transform.IsChildOf(root))) return true;
            }
            return false;
        }

        internal static float DistanceToSegment(Vector2 p, Vector2 a, Vector2 b)
        {
            Vector2 ab = b - a;
            float len2 = ab.sqrMagnitude;
            float t = len2 > 1e-6f ? Mathf.Clamp01(Vector2.Dot(p - a, ab) / len2) : 0f;
            return Vector2.Distance(p, a + ab * t);
        }

        private bool Alive => this._joint && this._a && this._a.gameObject.activeInHierarchy
                              && (!this._joint.connectedBody == !this._b)
                              && (!this._b || this._b.gameObject.activeInHierarchy);

        private Vector2 PointA() { return this._a.transform.TransformPoint(this._localA); }
        private Vector2 PointB() { return this._b ? (Vector2)this._b.transform.TransformPoint(this._localB) : this._worldPoint; }

        private void OnEnable() { if (!s_live.Contains(this)) s_live.Add(this); }

        private void LateUpdate()
        {
            if (!this.Alive)
            {
                PlacedObjects.Despawn(this.gameObject);
                return;
            }
            this.Redraw();
        }

        private void Redraw()
        {
            Vector2 from = this.PointA(), to = this.PointB();
            Vector2 delta = to - from;
            float len = delta.magnitude;
            if (this._line)
            {
                Transform t = this._line.transform;
                t.position = new Vector3((from.x + to.x) * 0.5f, (from.y + to.y) * 0.5f, 0f);
                t.rotation = Quaternion.Euler(0f, 0f, len > 0.0005f ? Mathf.Atan2(delta.y, delta.x) * Mathf.Rad2Deg : 0f);
                this._line.size = new Vector2(len, Thickness);
            }
            if (this._anchor) this._anchor.transform.position = new Vector3(to.x, to.y, 0f);
        }

        public void OnDespawning() { this.DropJoint(); }

        private void DropJoint()
        {
            if (!this._joint) return;
            this._joint.enabled = false;
            // immediate: a pooled body reactivated this frame must not find it (RestoreJoints would re-enable it)
            DestroyImmediate(this._joint);
            this._joint = null;
        }

        private void OnDestroy()
        {
            this.DropJoint();
            s_live.Remove(this);
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() { s_live.Clear(); }
    }
}
