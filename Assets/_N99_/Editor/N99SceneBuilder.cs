using System.Collections.Generic;
using _Project.Scripts.CameraRig;
using _Project.Scripts.CameraRig.UI;
using _Project.Scripts.Interaction;
using _Project.Scripts.Palette;
using _Project.Scripts.Palette.UI;
using _Project.Scripts.Tutorial.Config;
using _Project.Scripts.World;
using N99.Playable;
using Sandbox.Character;
using Sandbox.Core;
using Sandbox.Interaction;
using TMPro;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

namespace N99.EditorTools
{
    /// <summary>
    /// Builds Assets/_N99_/Scenes/N99_Tutorial.unity: the game's Gameplay screen (palette, top-right buttons, zoom
    /// slider, grid background, Lvl1 stone frame) with the onboarding tutorial, ported systems and the playable's
    /// store rules. Menu: Game/N99/Build Scene. Safe to re-run.
    /// </summary>
    public static class N99SceneBuilder
    {
        const string Root = "Assets/_N99_/";
        const string ScenePath = Root + "Scenes/N99_Tutorial.unity";
        const string UiPrefabs = Root + "Prefabs/UI/";
        const string CharSprites = Root + "Art/NewSprites/Characters/";

        // The game's character palette order (SO_CharacterConfigDataModel): name, prefab under Prefabs/Character.
        // Every source human/zombie is a sprite variant of BaseHuman/Base_Zombie. Size budget (plan addendum,
        // Task 15): only 8 human + zombie pairs are kept so every source monster fits; the others (Traveller,
        // Reaver, Survivor, TheRam, DJMonopoli, Alien, WinterGuy = Human/Zombie_4,5,6,7,9,10,15) were removed with
        // their prefabs and sprites. TheDeer stays cell 0 (tutorial step 1). A cell whose prefab is missing is
        // dropped by BuildPaletteTabs.
        internal static readonly string[,] Items =
        {
            { "TheDeer", "Humans/Human_11" }, { "TheDeerZombie", "Zombies/Zombie_11" },
            { "PennyPiggy", "Humans/Human_1" }, { "PennyPiggyZombie", "Zombies/Zombie_1" },
            { "Zizzy", "Humans/Human_2" }, { "ZizzyZombie", "Zombies/Zombie_2" },
            { "SaintNikilis", "Humans/Human_3" }, { "SaintNikilisZombie", "Zombies/Zombie_3" },
            { "Huggy", "Humans/Human_13" }, { "HuggyZombie", "Zombies/Zombie_13" },
            { "Lily", "Humans/Human_12" }, { "LilyZombie", "Zombies/Zombie_12" },
            { "TheOwl", "Humans/Human_14" }, { "TheOwlZombie", "Zombies/Zombie_14" },
            { "SabrinaBrite", "Humans/Human_8" }, { "SabrinaBriteZombie", "Zombies/Zombie_8" },
        };

        // Tab order in the game: Character, Monster, Weapon, Bomb, Props, Outfit, Tile.
        static readonly string[] TabIcons = { "character", "monster", "weapon", "explosive", "props", "outfit", "build" };
        internal static readonly string[] TabCategories = { "Character", "Monster", "Weapon", "Bomb", "Prop", "Outfit", "Tile" };
        static readonly PaletteItemKind[] TabKinds =
        {
            PaletteItemKind.Character, PaletteItemKind.Monster, PaletteItemKind.Weapon, PaletteItemKind.Bomb,
            PaletteItemKind.Prop, PaletteItemKind.Outfit, PaletteItemKind.Tile,
        };

        // The other tabs' final item lists (spec 5.3-5.8): tab index, display name, prefab file name (found anywhere
        // under Prefabs/), icon path under Root ("" = the prefab's first sprite). A cell whose prefab does not
        // exist yet is skipped, so each later task only adds its prefabs and rebuilds.
        static readonly string[,] TabItems =
        {
            // Monster tab. Portrait lays the grid out column by column (0 top, 1 bottom, 2 top, ...), so the even cells
            // 0/2/4 form the top row: the tutorial's three monsters sit there.
            { "1", "VerityMonster", "VerityMonster", "Art/NewSprites/Characters/VerityMonster/VerityMonster_Icon.png" }, { "1", "HuggyWuggyMonster", "HuggyWuggyMonster", "" },
            { "1", "Verity", "Verity", "Art/NewSprites/Characters/Verity/Verity_Icon.png" }, { "1", "HuggyWuggyNightmare", "HuggyWuggyNightmare", "" },
            { "1", "ThePrototype", "ThePrototype", "Art/NewSprites/Characters/ThePrototype/ThePrototype_Icon.png" }, { "1", "MamaLongLegs", "MamaLongLegs", "Art/NewSprites/Characters/MamaLongLegs/MamaLong_Icon.png" },
            { "1", "Catnap", "Catnap", "Art/NewSprites/Characters/Catnap/Catnap_Icon.png" },
            { "1", "BoxyBoo", "BoxyBoo", "Art/NewSprites/Characters/BoxyBoo/BoxyBoo_Icon.png" },
            { "1", "DoctorHarley", "DoctorHarley", "Art/NewSprites/Characters/DoctorHarley/DoctorHarley_Icon.png" },
            { "1", "Doey", "Doey", "Art/NewSprites/Characters/Doey/Doey_Icon.png" },
            { "1", "EvilDoey", "EvilDoey", "Art/NewSprites/Characters/EvilDoey/EvilDoey_Icon.png" },
            { "1", "KissyMissy", "KissyMissy", "Art/NewSprites/Characters/KissyMissy/KissyMissy_Icon.png" },
            { "1", "TheDeer", "TheDeer", "Art/NewSprites/Characters/TheDeerMonster/DeerMonster_Head.png" },
            { "1", "Yarnaby", "Yarnaby", "Art/NewSprites/Characters/Yarnaby/Yarnaby_Icon.png" },
            { "2", "Shotgun", "WeaponShotgun", "" }, { "2", "Pistol", "WeaponPistol", "" }, { "2", "Axe", "WeaponAxe", "" },
            { "2", "IceGun", "WeaponIceGun", "" }, { "2", "RicochetGun", "WeaponRicochetGun", "" },
            { "3", "Grenade", "Bomb_Grenade", "" }, { "3", "TNT", "Bomb_TNT", "" }, { "3", "Mine", "Bomb_Mine", "" }, { "3", "Atomic", "Bomb_Atomic", "" },
            { "4", "Crate", "Breakable_Crate", "Art/NewSprites/furniture/icons/icon_furniture_crate.png" }, { "4", "Chair", "Breakable_Chair", "Art/NewSprites/furniture/icons/icon_furniture_chair.png" },
            { "4", "Bed", "Breakable_Bed", "Art/NewSprites/furniture/icons/icon_furniture_bed.png" }, { "4", "Ham", "Breakable_Ham", "Art/NewSprites/furniture/icons/icon_furniture_ham.png" },
            { "4", "Radish", "Breakable_Radish", "Art/NewSprites/furniture/icons/icon_furniture_radish.png" }, { "4", "PottedFlower", "Breakable_Potted_Flower", "Art/NewSprites/furniture/icons/icon_furniture_potted_plant.png" },
            { "5", "Helmet_00", "Helmet_00", "" }, { "5", "Helmet_01", "Helmet_01", "" }, { "5", "Helmet_02", "Helmet_02", "" }, { "5", "Helmet_03", "Helmet_03", "" },
            { "6", "BirchBark", "PlacedTile_tile_birch_bark", "" }, { "6", "BlueIceBricks", "PlacedTile_tile_blue_ice_bricks", "" },
            { "6", "Dirt", "PlacedTile_tile_dirt", "" },
        };

        const int TileLayer = 11;

        [MenuItem("Game/N99/Build Scene")]
        public static void Build()
        {
            FixImports();
            N99TextureSetup.Apply();
            N99DamageSetup.Apply();
            N99BreakableSetup.Apply();
            N99BombSetup.Apply();
            N99EquipmentSetup.Apply();
            N99TileSetup.Apply();
            N99WeaponSetup.Apply();
            N99ZombieSetup.Apply();
            N99MonsterSetup.Apply();
            var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);

            // ---------- camera ----------
            var camGo = new GameObject("Main Camera") { tag = "MainCamera" };
            var cam = camGo.AddComponent<Camera>();
            cam.orthographic = true;
            cam.orthographicSize = 3.655f;
            cam.clearFlags = CameraClearFlags.SolidColor;
            cam.backgroundColor = new Color(0.09f, 0.10f, 0.08f, 1f);
            cam.nearClipPlane = -50f; cam.farClipPlane = 50f;
            camGo.transform.position = new Vector3(0f, 0f, -10f);
            camGo.AddComponent<AudioListener>();
            camGo.AddComponent<_Project.Scripts.Bomb.CameraShake>();

            var es = new GameObject("EventSystem");
            es.AddComponent<EventSystem>();
            es.AddComponent<StandaloneInputModule>();

            new GameObject("CharacterTickSystem").AddComponent<CharacterTickSystem>();
            new GameObject("BlastQueue").AddComponent<_Project.Scripts.Bomb.BlastQueueRunner>();
            new GameObject("BloodFx").AddComponent<Sandbox.Combat.BloodFx>()
                .Configure(AssetDatabase.LoadAssetAtPath<GameObject>(N99DamageSetup.BloodPrefab));

            // ---------- world ----------
            var world = new GameObject("World").transform;
            BuildWorld(world);
            var characters = new GameObject("Characters").transform;
            var items = new GameObject("Items").transform;
            items.SetParent(world, false);

            // ---------- gameplay systems (the game's Interaction object) ----------
            var gameplay = new GameObject("Gameplay");
            var sfx = gameplay.AddComponent<AudioSource>();
            sfx.playOnAwake = false;
            var music = gameplay.AddComponent<AudioSource>();
            music.playOnAwake = false; music.loop = true; music.volume = 0.6f;
            var gesture = gameplay.AddComponent<PointerGestureInput>();
            var drag = gameplay.AddComponent<DragController>();
            SetFields(drag, ("cam", cam), ("proxyMass", 0.30708244f), ("throwSpeedDivisor", 75f), ("referenceOrthographicSize", 3.655f));
            var pan = gameplay.AddComponent<CameraPanController>();
            SetFields(pan, ("cam", cam), ("panTransform", camGo.transform), ("panMin", new Vector2(-16f, -9.6f)), ("panMax", new Vector2(22.4f, 14.72f)), ("smoothTime", 0.075f));
            var placement = gameplay.AddComponent<CharacterPlacementController>();
            SetFields(placement, ("cam", cam), ("placeSound", Clip("itemDrop")), ("audioSource", sfx),
                ("spawnEffectPrefab", AssetDatabase.LoadAssetAtPath<GameObject>(Root + "Prefabs/VFX 2/VFX_Respawn.prefab")), ("characterRoot", characters), ("itemRoot", items));
            var eraseTool = gameplay.AddComponent<EraseTool>();
            eraseTool.Drag = drag;
            placement.EraseTool = eraseTool;
            var ropeTool = gameplay.AddComponent<_Project.Scripts.Rope.RopeTool>();
            ropeTool.Configure(AssetDatabase.LoadAssetAtPath<Sprite>(Root + "Art/NewSprites/Items/link_rope/link_rope.png"),
                AssetDatabase.LoadAssetAtPath<Sprite>(Root + "Art/NewSprites/Items/link_rope/link_anchor.png"),
                AssetDatabase.GetBuiltinExtraResource<Material>("Sprites-Default.mat"), items);
            placement.RopeTool = ropeTool;
            EditorUtility.SetDirty(placement);

            // placed tiles (Tile tab): the grid self-wires placement.TilePlacer, eraseTool.TileEraser, BombBlast.TileDamage
            var tileGrid = new GameObject("PlacedTiles").AddComponent<PlacedTileGrid>();
            tileGrid.transform.SetParent(world, false);
            tileGrid.Configure(placement, eraseTool, tileGrid.transform);

            // ---------- UI canvas ----------
            var canvasGo = new GameObject("Canvas", typeof(RectTransform));
            var canvas = canvasGo.AddComponent<Canvas>();
            canvas.renderMode = RenderMode.ScreenSpaceOverlay;
            var scaler = canvasGo.AddComponent<CanvasScaler>();
            scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
            scaler.screenMatchMode = CanvasScaler.ScreenMatchMode.Expand;
            scaler.referenceResolution = new Vector2(1920f, 1080f);
            canvasGo.AddComponent<GraphicRaycaster>();

            // zoom slider (game prefab) and top-right buttons (game prefab), drawn under the palette
            GameObject zoomPanel = Spawn(UiPrefabs + "ZoomPanel/ZoomPanel.prefab", canvasGo.transform);
            var zoomInput = zoomPanel.GetComponentInChildren<ZoomSliderInput>(true);
            var zoomCtl = gameplay.AddComponent<CameraZoomController>();
            zoomCtl.Configure(cam, zoomInput);

            GameObject settingPanel = Spawn(UiPrefabs + "SettingsPanel/SettingPanel.prefab", canvasGo.transform);
            HideChild(settingPanel.transform, "Target/GameSpeedPanel/GameSpeedBox");
            HideChild(settingPanel.transform, "Target/SettingBox");
            var menuButtons = new List<Button>(settingPanel.GetComponentsInChildren<Button>(false));

            // palette (game prefab)
            GameObject palettePanel = Spawn(UiPrefabs + "PaletteMenuPanel/PalettePanel.prefab", canvasGo.transform);
            var paletteRoot = (RectTransform)palettePanel.transform;
            var sliding = (RectTransform)paletteRoot.Find("SlidingRoot");
            var categoryPane = (RectTransform)sliding.Find("CategoryPane");
            var categoryContent = (RectTransform)categoryPane.Find("Viewport/Content");
            var itemPane = (RectTransform)sliding.Find("ItemPane");
            var itemGrid = (RectTransform)itemPane.Find("ItemGrid");
            var itemViewport = (RectTransform)itemGrid.Find("Viewport");
            var itemContent = (RectTransform)itemViewport.Find("Content");
            var scrollbar = (RectTransform)itemPane.Find("Scrollbar");
            var buttonColumn = (RectTransform)sliding.Find("ButtonColumn");

            // item cells, one list per tab (all in the shared grid content; the palette shows the active tab's)
            List<PaletteTab> tabs = BuildPaletteTabs(itemContent);

            // category tabs
            var tabButtons = new List<Button>();
            GameObject tabPrefab = AssetDatabase.LoadAssetAtPath<GameObject>(UiPrefabs + "PaletteMenuPanel/PaletteCategoryButton.prefab");
            for (int i = 0; i < TabIcons.Length; i++)
            {
                var tab = (GameObject)PrefabUtility.InstantiatePrefab(tabPrefab, categoryContent);
                PrefabUtility.UnpackPrefabInstance(tab, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction);
                tab.name = "Tab_" + TabIcons[i];
                var icon = tab.transform.Find("Icon").GetComponent<Image>();
                icon.sprite = Sprite(Root + "Art/NewSprites/category_tabs/icon_category_" + TabIcons[i] + ".png");
                GameObject outline = tab.transform.Find("SelectionOutline").gameObject;
                outline.SetActive(i == 0);
                var tabButton = tab.GetComponent<Button>();
                tabButtons.Add(tabButton);
                tabs[i].tabButton = tabButton;
                tabs[i].selectionOutline = outline;
            }

            var scroll = itemGrid.GetComponent<ScrollRect>();
            scroll.content = itemContent;
            scroll.viewport = itemViewport;
            scroll.horizontal = false;
            scroll.vertical = true;
            scroll.movementType = ScrollRect.MovementType.Elastic;
            scroll.verticalScrollbar = scrollbar.GetComponent<Scrollbar>();
            scroll.verticalScrollbarVisibility = ScrollRect.ScrollbarVisibility.Permanent;
            var adapter = itemGrid.GetComponent<PaletteItemGridAdapter>();
            SetFields(adapter, ("scroll", scroll));
            var paletteCtl = palettePanel.GetComponent<PalettePanelController>();
            SetFields(paletteCtl, ("grid", adapter));
            paletteCtl.Configure(placement, tabs); // also hands the active tab's cells to the grid

            // tool column
            Button toggle = buttonColumn.Find("ToggleButton").GetComponent<Button>();
            Button mode = buttonColumn.Find("ModeButton").GetComponent<Button>();
            Button eraseBtn = buttonColumn.Find("EraseButton").GetComponent<Button>();
            Button resetBtn = buttonColumn.Find("ClearButton").GetComponent<Button>();
            Button ropeBtn = buttonColumn.Find("RopeButton").GetComponent<Button>();
            var inert = new List<Button>();
            foreach (Button b in tabButtons) b.gameObject.AddComponent<ButtonPressEffect>();
            inert.AddRange(menuButtons);
            foreach (Transform t in buttonColumn) t.gameObject.AddComponent<ButtonPressEffect>();
            foreach (Button b in menuButtons) b.gameObject.AddComponent<ButtonPressEffect>();

            // ---------- layout (portrait / landscape) ----------
            var layout = canvasGo.AddComponent<N99Layout>();
            layout.Configure(scaler, cam, paletteRoot, categoryPane, categoryContent, itemPane, itemViewport, scroll, itemContent, scrollbar,
                buttonColumn, adapter, (RectTransform)zoomInput.transform, (RectTransform)settingPanel.transform.Find("Target"), paletteCtl);

            var tools = palettePanel.AddComponent<N99PaletteTools>();
            tools.Configure(paletteCtl, placement, layout, sliding, paletteRoot, toggle, mode, mode.GetComponent<Image>(), inert.ToArray());
            tools.ConfigureErase(eraseTool, eraseBtn, eraseBtn.GetComponent<Image>(), resetBtn);
            tools.ConfigureRope(ropeTool, ropeBtn, ropeBtn.GetComponent<Image>());

            // ---------- tutorial ----------
            var tutorialGo = new GameObject("Tutorial");
            var runner = tutorialGo.AddComponent<N99TutorialRunner>();
            runner.Configure(AssetDatabase.LoadAssetAtPath<TutorialConfig>(Root + "Catalog/Tutorials/SO_Tutorial_Onboarding.asset"), canvas, cam,
                paletteCtl, adapter, placement, gesture, pan);
            // Monster-spawn tutorial (spawn Verity Monster, then drag it) is the one this playable runs; switch the
            // runner's Mode back to Onboarding in the Inspector for the character tutorial.
            runner.ConfigureMonsterSpawn(N99TutorialMode.MonsterSpawn,
                AssetDatabase.LoadAssetAtPath<TutorialConfig>(Root + "Catalog/Tutorials/SO_Tutorial_MonsterSpawn.asset"),
                new[] { "VerityMonster" });

            // ---------- endgame screen ----------
            N99EndgameView endgame = BuildEndgame();

            // ---------- playable ----------
            var playableGo = new GameObject("N99Playable");
            var playable = playableGo.AddComponent<N99Playable>();
            playable.Configure(runner, paletteCtl, placement, drag, gesture, endgame, world.Find("Background").GetComponent<SpriteRenderer>(),
                sfx, music, Clip("ClickSound2"), Clip("Kick"));
            // The game has no music; default BGM for the playable (replaceable from the Luna "BGM" field).
            playable.BGM = AssetDatabase.LoadAssetAtPath<AudioClip>(Root + "Audio/Music/bgm.mp3");
            playable.Background = AssetDatabase.LoadAssetAtPath<Texture2D>(Root + "Art/Sprites/TiledBackground/TiledBackground.png");
            music.clip = playable.BGM;

            System.IO.Directory.CreateDirectory(Root + "Scenes");
            EditorSceneManager.SaveScene(scene, ScenePath);
            var list = new List<EditorBuildSettingsScene> { new EditorBuildSettingsScene(ScenePath, true) };
            foreach (var s in EditorBuildSettings.scenes) if (s.path != ScenePath) list.Add(new EditorBuildSettingsScene(s.path, false));
            EditorBuildSettings.scenes = list.ToArray();
            Debug.Log("[N99SceneBuilder] Built " + ScenePath);
        }

        // ---------------------------------------------------------------------------------------------------------

        /// <summary>The palette's tabs and cells without the rest of the scene: cells are instantiated under a
        /// temporary, unsaved holder (the caller destroys it, e.g. <c>cells[0].rect.parent</c>).</summary>
        internal static List<PaletteTab> BuildPaletteTabs()
        {
            var holder = new GameObject("PaletteTabsPreview", typeof(RectTransform)) { hideFlags = HideFlags.DontSave };
            return BuildPaletteTabs(holder.transform);
        }

        /// <summary>
        /// One <see cref="PaletteTab"/> per bottom tab (tab buttons left null), cells instantiated from the game's
        /// PaletteItemCell under <paramref name="itemContent"/>. Nothing is locked: the CoinLock badge is always
        /// hidden and a cell without a prefab is not created at all.
        /// </summary>
        internal static List<PaletteTab> BuildPaletteTabs(Transform itemContent)
        {
            var tabs = new List<PaletteTab>();
            for (int t = 0; t < TabCategories.Length; t++) tabs.Add(new PaletteTab { categoryId = TabCategories[t], cells = new List<PaletteCell>() });

            GameObject cellPrefab = AssetDatabase.LoadAssetAtPath<GameObject>(UiPrefabs + "PaletteMenuPanel/PaletteItemCell.prefab");

            for (int i = 0; i < Items.GetLength(0); i++)
            {
                string name = Items[i, 0];
                var go = AssetDatabase.LoadAssetAtPath<GameObject>(Root + "Prefabs/Character/" + Items[i, 1] + ".prefab");
                if (!go || !go.GetComponent<CharacterHandle>())
                {
                    Debug.Log("[N99SceneBuilder] no portable rig for " + name + ", cell dropped");
                    continue;
                }
                AddCell(tabs[0], cellPrefab, itemContent, name, PaletteItemKind.Character, go,
                    Sprite(CharSprites + name + "/" + name + "_Head.png"));
            }

            for (int i = 0; i < TabItems.GetLength(0); i++)
            {
                int t = int.Parse(TabItems[i, 0]);
                GameObject go = FindPrefab(TabItems[i, 2]);
                if (!go) continue; // added by a later task
                string iconPath = TabItems[i, 3];
                Sprite icon = string.IsNullOrEmpty(iconPath) ? FirstSprite(go) : Sprite(Root + iconPath);
                AddCell(tabs[t], cellPrefab, itemContent, TabItems[i, 1], TabKinds[t], go, icon);
            }
            return tabs;
        }

        // Update only missing monster cells. Preserve hand-edited layout and existing cell references.
        [MenuItem("Game/N99/Add Missing Monsters")]
        public static void AddMissingMonsters()
        {
            var scene = EditorSceneManager.GetActiveScene();
            if (Application.isPlaying || scene.path != Root + "Scenes/N99_Tutorial.unity" || scene.isDirty)
                throw new System.InvalidOperationException("Open the saved tutorial scene in Edit Mode.");
            var panel = Object.FindFirstObjectByType<PalettePanelController>(FindObjectsInactive.Include);
            var tab = panel.Tabs[1];
            var cellPrefab = AssetDatabase.LoadAssetAtPath<GameObject>(UiPrefabs + "PaletteMenuPanel/PaletteItemCell.prefab");
            for (int i = 0; i < TabItems.GetLength(0); i++)
            {
                if (TabItems[i, 0] != "1") continue;
                string name = TabItems[i, 1];
                if (tab.cells.Exists(c => c.displayName == name)) continue;
                N99MonsterSetup.Setup(name);
                var prefab = FindPrefab(TabItems[i, 2]);
                var icon = string.IsNullOrEmpty(TabItems[i, 3]) ? FirstSprite(prefab) : Sprite(Root + TabItems[i, 3]);
                if (!prefab || !icon) throw new System.InvalidOperationException(name);
                var previous = tab.cells[tab.cells.Count - 1].Root;
                AddCell(tab, cellPrefab, previous.parent, name, PaletteItemKind.Monster, prefab, icon);
                var cell = tab.cells[tab.cells.Count - 1].Root;
                cell.SetSiblingIndex(previous.GetSiblingIndex() + 1);
                cell.gameObject.SetActive(previous.gameObject.activeSelf);
            }
            EditorUtility.SetDirty(panel);
            EditorSceneManager.MarkSceneDirty(scene);
            EditorSceneManager.SaveScene(scene);
        }

        static void AddCell(PaletteTab tab, GameObject cellPrefab, Transform parent, string name, PaletteItemKind kind, GameObject prefab, Sprite icon)
        {
            var cellGo = (GameObject)PrefabUtility.InstantiatePrefab(cellPrefab, parent);
            PrefabUtility.UnpackPrefabInstance(cellGo, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction);
            cellGo.name = "Cell_" + tab.categoryId + "_" + name;
            Transform views = cellGo.transform.Find("Views");
            var iconImage = views.Find("Icon").GetComponent<Image>();
            iconImage.sprite = icon;
            iconImage.preserveAspect = true;
            var outline = views.Find("SelectionOutline").GetComponent<Image>();
            outline.enabled = false;
            views.Find("CoinLock").gameObject.SetActive(false);
            Transform ads = views.Find("Ads");
            if (ads) ads.gameObject.SetActive(false);
            tab.cells.Add(new PaletteCell
            {
                displayName = name, kind = kind, prefab = prefab, icon = icon,
                button = views.GetComponent<Button>(), selectedOutline = outline, rect = (RectTransform)cellGo.transform,
            });
        }

        /// <summary>A prefab by file name anywhere under Prefabs/, or null.</summary>
        static GameObject FindPrefab(string fileName)
        {
            foreach (string guid in AssetDatabase.FindAssets(fileName + " t:Prefab", new[] { Root + "Prefabs" }))
            {
                string path = AssetDatabase.GUIDToAssetPath(guid);
                if (System.IO.Path.GetFileNameWithoutExtension(path) == fileName) return AssetDatabase.LoadAssetAtPath<GameObject>(path);
            }
            return null;
        }

        static Sprite FirstSprite(GameObject prefab)
        {
            foreach (SpriteRenderer sr in prefab.GetComponentsInChildren<SpriteRenderer>(true))
                if (sr.sprite) return sr.sprite;
            return null;
        }

        /// <summary>Lvl1: 60x38 cells of 0.64 u from (-16,-9.6) to (22.4,14.72); 5-row/3-column cobblestone frame,
        /// stone fill, and the open pocket x -7.68..13.44, y -2.56..8.32 where the grid background shows.</summary>
        static void BuildWorld(Transform world)
        {
            var bg = new GameObject("Background").AddComponent<SpriteRenderer>();
            bg.transform.SetParent(world, false);
            bg.sprite = Sprite(Root + "Art/Sprites/TiledBackground/TiledBackground.png");
            bg.drawMode = SpriteDrawMode.Tiled;
            bg.size = new Vector2(38.4f, 21.76f);
            bg.transform.position = new Vector3(3.2f, 2.56f, 0f);
            bg.sortingOrder = -100;

            Sprite cobble = Sprite(Root + "Art/NewSprites/Breakable_Tileset/01_Intact_Tiles/tile_dark_cobblestone.png");
            Sprite stone = Sprite(Root + "Art/NewSprites/Breakable_Tileset/01_Intact_Tiles/tile_dark_stone_tiles.png");
            // cobblestone frame
            Tiles(world, "Frame_Bottom", cobble, -16f, -9.6f, 22.4f, -6.4f, -90);
            Tiles(world, "Frame_Top", cobble, -16f, 11.52f, 22.4f, 14.72f, -90);
            Tiles(world, "Frame_Left", cobble, -16f, -6.4f, -14.08f, 11.52f, -90);
            Tiles(world, "Frame_Right", cobble, 20.48f, -6.4f, 22.4f, 11.52f, -90);
            // stone fill around the pocket
            Tiles(world, "Fill_Bottom", stone, -14.08f, -6.4f, 20.48f, -2.56f, -90);
            Tiles(world, "Fill_Top", stone, -14.08f, 8.32f, 20.48f, 11.52f, -90);
            Tiles(world, "Fill_Left", stone, -14.08f, -2.56f, -7.68f, 8.32f, -90);
            Tiles(world, "Fill_Right", stone, 13.44f, -2.56f, 20.48f, 8.32f, -90);

            // solid ground on the Tile layer (feet-on-ground check, impact sensor)
            Solid(world, "Ground_Floor", -16f, -9.6f, 22.4f, -2.56f);
            Solid(world, "Ground_Ceiling", -16f, 8.32f, 22.4f, 14.72f);
            Solid(world, "Ground_LeftWall", -16f, -2.56f, -7.68f, 8.32f);
            Solid(world, "Ground_RightWall", 13.44f, -2.56f, 22.4f, 8.32f);
        }

        static void Tiles(Transform parent, string name, Sprite s, float x0, float y0, float x1, float y1, int order)
        {
            var sr = new GameObject(name).AddComponent<SpriteRenderer>();
            sr.transform.SetParent(parent, false);
            sr.sprite = s;
            sr.drawMode = SpriteDrawMode.Tiled;
            sr.size = new Vector2(x1 - x0, y1 - y0);
            sr.transform.position = new Vector3((x0 + x1) * 0.5f, (y0 + y1) * 0.5f, 0f);
            sr.sortingOrder = order;
        }

        static void Solid(Transform parent, string name, float x0, float y0, float x1, float y1)
        {
            var go = new GameObject(name) { layer = TileLayer };
            go.transform.SetParent(parent, false);
            go.transform.position = new Vector3((x0 + x1) * 0.5f, (y0 + y1) * 0.5f, 0f);
            go.AddComponent<BoxCollider2D>().size = new Vector2(x1 - x0, y1 - y0);
        }

        static N99EndgameView BuildEndgame()
        {
            var go = new GameObject("EndgameCanvas", typeof(RectTransform));
            var canvas = go.AddComponent<Canvas>();
            canvas.renderMode = RenderMode.ScreenSpaceOverlay;
            canvas.sortingOrder = 200;
            var scaler = go.AddComponent<CanvasScaler>();
            scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
            scaler.screenMatchMode = CanvasScaler.ScreenMatchMode.Expand;
            scaler.referenceResolution = new Vector2(1920f, 1080f);
            go.AddComponent<GraphicRaycaster>();

            var root = NewUI("Root", go.transform);
            Stretch(root);
            var group = root.gameObject.AddComponent<CanvasGroup>();
            var dim = root.gameObject.AddComponent<Image>();
            dim.color = new Color(0f, 0f, 0f, 0.8f);

            var box = NewUI("Box", root);
            box.sizeDelta = new Vector2(900f, 560f);
            var boxImg = box.gameObject.AddComponent<Image>();
            boxImg.sprite = Sprite(Root + "Art/NewSprites/tutorial/bg_tutorial_popup.png");
            boxImg.raycastTarget = false;

            TMP_FontAsset font = AssetDatabase.LoadAssetAtPath<TMP_FontAsset>(Root + "Art/Fonts/ChakraPetch/Regular/ChakraPetch-Regular SDF.asset");
            var title = NewUI("Title", box).gameObject.AddComponent<TextMeshProUGUI>();
            title.font = font;
            title.text = "RAGDOLL SANDBOX";
            title.fontSize = 84;
            title.alignment = TextAlignmentOptions.Center;
            title.color = new Color(0.878f, 0.812f, 0.745f, 1f);
            title.raycastTarget = false;
            var tr = title.rectTransform;
            tr.anchorMin = new Vector2(0f, 0.55f); tr.anchorMax = new Vector2(1f, 0.95f); tr.offsetMin = tr.offsetMax = Vector2.zero;

            var btn = NewUI("PlayNow", box);
            btn.anchorMin = btn.anchorMax = new Vector2(0.5f, 0.27f);
            btn.sizeDelta = new Vector2(520f, 150f);
            // dark pixel border + bright green face, so the CTA reads as green like the other playables' START buttons
            var btnImg = btn.gameObject.AddComponent<Image>();
            btnImg.color = new Color32(16, 60, 12, 255);
            var face = NewUI("Face", btn).gameObject.AddComponent<Image>();
            face.color = new Color32(91, 209, 59, 255);
            face.raycastTarget = false;
            face.rectTransform.anchorMin = Vector2.zero; face.rectTransform.anchorMax = Vector2.one;
            face.rectTransform.offsetMin = new Vector2(8f, 8f); face.rectTransform.offsetMax = new Vector2(-8f, -8f);
            var button = btn.gameObject.AddComponent<Button>();
            button.targetGraphic = btnImg;
            var label = NewUI("Label", btn).gameObject.AddComponent<TextMeshProUGUI>();
            label.font = font;
            label.text = "PLAY NOW";
            label.fontSize = 72;
            label.alignment = TextAlignmentOptions.Center;
            label.color = Color.white;
            label.raycastTarget = false;
            Stretch(label.rectTransform);

            var view = go.AddComponent<N99EndgameView>();
            view.Configure(root.gameObject, button, btn, group, scaler);
            root.gameObject.SetActive(false);
            return view;
        }

        // ---------------------------------------------------------------------------------------------------------

        static void FixImports()
        {
            foreach (string p in new[] { Root + "Art/NewSprites/Breakable_Tileset/01_Intact_Tiles/tile_dark_cobblestone.png",
                         Root + "Art/NewSprites/Breakable_Tileset/01_Intact_Tiles/tile_dark_stone_tiles.png",
                         Root + "Art/Sprites/TiledBackground/TiledBackground.png" })
            {
                var imp = (TextureImporter)AssetImporter.GetAtPath(p);
                if (imp == null) { Debug.LogWarning("missing " + p); continue; }
                var settings = new TextureImporterSettings();
                imp.ReadTextureSettings(settings);
                bool dirty = settings.spriteMeshType != SpriteMeshType.FullRect || imp.wrapMode != TextureWrapMode.Repeat;
                if (!dirty) continue;
                settings.spriteMeshType = SpriteMeshType.FullRect;
                imp.SetTextureSettings(settings);
                imp.wrapMode = TextureWrapMode.Repeat;
                imp.SaveAndReimport();
            }
        }

        static GameObject Spawn(string prefabPath, Transform parent)
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(prefabPath);
            var go = (GameObject)PrefabUtility.InstantiatePrefab(prefab, parent);
            PrefabUtility.UnpackPrefabInstance(go, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction);
            return go;
        }

        static void HideChild(Transform root, string path)
        {
            Transform t = root.Find(path);
            if (t) t.gameObject.SetActive(false);
            else Debug.LogWarning("[N99SceneBuilder] not found: " + path);
        }

        static Sprite Sprite(string path)
        {
            var s = AssetDatabase.LoadAssetAtPath<Sprite>(path);
            if (!s) Debug.LogWarning("[N99SceneBuilder] sprite not found: " + path);
            return s;
        }

        static AudioClip Clip(string name) => AssetDatabase.LoadAssetAtPath<AudioClip>(Root + "Audio/SFX/" + name + ".wav");

        static RectTransform NewUI(string name, Transform parent)
        {
            var go = new GameObject(name, typeof(RectTransform)) { layer = 5 };
            go.transform.SetParent(parent, false);
            return (RectTransform)go.transform;
        }

        static void Stretch(RectTransform r)
        {
            r.anchorMin = Vector2.zero; r.anchorMax = Vector2.one; r.offsetMin = r.offsetMax = Vector2.zero;
        }

        /// <summary>Writes private serialized fields by name.</summary>
        static void SetFields(Object target, params (string name, object value)[] fields)
        {
            var so = new SerializedObject(target);
            foreach (var (name, value) in fields)
            {
                var p = so.FindProperty(name);
                if (p == null) { Debug.LogWarning("[N99SceneBuilder] " + target.GetType().Name + " has no field " + name); continue; }
                switch (value)
                {
                    case float f: p.floatValue = f; break;
                    case Vector2 v: p.vector2Value = v; break;
                    case Object o: p.objectReferenceValue = o; break;
                    case null: p.objectReferenceValue = null; break;
                }
            }
            so.ApplyModifiedPropertiesWithoutUndo();
        }
    }
}
