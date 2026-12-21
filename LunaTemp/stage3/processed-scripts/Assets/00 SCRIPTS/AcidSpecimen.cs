using UnityEngine;
using System.Collections.Generic;

public class AcidSpecimen : MonoBehaviour
{
    [System.Serializable]
    private class Part
    {
        public Transform joint;
        public Rect pixelBounds;
        public Vector4[] layerOrigins;
        public Vector2 boneOrigin;

        [System.NonSerialized] public Texture2D surface;
        [System.NonSerialized] public Sprite sprite;
        [System.NonSerialized] public Color32[] pixels, exposedTissue, exposedBone;
        [System.NonSerialized] public float[] dose, resistance;
        [System.NonSerialized] public int[] active;
        [System.NonSerialized] public int remaining, width;
        [System.NonSerialized] public BoxCollider2D[] appendageBoxes;
        [System.NonSerialized] public int[] solidPixels;
        [System.NonSerialized] public bool[] originalSolid;
        [System.NonSerialized] public bool[] solid;
        [System.NonSerialized] public AcidPixelIslands islands;
        [System.NonSerialized] public bool cutPending;
        [System.NonSerialized] public int order;
        [System.NonSerialized] public Rect coreBounds;
    }

    private sealed class Connection
    {
        public HingeJoint2D hinge;
        public Part limb, trunk;
        public int limbPixel, trunkPixel;
    }

    private readonly List<Connection> connections = new List<Connection>();
    private readonly List<Part> layers = new List<Part>();
    private JointedSpecimen motion;
    private float nextCutCheck;

    [SerializeField] private Part[] parts;
    [SerializeField] private Texture2D atlas;
    [SerializeField] private Vector2 atlasPixelSize;
    [SerializeField] private SpriteRenderer liquidArtwork;
    public Transform Liquid { get { return liquidArtwork.transform.parent; } }
    public Rect LiquidBounds { get { return WorldSprite.LocalBounds(liquidArtwork); } }
    [SerializeField] private Transform bathArrow;
    private Vector2 arrowRestPosition;
    private float arrowStartTime;
    private Texture2D bubbleTexture;
    private Sprite bubbleSprite;
    private readonly Transform[] bubbles = new Transform[28];
    private int nextBubble;
    private float ambientTimer, contactTimer;
    private Vector2 bubbleContact;
    [SerializeField] private AudioSource acidSizzle;
    private const float ErosionDurationScale = 3.5f;
    private bool sizzling;
    private int selected, remaining;
    private int initialPixelCount;
    private float timeWithoutErosion;

    public void Select(int choice)
    {
        selected = choice;

    }

    private Color32[] ReadLayer([Bridge.Ref] Vector2 origin, int width, int height)
    {
        // Playworks may resize the atlas. Map each original pixel centre into the exported region.
        float sx = atlas.width / atlasPixelSize.x;
        float sy = atlas.height / atlasPixelSize.y;
        int x0 = Mathf.FloorToInt((origin.x + .5f) * sx);
        int y0 = Mathf.FloorToInt((origin.y + .5f) * sy);
        int w = Mathf.FloorToInt((origin.x + width - .5f) * sx) - x0 + 1;
        int h = Mathf.FloorToInt((origin.y + height - .5f) * sy) - y0 + 1;
        Color[] source = atlas.GetPixels(x0, y0, w, h);
        Color32[] result = new Color32[width * height];
        for (int y = 0; y < height; y++)
        {
            int row = (Mathf.FloorToInt((origin.y + y + .5f) * sy) - y0) * w;
            for (int x = 0; x < width; x++)
                result[y * width + x] = source[row + Mathf.FloorToInt((origin.x + x + .5f) * sx) - x0];
        }
        return result;
    }

    // Use distance from the silhouette so neighbouring pixels peel away together.
    private static void SetErosionTimes(Part part, int width, int height)
    {
        float[] depth = part.resistance;
        for (int y = 0; y < height; y++)
        {
            for (int x = 0; x < width; x++)
            {
                int i = y * width + x;
                if (part.pixels[i].a == 0 && part.exposedTissue[i].a == 0 && part.exposedBone[i].a == 0) continue;
                part.active[part.remaining++] = i;
                depth[i] = x == 0 || y == 0 ? 1f : 1f + Mathf.Min(depth[i - 1], depth[i - width]);
            }
        }

        float thickest = 1f;
        for (int slot = part.remaining - 1; slot >= 0; slot--)
        {
            int i = part.active[slot];
            float inward = i % width == width - 1 || i >= width * (height - 1)
                ? 1f : 1f + Mathf.Min(depth[i + 1], depth[i + width]);
            depth[i] = Mathf.Min(depth[i], inward);
            thickest = Mathf.Max(thickest, depth[i]);
        }

        for (int slot = 0; slot < part.remaining; slot++)
        {
            int i = part.active[slot];
            float ripple = Mathf.Sin((i % width) * .13f + (i / width) * .09f);
            depth[i] = ErosionDurationScale *
                (.15f + .87f * (depth[i] - 1f) / Mathf.Max(1f, thickest - 1f) + .03f * ripple);
        }
    }

    private const int TileSize = 12;
    private const int Shark = 2;
    private Part rearTail;

    private void BuildAppendageColliders(Part part, JointedSpecimen motion)
    {
        Rect rect = part.pixelBounds;
        BoxCollider2D core = motion.BaseCollider(part.joint);
        Rect coreRect = new Rect((core.offset - core.size * .5f) * 100f, core.size * 100f);
        int width = part.width, height = part.pixels.Length / width;
        int columns = (width + TileSize - 1) / TileSize;
        int rows = (height + TileSize - 1) / TileSize;
        part.appendageBoxes = new BoxCollider2D[columns * rows];
        part.solidPixels = new int[columns * rows];
        part.originalSolid = new bool[part.pixels.Length];
        for (int by = 0; by < height; by += TileSize)
        for (int bx = 0; bx < width; bx += TileSize)
        {
            int slot = (by / TileSize) * columns + bx / TileSize;
            int left = width, bottom = height, right = 0, top = 0;
            for (int y = by; y < Mathf.Min(by + TileSize, height); y++)
            for (int x = bx; x < Mathf.Min(bx + TileSize, width); x++)
            {
                int pixel = y * width + x;
                if (!part.solid[pixel]) continue;
                float localX = rect.xMin + x, localY = rect.yMin + y;
                // The rear tail shares the torso body, but erodes independently of its core.
                if (part != rearTail && localX >= coreRect.xMin && localX + 1f <= coreRect.xMax &&
                    localY >= coreRect.yMin && localY + 1f <= coreRect.yMax) continue;
                left = Mathf.Min(left, x);
                right = Mathf.Max(right, x + 1);
                bottom = Mathf.Min(bottom, y);
                top = Mathf.Max(top, y + 1);
                part.solidPixels[slot]++;
                part.originalSolid[y * width + x] = true;
            }
            if (part.solidPixels[slot] > 0)
                part.appendageBoxes[slot] = motion.AddPartCollider(core.attachedRigidbody, Rect.MinMaxRect(rect.xMin + left,
                    rect.yMin + bottom, rect.xMin + right, rect.yMin + top));
        }
    }

    public void BuildPixels(JointedSpecimen motion)
    {
        this.motion = motion;
        arrowRestPosition = bathArrow.localPosition;
        arrowStartTime = Time.time;
        if (selected == Shark)
        {
            foreach (Part part in parts)
                if (motion.IsTorso(part.joint)) rearTail = new Part { joint = part.joint, pixelBounds = part.pixelBounds };
            Part[] layers = new Part[parts.Length + 1];
            layers[0] = rearTail;
            System.Array.Copy(parts, 0, layers, 1, parts.Length);
            parts = layers;
        }
        for (int n = 0; n < parts.Length; n++)
        {
            Part p = parts[n];
            Rect rect = p.pixelBounds;
            int w = Mathf.RoundToInt(rect.width), h = Mathf.RoundToInt(rect.height);
            p.width = w;
            // Two padded tail frames occupy the bottom row of the acid atlas.
            Vector4 origins = p == rearTail ? new Vector4(2, 2, 212, 2) : p.layerOrigins[selected];
            p.pixels = ReadLayer(new Vector2(origins.x, origins.y), w, h);
            p.exposedTissue = ReadLayer(new Vector2(origins.z, origins.w), w, h);
            p.exposedBone = p == rearTail ? new Color32[w * h] : ReadLayer(p.boneOrigin, w, h);
            p.active = new int[w * h];
            p.dose = new float[w * h];
            p.resistance = new float[w * h];
            SetErosionTimes(p, w, h);
            remaining += p.remaining;
            p.solid = new bool[w * h];
            for (int i = 0; i < p.remaining; i++) p.solid[p.active[i]] = true;
            BuildAppendageColliders(p, motion);
            p.order = 50 + n;
            AddLayer(p, p == rearTail ? "Shark tail" : "Acid pixels");
        }
        BindConnections();
        initialPixelCount = remaining;
        bubbleTexture = new Texture2D(11, 11, TextureFormat.RGBA32, false);
        bubbleTexture.filterMode = FilterMode.Point;
        Color32[] dots = new Color32[121];
        for (int y = -5; y <= 5; y++)
        for (int x = -5; x <= 5; x++)
        {
            int distance = x * x + y * y;
            if (distance > 26) continue;
            Color32 tint = distance >= 16 ? new Color32(132, 231, 59, 230) : new Color32(84, 182, 38, 90);
            if (x < 0 && y > 0 && distance >= 9 && distance <= 21) tint = new Color32(231, 255, 173, 245);
            dots[(y + 5) * 11 + x + 5] = tint;
        }
        bubbleTexture.SetPixels32(dots);
        bubbleTexture.Apply(false, false);
        bubbleSprite = Sprite.Create(bubbleTexture, new Rect(0, 0, 11, 11), Vector2.one * .5f, 11f, 0, SpriteMeshType.FullRect);
        for (int i = 0; i < bubbles.Length; i++)
        {
            SpriteRenderer bubble = new GameObject("Acid bubble").AddComponent<SpriteRenderer>();
            bubble.sprite = bubbleSprite;
            bubble.sortingOrder = 82;
            bubbles[i] = bubble.transform;
            bubble.transform.SetParent(Liquid, false);
            bubble.gameObject.SetActive(false);
        }
        Rect bath = LiquidBounds;
        for (int i = 0; i < 6; i++)
            SpawnBubble(Random.Range(bath.xMin, bath.xMax), Random.Range(bath.yMin, bath.yMax));
    }

    private void AddLayer(Part p, string label)
    {
        Rect rect = p.pixelBounds;
        int w = p.width, h = p.pixels.Length / w;
        p.islands = new AcidPixelIslands(p.solid, w);
        var core = motion.BaseCollider(p.joint);
        p.coreBounds = new Rect((core.offset - core.size * .5f) * 100f, core.size * 100f);
        p.surface = new Texture2D(w, h, TextureFormat.RGBA32, false);
        p.surface.filterMode = FilterMode.Point;
        p.surface.wrapMode = TextureWrapMode.Clamp;
        p.surface.SetPixels32(p.pixels);
        p.surface.Apply(false, false);
        p.sprite = Sprite.Create(p.surface, new Rect(0, 0, w, h), new Vector2(-rect.xMin / w, -rect.yMin / h), 1f, 0, SpriteMeshType.FullRect);
        WorldSprite.Add(p.joint, rect, p.sprite, p.order, label);
        layers.Add(p);
    }

    // Atlas pivots can lie in transparent padding. Bind each hinge to the
    // closest actual material on each side before any pixels are removed.
    private static int NearestPixel(Part p, [Bridge.Ref] Vector2 local)
    {
        Vector2 target = local - p.pixelBounds.min;
        int closest = -1;
        float best = float.MaxValue;
        for (int i = 0; i < p.solid.Length; i++)
        {
            if (!p.solid[i]) continue;
            Vector2 delta = new Vector2(i % p.width + .5f, i / p.width + .5f) - target;
            if (delta.sqrMagnitude >= best) continue;
            closest = i;
            best = delta.sqrMagnitude;
        }
        return closest;
    }

    private void BindConnections()
    {
        Part trunk = null;
        foreach (Part p in parts)
            if (p != rearTail && motion.IsTorso(p.joint)) trunk = p;
        foreach (Part p in parts)
        {
            if (p == trunk || p == rearTail) continue;
            var hinge = motion.BaseCollider(p.joint).GetComponent<HingeJoint2D>();
            connections.Add(new Connection { hinge = hinge, limb = p, trunk = trunk,
                limbPixel = NearestPixel(p, hinge.anchor * 100f),
                trunkPixel = NearestPixel(trunk, hinge.connectedAnchor * 100f) });
        }
    }

    private static void RemoveAppendagePixel(Part p, int i)
    {
        if (p.originalSolid == null || !p.originalSolid[i]) return;
        p.originalSolid[i] = false;
        int tile = (i / p.width / TileSize) * ((p.width + TileSize - 1) / TileSize) + i % p.width / TileSize;
        if (--p.solidPixels[tile] == 0) p.appendageBoxes[tile].enabled = false;
    }

    private void Detach(Part p, int id, [Bridge.Ref] AcidPixelIslands.Region region)
    {
        Vector2 size = new Vector2(region.width, region.height);
        Vector2 center = p.pixelBounds.min + new Vector2(region.x, region.y) + size * .5f;
        int n = region.width * region.height;
        var fragment = new Part { width = region.width, order = p.order,
            joint = motion.DetachFragment(p.joint, center, size), pixelBounds = new Rect(-size * .5f, size),
            pixels = new Color32[n], exposedTissue = new Color32[n], exposedBone = new Color32[n],
            dose = new float[n], resistance = new float[n], solid = new bool[n], active = new int[n] };
        for (int y = 0; y < region.height; y++)
        for (int x = 0; x < region.width; x++)
        {
            int i = (y + region.y) * p.width + x + region.x;
            if (!p.islands.Contains(id, i)) continue;
            int j = y * region.width + x;
            fragment.solid[j] = true;
            fragment.pixels[j] = p.pixels[i];
            fragment.exposedTissue[j] = p.exposedTissue[i];
            fragment.exposedBone[j] = p.exposedBone[i];
            fragment.dose[j] = p.dose[i];
            fragment.resistance[j] = p.resistance[i];
            if (p.dose[i] < p.resistance[i]) fragment.active[fragment.remaining++] = j;
            p.solid[i] = false;
            p.pixels[i] = new Color32();
            RemoveAppendagePixel(p, i);
        }
        AddLayer(fragment, "Detached pixels");
        Vector2 grab;
        if (motion.TryGetGrabPoint(p.joint, out grab))
        {
            Vector2 pixel = grab - p.pixelBounds.min;
            int x = Mathf.FloorToInt(pixel.x), y = Mathf.FloorToInt(pixel.y);
            if (x >= region.x && x < region.x + region.width && y >= region.y && y < region.y + region.height &&
                p.islands.Contains(id, y * p.width + x))
                motion.TransferGrip(fragment.joint, grab - center);
        }
        foreach (Connection link in connections)
        {
            if (!link.hinge.enabled || link.trunk != p || link.trunkPixel < 0 || !p.islands.Contains(id, link.trunkPixel)) continue;
            // The distal limb stays attached if its socket moved with this piece.
            Vector2 offset = link.hinge.connectedAnchor - center / 100f;
            link.hinge.connectedBody = motion.BaseCollider(fragment.joint).attachedRigidbody;
            link.hinge.connectedAnchor = offset;
            link.trunkPixel = (link.trunkPixel / p.width - region.y) * region.width + link.trunkPixel % p.width - region.x;
            link.trunk = fragment;
        }
    }

    private void CheckCut(Part p)
    {
        p.cutPending = false;
        int before = layers.Count;
        Vector2 anchor = -p.pixelBounds.min;
        foreach (Connection link in connections)
            if (link.limb == p && link.hinge.enabled && link.limbPixel >= 0)
                anchor = new Vector2(link.limbPixel % p.width + .5f, link.limbPixel / p.width + .5f);
        p.islands.FindCuts(p.solid, anchor, (id, region) => Detach(p, id, region));
        if (before != layers.Count)
        {
            for (int slot = p.remaining - 1; slot >= 0; slot--)
                if (p.islands.WasDetached(p.active[slot]))
                    p.active[slot] = p.active[--p.remaining];
            p.surface.SetPixels32(p.pixels);
            p.surface.Apply(false, false);
        }
        if (p != rearTail) FitRemainingCollider(p);
        foreach (Connection link in connections)
        {
            if (!link.hinge.enabled) continue;
            if ((link.limb == p && !ContactIntact(p, link.limbPixel)) ||
                (link.trunk == p && !ContactIntact(p, link.trunkPixel)))
                link.hinge.enabled = false;
        }
    }

    private static bool ContactIntact(Part p, int pixel)
    {
        if (pixel < 0) return false;
        int x = pixel % p.width, y = pixel / p.width;
        for (int row = Mathf.Max(0, y - 2); row <= Mathf.Min(p.solid.Length / p.width - 1, y + 2); row++)
        for (int col = Mathf.Max(0, x - 2); col <= Mathf.Min(p.width - 1, x + 2); col++)
            if (p.solid[row * p.width + col]) return true;
        return false;
    }

    private void FitRemainingCollider(Part p)
    {
        Vector2 min = p.coreBounds.max, max = p.coreBounds.min;
        for (int i = 0; i < p.solid.Length; i++)
        {
            if (!p.solid[i]) continue;
            Vector2 corner = p.pixelBounds.min + new Vector2(i % p.width, i / p.width);
            if (!p.coreBounds.Contains(corner + Vector2.one * .5f)) continue;
            min = Vector2.Min(min, corner);
            max = Vector2.Max(max, corner + Vector2.one);
        }
        BoxCollider2D collider = motion.BaseCollider(p.joint);
        collider.enabled = max.x > min.x && max.y > min.y;
        if (!collider.enabled) return;
        collider.size = (max - min) / 100f;
        collider.offset = (min + max) / 200f;
    }

    private void SpawnBubble(float x, float y)
    {
        Transform bubble = bubbles[nextBubble];
        nextBubble = (nextBubble + 1) % bubbles.Length;
        float size = Random.Range(8f, 19f);
        float radius = size * .5f;
        Rect bath = LiquidBounds;
        bubble.localScale = new Vector3(size, size, 1f);
        bubble.localPosition = new Vector2(Mathf.Clamp(x, bath.xMin + radius, bath.xMax - radius),
            Mathf.Clamp(y, bath.yMin + radius, bath.yMax - size));
        bubble.gameObject.SetActive(true);
    }

    private void Update()
    {
        if (!bubbles[0]) return;
        float phase = (Time.time - arrowStartTime) * (2f * Mathf.PI / 1.2f);
        float lift = 14f * (1f - Mathf.Cos(phase));
        bathArrow.localPosition = arrowRestPosition + Vector2.up * lift;
        Rect bath = LiquidBounds;
        float dt = Time.deltaTime;
        ambientTimer -= dt;
        if (ambientTimer <= 0f)
        {
            SpawnBubble(Random.Range(bath.xMin, bath.xMax), bath.yMin);
            ambientTimer = Random.Range(.35f, .6f);
        }
        contactTimer -= dt;
        if (sizzling && contactTimer <= 0f)
        {
            SpawnBubble(bubbleContact.x + Random.Range(-15f, 15f), bubbleContact.y);
            contactTimer = Random.Range(.09f, .16f);
        }
        for (int i = 0; i < bubbles.Length; i++)
        {
            Transform bubble = bubbles[i];
            if (!bubble.gameObject.activeSelf) continue;
            Vector2 pos = bubble.localPosition;
            float radius = bubble.localScale.x * .5f;
            pos.y += (65f + 5f * radius) * dt;
            pos.x = Mathf.Clamp(pos.x + Mathf.Sin(Time.time * 5f + i) * 12f * dt,
                bath.xMin + radius, bath.xMax - radius);
            bubble.localPosition = pos;
            if (pos.y + radius >= bath.yMax) bubble.gameObject.SetActive(false);
        }
    }

    public Transform PickPart([Bridge.Ref] Vector2 screen, Camera camera)
    {
        for (int i = layers.Count - 1; i >= 0; i--)
        {
            Part p = layers[i];
            Vector2 local = p.joint.InverseTransformPoint(WorldSprite.ScreenPoint(camera, screen, p.joint));
            Rect rect = p.pixelBounds;
            local -= rect.min;
            int x = Mathf.FloorToInt(local.x), y = Mathf.FloorToInt(local.y);
            if (x < 0 || x >= p.width || y < 0 || y >= rect.height) continue;
            int index = y * p.width + x;
            if (p.pixels[index].a > 0) return p.joint;
        }
        return null;
    }

    public bool Corrode(float dt)
    {
        bool eating = false;
        Rect bath = LiquidBounds;
        // The tank floor stops the rigidbodies. Artwork extending into the floor stays submerged.
        for (int n = 0; n < layers.Count; n++)
        {
            Part p = layers[n];
            if (p.remaining == 0) continue;
            Vector2 pivot = Liquid.InverseTransformPoint(p.joint.position);
            bool outside = pivot.x < bath.xMin || pivot.x > bath.xMax;
            if (outside && pivot.y <= bath.yMax) continue;
            float wallDistance = Mathf.Abs(pivot.x - Mathf.Clamp(pivot.x, bath.xMin, bath.xMax));
            Vector2 corner = p.pixelBounds.min + new Vector2(.5f, .5f);
            Vector2 origin = Liquid.InverseTransformPoint(p.joint.TransformPoint(corner));
            Vector2 dx = (Vector2)Liquid.InverseTransformPoint(p.joint.TransformPoint(corner + Vector2.right)) - origin;
            Vector2 dy = (Vector2)Liquid.InverseTransformPoint(p.joint.TransformPoint(corner + Vector2.up)) - origin;
            bool dirty = false;
            for (int slot = p.remaining - 1; slot >= 0; slot--)
            {
                int i = p.active[slot];
                int x = i % p.width, y = i / p.width;
                float px = origin.x + dx.x * x + dy.x * y;
                float py = origin.y + dx.y * x + dy.y * y;
                if (px < bath.xMin || px >= bath.xMax || py >= bath.yMax) continue;
                // A pixel beyond the near wall is wet only if the part reaches over the rim.
                if (outside && (pivot.y - bath.yMax) * Mathf.Abs(px - pivot.x) <
                    (pivot.y - py) * wallDistance) continue;
                if (!eating) bubbleContact = new Vector2(px, py);
                eating = true;
                float before = p.dose[i];
                p.dose[i] += dt;
                float limit = p.resistance[i];
                if (p.dose[i] >= limit)
                {
                    p.pixels[i] = p.exposedBone[i];
                    p.active[slot] = p.active[--p.remaining];
                    remaining--;
                    dirty = true;
                }
                else if (before < limit * .45f && p.dose[i] >= limit * .45f)
                {
                    p.pixels[i] = p.exposedTissue[i];
                    dirty = true;
                }
                if (p.solid[i] && p.pixels[i].a == 0 && p.exposedBone[i].a == 0 &&
                    (p.dose[i] >= limit * .45f || p.exposedTissue[i].a == 0))
                {
                    RemoveAppendagePixel(p, i);
                    p.solid[i] = false;
                    p.cutPending = true;
                }
            }
            if (dirty)
            {
                p.surface.SetPixels32(p.pixels);
                p.surface.Apply(false, false);
            }
        }
        nextCutCheck -= dt;
        if (nextCutCheck <= 0f)
        {
            nextCutCheck = .08f;
            int count = layers.Count;
            for (int n = 0; n < count; n++)
                if (layers[n].cutPending) CheckCut(layers[n]);
        }
        timeWithoutErosion = eating ? 0f : timeWithoutErosion + dt;
        // A small part can rest on the lip indefinitely. Allow the active reaction to finish first.
        bool finished = remaining == 0 || (initialPixelCount > 0 &&
            remaining <= initialPixelCount * .1f && timeWithoutErosion >= 1.1f);
        eating = eating && !finished;
        if (eating != sizzling)
        {
            if (eating) acidSizzle.Play();
            else acidSizzle.Stop();
            sizzling = eating;
        }
        return finished;
    }

    private void OnDestroy()
    {
        if (bubbleSprite) Destroy(bubbleSprite);
        if (bubbleTexture) Destroy(bubbleTexture);
        foreach (Part p in layers)
        {
            if (p.sprite) Destroy(p.sprite);
            if (p.surface) Destroy(p.surface);
        }
    }
}
