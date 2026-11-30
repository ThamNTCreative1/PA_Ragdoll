using System;
using System.Collections.Generic;
using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;

// RSNM_V06 art for SSP_V10 (user 2026-11-26 "thay asset art bằng asset RSNM").
// Sheets copied with their metas (sprite names kept) to 01 RESOURCES/RSNM/Sprites: TILE / bg (PPU 48 = 1 block),
// other (PPU 64, props), bodypart (PPU 50 = RSNM rigs x2).
// Tools/SSP/RSNM: Build Men       - Man_<creature> prefabs from rsnm_rigs.json (RSNM rig geometry x2, normal + zombie sprites).
// Tools/SSP/RSNM: Reskin Open Scene - swaps the scene's tile / prop / potion sprites to RSNM and refits the prop colliders.
public static class SSPRsnmArt
{
    const string Dir = "Assets/01 RESOURCES/RSNM/Sprites/";
    const string JsonPath = "Assets/01 RESOURCES/RSNM/rsnm_rigs.json";
    const string PrefabDir = "Assets/02 PREFABS/Men";
    const float K = 2f;               // RSNM rig units -> ours (bodypart PPU 100 -> 50)
    const float PartMass = 1f;        // user: every part weighs the same
    const float ColliderShrink = 0.01f;

    // LunaController.CharacterSkin order.
    public static readonly string[] SkinOrder = { "man", "boy", "alien", "bat", "deer", "horn", "owl",
        "rumi", "mira", "zoey", "squidman", "squidwoman", "spiderman", "cultist", "gugugaga", "tiviman", "tungtungsathur" };

    // SSP sprite name -> RSNM sheet + sprite.
    public static readonly Dictionary<string, string[]> Map = new Dictionary<string, string[]>
    {
        { "grass", new[] { "TILE", "TILE_31" } },
        { "dirt", new[] { "TILE", "TILE_10" } },
        { "brick", new[] { "TILE", "TILE_13" } },
        { "bg_brick", new[] { "bg", "BG_13" } },
        { "lamp", new[] { "TILE", "TILE_2" } },
        { "bookshelf", new[] { "TILE", "TILE_40" } },
        { "window", new[] { "TILE", "TILE_47" } },
        { "planks", new[] { "TILE", "TILE_7" } },
        { "wood", new[] { "TILE", "TILE_6" } },
        { "log", new[] { "TILE", "TILE_12" } },
        { "pumpkin", new[] { "TILE", "TILE_46" } },
        // winter
        { "snow", new[] { "TILE", "TILE_39" } },
        { "stonebrick", new[] { "TILE", "TILE_3" } },
        { "bg_stone", new[] { "bg", "BG_3" } },
        { "birch", new[] { "TILE", "TILE_1" } },
        { "ice", new[] { "TILE", "TILE_0" } },
        { "glass", new[] { "TILE", "TILE_53" } },
        // props
        { "workbench", new[] { "other", "other_5" } },
        { "bed", new[] { "other", "bed" } },
        { "chair", new[] { "other", "other_2" } },
        { "cabinet", new[] { "other", "other_3" } },
        { "plant", new[] { "other", "other_4" } },
        { "potion", new[] { "other", "re-normal-posion" } },
    };

    static readonly Dictionary<string, Dictionary<string, Sprite>> cache = new Dictionary<string, Dictionary<string, Sprite>>();

    public static Sprite Get(string sheet, string name)
    {
        Dictionary<string, Sprite> d;
        if (!cache.TryGetValue(sheet, out d) || d.Count == 0)
        {
            d = new Dictionary<string, Sprite>();
            foreach (UnityEngine.Object o in AssetDatabase.LoadAllAssetsAtPath(Dir + sheet + ".png"))
            {
                Sprite s = o as Sprite;
                if (s) d[s.name] = s;
            }
            cache[sheet] = d;
        }
        Sprite r;
        if (!d.TryGetValue(name, out r)) throw new Exception("RSNM sprite " + sheet + "/" + name);
        return r;
    }

    // RSNM sprite for an SSP sprite name (null when there is no mapping).
    public static Sprite For(string sspName)
    {
        string[] m;
        return Map.TryGetValue(sspName, out m) ? Get(m[0], m[1]) : null;
    }

    // ---------- characters ----------
    [Serializable] class PartJ
    {
        public string name, normal, zombie, colType;
        public float[] pos, size, offset, points, anchor, connectedAnchor, limits;
        public float rot, radius;
        public int order, flipX, hasJoint, useLimits;
    }
    [Serializable] class CreatureJ { public string key, name, zombieName; public PartJ[] parts; }
    [Serializable] class Db { public CreatureJ[] creatures; }

    static readonly string[] PartNames = { "Torso", "Head", "LeftArm", "RightArm", "LeftLeg", "RightLeg" };

    [MenuItem("Tools/SSP/RSNM: Build Men")]
    public static void BuildMen()
    {
        cache.Clear();
        Db db = JsonUtility.FromJson<Db>(File.ReadAllText(JsonPath));
        Directory.CreateDirectory(PrefabDir);
        foreach (CreatureJ c in db.creatures)
        {
            GameObject root = new GameObject("Man_" + c.key);
            SspMan man = root.AddComponent<SspMan>();
            man.parts = new SspMan.Part[6];
            GameObject[] gos = new GameObject[6];
            PartJ[] data = new PartJ[6];
            for (int i = 0; i < 6; i++)
            {
                foreach (PartJ p in c.parts) if (p.name == PartNames[i]) data[i] = p;
                PartJ d = data[i];
                GameObject go = new GameObject(PartNames[i]);
                go.transform.SetParent(root.transform, false);
                go.transform.localPosition = new Vector3(d.pos[0] * K, d.pos[1] * K, 0);
                go.transform.localRotation = Quaternion.Euler(0, 0, d.rot);
                gos[i] = go;
            }
            Rigidbody2D torso = null;
            for (int i = 0; i < 6; i++)
            {
                PartJ d = data[i];
                GameObject go = gos[i];
                SpriteRenderer sr = go.AddComponent<SpriteRenderer>();
                sr.sprite = PartSprite(d.normal);
                sr.flipX = d.flipX != 0;
                Rigidbody2D rb = go.AddComponent<Rigidbody2D>();
                rb.mass = PartMass; rb.linearDamping = 0.2f; rb.angularDamping = 2f;
                rb.collisionDetectionMode = CollisionDetectionMode2D.Continuous;
                if (i == 0) torso = rb;
                Collider2D col;
                Vector2 off = new Vector2(d.offset[0] * K, d.offset[1] * K);
                if (d.colType == "poly")
                {
                    PolygonCollider2D pc2 = go.AddComponent<PolygonCollider2D>();
                    Vector2[] pts = new Vector2[d.points.Length / 2];
                    for (int k = 0; k < pts.Length; k++) pts[k] = new Vector2(d.points[2 * k] * K, d.points[2 * k + 1] * K);
                    pc2.points = pts; pc2.offset = off;
                    col = pc2;
                }
                else if (d.colType == "circle")
                {
                    CircleCollider2D cc = go.AddComponent<CircleCollider2D>(); cc.radius = d.radius * K - ColliderShrink * 0.5f; cc.offset = off; col = cc;
                }
                else
                {
                    BoxCollider2D bc = go.AddComponent<BoxCollider2D>();
                    bc.size = new Vector2(d.size[0] * K - ColliderShrink, d.size[1] * K - ColliderShrink); bc.offset = off; col = bc;
                }
                SspPartHit hit = go.AddComponent<SspPartHit>();
                SerializedObject so = new SerializedObject(hit);
                so.FindProperty("man").objectReferenceValue = man;
                so.FindProperty("index").intValue = i;
                so.ApplyModifiedPropertiesWithoutUndo();

                SspMan.Part part = new SspMan.Part();
                part.body = rb; part.col = col; part.sr = sr; part.normal = sr.sprite;
                part.zombie = string.IsNullOrEmpty(d.zombie) ? sr.sprite : PartSprite(d.zombie);
                part.sortOffset = d.order;
                man.parts[i] = part;
            }
            for (int i = 1; i < 6; i++)
            {
                PartJ d = data[i];
                if (d.hasJoint == 0) continue;
                HingeJoint2D j = gos[i].AddComponent<HingeJoint2D>();
                j.connectedBody = torso;
                j.autoConfigureConnectedAnchor = false;
                j.anchor = new Vector2(d.anchor[0] * K, d.anchor[1] * K);
                j.connectedAnchor = new Vector2(d.connectedAnchor[0] * K, d.connectedAnchor[1] * K);
                j.useLimits = d.useLimits != 0;
                JointAngleLimits2D l = new JointAngleLimits2D(); l.min = d.limits[0]; l.max = d.limits[1]; j.limits = l;
                j.enableCollision = false;
                man.parts[i].joint = j;
            }
            // Standing force points: top of the head, soles of the feet (sprite bounds in part space).
            Bounds hb = man.parts[SspMan.HEAD].sr.sprite.bounds;
            man.parts[SspMan.HEAD].forcePoint = new Vector2(hb.center.x, hb.max.y * 0.8f);
            for (int i = SspMan.LEG_L; i <= SspMan.LEG_R; i++)
            {
                Bounds lb = man.parts[i].sr.sprite.bounds;
                man.parts[i].forcePoint = new Vector2(lb.center.x, lb.min.y);
            }
            float min = 0;
            for (int i = SspMan.LEG_L; i <= SspMan.LEG_R; i++)
            {
                float y = gos[i].transform.localPosition.y + man.parts[i].sr.sprite.bounds.min.y;
                if (y < min) min = y;
            }
            man.footDepth = -min;
            SetLayer(root, 8);
            PrefabUtility.SaveAsPrefabAsset(root, PrefabDir + "/Man_" + c.key + ".prefab");
            UnityEngine.Object.DestroyImmediate(root);
        }
        AssetDatabase.SaveAssets();
        Debug.Log("[SSPRsnmArt] built " + db.creatures.Length + " RSNM men");
    }

    // Part sprite reference from rsnm_rigs.json: "bodypart_N" (RSNM sheet) or "path:<asset path>[#sprite]" (own PNG,
    // survival-sandbox-feat-ad-rotation-v2 characters copied to 01 RESOURCES/SSV2/Characters).
    static Sprite PartSprite(string r)
    {
        if (!r.StartsWith("path:")) return Get("bodypart", r);
        string path = r.Substring(5), name = null;
        int h = path.IndexOf('#');
        if (h >= 0) { name = path.Substring(h + 1); path = path.Substring(0, h); }
        foreach (UnityEngine.Object o in AssetDatabase.LoadAllAssetsAtPath(path))
        {
            Sprite s = o as Sprite;
            if (s && (name == null || s.name == name)) return s;
        }
        throw new Exception("part sprite " + r);
    }

    public static SspMan Man(string key) { return AssetDatabase.LoadAssetAtPath<SspMan>(PrefabDir + "/Man_" + key + ".prefab"); }

    static void SetLayer(GameObject go, int layer)
    {
        go.layer = layer;
        foreach (Transform t in go.transform) SetLayer(t.gameObject, layer);
    }

    // ---------- scene ----------
    [MenuItem("Tools/SSP/RSNM: Reskin Open Scene")]
    public static void ReskinScene()
    {
        cache.Clear();
        GameObject game = GameObject.Find("GAME");
        int swapped = 0;
        // Props: keep their bottom on the same surface and refit the colliders to the new art.
        Transform props = game.transform.Find("Props");
        foreach (Transform p in props)
        {
            SpriteRenderer sr = p.GetComponent<SpriteRenderer>();
            if (!sr || !sr.sprite) continue;
            Sprite ns = For(sr.sprite.name);
            if (!ns) continue;
            float bottom = sr.bounds.min.y;
            string kind = sr.sprite.name;
            sr.sprite = ns;
            swapped++;
            if (kind == "workbench") FitWorkbench(p.gameObject, sr);
            else if (kind == "potion") FitPotion(p.gameObject, sr);
            else if (kind == "bed" || kind == "chair" || kind == "cabinet" || kind == "plant")
            {
                Vector2 s = ns.bounds.size;
                BoxCollider2D bc = p.GetComponent<BoxCollider2D>();
                if (kind == "bed") { float h = s.y * 0.62f; bc.size = new Vector2(s.x, h) - Vector2.one * ColliderShrink; bc.offset = new Vector2(0, ns.bounds.min.y + h / 2); }
                else if (kind == "chair") { bc.size = new Vector2(s.x * 0.8f, s.y) - Vector2.one * ColliderShrink; bc.offset = ns.bounds.center; }
                else if (kind == "plant") { bc.size = new Vector2(s.x * 0.6f, s.y) - Vector2.one * ColliderShrink; bc.offset = ns.bounds.center; }
                else { bc.size = s - Vector2.one * ColliderShrink; bc.offset = ns.bounds.center; }
            }
            // put the new art back on the surface it stood on
            p.position += new Vector3(0, bottom - sr.bounds.min.y, 0);
        }
        // Everything else under GAME (tiles, winter twins, pumpkin ice children): plain sprite swap (same 1-block size).
        foreach (SpriteRenderer sr in game.GetComponentsInChildren<SpriteRenderer>(true))
        {
            if (!sr.sprite) continue;
            if (sr.transform.parent == props) continue;
            if (sr.GetComponentInParent<SspMan>(true)) continue;
            Sprite ns = For(sr.sprite.name);
            if (!ns) continue;
            sr.sprite = ns;
            swapped++;
        }
        EditorSceneManager.MarkSceneDirty(EditorSceneManager.GetActiveScene());
        EditorSceneManager.SaveScene(EditorSceneManager.GetActiveScene());
        Debug.Log("[SSPRsnmArt] reskinned " + swapped + " sprites");
    }

    // RSNM workbench (other_5, 154x100 px): tool board rows 0-42, table top rows 43-54, legs at x 9-20 / 133-144 down to the floor.
    static void FitWorkbench(GameObject wb, SpriteRenderer sr)
    {
        foreach (BoxCollider2D b in wb.GetComponents<BoxCollider2D>()) UnityEngine.Object.DestroyImmediate(b);
        Bounds sb = sr.sprite.bounds;
        float ppu = sr.sprite.pixelsPerUnit;
        float top = sb.max.y, left = sb.min.x;
        float barTop = top - 43f / ppu, barH = 12f / ppu;
        AddBox(wb, new Vector2(sb.size.x, barH), new Vector2(sb.center.x, barTop - barH / 2));
        float legTop = barTop - barH, legH = legTop - sb.min.y;
        AddBox(wb, new Vector2(12f / ppu, legH), new Vector2(left + 14.5f / ppu, sb.min.y + legH / 2));
        AddBox(wb, new Vector2(12f / ppu, legH), new Vector2(left + 138.5f / ppu, sb.min.y + legH / 2));
    }

    static void AddBox(GameObject go, Vector2 size, Vector2 offset)
    {
        BoxCollider2D b = go.AddComponent<BoxCollider2D>();
        b.size = size - Vector2.one * ColliderShrink; b.offset = offset;
    }

    // RSNM potion is small (22x38 px): scaled 1.6 like the SRP potion's size; body + trigger refit.
    static void FitPotion(GameObject potion, SpriteRenderer sr)
    {
        potion.transform.localScale = new Vector3(1.6f, 1.6f, 1f);
        Bounds sb = sr.sprite.bounds;
        BoxCollider2D bc = potion.GetComponent<BoxCollider2D>();
        bc.size = (Vector2)sb.size * 0.95f; bc.offset = sb.center;
        Transform trig = potion.transform.Find("Trigger");
        if (trig) { BoxCollider2D tc = trig.GetComponent<BoxCollider2D>(); tc.size = (Vector2)sb.size * 1.1f; tc.offset = sb.center; }
        Transform hint = potion.transform.Find("Hint");
        if (hint)
        {
            FollowHint fh = hint.GetComponent<FollowHint>();
            SerializedObject so = new SerializedObject(fh);
            so.FindProperty("offset").vector3Value = new Vector3(0, sb.size.y * 1.6f * 0.5f + 0.55f, 0);
            so.ApplyModifiedPropertiesWithoutUndo();
            hint.localScale = new Vector3(0.9f / 1.6f, 0.9f / 1.6f, 1f);
        }
    }
}
