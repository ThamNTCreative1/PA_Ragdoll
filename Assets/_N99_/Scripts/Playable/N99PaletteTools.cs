using _Project.Scripts.Palette.UI;
using _Project.Scripts.World;
using Sandbox.Character;
using UnityEngine;
using UnityEngine.UI;

namespace N99.Playable
{
    /// <summary>
    /// The palette's tool column. Toggle slides the palette away / back (0.25 s, like the game's PalettePanelSlider);
    /// Mode mirrors new spawns and shows the game's active fill (0.72,0.57,0.17); Erase, Rope and Reset only click
    /// (later tasks give them their tools). Category tabs are not here: <see cref="PalettePanelController"/> owns them
    /// (a tab press clicks and calls ShowTab).
    /// </summary>
    public sealed class N99PaletteTools : MonoBehaviour
    {
        [SerializeField] private PalettePanelController palette;
        [SerializeField] private CharacterPlacementController placement;
        [SerializeField] private N99Layout layout;
        [SerializeField] private RectTransform slidingRoot;
        [SerializeField] private RectTransform paletteRoot;
        [SerializeField] private Button toggleButton;
        [SerializeField] private Button modeButton;
        [SerializeField] private Image modeFill;
        [SerializeField] private Button[] inertButtons;
        [SerializeField] private float slideSeconds = 0.25f;
        [SerializeField] private Color activeFill = new Color(0.72f, 0.57f, 0.17f, 1f);

        [SerializeField] private EraseTool eraseTool;
        [SerializeField] private Button eraseButton;
        [SerializeField] private Image eraseFill;
        [SerializeField] private Button resetButton;

        [SerializeField] private _Project.Scripts.Rope.RopeTool ropeTool;
        [SerializeField] private Button ropeButton;
        [SerializeField] private Image ropeFill;
        private Color _ropeIdle = Color.white;

        private Color _eraseIdle = Color.white;
        private bool _closed;
        private bool _mirrored;
        private float _slideT = 1f;
        private Vector2 _from, _to;
        private Color _modeIdle = Color.white;

        public void Configure(PalettePanelController p, CharacterPlacementController pl, N99Layout l, RectTransform sliding, RectTransform root,
            Button toggle, Button mode, Image fill, Button[] inert)
        {
            this.palette = p; this.placement = pl; this.layout = l; this.slidingRoot = sliding; this.paletteRoot = root;
            this.toggleButton = toggle; this.modeButton = mode; this.modeFill = fill; this.inertButtons = inert;
        }

        private void Awake()
        {
            if (this.modeFill) this._modeIdle = this.modeFill.color;
            if (this.toggleButton) this.toggleButton.onClick.AddListener(this.OnToggle);
            if (this.modeButton) this.modeButton.onClick.AddListener(this.OnMode);
            if (this.eraseFill) this._eraseIdle = this.eraseFill.color;
            if (this.eraseButton) this.eraseButton.onClick.AddListener(this.OnErase);
            if (this.resetButton) this.resetButton.onClick.AddListener(this.OnReset);
            if (this.eraseTool) this.eraseTool.ActiveChanged += this.OnEraseActiveChanged;
            if (this.ropeFill) this._ropeIdle = this.ropeFill.color;
            if (this.ropeButton) this.ropeButton.onClick.AddListener(this.OnRope);
            if (this.ropeTool) this.ropeTool.ActiveChanged += this.OnRopeActiveChanged;
            if (this.palette) this.palette.TabChanged += this.OnTabChanged;
            if (this.inertButtons != null)
                foreach (Button b in this.inertButtons)
                    if (b) b.onClick.AddListener(() => { if (this.palette) this.palette.NotifyButtonClicked(); });
        }

        /// <summary>Wires Erase (mode toggle, active fill) and Reset (removes everything placed).</summary>
        public void ConfigureErase(EraseTool tool, Button erase, Image fill, Button reset)
        {
            this.eraseTool = tool; this.eraseButton = erase; this.eraseFill = fill; this.resetButton = reset;
        }

        private void OnErase()
        {
            if (this.palette) this.palette.NotifyButtonClicked();
            if (!this.eraseTool) return;
            this.eraseTool.Active = !this.eraseTool.Active;
            if (this.eraseTool.Active)
            {
                if (this.ropeTool) this.ropeTool.Active = false;
                if (this.palette) this.palette.ClearSelection();
            }
        }

        /// <summary>Wires the Rope button (mode toggle, active fill; exclusive with Erase and an armed item).</summary>
        public void ConfigureRope(_Project.Scripts.Rope.RopeTool tool, Button rope, Image fill)
        {
            this.ropeTool = tool; this.ropeButton = rope; this.ropeFill = fill;
        }

        private void OnRope()
        {
            if (this.palette) this.palette.NotifyButtonClicked();
            if (!this.ropeTool) return;
            this.ropeTool.Active = !this.ropeTool.Active;
            if (this.ropeTool.Active)
            {
                if (this.eraseTool) this.eraseTool.Active = false;
                if (this.palette) this.palette.ClearSelection();
            }
        }

        private void OnRopeActiveChanged(bool on)
        {
            if (this.ropeFill) this.ropeFill.color = on ? this.activeFill : this._ropeIdle;
        }

        private void OnReset()
        {
            if (this.palette) this.palette.NotifyButtonClicked();
            if (this.eraseTool) this.eraseTool.ResetAll();
        }

        private void OnEraseActiveChanged(bool on)
        {
            if (this.eraseFill) this.eraseFill.color = on ? this.activeFill : this._eraseIdle;
        }

        private void OnTabChanged(int index)
        {
            if (this.eraseTool) this.eraseTool.Active = false;
            if (this.ropeTool) this.ropeTool.Active = false;
        }

        private void OnDestroy()
        {
            if (this.eraseTool) this.eraseTool.ActiveChanged -= this.OnEraseActiveChanged;
            if (this.ropeTool) this.ropeTool.ActiveChanged -= this.OnRopeActiveChanged;
            if (this.palette) this.palette.TabChanged -= this.OnTabChanged;
        }

        private void OnToggle()
        {
            if (this.palette) this.palette.NotifyButtonClicked();
            this._closed = !this._closed;
            this._from = this.slidingRoot ? this.slidingRoot.anchoredPosition : Vector2.zero;
            this._to = this.ClosedOffset();
            this._slideT = 0f;
        }

        private Vector2 ClosedOffset()
        {
            if (!this._closed || !this.paletteRoot) return Vector2.zero;
            bool portrait = this.layout && this.layout.IsPortrait;
            // slide everything except the tool column off-screen; the tool column stays reachable
            return portrait ? new Vector2(0f, -(this.paletteRoot.rect.height - 150f)) : new Vector2(-660f, 0f);
        }

        private void OnMode()
        {
            if (this.palette) this.palette.NotifyButtonClicked();
            this._mirrored = !this._mirrored;
            if (this.placement) this.placement.SpawnMirrored = this._mirrored;
            if (this.modeFill) this.modeFill.color = this._mirrored ? this.activeFill : this._modeIdle;
        }

        private void Update()
        {
            if (!this.slidingRoot) return;
            if (this._slideT < 1f)
            {
                this._slideT = Mathf.Min(1f, this._slideT + Time.unscaledDeltaTime / Mathf.Max(0.01f, this.slideSeconds));
                float e = 1f - (1f - this._slideT) * (1f - this._slideT);
                this.slidingRoot.anchoredPosition = Vector2.LerpUnclamped(this._from, this._to, e);
            }
        }

        /// <summary>Re-seat after an orientation change.</summary>
        public void Snap()
        {
            this._to = this.ClosedOffset();
            this._slideT = 1f;
            if (this.slidingRoot) this.slidingRoot.anchoredPosition = this._to;
        }
    }
}
