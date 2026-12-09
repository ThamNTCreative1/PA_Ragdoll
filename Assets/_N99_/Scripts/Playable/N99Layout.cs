using System.Collections.Generic;
using _Project.Scripts.Interaction;
using _Project.Scripts.Palette.UI;
using UnityEngine;
using UnityEngine.UI;

namespace N99.Playable
{
    /// <summary>
    /// Portrait / landscape layout. Landscape is the game's own layout (palette prefab values, full-screen camera,
    /// the palette reported to the camera pan as a left obstruction). Portrait docks the palette at the bottom:
    /// tool buttons as a row on top, the item grid in the middle as 2 rows scrolling sideways, category tabs as a
    /// row at the bottom; the world camera then renders only into the area above the panel so the world shows
    /// the same height (and the characters the same size) as in landscape.
    /// Re-applied on every screen size change.
    /// </summary>
    [DefaultExecutionOrder(-500)]
    public sealed class N99Layout : MonoBehaviour
    {
        [Header("Canvas")]
        [SerializeField] private CanvasScaler scaler;
        [SerializeField] private Camera worldCamera;

        [Header("Palette parts (from the game's PalettePanel prefab)")]
        [SerializeField] private RectTransform paletteRoot;
        [SerializeField] private RectTransform categoryPane;
        [SerializeField] private RectTransform categoryContent;
        [SerializeField] private RectTransform itemPane;
        [SerializeField] private RectTransform itemViewport;
        [SerializeField] private ScrollRect itemScroll;
        [SerializeField] private RectTransform itemContent;
        [SerializeField] private RectTransform scrollbar;
        [SerializeField] private RectTransform buttonColumn;
        [SerializeField] private PaletteItemGridAdapter grid;
        [Tooltip("Re-lays out the grid when the palette switches tabs.")]
        [SerializeField] private PalettePanelController palette;

        [Header("Other UI")]
        [SerializeField] private RectTransform zoomSlider;
        [Tooltip("The top-right button group (SettingPanel/Target): moved down in portrait to clear the notch.")]
        [SerializeField] private RectTransform safeArea;

        [Header("Portrait")]
        [Tooltip("Palette panel height in portrait, canvas units at 1080x1920.")]
        [SerializeField] private float portraitPanelHeight = 760f;
        [SerializeField] private float portraitToolRow = 150f;
        [SerializeField] private float portraitTabRow = 168f;
        [SerializeField] private float portraitTopInset = 120f;
        [Tooltip("Portrait: how far the top-right buttons move down so the notch never covers them.")]
        [SerializeField] private float portraitTopButtonsDrop = 90f;

        [Header("Landscape")]
        [Tooltip("Landscape: how far the left palette moves right, and the right-edge UI (top-right buttons, zoom slider) moves left, so a notch on either side never covers them. Canvas units at 1920x1080.")]
        [SerializeField] private float landscapeSideInset = 140f;

        [Header("Grid (game values)")]
        [SerializeField] private float cell = 190f;
        [SerializeField] private float spacing = 8f;
        [SerializeField] private Vector4 padding = new Vector4(4f, 8f, 20f, 20f); // left, right, top, bottom

        private readonly Dictionary<RectTransform, RectState> _landscape = new Dictionary<RectTransform, RectState>();
        private readonly List<RectTransform> _tabs = new List<RectTransform>();
        private readonly List<RectTransform> _tools = new List<RectTransform>();
        private Vector2 _lastScreen;
        private bool _isPortrait;
        private bool _captured;

        public bool IsPortrait => this._isPortrait;

        private struct RectState
        {
            public Vector2 AnchorMin, AnchorMax, Pivot, Pos, Size;

            public static RectState Of(RectTransform r) => new RectState
            {
                AnchorMin = r.anchorMin, AnchorMax = r.anchorMax, Pivot = r.pivot, Pos = r.anchoredPosition, Size = r.sizeDelta,
            };

            public void ApplyTo(RectTransform r)
            {
                r.anchorMin = this.AnchorMin; r.anchorMax = this.AnchorMax; r.pivot = this.Pivot;
                r.anchoredPosition = this.Pos; r.sizeDelta = this.Size;
            }
        }

        public void Configure(CanvasScaler canvasScaler, Camera cam, RectTransform root, RectTransform catPane, RectTransform catContent,
            RectTransform pane, RectTransform viewport, ScrollRect scroll, RectTransform content, RectTransform bar, RectTransform tools,
            PaletteItemGridAdapter adapter, RectTransform zoom, RectTransform safe, PalettePanelController paletteController = null)
        {
            this.palette = paletteController;
            this.scaler = canvasScaler; this.worldCamera = cam; this.paletteRoot = root; this.categoryPane = catPane;
            this.categoryContent = catContent; this.itemPane = pane; this.itemViewport = viewport; this.itemScroll = scroll;
            this.itemContent = content; this.scrollbar = bar; this.buttonColumn = tools; this.grid = adapter; this.zoomSlider = zoom;
            this.safeArea = safe;
        }

        private void Capture()
        {
            if (this._captured) return;
            this._captured = true;
            foreach (RectTransform r in new[] { this.paletteRoot, this.categoryPane, this.itemPane, this.itemViewport, this.buttonColumn, this.zoomSlider, this.scrollbar, this.safeArea })
            {
                if (r) this._landscape[r] = RectState.Of(r);
            }
            this._tabs.Clear();
            if (this.categoryContent) foreach (Transform t in this.categoryContent) this._tabs.Add((RectTransform)t);
            this._tools.Clear();
            if (this.buttonColumn) foreach (Transform t in this.buttonColumn) this._tools.Add((RectTransform)t);
            foreach (RectTransform t in this._tabs) this._landscape[t] = RectState.Of(t);
            foreach (RectTransform t in this._tools) this._landscape[t] = RectState.Of(t);
        }

        private void Awake()
        {
            this.Capture();
            this.Apply();
        }

        private void OnEnable()
        {
            if (this.palette) this.palette.TabChanged += this.OnTabChanged;
        }

        private void OnDisable()
        {
            if (this.palette) this.palette.TabChanged -= this.OnTabChanged;
        }

        /// <summary>The grid now holds another tab's cells: lay them out for the current orientation.</summary>
        private void OnTabChanged(int tab)
        {
            this.LayoutCells(vertical: !this._isPortrait);
            Canvas.ForceUpdateCanvases();
        }

        private void Update()
        {
            if (Screen.width != (int)this._lastScreen.x || Screen.height != (int)this._lastScreen.y) this.Apply();
            this.UpdateCameraRect();
        }

        public void Apply()
        {
            this.Capture();
            this._lastScreen = new Vector2(Screen.width, Screen.height);
            this._isPortrait = Screen.height > Screen.width;

            if (this.scaler)
            {
                this.scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
                this.scaler.screenMatchMode = CanvasScaler.ScreenMatchMode.Expand;
                this.scaler.referenceResolution = this._isPortrait ? new Vector2(1080f, 1920f) : new Vector2(1920f, 1080f);
                this.scaler.enabled = false; this.scaler.enabled = true; // apply the new scale this frame
            }

            if (this._isPortrait) this.ApplyPortrait();
            else this.ApplyLandscape();

            foreach (CameraViewObstruction o in this.GetComponentsInChildren<CameraViewObstruction>(true)) o.enabled = !this._isPortrait;
            Canvas.ForceUpdateCanvases();
            this.UpdateCameraRect();
        }

        private void ApplyLandscape()
        {
            foreach (KeyValuePair<RectTransform, RectState> kv in this._landscape) kv.Value.ApplyTo(kv.Key);
            // clear the notch: palette in from the left edge, top-right buttons and zoom slider in from the right
            if (this.paletteRoot) this.paletteRoot.anchoredPosition += new Vector2(this.landscapeSideInset, 0f);
            if (this.safeArea) this.safeArea.anchoredPosition += new Vector2(-this.landscapeSideInset, 0f);
            if (this.zoomSlider) this.zoomSlider.anchoredPosition += new Vector2(-this.landscapeSideInset, 0f);
            SetLayoutGroups(this.categoryContent, true);
            SetLayoutGroups(this.buttonColumn, true);
            if (this.scrollbar) this.scrollbar.gameObject.SetActive(true);
            if (this.itemScroll)
            {
                this.itemScroll.vertical = true;
                this.itemScroll.horizontal = false;
            }
            this.LayoutCells(vertical: true);
        }

        private void ApplyPortrait()
        {
            float h = this.portraitPanelHeight;

            // panel docked to the bottom, full width
            Set(this.paletteRoot, new Vector2(0f, 0f), new Vector2(1f, 0f), new Vector2(0.5f, 0f), Vector2.zero, new Vector2(0f, h));

            // tool buttons: a row along the panel top
            SetLayoutGroups(this.buttonColumn, false);
            Set(this.buttonColumn, new Vector2(0f, 1f), new Vector2(1f, 1f), new Vector2(0.5f, 1f), Vector2.zero, new Vector2(0f, this.portraitToolRow));
            int n = this._tools.Count;
            float slot = 1080f / Mathf.Max(1, n);
            for (int i = 0; i < n; i++)
            {
                Set(this._tools[i], new Vector2(0f, 0.5f), new Vector2(0f, 0.5f), new Vector2(0.5f, 0.5f),
                    new Vector2(slot * (i + 0.5f), 0f), new Vector2(128f, 132f));
            }

            // category tabs: a row along the panel bottom
            Set(this.categoryPane, new Vector2(0f, 0f), new Vector2(1f, 0f), new Vector2(0.5f, 0f), Vector2.zero, new Vector2(0f, this.portraitTabRow));
            SetLayoutGroups(this.categoryContent, false);
            if (this.categoryContent)
            {
                RectTransform viewport = (RectTransform)this.categoryContent.parent;
                Set(viewport, Vector2.zero, Vector2.one, new Vector2(0.5f, 0.5f), Vector2.zero, Vector2.zero);
                Set(this.categoryContent, Vector2.zero, Vector2.one, new Vector2(0.5f, 0.5f), Vector2.zero, Vector2.zero);
                int tabs = this._tabs.Count;
                float tabSlot = 1080f / Mathf.Max(1, tabs);
                for (int i = 0; i < tabs; i++)
                {
                    Set(this._tabs[i], new Vector2(0f, 0.5f), new Vector2(0f, 0.5f), new Vector2(0.5f, 0.5f),
                        new Vector2(tabSlot * (i + 0.5f), 0f), new Vector2(128f, 128f));
                }
            }

            // item pane: between the two rows
            Set(this.itemPane, Vector2.zero, Vector2.one, new Vector2(0.5f, 0.5f),
                new Vector2(0f, (this.portraitTabRow - this.portraitToolRow) * 0.5f),
                new Vector2(-16f, -(this.portraitTabRow + this.portraitToolRow)));
            Set(this.itemViewport, Vector2.zero, Vector2.one, new Vector2(0.5f, 0.5f), Vector2.zero, new Vector2(-40f, -24f));
            if (this.scrollbar) this.scrollbar.gameObject.SetActive(false);
            if (this.itemScroll)
            {
                this.itemScroll.vertical = false;
                this.itemScroll.horizontal = true;
                this.itemScroll.verticalScrollbar = null;
            }
            this.LayoutCells(vertical: false);

            // top-right buttons: below the notch
            if (this.safeArea && this._landscape.ContainsKey(this.safeArea))
            {
                RectState top = this._landscape[this.safeArea];
                top.ApplyTo(this.safeArea);
                this.safeArea.anchoredPosition = top.Pos + new Vector2(0f, -this.portraitTopButtonsDrop);
            }

            // zoom slider: right edge of the world area
            if (this.zoomSlider)
            {
                Set(this.zoomSlider, new Vector2(1f, 0f), new Vector2(1f, 0f), new Vector2(0.5f, 0.5f),
                    new Vector2(-90f, h + (1920f - h - this.portraitTopInset) * 0.45f), this._landscape[this.zoomSlider].Size);
            }
        }

        /// <summary>The game's grid: 2 columns of 190 with 8 spacing (landscape), or 2 rows scrolling sideways (portrait).</summary>
        private void LayoutCells(bool vertical)
        {
            if (!this.grid || !this.itemContent) return;
            IReadOnlyList<RectTransform> cells = this.grid.Cells;
            int count = cells.Count;
            float step = this.cell + this.spacing;

            if (vertical)
            {
                int rows = (count + 1) / 2;
                this.itemContent.anchorMin = new Vector2(0f, 1f);
                this.itemContent.anchorMax = new Vector2(1f, 1f);
                this.itemContent.pivot = new Vector2(0.5f, 1f);
                this.itemContent.sizeDelta = new Vector2(0f, this.padding.z + this.padding.w + rows * this.cell + Mathf.Max(0, rows - 1) * this.spacing);
                this.itemContent.anchoredPosition = Vector2.zero;
                for (int i = 0; i < count; i++)
                {
                    RectTransform c = cells[i];
                    c.anchorMin = c.anchorMax = new Vector2(0f, 1f);
                    c.pivot = new Vector2(0f, 1f);
                    c.sizeDelta = new Vector2(this.cell, this.cell);
                    c.anchoredPosition = new Vector2(this.padding.x + (i % 2) * step, -(this.padding.z + (i / 2) * step));
                }
            }
            else
            {
                int columns = (count + 1) / 2;
                this.itemContent.anchorMin = new Vector2(0f, 0f);
                this.itemContent.anchorMax = new Vector2(0f, 1f);
                this.itemContent.pivot = new Vector2(0f, 0.5f);
                this.itemContent.sizeDelta = new Vector2(this.padding.x + this.padding.y + columns * this.cell + Mathf.Max(0, columns - 1) * this.spacing, 0f);
                this.itemContent.anchoredPosition = Vector2.zero;
                for (int i = 0; i < count; i++)
                {
                    RectTransform c = cells[i];
                    c.anchorMin = c.anchorMax = new Vector2(0f, 0.5f);
                    c.pivot = new Vector2(0f, 0.5f);
                    c.sizeDelta = new Vector2(this.cell, this.cell);
                    float y = (i % 2 == 0) ? step * 0.5f : -step * 0.5f;
                    c.anchoredPosition = new Vector2(this.padding.x + (i / 2) * step, y);
                }
            }
        }

        /// <summary>Portrait: the camera renders only above the palette panel; landscape: full screen.</summary>
        private void UpdateCameraRect()
        {
            if (!this.worldCamera) return;
            if (!this._isPortrait || !this.paletteRoot)
            {
                if (this.worldCamera.rect != new Rect(0f, 0f, 1f, 1f)) this.worldCamera.rect = new Rect(0f, 0f, 1f, 1f);
                return;
            }

            Vector3[] corners = new Vector3[4];
            this.paletteRoot.GetWorldCorners(corners); // overlay canvas: world == screen pixels
            float top = Mathf.Clamp(corners[1].y, 0f, Screen.height);
            float y = Screen.height > 0 ? top / Screen.height : 0f;
            Rect r = new Rect(0f, y, 1f, 1f - y);
            if (this.worldCamera.rect != r) this.worldCamera.rect = r;
        }

        private static void SetLayoutGroups(RectTransform r, bool on)
        {
            if (!r) return;
            foreach (LayoutGroup g in r.GetComponents<LayoutGroup>()) g.enabled = on;
            foreach (ContentSizeFitter f in r.GetComponents<ContentSizeFitter>()) f.enabled = on;
        }

        private static void Set(RectTransform r, Vector2 aMin, Vector2 aMax, Vector2 pivot, Vector2 pos, Vector2 size)
        {
            if (!r) return;
            r.anchorMin = aMin; r.anchorMax = aMax; r.pivot = pivot; r.anchoredPosition = pos; r.sizeDelta = size;
        }
    }
}
