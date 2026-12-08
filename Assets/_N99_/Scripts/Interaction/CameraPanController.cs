using Sandbox.Interaction;
using UnityEngine;

namespace _Project.Scripts.Interaction
{
    /// <summary>
    /// Pans the camera when a drag starts on empty space (nothing under the pointer per
    /// BodyPicker.Pick). Always eases toward the pan target, which is clamped into
    /// panMin/panMax: a drag past the edge parks the target on the bound and the camera glides
    /// into it rather than jumping there. panMin/panMax bound
    /// the camera's VISIBLE VIEW, not just its centre - see GetEffectiveBounds - so zooming out
    /// pulls the centre back in rather than letting the enlarged viewport show past the edge.
    ///
    /// What it moves and what it reads are deliberately two different transforms. It writes
    /// panTransform - the scene's CinemachineCamera - and never the rendering Camera, because
    /// CinemachineBrain owns that one and CameraShaker's impulse is added there on top of this
    /// pan. Two writers on the rendering Camera's transform would mean the shake is overwritten
    /// every frame. It still *reads* the rendering Camera for orthographicSize and
    /// ScreenToWorldPoint: the Brain copies the lens down from the virtual camera, so the size is
    /// the same, and picking against the shaken camera is what makes what you see what you hit.
    /// </summary>
    [RequireComponent(typeof(PointerGestureInput))]
    public class CameraPanController : MonoBehaviour
    {
        [Tooltip("Camera read for orthographic size and screen-to-world picking. Defaults to Camera.main. This is not what gets moved - see panTransform.")]
        [SerializeField] private Camera cam;

        [Tooltip("Transform actually moved by panning - the scene's CinemachineCamera. Unassigned falls back to moving the camera transform directly, which is the pre-Cinemachine behaviour.")]
        [SerializeField] private Transform panTransform;

        // Widened from (-6,-3)/(6,3) for the tile-building world: at that range the camera-centre
        // reachable area was ~1,175 cells, physically unreachable for a wide hand-built map.
        // ±100/±60 is a stopgap constant, not the real fix — deriving it from TileGrid's built
        // extent plus one screen of margin is flagged as a follow-up (see the tile-building plan).
        // The allowed range for the camera's VISIBLE EDGE, not just its centre — the effective
        // centre range shrinks by the camera's current half-extent (see GetEffectiveBounds), so
        // the viewport itself never shows past this box even at max zoom.
        [Tooltip("Allowed range for the camera's visible view — tune to the actual play area.")]
        [SerializeField] private Vector2 panMin = new Vector2(-100f, -60f);
        [SerializeField] private Vector2 panMax = new Vector2(100f, 60f);

        [Tooltip("Seconds for the camera to catch up to the pan target while inside the bounds.")]
        [SerializeField] private float smoothTime = 0.15f;

        private PointerGestureInput _gesture;
        private Vector2 _panTarget;
        private Vector2 _velocity;
        private bool _isPanning;
        private float _lastOrthographicSize;
        private int _pinchSession;
        private Vector2 _pinchAnchor;

        private Camera ActiveCamera
        {
            get
            {
                if (!this.cam) this.cam = Camera.main;
                return this.cam;
            }
        }

        /// <summary>The transform panning actually moves. Falls back to the camera's own transform
        /// when no CinemachineCamera is wired, so a scene without the Cinemachine rig still
        /// pans.</summary>
        private Transform PanTransform
        {
            get
            {
                if (this.panTransform) return this.panTransform;

                Camera activeCam = this.ActiveCamera;
                return activeCam ? activeCam.transform : null;
            }
        }

        private void Awake()
        {
            this._gesture = this.GetComponent<PointerGestureInput>();
            Camera activeCam = this.ActiveCamera;
            if (!activeCam)
                return;

            Transform panned = this.PanTransform;
            if (!panned)
                return;

            this._panTarget = panned.position;
            this._lastOrthographicSize = activeCam.orthographicSize;
        }

        private void OnEnable()
        {
            this._gesture.Pressed += this.OnPressed;
            this._gesture.DragMoved += this.OnDragMoved;
            this._gesture.Ended += this.OnGestureEnded;
        }

        private void OnDisable()
        {
            this._gesture.Pressed -= this.OnPressed;
            this._gesture.DragMoved -= this.OnDragMoved;
            this._gesture.Ended -= this.OnGestureEnded;
            this._isPanning = false;
        }

        private void Update()
        {
            Camera activeCam = this.ActiveCamera;
            if (!activeCam) return;

            Transform panned = this.PanTransform;
            if (!panned) return;

            (Vector2 min, Vector2 max) = this.GetEffectiveBounds(activeCam);

            if (!Mathf.Approximately(activeCam.orthographicSize, this._lastOrthographicSize))
            {
                this._lastOrthographicSize = activeCam.orthographicSize;
                this.ReclampImmediate(panned, min, max);
            }

            if (this.FollowPinch(activeCam, panned, min, max)) return;

            // Re-clamp the target every frame, not only on a detected size change - the effective
            // bounds shrink continuously as the camera zooms, so a target that was valid a moment
            // ago can fall outside them well before any single "size changed" frame is observed.
            this._panTarget.x = Mathf.Clamp(this._panTarget.x, min.x, max.x);
            this._panTarget.y = Mathf.Clamp(this._panTarget.y, min.y, max.y);

            Vector3 pos = panned.position;
            pos.x = this.SmoothAxis(pos.x, this._panTarget.x, min.x, max.x, ref this._velocity.x);
            pos.y = this.SmoothAxis(pos.y, this._panTarget.y, min.y, max.y, ref this._velocity.y);
            panned.position = pos;
        }

        // Shrinks panMin/panMax by the camera's current half-extent so the CENTRE range enforced
        // below keeps the VISIBLE VIEW inside panMin/panMax, instead of only the centre point.
        // Falls back to pinning both bounds to the box's midpoint when the box is narrower than
        // the current viewport (zoomed out past what the play area can fill).
        //
        // Horizontally, "visible view" means the part of the viewport that actually SHOWS the map.
        // A side panel - the palette - covers a band of the screen along its edge, and bounding the
        // whole viewport parks the map's edge under that band: the map is on screen but behind the
        // UI, and dragging cannot pull it out because the clamp is already at its limit. Opening the
        // bounds by the covered band (CameraViewObstruction, measured live, so a sliding panel, a
        // zoom, a rotation and a display cutout all carry through) lets the drag continue exactly far
        // enough to bring the map's edge out to the panel's far side, and no further. What shows in
        // the band past the map's edge is nothing, and the panel is drawn over it.
        private (Vector2 min, Vector2 max) GetEffectiveBounds(Camera activeCam)
        {
            float halfHeight = activeCam.orthographicSize;
            float halfWidth = halfHeight * activeCam.aspect;

            float worldPerPixel = Sandbox.Interaction.CameraMath.PixelRect(activeCam).height > 0 ? (2f * halfHeight) / Sandbox.Interaction.CameraMath.PixelRect(activeCam).height : 0f; // playable: camera may render into a sub-rect (portrait)
            float leftCover = CameraViewObstruction.LeftPixels * worldPerPixel;
            float rightCover = CameraViewObstruction.RightPixels * worldPerPixel;

            float minX = this.panMin.x + halfWidth - leftCover;
            float maxX = this.panMax.x - halfWidth + rightCover;
            float minY = this.panMin.y + halfHeight;
            float maxY = this.panMax.y - halfHeight;

            if (minX > maxX)
            {
                // The crossed-over bounds' own midpoint, not the box's: it centres the map in what the
                // panels leave showing, which is the box's midpoint again once nothing is covered.
                minX = maxX = (minX + maxX) * 0.5f;
            }

            if (minY > maxY)
            {
                minY = maxY = (this.panMin.y + this.panMax.y) * 0.5f;
            }

            return (new Vector2(minX, minY), new Vector2(maxX, maxY));
        }

        /// <summary>
        /// Sends the camera back to <paramref name="worldTarget"/> as a glide rather than a cut.
        ///
        /// It writes nothing but _panTarget — the same field a drag writes — so Update's existing
        /// SmoothDamp does the easing, and the bounds clamp keeps applying the whole way. There is
        /// deliberately no teleport and no second tween. _velocity is left alone too, so a reset
        /// pressed mid-pan carries its momentum into the glide instead of snapping dead.
        ///
        /// Note the glide only survives because ReclampImmediate no longer overwrites _panTarget.
        /// </summary>
        public void ResetTo(Vector2 worldTarget)
        {
            // A finger still down would otherwise keep adding to _panTarget through OnDragMoved.
            this._isPanning = false;
            this._panTarget = worldTarget;
        }

        /// <summary>Replaces the box the camera's visible view is kept inside — a map change, since the
        /// old box belongs to a map that no longer exists. Update re-clamps the target against it from the
        /// next frame on.</summary>
        public void SetBounds(Vector2 min, Vector2 max)
        {
            this.panMin = min;
            this.panMax = max;
        }

        /// <summary>
        /// Puts the camera on <paramref name="worldTarget"/> at once, clamped into the current bounds — the
        /// cut counterpart of <see cref="ResetTo"/>, for a map change: gliding would show the new map
        /// sliding in from wherever the camera stood on the old one. Kills any momentum for the same reason.
        /// </summary>
        public void JumpTo(Vector2 worldTarget)
        {
            this._isPanning = false;
            this._velocity = Vector2.zero;

            Camera activeCam = this.ActiveCamera;
            Transform panned = this.PanTransform;
            if (!activeCam || !panned)
            {
                this._panTarget = worldTarget;
                return;
            }

            (Vector2 min, Vector2 max) = this.GetEffectiveBounds(activeCam);
            this._panTarget = new Vector2(Mathf.Clamp(worldTarget.x, min.x, max.x), Mathf.Clamp(worldTarget.y, min.y, max.y));

            Vector3 position = panned.position;
            position.x = this._panTarget.x;
            position.y = this._panTarget.y;
            panned.position = position;
        }

        private void OnPressed(PointerGestureInfo info)
        {
            Camera activeCam = this.ActiveCamera;
            if (!activeCam)
            {
                this._isPanning = false;
                return;
            }

            Vector2 world = Sandbox.Interaction.CameraMath.ScreenToWorld(activeCam, info.Position);
            this._isPanning = BodyPicker.Pick(world) == null;
        }

        private void OnDragMoved(PointerGestureInfo info)
        {
            if (!this._isPanning) return;

            Camera activeCam = this.ActiveCamera;
            if (!activeCam) return;

            float worldPerPixel = (2f * activeCam.orthographicSize) / Mathf.Max(1, Sandbox.Interaction.CameraMath.PixelRect(activeCam).height); // playable: sub-rect camera
            this._panTarget -= info.Delta * worldPerPixel;

            (Vector2 min, Vector2 max) = this.GetEffectiveBounds(activeCam);
            this._panTarget.x = Mathf.Clamp(this._panTarget.x, min.x, max.x);
            this._panTarget.y = Mathf.Clamp(this._panTarget.y, min.y, max.y);
        }

        private void OnGestureEnded(PointerGestureInfo info)
        {
            this._isPanning = false;
        }

        /// <summary>
        /// While a pinch zooms, keeps the world point that sat under the fingers' midpoint when it began
        /// under the midpoint now: the midpoint is the zoom's centre, and moving both fingers together
        /// pans. Written straight to the camera, not eased - an eased camera trails the fingers and the
        /// map slides out from under them. The anchor is measured from panTransform, the position this
        /// class writes, not from the rendering Camera, which carries the shake and trails the
        /// CinemachineBrain by a frame. At a bound the clamp wins and the anchor slips, as a drag does.
        /// </summary>
        private bool FollowPinch(Camera activeCam, Transform panned, Vector2 min, Vector2 max)
        {
            if (!TwoFingerPinch.IsActive) return false;

            Rect viewport = Sandbox.Interaction.CameraMath.PixelRect(activeCam);
            float worldPerPixel = (2f * activeCam.orthographicSize) / viewport.height;
            Vector2 fromCentre = (TwoFingerPinch.Midpoint - viewport.center) * worldPerPixel;
            Vector3 position = panned.position;

            if (TwoFingerPinch.SessionId != this._pinchSession)
            {
                this._pinchSession = TwoFingerPinch.SessionId;
                this._pinchAnchor = (Vector2)position + fromCentre;
            }

            Vector2 centre = this._pinchAnchor - fromCentre;
            centre.x = Mathf.Clamp(centre.x, min.x, max.x);
            centre.y = Mathf.Clamp(centre.y, min.y, max.y);

            this._isPanning = false;
            this._velocity = Vector2.zero;
            this._panTarget = centre;
            panned.position = new Vector3(centre.x, centre.y, position.z);
            return true;
        }

        /// <summary>
        /// Pulls the camera back inside the bounds the moment a zoom change shrinks them. Returns
        /// without touching anything when the camera was already inside, which is the ordinary case.
        ///
        /// It deliberately does NOT write _panTarget. Update re-clamps that into the same bounds
        /// every frame already, and assigning the camera's current position to it silently cancels
        /// any pan still gliding: CinemachineBrain copies the lens down in its own LateUpdate, one
        /// frame behind, and the zoom slider eases its value over many frames — so this used to
        /// fire on every frame of a zoom and overwrite the destination each time, with nothing
        /// logged anywhere. A reset that glides the camera home would never have arrived.
        /// </summary>
        private void ReclampImmediate(Transform panned, Vector2 min, Vector2 max)
        {
            Vector3 pos = panned.position;
            float clampedX = Mathf.Clamp(pos.x, min.x, max.x);
            float clampedY = Mathf.Clamp(pos.y, min.y, max.y);
            if (Mathf.Approximately(clampedX, pos.x) && Mathf.Approximately(clampedY, pos.y)) return;

            panned.position = new Vector3(clampedX, clampedY, pos.z);
            this._velocity = Vector2.zero;
        }

        /// <summary>
        /// Eases one axis toward its target, including a target parked on a bound. The camera
        /// trails a moving target by roughly drag speed x smoothTime, so jumping straight to a
        /// target the moment it reached a bound used to teleport the camera across that whole lag
        /// in one frame. SmoothDamp never overshoots its target and the target is already clamped,
        /// so the glide stays inside. The result clamp only acts when the camera was already outside
        /// (bounds replaced without a JumpTo), keeping the view from showing past the edge there.
        /// </summary>
        private float SmoothAxis(float current, float target, float min, float max, ref float velocity)
        {
            // Unscaled: panning is the player's camera, and the game speed setting must not slow or freeze it.
            float next = Mathf.SmoothDamp(current, target, ref velocity, this.smoothTime, Mathf.Infinity, Time.unscaledDeltaTime);
            return Mathf.Clamp(next, min, max);
        }
    }
}
