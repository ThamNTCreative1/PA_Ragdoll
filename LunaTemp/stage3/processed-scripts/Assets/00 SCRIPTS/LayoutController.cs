using UnityEngine;
using UnityEngine.UI;

public class LayoutController : MonoBehaviour
{
    [SerializeField] private RectTransform canvasRect;
    [SerializeField] private RectTransform content;
    [SerializeField] private RectTransform arena;
    [SerializeField] private RawImage background;
    private Vector2 lastSize;
    private Vector2 lastImageSize;

    private void OnEnable()
    {
        lastSize = Vector2.zero;
        FitCanvas();
    }

    private void LateUpdate()
    {
        FitCanvas();
    }

    private void FitCanvas()
    {
        Vector2 size = canvasRect.rect.size;
        if (size.x <= 0 || size.y <= 0) return;
        // Luna can replace the image data without changing the texture reference.
        Texture image = background.texture;
        Vector2 imageSize = image ? new Vector2(image.width, image.height) : Vector2.zero;
        if (size == lastSize && imageSize == lastImageSize) return;
        lastSize = size;
        lastImageSize = imageSize;
        if (imageSize.x > 0 && imageSize.y > 0)
        {
            float ratio = (size.x / size.y) / (imageSize.x / imageSize.y);
            float w = Mathf.Min(1f, ratio);
            float h = Mathf.Min(1f, 1f / ratio);
            background.uvRect = new Rect((1f - w) * .5f, (1f - h) * .5f, w, h);
        }

        // Keep the physics artwork in arena units. Both input surfaces stretch
        // across the entire viewport, including space outside the fight area.
        Vector2 frame = arena.sizeDelta;
        float scale = Mathf.Min(size.x / frame.x, size.y / frame.y);
        content.localScale = new Vector3(scale, scale, 1);
        content.sizeDelta = size / scale;
    }
}
