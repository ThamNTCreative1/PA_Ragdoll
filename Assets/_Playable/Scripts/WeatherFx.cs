using UnityEngine;

// Tuyết rơi nhẹ + thỉnh thoảng sấm nháy. Bông tuyết và lớp nháy được builder tạo sẵn (pool), Update chỉ di chuyển.
public class WeatherFx : MonoBehaviour
{
    public Camera cam;
    public SpriteRenderer[] flakes;
    public SpriteRenderer flash;      // phủ toàn màn hình, trắng xanh
    public AudioSource thunder;
    public float fallSpeed = 1.1f;
    public float flashMin = 6f;
    public float flashMax = 12f;

    float[] speed;
    float[] sway;
    float flashT = 9f;
    float nextFlash;

    void Start()
    {
        speed = new float[flakes.Length];
        sway = new float[flakes.Length];
        float h = cam.orthographicSize;
        float w = h * cam.aspect;
        Vector3 c = cam.transform.position;
        for (int i = 0; i < flakes.Length; i++)
        {
            speed[i] = fallSpeed * Random.Range(0.6f, 1.4f);
            sway[i] = Random.Range(0f, 6.28f);
            flakes[i].transform.position = new Vector3(c.x + Random.Range(-w, w), c.y + Random.Range(-h, h), 0f);
        }
        nextFlash = Random.Range(3f, flashMax);
        if (flash != null) flash.enabled = false;
    }

    void Update()
    {
        float dt = Time.deltaTime;
        float h = cam.orthographicSize;
        float w = h * cam.aspect;
        Vector3 c = cam.transform.position;
        for (int i = 0; i < flakes.Length; i++)
        {
            Transform tr = flakes[i].transform;
            Vector3 p = tr.position;
            sway[i] += dt * 1.5f;
            p.y -= speed[i] * dt;
            p.x += Mathf.Sin(sway[i]) * 0.3f * dt;
            if (p.y < c.y - h - 0.2f)
            {
                p.y = c.y + h + 0.2f;
                p.x = c.x + Random.Range(-w, w);
            }
            if (p.x < c.x - w - 0.3f) p.x = c.x + w;
            else if (p.x > c.x + w + 0.3f) p.x = c.x - w;
            tr.position = p;
        }

        if (flash == null) return;
        nextFlash -= dt;
        if (nextFlash <= 0f)
        {
            nextFlash = Random.Range(flashMin, flashMax);
            flashT = 0f;
            if (thunder != null && thunder.clip != null) thunder.Play();
        }
        if (flashT < 0.5f)
        {
            flashT += dt;
            // 2 nháy nhanh rồi tắt dần
            float a = flashT < 0.08f ? 0.45f : flashT < 0.14f ? 0.05f : flashT < 0.22f ? 0.35f : 0.35f * (1f - (flashT - 0.22f) / 0.28f);
            if (a < 0f) a = 0f;
            flash.enabled = a > 0f;
            flash.transform.position = new Vector3(c.x, c.y, 0f);
            flash.transform.localScale = new Vector3(w * 2.4f, h * 2.4f, 1f);
            Color col = flash.color;
            col.a = a;
            flash.color = col;
        }
        else if (flash.enabled) flash.enabled = false;
    }
}
