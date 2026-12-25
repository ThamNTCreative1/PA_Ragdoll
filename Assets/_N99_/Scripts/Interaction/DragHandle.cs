using UnityEngine;

namespace Sandbox.Interaction
{
    /// <summary>
    /// The reference build's grab mechanism (99Night-Unity, DragHandle), ported over as-is.
    ///
    /// Not a spring. The reference build creates an invisible PROXY body, welds it to the grabbed
    /// part with an angle-locked HingeJoint2D (useLimits with limits {0, 0} — meaning no relative
    /// rotation is allowed, i.e. a weld at that exact point), then once per FRAME, after the physics
    /// steps of that frame (LateUpdate), MOVES the proxy to the pointer position it committed on the
    /// previous frame and gives it the velocity that would carry it across that gap in 1/50 s
    /// (<see cref="ProxyVelocityPerSecond"/>). The reference itself writes the proxy's Transform
    /// position directly; here that becomes <c>Rigidbody2D.MovePosition</c> instead of a raw
    /// <c>.position</c> write — <c>.position</c> teleports the body outside the solver's own position
    /// integration for that step, which is invisible with only the weld joint to react to it, but
    /// once the dragged body is also held by another rigid joint (e.g. a rope's DistanceJoint2D) and
    /// blocked by collision, the illegal instantaneous overlap forces the solver to distribute
    /// correction across the whole joint chain instead of stopping cleanly at the block — the rope
    /// visibly stretches or compresses. MovePosition schedules the same move to be resolved during
    /// the next simulation step through the solver's normal integration, which removes that
    /// discontinuity while keeping the identical per-frame velocity/position contract described
    /// below. The solver still has to resolve the weld, so the part gets dragged along with real
    /// momentum instead of being teleported — and because the angle is locked, the grabbed part also
    /// keeps its heading instead of spinning freely around the anchor point the way TargetJoint2D
    /// would.
    ///
    /// Per frame, not per physics step, and this matters: when a frame carries two physics steps
    /// (the game running under 60 fps), the proxy keeps its velocity through both, so the part is
    /// pulled evenly; syncing per step instead sees "no new pointer position" on the second step and
    /// stops the proxy dead, which is what made a dragged weapon stutter under 60 fps here. The
    /// pointer position is applied with one frame of latency (sync first, then commit the newest
    /// pointer) exactly like the reference; when the pointer rests and the solver leaves the proxy
    /// where it is, the committed position follows the proxy instead (the reference's
    /// <c>instancePosition = proxy.position</c>), so the pair is not re-pinned every frame.
    ///
    /// Deliberately differs from the reference build in one point: the proxy here has NO collider.
    /// The reference build gives the proxy a collider (to get auto-mass), then pushes it to layer 8
    /// and calls Physics2D.IgnoreLayerCollision(8, i) for all 32 layers. Doing the same here would
    /// disable collisions on layer 8 — and layer 8 in this project is RagdollPart. With no collider
    /// there's no need to touch the layer matrix, and the rest of the physics stays the same: the
    /// proxy's collider in the reference build only serves to generate mass AND rotational inertia,
    /// and both are set directly here instead. The inertia matters as much as the mass: Unity gives a
    /// collider-less body an inertia of 1 kg·u², thousands of times the reference proxy's, and the
    /// angle-locked weld then splits its angular correction by inertia — so the grabbed body was the one
    /// forced to keep the proxy's heading, and a dragged weapon could not swing around the grab point at
    /// all. With the reference's tiny proxy inertia (<see cref="ProxyInertia"/>) it is the proxy that
    /// follows the body's rotation, and the body swings freely from the pointer as it does there.
    /// </summary>
    public sealed class DragHandle
    {
        /// <summary>The reference's DragAndDrop proxy is a 10.17 × 20.35 px box (database.json defaultWidth/Height).</summary>
        private const float ProxyWidthPixels = 10.173495f;
        private const float ProxyHeightPixels = 20.34699f;

        /// <summary>Box2D's inertia for the reference proxy: a solid box of <paramref name="mass"/>, m(w² + h²)/12, on this project's scale.</summary>
        public static float ProxyInertia(float mass)
        {
            float w = ProxyWidthPixels * Sandbox.Ragdoll.ReferenceScale.UnitsPerReferencePixel;
            float h = ProxyHeightPixels * Sandbox.Ragdoll.ReferenceScale.UnitsPerReferencePixel;
            return mass * (w * w + h * h) / 12f;
        }
        /// <summary>The reference's <c>proxy.linearVelocity = delta * 50</c> (SourceUnits.PixelsPerUnit there, but
        /// the number is a rate: the gap is to be closed in 1/50 s). Both projects step physics at 60 Hz, so the
        /// same rate gives the same pull here; see <see cref="SynchronizeAfterPhysics"/> for the slow-frame cap.</summary>
        public const float ProxyVelocityPerSecond = 50f;

        /// <summary>The part currently being grabbed. Can become null if it is destroyed (character deleted, weapon returned to its pool).</summary>
        public Rigidbody2D Target { get; private set; }

        private readonly GameObject _holder;
        private readonly Rigidbody2D _proxy;
        private readonly HingeJoint2D _weld;

        /// <summary>The pointer position the proxy is currently held at (the reference's instancePosition).</summary>
        private Vector2 _committed;

        /// <summary>The newest pointer position, applied on the next <see cref="SynchronizeAfterPhysics"/> (the reference's pendingInstancePosition).</summary>
        private Vector2 _pending;
        private bool _hasPending;

        /// <summary>True when the previous sync had to override the proxy's position — used so that
        /// on the first sync where the pointer stays still, the velocity is also cleared, instead of
        /// letting the proxy keep drifting on the momentum of the previous write.</summary>
        private bool _overrode;

        private bool _disposed;

        /// <summary>False once the target is destroyed or deactivated (erased, returned to its pool) — an
        /// inactive target is not null, and welding on would yank it the moment the pool reuses it.</summary>
        private static readonly System.Collections.Generic.List<DragHandle> Handles = new System.Collections.Generic.List<DragHandle>();
        public static System.Collections.Generic.IReadOnlyList<DragHandle> Live => Handles;
        public HingeJoint2D Weld => this._weld;
        public Vector2 GrabPointLocal => this._weld.connectedAnchor;
        public Vector2 PointerPosition => this._pending;
        public bool Alive => !this._disposed && this.Target && this.Target.gameObject.activeInHierarchy && this._proxy;

        /// <summary>The proxy's current world position — only for diagnostics/measuring lag against the pointer.</summary>
        public Vector2 ProxyPosition => this._proxy ? this._proxy.position : Vector2.zero;

        public DragHandle(Rigidbody2D target, Vector2 world, float proxyMass, Transform parent)
        {
            this.Target = target;
            this._committed = world;
            this._pending = world;

            this._holder = new GameObject("DragProxy");
            this._holder.transform.SetParent(parent, false);
            this._holder.transform.position = world;

            this._proxy = this._holder.AddComponent<Rigidbody2D>();
            this._proxy.useAutoMass = false;
            this._proxy.mass = Mathf.Max(0.0001f, proxyMass);
            this._proxy.inertia = ProxyInertia(this._proxy.mass);
            this._proxy.gravityScale = 0f;          // The proxy follows the pointer, not gravity.
            this._proxy.linearDamping = 0f;
            this._proxy.angularDamping = 0.01f;     // Value taken from the DragAndDrop type in the reference build.
            this._proxy.collisionDetectionMode = CollisionDetectionMode2D.Discrete;

            this._weld = this._holder.AddComponent<HingeJoint2D>();
            this._weld.autoConfigureConnectedAnchor = false;
            this._weld.connectedBody = target;
            this._weld.anchor = this._proxy.centerOfMass;
            this._weld.connectedAnchor = target.transform.InverseTransformPoint(Sandbox.Ragdoll.LunaPhysicsCompat.WorldCenterOfMass(this._proxy));
            Handles.Add(this);
            this._weld.useLimits = true;
            this._weld.limits = new JointAngleLimits2D { min = 0f, max = 0f };
        }

        /// <summary>Records the newest pointer position. Doesn't touch physics — that's left to <see cref="SynchronizeAfterPhysics"/>.</summary>
        public void Move(Vector2 world)
        {
            this._pending = world;
            this._hasPending = true;
        }

        /// <summary>
        /// One frame of the reference's drag, run after that frame's physics steps: put the proxy back on the
        /// pointer position committed last frame (with the velocity the move implies), then commit the newest
        /// pointer position for the next frame. <paramref name="frameSeconds"/> is how long the frame took:
        /// at the reference's 60 fps the velocity is the reference's <c>delta × 50</c>; on a slower frame the
        /// rate is capped at 1/frameSeconds, because a gap-closing rate above the frame rate overshoots the
        /// pointer on the frame's extra physics steps and the proxy oscillates instead of following.
        /// </summary>
        public void SynchronizeAfterPhysics(float frameSeconds)
        {
            this.SynchronizePhysicsBody(frameSeconds);
            this.CommitPointerPosition();
        }

        /// <summary>Editor tests step the drag by hand, one call per physics step; same work as <see cref="SynchronizeAfterPhysics"/>.</summary>
        public void Follow(float dt) => this.SynchronizeAfterPhysics(dt);

        private void SynchronizePhysicsBody(float frameSeconds)
        {
            if (!this.Alive) return;

            Vector2 delta = this._committed - this._proxy.position;
            if (delta.sqrMagnitude > MoveThresholdSqr)
            {
                float rate = frameSeconds > 0f ? Mathf.Min(ProxyVelocityPerSecond, 1f / frameSeconds) : ProxyVelocityPerSecond;
                this._proxy.linearVelocity = delta * rate;
                this._proxy.MovePosition(this._committed);
                this._overrode = true;
            }
            else if (this._overrode)
            {
                this._proxy.linearVelocity = Vector2.zero;
                this._proxy.MovePosition(this._committed);
                this._overrode = false;
            }
            else
            {
                this._committed = this._proxy.position;
            }
        }

        private void CommitPointerPosition()
        {
            if (!this._hasPending) return;
            this._committed = this._pending;
            this._hasPending = false;
        }

        /// <summary>Minimum move threshold (squared) before the pointer counts as having moved. The
        /// reference build uses .001 source pixels; converted to this project's units that's .001 / 100.</summary>
        private const float MoveThreshold = 0.001f / 100f;
        private const float MoveThresholdSqr = MoveThreshold * MoveThreshold;

        public void Dispose()
        {
            if (this._disposed) return;
            Handles.Remove(this);
            this._disposed = true;
            this.Target = null;
            if (!this._holder) return;
            if (Application.isPlaying) Object.Destroy(this._holder);
            else Object.DestroyImmediate(this._holder);
        }
    }
}
