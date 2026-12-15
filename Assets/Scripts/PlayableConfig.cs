using UnityEngine;

// Các field Luna Playground cho UA/Creative thay nhạc nền và ảnh nền.
[DefaultExecutionOrder(-50)]
public class PlayableConfig : MonoBehaviour
{
    [LunaPlaygroundAsset("Background music", 0, "Audio")]
    [SerializeField] private AudioClip bgm;
    [LunaPlaygroundField("Music volume", 1, "Audio", false, "0 - 1")]
    [SerializeField] private float musicVolume = 0.6f;

    [LunaPlaygroundAsset("Background image", 0, "Background")]
    [SerializeField] private Sprite background;

    [SerializeField] private AudioSource musicSource;
    [SerializeField] private SpriteRenderer backgroundRenderer;
    [SerializeField] private Camera cam;

    private float lastAspect = -1.0f;
    private float lastSize = -1.0f;
    private Vector3 lastCamPos;

    private void Start()
    {
        if (cam == null) cam = Camera.main;

        if (backgroundRenderer != null && background != null)
            backgroundRenderer.sprite = background;

        if (musicSource != null && bgm != null)
        {
            float v = musicVolume;
            if (v < 0.0f) v = 0.0f;
            if (v > 1.0f) v = 1.0f;
            musicSource.clip = bgm;
            musicSource.loop = true;
            musicSource.volume = v;
            musicSource.Play();
        }
        FitBackground();
    }

    private void LateUpdate()
    {
        if (cam == null) return;
        if (Mathf.Abs(cam.aspect - lastAspect) > 0.001f || Mathf.Abs(cam.orthographicSize - lastSize) > 0.001f || cam.transform.position != lastCamPos)
            FitBackground();
    }

    // Phủ kín khung camera (kiểu "cover"), giữ tỉ lệ ảnh
    private void FitBackground()
    {
        if (cam == null || backgroundRenderer == null || backgroundRenderer.sprite == null) return;
        lastAspect = cam.aspect;
        lastSize = cam.orthographicSize;
        lastCamPos = cam.transform.position;

        float h = cam.orthographicSize * 2.0f;
        float w = h * cam.aspect;
        Vector3 size = backgroundRenderer.sprite.bounds.size;
        if (size.x <= 0.0f || size.y <= 0.0f) return;
        float k = w / size.x;
        float ky = h / size.y;
        if (ky > k) k = ky;
        Transform t = backgroundRenderer.transform;
        t.localScale = new Vector3(k, k, 1.0f);
        t.position = new Vector3(lastCamPos.x, lastCamPos.y, 10.0f);
    }
}
