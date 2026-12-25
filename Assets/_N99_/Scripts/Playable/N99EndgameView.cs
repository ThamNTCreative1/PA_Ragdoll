using System;
using UnityEngine;
using UnityEngine.UI;

namespace N99.Playable
{
    /// <summary>
    /// Endgame screen in the game's UI style (black 0.8 dim, tutorial popup box, title, green PLAY NOW). The
    /// button always raises <see cref="PlayNowPressed"/>; an optional auto timer raises it once.
    /// </summary>
    public sealed class N99EndgameView : MonoBehaviour
    {
        [SerializeField] private GameObject root;
        [SerializeField] private Button playNowButton;
        [SerializeField] private RectTransform pulseTarget;
        [SerializeField] private CanvasGroup group;
        [SerializeField] private CanvasScaler scaler;

        public event Action PlayNowPressed;

        private float _autoAt = -1f;
        private bool _autoFired;
        private float _shownAt;

        public void Configure(GameObject rootObject, Button button, RectTransform pulse, CanvasGroup canvasGroup, CanvasScaler canvasScaler)
        {
            this.scaler = canvasScaler;
            this.root = rootObject;
            this.playNowButton = button;
            this.pulseTarget = pulse;
            this.group = canvasGroup;
        }

        private void Awake()
        {
            if (this.playNowButton) this.playNowButton.onClick.AddListener(() => this.PlayNowPressed?.Invoke());
        }

        public void Hide()
        {
            if (this.root) this.root.SetActive(false);
        }

        public void Show(float autoStoreSeconds)
        {
            if (this.root) this.root.SetActive(true);
            this._shownAt = Time.unscaledTime;
            this._autoAt = autoStoreSeconds > 0f ? Time.unscaledTime + autoStoreSeconds : -1f;
            this._autoFired = false;
            if (this.group) this.group.alpha = 0f;
        }

        private void Update()
        {
            if (!this.root || !this.root.activeSelf) return;

            // same reference resolution rule as the gameplay canvas, so the popup reads the same size both ways
            if (this.scaler)
            {
                Vector2 wanted = Screen.height > Screen.width ? new Vector2(1080f, 1920f) : new Vector2(1920f, 1080f);
                if (this.scaler.referenceResolution != wanted) this.scaler.referenceResolution = wanted;
            }

            float t = Time.unscaledTime - this._shownAt;
            if (this.group) this.group.alpha = Mathf.Clamp01(t / 0.25f);
            if (this.pulseTarget)
            {
                float s = 1f + 0.06f * Mathf.Sin(Time.unscaledTime * 6f);
                this.pulseTarget.localScale = new Vector3(s, s, 1f);
            }

            if (this._autoAt > 0f && !this._autoFired && Time.unscaledTime >= this._autoAt)
            {
                this._autoFired = true;
                this.PlayNowPressed?.Invoke();
            }
        }
    }
}
