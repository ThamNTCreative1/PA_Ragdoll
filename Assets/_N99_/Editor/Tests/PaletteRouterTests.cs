using System.Collections.Generic;
using _Project.Scripts.Palette;
using _Project.Scripts.Palette.UI;
using N99.EditorTools;
using NUnit.Framework;
using Sandbox.Character;
using UnityEngine;
using UnityEngine.UI;

namespace N99.EditorTests
{
    /// <summary>Task 1: the generic palette routes one armed item across tabs; nothing is locked.</summary>
    public sealed class PaletteRouterTests
    {
        private readonly List<Object> _trash = new List<Object>();
        private PalettePanelController _palette;
        private CharacterPlacementController _placement;
        private List<PaletteTab> _tabs;

        [SetUp]
        public void SetUp()
        {
            var placementGo = this.Track(new GameObject("Placement"));
            this._placement = placementGo.AddComponent<CharacterPlacementController>();
            var paletteGo = this.Track(new GameObject("Palette"));
            this._palette = paletteGo.AddComponent<PalettePanelController>();
            this._tabs = new List<PaletteTab>
            {
                this.FakeTab("Weapon", PaletteItemKind.Weapon, 3),
                this.FakeTab("Bomb", PaletteItemKind.Bomb, 2),
            };
            this._palette.Configure(this._placement, this._tabs);
        }

        [TearDown]
        public void TearDown()
        {
            foreach (Object o in this._trash) if (o) Object.DestroyImmediate(o);
            this._trash.Clear();
        }

        [Test]
        public void ShowTab_SwapsCellsAndDisarms()
        {
            this._tabs[0].cells[0].button.onClick.Invoke();
            Assert.AreEqual(0, this._palette.ArmedIndex);
            Assert.IsNotNull(this._placement.ArmedPrefab);

            this._palette.ShowTab(1);

            Assert.AreEqual(-1, this._palette.ArmedIndex);
            Assert.IsNull(this._placement.ArmedPrefab);
            Assert.AreEqual(this._tabs[1].cells.Count, this._palette.Cells.Count);
            Assert.AreEqual(1, this._palette.ActiveTab);
            Assert.IsFalse(this._tabs[0].cells[0].rect.gameObject.activeSelf, "hidden tab's cells are deactivated");
            Assert.IsTrue(this._tabs[1].cells[0].rect.gameObject.activeSelf, "active tab's cells are shown");
        }

        [Test]
        public void Router_SwitchTab_DisarmsPrevious()
        {
            this._tabs[0].cells[1].button.onClick.Invoke();
            Assert.AreEqual(PaletteItemKind.Weapon, this._placement.ArmedKind);
            Assert.AreSame(this._tabs[0].cells[1].prefab, this._placement.ArmedPrefab);

            this._palette.ShowTab(1);
            Assert.IsNull(this._placement.ArmedPrefab);

            this._tabs[1].cells[0].button.onClick.Invoke();
            Assert.AreEqual(PaletteItemKind.Bomb, this._placement.ArmedKind);
            Assert.AreSame(this._tabs[1].cells[0].prefab, this._placement.ArmedPrefab);
            Assert.IsFalse(this._tabs[0].cells[1].selectedOutline.enabled, "previous tab's outline is off");
        }

        [Test]
        public void TapSameCell_Disarms()
        {
            int raised = 0;
            this._palette.ItemSelected += (category, index) => raised++;

            this._tabs[0].cells[2].button.onClick.Invoke();
            this._tabs[0].cells[2].button.onClick.Invoke();

            Assert.AreEqual(-1, this._palette.ArmedIndex);
            Assert.IsNull(this._placement.ArmedPrefab);
            Assert.AreEqual(1, raised);
        }

        [Test]
        public void NoLocks()
        {
            List<PaletteTab> tabs = N99SceneBuilder.BuildPaletteTabs();
            try
            {
                Assert.AreEqual(7, tabs.Count);
                Assert.Greater(tabs[0].cells.Count, 0, "Character tab has cells");
                foreach (PaletteTab tab in tabs)
                {
                    foreach (PaletteCell cell in tab.cells)
                    {
                        Assert.IsNotNull(cell.prefab, tab.categoryId + "/" + cell.displayName + " has a prefab");
                        Transform coinLock = cell.button.transform.Find("CoinLock");
                        Assert.IsNotNull(coinLock, cell.displayName + " has a CoinLock object");
                        Assert.IsFalse(coinLock.gameObject.activeSelf, cell.displayName + " CoinLock is hidden");
                    }
                }
            }
            finally
            {
                foreach (PaletteTab tab in tabs)
                {
                    if (tab.cells.Count > 0 && tab.cells[0].rect && tab.cells[0].rect.parent)
                    {
                        Object.DestroyImmediate(tab.cells[0].rect.parent.gameObject);
                        break;
                    }
                }
            }
        }

        private PaletteTab FakeTab(string category, PaletteItemKind kind, int count)
        {
            var tab = new PaletteTab { categoryId = category, cells = new List<PaletteCell>() };
            for (int i = 0; i < count; i++)
            {
                var root = this.Track(new GameObject(category + "_Cell" + i, typeof(RectTransform)));
                var view = new GameObject("Views", typeof(RectTransform));
                view.transform.SetParent(root.transform, false);
                var outline = new GameObject("SelectionOutline", typeof(RectTransform)).AddComponent<Image>();
                outline.transform.SetParent(view.transform, false);
                var prefab = this.Track(new GameObject(category + "_Item" + i));
                tab.cells.Add(new PaletteCell
                {
                    displayName = category + i, kind = kind, prefab = prefab,
                    button = view.AddComponent<Button>(), selectedOutline = outline, rect = (RectTransform)root.transform,
                });
            }
            return tab;
        }

        private GameObject Track(GameObject go)
        {
            this._trash.Add(go);
            return go;
        }
    }
}
