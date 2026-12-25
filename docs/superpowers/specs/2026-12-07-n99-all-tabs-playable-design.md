# Night99 playable — all palette tabs playable (Luna) — design

Date: 2026-12-07. Extends `2026-12-07-night99-tutorial-pla-design.md` (the tutorial playable, already built in
`Assets/_N99_`, branch RSNM2_V01, **not committed — nothing in this work gets committed either**).

## 1. Intent

Today only the Character tab works; the other six bottom tabs (Monster, Weapon, Bomb, Furniture, Outfit, Tile) and
most tool buttons only play a click sound. The user wants the ad viewer to **play freely with the game's other
features** after the tutorial — every item usable, **nothing locked, no coin prices, no ad-to-unlock**.

Approach picked by the user: **B — per tab, a curated handful of the most striking items, behaving like the game**
(not the whole catalog). Reason: a viewer plays 30–60 s; a few strong items per tab beat a long list, and the full
port (~50k lines, 170 items) would blow the 5 MB budget and Luna compatibility.

## 2. Goals / non-goals / anti-goals

Goals
- All 7 tabs selectable after the tutorial; each shows its curated items in the existing grid (portrait + landscape).
- Each item placed by tapping the world (same rule as characters: tap commits, drag cancels, tap on a body ignored)
  and then behaves like in the game (values copied from the source prefabs).
- Items interact: weapons/bombs hurt characters and monsters, bombs break props and tiles, zombies infect humans,
  monsters attack humans, helmets protect.
- Tool column: **Erase** (tap an object → removed), **Reset** (clear everything placed), **Mode** (already mirrors),
  **Toggle** (already slides the palette). **Rope**: minimal version (see 5.8).
- All items unlocked: no lock icon, no coin badge.

Non-goals
- Full catalogs, quests, missions, dialogue, economy, analytics, settings panel content, game-speed panel.
- Tile cracking levels / healing / chunk streaming; flame spreading; character switch button; Prototype, Catnap,
  Verity, Vortex bomb, Railgun, Chainsaw/Lightsaber, BananaPeel, DoubleSaw.

Anti-goals (a failure even if it "works")
- Playable over 5 MB, or a Luna build with compile errors / unsupported-API diagnostics.
- Breaking the tutorial or any of the 4 store rules (EndMode 0/1/2, ShowEndgame, auto-store).
- Frame rate collapse on a mid-range phone with ~10 characters + a few bombs on screen.

## 3. Constraints (learned the hard way on this project)

- Luna UPP 7.2.0: C# 7.3 only (no `new()`, `??=`, `is not`, switch expressions, `using var`, `or` patterns).
- Missing in Luna: `UnityEngine.Pool`, Input System, URP/Light2D, Addressables, `Rigidbody2D.IsTouchingLayers /
  GetContacts(filter) / worldCenterOfMass / IsSleeping / IsAwake / interpolation`, `Collider2D.IsTouchingLayers /
  isActiveAndEnabled / Overlap(ContactFilter2D, …)`, `RectTransformUtility.CalculateRelativeRectTransformBounds`,
  `PolygonCollider2D.GetPath(int, List)`.
  Works: `Physics2D.OverlapPoint/OverlapCircleAll/OverlapBoxAll/Raycast`, `OnCollisionEnter2D/Exit2D`,
  `OnTriggerEnter2D`, joints, `AddForce`, ParticleSystem, Animator.
- Luna quirks already worked around: joints disabled after a SetActive cycle (`CharacterHandle.RestoreJoints`),
  `Camera.WorldToScreenPoint/ScreenToWorldPoint` ignore `Camera.rect` (use `CameraMath`), touch phases never
  Began/Ended (use `LegacyPointer`). New code must use these helpers, never the raw APIs.
- Existing helpers to reuse: `LunaPhysicsCompat`, `CameraMath`, `LegacyPointer`, `ObjectPool<T>` (our own),
  `BodyPicker`, `DragController`/`IGrabbable`/`IPickFamily`, `CharacterSystem`, `Ragdoll`/`RagdollPart`.
- Size ≤ 5 MB final (minified) build. Compress audio (mono, low bitrate), reuse one muzzle VFX, one blood VFX,
  one explosion VFX (+ nuclear for Atomic).
- Source: `D:\Clone Resources\aga001-night99\Assets\_Project`. Copy assets with `.meta` (keep GUIDs) into
  `Assets/_N99_`, as done for characters.

## 4. Approaches (user picked B)

- A. Port all six systems whole — ~50k lines, 170 items; over budget, weeks of Luna fixes. Rejected.
- **B. Curated items per tab, thin Luna-safe rewrites that keep the source prefab values, sprites, sounds — picked.**
- C. B plus full catalogs for the light tabs (props, outfits, bombs) — more items, more size/time. Not picked.

Within B, my calls on how: **rewrite thin** (one small component per mechanic) rather than port the source
systems, except where the source is small and self-contained (zombie chase/infection, breakable rules, monster
stance — see 5.3). Copy every tuning number from the source prefabs.

## 5. What gets built

### 5.1 Palette (all tabs)

- Each tab = a category with a list of cells `{icon, prefab, kind}`; cells from the source icons. Tab switch swaps
  the grid content (same grid adapter, same 2-column/2-row layout). Selected tab shows the game's active frame.
- One shared "armed item" across tabs: arming an item in any tab disarms the others. Placement router decides
  which spawner handles the tap by item kind (character, monster, weapon, bomb, prop, outfit, tile).
- During the tutorial the other tabs stay inert (the overlay already blocks them); after it, all are live.
- Lock icons / coin badges removed from every cell.
- Click-count store rule (EndMode 1) keeps counting every press, as today.

### 5.2 Damage model (new, shared)

- `PartHealth` on each ragdoll part (human, zombie, monster): hp from the source (`BodyPartHealth` defaults).
- `Hit(part, amount, point, impulse)`: subtract hp, add impulse, spawn one blood VFX (`VFX_Blood_0x`, one variant).
- Limb at 0 → detach it (`Ragdoll.DetachPart`, already exists), fade after 2 s.
- Head or torso at 0 → character dies: muscles limp (`Ragdoll.SetLimp`), stays as a ragdoll, fades after ~6 s.
- Helmet on head: damage to head × (1 − protection 0.3).
- Fall/impact damage: none (as today).

### 5.3 Monster tab

- Items: **Huggy Wuggy Monster**, **Huggy Wuggy Nightmare** (same body/controller, different attack flag), and
  the **zombies already ported** (Zombie_1..5, 11) moved here *only if* the source has them in this tab — builder
  checks the source tab contents; if the source keeps zombies in the Character tab, keep them there.
- Monster behaviour: port the source `MonsterStance` family + `MonsterBrain` + one attack mode each (uppercut for
  Monster, two-hand slam for Nightmare) with its Animator controller + clips. Convert C# 8 syntax, replace
  `worldCenterOfMass`/`GetContacts` with our helpers. Monster walks toward the nearest human, attacks, takes damage
  from weapons/bombs, dies.
- Zombies (wherever they live): port `ZombieChaseAgent` + `ZombieInfector` + `CharacterConverter` (~1.3k lines):
  zombies chase humans, bite (contact via `OnCollisionEnter2D`), 3 bites on a part → the human turns into the
  matching zombie (pose and velocity copied).
- Mama Long Legs: stretch goal, only if size/time allow after everything else works.

### 5.4 Weapon tab

Items (5): **Shotgun**, **Pistol**, **Axe**, **Ice Gun**, **Ricochet Gun**.
- Weapon is a loose dynamic body, draggable (IGrabbable, PickFamily.Weapon), placed by tap.
- **Pickup**: a loose weapon touching a human's hand/part → attached to the hand (kinematic, parented, posed on the
  fingertip each LateUpdate — the source `WeaponPickup` rule). Dragging the human swings the weapon.
- **Firing** (my call, replaces the source Space key / fire button, which a playable lacks):
  - held by a human: auto-fires at the nearest zombie/monster in range and roughly in front (source auto rule,
    simplified: range + 30° cone, source cooldown);
  - loose weapon dragged by the player: fires continuously on its cooldown in the direction it points.
- Guns: bullets as fast bodies with a sampled overlap along the path (Shotgun: pellet spread). Hit → damage +
  impulse. Muzzle VFX + sound.
- Axe: hits by velocity (loose > 3.5 u/s, or held hand spinning > 300°/s) — source `MeleeWeapon` rule.
- Ice Gun: hit freezes the target (`Ragdoll.SetRigid(true)`, already exists) with an ice tint for the source
  duration, then thaws.
- Ricochet Gun: round bounces off tiles/walls up to the source bounce count.
- Flame thrower: **not included** (6k lines in source). Stretch: a simple cone-damage version if time allows.

### 5.5 Bomb tab

Items (4): **Grenade** (explodes on impact), **TNT** (2 s timer, blinking), **Mine** (explodes 0.5 s after
something steps on it, pressed sprite), **Atomic** (impact, huge radius, nuclear VFX).
- One `Bomb` component: trigger mode, fuse, blast radius, knockback, damage — values from each source prefab.
- Blast: `OverlapCircleAll` → push every rigidbody away (impulse falls off with distance), damage parts, break props,
  destroy tiles in radius, chain-detonate other bombs (queued, never recursive). Explosion VFX + sound + small
  camera shake.

### 5.6 Furniture tab

Items (6): **Crate, Chair, Bed, Ham, Radish, Potted Flower** — source prefabs with their authored pieces.
- Draggable bodies. Break when hit faster than 3.5 m/s (not while held) or caught in a blast: pieces fly apart as
  debris, fade after 2 s. Break sound.

### 5.7 Outfit tab

Items (4): **Helmet_00, 01, 02, 03** (01 unlocked too).
- Loose helmet, draggable. On touching a ragdoll part (`OnCollisionEnter2D`) → snaps onto that character's head
  (parented, sort above head), gives 0.3 protection. Falls off when the head is detached or the character dies.
  Pickup sound.

### 5.8 Tile tab + tool buttons

- Tiles (3): 3 intact tile types from the source tileset (builder picks 3 that look distinct, e.g. birch bark,
  blue ice bricks, dirt). Tap → place a tile on the 0.64 grid cell (sprite + box collider, Tile layer); tap on an
  existing tile with the same type armed → nothing. Bombs destroy tiles in radius (fragment debris optional).
  Mode button on this tab: no solid/non-solid mode (non-goal); Mode keeps mirroring characters.
- **Erase**: toggles an erase mode (button shows active fill); tapping removes the top object under the finger
  (character, monster, weapon, bomb, prop, helmet, placed tile — not the level's own floor).
- **Reset**: removes everything placed (characters, monsters, items, placed tiles).
- **Rope**: minimal — rope mode, tap body A then body B → a `DistanceJoint2D` between them drawn as a stretched
  rope sprite; erase removes it. My call: include, it's ~120 lines; drop first if over time/size.

### 5.9 Store rules / Luna fields

Unchanged. EndMode 0 (tutorial done → store) still ends right after the tutorial, so free play only happens with
EndMode 1/2 or ShowEndgame flows — that is the existing, user-defined behaviour. Defaults unchanged.

## 6. Size budget (my call)

Measure after each tab; stop adding when the minified build reaches 4.5 MB. Expected adds: sprites < 1.5 MB
(monsters ~200 KB, items < 300 KB), audio ~0.5 MB after compression, VFX textures small, Animator clips for the
Huggy pair (measure). Drop order if over: Rope → Ricochet → Nightmare → Ice Gun.

## 7. Left to the builder

File layout inside `Assets/_N99_`, exact class names, which source files to port vs rewrite (within 5.x), pooling
(own `ObjectPool<T>` or none), exact sprite picks for tiles, VFX variants, sound volumes, the camera-shake amount.

## 8. Verification

- Roslyn C# 7.3 compile of all scripts: 0 errors; Unity console: 0 errors.
- Editor play test per tab, landscape and portrait (Game view sizes 1920x1080 and 1080x1920).
- Luna build: no diagnostics errors; test in the local browser (port 8001) with the Playwright checks used before:
  tap placement for each tab, drag, weapons firing, bombs exploding, props breaking, helmet attach, tiles, erase,
  reset; tutorial and all store modes still work.
- Build size reported.

## 9. Calls made after the builder check (user said: decide and build)

1. **Monsters start switched ON when placed** (source prefabs have `activeOnSpawn: 0` and rely on a switch
   button + tutorial; a playable has neither). Override `activeOnSpawn` to on; no switch UI, no manual mode.
   Port only what an always-on brain needs.
2. **"Nothing locked" covers the Character tab too.** Every human/zombie cell whose source prefab is a sprite
   variant of the already-ported base rigs gets ported (sprites are a few KB each) and becomes placeable.
   A cell whose rig is not such a variant is removed from the grid. No lock icons or coin badges anywhere.
3. **Extended cut order** if the build is still over 4.5 MB: Rope → Ricochet → Nightmare → Ice Gun → furniture
   down to 4 items → helmets down to 2 → Huggy Monster (Monster tab keeps zombies only if they live there; else
   the tab shows the remaining items). Build order follows: the cuttable parts are built last.
