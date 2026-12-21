using System;
using System.Collections.Generic;
using UnityEngine;

// Track connectivity within each original island so decorative gaps in the art
// do not produce loose pieces before acid actually cuts a connection.
internal sealed class AcidPixelIslands
{
    public struct Region
    {
        public int x, y, width, height;
    }
    private readonly int width, height;
    private readonly int[] original, labels, queue;
    private readonly int[] kept;
    private readonly float[] best;
    private readonly List<Region> regions = new List<Region>();
    private readonly List<int> groups = new List<int>();

    public AcidPixelIslands(bool[] solid, int width)
    {
        this.width = width;
        height = solid.Length / width;
        original = new int[solid.Length];
        labels = new int[solid.Length];
        queue = new int[solid.Length];
        int count = 0;
        for (int i = 0; i < solid.Length; i++)
            if (solid[i] && original[i] == 0)
                Flood(solid, original, i, ++count);
        kept = new int[count + 1];
        best = new float[count + 1];
    }

    private int Flood(bool[] solid, int[] map, int first, int id)
    {
        int end = 1;
        queue[0] = first;
        map[first] = id;
        for (int k = 0; k < end; k++)
        {
            int i = queue[k], x = i % width, y = i / width;
            for (int row = Mathf.Max(0, y - 1); row <= Mathf.Min(height - 1, y + 1); row++)
            for (int col = Mathf.Max(0, x - 1); col <= Mathf.Min(width - 1, x + 1); col++)
            {
                int adjacent = row * width + col;
                if (!solid[adjacent] || map[adjacent] != 0) continue;
                map[adjacent] = id;
                queue[end++] = adjacent;
            }
        }
        return end;
    }

    public void FindCuts(bool[] solid, [Bridge.Ref] Vector2 anchor, Action<int, Region> detach)
    {
        Array.Clear(labels, 0, labels.Length);
        for (int i = 0; i < best.Length; i++) best[i] = float.MaxValue;
        regions.Clear();
        groups.Clear();
        for (int i = 0; i < solid.Length; i++)
        {
            if (!solid[i] || labels[i] != 0) continue;
            int id = regions.Count + 1;
            int count = Flood(solid, labels, i, id);
            int left = width, right = 0, bottom = height, top = 0;
            float distance = float.MaxValue;
            for (int k = 0; k < count; k++)
            {
                int pixel = queue[k], x = pixel % width, y = pixel / width;
                left = Mathf.Min(left, x);
                right = Mathf.Max(right, x);
                bottom = Mathf.Min(bottom, y);
                top = Mathf.Max(top, y);
                float dx = x + .5f - anchor.x, dy = y + .5f - anchor.y;
                distance = Mathf.Min(distance, dx * dx + dy * dy);
            }
            regions.Add(new Region { x = left, y = bottom, width = right - left + 1, height = top - bottom + 1 });
            int group = original[i];
            groups.Add(group);
            if (distance < best[group])
            {
                best[group] = distance;
                kept[group] = id;
            }
        }
        for (int i = 0; i < regions.Count; i++)
            if (kept[groups[i]] != i + 1) detach(i + 1, regions[i]);
    }

    public bool Contains(int id, int pixel) { return labels[pixel] == id; }
    public bool WasDetached(int pixel)
    {
        return labels[pixel] != 0 && labels[pixel] != kept[original[pixel]];
    }
}
