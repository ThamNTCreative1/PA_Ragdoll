using UnityEngine;
using UnityEngine.UI;

public class DuelPools : MonoBehaviour
{
    [SerializeField] private RectTransform acid, lava;
    [SerializeField] private Sprite[] acidFrames, lavaFrames;
    [SerializeField] private Image[] acidTiles, lavaTiles, spray;
    [SerializeField] private RawImage[] acidDepth, lavaDepth;
    [SerializeField] private AudioSource sound;
    [SerializeField] private AudioClip fizz, burn;
    [SerializeField] private AudioClip splash, bodyBreak;
    private Chunk[] motion;
    private float[] life;
    private Vector2[] velocity;
    private float clock, tick, soundDelay, immersion;
    private int frame, cursor;

    private void OnEnable()
    {
        motion = new Chunk[chunks.Length];
        life = new float[spray.Length];
        velocity = new Vector2[spray.Length];
        clock = tick = soundDelay = immersion = 0;
        frame = -1;
    }

    private void OnDisable()
    {
        for (int i = 0; i < count; i++)
        {
            chunks[i].gameObject.SetActive(false);
            chunks[i].texture = null;
        }
        count = 0;
        for (int i = 0; i < surfaces.Length; i++)
        {
            if (surfaces[i] != null) Destroy(surfaces[i].texture);
            surfaces[i] = null;
        }
        foreach (Image drop in spray) drop.gameObject.SetActive(false);
    }

    private void Update()
    {
        float dt = Time.deltaTime;
        clock += dt;
        int next = (int)(clock * 5) % 3;
        if (frame != next)
        {
            frame = next;
            foreach (Image tile in acidTiles) tile.sprite = acidFrames[frame];
            foreach (Image tile in lavaTiles) tile.sprite = lavaFrames[frame];
            foreach (RawImage tile in acidDepth) tile.texture = acidFrames[frame].texture;
            foreach (RawImage tile in lavaDepth) tile.texture = lavaFrames[frame].texture;
        }
        for (int i = 0; i < spray.Length; i++)
        {
            if (life[i] <= 0) continue;
            life[i] -= dt;
            Image drop = spray[i];
            if (life[i] <= 0) { drop.gameObject.SetActive(false); continue; }
            bool smoke = drop.rectTransform.sizeDelta.x >= 10;
            if (!smoke) velocity[i] += Vector2.down * (410 * dt);
            drop.rectTransform.anchoredPosition += velocity[i] * dt;
            drop.rectTransform.localScale = Vector3.one * Mathf.Clamp01(life[i] * 6);
        }
    }

    [SerializeField] private RawImage[] chunks;
    [SerializeField] private float reactionDelay = .28f;
    private readonly Surface[] surfaces = new Surface[6];
    private struct Chunk
    {
        public Vector2 position, speed;
        public float angle, spin, exposure;
        public int part, column, row;
    }
    private int count;

    public float SurfaceY { get { return acid.anchoredPosition.y + acid.rect.yMax - 10; } }

    public void Immerse(DuelFighter actor, float side)
    {
        bool acidPit = side < 0;
        RectTransform pool = acidPit ? acid : lava;
        float edge = pool.anchoredPosition.x * side - pool.rect.width * .5f;
        float surface = pool.anchoredPosition.y + pool.rect.yMax - 10;
        if (count == 0)
        {
            actor.FallIntoPit(side, edge / 100);
            for (int i = 0; i < surfaces.Length; i++)
            {
                Rigidbody2D body = actor.LivePart(i);
                if (!body) continue;
                Vector2 center = body.position * 100;
                float a = body.rotation * Mathf.Deg2Rad;
                Vector2 size = actor.Artwork(i).sizeDelta;
                float half = .5f * (Mathf.Abs(Mathf.Sin(a)) * size.x + Mathf.Abs(Mathf.Cos(a)) * size.y);
                if (side * center.x < edge || center.y - half > surface) continue;
                BreakOnEntry(actor, side);
                sound.PlayOneShot(splash, .8f);
                sound.PlayOneShot(bodyBreak, .45f);
                return;
            }
            return;
        }

        float dt = Time.fixedDeltaTime;
        immersion += dt;
        soundDelay -= dt;
        tick -= dt;
        bool react = immersion >= reactionDelay && tick <= 0;
        bool contact = false;
        for (int i = 0; i < count; i++)
        {
            RawImage tile = chunks[i];
            if (!tile.gameObject.activeSelf) continue;
            Chunk c = motion[i];
            float radius = tile.rectTransform.sizeDelta.y * .5f;
            float depth = Mathf.Clamp01((surface + radius - c.position.y) / (radius * 2));
            // Let the original sprite pieces fly apart before the liquid affects their colour.
            c.speed.y -= 1040 * dt;
            if (depth > 0 && (c.speed.y < 0 || c.exposure > 0))
            {
                c.speed.y += (acidPit ? 1210 : 1550) * depth * dt;
                c.speed *= 1 / (1 + (acidPit ? 4 : 7) * depth * dt);
                c.spin *= 1 / (1 + 3 * depth * dt);
            }
            c.position += c.speed * dt;
            c.angle += c.spin * dt;
            if (side * c.position.x < edge + radius)
            {
                c.position.x = side * (edge + radius);
                c.speed.x = side * Mathf.Abs(c.speed.x) * .45f;
            }
            tile.rectTransform.anchoredPosition = c.position;
            tile.rectTransform.localRotation = Quaternion.Euler(0, 0, c.angle);
            if (react && depth > 0)
            {
                contact = true;
                if (c.exposure == 0 || Random.value < .12f)
                    Emit(c.position.x, surface, acidPit, c.exposure == 0 ? 3 : 1);
                c.exposure += .08f;
                if (acidPit)
                {
                    if (!surfaces[c.part].Dissolve(c.column, c.row, c.exposure))
                        tile.gameObject.SetActive(false);
                }
                else
                {
                    float heat = Mathf.Clamp01(c.exposure * 1.7f);
                    tile.color = Color.Lerp(new Color(1,.62f,.24f), new Color(.21f,.105f,.065f), heat);
                }
            }
            motion[i] = c;
        }
        if (!react) return;
        tick = .08f;
        if (acidPit)
            foreach (Surface skin in surfaces) if (skin != null) skin.Upload();
        if (contact && soundDelay <= 0)
        {
            sound.PlayOneShot(acidPit ? fizz : burn, .65f);
            soundDelay = .6f;
        }
    }

    private void BreakOnEntry(DuelFighter actor, float side)
    {
        for (int i = 0; i < surfaces.Length; i++)
        {
            Rigidbody2D body = actor.LivePart(i);
            if (!body) continue;
            RectTransform art = actor.Artwork(i);
            int columns = DuelHitVfx.Columns(art);
            const int rows = DuelHitVfx.Rows;
            Vector2 cell = new Vector2(art.rect.width / columns, art.rect.height / rows);
            Surface skin = new Surface(art.GetComponent<Image>().sprite, columns);
            surfaces[i] = skin;
            Quaternion rotation = Quaternion.Euler(0, 0, body.rotation);
            for (int y = 0; y < rows; y++)
            for (int x = 0; x < columns; x++)
            {
                RawImage tile = chunks[count];
                tile.texture = skin.texture;
                tile.uvRect = new Rect((float)x / columns, (float)y / rows, 1f / columns, 1f / rows);
                tile.color = Color.white;
                Vector2 offset = rotation * new Vector2(((x + .5f) * cell.x - art.rect.width * .5f) *
                    art.localScale.x, (y + .5f) * cell.y - art.rect.height * .5f);
                Chunk c = new Chunk();
                c.column = x;
                c.row = y;
                c.part = i;
                c.position = body.position * 100 + offset;
                c.angle = body.rotation;
                c.speed = offset * 3 + new Vector2(Random.Range(-105f,105f) + side * 35,
                    Random.Range(85f,205f)) + Vector2.ClampMagnitude(body.linearVelocity * 12, 60);
                c.spin = Random.Range(170f,480f) * (count % 2 == 0 ? 1 : -1);
                tile.rectTransform.sizeDelta = cell;
                tile.rectTransform.localScale = art.localScale;
                tile.rectTransform.anchoredPosition = c.position;
                tile.rectTransform.localRotation = rotation;
                tile.gameObject.SetActive(true);
                motion[count++] = c;
            }
            actor.BreakPart(i);
        }
    }

    private void Emit(float x, float y, bool corrosive, int amount)
    {
        for (int n = 0; n < amount; n++)
        {
            int i = cursor++ % spray.Length;
            Image drop = spray[i];
            bool smoke = !corrosive && n == 0;
            drop.color = smoke ? new Color(.32f,.28f,.26f,.65f) : corrosive ?
                Color.Lerp(new Color(.46f,.78f,.12f),new Color(.75f,1,.28f),Random.value) :
                Color.Lerp(Color.yellow,new Color(1,.22f,.025f),Random.value);
            drop.rectTransform.sizeDelta = Vector2.one * (smoke ? 12 : Random.Range(3f, 6f));
            drop.rectTransform.localScale = Vector3.one;
            drop.rectTransform.anchoredPosition = new Vector2(x + Random.Range(-6f,6f), y + 3);
            velocity[i] = new Vector2(Random.Range(-65f,65f), smoke ? 54 : Random.Range(80f,160f));
            life[i] = smoke ? .7f : .4f;
            drop.gameObject.SetActive(true);
        }
    }

    // One mutable texture per body part. Each block erodes inside its own UV region.
    private sealed class Surface
    {
        public readonly Texture2D texture;
        private readonly Color[] pixels;
        private readonly int width, height, columns;
        private bool dirty;

        public Surface(Sprite sprite, int columns)
        {
            this.columns = columns;
            Rect rect = DuelFighter.AtlasRect(sprite);
            width = (int)rect.width;
            height = (int)rect.height;
            pixels = sprite.texture.GetPixels((int)rect.x, (int)rect.y, width, height);
            texture = new Texture2D(width, height, TextureFormat.RGBA32, false);
            texture.filterMode = FilterMode.Point;
            texture.wrapMode = TextureWrapMode.Clamp;
            dirty = true;
            Upload();
        }

        public bool Dissolve(int column, int row, float exposure)
        {
            int left = column * width / columns, right = (column + 1) * width / columns;
            int bottom = row * height / DuelHitVfx.Rows, top = (row + 1) * height / DuelHitVfx.Rows;
            bool visible = false;
            for (int y = bottom; y < top; y += 2)
            for (int x = left; x < right; x += 2)
            {
                int rim = Mathf.Min(Mathf.Min(x - left, right - 1 - x), Mathf.Min(y - bottom, top - 1 - y));
                bool remove = exposure > .04f + rim * .05f + Random.value * .29f;
                for (int v = y; v < y + 2 && v < top; v++)
                for (int u = x; u < x + 2 && u < right; u++)
                {
                    int pixel = v * width + u;
                    if (pixels[pixel].a <= 0) continue;
                    if (!remove) { visible = true; continue; }
                    pixels[pixel] = Color.clear;
                    dirty = true;
                }
            }
            return visible;
        }

        public void Upload()
        {
            if (!dirty) return;
            texture.SetPixels(pixels);
            texture.Apply(false);
            dirty = false;
        }
    }
}
