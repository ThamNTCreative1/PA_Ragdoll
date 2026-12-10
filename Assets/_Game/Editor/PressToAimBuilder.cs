using System.Collections.Generic;
using TMPro;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.UI;

namespace MelonAd.EditorTools
{
    /// <summary>
    /// Builds Assets/_Game/Scenes/Main_PressToAim.unity (OBP_V19 "Press to aim, release to fire").
    /// Menu: Game/Press To Aim/Build Scene. Safe to re-run (scene is recreated).
    /// Art: Assets/_Game/Art/PressToAim (from presstoaim_assets.zip), audio: Assets/_Game/Audio/PressToAim.
    /// Characters/props are spawned at runtime by PressToAimPLA from the sprite references set here.
    /// </summary>
    public static class PressToAimBuilder
    {
        const string Root = "Assets/_Game/";
        const string Art = Root + "Art/PressToAim/";
        const string Snd = Root + "Audio/PressToAim/";
        const string TmpFontPath = Root + "Art/Fonts/BetterVCR SDF.asset";
        const string TmpOutlineDarkPath = Root + "Art/Fonts/BetterVCR SDF - Outline Dark.mat";
        const string TmpOutlineGreenPath = Root + "Art/Fonts/BetterVCR SDF - Outline Green.mat";
        const string ScenePath = Root + "Scenes/Main_PressToAim.unity";
        const int SfxPool = 8;

        static readonly string[] PartNames = { "Head", "UpperArm", "LowerArm", "Chest", "Hip", "UpperLeg", "LowerLeg" };

        [MenuItem("Game/Press To Aim/Build Scene")]
        public static void Build()
        {
            ImportArt();

            var font = AssetDatabase.LoadAssetAtPath<TMP_FontAsset>(TmpFontPath);
            var outlineDark = AssetDatabase.LoadAssetAtPath<Material>(TmpOutlineDarkPath);
            var outlineGreen = AssetDatabase.LoadAssetAtPath<Material>(TmpOutlineGreenPath);
            if (font == null)
            {
                Debug.LogError("[PressToAimBuilder] Missing " + TmpFontPath);
                return;
            }

            var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);

            var camGo = new GameObject("Main Camera");
            camGo.tag = "MainCamera";
            var cam = camGo.AddComponent<Camera>();
            cam.orthographic = true;
            cam.clearFlags = CameraClearFlags.SolidColor;
            cam.backgroundColor = new Color32(26, 27, 34, 255);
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

            // ---- world (shaken on hits); every child uses stage coordinates: origin bottom-center
            RectTransform world = NewUI("World", canvasRect);
            StretchBottomPivot(world);

            var wall = NewUI("Wall", world).gameObject.AddComponent<RawImage>();
            wall.texture = AssetDatabase.LoadAssetAtPath<Texture2D>(Art + "Env/wall_tile.png");
            wall.color = new Color32(150, 150, 160, 255);
            wall.raycastTarget = false;
            Stretch(wall.rectTransform, new Vector2(-100f, -100f), new Vector2(100f, 100f));

            var topShade = NewUI("TopShade", world).gameObject.AddComponent<Image>();
            topShade.sprite = LoadSprite(Art + "FX/shade.png");
            topShade.color = new Color(0.06f, 0.06f, 0.09f, 0.8f);
            topShade.raycastTarget = false;
            RectTransform ts = topShade.rectTransform;
            ts.anchorMin = new Vector2(0f, 1f);
            ts.anchorMax = Vector2.one;
            ts.pivot = new Vector2(0.5f, 1f);
            ts.offsetMin = new Vector2(-100f, -800f);
            ts.offsetMax = new Vector2(100f, 100f);

            var floor = NewUI("Floor", world).gameObject.AddComponent<RawImage>();
            floor.texture = AssetDatabase.LoadAssetAtPath<Texture2D>(Art + "Env/floor_tile.png");
            floor.raycastTarget = false;
            var floorEdge = NewUI("FloorEdge", world).gameObject.AddComponent<Image>();
            floorEdge.color = new Color32(58, 60, 74, 255);
            floorEdge.raycastTarget = false;

            RectTransform decals = NewUI("Decals", world);
            StretchBottomPivot(decals);
            RectTransform props = NewUI("Props", world);
            StretchBottomPivot(props);
            RectTransform chars = NewUI("Characters", world);
            StretchBottomPivot(chars);
            RectTransform fx = NewUI("Fx", world);
            StretchBottomPivot(fx);

            // floor gradient in front of everything that lies on the floor edge? no: behind props, above tiles
            var floorShade = NewUI("FloorShade", floor.rectTransform).gameObject.AddComponent<Image>();
            floorShade.sprite = LoadSprite(Art + "FX/shade.png");
            floorShade.color = new Color(0f, 0f, 0f, 0.55f);
            floorShade.raycastTarget = false;
            Stretch(floorShade.rectTransform);
            floorShade.rectTransform.localScale = new Vector3(1f, -1f, 1f);

            // ---- UI (not shaken)
            RectTransform ui = NewUI("UI", canvasRect);
            StretchBottomPivot(ui);

            RectTransform hud = NewUI("Hud", ui);
            hud.anchorMin = hud.anchorMax = new Vector2(0.5f, 1f);

            TMP_Text hint = NewText("HintText", ui, font, "PRESS TO AIM,\nRELEASE TO FIRE!", 84, Color.white, TextAlignmentOptions.Center);
            hint.rectTransform.sizeDelta = new Vector2(1000f, 260f);
            hint.lineSpacing = 18f;
            if (outlineDark != null) hint.fontSharedMaterial = outlineDark;

            Sprite arrowSp = LoadSprite(Art + "UI/arrow.png");
            RectTransform arrowUp = NewImage("ArrowUp", ui, arrowSp, new Vector2(80f, 96f));
            RectTransform arrowDown = NewImage("ArrowDown", ui, arrowSp, new Vector2(80f, 96f));
            arrowDown.localRotation = Quaternion.Euler(0f, 0f, 180f);

            RectTransform hand = NewImage("HandTutorial", ui, LoadSprite(Art + "UI/Pointer.png"), new Vector2(126f, 220f));
            hand.pivot = new Vector2(0.14f, 0.98f); // fingertip
            hand.localRotation = Quaternion.Euler(0f, 0f, 28f);
            hand.gameObject.SetActive(false);
            arrowUp.gameObject.SetActive(false);
            arrowDown.gameObject.SetActive(false);
            hint.gameObject.SetActive(false);

            var flash = NewUI("Flash", canvasRect).gameObject.AddComponent<Image>();
            Stretch(flash.rectTransform);
            flash.color = new Color(1f, 0.93f, 0.75f, 0f);
            flash.raycastTarget = false;

            // ---- endcard: dim + green "TAP TO TRY AGAIN" button over the wreck
            var endcard = NewUI("Endcard", canvasRect);
            StretchBottomPivot(endcard);
            var dim = endcard.gameObject.AddComponent<Image>();
            dim.color = new Color(0f, 0f, 0f, 0.18f);
            RectTransform btn = NewImage("TryAgainButton", endcard, LoadSprite(Art + "UI/button_base.png"), new Vector2(900f, 205f));
            TMP_Text btnLabel = NewText("Label", btn, font, "TAP TO TRY AGAIN", 62, Color.white, TextAlignmentOptions.Center);
            Stretch(btnLabel.rectTransform, new Vector2(60f, 14f), new Vector2(-60f, 0f));
            btnLabel.enableAutoSizing = true;
            btnLabel.fontSizeMin = 30f;
            btnLabel.fontSizeMax = 62f;
            if (outlineGreen != null) btnLabel.fontSharedMaterial = outlineGreen;
            var pulse = btn.gameObject.AddComponent<PulseScale>();
            pulse.amount = 0.05f;
            pulse.speed = 5f;
            endcard.gameObject.SetActive(false);

            // ---- controller
            var ctrlGo = new GameObject("PressToAimPLA");
            var bgm = ctrlGo.AddComponent<AudioSource>();
            bgm.playOnAwake = false;
            bgm.loop = true;
            bgm.clip = Clip("Comedy Voiceover Background Loop");
            var ctrl = ctrlGo.AddComponent<PressToAimPLA>();
            for (int i = 0; i < SfxPool; i++)
            {
                var src = ctrlGo.AddComponent<AudioSource>();
                src.playOnAwake = false;
                ctrl.sfxSources.Add(src);
            }
            ctrl.bgmSource = bgm;
            ctrl.BGM = bgm.clip;

            ctrl.scaler = scaler;
            ctrl.canvasRect = canvasRect;
            ctrl.world = world;
            ctrl.wallTiles = wall;
            ctrl.topShade = ts;
            ctrl.floorTiles = floor;
            ctrl.floorEdge = floorEdge.rectTransform;
            ctrl.decalRoot = decals;
            ctrl.propRoot = props;
            ctrl.charRoot = chars;
            ctrl.fxRoot = fx;
            ctrl.uiRoot = ui;
            ctrl.hintText = hint;
            ctrl.hud = hud;
            ctrl.hand = hand;
            ctrl.arrowUp = arrowUp;
            ctrl.arrowDown = arrowDown;
            ctrl.flash = flash;
            ctrl.endcard = endcard.gameObject;
            ctrl.endcardButton = btn;
            ctrl.endcardLabel = btnLabel;

            foreach (string n in PartNames)
            {
                ctrl.melonParts.Add(Need(Art + "Melon" + n + ".png"));
                ctrl.pumpkinParts.Add(Need(Art + "Pumpkin" + n + ".png"));
                ctrl.boneParts.Add(Need(Art + "Bones/Bone" + n + ".png"));
            }
            ctrl.postSprite = Need(Art + "Env/wall.png");
            ctrl.lockerSprite = Need(Art + "Env/weapon_locker.png");
            ctrl.lockerBrokenSprite = Need(Art + "Env/weapon_locker_broken.png");
            ctrl.gunSprite = Need(Art + "Weapons/gun.png");
            ctrl.axeSprite = Need(Art + "Weapons/axe.png");
            ctrl.rocketSprite = Need(Art + "Weapons/rocket_launcher.png");
            ctrl.appleSprite = Need(Art + "Weapons/apple.png");
            for (int i = 0; i < 4; i++) ctrl.appleShards.Add(Need(Art + "Weapons/apple_part" + i + ".png"));
            ctrl.bulletSprite = Need(Art + "Weapons/gun_ammo.png");
            ctrl.rocketAmmoSprite = Need(Art + "Weapons/rocket_ammo.png");
            ctrl.dashSprite = Need(Art + "UI/line.png");
            ctrl.glowSprite = Need(Art + "FX/Glow.png");
            ctrl.smokeSprite = Need(Art + "FX/Smoke.png");
            ctrl.pixelSprite = Need(Art + "FX/Pixel.png");
            ctrl.muzzleSprite = Need(Art + "FX/MuzzleFlash.png");
            ctrl.circleSprite = Need(Art + "FX/circle.png");

            ctrl.gunShotSfx = new List<AudioClip> { Clip("Gun Shot 1"), Clip("Gun Shot 2"), Clip("Gun Shot 3") };
            ctrl.appleSmashSfx = new List<AudioClip> { Clip("Apple Smash 01"), Clip("Apple Smash 02"), Clip("Apple Smash 03") };
            ctrl.goreSfx = new List<AudioClip> { Clip("GoreSplat1"), Clip("GoreSplat2") };
            ctrl.whooshSfx = Clip("whoosh");
            ctrl.axeHitSfx = Clip("Shield Hit 3");
            ctrl.effortSfx = Clip("Heavy_effort_05_short");
            ctrl.explosionSfx = Clip("Explosion_Blast");
            ctrl.gutsSfx = Clip("Guts Spilling");
            ctrl.joySfx = Clip("Male Joy Scream 2");

            EditorSceneManager.SaveScene(scene, ScenePath);
            SetBuildScene();
            Debug.Log("[PressToAimBuilder] Built " + ScenePath);
        }

        // ------------------------------------------------------------ import

        /// <summary>Pixel art: sprite, point filter, no compression, no mips. Tiles repeat (RawImage uvRect tiling).</summary>
        static void ImportArt()
        {
            AssetDatabase.Refresh();
            foreach (string guid in AssetDatabase.FindAssets("t:Texture2D", new[] { Art.TrimEnd('/') }))
            {
                string path = AssetDatabase.GUIDToAssetPath(guid);
                var ti = AssetImporter.GetAtPath(path) as TextureImporter;
                if (ti == null) continue;
                bool tile = path.EndsWith("wall_tile.png") || path.EndsWith("floor_tile.png");
                bool smooth = path.EndsWith("shade.png");
                bool dirty = false;
                if (ti.textureType != TextureImporterType.Sprite) { ti.textureType = TextureImporterType.Sprite; dirty = true; }
                if (ti.spriteImportMode != SpriteImportMode.Single) { ti.spriteImportMode = SpriteImportMode.Single; dirty = true; }
                FilterMode fm = smooth ? FilterMode.Bilinear : FilterMode.Point;
                if (ti.filterMode != fm) { ti.filterMode = fm; dirty = true; }
                if (ti.textureCompression != TextureImporterCompression.Uncompressed) { ti.textureCompression = TextureImporterCompression.Uncompressed; dirty = true; }
                if (ti.mipmapEnabled) { ti.mipmapEnabled = false; dirty = true; }
                if (!ti.alphaIsTransparency) { ti.alphaIsTransparency = true; dirty = true; }
                TextureWrapMode wm = tile ? TextureWrapMode.Repeat : TextureWrapMode.Clamp;
                if (ti.wrapMode != wm) { ti.wrapMode = wm; dirty = true; }
                if (ti.spritePixelsPerUnit != 100f) { ti.spritePixelsPerUnit = 100f; dirty = true; }
                if (dirty) ti.SaveAndReimport();
            }
        }

        static Sprite Need(string path)
        {
            Sprite s = AssetDatabase.LoadAssetAtPath<Sprite>(path);
            if (s == null) throw new System.InvalidOperationException("[PressToAimBuilder] Missing sprite " + path);
            return s;
        }

        static AudioClip Clip(string name)
        {
            var c = AssetDatabase.LoadAssetAtPath<AudioClip>(Snd + name + ".mp3");
            if (c == null) Debug.LogWarning("[PressToAimBuilder] Missing audio " + Snd + name + ".mp3");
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

        static Sprite LoadSprite(string path)
        {
            return AssetDatabase.LoadAssetAtPath<Sprite>(path);
        }

        static RectTransform NewUI(string name, Transform parent)
        {
            var go = new GameObject(name, typeof(RectTransform));
            go.layer = 5;
            go.transform.SetParent(parent, false);
            return (RectTransform)go.transform;
        }

        static RectTransform NewImage(string name, Transform parent, Sprite sp, Vector2 size)
        {
            RectTransform r = NewUI(name, parent);
            r.anchorMin = r.anchorMax = new Vector2(0.5f, 0f);
            r.sizeDelta = size;
            var img = r.gameObject.AddComponent<Image>();
            img.sprite = sp;
            img.raycastTarget = false;
            return r;
        }

        static TMP_Text NewText(string name, Transform parent, TMP_FontAsset font, string text, float size, Color color, TextAlignmentOptions align)
        {
            var t = NewUI(name, parent).gameObject.AddComponent<TextMeshProUGUI>();
            t.font = font;
            t.text = text;
            t.fontSize = size;
            t.color = color;
            t.alignment = align;
            t.textWrappingMode = TextWrappingModes.NoWrap;
            t.overflowMode = TextOverflowModes.Overflow;
            t.raycastTarget = false;
            return t;
        }

        static void StretchBottomPivot(RectTransform r)
        {
            Stretch(r);
            r.pivot = new Vector2(0.5f, 0f);
        }

        static void Stretch(RectTransform r)
        {
            Stretch(r, Vector2.zero, Vector2.zero);
        }

        static void Stretch(RectTransform r, Vector2 offMin, Vector2 offMax)
        {
            r.anchorMin = Vector2.zero;
            r.anchorMax = Vector2.one;
            r.offsetMin = offMin;
            r.offsetMax = offMax;
        }
    }
}
