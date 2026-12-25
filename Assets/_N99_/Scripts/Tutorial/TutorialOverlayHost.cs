using _Project.Scripts.Tutorial.Config;
using UnityEngine;
using UnityEngine.UI;

namespace _Project.Scripts.Tutorial
{
    /// <summary>
    /// Runtime-only overlay: one root Canvas holding a full-stretch input blocker, a visual dimmer and the
    /// instantiated tutorial panel, at a higher sorting order than the scene's own Canvas.
    /// Implements ITutorialPresenter so TutorialControllerBase depends only on the interface, never
    /// on this concrete type - which is what keeps the base reusable by a future tutorial with a
    /// different panel. Created once per run through TryCreate; Dismiss destroys it.
    /// </summary>
    public sealed class TutorialOverlayHost : MonoBehaviour, ITutorialPresenter
    {
        private Canvas _canvas;
        private Camera _canvasCamera;
        private TutorialInputBlocker _blocker;
        private TutorialDimmer _dimmer;
        private TutorialPanelView _panelView;
        private bool _isDismissed;

        public float PixelsPerReferenceUnit => (this._isDismissed || !this._canvas) ? 1f : this._canvas.scaleFactor;

        /// <summary>Builds the overlay under a new root GameObject named "TutorialOverlay", copying
        /// referenceCanvas's render settings and CanvasScaler so the overlay matches the scene
        /// Canvas at every aspect ratio. Returns false, logs one error and leaves no object behind
        /// when config or referenceCanvas is missing, PanelPrefab is null, or PanelPrefab lacks
        /// TutorialPanelView.</summary>
        public static bool TryCreate(TutorialConfig config, Canvas referenceCanvas, out TutorialOverlayHost host)
        {
            host = null;

            if (!config || !referenceCanvas)
            {
                Debug.LogError("TutorialOverlayHost.TryCreate: config or referenceCanvas is missing.");
                return false;
            }

            if (!config.PanelPrefab)
            {
                Debug.LogError($"TutorialOverlayHost.TryCreate: tutorial '{config.TutorialId}' has no PanelPrefab.");
                return false;
            }

            GameObject root = new GameObject("TutorialOverlay");

            Canvas canvas = root.AddComponent<Canvas>();
            CopyCanvasSettings(referenceCanvas, canvas, config.CanvasSortingOrder);

            CanvasScaler scaler = root.AddComponent<CanvasScaler>();
            CopyScalerSettings(referenceCanvas.GetComponent<CanvasScaler>(), scaler);

            root.AddComponent<GraphicRaycaster>();

            TutorialInputBlocker blocker = CreateBlocker(root.transform, config);
            TutorialDimmer dimmer = TutorialDimmer.Create(root.transform, config.DimColor, canvas.worldCamera, config.HoleCircleSprite);

            GameObject panelInstance = Instantiate(config.PanelPrefab, root.transform, false);
            if (!panelInstance.TryGetComponent(out TutorialPanelView panelView) ||
                !(panelInstance.transform is RectTransform panelRect))
            {
                Debug.LogError($"TutorialOverlayHost.TryCreate: tutorial '{config.TutorialId}'s PanelPrefab " +
                    "has no TutorialPanelView, or its root is not a RectTransform.");
                Destroy(root);
                return false;
            }

            StretchFull(panelRect);

            TutorialOverlayHost createdHost = root.AddComponent<TutorialOverlayHost>();
            createdHost._canvas = canvas;
            createdHost._canvasCamera = canvas.worldCamera;
            createdHost._blocker = blocker;
            createdHost._dimmer = dimmer;
            createdHost._panelView = panelView;

            host = createdHost;
            return true;
        }

        public void OverrideInstruction(TutorialStepConfig step, string text)
        {
            this._panelView.OverrideInstruction(step, text);
        }

        internal void AllowMonsterGrab(System.Func<Vector2, bool> canGrabAt)
        {
            if (this._blocker) this._blocker.CanGrabAt = canGrabAt;
        }

        public void ShowStep(TutorialStepConfig step)
        {
            if (this._isDismissed || !this._panelView || !this._blocker || !this._dimmer)
            {
                return;
            }

            this._blocker.CanGrabAt = null;
            this._blocker.SetCircular(step.isHoleCircular);
            this._dimmer.SetCircular(step.isHoleCircular);
            this._dimmer.SetDimmed(step.shouldDimBackground);
            this._panelView.ShowStep(step);
        }

        public void SetTarget(Vector2 screenPoint, Rect screenHole)
        {
            if (this._isDismissed || !this._panelView || !this._blocker || !this._dimmer)
            {
                return;
            }

            this._blocker.SetHole(screenHole);
            this._dimmer.SetHole(screenHole);
            this._panelView.SetHandScreenPoint(screenPoint, this._canvasCamera);
        }

        public void SetHoleOnly(Rect screenHole)
        {
            if (this._isDismissed || !this._panelView || !this._blocker || !this._dimmer)
            {
                return;
            }

            this._blocker.SetHole(screenHole);
            this._dimmer.SetHole(screenHole);
            this._panelView.HideHand();
        }

        public void ClearTarget()
        {
            if (this._isDismissed || !this._panelView || !this._blocker || !this._dimmer)
            {
                return;
            }

            this._blocker.ClearHole();
            this._dimmer.ClearHole();
            this._panelView.HideHand();
        }

        public void SetHandDragOffset(Vector2 referenceOffset)
        {
            if (this._isDismissed || !this._panelView)
            {
                return;
            }

            this._panelView.SetHandDragOffset(referenceOffset);
        }

        public void Dismiss()
        {
            if (this._isDismissed)
            {
                return;
            }

            this._isDismissed = true;

            // Guard against a destruction order Unity does not guarantee (exiting Play Mode, scene
            // unload): the overlay root may already be gone by the time a caller upstream (e.g.
            // TutorialManager.OnDestroy -> controller.Abort()) reaches Dismiss.
            if (this)
            {
                Destroy(this.gameObject);
            }
        }

        // Blocker, then dimmer, then panel: later siblings draw on top, so the panel (hand + text)
        // renders above the dim and the blocking image (TECHSPEC §4.3 children order).
        private static TutorialInputBlocker CreateBlocker(Transform parent, TutorialConfig config)
        {
            GameObject blockerObject = new GameObject("Blocker", typeof(RectTransform), typeof(Image));
            RectTransform blockerRect = (RectTransform)blockerObject.transform;
            blockerRect.SetParent(parent, false);
            StretchFull(blockerRect);

            Image blockerImage = blockerObject.GetComponent<Image>();
            blockerImage.color = config.BlockerColor;
            blockerImage.raycastTarget = config.ShouldBlockInput;

            return blockerObject.AddComponent<TutorialInputBlocker>();
        }

        private static void CopyCanvasSettings(Canvas source, Canvas target, int sortingOrder)
        {
            target.renderMode = source.renderMode;
            target.worldCamera = source.worldCamera;
            target.planeDistance = source.planeDistance;
            target.sortingLayerID = source.sortingLayerID;
            target.sortingOrder = sortingOrder;
        }

        // matchWidthOrHeight defaults to 0 on a runtime-added scaler while the scene canvas uses 1
        // (TECHSPEC §4.3 line 350) - missing it would make the overlay diverge from the scene canvas
        // at every aspect ratio except 16:9.
        private static void CopyScalerSettings(CanvasScaler source, CanvasScaler target)
        {
            if (!source)
            {
                return;
            }

            target.uiScaleMode = source.uiScaleMode;
            target.referenceResolution = source.referenceResolution;
            target.screenMatchMode = source.screenMatchMode;
            target.matchWidthOrHeight = source.matchWidthOrHeight;
            target.referencePixelsPerUnit = source.referencePixelsPerUnit;
        }

        private static void StretchFull(RectTransform rect)
        {
            rect.anchorMin = Vector2.zero;
            rect.anchorMax = Vector2.one;
            rect.pivot = new Vector2(0.5f, 0.5f);
            rect.offsetMin = Vector2.zero;
            rect.offsetMax = Vector2.zero;
        }
    }
}
