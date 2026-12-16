using System.Collections.Generic;
using UnityEngine;

// Kiểu đánh của quái, phỏng theo 99Night: vuốt, vươn tay tóm xé, nhảy cắn, sét lan, tơ nhện, tiếng thét, châm lửa.
public enum AttackStyle { None, Claw, Grab, GrabGold, Lunge, Bolt, Web, Screech, Ignite, Zombie }

// Hình + sát thương của các chiêu không phải đấm thường. Vẽ bằng đoạn SpriteRenderer (không LineRenderer) để chạy được trên Luna.
public class PowerFx
{
    public const int SfxGrab = 0, SfxTear = 1, SfxZap = 2, SfxBite = 3, SfxBurn = 4;
    const float SideShare = 0.35f;   // sát thương lên mục tiêu phụ của chiêu diện rộng

    enum Kind { Slash, Grab, Bolt, Web, Fire }

    class Fx
    {
        public Kind kind;
        public Unit from, to;
        public float age, dur, dmg, tick, phase;
        public bool gold;
        public Color tint;
        public Vector3 at;
        public float dir;
        public Vector3[] pts;
    }

    readonly GameFlow flow;
    readonly MorphFx fx;
    readonly Transform root;
    readonly Sprite dot;
    readonly List<Fx> list = new List<Fx>();
    readonly List<SpriteRenderer> segs = new List<SpriteRenderer>();
    readonly List<Unit> hits = new List<Unit>();
    int used;

    static readonly Color Silk = new Color(0.95f, 0.96f, 1f);
    static readonly Color Gold = new Color(1f, 0.81f, 0.23f);

    public PowerFx(GameFlow flow, MorphFx fx, Sprite dot)
    {
        this.flow = flow;
        this.fx = fx;
        this.dot = dot;
        root = new GameObject("PowerFx").transform;
    }

    // Tầm đánh. Giữ ngắn vừa đủ để quái vẫn phải tiến qua thùng nổ.
    public static float Range(AttackStyle s)
    {
        switch (s)
        {
            case AttackStyle.Claw: return 1.6f;
            case AttackStyle.Grab: return 2.6f;
            case AttackStyle.GrabGold: return 3f;
            case AttackStyle.Lunge: return 3.2f;
            case AttackStyle.Bolt: return 3.6f;
            case AttackStyle.Web: return 3.4f;
            case AttackStyle.Screech: return 2.8f;
            case AttackStyle.Ignite: return 1.6f;
            default: return 1.3f;
        }
    }

    // Hồi chiêu; sát thương mỗi đòn = sát thương/giây gốc x hồi chiêu nên tổng sức mạnh không đổi.
    public static float Cooldown(AttackStyle s)
    {
        switch (s)
        {
            case AttackStyle.Claw: return 0.9f;
            case AttackStyle.Grab: return 1.8f;
            case AttackStyle.GrabGold: return 1.4f;
            case AttackStyle.Lunge: return 1.5f;
            case AttackStyle.Bolt: return 1.5f;
            case AttackStyle.Web: return 1.9f;
            case AttackStyle.Screech: return 1.8f;
            case AttackStyle.Ignite: return 1.4f;
            default: return 0.8f;
        }
    }

    public void Clear()
    {
        list.Clear();
        HideUnused(0);
    }

    Fx Add(Kind k, Unit from, Unit to, float dur, float dmg, Color tint)
    {
        var f = new Fx();
        f.kind = k;
        f.from = from;
        f.to = to;
        f.dur = dur;
        f.dmg = dmg;
        f.tint = tint;
        f.phase = Random.value * 6f;
        list.Add(f);
        return f;
    }

    // main đứng đầu, sau đó là các địch khác trong tầm, gần trước.
    void Collect(Unit from, Unit main, float range, int max)
    {
        hits.Clear();
        hits.Add(main);
        List<Unit> all = flow.Units;
        while (hits.Count < max)
        {
            Unit best = null;
            float bd = range;
            for (int i = 0; i < all.Count; i++)
            {
                Unit u = all[i];
                if (!u.alive || u.team == from.team || hits.Contains(u)) continue;
                float d = Mathf.Abs(u.transform.position.x - from.transform.position.x);
                if (d <= bd) { bd = d; best = u; }
            }
            if (best == null) return;
            hits.Add(best);
        }
    }

    bool Busy(Unit to, Kind k)
    {
        for (int i = 0; i < list.Count; i++)
            if (list[i].to == to && list[i].kind == k) return true;
        return false;
    }

    public void Cast(Unit from, Unit target, AttackStyle s, float dmg, Color tint)
    {
        Vector3 c = from.Chest;
        if (s == AttackStyle.Grab || s == AttackStyle.GrabGold)
        {
            bool gold = s == AttackStyle.GrabGold;
            Collect(from, target, Range(s) + 0.8f, gold ? 4 : 3);
            for (int i = 0; i < hits.Count; i++)
            {
                if (i > 0 && Busy(hits[i], Kind.Grab)) continue;
                Fx f = Add(Kind.Grab, from, hits[i], gold ? 0.55f : 0.8f, i == 0 ? dmg : dmg * SideShare, tint);
                f.gold = gold;
            }
            fx.ShockRing(c, gold ? 3f : 2.2f, MorphFx.Fade(tint, 0.8f), 0.25f);
            flow.PlayPower(SfxGrab);
        }
        else if (s == AttackStyle.Bolt)
        {
            Collect(from, target, Range(s) + 2.5f, 3);
            Vector3 p = from.transform.position + new Vector3(0f, from.Height * 0.95f, 0f);
            fx.ShockRing(p, 1.6f, MorphFx.Fade(tint, 0.9f), 0.2f);
            for (int i = 0; i < hits.Count; i++)
            {
                Unit u = hits[i];
                Vector3 q = u.Chest;
                Fx f = Add(Kind.Bolt, from, null, 0.28f, 0f, tint);
                f.pts = Jagged(p, q);
                Sparks(q, 8, 5f, tint);
                u.TakeHit(i == 0 ? dmg : dmg * SideShare, Dir(from, u));
                p = q;
            }
            fx.Flash(0.14f);
            fx.ShakeRequest = Mathf.Max(fx.ShakeRequest, 0.12f);
            flow.PlayPower(SfxZap);
        }
        else if (s == AttackStyle.Web)
        {
            Collect(from, target, Range(s) + 0.8f, 3);
            for (int i = 0; i < hits.Count; i++)
            {
                if (Busy(hits[i], Kind.Web)) { if (i == 0) hits[i].TakeHit(dmg, Dir(from, hits[i])); continue; }
                Add(Kind.Web, from, hits[i], 1.5f, i == 0 ? dmg : dmg * SideShare, tint);
            }
            fx.ShockRing(from.head.transform.position, 1.3f, MorphFx.Fade(tint, 0.8f), 0.2f);
            flow.PlayPower(SfxGrab);
        }
        else if (s == AttackStyle.Screech)
        {
            Collect(from, target, Range(s) + 0.9f, 6);
            Vector3 p = Vector3.Lerp(c, from.head.transform.position, 0.6f);
            float r = Range(s) + 0.9f;
            fx.ShockRing(p, r * 2f, MorphFx.Fade(tint, 0.9f), 0.45f);
            fx.ShockRing(p, r * 1.4f, new Color(1f, 1f, 1f, 0.75f), 0.32f);
            fx.ShockRing(p, r * 0.8f, MorphFx.Fade(tint, 0.85f), 0.2f);
            Sparks(p, 10, 7f, tint);
            for (int i = 0; i < hits.Count; i++)
            {
                hits[i].TakeHit(i == 0 ? dmg : dmg * SideShare, Dir(from, hits[i]));
                if (!hits[i].stationary) hits[i].Push(Dir(from, hits[i]) * 2.2f);
            }
            fx.ShakeRequest = Mathf.Max(fx.ShakeRequest, 0.16f);
            flow.PlayPower(SfxZap);
        }
        else if (s == AttackStyle.Ignite)
        {
            Collect(from, target, Range(s) + 0.7f, 3);
            for (int i = 0; i < hits.Count; i++)
            {
                float d = i == 0 ? dmg : dmg * SideShare;
                hits[i].TakeHit(d * 0.4f, Dir(from, hits[i]));
                if (hits[i].alive) Add(Kind.Fire, from, hits[i], 1.2f, d * 0.6f, tint);
            }
            fx.ShockRing(c, 2.2f, MorphFx.Fade(tint, 0.8f), 0.25f);
            flow.PlayPower(SfxBurn);
        }
    }

    static float Dir(Unit a, Unit b)
    {
        return b.transform.position.x >= a.transform.position.x ? 1f : -1f;
    }

    // 3 vệt vuốt chéo qua người (Hollow); zombie chỉ để lại tia máu.
    public void Claw(Unit from, Unit to, Color tint)
    {
        Fx f = Add(Kind.Slash, from, null, 0.22f, 0f, tint);
        f.at = to.Chest;
        f.dir = Dir(from, to);
        Sparks(f.at, 6, 4f, tint);
    }

    public void Bite(Unit from, Unit to, Color tint, bool big)
    {
        Vector3 at = to.Chest + new Vector3(0f, to.Height * 0.15f, 0f);
        if (big)
        {
            fx.ShockRing(at, 1.3f, new Color(1f, 1f, 1f, 0.9f), 0.16f);
            fx.ShockRing(at, 2.4f, MorphFx.Fade(tint, 0.8f), 0.25f);
            fx.ShakeRequest = Mathf.Max(fx.ShakeRequest, 0.14f);
            flow.PlayPower(SfxBite);
        }
        Sparks(at, big ? 12 : 5, big ? 6f : 4f, new Color(0.85f, 0.1f, 0.1f));
    }

    void Sparks(Vector3 at, int n, float speed, Color c)
    {
        for (int i = 0; i < n; i++)
        {
            Vector2 v = Random.insideUnitCircle * speed;
            fx.Spawn(at, new Vector3(v.x, v.y + 1f, 0f), Random.Range(0.25f, 0.45f), Random.Range(0.08f, 0.15f), i % 2 == 0 ? Color.white : c, 7f);
        }
    }

    static Vector3[] Jagged(Vector3 a, Vector3 b)
    {
        int n = Mathf.Clamp(Mathf.RoundToInt(Vector3.Distance(a, b) / 0.55f), 5, 14);
        var p = new Vector3[n + 1];
        Vector3 d = (b - a).normalized;
        Vector3 across = new Vector3(-d.y, d.x, 0f);
        for (int i = 0; i <= n; i++)
        {
            p[i] = Vector3.Lerp(a, b, i / (float)n);
            if (i > 0 && i < n) p[i] += across * Random.Range(-0.32f, 0.32f);
        }
        return p;
    }

    public void Tick(float dt)
    {
        used = 0;
        for (int i = list.Count - 1; i >= 0; i--)
        {
            Fx f = list[i];
            f.age += dt;
            bool keep = true;
            if (f.kind == Kind.Slash) keep = DrawSlash(f);
            else if (f.kind == Kind.Bolt) keep = DrawBolt(f);
            else if (f.kind == Kind.Grab) keep = TickGrab(f, dt);
            else if (f.kind == Kind.Web) keep = TickWeb(f, dt);
            else if (f.kind == Kind.Fire) keep = TickFire(f, dt);
            if (!keep && i < list.Count) list.RemoveAt(i);
        }
        HideUnused(used);
    }

    bool DrawSlash(Fx f)
    {
        float a = 1f - f.age / f.dur;
        if (a <= 0f) return false;
        Vector3 along = new Vector3(0.55f * f.dir, -0.85f, 0f).normalized;
        Vector3 across = new Vector3(-along.y, along.x, 0f);
        for (int i = -1; i <= 1; i++)
        {
            Vector3 mid = f.at + across * (i * 0.24f);
            Vector3 p0 = mid - along * 0.65f, p1 = mid + across * 0.08f, p2 = mid + along * 0.65f;
            Seg(p0, p1, 0.18f, MorphFx.Fade(f.tint, 0.55f * a), 905);
            Seg(p1, p2, 0.18f, MorphFx.Fade(f.tint, 0.55f * a), 905);
            Seg(p0, p1, 0.07f, new Color(1f, 1f, 1f, a), 906);
            Seg(p1, p2, 0.07f, new Color(1f, 1f, 1f, a), 906);
        }
        return true;
    }

    bool DrawBolt(Fx f)
    {
        float a = 1f - f.age / f.dur;
        if (a <= 0f) return false;
        for (int i = 0; i + 1 < f.pts.Length; i++)
        {
            Seg(f.pts[i], f.pts[i + 1], 0.24f, MorphFx.Fade(f.tint, 0.5f * a), 905);
            Seg(f.pts[i], f.pts[i + 1], 0.08f, new Color(1f, 1f, 1f, a), 906);
        }
        return true;
    }

    static bool Lost(Fx f)
    {
        return !f.from.alive || !f.to.alive || !f.to.gameObject.activeSelf;
    }

    // Cánh tay vươn tới, kéo mục tiêu lại gần, lắc rồi xé.
    bool TickGrab(Fx f, float dt)
    {
        if (Lost(f) || !flow.battle) return false;
        float reach = Mathf.Clamp01(f.age / 0.14f);
        Vector3 a = f.from.shoulderFront.position;
        Vector3 tip = Vector3.Lerp(a, f.to.Chest, reach);
        float k = Mathf.Clamp01(f.age / f.dur);
        if (reach >= 1f)
        {
            f.to.Stun(0.08f);
            float side = Dir(f.from, f.to);
            f.to.Pull(f.from.transform.position.x + side * 1.4f, (f.gold ? 5f : 3f) * dt);
            if (Random.value < (f.gold ? 0.6f : 0.35f))
                fx.Spawn(tip, new Vector3(Random.Range(-2f, 2f), Random.Range(0f, 3f), 0f), 0.3f, 0.1f, f.gold ? Gold : f.tint, 4f);
        }
        Vector3 d = tip - a;
        Vector3 dir = d.sqrMagnitude > 0.0001f ? d.normalized : Vector3.right;
        Vector3 across = new Vector3(-dir.y, dir.x, 0f);
        float sway = 0.26f * (1f - k * 0.6f);
        Color dark = f.gold ? new Color(0.62f, 0.4f, 0.05f) : new Color(0.3f, 0.21f, 0.15f);
        Color skin = f.gold ? new Color(1f, 0.84f, 0.35f) : new Color(0.48f, 0.35f, 0.26f);
        Color nail = f.gold ? new Color(1f, 0.97f, 0.75f) : new Color(0.82f, 0.77f, 0.62f);
        float w = f.gold ? 0.22f : 0.18f;
        Vector3 prev = a;
        for (int i = 1; i <= 8; i++)
        {
            float s = i / 8f;
            Vector3 p = Vector3.Lerp(a, tip, s) + across * (Mathf.Sin(s * Mathf.PI) * Mathf.Sin(f.age * 14f + f.phase + s * 5f) * sway);
            Seg(prev, p, w, dark, 900);
            Seg(prev, p, w * 0.5f, skin, 901);
            prev = p;
        }
        for (int i = -1; i <= 1; i++)
            Seg(tip - dir * 0.05f, tip + dir * 0.26f + across * (i * 0.15f), 0.07f, nail, 902);

        if (f.age < f.dur) return true;
        f.to.TakeHit(f.dmg, Dir(f.from, f.to));
        Vector3 at = f.to.Chest;
        Sparks(at, f.gold ? 12 : 8, 6f, f.gold ? Gold : new Color(0.85f, 0.1f, 0.1f));
        fx.ShockRing(at, f.gold ? 2.8f : 2f, MorphFx.Fade(f.tint, 0.85f), 0.25f);
        fx.ShakeRequest = Mathf.Max(fx.ShakeRequest, 0.12f);
        flow.PlayPower(SfxTear);
        return false;
    }

    // Tơ bắn ra, quấn mục tiêu; nọc ăn dần.
    bool TickWeb(Fx f, float dt)
    {
        if (Lost(f) || !flow.battle) return false;
        Vector3 a = f.from.head.transform.position;
        Vector3 b = f.to.Chest;
        float fly = Mathf.Clamp01(f.age / 0.15f);
        float fade = 1f - Mathf.Clamp01((f.age - 0.6f) / 0.25f);
        if (fade > 0f)
        {
            Vector3 tip = Vector3.Lerp(a, b, fly);
            Vector3 mid = (a + tip) * 0.5f - new Vector3(0f, 0.12f, 0f);
            Seg(a, mid, 0.06f, MorphFx.Fade(Silk, 0.95f * fade), 905);
            Seg(mid, tip, 0.06f, MorphFx.Fade(Silk, 0.95f * fade), 905);
        }
        if (fly < 1f) return true;
        if (f.age < 0.75f) f.to.Stun(0.08f);
        float h = f.to.Height, w = h * 0.24f;
        Vector3 o = f.to.rig.position;
        Color c = MorphFx.Fade(Silk, 0.85f * Mathf.Clamp01((f.dur - f.age) / 0.25f));
        for (int i = 0; i < 5; i++)
        {
            float y = h * (0.12f + 0.17f * i), t = (i % 2 == 0 ? 1f : -1f) * h * 0.05f;
            Seg(o + new Vector3(-w, y - t, 0f), o + new Vector3(w, y + t, 0f), 0.05f, c, 903);
        }
        Seg(o + new Vector3(-w, h * 0.85f, 0f), o + new Vector3(w, h * 0.1f, 0f), 0.05f, c, 903);
        Seg(o + new Vector3(w, h * 0.85f, 0f), o + new Vector3(-w, h * 0.1f, 0f), 0.05f, c, 903);
        return Dot(f, dt, 0.15f);
    }

    bool TickFire(Fx f, float dt)
    {
        if (!f.to.alive || !f.to.gameObject.activeSelf || !flow.battle) return false;
        Vector3 o = f.to.rig.position;
        float h = f.to.Height;
        f.phase += dt * 34f;
        while (f.phase >= 1f)
        {
            f.phase -= 1f;
            Vector3 p = o + new Vector3(Random.Range(-0.16f, 0.16f) * h, Random.Range(0.1f, 0.85f) * h, 0f);
            fx.Spawn(p, new Vector3(Random.Range(-0.4f, 0.4f), Random.Range(1.5f, 3f), 0f), Random.Range(0.25f, 0.5f), Random.Range(0.12f, 0.24f), new Color(1f, Random.Range(0.35f, 0.85f), 0.1f), 0f);
        }
        return Dot(f, dt, 0f);
    }

    // Chia đều sát thương còn lại thành nhịp 0.25 giây.
    bool Dot(Fx f, float dt, float delay)
    {
        float span = f.dur - delay;
        f.tick += dt;
        while (f.tick >= 0.25f)
        {
            f.tick -= 0.25f;
            f.to.TakeDot(f.dmg * 0.25f / span, Dir(f.from, f.to));
            if (!f.to.alive) return false;
        }
        return f.age < f.dur;
    }

    void Seg(Vector3 a, Vector3 b, float width, Color c, int order)
    {
        if (used >= segs.Count)
        {
            var go = new GameObject("seg");
            go.transform.SetParent(root, false);
            var n = go.AddComponent<SpriteRenderer>();
            n.sprite = dot;
            segs.Add(n);
        }
        SpriteRenderer sr = segs[used++];
        Vector3 d = b - a;
        float len = Mathf.Max(0.001f, Mathf.Sqrt(d.x * d.x + d.y * d.y));
        Vector3 size = dot.bounds.size;
        sr.enabled = true;
        sr.sortingOrder = order;
        sr.color = c;
        sr.transform.position = new Vector3((a.x + b.x) * 0.5f, (a.y + b.y) * 0.5f, 0f);
        sr.transform.localRotation = Quaternion.Euler(0f, 0f, Mathf.Atan2(d.y, d.x) * Mathf.Rad2Deg);
        sr.transform.localScale = new Vector3((len + width * 0.4f) / size.x, width / size.y, 1f);
    }

    void HideUnused(int from)
    {
        for (int i = from; i < segs.Count; i++)
            if (segs[i].enabled) segs[i].enabled = false;
    }
}
