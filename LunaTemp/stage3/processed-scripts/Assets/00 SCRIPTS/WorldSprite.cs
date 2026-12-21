using UnityEngine;

public static class WorldSprite
{
    // The parent holds the authored joint pivot and dimensions in art pixels.
    public static Rect LocalBounds(SpriteRenderer renderer)
    {
        Sprite sprite = renderer.sprite;
        Vector2 units = (Vector2)renderer.transform.localScale / sprite.pixelsPerUnit;
        Vector2 origin = (Vector2)renderer.transform.localPosition - Vector2.Scale(sprite.pivot, units);
        return new Rect(origin, Vector2.Scale(sprite.rect.size, units));
    }

    public static Vector3 ScreenPoint(Camera camera, [Bridge.Ref] Vector2 screen, Transform plane)
    {
        float depth = camera.WorldToScreenPoint(plane.position).z;
        return camera.ScreenToWorldPoint(new Vector3(screen.x, screen.y, depth));
    }

    public static void Fit(SpriteRenderer renderer, [Bridge.Ref] Rect bounds)
    {
        Sprite sprite = renderer.sprite;
        Vector2 size = bounds.size;
        Vector2 pixels = sprite.rect.size;
        Vector2 scale = new Vector2(size.x / pixels.x, size.y / pixels.y);
        renderer.transform.localScale = new Vector3(scale.x * sprite.pixelsPerUnit, scale.y * sprite.pixelsPerUnit, 1f);
        renderer.transform.localPosition = bounds.min + Vector2.Scale(sprite.pivot, scale);
    }

    public static SpriteRenderer Add(Transform frame, [Bridge.Ref] Rect bounds, Sprite sprite, int order, string label)
    {
        SpriteRenderer renderer = new GameObject(label).AddComponent<SpriteRenderer>();
        renderer.transform.SetParent(frame, false);
        renderer.sprite = sprite;
        renderer.sortingOrder = order;
        Fit(renderer, bounds);
        return renderer;
    }
}
