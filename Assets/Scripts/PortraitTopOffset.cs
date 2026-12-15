using UnityEngine;

// Màn dọc: đẩy cụm UI phía trên xuống để tránh tai thỏ (notch) iPhone X trở lên.
// Vị trí gốc lưu sẵn trong basePositions nên áp dụng nhiều lần không bị cộng dồn.
[ExecuteAlways]
public class PortraitTopOffset : MonoBehaviour
{
    [SerializeField] private RectTransform[] targets;
    [SerializeField] private Vector2[] basePositions;
    [SerializeField] private float portraitOffset = 90.0f;

    private RectTransform canvasRect;
    private int lastState = -1;

    private void OnEnable()
    {
        canvasRect = transform as RectTransform;
        lastState = -1;
        Apply();
#if UNITY_EDITOR
        Canvas.willRenderCanvases += Apply;
#endif
    }

#if UNITY_EDITOR
    private void OnDisable()
    {
        Canvas.willRenderCanvases -= Apply;
    }
#endif

    private void Update()
    {
        Apply();
    }

    private void Apply()
    {
        if (canvasRect == null || targets == null || basePositions == null) return;
        Rect r = canvasRect.rect;
        int state = r.height > r.width ? 1 : 0;
        if (state == lastState) return;
        lastState = state;
        float dy = state == 1 ? -portraitOffset : 0.0f;
        int n = targets.Length < basePositions.Length ? targets.Length : basePositions.Length;
        for (int i = 0; i < n; i++)
        {
            if (targets[i] != null) targets[i].anchoredPosition = basePositions[i] + new Vector2(0.0f, dy);
        }
    }
}
