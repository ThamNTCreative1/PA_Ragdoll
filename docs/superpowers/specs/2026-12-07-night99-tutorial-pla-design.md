# Night99 tutorial playable (Luna) — design

Date: 2026-12-07 · Source game: `D:\Clone Resources\aga001-night99` ("Ragdoll Sandbox", Unity 6000.0.60, 2D, landscape-only)
Target: `D:\ProjectGitHub\PA_Ragdoll` (Unity 6000.0.60, Luna Playworks UPP 7.2.0), on a new branch.

## 1. Intent

A Luna playable ad that looks and plays exactly like the first minute of Ragdoll Sandbox: the same UI
(palette panel, category tabs, toolbar, right-side buttons, zoom slider), the same world (grid background,
stone ground), and the game's onboarding tutorial replayed 1:1 — same camera framing, same instruction box,
same hand pointer and its animation, same dim/hole, same sounds. It ends by sending the player to the store
under one of four Luna-selectable rules. It must run in Luna and fit both portrait and landscape screens.

## 2. Goals / non-goals / anti-goals

Goals
- 1:1 onboarding tutorial (3 steps, texts, hand gestures, timings, dim, holes) from `SO_Tutorial_Onboarding`.
- Same UI art, fonts, layout (landscape) and sounds as the game.
- Real ragdoll feel: the game's own Ragdoll/Character/Drag code, ported, not rewritten from scratch.
- Store redirect versions selectable from Luna Playground (see §6).
- Portrait and landscape layouts; resizes/rotations handled live.

Non-goals
- MonsterSwitch tutorial, monsters, weapons, bombs, props, outfits, tiles editing, maps, missions/quests,
  dialogue, economy/coin locks, ads/analytics/Firebase, localization, settings/game-speed/tray features.
  Their buttons/tabs are drawn (UI must look the same) but are inert (click sound only).
- Infinite world / tile system: only a fixed floor and background are built.

Anti-goals (a build that "works" but fails)
- Hand, text or holes that drift from the game's look/timing.
- A ragdoll that feels floaty/different from the game (wrong gravity, timestep, drag model).
- Anything that does not build/run in Luna (Cinemachine, InputSystem, Localization, VContainer, OSA, DOTween,
  URP-only features, Newtonsoft, Addressables).

## 3. Constraints

- Luna: legacy `UnityEngine.Input` only; uGUI + TMP (TMP Settings must be in `luna.json` `unity.assets.includes`);
  no async/await libraries; Physics2D supported; built-in 2D renderer (no URP).
- Physics must match the game: Fixed Timestep 1/60, gravity (0,-10), solver 8 velocity / 3 position,
  maxTranslationSpeed 2, maxRotationSpeed 90, character parts gravityScale 0.5, BodyPart physics material
  (friction 0.8, bounciness 0.5). These are project-wide settings in PA_Ragdoll — set on the new branch only.
- Playable size budget: only the assets actually used (one map's tiles, palette sprites, the character
  sprites shown in the palette, the used SFX).

## 4. Approaches (picked: A)

- **A. Port the needed modules and replace incompatible dependencies (picked).** Copy Ragdoll, Character,
  Interaction (drag/pick/gesture), Palette (panel + cells), Tutorial (flow machine, controller, overlay,
  dimmer, blocker, panel view), Audio (click/drop/impact) and Camera pan/zoom into PA_Ragdoll; rewrite the
  pieces that depend on Cinemachine, InputSystem, Localization, VContainer, OSA, DOTween, Newtonsoft and
  Astra.Ads. Most faithful feel and behaviour for reasonable effort.
- B. Make the whole source project build in Luna — rejected: 13k files, ads/Firebase/Monster/World systems,
  huge build, high risk.
- C. Rebuild from scratch using only assets and config numbers — rejected: ragdoll/drag feel would differ,
  against the 1:1 requirement.

## 5. What gets built

### 5.1 Scene and world
- New scene `Assets/_N99_/Scenes/N99_Tutorial.unity` (all port code/assets under `Assets/_N99_/`).
- Camera: orthographic, start position (0,0), orthographic size 3.655 (slider default 0.98485), clear colour
  (0.09,0.10,0.08). Pan with SmoothDamp smoothTime 0.075, bounds (-16,-9.6)..(22.4,14.72); pinch/slider zoom
  size = 3.6/slider, slider 0.45..1.37879 (size 8..2.611). No Cinemachine: a plain camera controller.
- Background: `TiledBackground.png` tiled SpriteRenderer 38.4x21.76 at (3.2,2.56), order -100.
- Ground: floor surface at y = -2.56 built from `tile_dark_cobblestone` / `tile_dark_stone_tiles` (32x32, 50 PPU,
  0.64 u cells) reproducing Lvl1's frame and pocket (x -7.68..13.44, y -2.56..8.32), as static sprites + one
  BoxCollider2D per wall/floor on a "Tile" layer (needed by the tutorial's foot-on-ground check).

### 5.2 UI (uGUI, Screen Space – Camera, scaler 1920x1080 Expand)
Landscape = the game's layout, values from `PalettePanel.prefab` / scene:
- Palette root anchored (0,0)-(0.26,1); CategoryPane (x 87.5, w 175) with 7 tab buttons 128x128
  (Character, Monster, Weapon, Bomb, Props, Outfit, Tile icons), Character selected.
- ItemPane (x 424.4, w 509.2): 2-column grid, cells 190x190 (bg 160, selected outline 184, icon 120),
  row spacing 8, padding as in the game, vertical scroll with scrollbar 32x804. Replaces OSA with a plain
  ScrollRect + manual cell layout.
- Items: the 12 free characters in game order (TheDeer first … Reaver Zombie), then the coin-priced ones with
  the game's lock overlay (black 0.59 + price badge) — locked cells are inert.
- ButtonColumn (x 743, w 132): Toggle, Mode, Erase, Rope, Reset buttons 128x132; press effect scale 0.9/0.08s
  OutQuad then back 0.35s OutBack (hand-written tween). Toggle slides the palette (0.25 s) like the game;
  others inert.
- Right side: Dialogue, GameSpeed, Setting buttons top-right; Mission button; TrayToggle bottom-right;
  ZoomSlider right-middle (working zoom).
Portrait (my call):
- World view on top, palette panel docked at the bottom (~40% height): category tabs become a horizontal row,
  the item grid becomes horizontal-scrolling 2 rows, the toolbar column becomes a row above it.
  Top-right buttons stay top-right, zoom slider stays right-middle above the panel.
- Camera keeps the same world height on screen (size 3.655 relative to the visible world area above the panel),
  so the character and the tutorial's world hole look the same size.
- The tutorial follows automatically: hand/holes are computed from the live target rects and world points.
- Safe area (notch) insets as in earlier playables.

### 5.3 Gameplay (ported)
- Ragdoll (6-part, `Base_Character` rig), RagdollConfig `CharacterRagdoll.asset`, upright balancer, sorting,
  mirror; character prefabs for the free characters (sprites from `Art/NewSprites/Characters/<Name>/`).
- Placement (`CharacterPlacementController`): tap on world (not on a body, not a drag: hold 0.35 s, 12 px @720p)
  spawns the armed character at the tap point, random limb torque 1000, VFX_Respawn, `itemDrop.wav`.
- Drag (`DragController`/`DragHandle`): proxy body mass 0.307, angle-locked hinge, MovePosition per LateUpdate,
  release impulse as in the game; balancer off while grabbed.
- Impact sound `Kick.wav` on hard torso impact (≥1, 0.18 s cooldown).
- Input: one `PointerGestureInput` replacement over legacy `Input` (mouse + touch, multi-touch pinch).

### 5.4 Tutorial (ported, 1:1)
- Flow machine, conditions (palette item tapped, character placed, character dragged), controller logic
  (target resolution, settle check 0.15 s, foot-on-ground, rewind rules) unchanged in behaviour.
- Overlay: own canvas sorting 100; Blocker (raycast filter, presses only through the hole); Dimmer (4 strips +
  inverted-circle disc for round holes, colour black 0.8); panel prefab rebuilt from `FirstTutorialPanel.prefab`:
  InstructionBox top-right (-302,-190) 548x324 `bg_tutorial_popup.png`, TMP Chakra Petch Regular SDF 45
  (auto 20–45), colour #E0CFBE, spacing 2, line -7.5, left/top; HandPointer 88x128, tip offset (22,-62).
- Hand animations exactly as `TutorialPanelView` (tap 1→0.85→1, 0.3 s each; hold-drag 2.0/2.2 s cycle with the
  listed phases; smoothstep easing; unscaled time; drag mirror rule 60 units).
- Texts: step 1 "TO PLACE AN ITEM\nCHOOSE IT FROM THE MENU", step 2 "THEN TAP THE SCENE WHERE YOU WANT TO PUT IT.",
  step 3 "TO MOVE AN ITEM, HOLD IT AND DRAG IT TO WHERE YOU WANT IT TO GO." (English, no localization).
- Starts immediately at scene start (no PlayerPrefs checkpoint — every ad view starts fresh).
- Sounds: as the game — click `ClickSound2.wav` (0.6) on UI taps, `itemDrop.wav` on placement, `Kick.wav`
  impacts. No music in the game; a Luna BGM field is provided but empty by default.

### 5.5 Endgame screen (shown only when "Show Endgame" is on)
- Overlay in the game's style: dim black 0.8, `bg_tutorial_popup.png` box, game title "RAGDOLL SANDBOX"
  (Chakra Petch), a green **PLAY NOW** button (pulsing). Tap anywhere on the button → store.
  Auto-redirect after `Endgame Auto Store (s)` if > 0.

## 6. Store rules (Luna Playground fields)

The four requested versions map to one rule plus one switch (my call: "endgame then store" is any rule with
the endgame switch on, so no separate mode duplicates it):

| Version asked for | End Mode | Show Endgame |
|---|---|---|
| Tutorial done → store | 0 | off |
| Enough clicks → store | 1 | off |
| Time out → store | 2 | off |
| Endgame first, then store | 0 / 1 / 2 | on |

| Field | Type | Default | Meaning |
|---|---|---|---|
| End Mode | int 0–2 | 0 | 0 = tutorial complete, 1 = click count, 2 = time limit |
| Click Count | int | 10 | mode 1: pointer-downs counted anywhere on screen, including taps the tutorial blocker swallows |
| Time Limit (s) | float | 30 | mode 2: seconds from scene start |
| Show Endgame | bool | false | when the rule fires, show the endgame screen instead of redirecting directly |
| Endgame Auto Store (s) | float | 0 | endgame screen auto-redirects after this many seconds; 0 = only on PLAY NOW tap |
| BGM | AudioClip | none | optional music |
| Background | Texture2D | none | optional replacement for the grid background |

Rules (my calls):
- Modes 1 and 2 can fire mid-tutorial (that is what a click/time version is for); the tutorial is cut short.
- After the tutorial completes in modes 1/2, the player keeps playing freely (palette, placement, drag work)
  until the rule fires. No separate free-play field.
- When the rule fires: input to gameplay stops; either redirect at once or show the endgame screen.
- Redirect = `LunaBridge.GameEnded()` then `InstallFullGame()`, once. PLAY NOW always redirects.

## 6b. Branch and project settings (my calls)

- New branch `N99_V01` from the current branch `RSNM2_V01` (it carries `Assets/_Game/Scripts/Luna/LunaBridge.cs`,
  the Luna/TMP setup and the `luna.json` TMP include). `luna.json` scenes → only the new scene; old `_Game`/`_SRP_`
  content stays in the repo but is not referenced by the build.
- On this branch only: Physics2D and Time set to the game's values (§3), overriding the -20 gravity used by the
  SRP playable.

## 6c. Size budget (my call)

Target ≤ 5 MB for the Luna build (most networks' cap). Fully playable rigs only for the 12 free characters;
locked cells use head icons only; tile/background/UI sprites point-filtered and atlased; TMP font atlas limited
to ASCII; SFX mono ~96 kbps. If the build exceeds 5 MB, cut playable rigs to the first 6 free characters
(the rest become icon-only and inert) before touching UI or tutorial quality.

## 7. Left to the builder

- Exact port file list and the adapter seams (keep namespaces, add `#if UNITY_LUNA`-free code only).
- Which characters' sprites to include beyond the 12 free ones (locked cells only need head icons).
- Portrait panel exact sizes (follow §5.2 intent; test 9:16, 9:20, 3:4, 16:9, 20:9, 4:3).
- Tween helper to replace DOTween for the few effects used.

## 8. Verification

- Editor play: each tutorial step advances only through its hole; hand timings measured against §5.4.
- Side-by-side screenshots with the source game's Gameplay scene (landscape) for UI/camera match.
- Luna develop build: no console errors, TMP text visible, physics behaves the same, every End Mode works.
