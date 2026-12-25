using UnityEngine;
using UnityEngine.EventSystems;

namespace N99.Playable
{
    /// <summary>
    /// The game's ButtonPressEffect without DOTween: scale to 0.9 over 0.08 s (OutQuad) on press, back to 1 over
    /// 0.35 s (OutBack) on release.
    /// </summary>
    public sealed class ButtonPressEffect : MonoBehaviour, IPointerDownHandler, IPointerUpHandler
    {
        [SerializeField] private Transform target;
        [SerializeField] private float pressedScale = 0.9f;
        [SerializeField] private float pressDuration = 0.08f;
        [SerializeField] private float releaseDuration = 0.35f;

        private Vector3 _baseScale = Vector3.one;
        private float _from = 1f, _to = 1f, _t0, _dur;
        private bool _releasing;

        private void Awake()
        {
            if (!this.target) this.target = this.transform;
            this._baseScale = this.target.localScale;
        }

        public void OnPointerDown(PointerEventData eventData) => this.Begin(this.pressedScale, this.pressDuration, false);

        public void OnPointerUp(PointerEventData eventData) => this.Begin(1f, this.releaseDuration, true);

        private void Begin(float to, float duration, bool releasing)
        {
            this._from = this.target.localScale.x / Mathf.Max(0.0001f, this._baseScale.x);
            this._to = to;
            this._t0 = Time.unscaledTime;
            this._dur = duration;
            this._releasing = releasing;
            this.enabled = true;
        }

        private void Update()
        {
            if (this._dur <= 0f) return;
            float k = Mathf.Clamp01((Time.unscaledTime - this._t0) / this._dur);
            float e = this._releasing ? OutBack(k) : OutQuad(k);
            float s = Mathf.LerpUnclamped(this._from, this._to, e);
            this.target.localScale = this._baseScale * s;
            if (k >= 1f) this._dur = 0f;
        }

        private static float OutQuad(float t) => 1f - (1f - t) * (1f - t);

        private static float OutBack(float t)
        {
            const float c1 = 1.70158f, c3 = c1 + 1f;
            float u = t - 1f;
            return 1f + c3 * u * u * u + c1 * u * u;
        }
    }
}
