using UnityEngine;

namespace _Project.Scripts.Bomb
{
    /// <summary>
    /// The TNT's fuse blink (source class name, script GUID and fields kept so the copied prefab binds): swaps the
    /// bomb's sprite between its rest frame and the white flash frame every <see cref="intervalSeconds"/>, from the
    /// moment it is armed. Ticked by <see cref="BombBody"/>, no Update of its own.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class BombFrameBlink : MonoBehaviour
    {
        [Tooltip("The renderer whose sprite is swapped - the bomb's visible graphic.")]
        [SerializeField] private SpriteRenderer target;

        [Tooltip("Shown while the clock is off: from arming until the first interval, then every other interval.")]
        [SerializeField] private Sprite restFrame;

        [Tooltip("Shown while the clock is on - the reference's white TNT frame.")]
        [SerializeField] private Sprite blinkFrame;

        [Tooltip("Seconds between swaps. The reference TNT uses 0.25.")]
        [Min(0.01f)]
        [SerializeField] private float intervalSeconds = 0.25f;

        private float _elapsed;
        private float _nextToggleAt;

        public bool IsShowingBlinkFrame { get; private set; }

        public void OnBombArmed()
        {
            this._elapsed = 0f;
            this._nextToggleAt = this.intervalSeconds;
            this.IsShowingBlinkFrame = false;
            this.ShowCurrentFrame();
        }

        public void OnBombAdvanced(float deltaTime)
        {
            if (this.intervalSeconds <= 0f) return;
            this._elapsed += deltaTime;
            if (this._elapsed + 1e-6f < this._nextToggleAt) return;

            this.IsShowingBlinkFrame = !this.IsShowingBlinkFrame;
            this._nextToggleAt += this.intervalSeconds;
            this.ShowCurrentFrame();
        }

        private void ShowCurrentFrame()
        {
            Sprite frame = this.IsShowingBlinkFrame ? this.blinkFrame : this.restFrame;
            if (this.target && frame) this.target.sprite = frame;
        }
    }
}
