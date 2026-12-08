using _Project.Scripts.CameraRig.UI;
using UnityEngine;

namespace _Project.Scripts.CameraRig
{
    /// <summary>
    /// Applies the zoom slider's orthographic size to the world camera, clamped to the game's range
    /// (8 out, 2.611 in; default slider 0.98485 -> 3.655).
    /// Playable port: writes Camera.orthographicSize directly (the game wrote the CinemachineCamera lens).
    /// </summary>
    public class CameraZoomController : MonoBehaviour
    {
        [Header("Camera Min-Max Size")]
        [SerializeField] private float minOrthographicSize = 2.611f;
        [SerializeField] private float maxOrthographicSize = 8f;

        [SerializeField] private Camera targetCamera;
        [SerializeField] private ZoomSliderInput zoomInput;

        public void Configure(Camera cam, ZoomSliderInput input)
        {
            this.targetCamera = cam;
            this.zoomInput = input;
        }

        private void OnEnable()
        {
            if (this.zoomInput) this.zoomInput.ZoomChanged += this.OnZoomChanged;
        }

        private void OnDisable()
        {
            if (this.zoomInput) this.zoomInput.ZoomChanged -= this.OnZoomChanged;
        }

        private void Start()
        {
            if (this.zoomInput) this.OnZoomChanged(this.zoomInput.CurrentValue);
        }

        private void OnZoomChanged(float requestedSize)
        {
            if (!this.targetCamera) return;
            this.targetCamera.orthographicSize = Mathf.Clamp(requestedSize, this.minOrthographicSize, this.maxOrthographicSize);
        }
    }
}
