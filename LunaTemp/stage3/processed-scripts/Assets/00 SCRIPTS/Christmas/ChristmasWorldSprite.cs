using UnityEngine;

// The parent holds the pose and dimensions used by the ragdoll simulation.
// Only the visual child is scaled to fit those dimensions.
public class ChristmasWorldSprite : MonoBehaviour
{
    [SerializeField] SpriteRenderer visual;
    [SerializeField] Sprite solid;
    [SerializeField] bool preserveAspect;
    Rect previousRect;
    Sprite previousSprite;
    public RectTransform rectTransform { get { return (RectTransform)transform; } }
    public Color color { get { return visual.color; } set { visual.color = value; } }
    public Sprite sprite
    {
        get { return visual.sprite; }
        set { visual.sprite = value ? value : solid; }
    }

    void LateUpdate()
    {
        Sprite current = visual.sprite;
        Rect area = rectTransform.rect;
        if (!current || (current == previousSprite && area == previousRect)) return;
        previousSprite = current;
        previousRect = area;
        Vector2 pixels = current.rect.size;
        Vector2 scale = new Vector2(area.width / pixels.x, area.height / pixels.y);
        if (preserveAspect) scale = Vector2.one * Mathf.Min(scale.x, scale.y);
        visual.transform.localPosition = area.center + Vector2.Scale(current.pivot - pixels * .5f, scale);
        visual.transform.localScale = new Vector3(scale.x * current.pixelsPerUnit, scale.y * current.pixelsPerUnit, 1);
    }
}
