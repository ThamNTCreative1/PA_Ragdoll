using UnityEngine;

// Hiệu ứng biến hình khi tiêm serum: quầng sáng + vết nứt sáng + tia lửa trong lúc tích tụ,
// rồi vòng xung kích + chớp trắng + sao bắn ra khi quái hiện hình. Chỉ dùng SpriteRenderer (chạy được trên Luna).
public class MorphFx
{
    const int Cracks = 5;
    const int Segs = 3;      // số đoạn mỗi vết nứt
    const int MaxBits = 160;
    const int MaxRings = 18;

    class Bit
    {
        public SpriteRenderer sr;
        public bool on;
        public Vector3 pos, vel;
        public float age, life, size, gravity;
        public Color col;
    }

    class Ring
    {
        public SpriteRenderer sr;
        public bool on;
        public float age, life, to;
        public Color col;
    }

    class Slot
    {
        public Unit unit;        // null = đang rảnh
        public Color tint;
        public int rings;
        public float carry;
        public float height;
        public SpriteRenderer halo, aura;
        public SpriteRenderer[] glow = new SpriteRenderer[Cracks * Segs];
        public SpriteRenderer[] core = new SpriteRenderer[Cracks * Segs];
        public Vector2[] pts = new Vector2[Cracks * (Segs + 1)];
    }

    readonly Transform root;
    readonly Sprite ringSprite, glowSprite, dotSprite;
    readonly Bit[] bits = new Bit[MaxBits];
    readonly Ring[] rings = new Ring[MaxRings];
    readonly Slot[] slots;
    readonly SpriteRenderer flash;
    int nextBit, nextRing;
    float flashA;

    // Rung camera do GameFlow đọc mỗi frame (0 = không rung).
    public float ShakeRequest;

    public MorphFx(Sprite ring, Sprite glow, Sprite dot, int maxUnits)
    {
        ringSprite = ring;
        glowSprite = glow;
        dotSprite = dot;
        root = new GameObject("MorphFx").transform;
        for (int i = 0; i < MaxBits; i++)
        {
            bits[i] = new Bit();
            bits[i].sr = NewSR(dotSprite, 952);
        }
        for (int i = 0; i < MaxRings; i++)
        {
            rings[i] = new Ring();
            rings[i].sr = NewSR(ringSprite, 950);
        }
        slots = new Slot[maxUnits];
        flash = NewSR(dotSprite, 955);
    }

    SpriteRenderer NewSR(Sprite s, int order)
    {
        var go = new GameObject("fx");
        go.transform.SetParent(root, false);
        var sr = go.AddComponent<SpriteRenderer>();
        sr.sprite = s;
        sr.sortingOrder = order;
        sr.enabled = false;
        return sr;
    }

    public static Color Fade(Color c, float a)
    {
        return new Color(c.r, c.g, c.b, a);
    }

    // Phóng sprite sao cho bề ngang/dọc đúng w x h đơn vị world.
    static void Size(SpriteRenderer sr, float w, float h)
    {
        Vector3 b = sr.sprite.bounds.size;
        sr.transform.localScale = new Vector3(w / b.x, h / b.y, 1f);
    }

    public void Begin(Unit u, Color tint)
    {
        Slot s = null;
        for (int i = 0; i < slots.Length; i++)
        {
            if (slots[i] == null) slots[i] = NewSlot();
            if (slots[i].unit == null) { s = slots[i]; break; }
        }
        if (s == null) return;
        s.unit = u;
        s.tint = tint;
        s.rings = 0;
        s.carry = 0f;
        s.height = u.Height;

        s.halo.sortingOrder = u.orderBase;
        s.aura.sortingOrder = u.orderBase + 9;
        for (int i = 0; i < s.core.Length; i++)
        {
            s.glow[i].sortingOrder = u.orderBase + 10;
            s.core[i].sortingOrder = u.orderBase + 11;
        }
        // 3 vết nứt ở thân, 2 vết ở đầu; mỗi vết là đường gấp khúc ngẫu nhiên.
        for (int c = 0; c < Cracks; c++)
        {
            bool onHead = c >= 3;
            float len = s.height * (onHead ? 0.16f : 0.26f);
            float ang = Random.Range(0f, Mathf.PI * 2f);
            Vector2 p = new Vector2(Random.Range(-0.05f, 0.05f), (onHead ? 0.78f : 0.42f) + Random.Range(-0.04f, 0.04f)) * s.height;
            int b = c * (Segs + 1);
            s.pts[b] = p;
            for (int k = 1; k <= Segs; k++)
            {
                ang += Random.Range(-0.65f, 0.65f);
                p += new Vector2(Mathf.Cos(ang), Mathf.Sin(ang)) * (len / Segs) * Random.Range(0.7f, 1.3f);
                s.pts[b + k] = p;
            }
        }

        Vector3 at = Center(s);
        ShockRing(at, 1.8f, Fade(tint, 0.85f), 0.3f);
        for (int i = 0; i < 10; i++)
        {
            Vector2 d = Random.insideUnitCircle * 4f;
            Spawn(at, new Vector3(d.x, d.y + 2f, 0f), Random.Range(0.3f, 0.5f), 0.1f, i % 2 == 0 ? Color.white : tint, 6f);
        }
    }

    Slot NewSlot()
    {
        var s = new Slot();
        s.halo = NewSR(glowSprite, 0);
        s.aura = NewSR(glowSprite, 0);
        for (int i = 0; i < s.core.Length; i++)
        {
            s.glow[i] = NewSR(dotSprite, 0);
            s.core[i] = NewSR(dotSprite, 0);
        }
        return s;
    }

    static Vector3 Center(Slot s)
    {
        return s.unit.rig.position + new Vector3(0f, s.height * 0.5f, 0f);
    }

    // Quái hiện hình: nổ vòng xung kích, chớp trắng, sao + tia lửa.
    public void Burst(Unit u, Color tint)
    {
        for (int i = 0; i < slots.Length; i++)
            if (slots[i] != null && slots[i].unit == u) Release(slots[i]);

        Vector3 at = u.transform.position + new Vector3(0f, u.Height * 0.5f, 0f);
        ShockRing(at, 7f, Fade(tint, 0.9f), 0.5f);
        ShockRing(at, 4.2f, new Color(1f, 1f, 1f, 0.9f), 0.3f);
        for (int i = 0; i < 22; i++)
        {
            float a = Random.Range(0f, Mathf.PI * 2f);
            float v = Random.Range(3f, 8f);
            Spawn(at, new Vector3(Mathf.Cos(a) * v, Mathf.Sin(a) * v + 1f, 0f), Random.Range(0.4f, 0.8f), Random.Range(0.14f, 0.26f), i % 3 == 0 ? Color.white : tint, 9f);
        }
        for (int i = 0; i < 10; i++)
        {
            Vector2 o = Random.insideUnitCircle * 0.8f;
            Spawn(at + new Vector3(o.x, o.y, 0f), new Vector3(Random.Range(-1f, 1f), Random.Range(2f, 5f), 0f), Random.Range(0.5f, 0.9f), 0.13f, i % 3 == 0 ? Color.white : tint, 2f);
        }
        flashA = 0.6f;
        ShakeRequest = Mathf.Max(ShakeRequest, 0.35f);
    }

    void Release(Slot s)
    {
        s.unit = null;
        s.halo.enabled = false;
        s.aura.enabled = false;
        for (int i = 0; i < s.core.Length; i++)
        {
            s.core[i].enabled = false;
            s.glow[i].enabled = false;
        }
    }

    public void Flash(float a)
    {
        flashA = Mathf.Max(flashA, a);
    }

    public void ShockRing(Vector3 at, float diameter, Color c, float life)
    {
        Ring r = rings[nextRing];
        nextRing = (nextRing + 1) % MaxRings;
        r.on = true;
        r.age = 0f;
        r.life = life;
        r.to = diameter;
        r.col = c;
        r.sr.transform.position = at;
        Size(r.sr, 0.3f, 0.3f);
        r.sr.color = c;
        r.sr.enabled = true;
    }

    public void Spawn(Vector3 at, Vector3 vel, float life, float size, Color c, float gravity)
    {
        Bit b = bits[nextBit];
        nextBit = (nextBit + 1) % MaxBits;
        b.on = true;
        b.pos = at;
        b.vel = vel;
        b.age = 0f;
        b.life = life;
        b.size = size;
        b.col = c;
        b.gravity = gravity;
        b.sr.transform.position = at;
        b.sr.transform.localRotation = Quaternion.Euler(0f, 0f, 45f);
        Size(b.sr, size, size);
        b.sr.color = c;
        b.sr.enabled = true;
    }

    // Gọi sau khi các Unit đã cập nhật (LateUpdate) để nứt sáng bám đúng thân đang rung.
    public void Tick(float dt, Camera cam)
    {
        for (int i = 0; i < slots.Length; i++)
            if (slots[i] != null && slots[i].unit != null) TickSlot(slots[i], dt);

        for (int i = 0; i < MaxRings; i++)
        {
            Ring r = rings[i];
            if (!r.on) continue;
            r.age += dt;
            float k = Mathf.Clamp01(r.age / r.life);
            float d = Mathf.Lerp(0.3f, r.to, 1f - (1f - k) * (1f - k));
            Size(r.sr, d, d);
            r.sr.color = Fade(r.col, r.col.a * (1f - k));
            if (k >= 1f) { r.on = false; r.sr.enabled = false; }
        }

        for (int i = 0; i < MaxBits; i++)
        {
            Bit b = bits[i];
            if (!b.on) continue;
            b.age += dt;
            float k = Mathf.Clamp01(b.age / b.life);
            b.vel.y -= b.gravity * dt;
            b.pos += b.vel * dt;
            b.sr.transform.position = b.pos;
            float sz = Mathf.Max(0.001f, b.size * (1f - k * 0.7f));
            Size(b.sr, sz, sz);
            b.sr.color = Fade(b.col, 1f - k * k);
            if (k >= 1f) { b.on = false; b.sr.enabled = false; }
        }

        if (flashA > 0f)
        {
            flashA = Mathf.MoveTowards(flashA, 0f, dt * 2.4f);
            flash.enabled = flashA > 0f;
            flash.color = new Color(1f, 1f, 1f, flashA);
            Vector3 cp = cam.transform.position;
            flash.transform.position = new Vector3(cp.x, cp.y, 0f);
            float h = cam.orthographicSize * 2.4f;
            Size(flash, h * Mathf.Max(1f, cam.aspect), h);
        }
    }

    void TickSlot(Slot s, float dt)
    {
        if (!s.unit.Morphing || !s.unit.gameObject.activeSelf)
        {
            Release(s);
            return;
        }
        float t = s.unit.MorphK;
        float pulse = s.unit.MorphPulse;
        Vector3 c = Center(s);
        Vector3 foot = s.unit.rig.position;

        // Quầng sáng dưới chân + hào quang quanh thân.
        float w = s.height * (0.75f + 0.35f * t + 0.1f * pulse);
        s.halo.enabled = true;
        s.halo.transform.position = new Vector3(foot.x, s.unit.transform.position.y, 0f);
        Size(s.halo, w * 1.5f, w * 0.5f);
        s.halo.color = Fade(s.tint, 0.35f + 0.45f * pulse);
        s.aura.enabled = true;
        s.aura.transform.position = c;
        Size(s.aura, s.height * (0.9f + 0.5f * t), s.height * (1.3f + 0.4f * t));
        s.aura.color = Fade(Color.Lerp(s.tint, Color.white, t * t * 0.7f), Mathf.Lerp(0.1f, 0.75f, t * t) * (0.7f + 0.3f * pulse));

        // Vết nứt lan dần từ gốc ra ngọn.
        float reach = Mathf.Clamp01((t - 0.1f) / 0.7f) * Segs;
        Color coreCol = Color.Lerp(s.tint, Color.white, 0.65f);
        for (int k = 0; k < Cracks; k++)
        {
            int b = k * (Segs + 1);
            for (int j = 0; j < Segs; j++)
            {
                int idx = k * Segs + j;
                float part = Mathf.Clamp01(reach - j);
                bool on = part > 0.02f;
                s.glow[idx].enabled = on;
                s.core[idx].enabled = on;
                if (!on) continue;
                Vector2 p0 = s.pts[b + j];
                Vector2 p1 = Vector2.Lerp(p0, s.pts[b + j + 1], part);
                Segment(s.glow[idx], foot, p0, p1, 0.15f + 0.07f * pulse, Fade(s.tint, 0.35f + 0.35f * pulse));
                Segment(s.core[idx], foot, p0, p1, 0.055f, coreCol);
            }
        }

        // Tia lửa bay lên, càng về cuối càng dày.
        s.carry += dt * Mathf.Lerp(16f, 52f, t);
        while (s.carry >= 1f)
        {
            s.carry -= 1f;
            Vector3 from = foot + new Vector3(Random.Range(-0.22f, 0.22f) * s.height, Random.Range(0.1f, 0.95f) * s.height, 0f);
            Spawn(from, new Vector3(Random.Range(-0.6f, 0.6f), Random.Range(1.5f, 4f), 0f), Random.Range(0.3f, 0.6f), Random.Range(0.07f, 0.13f), Random.value < 0.35f ? Color.white : s.tint, 0f);
        }

        if (s.rings == 0 && t >= 0.45f)
        {
            s.rings = 1;
            ShockRing(c, 3.4f, Fade(s.tint, 0.85f), 0.35f);
            ShakeRequest = Mathf.Max(ShakeRequest, 0.1f);
        }
        if (s.rings == 1 && t >= 0.8f)
        {
            s.rings = 2;
            ShockRing(c, 4.8f, new Color(1f, 1f, 1f, 0.8f), 0.3f);
            ShakeRequest = Mathf.Max(ShakeRequest, 0.15f);
        }
    }

    static void Segment(SpriteRenderer sr, Vector3 origin, Vector2 a, Vector2 b, float width, Color c)
    {
        Vector2 d = b - a;
        float len = Mathf.Max(0.001f, d.magnitude);
        sr.transform.position = origin + new Vector3((a.x + b.x) * 0.5f, (a.y + b.y) * 0.5f, 0f);
        sr.transform.localRotation = Quaternion.Euler(0f, 0f, Mathf.Atan2(d.y, d.x) * Mathf.Rad2Deg);
        Size(sr, len + width * 0.5f, width);
        sr.color = c;
    }
}
