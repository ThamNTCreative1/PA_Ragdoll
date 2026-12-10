using System.Collections.Generic;
using TMPro;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

namespace MelonAd.EditorTools
{
    /// <summary>
    /// Builds Assets/_Game/Scenes/Main_ExplosiveTap.unity: explosives inventory (top-left), monsters on the floor,
    /// hand tutorial over each explosive, tap -> bomb -> explosion; wave 2 tap -> endcard.
    /// Menu: Game/Explosive Tap/Build Scene. Safe to re-run (scene is recreated).
    /// Needs the fonts/materials created by WeaponInventoryBuilder (already in Art/Fonts).
    /// </summary>
    public static class ExplosiveTapBuilder
    {
        const string Root = "Assets/_Game/";
        const string IconDir = Root + "Art/Weapons/Icons/";
        const string UIDir = Root + "Art/Weapons/UI/";
        const string TmpFontPath = Root + "Art/Fonts/BetterVCR SDF.asset";
        const string TmpOutlineDarkPath = Root + "Art/Fonts/BetterVCR SDF - Outline Dark.mat";
        const string TmpOutlineGreenPath = Root + "Art/Fonts/BetterVCR SDF - Outline Green.mat";
        const string ScenePath = Root + "Scenes/Main_ExplosiveTap.unity";
        const int SfxPool = 6;

        // explosive slots: icon file, display name
        static readonly string[,] Explosives =
        {
            { "LuuDan", "GRENADE" },
            { "StickyBomb", "STICKY" },
            { "TNT", "TNT" },
            { "Min", "LANDMINE" },
            { "ClusterBomb", "CLUSTER" },
            { "BomHatNhan", "NUKE" },
        };

        static readonly string[] CharacterNames = { "Melon", "Pumpkin" };
        static readonly int[] WaveSkins = { 0, 1, 0, 1, 1, 0, 1, 0 };

        // panel grid (canvas units)
        const float Cell = 172f, Gap = 18f, Pad = 24f, NameH = 40f, HeaderH = 70f;

        static readonly Color TextLight = new Color32(236, 238, 242, 255);
        static readonly Color TextDim = new Color32(170, 176, 188, 255);

        [MenuItem("Game/Explosive Tap/Build Scene")]
        public static void Build()
        {
            ImportArt();

            var font = AssetDatabase.LoadAssetAtPath<TMP_FontAsset>(TmpFontPath);
            var outlineDark = AssetDatabase.LoadAssetAtPath<Material>(TmpOutlineDarkPath);
            var outlineGreen = AssetDatabase.LoadAssetAtPath<Material>(TmpOutlineGreenPath);
            if (font == null)
            {
                Debug.LogError("[ExplosiveTapBuilder] Missing " + TmpFontPath + " - run Game/Weapon Inventory/Build Scene once first.");
                return;
            }
            Sprite panelSp = LoadSprite(UIDir + "ui_panel.png");
            Sprite frameSp = LoadSprite(UIDir + "ui_slot_frame.png");
            Sprite selectSp = LoadSprite(UIDir + "ui_select_frame.png");
            Sprite btnSp = LoadSprite(UIDir + "ui_btn_green.png");
            Sprite headerSp = LoadSprite(UIDir + "ui_header.png");
            Texture2D bgTex = AssetDatabase.LoadAssetAtPath<Texture2D>(UIDir + "bg_default.png");

            var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);

            var camGo = new GameObject("Main Camera");
            camGo.tag = "MainCamera";
            var cam = camGo.AddComponent<Camera>();
            cam.orthographic = true;
            cam.clearFlags = CameraClearFlags.SolidColor;
            cam.backgroundColor = new Color32(24, 25, 32, 255);
            camGo.transform.position = new Vector3(0f, 0f, -10f);
            camGo.AddComponent<AudioListener>();

            var es = new GameObject("EventSystem");
            es.AddComponent<EventSystem>();
            es.AddComponent<StandaloneInputModule>();

            var canvasGo = new GameObject("Canvas", typeof(RectTransform));
            var canvas = canvasGo.AddComponent<Canvas>();
            canvas.renderMode = RenderMode.ScreenSpaceOverlay;
            var scaler = canvasGo.AddComponent<CanvasScaler>();
            scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
            scaler.screenMatchMode = CanvasScaler.ScreenMatchMode.Expand;
            scaler.referenceResolution = new Vector2(1080f, 1920f);
            canvasGo.AddComponent<GraphicRaycaster>();
            var canvasRect = (RectTransform)canvasGo.transform;

            // background
            var bg = NewUI("Background", canvasRect).gameObject.AddComponent<RawImage>();
            Stretch(bg.rectTransform);
            bg.texture = bgTex;
            bg.raycastTarget = false;

            // stage: floor, blood decals, monsters, fx (shaken on explosions)
            RectTransform stage = NewUI("Stage", canvasRect);
            Stretch(stage);
            RectTransform floor = NewUI("Floor", stage);
            floor.anchorMin = Vector2.zero;
            floor.anchorMax = new Vector2(1f, 0f);
            floor.pivot = new Vector2(0.5f, 0f);
            floor.offsetMin = new Vector2(-80f, 0f); // wider than the screen so the shake never shows an edge
            floor.offsetMax = new Vector2(80f, 384f);
            var floorImg = floor.gameObject.AddComponent<Image>();
            floorImg.color = new Color32(30, 31, 38, 255);
            floorImg.raycastTarget = false;
            var edge = NewUI("Edge", floor).gameObject.AddComponent<Image>();
            edge.color = new Color32(70, 74, 88, 255);
            edge.raycastTarget = false;
            edge.rectTransform.anchorMin = new Vector2(0f, 1f);
            edge.rectTransform.anchorMax = Vector2.one;
            edge.rectTransform.pivot = new Vector2(0.5f, 1f);
            edge.rectTransform.sizeDelta = new Vector2(0f, 12f);

            RectTransform decals = NewUI("Decals", stage);
            Stretch(decals);
            RectTransform monsters = NewUI("Monsters", stage);
            Stretch(monsters);
            RectTransform fx = NewUI("Fx", stage);
            Stretch(fx);

            // safe frame: inventory + hint + hand
            RectTransform safe = NewUI("SafeArea", canvasRect);
            Stretch(safe, new Vector2(24f, 20f), new Vector2(-24f, -120f));

            RectTransform panel = NewUI("InventoryPanel", safe);
            panel.anchorMin = panel.anchorMax = new Vector2(0f, 1f);
            panel.pivot = new Vector2(0f, 1f);
            panel.sizeDelta = new Vector2(Pad * 2f + Cell * 3f + Gap * 2f, Pad * 2f + HeaderH + (Cell + NameH) * 2f + Gap);
            panel.anchoredPosition = new Vector2(0f, -10f);
            var panelImg = panel.gameObject.AddComponent<Image>();
            panelImg.sprite = panelSp;
            panelImg.type = Image.Type.Sliced;
            panelImg.pixelsPerUnitMultiplier = 0.25f;

            RectTransform header = NewUI("Header", panel);
            header.anchorMin = new Vector2(0f, 1f);
            header.anchorMax = Vector2.one;
            header.pivot = new Vector2(0.5f, 1f);
            header.offsetMin = new Vector2(Pad, -Pad - HeaderH + 8f);
            header.offsetMax = new Vector2(-Pad, -Pad);
            var headerImg = header.gameObject.AddComponent<Image>();
            headerImg.sprite = headerSp;
            headerImg.type = Image.Type.Sliced;
            headerImg.pixelsPerUnitMultiplier = 0.25f;
            headerImg.raycastTarget = false;
            TMP_Text headerLabel = NewText("Label", header, font, "EXPLOSIVES", 44, TextLight, TextAlignmentOptions.Left);
            Stretch(headerLabel.rectTransform, new Vector2(18f, 0f), Vector2.zero);

            var slots = new List<RectTransform>();
            var icons = new List<Image>();
            for (int i = 0; i < Explosives.GetLength(0); i++)
            {
                string file = Explosives[i, 0], label = Explosives[i, 1];
                RectTransform slot = NewUI("Slot_" + file, panel);
                slot.anchorMin = slot.anchorMax = new Vector2(0f, 1f);
                slot.pivot = new Vector2(0.5f, 0.5f);
                slot.sizeDelta = new Vector2(Cell, Cell + NameH);
                int c = i % 3, row = i / 3;
                slot.anchoredPosition = new Vector2(Pad + c * (Cell + Gap) + Cell * 0.5f,
                    -(Pad + HeaderH + row * (Cell + NameH + Gap) + (Cell + NameH) * 0.5f));

                var icon = NewUI("Icon", slot).gameObject.AddComponent<Image>();
                icon.sprite = LoadSprite(IconDir + file + ".png");
                icon.raycastTarget = true;
                Stretch(icon.rectTransform, new Vector2(0f, NameH), Vector2.zero);
                var b = slot.gameObject.AddComponent<Button>();
                b.targetGraphic = icon;
                b.transition = Selectable.Transition.ColorTint;
                var cb = b.colors;
                cb.highlightedColor = Color.white;
                cb.selectedColor = Color.white;
                cb.pressedColor = new Color(0.75f, 0.75f, 0.75f, 1f);
                b.colors = cb;
                b.navigation = new Navigation { mode = Navigation.Mode.None };

                var frame = NewUI("Frame", slot).gameObject.AddComponent<Image>();
                frame.sprite = frameSp;
                frame.type = Image.Type.Sliced;
                frame.fillCenter = false;
                frame.pixelsPerUnitMultiplier = 0.2f;
                frame.raycastTarget = false;
                Stretch(frame.rectTransform, new Vector2(0f, NameH), Vector2.zero);

                TMP_Text name = NewText("Name", slot, font, label, 26, TextDim, TextAlignmentOptions.Center);
                name.rectTransform.anchorMin = Vector2.zero;
                name.rectTransform.anchorMax = new Vector2(1f, 0f);
                name.rectTransform.pivot = new Vector2(0.5f, 0f);
                name.rectTransform.offsetMin = new Vector2(-10f, 0f);
                name.rectTransform.offsetMax = new Vector2(10f, NameH - 2f);
                slots.Add(slot);
                icons.Add(icon);
            }

            var selFrame = NewUI("SelectFrame", panel).gameObject.AddComponent<Image>();
            selFrame.sprite = selectSp;
            selFrame.type = Image.Type.Sliced;
            selFrame.fillCenter = false;
            selFrame.pixelsPerUnitMultiplier = 0.4f;
            selFrame.raycastTarget = false;
            selFrame.gameObject.SetActive(false);

            // "Tap to Choose" pill
            RectTransform pill = NewUI("HintPill", safe);
            pill.anchorMin = pill.anchorMax = new Vector2(0.5f, 0.56f);
            pill.sizeDelta = new Vector2(620f, 120f);
            var pillImg = pill.gameObject.AddComponent<Image>();
            pillImg.sprite = panelSp;
            pillImg.type = Image.Type.Sliced;
            pillImg.pixelsPerUnitMultiplier = 0.25f;
            pillImg.color = new Color(1f, 1f, 1f, 0.92f);
            pillImg.raycastTarget = false;
            TMP_Text pillLabel = NewText("Label", pill, font, "Tap to Choose", 60, Color.white, TextAlignmentOptions.Center);
            Stretch(pillLabel.rectTransform, new Vector2(0f, 6f), Vector2.zero);
            if (outlineDark != null) pillLabel.fontSharedMaterial = outlineDark;

            // hand (fingertip = pivot), drawn above the panel
            RectTransform hand = NewUI("HandTutorial", safe);
            hand.anchorMin = hand.anchorMax = new Vector2(0.5f, 0.5f);
            hand.pivot = new Vector2(0.33f, 0.97f);
            hand.sizeDelta = new Vector2(150f, 193f);
            var handImg = hand.gameObject.AddComponent<Image>();
            handImg.sprite = LoadSprite(Root + "Art/Sprites/finger.png");
            handImg.raycastTarget = false;
            hand.gameObject.SetActive(false);

            // screen flash
            var flash = NewUI("Flash", canvasRect).gameObject.AddComponent<Image>();
            Stretch(flash.rectTransform);
            flash.color = new Color(1f, 0.95f, 0.8f, 0f);
            flash.raycastTarget = false;

            // wave banner
            TMP_Text wave = NewText("WaveText", canvasRect, font, "NEW WAVE!", 120, new Color32(255, 196, 40, 255), TextAlignmentOptions.Center);
            wave.rectTransform.anchorMin = wave.rectTransform.anchorMax = new Vector2(0.5f, 0.62f);
            wave.rectTransform.sizeDelta = new Vector2(1000f, 200f);
            if (outlineDark != null) wave.fontSharedMaterial = outlineDark;
            wave.gameObject.SetActive(false);

            // endcard
            GameObject endcard;
            Button playBtn, endcardBtn;
            BuildEndcard(canvasRect, font, outlineDark, outlineGreen, btnSp, out endcard, out playBtn, out endcardBtn);

            // controller
            var ctrlGo = new GameObject("ExplosiveTapPLA");
            var bgm = ctrlGo.AddComponent<AudioSource>();
            bgm.playOnAwake = false;
            bgm.loop = true;
            bgm.clip = AssetDatabase.LoadAssetAtPath<AudioClip>(Root + "Audio/music.mp3");
            var ctrl = ctrlGo.AddComponent<ExplosiveTapPLA>();
            for (int i = 0; i < SfxPool; i++)
            {
                var src = ctrlGo.AddComponent<AudioSource>();
                src.playOnAwake = false;
                ctrl.sfxSources.Add(src);
            }
            ctrl.bgmSource = bgm;
            ctrl.BGM = bgm.clip;
            ctrl.BGTexture = bgTex;
            ctrl.selectSfx = AssetDatabase.LoadAssetAtPath<AudioClip>(Root + "Audio/Weapons/sfx_Select.mp3");
            ctrl.clickSfx = AssetDatabase.LoadAssetAtPath<AudioClip>(Root + "Audio/Weapons/sfx_ButtonClick.mp3");
            ctrl.boomSfx = AssetDatabase.LoadAssetAtPath<AudioClip>(Root + "Audio/Thunder Sound effect (mp3cut.net).mp3");
            ctrl.hurtSfx = AssetDatabase.LoadAssetAtPath<AudioClip>(Root + "Audio/hurt.mp3");

            ctrl.scaler = scaler;
            ctrl.background = bg;
            ctrl.canvasRect = canvasRect;
            ctrl.stage = stage;
            ctrl.floor = floor;
            ctrl.decalRoot = decals;
            ctrl.monsterRoot = monsters;
            ctrl.fxRoot = fx;
            ctrl.safeRoot = safe;
            ctrl.panel = panel;
            ctrl.slots = slots;
            ctrl.slotIcons = icons;
            foreach (string model in new[] { "Grenade", "StickyBomb", "TNT", "Landmine", "ClusterBomb", "Nuke" })
                ctrl.bombModels.Add(AssetDatabase.LoadAssetAtPath<BombModel>(Root + "Art/Weapons/Resources/BombModels/" + model + ".asset"));
            ctrl.selectFrame = selFrame;
            ctrl.nameHeight = NameH;
            ctrl.hintPill = pill;
            ctrl.hintLabel = pillLabel;
            ctrl.hand = hand;
            ctrl.handImage = handImg;
            ctrl.flash = flash;
            ctrl.waveText = wave;
            ctrl.endcard = endcard;
            ctrl.playButton = playBtn;
            ctrl.endcardButton = endcardBtn;
            ctrl.circle = FirstSprite(Root + "Art/Generated/circle.png");
            ctrl.square = LoadSprite(Root + "Art/Sprites/blood.png");

            for (int i = 0; i < CharacterNames.Length; i++) ExtractRig(i, ctrl);
            ctrl.waveSkins = new List<int>(WaveSkins);

            EditorSceneManager.SaveScene(scene, ScenePath);
            SetBuildScene();
            Debug.Log("[ExplosiveTapBuilder] Built " + ScenePath);
        }

        static void ExtractRig(int skin, ExplosiveTapPLA ctrl)
        {
            ctrl.rigSkins.Add(new ExplosiveTapPLA.RigSkin
            {
                hipY = 2.46f, neckY = 4.19f, shoulderY = 4.19f, top = 5.17f, width = 1.38f
            });

            AddPart("LowerLeg", ExplosiveTapPLA.GLegL, -0.21f, 0.65f, 2);
            AddPart("UpperLeg", ExplosiveTapPLA.GLegL, -0.21f, 1.81f, 1);
            AddPart("LowerLeg", ExplosiveTapPLA.GLegR, 0.21f, 0.65f, 8);
            AddPart("UpperLeg", ExplosiveTapPLA.GLegR, 0.21f, 1.81f, 7);
            AddPart("Hip", ExplosiveTapPLA.GBody, 0f, 2.84f, 5);
            AddPart("Chest", ExplosiveTapPLA.GBody, 0f, 3.69f, 6);
            AddPart("Head", ExplosiveTapPLA.GHead, 0f, 4.67f, 12);
            AddPart("UpperArm", ExplosiveTapPLA.GArmL, -0.49f, 3.54f, 0);
            AddPart("LowerArm", ExplosiveTapPLA.GArmL, -0.49f, 2.39f, 1);
            AddPart("UpperArm", ExplosiveTapPLA.GArmR, 0.49f, 3.54f, 13);
            AddPart("LowerArm", ExplosiveTapPLA.GArmR, 0.49f, 2.39f, 14);

            void AddPart(string name, int group, float x, float y, int order)
            {
                string path = Root + "Art/PressToAim/" + CharacterNames[skin] + name + ".png";
                Sprite sprite = LoadSprite(path);
                if (sprite == null) throw new System.InvalidOperationException("Missing character sprite at " + path);
                ctrl.rigParts.Add(new ExplosiveTapPLA.RigPart
                {
                    skin = skin, group = group, sprite = sprite, pos = new Vector2(x, y),
                    size = sprite.rect.size / 10f, order = order
                });
            }
        }

        static void BuildEndcard(RectTransform canvas, TMP_FontAsset font, Material outlineDark, Material outlineGreen, Sprite btnSp,
            out GameObject endcard, out Button play, out Button whole)
        {
            var overlay = new GameObject("Endcard", typeof(RectTransform), typeof(Image));
            overlay.layer = 5;
            var root = (RectTransform)overlay.transform;
            root.SetParent(canvas, false);
            Stretch(root);
            var overlayImg = overlay.GetComponent<Image>();
            overlayImg.color = new Color32(17, 21, 30, 255);
            whole = overlay.AddComponent<Button>();
            whole.transition = Selectable.Transition.None;
            whole.navigation = new Navigation { mode = Navigation.Mode.None };

            var logoTex = AssetDatabase.LoadAssetAtPath<Texture2D>(UIDir + "endcard_logo.png");
            var logo = NewUI("Logo", root).gameObject.AddComponent<RawImage>();
            logo.texture = logoTex;
            logo.raycastTarget = false;

            TMP_Text title = NewText("GameTitle", root, font, "Ragdoll Sandbox:\nNight Monster", 144, Color.white, TextAlignmentOptions.Center);
            title.enableAutoSizing = true;
            title.fontSizeMin = 40f;
            title.fontSizeMax = 144f;
            if (outlineDark != null) title.fontSharedMaterial = outlineDark;

            RectTransform btn = NewUI("PlayButton", root);
            var btnImg = btn.gameObject.AddComponent<Image>();
            btnImg.sprite = btnSp;
            btnImg.type = Image.Type.Sliced;
            btnImg.pixelsPerUnitMultiplier = 0.15f;
            play = btn.gameObject.AddComponent<Button>();
            play.targetGraphic = btnImg;
            play.transition = Selectable.Transition.None;
            play.navigation = new Navigation { mode = Navigation.Mode.None };
            TMP_Text label = NewText("Label", btn, font, "PLAY", 80, Color.white, TextAlignmentOptions.Center);
            Stretch(label.rectTransform, new Vector2(0f, 14f), Vector2.zero);
            label.enableAutoSizing = true;
            label.fontSizeMin = 30f;
            label.fontSizeMax = 90f;
            if (outlineGreen != null) label.fontSharedMaterial = outlineGreen;
            btn.gameObject.AddComponent<PulseScale>();

            var layout = overlay.AddComponent<EndcardLayout>();
            layout.logo = logo.rectTransform;
            layout.title = title.rectTransform;
            layout.play = btn;
            overlay.SetActive(false);
            endcard = overlay;
        }

        static void SetBuildScene()
        {
            var list = new List<EditorBuildSettingsScene> { new EditorBuildSettingsScene(ScenePath, true) };
            foreach (var s in EditorBuildSettings.scenes)
                if (s.path != ScenePath) list.Add(new EditorBuildSettingsScene(s.path, false));
            EditorBuildSettings.scenes = list.ToArray();
        }

        /// <summary>All art is already imported as sprites (shared with other scenes): only refresh, never touch importers.</summary>
        static void ImportArt()
        {
            AssetDatabase.Refresh();
        }

        /// <summary>First sprite in the file (works for Single and Multiple sprite textures).</summary>
        static Sprite FirstSprite(string path)
        {
            Sprite s = AssetDatabase.LoadAssetAtPath<Sprite>(path);
            if (s != null) return s;
            foreach (Object o in AssetDatabase.LoadAllAssetsAtPath(path))
                if (o is Sprite) return (Sprite)o;
            return null;
        }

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
