using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

// Menu: Tools/Playable/Build SCP Scene — dựng lại toàn bộ SampleScene từ asset trong Assets/_Playable.
public static class ScpSceneBuilder
{
    const string Root = "Assets/_Playable/";
    const float CellSize = 122f;
    const float CellGap = 8f;
    static Font font;
    static Sprite white, box, frame, zone;

    // Biến thể: false = SampleScene (4 mod), true = SampleScene_Sprunki (5 Sprunki). Hai scene tách riêng, không ghi đè nhau.
    static bool sprunki;
    const string MainScene = "Assets/Scenes/SampleScene.unity";
    const string SprunkiScene = "Assets/Scenes/SampleScene_Sprunki.unity";

    [MenuItem("Tools/Playable/Build SCP Scene")]
    public static void Build()
    {
        sprunki = false;
        BuildScene();
    }

    [MenuItem("Tools/Playable/Build SCP Scene (Sprunki)")]
    public static void BuildSprunki()
    {
        sprunki = true;
        try { BuildScene(); } finally { sprunki = false; }
    }

    // Biến thể CPSG: bản sao SampleScene, Neutral thay bằng 4 nhân vật khối (art cắt từ CPSGGame).
    static bool cpsg;
    const string CpsgScene = "Assets/Scenes/SampleScene_CPSG.unity";

    [MenuItem("Tools/Playable/Build SCP Scene (CPSG)")]
    public static void BuildCpsg()
    {
        cpsg = true;
        try { BuildScene(); } finally { cpsg = false; }
    }

    // Biến thể PSF_V09 (BattleSerum): 6 người, 6 quái, ống tiêm biến hình. Art cắt bằng PsfArtCutter.
    static bool psf;
    const string PsfScene = "Assets/Scenes/PSF_V09.unity";

    [MenuItem("Tools/Playable/Build SCP Scene (PSF_V09)")]
    public static void BuildPsf()
    {
        psf = true;
        try { BuildScene(); } finally { psf = false; }
    }

    static void BuildScene()
    {
        white = MakeSprite("white", 8, 0, 8f);
        box = MakeSprite("box", 64, 1, 100f);
        frame = MakeSprite("frame", 64, 2, 100f);
        zone = MakeSprite("zone", 64, 2, 40f);
        font = AssetDatabase.LoadAssetAtPath<Font>(Root + "Fonts/FredokaOne-Regular.ttf");

        string scenePath = psf ? PsfScene : cpsg ? CpsgScene : sprunki ? SprunkiScene : MainScene;
        var scene = File.Exists(scenePath)
            ? EditorSceneManager.OpenScene(scenePath)
            : EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
        foreach (var go in scene.GetRootGameObjects()) Object.DestroyImmediate(go);

        // Camera
        var camGo = new GameObject("Main Camera");
        camGo.tag = "MainCamera";
        var cam = camGo.AddComponent<Camera>();
        cam.orthographic = true;
        cam.orthographicSize = 5f;
        cam.clearFlags = CameraClearFlags.SolidColor;
        cam.backgroundColor = new Color(0.13f, 0.13f, 0.12f);
        camGo.transform.position = new Vector3(0f, -0.5f, -10f);
        camGo.AddComponent<AudioListener>();

        var bg = NewSR("BG", null, S("BG/Backrooms.png"), -100);

        var zn = NewSR("ZoneNeutral", null, zone, -50);
        zn.drawMode = SpriteDrawMode.Sliced;
        zn.color = new Color(0.45f, 1f, 0.45f, 0.9f);
        var zh = NewSR("ZoneHostile", null, zone, -50);
        zh.drawMode = SpriteDrawMode.Sliced;
        zh.color = new Color(1f, 0.6f, 0.1f, 0.9f);

        var flowGo = new GameObject("GameFlow");
        var flow = flowGo.AddComponent<GameFlow>();
        flow.sfx = flowGo.AddComponent<AudioSource>();
        flow.sfx.playOnAwake = false;
        // BGM: Kevin MacLeod - 8bit Dungeon Boss (loop). Thay nhạc bằng field Luna "BGM" (bgmClip).
        flow.bgm = flowGo.AddComponent<AudioSource>();
        flow.bgm.playOnAwake = false;
        flow.bgm.loop = true;
        flow.bgm.volume = 0.45f;
        flow.bgmClip = A("BGM_8bitDungeonBoss.mp3");
        flow.cam = cam;
        flow.bg = bg.transform;
        flow.zoneNeutral = zn;
        flow.zoneHostile = zh;

        // Data
        flow.topDef = N("Players", "head_240", "torso_240", "arm_player", "right_leg_player", "left_leg_player", null, "head_240");
        flow.topDef.hp = 220f;
        flow.neutralDefs = psf ? new UnitDef[]
        {
            N("PSF/CaroMask", "head", "body", "arm", "leg near", null, null, "icon"),
            N("PSF/VikingSkull", "head", "body", "arm", "leg near", null, null, "icon"),
            N("PSF/GreenHat", "head", "body", "arm", "leg near", null, null, "icon"),
            N("PSF/PurpleGirl", "head", "body", "arm", "leg near", null, null, "icon"),
            N("PSF/AlienGreen", "head", "body", "arm", "leg near", null, null, "icon"),
            N("PSF/PinkBat", "head", "body", "arm", "leg near", null, null, "icon"),
        } : cpsg ? new UnitDef[]
        {
            N("CPSG/Smiley", "head", "body", "arm", "leg near", null, null, "head"),
            N("CPSG/Ginger", "head", "body", "arm", "leg near", null, null, "head"),
            N("CPSG/Villager", "head", "body", "arm", "leg near", null, null, "head"),
            N("CPSG/PigSuit", "head", "body", "arm", "leg near", null, null, "head"),
        } : sprunki ? new UnitDef[]
        {
            N("SprunkiOrange", "head", "body", "arm", "leg near", null, null, "head"),
            N("SprunkiRed", "head", "body", "arm", "leg near", null, null, "head"),
            N("SprunkiBlue", "head", "body", "arm", "leg near", null, null, "head"),
            N("SprunkiPurple", "head", "body", "arm", "leg near", null, "tail", "head"),
            N("SprunkiYellow", "head", "body", "arm", "leg near", null, null, "head"),
        } : new UnitDef[]
        {
            N("GuguGaga", "head", "body", "arm", "leg near", null, null, "head"),
            N("BlackCat", "head", "body", "arm", "leg near", "leg far", "tail", "head"),
            N("BananaCat", null, "body head", "arm", "leg near", "leg far", null, "body head"),
            N("Doge", "head", "body", "arm", "leg near", "leg far", "chef hat", "head"),
        };
        flow.hostileDefs = psf ? new UnitDef[]
        {
            H("PSF/Arachno"), H("PSF/Noctis"), HIcon(H("PSF/Ember"), null),
            HIcon(H("PSF/DeerZombie"), "PSF/DeerZombie"), HIcon(H("PSF/FrogZombie"), "PSF/FrogZombie"), HMutant()
        } : new UnitDef[]
        {
            H("SCP-096"), H("SCP-049"), H("Siren head"), H("Smiler"), H("Skin stealer"), H("Slender man")
        };
        AudioClip pistol = A("shooting_pistol.wav"), ak = A("shooting_ak.wav"), axe = A("slashing.wav"), rocket = A("shooting_rpg.wav"), arrow = A("shooting_arrow.wav");
        flow.weapons = new WeaponDef[]
        {
            W("Pistol", "Pistol", true, 12f, 0.45f, 6.5f, 0.6f, 0f, 0.05f, new Color(1f, 0.9f, 0.3f), 0.1f, false, pistol),
            W("Katana", "Katana", false, 26f, 0.6f, 1.2f, 1.4f, 270f, 0.35f, Color.white, 0.1f, false, axe),
            W("Plasma", "Plasma_Gun", true, 16f, 0.5f, 6f, 0.8f, 0f, 0.05f, new Color(0.3f, 1f, 1f), 0.18f, true, pistol),
            W("Water Gun", "Water_Gun", true, 6f, 0.2f, 5f, 1f, 0f, 0.05f, new Color(0.4f, 0.7f, 1f), 0.14f, true, pistol),
            W("AK", "AK", true, 9f, 0.15f, 7f, 1.3f, 0f, 0.05f, new Color(1f, 0.85f, 0.2f), 0.09f, false, ak),
            W("Bow", "Bow", true, 20f, 0.8f, 7f, 1f, 180f, 0f, new Color(0.6f, 0.4f, 0.2f), 0.08f, false, arrow),
            W("RPG", "RPG", true, 45f, 1.4f, 7f, 1.5f, 0f, 0.05f, new Color(1f, 0.5f, 0.1f), 0.25f, false, rocket),
        };
        flow.topWeapon = W("SMG", "Submachine_Gun", true, 7f, 0.12f, 20f, 1.1f, 0f, 0.08f, new Color(1f, 0.9f, 0.3f), 0.09f, false, ak);
        if (psf)
        {
            // Ống tiêm theo thứ tự Đỏ, Tím, Xanh lá, Vàng -> Hollow, Hundred-Hand, Hollow Crawler, Gold Hundred-Hand.
            flow.weapons = new WeaponDef[]
            {
                Serum("Red", "Hollow", 30f, 0.7f, 3.4f, 2.2f, new Color(1f, 0.25f, 0.25f)),
                Serum("Purple", "HundredHand", 22f, 0.45f, 3.0f, 2.2f, new Color(0.7f, 0.35f, 1f)),
                Serum("Green", "HollowCrawler", 26f, 0.6f, 2.1f, 2.4f, new Color(0.35f, 1f, 0.35f)),
                Serum("Yellow", "GoldHundredHand", 40f, 0.8f, 3.2f, 2.8f, new Color(1f, 0.85f, 0.2f)),
                PsfGun(W("Crossbow", "PSF/Crossbow", true, 20f, 0.8f, 7f, 1.1f, 0f, 0.3f, new Color(0.6f, 0.4f, 0.2f), 0.08f, false, arrow), "Crossbow"),
                PsfGun(W("Machine Gun", "PSF/MachineGun", true, 9f, 0.15f, 7f, 1.3f, 0f, 0.3f, new Color(1f, 0.85f, 0.2f), 0.09f, false, ak), "MachineGun"),
            };
            flow.topDef = flow.neutralDefs[3]; // cô gái tóc tím đứng sẵn trên bục
            flow.topWeapon = PsfGun(W("Machine Gun", "PSF/MachineGun", true, 7f, 0.12f, 20f, 1.3f, 0f, 0.3f, new Color(1f, 0.9f, 0.3f), 0.09f, false, ak), "MachineGun");
            flow.hostileWinText = "MONSTERS WIN!";
            flow.humanWinText = "HUMANS WIN!";
            flow.morphClip = A("SerumMorph.wav");
            flow.morphChargeClip = A("SerumCharge.wav");
            flow.fxRing = MakeSprite("fx_ring", 128, 4, 128f);
            flow.fxGlow = MakeSprite("fx_glow", 64, 5, 64f);
            flow.fxDot = white;
            flow.powerClips = new AudioClip[] { A("Power_Grab.wav"), A("Power_Tear.wav"), A("Power_Zap.wav"), A("Power_Bite.wav"), A("Power_Burn.wav") };
            ApplyPsfPrefabs(flow);
            flow.bgOptions = new Sprite[] { S("BG/Backrooms.png") };
        }

        // Bục cho TOP + đạo cụ (theo ảnh ref)
        float gY = flow.groundY;
        var ledge = NewSR("Ledge", null, box, -40);
        ledge.drawMode = SpriteDrawMode.Sliced;
        ledge.color = new Color(0.2f, 0.18f, 0.09f);
        ledge.size = new Vector2(8.6f, 0.4f);
        ledge.transform.position = new Vector3(-6.4f, flow.ledgeY - 0.2f, 0f);
        Prop("Crate", "Props/Crate.png", new Vector3(-6.6f, flow.ledgeY, 0f), 0.8f);
        Prop("Crate", "Props/Crate.png", new Vector3(-5.7f, flow.ledgeY, 0f), 0.8f);
        Prop("Sandbag", "Props/Sandbag.png", new Vector3(-1.2f, gY, 0f), 1.2f);
        flow.barrel = Prop("Barrel", "Props/Barrel.png", new Vector3(1.4f, gY, 0f), 1.1f);
        // VFX nổ: 2 vòng tròn phóng to + mờ dần (circle sprite tự sinh, ppu 64 -> 1 unit)
        Sprite circle = MakeSprite("circle", 64, 3, 64f);
        flow.fxOuter = NewSR("ExplosionOuter", null, circle, 960);
        flow.fxInner = NewSR("ExplosionInner", null, circle, 961);
        flow.explodeClip = A("ExplosionGrenade.wav");

        flow.clickClip = A("ui_click.wav");
        flow.pickWeaponClip = A("GetGun0.ogg");
        flow.dropClip = A("itemDrop.ogg");
        flow.scpSpawnClip = A("ZombieVoice1.ogg");
        flow.humanSpawnClip = A("object_drop.wav");
        flow.hitClip = A("EnemyGetDamage.ogg");
        flow.punchClip = A("Kick.ogg");
        flow.deathClip = A("BloodSplat.wav");
        flow.fightClip = A("ZombieVoice2.ogg");
        flow.winClip = A("FireWorks.ogg");

        // Units: 3 SCP, 6 người (3 lượt 1 + 3 lượt 2)
        flow.top = BuildUnit("TOP", 300);
        flow.hostileUnits = new Unit[3];
        flow.neutralUnits = new Unit[6];
        for (int i = 0; i < 3; i++) flow.hostileUnits[i] = BuildUnit("Hostile_" + i, 100 + i * 20);
        for (int i = 0; i < 6; i++) flow.neutralUnits[i] = BuildUnit("Neutral_" + i, 200 + i * 15);
        flow.bullets = new Bullet[30];
        var bulletRoot = new GameObject("Bullets").transform;
        for (int i = 0; i < 30; i++)
        {
            var sr = NewSR("Bullet", bulletRoot, white, 950);
            var b = sr.gameObject.AddComponent<Bullet>();
            b.sr = sr;
            flow.bullets[i] = b;
        }

        if (psf)
        {
            // Tuyết rơi + sấm nháy nhẹ (pool tạo sẵn)
            var wx = new GameObject("WeatherFx").AddComponent<WeatherFx>();
            wx.cam = cam;
            Sprite dot = MakeSprite("circle", 64, 3, 64f);
            wx.flakes = new SpriteRenderer[40];
            for (int i = 0; i < 40; i++)
            {
                var f = NewSR("Snow", wx.transform, dot, 970);
                float s = Random.Range(0.06f, 0.14f);
                f.transform.localScale = new Vector3(s, s, 1f);
                f.color = new Color(1f, 1f, 1f, Random.Range(0.55f, 0.95f));
                wx.flakes[i] = f;
            }
            wx.flash = NewSR("LightningFlash", wx.transform, white, 975);
            wx.flash.color = new Color(0.85f, 0.9f, 1f, 0f);
            wx.thunder = wx.gameObject.AddComponent<AudioSource>();
            wx.thunder.playOnAwake = false;
            wx.thunder.volume = 0.35f;
            wx.thunder.clip = A("ExplosionGrenade.wav");
        }

        // UI
        var canvasGo = new GameObject("Canvas", typeof(RectTransform), typeof(Canvas), typeof(CanvasScaler), typeof(GraphicRaycaster));
        var canvas = canvasGo.GetComponent<Canvas>();
        canvas.renderMode = RenderMode.ScreenSpaceOverlay;
        var scaler = canvasGo.GetComponent<CanvasScaler>();
        scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
        scaler.referenceResolution = new Vector2(1080f, 1920f);
        scaler.matchWidthOrHeight = 0.5f;
        flow.canvasRect = canvasGo.GetComponent<RectTransform>();
        new GameObject("EventSystem", typeof(EventSystem), typeof(StandaloneInputModule));
        Transform cv = canvasGo.transform;

        Button[] btns; GameObject[] sels;
        flow.neutralPanel = EntityPanel(cv, "Entity - Neutral", true, flow.neutralDefs, new Color(0.15f, 0.55f, 0.55f), out btns, out sels);
        flow.neutralButtons = btns; flow.neutralSel = sels;
        flow.hostilePanel = EntityPanel(cv, "Entity - Hostile", false, flow.hostileDefs, new Color(0.7f, 0.2f, 0.2f), out btns, out sels);
        flow.hostileButtons = btns; flow.hostileSel = sels;
        flow.weaponPanel = WeaponPanel(cv, flow.weapons, out btns, out sels);
        flow.weaponPanel.gameObject.AddComponent<CanvasGroup>();
        flow.weaponButtons = btns; flow.weaponSel = sels;

        // Nút FIGHT (đáy giữa màn hình; GameFlow dời lên trên thanh vũ khí khi màn dọc)
        var ttf = Img("FightButton", cv, box, new Color(0.9f, 0.2f, 0.15f), new Vector2(0.5f, 0f), new Vector2(0f, 30f), new Vector2(420f, 130f));
        ttf.gameObject.AddComponent<Button>();
        var ttfInner = Img("Shine", ttf.transform, box, new Color(1f, 1f, 1f, 0.18f), new Vector2(0.5f, 1f), new Vector2(0f, -8f), new Vector2(396f, 52f));
        ttfInner.raycastTarget = false;
        var t1 = Txt("Text", ttf.transform, "FIGHT!", 80, Color.white);
        Stretch(t1.rectTransform);
        Outline(t1, new Color(0.45f, 0.05f, 0.05f), 5f);
        flow.tapToFight = ttf.gameObject;

        var res = Txt("Result", cv, "SCP WIN!", 110, new Color(1f, 0.85f, 0.2f));
        res.rectTransform.sizeDelta = new Vector2(1000f, 200f);
        Outline(res, new Color(0.25f, 0.12f, 0f), 6f);
        flow.resultText = res;

        // End card
        var ec = Img("EndCard", cv, white, new Color(0f, 0f, 0f, 0.6f), new Vector2(0.5f, 0.5f), Vector2.zero, Vector2.zero);
        Stretch(ec.rectTransform);
        var title = Txt("Title", ec.transform, "WHO WILL WIN?", 80, Color.white);
        title.rectTransform.anchoredPosition = new Vector2(0f, 160f);
        title.rectTransform.sizeDelta = new Vector2(1000f, 140f);
        Outline(title, new Color(0.1f, 0.1f, 0.1f), 5f);
        // Nút PLAY NOW: ảnh có sẵn chữ + viền
        var playBtn = Img("PlayNow", ec.transform, S("UI/PlayNow.png"), Color.white, new Vector2(0.5f, 0.5f), new Vector2(0f, -40f), new Vector2(600f, 195f));
        playBtn.preserveAspect = true;
        flow.endCard = ec.gameObject;
        ec.gameObject.SetActive(false); // lưu scene ở trạng thái tắt sẵn

        // Hand / arrow
        var hand = Img("Hand", cv, S("UI/tutorial_down_arrow.png"), Color.white, new Vector2(0.5f, 0.5f), Vector2.zero, new Vector2(90f, 108f));
        hand.raycastTarget = false;
        flow.hand = hand.rectTransform;

        EditorSceneManager.MarkSceneDirty(scene);
        EditorSceneManager.SaveScene(scene, scenePath);
        Debug.Log("[ScpSceneBuilder] Built SCP scene");
    }

    // ---------- Data helpers ----------
    static Sprite S(string p)
    {
        var s = AssetDatabase.LoadAssetAtPath<Sprite>(Root + "Art/" + p);
        if (s == null) Debug.LogError("Missing sprite " + p);
        return s;
    }

    static AudioClip A(string n)
    {
        var c = AssetDatabase.LoadAssetAtPath<AudioClip>(Root + "Audio/" + n);
        if (c == null) Debug.LogError("Missing audio " + n);
        return c;
    }

    static UnitDef N(string folder, string head, string body, string arm, string legNear, string legFar, string extra, string icon)
    {
        string f = "Neutral/" + folder + "/";
        var d = new UnitDef();
        d.name = head;
        d.head = head != null ? S(f + head + ".png") : null;
        d.body = S(f + body + ".png");
        d.arm = S(f + arm + ".png");
        d.legNear = S(f + legNear + ".png");
        d.legFar = legFar != null ? S(f + legFar + ".png") : null;
        d.extra = extra != null ? S(f + extra + ".png") : null;
        d.icon = S(f + icon + ".png");
        d.height = 2.4f;
        d.hp = 180f;
        d.speed = 2.6f;
        string pn = folder == "Players" ? "Player_" + head.Replace("head_", "")
            : folder.StartsWith("CPSG/") ? "CPSG/Human_" + folder.Substring(5)
            : folder.StartsWith("PSF/") ? "PSF/Human_" + folder.Substring(4) : "Human_" + folder;
        d.name = pn;
        d.pose = BakePose(EnsurePrefab(pn, d));
        d.template = null; // runtime chỉ dùng pose; không kéo prefab vào build Luna
        return d;
    }

    static UnitDef H(string folder)
    {
        string f = "Hostile/" + folder + "/";
        var d = new UnitDef();
        d.name = folder;
        d.head = S(f + "head.png");
        d.body = S(f + "body.png");
        d.arm = S(f + "arm.png");
        d.legNear = S(f + "leg near.png");
        d.legFar = S(f + "leg far.png");
        d.icon = d.head;
        d.height = 3.3f;
        d.hp = 650f;
        d.speed = 3f;
        string pn = folder.StartsWith("PSF/") ? "PSF/SCP_" + folder.Substring(4) : "SCP_" + folder.Replace(" ", "");
        d.pose = BakePose(EnsurePrefab(pn, d));
        d.template = null;
        return d;
    }

    // Twin Volt: rig từng mảnh như các quái khác (prefab dựng bằng PsfRigImporter); ảnh full chỉ còn làm icon.
    static UnitDef HMutant()
    {
        var d = new UnitDef();
        d.name = "PSF/Mutant";
        d.icon = S("Hostile/PSF/Mutant/full.png");
        d.height = 3.6f;
        d.hp = 800f;
        d.speed = 3f;
        return d;
    }

    static AttackStyle PsfStyle(string n)
    {
        switch (n)
        {
            case "Arachno": return AttackStyle.Web;
            case "Noctis": return AttackStyle.Screech;
            case "Ember": return AttackStyle.Ignite;
            case "DeerZombie": case "FrogZombie": return AttackStyle.Zombie;
            case "Mutant": return AttackStyle.Bolt;
            case "Hollow": return AttackStyle.Claw;
            case "HundredHand": return AttackStyle.Grab;
            case "HollowCrawler": return AttackStyle.Lunge;
            case "GoldHundredHand": return AttackStyle.GrabGold;
            default: return AttackStyle.None;
        }
    }

    static Color PsfStyleColor(string n)
    {
        switch (n)
        {
            case "Arachno": return new Color(1f, 0.42f, 0.42f);
            case "Noctis": return new Color(0.79f, 0.61f, 1f);
            case "Ember": return new Color(1f, 0.63f, 0.25f);
            case "Mutant": return new Color(0.23f, 0.91f, 1f);
            case "GoldHundredHand": return new Color(1f, 0.81f, 0.23f);
            default: return new Color(0.55f, 1f, 0.18f);
        }
    }

    // Nướng lại dáng + kiểu đánh từ prefab PSF vào GameFlow (dùng khi build scene và khi chỉnh tay prefab).
    static void ApplyPsfPrefabs(GameFlow flow)
    {
        for (int i = 0; i < flow.neutralDefs.Length; i++) BakePsf(flow.neutralDefs[i], flow.neutralDefs[i].name);
        for (int i = 0; i < flow.hostileDefs.Length; i++)
        {
            var d = flow.hostileDefs[i];
            if (d.name == "Mutant") d.name = "PSF/Mutant";
            string n = d.name.Substring(4);
            d.full = null;
            d.fullPose = null;
            BakePsf(d, "PSF/SCP_" + n);
            d.style = PsfStyle(n);
            d.styleColor = PsfStyleColor(n);
        }
        string[] morphs = { "Hollow", "HundredHand", "HollowCrawler", "GoldHundredHand" };
        for (int i = 0; i < morphs.Length; i++)
        {
            var w = flow.weapons[i];
            w.morphRig = BakePose(AssetDatabase.LoadAssetAtPath<GameObject>(PrefabDir + "PSF/Morph_" + morphs[i] + ".prefab").GetComponent<Unit>());
            w.morphSprite = w.morphRig.body.sprite;
            w.morphHeight = w.morphRig.hpRoot.pos.y - 0.3f;
            w.morphStyle = PsfStyle(morphs[i]);
            w.morphStyleColor = PsfStyleColor(morphs[i]);
        }
        flow.topDef = flow.neutralDefs[3];
    }

    static void BakePsf(UnitDef d, string prefab)
    {
        d.pose = BakePose(AssetDatabase.LoadAssetAtPath<GameObject>(PrefabDir + prefab + ".prefab").GetComponent<Unit>());
        d.height = d.pose.hpRoot.pos.y - 0.3f;
        // Trỏ vào đúng sprite của prefab để build không kéo theo art cũ.
        d.head = d.pose.head.sprite;
        d.body = d.pose.body.sprite;
        d.arm = d.pose.armFront.sprite;
        d.legNear = d.pose.legNear.sprite;
        d.legFar = d.pose.legFar.sprite;
    }

    [MenuItem("Tools/Playable/PSF: cập nhật dáng từ prefab vào scene")]
    public static void RebakePsfScene()
    {
        var flow = Object.FindObjectOfType<GameFlow>();
        if (flow == null || flow.gameObject.scene.path != PsfScene) { Debug.LogError("Mở scene " + PsfScene + " trước."); return; }
        Undo.RecordObject(flow, "Rebake PSF");
        ApplyPsfPrefabs(flow);
        EditorUtility.SetDirty(flow);
        EditorSceneManager.MarkSceneDirty(flow.gameObject.scene);
        EditorSceneManager.SaveScene(flow.gameObject.scene);
    }

    // Quái nguyên khối (PSF): 1 sprite full, không rig.
    static UnitDef HFull(string folder, float h, float hp)
    {
        var d = new UnitDef();
        d.name = folder;
        d.full = S("Hostile/PSF/" + folder + "/full.png");
        d.icon = d.full;
        d.height = h;
        d.fullPose = BakeFull(EnsureFullPrefab("PSF/SCP_" + folder, d.full, h), out d.fullHpY);
        d.hp = hp;
        d.speed = 3f;
        return d;
    }

    // Prefab nguyên khối (quái full / dạng biến hình): Root (gốc = chân, mặt hướng +x) > "Sprite" + "HP" (đỉnh thanh máu).
    // Có rồi thì GIỮ NGUYÊN (bản chỉnh tay); chỉ "Rebuild Character Prefabs" mới ghi đè.
    static GameObject EnsureFullPrefab(string name, Sprite s, float h)
    {
        string path = PrefabDir + name + ".prefab";
        var existing = AssetDatabase.LoadAssetAtPath<GameObject>(path);
        if (existing != null && !overwritePrefabs) return existing;
        Directory.CreateDirectory(Path.GetDirectoryName(path));
        var root = new GameObject(Path.GetFileName(name));
        var sr = NewSR("Sprite", root.transform, s, 5);
        Bounds b = s.bounds;
        float k = h / b.size.y;
        sr.transform.localScale = new Vector3(k, k, 1f);
        sr.transform.localPosition = new Vector3(-b.center.x * k, -b.min.y * k, 0f);
        var hp = Child("HP", root.transform);
        hp.localPosition = new Vector3(0f, h + 0.3f, 0f);
        var bar = NewSR("BarGuide", hp, white, 990);
        bar.color = new Color(0.3f, 1f, 0.35f);
        bar.transform.localScale = new Vector3(0.9f, 0.13f, 1f);
        var saved = PrefabUtility.SaveAsPrefabAsset(root, path);
        Object.DestroyImmediate(root);
        return saved;
    }

    static PartPose BakeFull(GameObject prefab, out float hpY)
    {
        Transform sp = prefab.transform.Find("Sprite");
        Transform hp = prefab.transform.Find("HP");
        hpY = hp != null ? hp.localPosition.y : 3f;
        if (sp == null) return null;
        var p = BakeSR(sp.GetComponent<SpriteRenderer>());
        return p;
    }

    static UnitDef HIcon(UnitDef d, string folder)
    {
        if (folder != null) d.icon = S("Hostile/" + folder + "/icon.png");
        return d;
    }

    static WeaponDef Serum(string color, string morph, float dmg, float cd, float h, float hpMul, Color c)
    {
        var w = new WeaponDef();
        w.name = color + " Serum";
        w.sprite = S("Weapons/PSF/Syringe_" + color + ".png");
        w.icon = S("Weapons/PSF/Syringe_" + color + "_icon.png");
        w.ranged = false;
        w.damage = dmg;
        w.cooldown = cd;
        w.range = 1.4f;
        w.length = 0.8f;
        w.isNew = true;
        // Dạng biến hình ghép từng mảnh như nhân vật thường; prefab PSF/Morph_<tên> để chỉnh tay.
        string f = "PSF/Morph/" + morph + "/";
        var md = new UnitDef();
        md.head = S(f + "head.png");
        md.body = S(f + "body.png");
        md.arm = S(f + "arm.png");
        md.legNear = S(f + "leg near.png");
        md.legFar = S(f + "leg far.png");
        md.height = h;
        w.morphSprite = md.body; // != null = đánh dấu ống tiêm biến hình
        w.morphHeight = h;
        w.morphRig = BakePose(EnsurePrefab("PSF/Morph_" + morph, md));
        w.morphPose = null;
        w.morphHp = hpMul;
        w.morphColor = c;
        return w;
    }

    static WeaponDef PsfGun(WeaponDef w, string file)
    {
        w.icon = S("Weapons/PSF/" + file + "_icon.png");
        return w;
    }

    // Prefab nhân vật: tạo lần đầu bằng AutoLayout; đã có thì GIỮ NGUYÊN (bản chỉnh tay).
    static bool overwritePrefabs;
    const string PrefabDir = Root + "Prefabs/Characters/";

    [MenuItem("Tools/Playable/Rebuild Character Prefabs (ghi đè chỉnh tay!)")]
    public static void RebuildPrefabs()
    {
        if (!EditorUtility.DisplayDialog("Ghi đè prefab nhân vật", "Tạo lại toàn bộ prefab nhân vật từ sprite. Mọi chỉnh tay trong " + PrefabDir + " sẽ mất. Tiếp tục?", "Ghi đè", "Huỷ")) return;
        overwritePrefabs = true;
        try { Build(); } finally { overwritePrefabs = false; }
    }

    // Đọc prefab -> dữ liệu pose thuần lưu trong scene (Luna không resolve ref bên trong prefab asset).
    static UnitPose BakePose(Unit src)
    {
        var p = new UnitPose();
        p.valid = true;
        p.rigScale = src.rig.localScale.y;
        p.hipNear = BakeT(src.hipNear);
        p.hipFar = BakeT(src.hipFar);
        p.shoulderBack = BakeT(src.shoulderBack);
        p.shoulderFront = BakeT(src.shoulderFront);
        p.hand = BakeT(src.hand);
        p.hpRoot = BakeT(src.hpRoot);
        p.head = BakeSR(src.head);
        p.extra = BakeSR(src.extra);
        p.body = BakeSR(src.body);
        p.armBack = BakeSR(src.armBack);
        p.armFront = BakeSR(src.armFront);
        p.legNear = BakeSR(src.legNear);
        p.legFar = BakeSR(src.legFar);
        p.weaponOrder = src.weapon.sortingOrder;
        return p;
    }

    static PartPose BakeT(Transform t)
    {
        var p = new PartPose();
        p.pos = t.localPosition;
        p.rot = t.localRotation;
        p.scale = t.localScale;
        p.active = t.gameObject.activeSelf;
        return p;
    }

    static PartPose BakeSR(SpriteRenderer sr)
    {
        var p = BakeT(sr.transform);
        p.sprite = sr.sprite;
        p.flipX = sr.flipX;
        p.flipY = sr.flipY;
        p.order = sr.sortingOrder;
        return p;
    }

    static Unit EnsurePrefab(string name, UnitDef d)
    {
        string path = PrefabDir + name + ".prefab";
        var existing = AssetDatabase.LoadAssetAtPath<GameObject>(path);
        if (existing != null && !overwritePrefabs) return existing.GetComponent<Unit>();
        Directory.CreateDirectory(Path.GetDirectoryName(path));
        var u = BuildUnit(name, 0);
        u.AutoLayout(d);
        u.hpFillRenderer.color = new Color(0.3f, 1f, 0.35f);
        if (d.extra == null) u.extra.gameObject.SetActive(false);
        var saved = PrefabUtility.SaveAsPrefabAsset(u.gameObject, path);
        Object.DestroyImmediate(u.gameObject);
        return saved.GetComponent<Unit>();
    }

    static WeaponDef W(string name, string file, bool ranged, float dmg, float cd, float range, float len, float angle, float grip, Color bc, float bs, bool isNew, AudioClip clip)
    {
        var w = new WeaponDef();
        w.name = name;
        w.sprite = S("Weapons/" + file + ".png");
        w.ranged = ranged;
        w.damage = dmg;
        w.cooldown = cd;
        w.range = range;
        w.length = len;
        w.angle = angle;
        w.grip = grip;
        w.bulletColor = bc;
        w.bulletSize = bs;
        w.isNew = isNew;
        w.sfx = clip;
        return w;
    }

    // Đặt prop đứng trên mặt y, cao `h` đơn vị.
    static SpriteRenderer Prop(string n, string sprite, Vector3 foot, float h)
    {
        var sr = NewSR(n, null, S(sprite), -30);
        Bounds b = sr.sprite.bounds;
        float s = h / b.size.y;
        sr.transform.localScale = new Vector3(s, s, 1f);
        sr.transform.position = foot + new Vector3(-b.center.x * s, -b.min.y * s, 0f);
        return sr;
    }

    // ---------- Scene helpers ----------
    static Transform Child(string n, Transform p)
    {
        var t = new GameObject(n).transform;
        t.SetParent(p, false);
        return t;
    }

    static SpriteRenderer NewSR(string n, Transform p, Sprite s, int order)
    {
        var go = new GameObject(n);
        if (p != null) go.transform.SetParent(p, false);
        var sr = go.AddComponent<SpriteRenderer>();
        sr.sprite = s;
        sr.sortingOrder = order;
        return sr;
    }

    static Unit BuildUnit(string name, int o)
    {
        var root = new GameObject(name);
        var u = root.AddComponent<Unit>();
        u.orderBase = o;
        u.rig = Child("Rig", root.transform);
        u.hipFar = Child("HipFar", u.rig);
        u.legFar = NewSR("LegFar", u.hipFar, null, o + 1);
        u.shoulderBack = Child("ShoulderBack", u.rig);
        u.armBack = NewSR("ArmBack", u.shoulderBack, null, o + 2);
        u.extra = NewSR("Extra", u.rig, null, o + 3);
        u.hipNear = Child("HipNear", u.rig);
        u.legNear = NewSR("LegNear", u.hipNear, null, o + 4);
        u.body = NewSR("Body", u.rig, null, o + 5);
        u.head = NewSR("Head", u.rig, null, o + 6);
        u.shoulderFront = Child("ShoulderFront", u.rig);
        u.armFront = NewSR("ArmFront", u.shoulderFront, null, o + 8);
        u.hand = Child("Hand", u.shoulderFront);
        u.weapon = NewSR("Weapon", u.hand, null, o + 7);

        u.hpRoot = Child("HP", root.transform);
        var back = NewSR("Back", u.hpRoot, white, 990);
        back.color = new Color(0f, 0f, 0f, 0.7f);
        back.transform.localScale = new Vector3(0.9f, 0.13f, 1f);
        u.hpFill = Child("FillPivot", u.hpRoot);
        u.hpFill.localPosition = new Vector3(-0.43f, 0f, 0f);
        var fill = NewSR("Fill", u.hpFill, white, 991);
        fill.transform.localPosition = new Vector3(0.5f, 0f, 0f);
        u.hpFillRenderer = fill;
        return u;
    }

    // ---------- UI helpers ----------
    static Image Img(string n, Transform p, Sprite s, Color c, Vector2 anchor, Vector2 pos, Vector2 size)
    {
        var go = new GameObject(n, typeof(RectTransform), typeof(Image));
        go.transform.SetParent(p, false);
        var rt = go.GetComponent<RectTransform>();
        rt.anchorMin = anchor;
        rt.anchorMax = anchor;
        rt.pivot = anchor;
        rt.anchoredPosition = pos;
        rt.sizeDelta = size;
        var img = go.GetComponent<Image>();
        img.sprite = s;
        img.color = c;
        if (s == box || s == frame) img.type = Image.Type.Sliced;
        return img;
    }

    static Text Txt(string n, Transform p, string s, int size, Color c)
    {
        var go = new GameObject(n, typeof(RectTransform), typeof(Text));
        go.transform.SetParent(p, false);
        var t = go.GetComponent<Text>();
        t.font = font;
        t.text = s;
        t.fontSize = size;
        t.color = c;
        t.alignment = TextAnchor.MiddleCenter;
        t.horizontalOverflow = HorizontalWrapMode.Overflow;
        t.verticalOverflow = VerticalWrapMode.Overflow;
        t.raycastTarget = false;
        return t;
    }

    // Viền chữ: 8 bản sao tối màu lệch quanh chữ, đặt trước chữ chính (vẽ phía sau).
    static void Outline(Text t, Color c, float d)
    {
        var src = t.rectTransform;
        var copies = new Text[8];
        int idx = src.GetSiblingIndex();
        for (int i = 0; i < 8; i++)
        {
            float a = i * Mathf.PI / 4f;
            var go = new GameObject(t.name + "_Outline" + i, typeof(RectTransform), typeof(Text));
            go.transform.SetParent(src.parent, false);
            go.transform.SetSiblingIndex(idx + i);
            var rt = go.GetComponent<RectTransform>();
            rt.anchorMin = src.anchorMin;
            rt.anchorMax = src.anchorMax;
            rt.pivot = src.pivot;
            rt.sizeDelta = src.sizeDelta;
            rt.anchoredPosition = src.anchoredPosition + new Vector2(Mathf.Cos(a), Mathf.Sin(a)) * d;
            var ct = go.GetComponent<Text>();
            ct.font = t.font;
            ct.text = t.text;
            ct.fontSize = t.fontSize;
            ct.alignment = t.alignment;
            ct.horizontalOverflow = t.horizontalOverflow;
            ct.verticalOverflow = t.verticalOverflow;
            ct.raycastTarget = false;
            ct.color = c;
            copies[i] = ct;
        }
        var ol = t.gameObject.AddComponent<TextOutline>();
        ol.source = t;
        ol.copies = copies;
    }

    static void Stretch(RectTransform rt)
    {
        rt.anchorMin = Vector2.zero;
        rt.anchorMax = Vector2.one;
        rt.pivot = new Vector2(0.5f, 0.5f);
        rt.offsetMin = Vector2.zero;
        rt.offsetMax = Vector2.zero;
    }

    static Button Cell(Transform p, Vector2 pos, Sprite icon, out GameObject sel)
    {
        var cell = Img("Cell", p, box, new Color(0.28f, 0.28f, 0.34f), new Vector2(0f, 1f), pos, new Vector2(CellSize, CellSize));
        var btn = cell.gameObject.AddComponent<Button>();
        var ic = Img("Icon", cell.transform, icon, Color.white, new Vector2(0.5f, 0.5f), Vector2.zero, new Vector2(CellSize - 18f, CellSize - 18f));
        ic.preserveAspect = true;
        ic.raycastTarget = false;
        var s = Img("Sel", cell.transform, frame, new Color(1f, 0.85f, 0.1f), new Vector2(0.5f, 0.5f), Vector2.zero, new Vector2(CellSize + 12f, CellSize + 12f));
        s.raycastTarget = false;
        s.gameObject.SetActive(false);
        sel = s.gameObject;
        return btn;
    }

    static CanvasGroup EntityPanel(Transform cv, string title, bool left, UnitDef[] defs, Color header, out Button[] btns, out GameObject[] sels)
    {
        Vector2 anchor = left ? new Vector2(0f, 1f) : new Vector2(1f, 1f);
        float pw = 2f * CellSize + CellGap + 24f;
        int rows = (defs.Length + 1) / 2;
        float ph = 56f + rows * CellSize + (rows - 1) * CellGap + 12f;
        var panel = Img(left ? "NeutralPanel" : "HostilePanel", cv, box, new Color(0.08f, 0.08f, 0.12f, 0.85f), anchor, new Vector2(left ? 20f : -20f, -20f), new Vector2(pw, ph));
        var cg = panel.gameObject.AddComponent<CanvasGroup>();
        var h = Img("Header", panel.transform, box, header, new Vector2(0.5f, 1f), new Vector2(0f, -6f), new Vector2(pw - 12f, 42f));
        var ht = Txt("Title", h.transform, title, 27, Color.white);
        Stretch(ht.rectTransform);
        Outline(ht, new Color(0f, 0f, 0f, 0.85f), 2f);
        btns = new Button[defs.Length];
        sels = new GameObject[defs.Length];
        for (int i = 0; i < defs.Length; i++)
        {
            int col = i % 2;
            int row = i / 2;
            btns[i] = Cell(panel.transform, new Vector2(12f + col * (CellSize + CellGap), -(56f + row * (CellSize + CellGap))), defs[i].icon, out sels[i]);
        }
        return cg;
    }

    static RectTransform WeaponPanel(Transform cv, WeaponDef[] ws, out Button[] btns, out GameObject[] sels)
    {
        float w = ws.Length * CellSize + (ws.Length - 1) * CellGap + 24f;
        var panel = Img("WeaponPanel", cv, box, new Color(0.08f, 0.08f, 0.12f, 0.85f), new Vector2(0.5f, 1f), new Vector2(0f, -20f), new Vector2(w, CellSize + 24f));
        btns = new Button[ws.Length];
        sels = new GameObject[ws.Length];
        for (int i = 0; i < ws.Length; i++)
        {
            btns[i] = Cell(panel.transform, new Vector2(12f + i * (CellSize + CellGap), -12f), ws[i].icon != null ? ws[i].icon : ws[i].sprite, out sels[i]);
            if (ws[i].isNew)
            {
                var tag = Img("New", btns[i].transform, box, new Color(0.9f, 0.15f, 0.15f), new Vector2(0f, 1f), new Vector2(-6f, 8f), new Vector2(56f, 28f));
                tag.raycastTarget = false;
                var tt = Txt("T", tag.transform, "NEW", 18, Color.white);
                Stretch(tt.rectTransform);
                Outline(tt, new Color(0.35f, 0f, 0f), 1.5f);
            }
        }
        return panel.rectTransform;
    }

    // mode 0 = solid, 1 = rounded filled, 2 = rounded outline, 3 = circle, 4 = ring, 5 = soft glow
    static Sprite MakeSprite(string name, int size, int mode, float ppu)
    {
        string path = Root + "Art/UI/" + name + ".png";
        var tex = new Texture2D(size, size, TextureFormat.RGBA32, false);
        float r = size * 0.25f;
        float th = size * 0.1f;
        for (int y = 0; y < size; y++)
        {
            for (int x = 0; x < size; x++)
            {
                float a = 1f;
                if (mode == 3)
                {
                    float cx = x + 0.5f - size * 0.5f;
                    float cy = y + 0.5f - size * 0.5f;
                    a = Mathf.Clamp01(size * 0.5f - Mathf.Sqrt(cx * cx + cy * cy));
                }
                else if (mode == 4 || mode == 5)
                {
                    float gx = (x + 0.5f) / size * 2f - 1f;
                    float gy = (y + 0.5f) / size * 2f - 1f;
                    float gd = Mathf.Sqrt(gx * gx + gy * gy);
                    if (mode == 4) a = Mathf.Clamp01(1f - Mathf.Abs(gd - 0.88f) / 0.1f);
                    else { a = Mathf.Clamp01(1f - gd); a = a * a * (3f - 2f * a); }
                }
                else if (mode != 0)
                {
                    float dx = Mathf.Max(Mathf.Max(r - x - 0.5f, x + 0.5f - (size - r)), 0f);
                    float dy = Mathf.Max(Mathf.Max(r - y - 0.5f, y + 0.5f - (size - r)), 0f);
                    float d = Mathf.Sqrt(dx * dx + dy * dy);
                    float edge = Mathf.Min(Mathf.Min(x + 0.5f, size - x - 0.5f), Mathf.Min(y + 0.5f, size - y - 0.5f));
                    a = Mathf.Clamp01(r - d + 0.5f);
                    if (mode == 2)
                    {
                        float inner = dx > 0f && dy > 0f ? Mathf.Clamp01(d - (r - th) + 0.5f) : Mathf.Clamp01(th - edge + 0.5f);
                        a *= inner;
                    }
                }
                tex.SetPixel(x, y, new Color(1f, 1f, 1f, a));
            }
        }
        Directory.CreateDirectory(Path.GetDirectoryName(path));
        File.WriteAllBytes(path, tex.EncodeToPNG());
        Object.DestroyImmediate(tex);
        AssetDatabase.ImportAsset(path);
        var ti = (TextureImporter)AssetImporter.GetAtPath(path);
        ti.textureType = TextureImporterType.Sprite;
        ti.spriteImportMode = SpriteImportMode.Single;
        ti.spritePixelsToUnits = ppu;
        ti.mipmapEnabled = false;
        ti.alphaIsTransparency = true;
        float b = mode == 0 || mode >= 3 ? 0f : r + 2f;
        ti.spriteBorder = new Vector4(b, b, b, b);
        var st = new TextureImporterSettings();
        ti.ReadTextureSettings(st);
        st.spriteMeshType = SpriteMeshType.FullRect;
        ti.SetTextureSettings(st);
        ti.SaveAndReimport();
        return AssetDatabase.LoadAssetAtPath<Sprite>(path);
    }
}
