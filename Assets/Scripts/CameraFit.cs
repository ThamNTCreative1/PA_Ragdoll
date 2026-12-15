using UnityEngine;

// Giữ cụm nhân vật vừa khung ở cả dọc và ngang, tránh panel item bên trái.
[ExecuteAlways]
[RequireComponent(typeof(Camera))]
public class CameraFit : MonoBehaviour
{
    [SerializeField] private float groupCenterX = 0.0f;
    [SerializeField] private float groupWidth = 6.0f;
    [SerializeField] private float minHalfHeight = 3.7f;
    [SerializeField] private float groundFraction = 0.23f;
    [SerializeField] private float panelWidthRef = 450.0f;

    private Camera cam;
    private float lastAspect;

    private void OnEnable()
    {
        cam = GetComponent<Camera>();
        lastAspect = -1.0f;
        Apply();
#if UNITY_EDITOR
        // Editor capture: fit camera trước khi canvas layout (ForceUpdateCanvases)
        Canvas.willRenderCanvases += Update;
#endif
    }

#if UNITY_EDITOR
    private void OnDisable()
    {
        Canvas.willRenderCanvases -= Update;
    }
#endif

    private void Update()
    {
        if (cam != null && Mathf.Abs(cam.aspect - lastAspect) > 0.001f) Apply();
    }

    private void Apply()
    {
        if (cam == null) return;
        float aspect = cam.aspect;
        lastAspect = aspect;
        if (aspect <= 0.0f) return;
        float lastW = cam.pixelWidth;
        float lastH = cam.pixelHeight;
        if (lastW <= 0.0f || lastH <= 0.0f) return;
        float needWidth = groupWidth / 0.8f;
        float size = needWidth / (2.0f * aspect);
        if (size < minHalfHeight) size = minHalfHeight;
        cam.orthographicSize = size;

        float visW = 2.0f * size * aspect;
        float fx = 0.5f;
        if (aspect > 1.0f)
        {
            // Ngang: đẩy nhân vật sang phải panel item (tính như CanvasScaler 1080x1920, match 0.5)
            float scale = Mathf.Sqrt((lastW / 1080.0f) * (lastH / 1920.0f));
            float panelFrac = panelWidthRef * scale / lastW;
            float halfFrac = groupWidth / (2.0f * visW);
            fx = panelFrac + halfFrac + 0.02f;
            if (fx < 0.5f) fx = 0.5f;
            if (fx > 0.65f) fx = 0.65f;
        }

        float camX = groupCenterX - (fx - 0.5f) * visW;
        float camY = size - groundFraction * 2.0f * size;
        transform.position = new Vector3(camX, camY, -10.0f);
    }
}
