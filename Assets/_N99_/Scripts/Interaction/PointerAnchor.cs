using Sandbox.Interaction;
using UnityEngine;

namespace _Project.Scripts.Interaction
{
    /// <summary>
    /// The persistent "dynamic joint" body that follows the pointer for the life of the scene.
    /// A kinematic Rigidbody2D with no collider - grabbing an object adds a spring joint whose
    /// connectedBody is this anchor (see DragController); releasing destroys only that joint,
    /// and this body keeps tracking the pointer on its own.
    ///
    /// MovePosition, not transform.position: this project runs with autoSyncTransforms off, so a
    /// transform write would not reach the solver until the next sync, and even then it would
    /// teleport rather than move - the joint would see a stale-then-jumped anchor with zero
    /// implied velocity instead of a smoothly moving one, and a released grab would lose its drag
    /// momentum.
    /// </summary>
    [RequireComponent(typeof(Rigidbody2D))]
    public class PointerAnchor : MonoBehaviour
    {
        [Tooltip("Camera used to turn pointer position into world space. Defaults to Camera.main.")]
        [SerializeField] private Camera inputCamera;

        [Tooltip("The gesture source this anchor follows. Must be the same PointerGestureInput DragController grabs from.")]
        [SerializeField] private PointerGestureInput gesture;
        [SerializeField] private float smoothDragAmount = 15f;

        private Rigidbody2D _body;
        private Vector2 _target;
        private bool _initialized;

        /// <summary>Resolved lazily so it is also valid outside Play Mode, where Awake never runs -
        /// the same gap TileGrid/TileBreakEffects already guard against, and this component's Body
        /// is read by editor tooling before Play Mode starts.</summary>
        public Rigidbody2D Body
        {
            get
            {
                this.EnsureInitialized();
                return this._body;
            }
        }

        private Camera ActiveCamera
        {
            get
            {
                if (!this.inputCamera) this.inputCamera = Camera.main;
                return this.inputCamera;
            }
        }

        private void Awake() => this.EnsureInitialized();

        private void EnsureInitialized()
        {
            if (this._initialized) return;
            this._initialized = true;

            this._body = this.GetComponent<Rigidbody2D>();
            this._body.bodyType = RigidbodyType2D.Kinematic;
            this._target = this._body.position;
        }

        private void FixedUpdate()
        {
            this.EnsureInitialized();

            Camera cam = this.ActiveCamera;
            if (this.gesture && this.gesture.HasActivePointer && cam)
                this._target = Sandbox.Interaction.CameraMath.ScreenToWorld(cam, this.gesture.PointerPosition);

            Vector2 smoothedMovePosition = Vector2.Lerp(this._body.position, this._target, Time.deltaTime * smoothDragAmount);
            this._body.MovePosition(smoothedMovePosition);
        }

        /// <summary>Moves the anchor to a world position immediately - the seam edit-mode tooling
        /// drives directly, since FixedUpdate never fires outside Play Mode.</summary>
        public void MoveTo(Vector2 world)
        {
            this.EnsureInitialized();
            this._target = world;
            this._body.MovePosition(world);
        }
    }
}
