using UnityEngine;

namespace _Project.Scripts.Bomb
{
    /// <summary>
    /// A small blast shake that never fights <c>CameraPanController</c> / <c>CameraZoomController</c>: the offset is
    /// added to the camera in LateUpdate (after the pan controller moved it in Update, before rendering) and taken
    /// off again at the start of the next frame's Update (this runs first), so every other script only ever sees
    /// and writes the unshaken position. Lives on the main camera (the builder adds it; added lazily otherwise).
    /// </summary>
    [DefaultExecutionOrder(-10000)]
    [DisallowMultipleComponent]
    public sealed class CameraShake : MonoBehaviour
    {
        private static CameraShake s_instance;

        private Vector3 _applied;
        private float _duration;
        private float _remaining;
        private float _magnitude;

        /// <summary>The offset currently added to the camera (zero when still).</summary>
        public Vector3 AppliedOffset => this._applied;

        public static CameraShake Instance => s_instance;

        /// <summary>Shakes the main camera for <paramref name="seconds"/>, at most <paramref name="magnitude"/> units,
        /// easing out. A stronger or longer shake already running is kept.</summary>
        public static void Shake(float seconds, float magnitude)
        {
            if (seconds <= 0f || magnitude <= 0f) return;
            if (!s_instance)
            {
                Camera cam = Camera.main;
                if (!cam) return;
                s_instance = cam.GetComponent<CameraShake>();
                if (!s_instance) s_instance = cam.gameObject.AddComponent<CameraShake>();
            }
            s_instance.Begin(seconds, magnitude);
        }

        private void Begin(float seconds, float magnitude)
        {
            float current = this._remaining > 0f && this._duration > 0f ? this._magnitude * (this._remaining / this._duration) : 0f;
            if (magnitude < current) return;
            this._duration = seconds;
            this._remaining = seconds;
            this._magnitude = magnitude;
        }

        private void OnEnable()
        {
            if (!s_instance) s_instance = this;
        }

        private void OnDisable()
        {
            this.RemoveOffset();
            if (s_instance == this) s_instance = null;
        }

        private void Update() => this.RemoveOffset();

        private void LateUpdate()
        {
            this.RemoveOffset();
            if (this._remaining <= 0f) return;

            this._remaining -= Time.deltaTime;
            if (this._remaining <= 0f) return;

            float strength = this._magnitude * (this._remaining / this._duration);
            Vector2 r = Random.insideUnitCircle * strength;
            this._applied = new Vector3(r.x, r.y, 0f);
            this.transform.position += this._applied;
        }

        private void RemoveOffset()
        {
            if (this._applied == Vector3.zero) return;
            this.transform.position -= this._applied;
            this._applied = Vector3.zero;
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => s_instance = null;
    }
}
