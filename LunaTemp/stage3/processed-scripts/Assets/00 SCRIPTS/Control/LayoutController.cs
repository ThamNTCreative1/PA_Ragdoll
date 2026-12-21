using UnityEngine;

public class LayoutController : MonoBehaviour
{
    [SerializeField] private Camera cam;
    [SerializeField] private RectTransform christmasFrame;
    [SerializeField] private RectTransform hud;
    [SerializeField] private float volcanoLift = 112f;
    [SerializeField] private Vector2 icicleOffset = new Vector2(-45f, 16f);
    private ChristmasGameplay gameplay;
    private RectTransform snowBackdrop;
    private RectTransform pitBackdrop;
    private Vector2 lastCanvasSize;
    private ChristmasGameplay.Step lastStep;
    private float oldRatio;
    void Start()
    {
        if (christmasFrame)
        {
            gameplay = christmasFrame.GetComponent<ChristmasGameplay>();
            snowBackdrop = (RectTransform)gameplay.snow.transform;
            pitBackdrop = (RectTransform)gameplay.pit.transform;
        }
        Fit();
    }

    void LateUpdate()
    {
        Fit();
    }
    private void Fit()
    {
        if (christmasFrame)
        {
            RectTransform parent = (RectTransform)hud.parent;
            Vector2 size = parent.rect.size;
            var step = gameplay.Current;
            if (size.x <= 0f || size.y <= 0f || (size == lastCanvasSize && step == lastStep)) return;
            lastCanvasSize = size;
            lastStep = step;
            bool landscape = size.x > size.y;
            float scale = Mathf.Min(size.x / 640f, size.y / (landscape ? 720f : 1136f));
            hud.localScale = Vector3.one * scale;
            cam.orthographicSize = size.y / scale * christmasFrame.localScale.y * .5f;
            Vector2 offset = step == ChristmasGameplay.Step.Icicle ? icicleOffset : Vector2.zero;
            offset.y += (landscape ? 42f : 0f) + (pitBackdrop.gameObject.activeSelf ? volcanoLift : 0f);
            christmasFrame.localPosition = Vector3.Scale(offset, christmasFrame.localScale);
            snowBackdrop.anchoredPosition = new Vector2(-offset.x, snowBackdrop.anchoredPosition.y);
            Vector2 view = size / scale;
            // Leave room for the frame to rotate slightly during an impact.
            Vector2 backdrop = new Vector2(Mathf.Max(1920f,view.x + view.y * .05f),
                Mathf.Max(1136f,view.y + view.x * .05f + 2f * Mathf.Abs(christmasFrame.localPosition.y / christmasFrame.localScale.y)));
            snowBackdrop.sizeDelta = pitBackdrop.sizeDelta = backdrop;
            return;
        }
        float ratio = (float)Screen.width / Screen.height;
        if (ratio == oldRatio) return;
        oldRatio = ratio;
        Vector3 camPos = cam.transform.position;
        if (ratio > 1f)
        {
            cam.orthographicSize = 3.5f;
            camPos.y = -1.5f;
            cam.transform.position = camPos;
        }
        else
        {
            cam.orthographicSize = 5f;
            camPos.y = 0f;
            cam.transform.position = camPos;
        }
    }

}
