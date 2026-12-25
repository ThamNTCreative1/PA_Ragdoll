using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Doctor Harley's face light, after the reference's HarleyLight: lit while the robot is switched ON and can
    /// still walk. Once the head has taken damage it is broken: the next time it would light it blinks a few times and
    /// burns out for good, until a fresh spawn.
    /// </summary>
    [DisallowMultipleComponent]
    [RequireComponent(typeof(SpriteRenderer))]
    public sealed class HarleyLight : MonoBehaviour
    {
        [SerializeField] private HarleyStance stance;
        [SerializeField] private MonsterBrain brain;

        [Tooltip("The head's HP; any loss breaks the light.")]
        [SerializeField] private MonsterPartHealth head;

        [Min(0)] [SerializeField] private int blinkCount = 3;
        [Min(0f)] [SerializeField] private float blinkOffDuration = 0.2f;
        [Min(0f)] [SerializeField] private float blinkOnDuration = 0.3f;

        private SpriteRenderer _renderer;
        private float _litAlpha;
        private Color _baseColor;
        private int _blinkPhase;
        private float _nextPhaseTime;
        private bool _isBlinking;
        private bool _isBurntOut;
        private bool _isReady;

        private bool IsScreenOn => this.stance && this.brain && this.brain.IsOn && !this.stance.IsActionLost && !this.stance.IsCollapsed;

        private bool IsBroken => this.head && (this.head.Health < this.head.MaxHealth);

        /// <summary>A fresh spawn: unbroken and dark. Run by <see cref="HarleyStance.Initialize"/>, since the spawn
        /// system only resets the root's components.</summary>
        public void Initialize()
        {
            this.Prepare();
            this._isBlinking = false;
            this._isBurntOut = false;
            this._blinkPhase = 0;
            this.SetAlpha(0f);
        }

        /// <summary>Whitens the lamp toward a glint, 0 (its own colour) to 1 (white), for an attack's wind-up. It only
        /// shifts the colour, so the lit, blink and burnt-out states keep owning the alpha.</summary>
        public void SetGlint(float amount)
        {
            this.Prepare();
            Color current = this._renderer.color;
            Color tint = Color.Lerp(this._baseColor, Color.white, Mathf.Clamp01(amount));
            tint.a = current.a;
            this._renderer.color = tint;
        }

        private void Awake()
        {
            this.Prepare();
            this.SetAlpha(0f);
        }

        private void Prepare()
        {
            if (this._isReady) return;
            this._renderer = this.GetComponent<SpriteRenderer>();
            this._litAlpha = this._renderer.color.a;
            this._baseColor = this._renderer.color;
            this._isReady = true;
        }

        private void Update()
        {
            if (!this.IsScreenOn)
            {
                this._isBlinking = false;
                if (this.IsBroken) this._isBurntOut = true;
                this.SetAlpha(0f);
                return;
            }
            if (this._isBurntOut) return;
            if (!this.IsBroken)
            {
                this.SetAlpha(this._litAlpha);
                return;
            }

            if (!this._isBlinking)
            {
                this._blinkPhase = 0;
                this._isBlinking = true;
                this.ApplyBlinkPhase();
            }
            else if (Time.time >= this._nextPhaseTime)
            {
                this._blinkPhase++;
                this.ApplyBlinkPhase();
            }
        }

        private void ApplyBlinkPhase()
        {
            if (this._blinkPhase >= this.blinkCount * 2)
            {
                this._isBlinking = false;
                this._isBurntOut = true;
                this.SetAlpha(0f);
                return;
            }

            bool isLit = (this._blinkPhase & 1) != 0;
            this.SetAlpha(isLit ? this._litAlpha : 0f);
            this._nextPhaseTime = Time.time + (isLit ? this.blinkOnDuration : this.blinkOffDuration);
        }

        private void SetAlpha(float alpha)
        {
            Color color = this._renderer.color;
            if (Mathf.Approximately(color.a, alpha)) return;
            color.a = alpha;
            this._renderer.color = color;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(HarleyStance owner, MonsterBrain switchBrain, MonsterPartHealth headHealth)
        {
            this.stance = owner;
            this.brain = switchBrain;
            this.head = headHealth;
        }
#endif
    }
}
