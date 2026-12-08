using UnityEngine;
using UnityEngine.UI;

namespace _Project.Scripts.Tutorial
{
    /// <summary>
    /// Purely visual dim layer: four non-raycast strips around one screen-space hole, so the hole
    /// stays undimmed without a shader or mask. Never takes input - TutorialInputBlocker alone decides
    /// what a press reaches.
    /// </summary>
    [RequireComponent(typeof(RectTransform))]
    public sealed class TutorialDimmer : MonoBehaviour
    {
        private const int StripCount = 4;

        private readonly RectTransform[] _strips = new RectTransform[StripCount];
        private RectTransform _rect;
        private Camera _canvasCamera;
        private RectTransform _disc;
        private Texture2D _discTexture;
        private Sprite _discSprite;
        private bool _isCircular;
        private bool _hasDisc;
        private bool _isDimmed;

        public static TutorialDimmer Create(Transform parent, Color color, Camera canvasCamera, Sprite circleSprite)
        {
            GameObject root = new GameObject("Dimmer", typeof(RectTransform));
            RectTransform rect = (RectTransform)root.transform;
            rect.SetParent(parent, false);
            rect.anchorMin = Vector2.zero;
            rect.anchorMax = Vector2.one;
            rect.offsetMin = Vector2.zero;
            rect.offsetMax = Vector2.zero;

            TutorialDimmer dimmer = root.AddComponent<TutorialDimmer>();
            dimmer._rect = rect;
            dimmer._canvasCamera = canvasCamera;

            for (int i = 0; i < StripCount; i++)
            {
                GameObject strip = new GameObject($"Strip{i}", typeof(RectTransform), typeof(Image));
                RectTransform stripRect = (RectTransform)strip.transform;
                stripRect.SetParent(rect, false);
                stripRect.anchorMin = Vector2.zero;
                stripRect.anchorMax = Vector2.zero;
                stripRect.pivot = Vector2.zero;

                Image image = strip.GetComponent<Image>();
                image.color = color;
                image.raycastTarget = false;
                dimmer._strips[i] = stripRect;
            }

            dimmer.CreateDisc(rect, color, circleSprite);
            dimmer.SetDimmed(false);
            return dimmer;
        }

        /// <summary>Makes the undimmed cutout the ellipse inscribed in the hole rect. Takes effect on the next SetHole.</summary>
        public void SetCircular(bool isCircular)
        {
            this._isCircular = isCircular;
        }

        /// <summary>Turns the dim on or off. Off hides every strip; on with no hole yet dims everything.</summary>
        public void SetDimmed(bool isDimmed)
        {
            this._isDimmed = isDimmed;
            if (!isDimmed)
            {
                this.SetStripsActive(false);
                return;
            }

            this.ClearHole();
        }

        /// <summary>Dims everything outside screenHole (screen pixels). No-op while not dimmed.</summary>
        public void SetHole(Rect screenHole)
        {
            if (!this._isDimmed)
            {
                return;
            }

            if (!this.TryToLocal(screenHole.min, out Vector2 localMin) ||
                !this.TryToLocal(screenHole.max, out Vector2 localMax))
            {
                this.ClearHole();
                return;
            }

            Rect bounds = this._rect.rect;
            float left = Mathf.Clamp(localMin.x - bounds.xMin, 0f, bounds.width);
            float right = Mathf.Clamp(localMax.x - bounds.xMin, left, bounds.width);
            float bottom = Mathf.Clamp(localMin.y - bounds.yMin, 0f, bounds.height);
            float top = Mathf.Clamp(localMax.y - bounds.yMin, bottom, bounds.height);

            this.Place(0, 0f, 0f, bounds.width, bottom);
            this.Place(1, 0f, top, bounds.width, bounds.height - top);
            this.Place(2, 0f, bottom, left, top - bottom);
            this.Place(3, right, bottom, bounds.width - right, top - bottom);
            this.PlaceDisc(localMin - bounds.min, localMax - localMin);
        }

        /// <summary>Dims the whole screen. No-op while not dimmed.</summary>
        public void ClearHole()
        {
            if (!this._isDimmed)
            {
                return;
            }

            Rect bounds = this._rect.rect;
            this.Place(0, 0f, 0f, bounds.width, bounds.height);
            for (int i = 1; i < StripCount; i++)
            {
                this._strips[i].gameObject.SetActive(false);
            }

            this._disc.gameObject.SetActive(false);
        }

        private bool TryToLocal(Vector2 screenPoint, out Vector2 local)
        {
            return RectTransformUtility.ScreenPointToLocalPointInRectangle(
                this._rect, screenPoint, this._canvasCamera, out local);
        }

        private void Place(int index, float x, float y, float width, float height)
        {
            RectTransform strip = this._strips[index];
            strip.gameObject.SetActive(width > 0f && height > 0f);
            strip.anchoredPosition = new Vector2(x, y);
            strip.sizeDelta = new Vector2(width, height);
        }

        private void SetStripsActive(bool isActive)
        {
            this._disc.gameObject.SetActive(false);
            for (int i = 0; i < StripCount; i++)
            {
                this._strips[i].gameObject.SetActive(isActive);
            }
        }

        private void OnDestroy()
        {
            if (this._discSprite)
            {
                Destroy(this._discSprite);
            }

            if (this._discTexture)
            {
                Destroy(this._discTexture);
            }
        }

        // The disc is the circle sprite with its alpha inverted - opaque outside the circle, clear inside -
        // stretched over the hole rect, so the four strips (which cover the rest of the screen) plus the
        // disc leave a round cutout. Built once per dimmer. The source texture must be Read/Write enabled.
        private void CreateDisc(RectTransform parent, Color color, Sprite circleSprite)
        {
            if (!circleSprite || !circleSprite.texture || !circleSprite.texture.isReadable)
            {
                Debug.LogError("TutorialDimmer: the hole circle sprite is missing or not Read/Write enabled; circular holes fall back to a rectangle.");
                this._disc = (RectTransform)new GameObject("Disc", typeof(RectTransform)).transform;
                this._disc.SetParent(parent, false);
                this._disc.gameObject.SetActive(false);
                this._hasDisc = false;
                return;
            }

            Texture2D source = circleSprite.texture;
            Color32[] pixels = source.GetPixels32();
            for (int i = 0; i < pixels.Length; i++)
            {
                pixels[i].a = (byte)(255 - pixels[i].a);
            }

            this._discTexture = new Texture2D(source.width, source.height, TextureFormat.RGBA32, false)
            {
                wrapMode = TextureWrapMode.Clamp,
                filterMode = FilterMode.Bilinear,
            };
            this._discTexture.SetPixels32(pixels);
            this._discTexture.Apply(false, true);
            this._discSprite = Sprite.Create(
                this._discTexture,
                new Rect(0f, 0f, source.width, source.height),
                new Vector2(0.5f, 0.5f));
            this._hasDisc = true;

            GameObject disc = new GameObject("Disc", typeof(RectTransform), typeof(Image));
            this._disc = (RectTransform)disc.transform;
            this._disc.SetParent(parent, false);
            this._disc.anchorMin = Vector2.zero;
            this._disc.anchorMax = Vector2.zero;
            this._disc.pivot = Vector2.zero;

            Image image = disc.GetComponent<Image>();
            image.sprite = this._discSprite;
            image.color = color;
            image.raycastTarget = false;
            disc.SetActive(false);
        }

        private void PlaceDisc(Vector2 position, Vector2 size)
        {
            bool isVisible = this._isCircular && this._hasDisc && size.x > 0f && size.y > 0f;
            this._disc.gameObject.SetActive(isVisible);
            if (!isVisible)
            {
                return;
            }

            this._disc.anchoredPosition = position;
            this._disc.sizeDelta = size;
        }
    }
}
