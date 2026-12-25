using System.Collections.Generic;
using UnityEngine;

namespace _Project.Scripts.Interaction
{
    /// <summary>
    /// Marks a UI panel that covers one side of the screen and hides the world behind it, so
    /// <see cref="CameraPanController"/> can open its pan bounds by exactly that much. Without it the
    /// clamp holds the map's edge against the screen's edge, and the band of map lying under the panel
    /// is one no amount of dragging can ever bring into sight.
    ///
    /// The band is measured on the live RectTransform every time it is asked for, in screen pixels, and
    /// it is measured from the SCREEN's edge rather than from the panel's own near edge. Both follow from
    /// what the panel does: it slides open and shut, the canvas rescales with the screen, the camera's
    /// zoom changes what a pixel is worth in world units, and <see cref="Game.Client.Core.SafeArea"/>
    /// shifts the panel clear of a display cutout while <see cref="Game.Client.Core.SafeAreaEdgeFill"/>
    /// paints over the strip it left behind. The covered band therefore runs from the screen edge to the
    /// panel's far side, and its width is a constant of nothing. A panel slid fully off-screen measures
    /// zero and stops opening the bounds on its own.
    ///
    /// Put it on a pane that both spans the screen's full height AND blocks the pointer across its whole
    /// rect - its own Graphic, raycast target, whatever its alpha. Those two together are what makes the
    /// world behind it unreachable, which is the only thing the pan bounds need to compensate for. A pane
    /// that merely holds a few floating buttons does not qualify, however tall its rect is: the gaps
    /// between the buttons show the world and take a tap, so the camera would be paying for width the
    /// player can already use. The palette's ButtonColumn is exactly that case - 176px wide, no Graphic of
    /// its own, and its lower fifth empty.
    ///
    /// Not on a panel's root either: a root RectTransform is a layout anchor and need not contain what it
    /// lays out - the palette's root measures 891px while its panes reach 1167px, and it does not move at
    /// all when the panel slides shut. Several panes on one edge each carry their own; the widest wins,
    /// since panels on the same edge overlap rather than stack. Never put it on a full-screen container,
    /// which would report the whole viewport as covered.
    /// </summary>
    [DisallowMultipleComponent]
    [RequireComponent(typeof(RectTransform))]
    public sealed class CameraViewObstruction : MonoBehaviour
    {
        /// <summary>The side of the screen a panel covers. The band runs from that side to the panel's far edge.</summary>
        public enum ScreenEdge
        {
            Left,
            Right,
        }

        [Tooltip("Which screen edge this panel covers. The covered band runs from that edge to the panel's far side.")]
        [SerializeField] private ScreenEdge edge = ScreenEdge.Left;

        private static readonly List<CameraViewObstruction> s_active = new List<CameraViewObstruction>();
        private static readonly Vector3[] s_corners = new Vector3[4];

        private RectTransform _rect;
        private Canvas _canvas;

        /// <summary>Pixels of the screen's left edge covered right now; 0 with nothing covering it.</summary>
        public static float LeftPixels => WidestBand(ScreenEdge.Left);

        /// <summary>Pixels of the screen's right edge covered right now; 0 with nothing covering it.</summary>
        public static float RightPixels => WidestBand(ScreenEdge.Right);

        /// <summary>Drops stale entries when domain reload is disabled in Enter Play Mode options.</summary>
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => s_active.Clear();

        /// <summary>The widest band on one edge, since two panels stacked there overlap rather than add up.</summary>
        private static float WidestBand(ScreenEdge wanted)
        {
            float widest = 0f;
            for (int i = s_active.Count - 1; i >= 0; i--)
            {
                CameraViewObstruction obstruction = s_active[i];
                if (!obstruction)
                {
                    s_active.RemoveAt(i);
                    continue;
                }

                if (obstruction.edge != wanted) continue;

                widest = Mathf.Max(widest, obstruction.MeasureBand());
            }

            return widest;
        }

        private void Awake() => this._rect = (RectTransform)this.transform;

        private void OnEnable() => s_active.Add(this);

        private void OnDisable() => s_active.Remove(this);

        /// <summary>
        /// How much of this edge the panel covers, in screen pixels. Returns 0 while there is no canvas to
        /// measure against, which reads as "nothing covered" and leaves the pan bounds as authored.
        /// </summary>
        private float MeasureBand()
        {
            if (!this._rect) this._rect = (RectTransform)this.transform;
            if (!this._canvas) this._canvas = this.GetComponentInParent<Canvas>();
            if (!this._canvas) return 0f;

            // A Screen Space - Camera canvas projects through its own camera; an Overlay canvas is already
            // in screen pixels and WorldToScreenPoint wants a null camera for it.
            Canvas root = this._canvas.rootCanvas;
            Camera uiCamera = root.renderMode == RenderMode.ScreenSpaceOverlay ? null : root.worldCamera;

            this._rect.GetWorldCorners(s_corners);
            float xMin = float.MaxValue;
            float xMax = float.MinValue;
            for (int i = 0; i < 4; i++)
            {
                float x = RectTransformUtility.WorldToScreenPoint(uiCamera, s_corners[i]).x;
                if (x < xMin) xMin = x;
                if (x > xMax) xMax = x;
            }

            float band = this.edge == ScreenEdge.Left ? xMax : Screen.width - xMin;
            return Mathf.Clamp(band, 0f, Screen.width);
        }
    }
}
