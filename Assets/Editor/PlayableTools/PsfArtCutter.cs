using System.Collections.Generic;
using System.IO;
using System.Text;
using UnityEditor;
using UnityEngine;

// Công cụ cắt art PSF từ sheet ngoài (không có atlas json): dò vùng pixel liền (alpha) rồi cắt PNG.
// Toạ độ trả về/nhận vào: x,y tính từ GÓC TRÊN-TRÁI của sheet.
public static class PsfArtCutter
{
    public const string Src = @"E:\Gamew\Playground+Sandbox_+Forest_1.2.0_APKPure\com.playground.sandbox.forest\_extracted\";

    static Texture2D Load(string file)
    {
        var t = new Texture2D(2, 2, TextureFormat.RGBA32, false);
        t.LoadImage(File.ReadAllBytes(Path.IsPathRooted(file) ? file : Src + file));
        return t;
    }

    // Liệt kê các vùng liền (8 hướng, alpha > 10) có diện tích >= minArea, trong khung [rx,ry,rw,rh] (rw<=0: cả sheet).
    public static string Islands(string file, int minArea, int rx = 0, int ry = 0, int rw = 0, int rh = 0)
    {
        var t = Load(file);
        int W = t.width, H = t.height;
        var px = t.GetPixels32();
        if (rw <= 0) { rx = 0; ry = 0; rw = W; rh = H; }
        var seen = new bool[W * H];
        var sb = new StringBuilder();
        sb.AppendLine(file + " " + W + "x" + H);
        var stack = new Stack<int>();
        for (int y0 = ry; y0 < ry + rh; y0++)
            for (int x0 = rx; x0 < rx + rw; x0++)
            {
                int i0 = (H - 1 - y0) * W + x0;
                if (seen[i0] || px[i0].a <= 10) continue;
                int minX = x0, maxX = x0, minY = y0, maxY = y0, area = 0;
                stack.Push(i0); seen[i0] = true;
                while (stack.Count > 0)
                {
                    int i = stack.Pop(); area++;
                    int x = i % W, y = H - 1 - i / W;
                    if (x < minX) minX = x; if (x > maxX) maxX = x;
                    if (y < minY) minY = y; if (y > maxY) maxY = y;
                    for (int dy = -1; dy <= 1; dy++)
                        for (int dx = -1; dx <= 1; dx++)
                        {
                            int nx = x + dx, ny = y + dy;
                            if (nx < rx || ny < ry || nx >= rx + rw || ny >= ry + rh) continue;
                            int j = (H - 1 - ny) * W + nx;
                            if (seen[j] || px[j].a <= 10) continue;
                            seen[j] = true; stack.Push(j);
                        }
                }
                if (area >= minArea)
                    sb.AppendLine(minX + "," + minY + "," + (maxX - minX + 1) + "," + (maxY - minY + 1) + " a" + area);
            }
        Object.DestroyImmediate(t);
        return sb.ToString();
    }

    // Cắt rect (từ trên-trái) ra PNG trong Assets, import Sprite Single, point, không nén.
    // keepOnlyLargest: chỉ giữ vùng liền lớn nhất trong rect (bỏ pixel lạc của frame bên cạnh).
    public static void Crop(string file, int x, int y, int w, int h, string assetPath, bool keepOnlyLargest = false, float ppu = 100f)
    {
        var t = Load(file);
        int H = t.height;
        var c = t.GetPixels(x, H - y - h, w, h);
        if (keepOnlyLargest) KeepLargest(c, w, h);
        var o = new Texture2D(w, h, TextureFormat.RGBA32, false);
        o.SetPixels(c); o.Apply();
        string full = Path.GetFullPath(assetPath);
        Directory.CreateDirectory(Path.GetDirectoryName(full));
        File.WriteAllBytes(full, o.EncodeToPNG());
        Object.DestroyImmediate(o); Object.DestroyImmediate(t);
        AssetDatabase.ImportAsset(assetPath, ImportAssetOptions.ForceSynchronousImport);
        var imp = (TextureImporter)AssetImporter.GetAtPath(assetPath);
        imp.textureType = TextureImporterType.Sprite;
        imp.spriteImportMode = SpriteImportMode.Single;
        imp.filterMode = FilterMode.Point;
        imp.textureCompression = TextureImporterCompression.Uncompressed;
        imp.alphaIsTransparency = true;
        imp.mipmapEnabled = false;
        imp.spritePixelsPerUnit = ppu;
        imp.SaveAndReimport();
    }

    // Ghép nhiều mảnh từ 1 sheet lên canvas W x H. parts: nhóm 6 số sx,sy,sw,sh,dx,dy (từ trên-trái); sw < 0 = lật ngang. Vẽ theo thứ tự.
    public static void Compose(string file, string assetPath, int W, int H, int[] parts, float ppu = 100f)
    {
        var t = Load(file);
        int SH = t.height;
        var o = new Color[W * H];
        for (int k = 0; k + 5 < parts.Length; k += 6)
        {
            int sx = parts[k], sy = parts[k + 1], sw = parts[k + 2], sh = parts[k + 3], dx = parts[k + 4], dy = parts[k + 5];
            bool flip = sw < 0; if (flip) sw = -sw;
            var c = t.GetPixels(sx, SH - sy - sh, sw, sh);
            for (int y = 0; y < sh; y++)
                for (int x = 0; x < sw; x++)
                {
                    var p = c[y * sw + (flip ? sw - 1 - x : x)];
                    if (p.a <= 0.04f) continue;
                    int ox = dx + x, oy = H - dy - sh + y;
                    if (ox < 0 || oy < 0 || ox >= W || oy >= H) continue;
                    o[oy * W + ox] = p;
                }
        }
        Object.DestroyImmediate(t);
        var tex = new Texture2D(W, H, TextureFormat.RGBA32, false);
        tex.SetPixels(o); tex.Apply();
        string full = Path.GetFullPath(assetPath);
        Directory.CreateDirectory(Path.GetDirectoryName(full));
        File.WriteAllBytes(full, tex.EncodeToPNG());
        Object.DestroyImmediate(tex);
        AssetDatabase.ImportAsset(assetPath, ImportAssetOptions.ForceSynchronousImport);
        var imp = (TextureImporter)AssetImporter.GetAtPath(assetPath);
        imp.textureType = TextureImporterType.Sprite;
        imp.spriteImportMode = SpriteImportMode.Single;
        imp.filterMode = FilterMode.Point;
        imp.textureCompression = TextureImporterCompression.Uncompressed;
        imp.alphaIsTransparency = true;
        imp.mipmapEnabled = false;
        imp.spritePixelsPerUnit = ppu;
        imp.SaveAndReimport();
    }

    static void KeepLargest(Color[] c, int w, int h)
    {
        var lab = new int[c.Length];
        int best = 0, bestArea = 0, id = 0;
        var st = new Stack<int>();
        for (int s = 0; s < c.Length; s++)
        {
            if (lab[s] != 0 || c[s].a <= 0.04f) continue;
            id++; int area = 0; st.Push(s); lab[s] = id;
            while (st.Count > 0)
            {
                int i = st.Pop(); area++;
                int x = i % w, y = i / w;
                for (int dy = -1; dy <= 1; dy++)
                    for (int dx = -1; dx <= 1; dx++)
                    {
                        int nx = x + dx, ny = y + dy;
                        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
                        int j = ny * w + nx;
                        if (lab[j] != 0 || c[j].a <= 0.04f) continue;
                        lab[j] = id; st.Push(j);
                    }
            }
            if (area > bestArea) { bestArea = area; best = id; }
        }
        for (int i = 0; i < c.Length; i++) if (lab[i] != best) c[i] = new Color(0, 0, 0, 0);
    }
}
