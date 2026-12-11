using System.Collections.Generic;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.UI;

namespace MelonAd.EditorTools
{
    /// <summary>
    /// Builds Assets/_Game/Scenes/Main_ControlWhale.unity ("Control the whale, catch 15 melons").
    /// Menu: Game/Control Whale/Build Scene. Safe to re-run (scene is recreated).
    /// Art: Assets/_Game/Art/ControlWhale (from controlwhale_assets.zip), audio: Assets/_Game/Audio/ControlWhale.
    /// Template rects below come from the pack's Du_lieu/scene.json (640 x 1136 layout, y down).
    /// </summary>
    public static class ControlWhaleBuilder
    {
        const string Root = "Assets/_Game/";
        const string Art = Root + "Art/ControlWhale/";
        const string Snd = Root + "Audio/ControlWhale/";
        const string ScenePath = Root + "Scenes/Main_ControlWhale.unity";
        const float K = 1.6875f;
        const int SfxPool = 8;

        static readonly string[] PartNames = { "head", "body", "body_mid", "body_down", "up_arm", "down_arm", "up_leg", "down_leg", "foot" };

        // skin -> 9 rects (x, y, w, h) in PartNames order; first skin = the melon (HUD icon)
        static readonly string[] SkinNames = { "main", "corn", "doc", "fr", "blue", "red", "tom", "kak" };
        static readonly float[][] SkinRects =
        {
            new[] { 163f,398f,120f,120f, 173f,518f,96f,120f, 173f,619f,96f,120f, 173f,717f,96f,108f, 197f,523f,48f,156f, 197f,648f,60f,156f, 199f,798f,48f,156f, 199f,926f,48f,156f, 199f,1064f,84f,36f },
            new[] { 162f,398f,120f,120f, 173f,518f,96f,120f, 173f,619f,96f,120f, 173f,717f,96f,108f, 197f,523f,48f,156f, 197f,648f,60f,156f, 199f,798f,48f,156f, 199f,926f,48f,156f, 199f,1064f,84f,36f },
            new[] { 165f,398f,120f,120f, 175f,518f,96f,120f, 175f,619f,96f,120f, 175f,717f,96f,108f, 199f,523f,48f,156f, 199f,648f,60f,156f, 201f,798f,48f,156f, 201f,926f,48f,156f, 201f,1064f,84f,36f },
            new[] { 165f,399f,120f,120f, 175f,518f,96f,120f, 175f,619f,96f,120f, 175f,717f,96f,108f, 199f,523f,48f,156f, 199f,648f,60f,156f, 201f,798f,48f,156f, 201f,926f,48f,156f, 201f,1064f,84f,36f },
            new[] { 165f,399f,120f,120f, 175f,518f,96f,120f, 175f,619f,96f,120f, 175f,717f,96f,108f, 199f,523f,48f,156f, 199f,648f,60f,156f, 201f,798f,48f,156f, 201f,926f,48f,156f, 201f,1064f,84f,36f },
            new[] { 161f,399f,120f,120f, 171f,518f,96f,120f, 171f,619f,96f,120f, 171f,717f,96f,108f, 195f,523f,48f,156f, 195f,648f,60f,156f, 197f,798f,48f,156f, 197f,926f,48f,156f, 197f,1064f,84f,36f },
            new[] { 139f,339f,168f,179f, 173f,520f,96f,120f, 174f,619f,96f,120f, 173f,717f,96f,108f, 198f,523f,48f,156f, 197f,648f,61f,157f, 198f,798f,48f,156f, 199f,926f,48f,157f, 199f,1064f,84f,36f },
            new[] { 127f,302f,192f,216f, 161f,518f,120f,120f, 161f,619f,120f,120f, 161f,717f,120f,108f, 173f,475f,96f,204f, 197f,648f,60f,156f, 175f,750f,96f,204f, 199f,926f,48f,156f, 199f,1064f,84f,36f },
        };

        static readonly string[] WhaleNames = { "msg_kit_head_up", "msg_kit_head_down", "msg_kit_b_0", "msg_kit_b_1", "msg_kit_b_2", "msg_kit_b_3", "msg_kit_b_4", "msg_kit_b_5" };
        static readonly Vector4[] WhaleRects =
        {
            new Vector4(2f, 139f, 563f, 210f),
            new Vector4(0f, 293f, 565f, 269f),
            new Vector4(545f, 122f, 500f, 669f),
            new Vector4(838f, 145f, 244f, 413f),
            new Vector4(1062f, 133f, 298f, 417f),
            new Vector4(1330f, 139f, 308f, 358f),
            new Vector4(1624f, 158f, 466f, 277f),
            new Vector4(2080f, 115f, 312f, 278f),
        };

        [MenuItem("Game/Control Whale/Build Scene")]
        public static void Build()
        {
            ImportArt();

            var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);

            var camGo = new GameObject("Main Camera");
            camGo.tag = "MainCamera";
            var cam = camGo.AddComponent<Camera>();
            cam.orthographic = true;
            cam.clearFlags = CameraClearFlags.SolidColor;
            cam.backgroundColor = new Color32(22, 31, 30, 255);
            camGo.transform.position = new Vector3(0f, 0f, -10f);
            camGo.AddComponent<AudioListener>();

            var canvasGo = new GameObject("Canvas", typeof(RectTransform));
            canvasGo.layer = 5;
            var canvas = canvasGo.AddComponent<Canvas>();
            canvas.renderMode = RenderMode.ScreenSpaceOverlay;
            var scaler = canvasGo.AddComponent<CanvasScaler>();
            scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
            scaler.screenMatchMode = CanvasScaler.ScreenMatchMode.Expand;
            scaler.referenceResolution = new Vector2(1080f, 1920f);
            var canvasRect = (RectTransform)canvasGo.transform;

            // ---- world: centered, origin = seabed, y up (moved by the controller as the camera)
            RectTransform world = NewUI("World", canvasRect);
            Center(world);

            const float surface = 1150f;
            const float bgW = 9000f;
            // sky: dark top -> light at the surface
            RectTransform sky = RawStrip("Sky", world, Art + "Env/msg_sky.png", bgW, surface, surface + 1133f * K * 1.2f);
            // water: light at the surface -> dark at the seabed
            RectTransform water = RawStrip("Water", world, Art + "Env/msg_water.png", bgW, 0f, surface);
            // seabed
            RawStrip("Floor", world, Art + "Env/msg_floor.png", bgW, -1600f, 0f);
            var surf = NewUI("SurfaceLine", world).gameObject.AddComponent<Image>();
            surf.color = new Color(0.85f, 1f, 0.95f, 0.35f);
            surf.raycastTarget = false;
            Center(surf.rectTransform);
            surf.rectTransform.sizeDelta = new Vector2(bgW, 6f);
            surf.rectTransform.anchoredPosition = new Vector2(0f, surface);
            var bed = NewUI("SeabedEdge", world).gameObject.AddComponent<Image>();
            bed.color = new Color(0.05f, 0.08f, 0.07f, 0.55f);
            bed.raycastTarget = false;
            Center(bed.rectTransform);
            bed.rectTransform.sizeDelta = new Vector2(bgW, 10f);
            bed.rectTransform.anchoredPosition = new Vector2(0f, -5f);

            RectTransform weedBack = Layer("WeedsBack", world);
            RectTransform fish = Layer("Fish", world);
            RectTransform whale = Layer("Whale", world);
            RectTransform chars = Layer("Melons", world);
            RectTransform fx = Layer("Fx", world);
            RectTransform weedFront = Layer("WeedsFront", world);

            // ---- UI
            RectTransform ui = NewUI("UI", canvasRect);
            Stretch(ui);

            RectTransform hud = NewUI("Hud", ui);
            hud.anchorMin = hud.anchorMax = new Vector2(0.5f, 1f);
            hud.anchoredPosition = new Vector2(0f, -(130f * K));
            Image hudIcon = UIImage("Icon", hud, Need(Art + "UI/main_ico.png"), new Vector2(0.5f, 0.5f));
            Image tens = UIImage("Tens", hud, Need(Art + "UI/msg_c1.png"), new Vector2(0.5f, 0.5f));
            Image ones = UIImage("Ones", hud, Need(Art + "UI/msg_c5.png"), new Vector2(0.5f, 0.5f));

            Image hint0 = UIImage("HintControl", ui, Need(Art + "UI/main_hint_0.png"), new Vector2(0.5f, 1f));
            hint0.rectTransform.anchoredPosition = new Vector2(0f, -(53f * K));
            Image hint1 = UIImage("HintCatch", ui, Need(Art + "UI/main_hint_1.png"), new Vector2(0.5f, 1f));
            hint1.rectTransform.anchoredPosition = new Vector2(0f, -(53f * K));

            // joystick + tutorial (anchored bottom-left, positioned in canvas units at runtime)
            RectTransform tutRing = UIImage("TutRing", ui, Need(Art + "UI/main_hint_circ.png"), Vector2.zero).rectTransform;
            Image tutHandImg = UIImage("TutHand", ui, Need(Art + "UI/main_hint_joy.png"), Vector2.zero);
            RectTransform tutHand = tutHandImg.rectTransform;
            tutHand.pivot = new Vector2(0.44f, 0.75f); // the knob drawn above the hand
            tutHand.localScale = Vector3.one * 1.1f;
            Image joyBaseImg = UIImage("JoyBase", ui, Need(Art + "UI/main_circ.png"), Vector2.zero);
            joyBaseImg.color = new Color(1f, 1f, 1f, 0.75f);
            Image joyKnobImg = UIImage("JoyKnob", ui, Need(Art + "UI/main_joy.png"), Vector2.zero);
            foreach (var r in new[] { tutRing, tutHand, joyBaseImg.rectTransform, joyKnobImg.rectTransform })
                r.anchoredPosition = new Vector2(540f, 470f);

            // upgrade popup -> CTA
            RectTransform up = NewUI("Upgrade", canvasRect);
            Stretch(up);
            var dim = up.gameObject.AddComponent<Image>();
            dim.color = new Color(0f, 0f, 0f, 0f);
            Image card = UIImage("Card", up, Need(Art + "UI/main_upgrade.png"), new Vector2(0.5f, 0.5f));
            card.rectTransform.anchoredPosition = new Vector2(0f, 80f);
            Image finger = UIImage("Finger", card.rectTransform, Need(Art + "UI/main_finger.png"), new Vector2(0.5f, 0.5f));
            finger.rectTransform.pivot = new Vector2(0.3f, 0.95f);
            finger.rectTransform.sizeDelta *= 1.4f;
            up.gameObject.SetActive(false);

            // ---- controller
            var ctrlGo = new GameObject("ControlWhalePLA");
            var bgm = ctrlGo.AddComponent<AudioSource>();
            bgm.playOnAwake = false;
            bgm.loop = true;
            bgm.clip = Clip("music");
            var ctrl = ctrlGo.AddComponent<ControlWhalePLA>();
            for (int i = 0; i < SfxPool; i++)
            {
                var src = ctrlGo.AddComponent<AudioSource>();
                src.playOnAwake = false;
                ctrl.sfxSources.Add(src);
            }
            ctrl.bgmSource = bgm;
            ctrl.BGM = bgm.clip;
            ctrl.canvasRect = canvasRect;
            ctrl.world = world;
            ctrl.skyStrip = sky;
            ctrl.waterStrip = water;
            ctrl.surfaceLine = surf.rectTransform;
            ctrl.weedBackRoot = weedBack;
            ctrl.fishRoot = fish;
            ctrl.whaleRoot = whale;
            ctrl.charRoot = chars;
            ctrl.fxRoot = fx;
            ctrl.weedFrontRoot = weedFront;
            ctrl.uiRoot = ui;
            ctrl.hud = hud;
            ctrl.hudIcon = hudIcon;
            ctrl.digitTens = tens;
            ctrl.digitOnes = ones;
            ctrl.hintControl = hint0;
            ctrl.hintCatch = hint1;
            ctrl.joyBase = joyBaseImg.rectTransform;
            ctrl.joyKnob = joyKnobImg.rectTransform;
            ctrl.tutRing = tutRing;
            ctrl.tutHand = tutHand;
            ctrl.upgradePanel = up.gameObject;
            ctrl.upgradeDim = dim;
            ctrl.upgradeCard = card.rectTransform;
            ctrl.upgradeFinger = finger.rectTransform;

            for (int s = 0; s < SkinNames.Length; s++)
            {
                for (int p = 0; p < 9; p++)
                {
                    ctrl.skinSprites.Add(Need(Art + "Chars/" + SkinNames[s] + "/msg_" + SkinNames[s] + "_" + PartNames[p] + ".png"));
                    float[] r = SkinRects[s];
                    ctrl.skinRects.Add(new Vector4(r[p * 4], r[p * 4 + 1], r[p * 4 + 2], r[p * 4 + 3]));
                }
            }
            for (int i = 0; i < WhaleNames.Length; i++)
            {
                ctrl.whaleSprites.Add(Need(Art + "Whale/" + WhaleNames[i] + ".png"));
                ctrl.whaleRects.Add(WhaleRects[i]);
            }
            for (int i = 0; i < 10; i++) ctrl.digits.Add(Need(Art + "UI/msg_c" + i + ".png"));
            ctrl.bloodSprite = Need(Art + "Env/msg_blood.png");
            ctrl.bloodChunkSprite = Need(Art + "Env/msg_bld.png");
            ctrl.bubbleSprite = Need(Art + "UI/main_joy.png");
            ctrl.fishSprite = Need(Art + "Env/msg_fish.png");
            ctrl.weedTall = Need(Art + "Env/msg_rast_0.png");
            ctrl.weedSmallA = Need(Art + "Env/msg_rast_1.png");
            ctrl.weedSmallB = Need(Art + "Env/msg_rast_2.png");

            ctrl.clickSfx = Clip("click");
            ctrl.hitSfx = Clip("push");
            ctrl.upgradeSfx = Clip("sell");
            ctrl.deathSfx = new List<AudioClip> { Clip("smert_0"), Clip("smert_1"), Clip("smert_2") };

            EditorSceneManager.SaveScene(scene, ScenePath);
            SetBuildScene();
            Debug.Log("[ControlWhaleBuilder] Built " + ScenePath);
        }

        // ------------------------------------------------------------ import

        /// <summary>Pixel art (characters, digits, pixel UI) = point filter; whale / gradients / circles = bilinear.</summary>
        static void ImportArt()
        {
            AssetDatabase.Refresh();
            foreach (string guid in AssetDatabase.FindAssets("t:Texture2D", new[] { Art.TrimEnd('/') }))
            {
                string path = AssetDatabase.GUIDToAssetPath(guid);
                var ti = AssetImporter.GetAtPath(path) as TextureImporter;
                if (ti == null) continue;
                string file = System.IO.Path.GetFileNameWithoutExtension(path);
                bool pixel = path.Contains("/Chars/") || file.StartsWith("msg_c") || file == "main_hint_0" || file == "main_hint_1" ||
                             file == "main_ico" || file == "main_finger" || file == "main_hint_joy" || file == "msg_fish";
                bool dirty = false;
                if (ti.textureType != TextureImporterType.Sprite) { ti.textureType = TextureImporterType.Sprite; dirty = true; }
                if (ti.spriteImportMode != SpriteImportMode.Single) { ti.spriteImportMode = SpriteImportMode.Single; dirty = true; }
                FilterMode fm = pixel ? FilterMode.Point : FilterMode.Bilinear;
                if (ti.filterMode != fm) { ti.filterMode = fm; dirty = true; }
                if (ti.textureCompression != TextureImporterCompression.Uncompressed) { ti.textureCompression = TextureImporterCompression.Uncompressed; dirty = true; }
                if (ti.mipmapEnabled) { ti.mipmapEnabled = false; dirty = true; }
                if (!ti.alphaIsTransparency) { ti.alphaIsTransparency = true; dirty = true; }
                if (ti.wrapMode != TextureWrapMode.Clamp) { ti.wrapMode = TextureWrapMode.Clamp; dirty = true; }
                if (ti.spritePixelsPerUnit != 100f) { ti.spritePixelsPerUnit = 100f; dirty = true; }
                if (ti.maxTextureSize < 4096) { ti.maxTextureSize = 4096; dirty = true; }
                if (dirty) ti.SaveAndReimport();
            }
        }

        static Sprite Need(string path)
        {
            Sprite s = AssetDatabase.LoadAssetAtPath<Sprite>(path);
            if (s == null) throw new System.InvalidOperationException("[ControlWhaleBuilder] Missing sprite " + path);
            return s;
        }

        static AudioClip Clip(string name)
        {
            var c = AssetDatabase.LoadAssetAtPath<AudioClip>(Snd + name + ".mp3");
            if (c == null) Debug.LogWarning("[ControlWhaleBuilder] Missing audio " + Snd + name + ".mp3");
            return c;
        }

        static void SetBuildScene()
        {
            var list = new List<EditorBuildSettingsScene> { new EditorBuildSettingsScene(ScenePath, true) };
            foreach (var s in EditorBuildSettings.scenes)
                if (s.path != ScenePath) list.Add(new EditorBuildSettingsScene(s.path, false));
            EditorBuildSettings.scenes = list.ToArray();
        }

        // ------------------------------------------------------------ helpers

        static RectTransform NewUI(string name, Transform parent)
        {
            var go = new GameObject(name, typeof(RectTransform));
            go.layer = 5;
            go.transform.SetParent(parent, false);
            return (RectTransform)go.transform;
        }

        static RectTransform Layer(string name, RectTransform parent)
        {
            RectTransform r = NewUI(name, parent);
            Center(r);
            return r;
        }

        static void Center(RectTransform r)
        {
            r.anchorMin = r.anchorMax = new Vector2(0.5f, 0.5f);
            r.pivot = new Vector2(0.5f, 0.5f);
            r.sizeDelta = Vector2.zero;
            r.anchoredPosition = Vector2.zero;
        }

        static RectTransform RawStrip(string name, RectTransform parent, string texPath, float width, float yMin, float yMax)
        {
            var img = NewUI(name, parent).gameObject.AddComponent<RawImage>();
            img.texture = AssetDatabase.LoadAssetAtPath<Texture2D>(texPath);
            img.raycastTarget = false;
            RectTransform r = img.rectTransform;
            r.anchorMin = r.anchorMax = new Vector2(0.5f, 0.5f);
            r.pivot = new Vector2(0.5f, 0f);
            r.sizeDelta = new Vector2(width, yMax - yMin);
            r.anchoredPosition = new Vector2(0f, yMin);
            return r;
        }

        static Image UIImage(string name, RectTransform parent, Sprite sp, Vector2 anchor)
        {
            RectTransform r = NewUI(name, parent);
            r.anchorMin = r.anchorMax = anchor;
            var img = r.gameObject.AddComponent<Image>();
            img.sprite = sp;
            img.raycastTarget = false;
            r.sizeDelta = sp.rect.size * K;
            return img;
        }

        static void Stretch(RectTransform r)
        {
            r.anchorMin = Vector2.zero;
            r.anchorMax = Vector2.one;
            r.offsetMin = Vector2.zero;
            r.offsetMax = Vector2.zero;
        }
    }
}
