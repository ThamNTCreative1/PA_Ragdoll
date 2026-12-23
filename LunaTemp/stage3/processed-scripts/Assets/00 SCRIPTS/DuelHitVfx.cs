using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class DuelHitVfx : MonoBehaviour
{
    [SerializeField] private RectTransform[] drops;
    [SerializeField] private RawImage[] fragments;
    private Vector2[] origins;
    private Vector2[] speeds;
    private float[] spins;
    private class Drop
    {
        public RectTransform image;
        public Vector2 velocity;
        public bool falling;
    }
    private readonly List<Drop> pool = new List<Drop>();
    private float liquidY;
    private int count;
    private int blockCount;
    private float floorY, leftEdge, rightEdge;
    private float[] angles;
    private bool[] resting;

    public void ResetArena(BoxCollider2D ground, float surfaceY)
    {
        Bounds bounds = ground.bounds;
        floorY = bounds.max.y * 100;
        leftEdge = bounds.min.x * 100;
        rightEdge = bounds.max.x * 100;
        liquidY = surfaceY;
        if (pool.Count == 0)
        {
            foreach (RectTransform drop in drops) pool.Add(new Drop { image = drop });
            origins = new Vector2[fragments.Length];
            speeds = new Vector2[fragments.Length];
            spins = new float[fragments.Length];
            angles = new float[fragments.Length];
            resting = new bool[fragments.Length];
        }
        foreach (Drop drop in pool) drop.image.gameObject.SetActive(false);
        foreach (RawImage fragment in fragments) fragment.gameObject.SetActive(false);
        count = 0;
        blockCount = 0;
        enabled = false;
    }

    public void Spray([Bridge.Ref] Vector2 point, bool heavy)
    {
        enabled = true;
        int burst = heavy ? drops.Length : drops.Length / 2;
        float offset = Random.Range(0f, 2f * Mathf.PI);
        float maxSpeed = heavy ? 440f : 310f;
        for (int i = 0; i < burst; i++)
        {
            if (count == pool.Count)
            {
                RectTransform source = drops[count % drops.Length];
                pool.Add(new Drop { image = Instantiate(source, source.parent, false) });
            }
            Drop drop = pool[count++];
            // Spread successive drops around the full circle using the golden angle.
            float angle = offset + i * 2.399963f;
            float speed = maxSpeed * Random.Range(.32f, 1f);
            drop.velocity = new Vector2(Mathf.Cos(angle), Mathf.Sin(angle)) * speed;
            drop.falling = true;
            drop.image.anchoredPosition = point * 100;
            drop.image.gameObject.SetActive(true);
        }
    }

    public const int Rows = 4;

    public static int Columns(RectTransform part)
    {
        return Mathf.Clamp(Mathf.RoundToInt(Rows * part.rect.width / part.rect.height), 1, Rows);
    }

    public void Shatter(RectTransform part, [Bridge.Ref] Vector2 position, int direction)
    {
        Image image = part.GetComponent<Image>();
        Sprite sprite = image.sprite;
        Rect rect = DuelFighter.AtlasRect(sprite);
        Texture texture = sprite.texture;
        // Keep the tiles nearly square even on the narrow arms and legs.
        int rows = Rows;
        int columns = Columns(part);
        Vector2 cell = new Vector2(part.rect.width / columns, part.rect.height / rows);
        blockCount = rows * columns;
        for (int i = 0; i < blockCount; i++)
        {
            int x = i % columns, y = i / columns;
            RawImage piece = fragments[i];
            piece.texture = texture;
            piece.uvRect = new Rect((rect.x + x * rect.width / columns) / texture.width,
                (rect.y + y * rect.height / rows) / texture.height,
                rect.width / (columns * texture.width), rect.height / (rows * texture.height));
            Vector2 offset = part.localRotation * new Vector2((x + .5f) * cell.x - part.rect.width * .5f,
                (y + .5f) * cell.y - part.rect.height * .5f);
            origins[i] = position * 100 + offset;
            speeds[i] = offset * 3 + new Vector2(direction * (i % 3 * 76 - 10), 125 + i % 5 * 22);
            spins[i] = (i % 2 == 0 ? 1 : -1) * (170 + 19 * i);
            angles[i] = part.localEulerAngles.z;
            resting[i] = false;
            piece.rectTransform.sizeDelta = cell;
            piece.rectTransform.localScale = Vector3.one;
            piece.rectTransform.localRotation = part.localRotation;
            piece.rectTransform.anchoredPosition = origins[i];
            piece.gameObject.SetActive(true);
        }
    }

    private void FixedUpdate()
    {
        float dt = Time.fixedDeltaTime;
        bool moving = false;
        for (int i = 0; i < count; i++)
        {
            Drop drop = pool[i];
            if (!drop.falling) continue;
            RectTransform image = drop.image;
            Vector2 previous = image.anchoredPosition;
            drop.velocity.y -= 1080 * dt;
            Vector2 next = previous + drop.velocity * dt;
            float top = floorY + image.sizeDelta.y * .5f;
            if (drop.velocity.y < 0 && next.y <= top && previous.y >= floorY &&
                next.x >= leftEdge && next.x <= rightEdge)
            {
                next.y = top;
                drop.falling = false;
            }
            else if (next.y <= liquidY)
            {
                drop.falling = false;
                image.gameObject.SetActive(false);
            }
            else moving = true;
            image.anchoredPosition = next;
        }
        for (int i = 0; i < blockCount; i++)
        {
            if (resting[i]) continue;
            moving = true;
            RectTransform tile = fragments[i].rectTransform;
            Vector2 v = speeds[i];
            v.y -= 1080 * dt;
            Vector2 p = origins[i] + v * dt;
            angles[i] += spins[i] * dt;
            float radians = angles[i] * Mathf.Deg2Rad;
            float halfHeight = .5f * (Mathf.Abs(Mathf.Sin(radians)) * tile.sizeDelta.x +
                Mathf.Abs(Mathf.Cos(radians)) * tile.sizeDelta.y);
            if (p.x >= leftEdge && p.x <= rightEdge && origins[i].y >= floorY &&
                v.y < 0 && p.y <= floorY + halfHeight)
            {
                p.y = floorY + halfHeight;
                if (v.y < -135)
                {
                    v.y *= -.25f;
                    v.x *= .56f;
                    spins[i] *= .55f;
                }
                else
                {
                    angles[i] = Mathf.Round(angles[i] / 90) * 90;
                    p.y = floorY + .5f * (Mathf.Abs(Mathf.Sin(angles[i] * Mathf.Deg2Rad)) > .5f ?
                        tile.sizeDelta.x : tile.sizeDelta.y);
                    resting[i] = true;
                }
            }
            origins[i] = p;
            speeds[i] = v;
            tile.anchoredPosition = p;
            tile.localRotation = Quaternion.Euler(0, 0, angles[i]);
        }
        if (!moving) enabled = false;
    }
}
