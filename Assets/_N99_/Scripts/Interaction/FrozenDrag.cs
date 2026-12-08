using UnityEngine;

namespace Sandbox.Interaction
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// One pointer's drag at game speed x0, where physics does not step and <see cref="DragHandle"/>'s weld cannot
    /// act. The whole object follows the pointer as one rigid piece, keeping its pose and velocities, and physics
    /// carries on from the new place when time runs again.
    ///
    /// Nothing resolves collisions here, so tiles (and only tiles, GD 2026-11-02) stop the object: each move first
    /// sweeps the bounding box of every collider ahead of it. X and Y are swept separately, which lets the object
    /// slide along a surface instead of sticking to it. It trails a blocked pointer and catches up when the pointer
    /// comes back, because every move aims at the pointer rather than adding its last step.
    ///
    /// The sweep is an overlap query plus box arithmetic, not a shape cast: BoxCast and Rigidbody2D.Cast reported
    /// no hit on a tile's BoxCollider2D approached from any distance (measured 2026-11-02, Unity 6000.0.83f1), only
    /// on one the body already touched. Tile colliders are axis-aligned boxes, so their bounds are exact; a rotated
    /// limb's bounds are not, so it stops slightly early.
    ///
    /// Each body gets both its Rigidbody2D position and its Transform written: at x0 no physics step would ever copy
    /// the first to the second, so the object would not move on screen. Hinges do not re-base when written in this
    /// order (measured 2026-11-02: jointAngle unchanged, and the ragdoll stands up normally after), unlike a Transform
    /// written on its own.
    /// </summary>
    public sealed class FrozenDrag
    {
        private const string TileLayerName = "Tile";
        private const int MaxTilesPerSweep = 64;
        private const int AxisX = 0;
        private const int AxisY = 1;

        // How far short of a tile a move stops.
        private const float StopGap = 0.01f;

        // Physics rests a body about 0.002 inside the tile under it, and a tile row is several colliders side by side.
        // Ignoring this much overlap across the move is what lets a foot slide over the seam between two of them.
        private const float RestingOverlap = 0.02f;

        private static readonly Collider2D[] TileBuffer = new Collider2D[MaxTilesPerSweep];

        private readonly Rigidbody2D _target;
        private readonly Rigidbody2D[] _bodies;
        private readonly Collider2D[] _colliders;
        private readonly Vector2 _targetFromPointer;
        private readonly int _tileMask;

        public FrozenDrag(Rigidbody2D target, Vector2 pointerWorld)
        {
            this._target = target;
            Transform root = FindObjectRoot(target);
            this._bodies = root.GetComponentsInChildren<Rigidbody2D>();
            this._colliders = root.GetComponentsInChildren<Collider2D>();
            this._targetFromPointer = target.position - pointerWorld;

            this._tileMask = LayerMask.GetMask(TileLayerName);
        }

        /// <summary>False once the object is destroyed or back in its pool (erased mid-drag).</summary>
        public bool Alive => this._target && this._target.gameObject.activeInHierarchy;

        public void MoveTo(Vector2 pointerWorld)
        {
            Vector2 wanted = (pointerWorld + this._targetFromPointer) - this._target.position;
            this.MoveAlong(AxisX, wanted.x);
            this.MoveAlong(AxisY, wanted.y);
        }

        /// <summary>The transform whose hierarchy is one draggable object: the whole character for a body part, and
        /// otherwise the topmost of a chain of nested bodies (a breakable prop and its pieces).</summary>
        private static Transform FindObjectRoot(Rigidbody2D target)
        {
            Ragdoll ragdoll = target.GetComponentInParent<Ragdoll>();
            if (ragdoll)
            {
                return ragdoll.transform;
            }

            Transform root = target.transform;
            while (root.parent && root.parent.GetComponent<Rigidbody2D>())
            {
                root = root.parent;
            }

            return root;
        }

        private static bool BlocksOnTiles(Collider2D collider)
        {
            if (!collider || !collider.enabled || !collider.gameObject.activeInHierarchy || collider.isTrigger)
            {
                return false;
            }

            Rigidbody2D body = collider.attachedRigidbody;
            return body && body.simulated && (body.bodyType == RigidbodyType2D.Dynamic);
        }

        private void MoveAlong(int axis, float signedDistance)
        {
            if (Mathf.Approximately(signedDistance, 0f))
            {
                return;
            }

            float sign = Mathf.Sign(signedDistance);
            float free = Mathf.Abs(signedDistance);
            foreach (Collider2D collider in this._colliders)
            {
                if (BlocksOnTiles(collider))
                {
                    free = this.FreeDistance(collider.bounds, axis, sign, free);
                }
            }

            if (free <= 0f)
            {
                return;
            }

            Vector2 offset = Vector2.zero;
            offset[axis] = sign * free;
            this.Translate(offset);
        }

        /// <summary>
        /// How far <paramref name="box"/> can travel along an axis before a tile stops it, at most
        /// <paramref name="distance"/>. O(tiles in the swept area), run only on a frame the pointer moved the object.
        /// </summary>
        /// <remarks>
        /// The swept area is narrowed across the move, or a foot resting on the floor would also catch the next floor
        /// collider's side when dragged along it. A tile further behind the leading edge than a resting body sinks is
        /// one the box is already inside; it is ignored so a buried object can still be pulled out.
        /// </remarks>
        private float FreeDistance(Bounds box, int axis, float sign, float distance)
        {
            int crossAxis = (axis == AxisX) ? AxisY : AxisX;
            float leadingEdge = (sign > 0f) ? box.max[axis] : box.min[axis];

            Vector2 center = default;
            center[axis] = leadingEdge + (sign * distance * 0.5f);
            center[crossAxis] = box.center[crossAxis];

            Vector2 size = default;
            size[axis] = distance;
            size[crossAxis] = Mathf.Max(RestingOverlap, box.size[crossAxis] - (2f * RestingOverlap));

            float free = distance;
            Collider2D[] hits = Physics2D.OverlapBoxAll(center, size, 0f, this._tileMask);
            int count = Mathf.Min(hits.Length, TileBuffer.Length);
            for (int h = 0; h < count; h++) TileBuffer[h] = hits[h];
            for (int i = 0; i < count; i++)
            {
                Bounds tile = TileBuffer[i].bounds;
                float nearEdge = (sign > 0f) ? tile.min[axis] : tile.max[axis];
                float gap = sign * (nearEdge - leadingEdge);
                if (gap >= -RestingOverlap)
                {
                    free = Mathf.Min(free, Mathf.Max(0f, gap - StopGap));
                }
            }

            return free;
        }

        private void Translate(Vector2 offset)
        {
            foreach (Rigidbody2D body in this._bodies)
            {
                // An unbroken prop's pieces are unsimulated: their Transforms ride on the prop's, and their
                // Rigidbody2D positions have gone stale since it last moved, so writing those back would tear them off.
                if (!body || !body.simulated)
                {
                    continue;
                }

                Vector2 position = body.position + offset;
                body.position = position;

                Transform bodyTransform = body.transform;
                bodyTransform.position = new Vector3(position.x, position.y, bodyTransform.position.z);
                body.WakeUp();
            }
        }
    }
}
