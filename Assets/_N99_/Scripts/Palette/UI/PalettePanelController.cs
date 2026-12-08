using System;
using System.Collections.Generic;
using Sandbox.Character;
using UnityEngine;
using UnityEngine.UI;

namespace _Project.Scripts.Palette.UI
{
    /// <summary>One palette cell: what it places and how.</summary>
    [Serializable]
    public sealed class PaletteCell
    {
        public string displayName;
        public PaletteItemKind kind;
        public GameObject prefab;
        public Sprite icon;
        public Button button;
        public Image selectedOutline;

        [Tooltip("The cell's root in the grid (laid out by the grid, hidden with its tab). Defaults to the button's parent.")]
        public RectTransform rect;

        /// <summary>The cell's root in the grid.</summary>
        public RectTransform Root
        {
            get
            {
                if (this.rect) return this.rect;
                if (!this.button) return null;
                Transform t = this.button.transform.parent ? this.button.transform.parent : this.button.transform;
                return t as RectTransform;
            }
        }
    }

    /// <summary>One bottom tab: a category and its cells.</summary>
    [Serializable]
    public sealed class PaletteTab
    {
        public string categoryId;
        public Button tabButton;
        public GameObject selectionOutline;
        public List<PaletteCell> cells = new List<PaletteCell>();
    }

    /// <summary>
    /// Playable port of the game's PalettePanelController, every category. A tab button shows that tab's cells in
    /// the shared grid (the other tabs' cells are hidden) and disarms whatever was armed. A tap on a cell toggles
    /// arming it (tap again = deselect, like the game's decision 11): arming hands the cell's prefab and kind to
    /// <see cref="CharacterPlacementController.Arm"/>, shows the selected outline and raises
    /// <see cref="ItemSelected"/> (a deselect raises nothing). One armed item across all tabs. Nothing is locked.
    /// </summary>
    public sealed class PalettePanelController : MonoBehaviour
    {
        /// <summary>(category, index) of a cell that was just armed.</summary>
        public event Action<string, int> ItemSelected;

        /// <summary>Any palette/toolbar button press (for the UI click cue and press effect).</summary>
        public event Action ButtonClicked;

        /// <summary>The active tab changed (index).</summary>
        public event Action<int> TabChanged;

        [SerializeField] private CharacterPlacementController placement;
        [SerializeField] private List<PaletteTab> tabs = new List<PaletteTab>();
        [SerializeField] private PaletteItemGridAdapter grid;
        [SerializeField] private int activeTab;

        private static readonly List<PaletteCell> s_noCells = new List<PaletteCell>();
        private readonly List<RectTransform> _rects = new List<RectTransform>();
        private int _armedIndex = -1;
        private bool _wired;

        /// <summary>Cells of the active tab.</summary>
        public IReadOnlyList<PaletteCell> Cells => this.ActiveCells;

        public IReadOnlyList<PaletteTab> Tabs => this.tabs;

        public int ActiveTab => this.activeTab;

        /// <summary>Index of the armed cell in the active tab, or -1.</summary>
        public int ArmedIndex => this._armedIndex;

        private List<PaletteCell> ActiveCells
        {
            get
            {
                if (this.activeTab < 0 || this.activeTab >= this.tabs.Count || this.tabs[this.activeTab].cells == null) return s_noCells;
                return this.tabs[this.activeTab].cells;
            }
        }

        public void Configure(CharacterPlacementController placementController, List<PaletteTab> list)
        {
            this.placement = placementController;
            this.tabs = list ?? new List<PaletteTab>();
            this.activeTab = 0;
            this._armedIndex = -1;
            if (!this.grid) this.grid = this.GetComponentInChildren<PaletteItemGridAdapter>(true);
            this._wired = false;
            this.Wire();
            this.ApplyTab();
        }

        private void Awake()
        {
            if (!this.grid) this.grid = this.GetComponentInChildren<PaletteItemGridAdapter>(true);
            this.Wire();
            this.ApplyTab();
        }

        /// <summary>Hooks the tab and cell buttons once per instance.</summary>
        private void Wire()
        {
            if (this._wired) return;
            this._wired = true;
            for (int t = 0; t < this.tabs.Count; t++)
            {
                int tabIndex = t;
                PaletteTab tab = this.tabs[t];
                if (tab == null) continue;
                if (tab.tabButton) tab.tabButton.onClick.AddListener(() => this.OnTabTapped(tabIndex));
                if (tab.cells == null) continue;
                for (int i = 0; i < tab.cells.Count; i++)
                {
                    int index = i;
                    PaletteCell cell = tab.cells[i];
                    if (cell == null) continue;
                    if (cell.button) cell.button.onClick.AddListener(() => this.OnCellTapped(tabIndex, index));
                    if (cell.selectedOutline) cell.selectedOutline.enabled = false;
                }
            }
        }

        /// <summary>First cell with something to place in that category, or -1.</summary>
        public int FirstUnlockedIndex(string category)
        {
            for (int t = 0; t < this.tabs.Count; t++)
            {
                PaletteTab tab = this.tabs[t];
                if (tab == null || tab.cells == null || string.CompareOrdinal(category, tab.categoryId) != 0) continue;
                for (int i = 0; i < tab.cells.Count; i++)
                {
                    if (tab.cells[i] != null && tab.cells[i].prefab) return i;
                }
                return -1;
            }
            return -1;
        }

        /// <summary>Disarms the armed cell, if any (no event).</summary>
        public void ClearSelection()
        {
            this.SetArmed(-1);
        }

        /// <summary>Raised by inert buttons too, so they share the click cue.</summary>
        public void NotifyButtonClicked() => this.ButtonClicked?.Invoke();

        /// <summary>Shows tab <paramref name="index"/>'s cells in the grid and disarms the armed item.</summary>
        public void ShowTab(int index)
        {
            if (index < 0 || index >= this.tabs.Count) return;
            this.SetArmed(-1);
            if (index == this.activeTab) return;
            this.activeTab = index;
            this.ApplyTab();
            this.TabChanged?.Invoke(index);
        }

        private void OnTabTapped(int index)
        {
            this.ButtonClicked?.Invoke();
            this.ShowTab(index);
        }

        /// <summary>Tab outlines, cell visibility and the grid's cell list for the active tab.</summary>
        private void ApplyTab()
        {
            this._rects.Clear();
            for (int t = 0; t < this.tabs.Count; t++)
            {
                PaletteTab tab = this.tabs[t];
                if (tab == null) continue;
                bool active = t == this.activeTab;
                if (tab.selectionOutline) tab.selectionOutline.SetActive(active);
                if (tab.cells == null) continue;
                for (int i = 0; i < tab.cells.Count; i++)
                {
                    PaletteCell cell = tab.cells[i];
                    if (cell == null) continue;
                    if (cell.selectedOutline) cell.selectedOutline.enabled = false;
                    RectTransform root = cell.Root;
                    if (!root) continue;
                    if (root.gameObject.activeSelf != active) root.gameObject.SetActive(active);
                    if (active) this._rects.Add(root);
                }
            }
            if (this.grid)
            {
                this.grid.SetCells(new List<RectTransform>(this._rects));
                if (this.grid.Scroll && this.grid.Scroll.content)
                {
                    this.grid.Scroll.StopMovement();
                    this.grid.Scroll.content.anchoredPosition = Vector2.zero;
                }
            }
        }

        private void OnCellTapped(int tabIndex, int index)
        {
            this.ButtonClicked?.Invoke();
            if (tabIndex != this.activeTab) return;
            List<PaletteCell> cells = this.ActiveCells;
            if (index < 0 || index >= cells.Count) return;
            PaletteCell cell = cells[index];
            if (cell == null || !cell.prefab) return;

            if (this._armedIndex == index)
            {
                this.SetArmed(-1);
                return;
            }

            this.SetArmed(index);
            this.ItemSelected?.Invoke(this.tabs[this.activeTab].categoryId, index);
        }

        private void SetArmed(int index)
        {
            List<PaletteCell> cells = this.ActiveCells;
            if (index >= cells.Count) index = -1;
            this._armedIndex = index;
            for (int i = 0; i < cells.Count; i++)
            {
                if (cells[i] != null && cells[i].selectedOutline) cells[i].selectedOutline.enabled = i == index;
            }
            if (!this.placement) return;
            if (index >= 0) this.placement.Arm(cells[index].kind, cells[index].prefab);
            else this.placement.Arm(this.placement.ArmedKind, null);
        }
    }
}
