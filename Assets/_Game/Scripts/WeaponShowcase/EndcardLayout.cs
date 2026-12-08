using UnityEngine;

[ExecuteAlways]
public sealed class EndcardLayout : MonoBehaviour
{
    public RectTransform logo;
    public RectTransform title;
    public RectTransform play;

    Vector2 previousSize;
    Rect previousSafe;

    void OnEnable()
    {
        previousSize = Vector2.zero;
        LateUpdate();
    }

    void LateUpdate()
    {
        if (!logo || !title || !play) return;
        var size = ((RectTransform)transform).rect.size;
        if (size.x <= 0f || size.y <= 0f) return;
        Rect safe = new Rect(0f, 0f, 1f, 1f);
        Rect pixels = Screen.safeArea;
        if (Application.isPlaying && pixels.width > 0 && pixels.height > 0 && Screen.width > 0 && Screen.height > 0)
            safe = new Rect(pixels.x / Screen.width, pixels.y / Screen.height,
                pixels.width / Screen.width, pixels.height / Screen.height);
        if (size == previousSize && safe == previousSafe) return;
        previousSize = size;
        previousSafe = safe;

        Vector2 area = Vector2.Scale(size, safe.size);
        Vector2 origin = Vector2.Scale(size, safe.position);
        bool wide = area.x > area.y;
        float icon = wide ? Mathf.Min(area.x * .30f, area.y * .56f)
                          : Mathf.Min(area.x * .48f, area.y * .28f);
        float button = Mathf.Min(area.x * (wide ? .32f : .57f), area.y * .58f);
        Position(logo, origin, area, wide ? .22f : .5f, wide ? .5f : .72f, Vector2.one * icon);
        Position(title, origin, area, wide ? .695f : .5f, wide ? .65f : .45f,
            Vector2.Scale(area, wide ? new Vector2(.54f, .37f) : new Vector2(.9f, .22f)));
        Position(play, origin, area, wide ? .695f : .5f, wide ? .29f : .22f,
            new Vector2(button, button * .31f));
    }

    static void Position(RectTransform rect, Vector2 origin, Vector2 area, float x, float y, Vector2 size)
    {
        rect.anchorMin = rect.anchorMax = Vector2.zero;
        rect.pivot = new Vector2(.5f, .5f);
        rect.sizeDelta = size;
        rect.anchoredPosition = origin + new Vector2(area.x * x, area.y * y);
    }
}
