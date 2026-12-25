using System;
using Sandbox.Interaction;
using UnityEngine;
using UnityEngine.UI;

namespace _Project.Scripts.CameraRig.UI
{
    // The only component allowed to touch the Slider. Re-broadcasts through a plain C# event, so the
    // camera side never needs to know about UnityEngine.UI.
    //
    // The slider holds the reference's zoom scale, not an orthographic size: ReferenceUI.TargetScale
    // maps its knob linearly onto a scale S and SandboxGame shows 7.2 / S of its units, so a knob moved
    // an even distance changes the scale evenly, and the default scale sits mid-track. Converting here,
    // on the way out, keeps both - ZoomChanged and CurrentValue still speak orthographic size.
    [RequireComponent(typeof(Slider))]
    public class ZoomSliderInput : MonoBehaviour
    {
        // The reference's 7.2 units at scale 1, halved into this project's units (100 px per unit
        // against its 50).
        private const float SizeAtScaleOne = 3.6f;

        // Screen pixels. Keeps the spread ratio finite when both fingers land on one point.
        private const float MinPinchDistance = 1f;

        [SerializeField] private Slider slider;
        [SerializeField] private float zoomSmoothFactor = 10f;

        private float _smoothScale;

        // The slider's authored value, captured once in Awake. Kept here rather than as a second
        // serialized default so the prefab stays the single source of truth for it.
        private float _authoredValue;

        private int _pinchSession;
        private float _pinchLastDistance;

        /// <summary>Raised with the orthographic size the camera should show.</summary>
        public event Action<float> ZoomChanged;

        /// <summary>The orthographic size currently asked for.</summary>
        public float CurrentValue => SizeOf(this._smoothScale);

        // Awake, not Start: MapSelectionPopup.Start restores the last map, and that load calls
        // ResetToDefault. Unity does not order one Start against another, so a value captured in
        // Start could still read 0 there, and the slider would clamp the camera to its closest zoom.
        private void Awake()
        {
            this._authoredValue = this.slider.value;
            this._smoothScale = this.slider.value;
        }

        private void Start()
        {
            this.ZoomChanged?.Invoke(SizeOf(this.slider.value));
        }

        /// <summary>Sends the zoom back to the slider's authored value, for a world reset. Update
        /// already eases _smoothScale toward slider.value every frame, so this glides for free.
        ///
        /// It writes the slider and only the slider, never the lens directly: CameraZoomController
        /// deliberately has no reset of its own, because a second write path into OrthographicSize
        /// that the slider cannot observe would leave the handle reading one number while the camera
        /// shows another, and the next drag would jump.</summary>
        public void ResetToDefault()
        {
            if (!this.slider) return;

            this.slider.value = this._authoredValue;
        }

        private void Update()
        {
            this.ApplyPinch();
            // Unscaled: zooming is the player's camera, and the game speed setting must not slow or freeze it.
            this._smoothScale = Mathf.Lerp(this._smoothScale, this.slider.value, Time.unscaledDeltaTime * this.zoomSmoothFactor);
            this.ZoomChanged?.Invoke(SizeOf(this._smoothScale));
        }

        /// <summary>A two-finger pinch zooms by how much the fingers' spread changed since the last
        /// frame: apart zooms in (a larger scale), together zooms out. Stepping per frame rather than
        /// from the pinch's start lets the Slider's clamp discard whatever overshoots its range, so the
        /// zoom answers the moment the fingers reverse instead of after they retrace the overshoot.
        /// It writes the slider, the same single path ResetToDefault keeps to, so the handle follows
        /// the pinch and the easing above carries it to the camera.</summary>
        private void ApplyPinch()
        {
            if (!TwoFingerPinch.IsActive) return;

            float distance = Mathf.Max(MinPinchDistance, TwoFingerPinch.Distance);
            if (TwoFingerPinch.SessionId != this._pinchSession)
            {
                this._pinchSession = TwoFingerPinch.SessionId;
                this._pinchLastDistance = distance;
            }

            this.slider.value *= distance / this._pinchLastDistance;
            this._pinchLastDistance = distance;
        }

        private static float SizeOf(float scale) => SizeAtScaleOne / Mathf.Max(0.01f, scale);

#if UNITY_EDITOR
        private void OnValidate()
        {
            if (!this.slider)
                this.slider = GetComponent<Slider>();
        }
#endif
    }
}
