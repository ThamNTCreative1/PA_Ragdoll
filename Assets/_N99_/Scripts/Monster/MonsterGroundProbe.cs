using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Finds the surface under the rig (reference: HuggyGroundProbe). A surface only counts when the soles could
    /// actually stand on it - a layer the feet collide with, facing up, not part of the rig itself. The reference
    /// height the pin rides on follows the ground at a capped rate and lets go past a step-down too deep to walk.
    /// </summary>
    public sealed class MonsterGroundProbe
    {
        private const float SurfaceProbeDown = 8f;
        private const float SurfaceProbeUp = 2f;
        private const float SurfaceBackfaceDepth = 0.1f;
        private const float GroundFollowRate = 9f;
        private const float MaxStepDown = 1.05f;

        private readonly Transform _root;
        private readonly int _mask;
        private readonly Collider2D[] _soles;
        private float _reference;
        private bool _isKnown;

        public MonsterGroundProbe(Transform root, LayerMask groundMask, Rigidbody2D[] feet)
        {
            this._root = root;
            this._soles = new Collider2D[feet.Length];
            for (int i = 0; i < feet.Length; i++)
            {
                this._soles[i] = feet[i] ? feet[i].GetComponent<Collider2D>() : null;
            }

            this._mask = groundMask.value;
        }

        /// <summary>The ground height the pin rides on.</summary>
        public float Reference => this._reference;

        /// <summary>The rig's size relative to its authored size.</summary>
        public float Scale { get; set; } = 1f;

        /// <summary>The first standable surface below <paramref name="from"/> (or just above it).</summary>
        public bool TrySurfaceHeight(Vector2 from, out float surfaceY, out Vector2 normal)
        {
            surfaceY = 0f;
            normal = Vector2.up;
            Vector2 origin = from + (Vector2.up * (SurfaceProbeUp * this.Scale));
            RaycastHit2D[] hits = Cast(origin, (SurfaceProbeUp + SurfaceProbeDown) * this.Scale, this._mask);
            for (int i = 0; i < hits.Length; i++)
            {
                RaycastHit2D hit = hits[i];
                Collider2D surface = hit.collider;
                if (!surface || surface.isTrigger || surface.transform.IsChildOf(this._root)) continue;
                if ((hit.point.y > from.y + (SurfaceBackfaceDepth * this.Scale)) || (hit.normal.y <= 0f)) continue;
                if (!this.CanBearSoles(surface)) continue;

                surfaceY = hit.point.y;
                normal = hit.normal;
                return true;
            }
            return false;
        }

        /// <summary>The highest standable surface within <paramref name="up"/> above and <paramref name="down"/>
        /// below <paramref name="from"/>, never above the hip.</summary>
        public bool TryReachSurface(Vector2 from, float hipY, float up, float down, out float surfaceY)
        {
            surfaceY = 0f;
            float highest = float.MinValue;
            RaycastHit2D[] hits = Cast(from + (Vector2.up * up), up + down, this._mask);
            for (int i = 0; i < hits.Length; i++)
            {
                RaycastHit2D hit = hits[i];
                Collider2D surface = hit.collider;
                if (!surface || surface.isTrigger || surface.transform.IsChildOf(this._root) || (hit.distance <= 0f)) continue;
                if (!this.CanBearSoles(surface) || (hit.normal.y <= 0f)) continue;
                if ((hit.point.y > hipY) || (hit.point.y <= highest)) continue;
                highest = hit.point.y;
            }

            if (highest <= float.MinValue) return false;
            surfaceY = highest;
            return true;
        }

        /// <summary>
        /// Moves the reference height toward the ground under <paramref name="from"/>. Frozen while getting up, so
        /// the get-up clip's height track is measured from a ground that does not shift under the rising body.
        /// False when there is no ground, or the ground fell away by more than a walkable step.
        /// </summary>
        public bool UpdateReference(float dt, Vector2 from, bool isFrozen, out float groundY)
        {
            groundY = this._reference;
            if (isFrozen && this._isKnown) return true;

            if (!this.TrySurfaceHeight(from, out float surfaceY, out _)
                || (this._isKnown && (this._reference - surfaceY > MaxStepDown * this.Scale)))
            {
                this._isKnown = false;
                return false;
            }

            if (!this._isKnown)
            {
                this._reference = surfaceY;
                this._isKnown = true;
            }
            else
            {
                this._reference = Mathf.MoveTowards(this._reference, surfaceY, GroundFollowRate * this.Scale * dt);
            }

            groundY = this._reference;
            return true;
        }

        /// <summary>Drops the remembered ground, for a body spawned again somewhere else.</summary>
        public void Forget()
        {
            this._isKnown = false;
        }

        /// <summary>
        /// Every hit straight down from <paramref name="origin"/>, nearest first. Luna port: the source's
        /// Raycast(ContactFilter2D, buffer) becomes RaycastAll with a layer mask (allocates one array per call, a few
        /// calls per step per monster), sorted here since the order of RaycastAll is not relied on.
        /// </summary>
        private static RaycastHit2D[] Cast(Vector2 origin, float distance, int mask)
        {
            RaycastHit2D[] hits = Physics2D.RaycastAll(origin, Vector2.down, distance, mask);
            // Insertion sort: a handful of hits.
            for (int i = 1; i < hits.Length; i++)
            {
                RaycastHit2D key = hits[i];
                int j = i - 1;
                while ((j >= 0) && (hits[j].distance > key.distance))
                {
                    hits[j + 1] = hits[j];
                    j--;
                }
                hits[j + 1] = key;
            }
            return hits;
        }

        private bool CanBearSoles(Collider2D surface)
        {
            bool hasEnabledSole = false;
            foreach (Collider2D sole in this._soles)
            {
                if (!sole || !sole.enabled) continue;
                hasEnabledSole = true;
                if (!Physics2D.GetIgnoreLayerCollision(sole.gameObject.layer, surface.gameObject.layer)
                    && !Physics2D.GetIgnoreCollision(sole, surface))
                    return true;
            }
            return !hasEnabledSole;
        }
    }
}
