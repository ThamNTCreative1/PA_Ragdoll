using System.Collections.Generic;
using System.IO;
using System.Text;
using UnityEditor;
using UnityEngine;

// Dựng lại prefab PSF theo đúng khớp xương của game gốc (99Night-Playable: Resources/Reference/database.json):
// cắt từng mảnh (tay/chân trái phải riêng) và đặt vai, hông, cổ tại điểm khớp gốc.
public static class PsfRigImporter
{
    const string Res = @"E:\Gamew\PSF\99Night-Playable\Assets\Resources\";
    const string Art = "Assets/_Playable/Art/PSF/Rig/";
    const string Pre = "Assets/_Playable/Prefabs/Characters/PSF/";

    [System.Serializable] class Db { public Ty[] types; }
    [System.Serializable] class Ty { public string name; public Fr[] frames; }
    [System.Serializable] class Fr
    {
        public string image, animation;
        public int index, x, y, width, height;
        public float originX, originY;
        public bool rotated;
        public Pt[] points;
    }
    [System.Serializable] class Pt { public string name; public float x, y; }

    class Part
    {
        public Sprite sprite;
        public Vector2 pos;    // góc trên-trái, px, y xuống, gốc = góc trên-trái thân
        public Vector2 joint;
        public int w, h, top;  // top = hàng pixel đục đầu tiên
    }

    static Db db;
    static readonly Dictionary<string, Texture2D> sheets = new Dictionary<string, Texture2D>();

    [MenuItem("Tools/Playable/PSF: dựng lại prefab theo khớp gốc 99Night (ghi đè!)")]
    public static void Menu()
    {
        if (EditorUtility.DisplayDialog("Dựng lại prefab PSF", "Ghi đè dáng của toàn bộ prefab PSF (cả chỉnh tay). Tiếp tục?", "Ghi đè", "Huỷ")) Debug.Log(Run());
    }

    public static string Run()
    {
        db = JsonUtility.FromJson<Db>(File.ReadAllText(Res + "Reference/database.json"));
        var sb = new StringBuilder();
        try
        {
            // Tên prefab, skin gốc, Z = phiên bản zombie, tỉ lệ rig.
            Build(sb, "Human_AlienGreen", 8, "", 1.33f);
            Build(sb, "Human_CaroMask", 27, "", 1.33f);
            Build(sb, "Human_GreenHat", 15, "", 1.33f);
            Build(sb, "Human_PinkBat", 10, "", 1.33f);
            Build(sb, "Human_PurpleGirl", 28, "", 1.33f);
            Build(sb, "Human_VikingSkull", 18, "", 1.33f);
            Build(sb, "SCP_Arachno", 43, "", 1.75f);
            Build(sb, "SCP_DeerZombie", 0, "Z", 1.56f);
            Build(sb, "SCP_Ember", 41, "", 1.53f);
            Build(sb, "SCP_FrogZombie", 24, "Z", 1.8f);
            Build(sb, "SCP_Noctis", 39, "", 1.6f);
            Build(sb, "SCP_Mutant", 35, "", 1.9f);
            Build(sb, "Morph_Hollow", 31, "", 1.214f);
            Build(sb, "Morph_HundredHand", 32, "", 1.071f);
            Build(sb, "Morph_HollowCrawler", 33, "", 1.088f);
            Build(sb, "Morph_GoldHundredHand", 37, "", 1.151f);
        }
        finally
        {
            foreach (var t in sheets.Values) Object.DestroyImmediate(t);
            sheets.Clear();
        }
        AssetDatabase.SaveAssets();
        return sb.ToString();
    }

    static Fr Frame(string type, int skin)
    {
        foreach (var t in db.types)
        {
            if (t.name != type) continue;
            foreach (var f in t.frames)
                if (f.index == skin && (f.animation == "Animation 1" || f.animation == "NotMirrored")) return f;
        }
        throw new System.Exception("Không thấy frame " + type + " " + skin);
    }

    static Vector2 Point(Fr f, string n)
    {
        foreach (var p in f.points)
            if (p.name == n) return new Vector2(p.x * f.width, p.y * f.height);
        throw new System.Exception("Không thấy điểm " + n);
    }

    static Part Make(string prefab, string file, Fr f, Vector2 joint, bool clean)
    {
        Texture2D s;
        if (!sheets.TryGetValue(f.image, out s))
        {
            s = new Texture2D(2, 2, TextureFormat.RGBA32, false);
            s.LoadImage(File.ReadAllBytes(Res + f.image + ".png"));
            sheets[f.image] = s;
        }
        int w = f.width, h = f.height;
        var px = new Color32[w * h]; // hàng 0 = trên cùng
        for (int y = 0; y < h; y++)
            for (int x = 0; x < w; x++)
            {
                int sx = f.rotated ? f.x + h - 1 - y : f.x + x;
                int sy = f.rotated ? f.y + x : f.y + y;
                px[y * w + x] = s.GetPixel(sx, s.height - 1 - sy);
            }
        if (clean) DropSpecks(px, w, h, 60);
        int top = h;
        for (int i = 0; i < px.Length; i++)
            if (px[i].a > 10) { top = i / w; break; }

        var o = new Texture2D(w, h, TextureFormat.RGBA32, false);
        for (int y = 0; y < h; y++)
            for (int x = 0; x < w; x++) o.SetPixel(x, h - 1 - y, px[y * w + x]);
        o.Apply();
        string path = Art + prefab + "/" + file + ".png";
        Directory.CreateDirectory(Path.GetDirectoryName(path));
        File.WriteAllBytes(path, o.EncodeToPNG());
        Object.DestroyImmediate(o);
        AssetDatabase.ImportAsset(path, ImportAssetOptions.ForceSynchronousImport);
        var imp = (TextureImporter)AssetImporter.GetAtPath(path);
        imp.textureType = TextureImporterType.Sprite;
        imp.spriteImportMode = SpriteImportMode.Single;
        imp.filterMode = FilterMode.Point;
        imp.textureCompression = TextureImporterCompression.Uncompressed;
        imp.alphaIsTransparency = true;
        imp.mipmapEnabled = false;
        imp.spritePixelsPerUnit = 100f;
        imp.SaveAndReimport();

        var p = new Part();
        p.sprite = AssetDatabase.LoadAssetAtPath<Sprite>(path);
        p.joint = joint;
        p.pos = joint - new Vector2(f.originX * w, f.originY * h);
        p.w = w;
        p.h = h;
        p.top = top;
        return p;
    }

    // Bỏ các đốm rời (sao, bụi sáng) vẽ sẵn quanh thân quái.
    static void DropSpecks(Color32[] c, int w, int h, int min)
    {
        var seen = new bool[c.Length];
        var st = new Stack<int>();
        var isle = new List<int>();
        for (int s = 0; s < c.Length; s++)
        {
            if (seen[s] || c[s].a <= 10) continue;
            isle.Clear();
            st.Push(s);
            seen[s] = true;
            while (st.Count > 0)
            {
                int i = st.Pop();
                isle.Add(i);
                int x = i % w, y = i / w;
                for (int dy = -1; dy <= 1; dy++)
                    for (int dx = -1; dx <= 1; dx++)
                    {
                        int nx = x + dx, ny = y + dy;
                        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
                        int j = ny * w + nx;
                        if (seen[j] || c[j].a <= 10) continue;
                        seen[j] = true;
                        st.Push(j);
                    }
            }
            if (isle.Count >= min) continue;
            foreach (int i in isle) c[i] = new Color32(0, 0, 0, 0);
        }
    }

    static void Build(StringBuilder sb, string prefab, int skin, string z, float scale)
    {
        Fr b = Frame(z + "Body", skin);
        Part body = Make(prefab, "body", b, new Vector2(b.originX * b.width, b.originY * b.height), true);
        Part head = Make(prefab, "head", Frame(z + "Head", skin), Point(b, "Head"), false);
        Part armL = Make(prefab, "arm L", Frame(z + "Hand_Left", skin), Point(b, "HandLeft"), false);
        Part armR = Make(prefab, "arm R", Frame(z + "Hand_Right", skin), Point(b, "HandRight"), false);
        Part legL = Make(prefab, "leg L", Frame(z + "Foot_Left", skin), Point(b, "FootLeft"), false);
        Part legR = Make(prefab, "leg R", Frame(z + "Foot_Right", skin), Point(b, "FootRight"), false);

        bool quad = prefab == "Morph_HollowCrawler";
        float ox = (legL.joint.x + legR.joint.x) * 0.5f;
        float ground = Mathf.Max(legL.pos.y + legL.h, legR.pos.y + legR.h);
        float top = Mathf.Min(head.pos.y + head.top, body.pos.y + body.top);
        float height = (ground - top) / 100f * scale;

        string path = Pre + prefab + ".prefab";
        var asset = AssetDatabase.LoadAssetAtPath<GameObject>(path);
        // SCP_Mutant cũ là ảnh nguyên khối, chưa có rig -> lấy khung từ prefab Hollow.
        bool rigged = asset != null && asset.GetComponent<Unit>() != null;
        var root = PrefabUtility.LoadPrefabContents(rigged ? path : Pre + "Morph_Hollow.prefab");
        try
        {
            root.name = prefab;
            var u = root.GetComponent<Unit>();
            u.rig.localScale = new Vector3(scale, scale, 1f);
            if (quad)
            {
                // 4 chân: chân sau = hông, chân trước = vai; bên xa nằm sau thân.
                Limb(u.hipFar, u.legFar, legL, ox, ground, 1);
                Limb(u.shoulderBack, u.armBack, legR, ox, ground, 2);
                Limb(u.hipNear, u.legNear, armR, ox, ground, 7);
                Limb(u.shoulderFront, u.armFront, armL, ox, ground, 8);
            }
            else
            {
                Limb(u.hipFar, u.legFar, legL, ox, ground, 1);
                Limb(u.hipNear, u.legNear, legR, ox, ground, 4);
                Limb(u.shoulderBack, u.armBack, armL, ox, ground, 8);
                Limb(u.shoulderFront, u.armFront, armR, ox, ground, 8);
            }
            Part hand = quad ? armL : armR;
            u.hand.localPosition = new Vector3((hand.pos.x + hand.w * 0.5f - hand.joint.x) / 100f, -(hand.pos.y + hand.h * 0.89f - hand.joint.y) / 100f, 0f);
            Put(u.body, body, ox, ground, 5);
            Put(u.head, head, ox, ground, 6);
            u.hpRoot.localPosition = new Vector3(0f, height + 0.3f, 0f);
            PrefabUtility.SaveAsPrefabAsset(root, path);
        }
        finally { PrefabUtility.UnloadPrefabContents(root); }
        sb.AppendLine(prefab + " cao " + height.ToString("F2"));
    }

    static Vector3 Center(Part p, float ox, float ground)
    {
        return new Vector3((p.pos.x + p.w * 0.5f - ox) / 100f, (ground - p.pos.y - p.h * 0.5f) / 100f, 0f);
    }

    static void Limb(Transform pivot, SpriteRenderer sr, Part p, float ox, float ground, int order)
    {
        Vector3 j = new Vector3((p.joint.x - ox) / 100f, (ground - p.joint.y) / 100f, 0f);
        pivot.localPosition = j;
        pivot.localRotation = Quaternion.identity;
        pivot.localScale = Vector3.one;
        Put(sr, p, ox, ground, order);
        sr.transform.localPosition -= j;
    }

    static void Put(SpriteRenderer sr, Part p, float ox, float ground, int order)
    {
        sr.sprite = p.sprite;
        sr.flipX = false;
        sr.flipY = false;
        sr.sortingOrder = order;
        sr.transform.localRotation = Quaternion.identity;
        sr.transform.localScale = Vector3.one;
        sr.transform.localPosition = Center(p, ox, ground);
    }
}
