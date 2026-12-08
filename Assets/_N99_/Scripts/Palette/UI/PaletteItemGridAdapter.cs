using System.Collections.Generic;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

namespace _Project.Scripts.Palette.UI
{
    /// <summary>
    /// Playable port of the game's OSA GridAdapter: a plain ScrollRect whose cells are laid out by
    /// <see cref="PaletteLayout"/>. Keeps the API the tutorial reads (IsInitialized, IsDragging, ScrollTo,
    /// TryGetCellRect). Lives on the ScrollRect's GameObject so it receives the same drag events.
    /// </summary>
    [RequireComponent(typeof(ScrollRect))]
    public sealed class PaletteItemGridAdapter : MonoBehaviour, IBeginDragHandler, IEndDragHandler
    {
        [SerializeField] private ScrollRect scroll;
        [SerializeField] private List<RectTransform> cells = new List<RectTransform>();

        public ScrollRect Scroll => this.scroll;
        public IReadOnlyList<RectTransform> Cells => this.cells;

        public bool IsInitialized => this.scroll && this.scroll.content && this.cells.Count > 0;

        public bool IsDragging { get; private set; }

        public void SetCells(List<RectTransform> list)
        {
            this.cells = list;
        }

        private void Awake()
        {
            if (!this.scroll) this.scroll = this.GetComponent<ScrollRect>();
        }

        public void OnBeginDrag(PointerEventData eventData) => this.IsDragging = true;

        public void OnEndDrag(PointerEventData eventData) => this.IsDragging = false;

        /// <summary>Scrolls so the cell sits fully inside the viewport (nearest edge, like the game's ScrollTo).</summary>
        public void ScrollTo(int index)
        {
            if (!this.IsInitialized || index < 0 || index >= this.cells.Count) return;

            RectTransform viewport = this.scroll.viewport ? this.scroll.viewport : (RectTransform)this.scroll.transform;
            RectTransform content = this.scroll.content;
            RectTransform cell = this.cells[index];
            this.scroll.StopMovement();

            Bounds vb = RelativeBounds(viewport, cell);
            Vector2 vmin = viewport.rect.min, vmax = viewport.rect.max;
            Vector2 shift = Vector2.zero;
            if (this.scroll.vertical)
            {
                if (vb.max.y > vmax.y) shift.y = vb.max.y - vmax.y;
                else if (vb.min.y < vmin.y) shift.y = vb.min.y - vmin.y;
            }
            if (this.scroll.horizontal)
            {
                if (vb.max.x > vmax.x) shift.x = vb.max.x - vmax.x;
                else if (vb.min.x < vmin.x) shift.x = vb.min.x - vmin.x;
            }
            content.anchoredPosition -= shift;
            Canvas.ForceUpdateCanvases();
        }

        /// <summary>The cell's rect when it is fully visible in the viewport; false when scrolled (partly) out.</summary>
        public bool TryGetCellRect(int index, out RectTransform rect)
        {
            rect = null;
            if (!this.IsInitialized || index < 0 || index >= this.cells.Count) return false;

            RectTransform viewport = this.scroll.viewport ? this.scroll.viewport : (RectTransform)this.scroll.transform;
            RectTransform cell = this.cells[index];
            if (!cell || !cell.gameObject.activeInHierarchy) return false;

            Bounds b = RelativeBounds(viewport, cell);
            Rect v = viewport.rect;
            const float tolerance = 1f;
            if (b.min.x < v.xMin - tolerance || b.max.x > v.xMax + tolerance) return false;
            if (b.min.y < v.yMin - tolerance || b.max.y > v.yMax + tolerance) return false;

            rect = cell;
            return true;
        }

        private static readonly Vector3[] s_corners = new Vector3[4];

        /// <summary>Luna has no RectTransformUtility.CalculateRelativeRectTransformBounds: the cell's corners in viewport space.</summary>
        private static Bounds RelativeBounds(RectTransform space, RectTransform child)
        {
            child.GetWorldCorners(s_corners);
            Vector3 min = new Vector3(float.MaxValue, float.MaxValue, float.MaxValue);
            Vector3 max = new Vector3(float.MinValue, float.MinValue, float.MinValue);
            for (int i = 0; i < 4; i++)
            {
                Vector3 p = space.InverseTransformPoint(s_corners[i]);
                min = Vector3.Min(min, p);
                max = Vector3.Max(max, p);
            }
            Bounds b = new Bounds(min, Vector3.zero);
            b.Encapsulate(max);
            return b;
        }
    }
}
