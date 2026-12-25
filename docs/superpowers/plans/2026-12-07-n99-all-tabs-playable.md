# N99 All Tabs Playable — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make all 7 palette tabs (Character, Monster, Weapon, Bomb, Furniture, Outfit, Tile) and the Erase/Reset/Rope tools playable in the N99 Luna playable, everything unlocked.

**Architecture:** One generic palette (tab → cells `{kind, prefab, icon}`) feeds one placement controller that spawns by kind. Each mechanic is a thin Luna-safe component that keeps the source prefab's tuning (copied from `D:\Clone Resources\aga001-night99\Assets\_Project`). A shared damage model (`PartHealth` / `CharacterLife`) is what weapons, bombs, zombies and monsters act on. A static `PlacedObjects` registry backs Erase and Reset.

**Tech Stack:** Unity 6000.0.60 (built-in 2D), Luna Playworks UPP 7.2.0, C# 7.3, Unity Test Framework 1.6 (EditMode tests in the predefined editor assembly), Unity MCP for play tests, Playwright for the Luna browser test.

**Spec:** `docs/superpowers/specs/2026-12-07-n99-all-tabs-playable-design.md` (read §3 constraints and §9 calls before any task).

## Global Constraints

- **Never commit to git** (user rule). Every "commit" point below is replaced by: compile check + leave changes in the working tree.
- C# 7.3 only: no `new()`, `??=`, `is not`, `or`/`and` patterns, switch expressions, `using var`, target-typed `?:`.
- Never call in runtime code: `UnityEngine.Pool`, Input System, `Rigidbody2D.IsTouchingLayers/GetContacts(filter,…)/worldCenterOfMass/IsSleeping/IsAwake/interpolation`, `Collider2D.IsTouchingLayers/isActiveAndEnabled/Overlap(ContactFilter2D,…)`, `Physics2D.Overlap*(…, ContactFilter2D, …)`, `Camera.WorldToScreenPoint/ScreenToWorldPoint/pixelRect/pixelHeight`, `RectTransformUtility.CalculateRelativeRectTransformBounds`, `PolygonCollider2D.GetPath(int, List)`, `Touch.phase == Began/Ended` edges.
- Use instead: `LunaPhysicsCompat`, `CameraMath`, `LegacyPointer`, `Sandbox.Character.ObjectPool<T>`, `Physics2D.OverlapPoint/OverlapCircleAll/OverlapBoxAll/Raycast`, `OnCollisionEnter2D/Exit2D`, `OnTriggerEnter2D`.
- After `SetActive(false)→true` on anything with joints, restore `Joint2D.enabled` (see `CharacterHandle.RestoreJoints`).
- Copy source assets **with their .meta** into `Assets/_N99_/...` (keep GUIDs); sprites `Sprites-Default` material, particles `Legacy Shaders/Particles/Additive` (or Alpha Blended), no URP materials.
- Layers (existing): 8 RagdollPart, 9 EnemyPart, 10 Debris, 11 Tile, 12 Bomb, 13 Projectile, 14 Weapon, 15 MonsterPart. Floor top y = −2.56. Tile cell size 0.64.
- Size: stop adding when the minified Luna build reaches 4.5 MB; cut in spec §9.3 order (Rope → Ricochet → Nightmare → Ice Gun → furniture to 4 → helmets to 2 → Huggy Monster).
- Audio: copied clips set to mono, Vorbis/compressed, quality ≤ 50%.
- The scene is generated: every scene change goes into `Assets/_N99_/Editor/N99SceneBuilder.cs`, then run `N99SceneBuilder.Build` (menu item already exists) and save. Hand patches to the scene are not allowed.

**Verification commands used by every task**
- C# 7.3 compile: regenerate the response file from `Assembly-CSharp.csproj` + all `Assets/_N99_/Scripts/**/*.cs` and run
  `dotnet "C:/Program Files/Unity Hub/6000.0.60f1/Editor/Data/DotNetSdkRoslyn/csc.dll" @<rsp>` with `/langversion:7.3` → expected: no `error` lines.
- Unity: MCP `set_active_instance PA_Ragdoll@4c53f3e5`, `refresh_unity compile=request`, `read_console types=[error]` → expected: 0 entries.
- EditMode tests: MCP `run_tests` (EditMode, filter `N99`) → expected: all pass.
- Play checks: MCP `execute_code` scripts (reflection on `Assembly-CSharp`, since the executor does not reference it) with `Application.runInBackground = true`; afterwards `PlayerSettings.runInBackground = false`.
- Grep guard: `grep -rnE "ScreenToWorldPoint|WorldToScreenPoint|worldCenterOfMass|IsTouchingLayers\(|GetContacts\(|UnityEngine.Pool|TouchPhase.Began|isActiveAndEnabled" Assets/_N99_/Scripts --include=*.cs | grep -v "///\|CameraMath.cs\|LunaPhysicsCompat.cs"` → expected: no output.

## Review Focus

1. **Tab switch while an item is armed / mid-drag** — the armed item must disarm, the grid must swap, a drag in progress must keep working; a tap must never spawn the wrong kind. Test: Task 1 `Router_SwitchTab_DisarmsPrevious`.
2. **Erase / Reset on things that are mid-interaction** (a grabbed body, a weapon held in a hand, a helmet on a head, a burning fuse, a character being converted) — no exceptions, no orphan joints, no stray registry entries. Tests: Task 3 play check "erase held weapon", "reset during fuse".
3. **Chain reactions** — 10 bombs in one blast radius must detonate once each, queued, no recursion/stack overflow, no frame > 100 ms. Test: Task 5 `BlastQueue_TenBombs_EachOnce`.
4. **Many bodies** — 10 characters + 4 zombies + 2 monsters + debris; debris and dead bodies fade so the body count stays bounded. Test: Task 4/2 fade checks + Task 14 perf check (frame time in browser).
5. **Portrait layout of the new tabs** — every tab's cells fit the 2-row horizontal grid, the hand/tutorial unaffected, placement uses `CameraMath`. Test: Task 1 portrait play check + Task 14 browser check in 420x860.

---

### Task 1: Generic palette, all tabs, unlock all, placement by kind

**Files:**
- Create: `Assets/_N99_/Scripts/Palette/PaletteItemKind.cs`, `Assets/_N99_/Scripts/World/PlacedObjects.cs`
- Modify: `Assets/_N99_/Scripts/Palette/UI/PalettePanelController.cs`, `Assets/_N99_/Scripts/Character/CharacterPlacementController.cs`, `Assets/_N99_/Scripts/Playable/N99PaletteTools.cs`, `Assets/_N99_/Scripts/Playable/N99Layout.cs` (re-layout cells on tab switch), `Assets/_N99_/Editor/N99SceneBuilder.cs`
- Copy: every remaining source human/zombie variant prefab whose rig is a sprite variant of `BaseHuman`/`Base_Zombie` (+ its sprites) into `Assets/_N99_/Prefabs/Character/{Humans,Zombies}`; tab icons already exist in `Art/NewSprites/category_tabs`.
- Test: `Assets/_N99_/Editor/Tests/PaletteRouterTests.cs`

**Interfaces:**
- Produces:
  - `public enum PaletteItemKind { Character, Monster, Weapon, Bomb, Prop, Outfit, Tile }` (namespace `_Project.Scripts.Palette`)
  - `PaletteCell { string displayName; PaletteItemKind kind; GameObject prefab; Sprite icon; Button button; Image selectedOutline; }` (fields `locked`/`coinPrice` removed)
  - `PalettePanelController`: `void Configure(CharacterPlacementController, List<PaletteTab> tabs)`, `PaletteTab { string categoryId; Button tabButton; GameObject selectionOutline; List<PaletteCell> cells; }`, `int ActiveTab`, `void ShowTab(int)`, `event Action<string,int> ItemSelected` (unchanged signature, categoryId of the tab), `event Action<int> TabChanged`, `IReadOnlyList<PaletteCell> Cells` (cells of the active tab), `FirstUnlockedIndex(string)` now = first cell with a prefab in that category.
  - `CharacterPlacementController`: `void Arm(PaletteItemKind kind, GameObject prefab)` (null = disarm), `PaletteItemKind ArmedKind`, `GameObject ArmedPrefab`, existing `event Action<CharacterHandle> CharacterPlaced` (characters only), new `event Action<GameObject, PaletteItemKind> ItemPlaced` (every kind), `ITilePlacer TilePlacer { set; }` with `interface ITilePlacer { bool TryPlace(Vector2 world, GameObject tilePrefab); }`, `bool InputEnabled` unchanged; `SelectedCharacter` property kept as a wrapper (`Arm(Character, value.gameObject)`) so the tutorial code compiles unchanged.
  - `public static class PlacedObjects { void Register(GameObject); void Unregister(GameObject); IReadOnlyList<GameObject> All; void DespawnAll(); bool Despawn(GameObject); }` — `Despawn` routes characters to `CharacterSystem.Release`, everything else `Destroy`; also detaches anything attached (see Task 3 contract `IDespawnHandler.OnDespawning()` called first).

- [ ] **Step 1: Write the failing tests** (`PaletteRouterTests`, EditMode, build a palette with 2 tabs of fake cells in code, no scene):
  - `ShowTab_SwapsCellsAndDisarms`: arm cell 0 of tab 0, `ShowTab(1)` → `ArmedIndex == -1`, `placement.ArmedPrefab == null`, `Cells.Count == tab1.cells.Count`.
  - `Router_SwitchTab_DisarmsPrevious`: arm weapon cell, switch to bomb tab, arm bomb → `placement.ArmedKind == Bomb`.
  - `TapSameCell_Disarms`: arm then tap again → disarmed, `ItemSelected` raised once.
  - `NoLocks`: every cell built by `N99SceneBuilder.BuildPaletteTabs()` (made `internal static`, returns `List<PaletteTab>` data without a scene) has a non-null prefab and the cell's `CoinLock` object inactive.
- [ ] **Step 2: Run** EditMode tests → expected FAIL (types missing).
- [ ] **Step 3: Implement** the interfaces above. Tab buttons (today in the "inert" list in the builder) call `ShowTab(i)`; the selected tab shows its `SelectionOutline`. The grid adapter gets the active tab's cell rects (`PaletteItemGridAdapter.SetCells`), cells of hidden tabs are deactivated; `N99Layout` re-runs `LayoutCells` on `TabChanged`. Character tab = all humans + zombies (variants ported per spec §9.2; cells without a portable rig are dropped). Other tabs start with their final item lists but cells whose prefab does not exist yet are skipped by the builder (so each later task only adds prefabs + rebuilds). On tap (existing gesture rule: tap commits, drag cancels, press on a body ignored): Character → `CharacterSystem.Spawn` (unchanged path, raises both events); Tile → `TilePlacer.TryPlace`; any other kind → `Instantiate(prefab, world, identity, itemRoot)` + `PlacedObjects.Register` + `VFX_Respawn` + place sound. Characters also `PlacedObjects.Register` (and `Unregister` in `CharacterSystem.Release`).
- [ ] **Step 4: Run** tests → PASS. Compile checks → clean.
- [ ] **Step 5: Rebuild scene** (`N99SceneBuilder.Build`), play check: tutorial steps 1–3 still pass (landscape, then portrait via Game view 1080x1920); after tutorial tap each tab → grid shows its cells (empty tabs show nothing yet), no lock/coin badge visible anywhere.
- [ ] **Step 6:** No commit (user rule).

### Task 2: Damage model

**Files:**
- Create: `Assets/_N99_/Scripts/Combat/PartHealth.cs`, `Assets/_N99_/Scripts/Combat/CharacterLife.cs`, `Assets/_N99_/Scripts/Combat/Damage.cs`, `Assets/_N99_/Scripts/Combat/BloodFx.cs`
- Copy: one blood VFX (`Prefabs/VFX 2/VFX_Blood_01.prefab` + textures) → `Assets/_N99_/Prefabs/VFX 2/`
- Modify: `Base_Character.prefab` / `Base_Zombie.prefab` (add `PartHealth` to each part, `CharacterLife` on root) via the builder's prefab-fix step; `CharacterSystem.ResetComponents` resets them on reuse.
- Test: `Assets/_N99_/Editor/Tests/DamageTests.cs`

**Interfaces:**
- Produces:
  - `public enum DamageKind { Bullet, Melee, Blast, Bite, Monster }`
  - `public static class Damage { void Hit(RagdollPart part, float amount, Vector2 point, Vector2 impulse, DamageKind kind); static event Action<RagdollPart, float, DamageKind> PartHit; }` — applies impulse at point, subtracts hp, spawns blood, raises `PartHit`.
  - `PartHealth : MonoBehaviour { float MaxHp; float Hp; float Protection /*0..1, set by helmets*/; bool IsDepleted; void ResetHp(); float Apply(float amount) /*returns hp actually removed*/ }` — hp defaults copied from source `BodyPartHealth` per part kind.
  - `CharacterLife : MonoBehaviour { bool IsDead; event Action<CharacterLife> Died; void Kill(); }` — head or torso depleted → `Kill()`: `Ragdoll.SetLimp(true)`, `Ragdoll.Apply(RagdollPose.Limp)` if such pose exists else just limp, fade + `PlacedObjects.Despawn` after 6 s; limb depleted → `Ragdoll.DetachPart` (exists) then fade the detached part after 2 s.
- [ ] **Step 1: Tests:** `Apply_ReducesHp_WithProtection` (MaxHp 100, Protection 0.3, Apply(50) → Hp 65); `Apply_NeverBelowZero`; `HeadDepleted_KillsOnce` (build a character from `Humans/Human_1.prefab` with `PrefabUtility.InstantiatePrefab` + `Ragdoll.Initialize()`, `Damage.Hit(head, 1000, …)` twice → `Died` raised once, `IsDead`); `LimbDepleted_Detaches` (hand hit 1000 → `ragdoll.HandLeft == null`).
- [ ] **Step 2–4:** fail → implement → pass; compile checks clean.
- [ ] **Step 5: Play check:** spawn a human, call `Damage.Hit` on a hand then the head via reflection → hand flies off, body goes limp, both fade and are gone after 7 s; `PlacedObjects.All` no longer contains it.
- [ ] **Step 6:** No commit.

### Task 3: Erase and Reset tools

**Files:**
- Create: `Assets/_N99_/Scripts/World/EraseTool.cs`, `Assets/_N99_/Scripts/World/IDespawnHandler.cs`
- Modify: `N99PaletteTools.cs` (Erase toggles mode with the active fill like Mode; Clear button = Reset), `CharacterPlacementController.cs` (while erase mode is on, a tap erases instead of placing; arming an item turns erase off and vice versa), builder (remove Erase/Clear from the inert list).

**Interfaces:**
- Produces: `public interface IDespawnHandler { void OnDespawning(); }` (helmets, held weapons, rope ends implement it to detach cleanly); `EraseTool { bool Active { get; set; } bool TryEraseAt(Vector2 world); }` — `OverlapPoint` all colliders at the point, pick the top one by `BodyPicker.DrawOrderOf`, resolve its root registered in `PlacedObjects` (or a placed tile via `ITilePlacer`-side `TryErase(Vector2)` added in Task 7), `PlacedObjects.Despawn(root)`. Level floor (not registered) is never erased.
- [ ] **Step 1: Test** (`EraseTests`, EditMode): register two overlapping sprites with sorting orders 1 and 5 under colliders, `TryEraseAt` → the order-5 one is gone, the other remains; erase on empty point returns false.
- [ ] **Step 2–4:** fail → implement → pass.
- [ ] **Step 5: Play checks:** erase a standing character; erase a character currently grabbed (drag released cleanly, no errors); Reset with characters + (later tasks re-run this with every item kind) → `PlacedObjects.All.Count == 0`, console clean.
- [ ] **Step 6:** No commit.

### Task 4: Furniture (breakables)

**Files:**
- Copy: `Prefabs/Props/Breakable_{Crate,Chair,Bed,Ham,Radish,Potted_Flower}.prefab` + their art (`Art/Design/Items/Furniture/...`) + `SO_Audio_BoxDestroy` clip; icons from `Catalog/Props/SO_PropConfig_NN` → `Assets/_N99_/Prefabs/Props/`
- Create: `Assets/_N99_/Scripts/Breakable/BreakableBody.cs`, `BreakablePiece.cs`, `BreakRules.cs` (rewrite; class names and serialized field names identical to the source so the copied prefabs keep their values; source GUIDs reused in the .meta like the earlier ports)
- Test: `Assets/_N99_/Editor/Tests/BreakTests.cs`

**Interfaces:**
- Produces: `BreakableBody : MonoBehaviour, IGrabbable { bool IsBroken; void Break(Vector2 impulse, DamageKind cause); }`; `static class BreakRules { bool ShouldBreak(float relativeSpeedSq, bool held, int immunityMask, DamageKind cause); const float BreakSpeed = 3.5f; }` — bombs call `Break(…, Blast)`.
- [ ] **Step 1: Tests:** `ShouldBreak` at speed 3.4 → false, 3.6 → true, held → false, immune to Blast with cause Blast → false.
- [ ] **Step 2–4:** fail → implement (`OnCollisionEnter2D` uses `collision.relativeVelocity`; on break: pieces unparented with their own rigidbodies on the Debris layer, inherit velocity + a small outward impulse, fade after 2 s over 0.25 s and destroy; parent destroyed + unregistered) → pass.
- [ ] **Step 5: Play check:** place each of the 6 props; drop a crate from y=4 → breaks on landing; drag-and-release fast into the floor → breaks; resting/dragged slowly → does not. Debris count back to 0 after 3 s.
- [ ] **Step 6:** No commit. Measure: add the asset sizes to a running size note in the plan's checklist (`docs/superpowers/plans/size-log.md`).

### Task 5: Bombs

**Files:**
- Copy: `Prefabs/Bombs/Bomb_{Grenade,TNT,Mine,Atomic}.prefab`, sprites `Art/NewSprites/bombs/*`, VFX `Prefabs/VFX 2/VFX_Explosion.prefab`, `VFX_Nuclear_Explosion.prefab` (+ textures, materials switched to legacy particle shaders), audio `SO_Audio_GrinadeBoom`, `SO_Audio_NuclearBomb`, `SO_Audio_TNTStart` clips.
- Create: `Assets/_N99_/Scripts/Bomb/Bomb.cs` (trigger mode Impact / Timer / ContactTrip; values read from the copied prefab's `BombBody` serialized fields — rewrite `BombBody` with the same field names and source GUID, unused fields kept but ignored), `BombBlast.cs` (resolver), `BlastQueue.cs`, `BlastMath.cs`, `CameraShake.cs`
- Test: `Assets/_N99_/Editor/Tests/BlastTests.cs`

**Interfaces:**
- Consumes: `Damage.Hit`, `BreakableBody.Break`, `ITileGridDamage.DamageCircle(Vector2 center, float radius)` (implemented in Task 7; null-safe until then), `PlacedObjects`.
- Produces: `static class BlastMath { Vector2 Impulse(Vector2 center, Vector2 body, float radius, float knockback); float DamageAt(float distance, float radius, float damage); }` (linear falloff to 0 at radius); `static class BlastQueue { void Enqueue(BombBody bomb); /* processed in LateUpdate by a single runner, one pass per frame, a bomb detonates at most once */ }`.
- [ ] **Step 1: Tests:** `Impulse_PointsAway_FallsOff` (center (0,0), body (1,0), radius 2.5, knockback 4 → x>0, |impulse| == 2 ± 0.01; body at 3 → zero); `BlastQueue_TenBombs_EachOnce` (10 fake bombs that enqueue each other on detonate → each `Detonate` count == 1, total 10, no recursion — run the queue's `ProcessAll()` directly).
- [ ] **Step 2–4:** fail → implement → pass. Grenade: Impact with impulse ≥ 4; TNT: 2 s timer from placement with frame blink; Mine: ContactTrip — arms after the prefab's `triggers` contact count (4), then explodes after its `fuse` (0.5 s); swap to `bomb_mine_pressed` sprite; Atomic: impact, its own radius/knockback + nuclear VFX. Blast: `OverlapCircleAll(center, radius)` → rigidbodies get `BlastMath.Impulse`, ragdoll parts `Damage.Hit(..., Blast)`, breakables `Break`, bombs `BlastQueue.Enqueue`, tiles via grid; VFX + sound + `CameraShake.Shake(0.25 s, 0.15 u)`.
- [ ] **Step 5: Play check:** each bomb type around 3 humans + a crate: humans flung + damaged, crate breaks, TNT explodes 2 s after placement, mine only after a character lands on it, 5 grenades touching → chain, console clean.
- [ ] **Step 6:** No commit; size log.

### Task 6: Outfits (helmets)

**Files:**
- Copy: `Prefabs/Equipment/Helmet_0{0,1,2,3}.prefab`, `Art/Sprites/Helmet/*`, `SO_Audio_ClothesGet` clip.
- Create: `Assets/_N99_/Scripts/Equipment/EquipmentBody.cs` (rewrite, source GUID + field names), `HelmetAttach.cs`
- Test: play checks only (attachment is physics-driven).

**Interfaces:**
- Consumes: `RagdollPart.EquipmentAnchor`, `PartHealth.Protection`, `IDespawnHandler`.
- Produces: `EquipmentBody : MonoBehaviour, IGrabbable, IDespawnHandler { bool IsWorn; void Wear(Ragdoll target); void Drop(); }` — loose: on `OnCollisionEnter2D` with a collider whose `RagdollPart.Owner` is alive and has a head without a helmet → `Wear`: velocity 0, `simulated=false`, parent to head at `EquipmentAnchor`, sorting = head order + 2, head `PartHealth.Protection = protection` (prefab value 0.3), pickup sound. `Drop` when head detached / owner died / despawned: unparent, simulated, protection 0.
- [ ] **Step 1–3:** implement.
- [ ] **Step 4: Play check:** drop helmet on a standing human → worn, follows the head while dragging; second helmet on the same head bounces off; head hit 1000 → helmet falls off; erase human → helmet stays as loose item; Reset clears both.
- [ ] **Step 5:** No commit; size log.

### Task 7: Placed tiles

**Files:**
- Copy: 3 intact tiles from `Art/NewSprites/Breakable_Tileset/01_Intact_Tiles` (pick 3 visually distinct, e.g. `tile_birch_bark`, `tile_blue_ice_bricks`, `tile_dirt`), their palette icons.
- Create: `Assets/_N99_/Scripts/World/PlacedTileGrid.cs`, prefabs `Assets/_N99_/Prefabs/Tiles/PlacedTile_<name>.prefab` (SpriteRenderer + BoxCollider2D 0.64, layer Tile, `IUnpickable`)
- Test: `Assets/_N99_/Editor/Tests/TileGridTests.cs`

**Interfaces:**
- Produces: `PlacedTileGrid : MonoBehaviour, ITilePlacer, ITileGridDamage { static Vector2Int CellOf(Vector2 world); static Vector2 CenterOf(Vector2Int cell); bool TryPlace(Vector2 world, GameObject tilePrefab); bool TryErase(Vector2 world); void DamageCircle(Vector2 center, float radius); void Clear(); int Count; }` — cell 0.64 aligned to the level tiles (origin so that y=−2.56 is a cell edge); refuses a cell occupied by a placed tile or overlapping the level floor (`OverlapBoxAll` on Tile layer); `DamageCircle` destroys placed tiles whose center is inside radius (level floor untouched); Reset calls `Clear`.
- [ ] **Step 1: Tests:** `CellOf_RoundTrip` (CenterOf(CellOf(p)) within 0.32 of p for 20 points); `TryPlace_SameCellTwice_SecondFails`; `DamageCircle_RemovesInside_KeepsOutside`.
- [ ] **Step 2–4:** fail → implement → pass; wire `CharacterPlacementController.TilePlacer`, `EraseTool`, `BombBlast`.
- [ ] **Step 5: Play check:** place a row of 5 tiles in the air, a human lands on them; grenade on the row removes the tiles in radius; erase one tile; Reset clears them.
- [ ] **Step 6:** No commit; size log.

### Task 8: Weapons base + Shotgun, Pistol, Axe

**Files:**
- Copy: `Prefabs/Weapons/.../Weapon{Shotgun,Pistol,Axe}.prefab`, their sprites, `PistolMuzzle.prefab` (one muzzle reused by all guns), bullet prefab used by RangedWeapon, audio `SO_Audio_Pistol`, `SO_Audio_Shotgun`, `SO_Audio_AxeHit`, `SO_Audio_GetGun`.
- Create (rewrites keeping source class names, field names and GUIDs where a copied prefab references them): `Assets/_N99_/Scripts/Weapon/WeaponBody.cs`, `WeaponHold.cs` (pickup/attach/pose/release), `RangedWeapon.cs`, `MeleeWeapon.cs`, `Bullet.cs`, `WeaponSystem.cs` (tick list + `ObjectPool<Bullet>`), `WeaponRules.cs`
- Test: `Assets/_N99_/Editor/Tests/WeaponRulesTests.cs`

**Interfaces:**
- Consumes: `Damage.Hit`, `IGrabbable`, `IPickFamily` (`PickFamily.Weapon`), `IDespawnHandler`, `Ragdoll.HandLeft/HandRight`, `RagdollPart.LimbTipLocal`, `CharacterLife.IsDead`.
- Produces: `WeaponBody : MonoBehaviour, IGrabbable, IPickFamily, IDespawnHandler { bool IsHeld; Ragdoll Holder; bool IsGrabbedByPlayer; Vector2 Muzzle; Vector2 Forward; }`; `static class WeaponRules { bool InCone(Vector2 origin, Vector2 forward, Vector2 target, float range, float halfAngleDeg); bool MeleeHits(float looseSpeed, float handAngularSpeedDeg, bool held); /* loose > 3.5, held hand > 300°/s */ float NextShotTime(float now, float cooldown); }`; enemy query `static Ragdoll NearestEnemy(Vector2 from, float range, bool forHuman)` — enemies of a human = zombies (EnemyPart layer) + monsters (MonsterPart layer).
- [ ] **Step 1: Tests:** `InCone` true at 20°/in range, false at 40°, false beyond range; `MeleeHits(3.6,0,false)` true, `(3.4,0,false)` false, `(0,310,true)` true; `NextShotTime` respects the cooldown.
- [ ] **Step 2–4:** fail → implement → pass. Firing rule (spec 5.4): held by a living human → auto-fire at `NearestEnemy` in cone with the prefab's auto cooldown; loose and `IsGrabbedByPlayer` → fire continuously on cooldown along `Forward`. Pickup: loose weapon touching a human part (`OnCollisionEnter2D`) and that hand free → attach to the nearest hand (source `WeaponPickup.Attach` behaviour). Bullets: fast kinematic step with `Physics2D.Raycast` from previous to new position each FixedUpdate (replaces the sampled overlap), hit ragdoll part → `Damage.Hit(Bullet)`, hit Tile/floor → despawn; Shotgun pellets: prefab pellet count + spread. Axe: `MeleeWeapon` on `OnCollisionEnter2D` with `relativeVelocity` / holder hand angular velocity → `Damage.Hit(Melee)`.
- [ ] **Step 5: Play check:** human + Shotgun touching hand → held; zombie placed in front → human fires, zombie takes damage/dies; player drags a loose pistol → fires while dragged; axe thrown fast at a human → limb damage; erase a human holding a gun → gun drops loose. Console clean.
- [ ] **Step 6:** No commit; size log.

### Task 9: Zombie chase, bite, conversion

**Files:**
- Create (port from `Scripts/Zombie/*` + `Character/ZombieInfector.cs` + `Character/CharacterConverter.cs`, Luna-fixed): `Assets/_N99_/Scripts/Zombie/ZombieChaseAgent.cs`, `ZombieAttackClock.cs`, `ZombieJumpObserver.cs`, `ZombieTargeting.cs`, `ZombieInfector.cs`, `CharacterConverter.cs`, `CharacterRoster.cs` (human prefab ↔ zombie prefab pairs from the Character tab list)
- Modify: `Base_Zombie.prefab` (add chase + infector), `Base_Character` humans (infection counter on parts)
- Test: `Assets/_N99_/Editor/Tests/InfectionTests.cs`

**Interfaces:**
- Consumes: `CharacterSystem.Spawn/Release`, `CharacterLife`, `Damage.Hit(Bite)`, `PlacedObjects`.
- Produces: `ZombieInfector` counts bites per human part (life 3, at most one per part per 0.05 s, via `OnCollisionEnter2D`; monster parts take 2 hp instead); `CharacterConverter.Convert(CharacterHandle human) : CharacterHandle` copies every part's position, rotation, velocity to the roster zombie, releases the human, registers the zombie.
- [ ] **Step 1: Tests:** `Roster_EveryHumanHasZombie` (for each Character-tab human prefab there is a zombie pair or the human is marked non-convertible); `Infection_ThreeBites_Converts` (call the infector's `RegisterBite(part, time)` 3 times 0.1 s apart → conversion requested once); `Infection_BitesWithin50ms_CountOnce`.
- [ ] **Step 2–4:** fail → implement (replace `IsTouchingLayers` in the chase agent with an `OnCollisionEnter2D/Exit2D` contact counter, `GetContacts` in the infector with `OnCollisionEnter2D`) → pass.
- [ ] **Step 5: Play check:** 1 human + 1 zombie: zombie walks to the human, bites, human turns into the matching zombie within ~5 s; the new zombie chases the next human; erase during conversion → no errors.
- [ ] **Step 6:** No commit; size log.

### Task 10: Monsters — Huggy Wuggy Monster, then Nightmare

**Files:**
- Copy: `Prefabs/Character/Monsters/{HuggyWuggyMonster,HuggyWuggyNightmare}.prefab`, sprites `Art/NewSprites/Characters/{HuggyWuggyMonster,HuggyWuggyNightmare}/*`, animator `Art/Animations/Monster/VerityMonster/AC_VerityMonster.controller` + the clips it uses, monster audio used by the attacks.
- Port (Luna-fixed: C# 7.3 syntax, `worldCenterOfMass` → `LunaPhysicsCompat.WorldCenterOfMass`, `GetContacts` → contact events/overlaps): `Scripts/Monster` `MonsterBrain`, `MonsterPart`, `MonsterPartHealth`, `MonsterHealth`, `IMonsterBody`, `IMonsterLocomotion`, `MonsterStance` + its helpers (ClipState, RigBoneSet, GroundProbe, FootContact, BoneMuscles, LegReach/IkLeg, PelvisPin, GetUpSequence, RagdollSwitch, WalkInput, FollowBone, AttackEvents, *Settings), `MonsterSlamAttack` cut to the two modes used (uppercut, two-hand slam), `MonsterFistSprites` → `Assets/_N99_/Scripts/Monster/`. Drop MonsterIce/Flame/Balloon/Voice/SwitchButton/Identity (spec non-goals).
- Test: `Assets/_N99_/Editor/Tests/MonsterTests.cs` (+ play checks)

**Interfaces:**
- Consumes: `Damage.Hit(Monster)` for the attacks on humans; weapons/bombs damage monster parts through `MonsterPartHealth` — bridge: `Damage.Hit` checks for `MonsterPart` and forwards to `MonsterPartHealth.Apply`.
- Produces: monster prefabs placeable from the Monster tab, `MonsterBrain.SetOn(true)` called on spawn (spec §9.1), registered in `PlacedObjects`, `IDespawnHandler` on the root.
- [ ] **Step 1: Test:** `Monster_SpawnsOn` (instantiate prefab → `MonsterBrain.IsOn` after `Start`); `Monster_DamageBridge` (Damage.Hit on a monster part reduces its `MonsterPartHealth`).
- [ ] **Step 2–4:** fail → port → pass. Huggy Monster first, check size (spec §6); Nightmare only if under budget.
- [ ] **Step 5: Play check:** monster + 2 humans: monster walks, uppercuts a human (flung), takes Shotgun fire, dies; grenade under it → flung; erase/Reset clean. Luna-only risk: Animator — verify in the browser build in Task 14.
- [ ] **Step 6:** No commit; size log.

### Task 11: Ice Gun

**Files:** copy `WeaponIceGun.prefab`, `weapon_ice_gun.png`, `ice_pear_*.png`, `SO_Audio_IceGunShoot`; create `Assets/_N99_/Scripts/Weapon/IceShot.cs`, `CharacterIce.cs`.
**Interfaces:** Consumes `RangedWeapon`, `Ragdoll.SetRigid(bool)`. Produces `CharacterIce { bool IsFrozen; void Freeze(float seconds); }` — freeze = `SetRigid(true)` + ice tint on all part sprites for the prefab's duration, then `SetRigid(false)` + tint reset; frozen characters do not chase/bite/attack.
- [ ] **Step 1: Test:** `Freeze_ThenThaws` (Freeze(0.1) then advance the component's clock → IsFrozen false and `ragdoll.IsRigid` false).
- [ ] **Step 2–4:** fail → implement → pass.
- [ ] **Step 5: Play check:** ice gun held by a human freezes a zombie (blue, rigid, falls like a block), thaws after the duration.
- [ ] **Step 6:** No commit; size log.

### Task 12: Ricochet Gun

**Files:** copy `WeaponRicochetGun.prefab`, `weapon_ricochet_gun.png`, `RicochetRound.prefab`, `Laser_Muzzle.prefab`, `SO_Audio_RicochetGunShoot`; create `Assets/_N99_/Scripts/Weapon/RicochetRound.cs`, `RicochetBounce.cs` (port `Core/RicochetBounce` math).
**Interfaces:** `static class RicochetBounce { Vector2 Reflect(Vector2 dir, Vector2 normal); }`; round uses `Physics2D.Raycast` per step, reflects on Tile/floor up to the prefab bounce count, damages ragdoll parts.
- [ ] **Step 1: Test:** `Reflect_Floor` ((1,−1) on normal (0,1) → (1,1) normalized); bounce count limit.
- [ ] **Step 2–4:** fail → implement → pass.
- [ ] **Step 5: Play check:** dragged ricochet gun fired at the floor → rounds bounce and hit a human.
- [ ] **Step 6:** No commit; size log.

### Task 13: Rope

**Files:** create `Assets/_N99_/Scripts/Rope/RopeTool.cs`, `RopeLink.cs`; rope sprite from source `Art` rope texture; modify `N99PaletteTools` (Rope button toggles rope mode, exclusive with erase/placement).
**Interfaces:** `RopeTool { bool Active; }` — first tap on a body (BodyPicker) = end A, second tap on a body or empty world (static anchor) = end B → `RopeLink` adds `DistanceJoint2D` (maxDistanceOnly) between them, draws a stretched sprite each LateUpdate, registered in `PlacedObjects`, `IDespawnHandler`; erased/reset or either body despawned → joint removed.
- [ ] **Step 1: Play checks only:** rope a human to the air → hangs; rope two humans → linked when dragging one; erase the human → rope gone, no errors.
- [ ] **Step 2:** No commit; size log.

### Task 14: Luna build, size, browser verification

**Files:** `luna.json` (includes if new assets are loaded by name), `docs/superpowers/plans/size-log.md`.
- [ ] **Step 1:** Grep guard + C# 7.3 compile + Unity compile → clean.
- [ ] **Step 2:** Ask the user to run the Luna build (the plugin window cannot be driven from here); read the newest `LunaTemp/diagnostics-*.json` → zero `CS*` errors; fix any and repeat.
- [ ] **Step 3:** Serve `LunaTemp/stage4/develop` on port 8001; Playwright at 420x860 and 960x540: tutorial 1–3, then per tab place one item and run its check from the task above; erase; reset; perf: `requestAnimationFrame` frame time median < 25 ms with 10 humans + 2 zombies + a grenade chain.
- [ ] **Step 4:** Size from the user's production build (or `stage4` minified size): ≤ 5 MB; if over, cut per spec §9.3 and rebuild.
- [ ] **Step 5:** Report to the user: what works per tab, size, anything cut. No commit.

---

## Addendum (2026-12-08, user request): all monsters in the Monster tab

User: "bỏ bớt nhân vật đi sao cho vừa đủ dung lượng để thêm hết số monster còn lại vào" + "bổ sung đầy đủ monster trong tab này". Overrides spec §9.3 cut order for monsters: every source monster must be in the Monster tab; characters are what gets cut.

### Task 15: Size headroom
- Character tab: keep 8 pairs (human + its zombie) — Huggy, TheDeer, PennyPiggy, SaintNikilis, TheOwl, Lily, Zizzy, SabrinaBrite (tutorial uses TheDeer cell 0 — keep it first). Remove the other characters' cells, prefabs and sprites from the build (delete the copied assets under Assets/_N99_ that nothing references anymore; keep base rigs).
- Exclude the old game from the Luna build: Assets/_Game scripts/assets must not be compiled/bundled (luna.json scripts/assets excludes, or move nothing — use Luna's own exclude mechanism; verify the scene doesn't reference _Game).
- Texture import: monster/character/item sprites max size = smallest power of two ≥ the sprite's largest side, compression on; no texture above 512 unless needed.
- Measure: list the KB freed in size-log.md.

### Task 16: Mama Long Legs + VerityMonster (MonsterStance family: MonsterArmStretch, MonsterSweepEffects, MonsterPoundEffects + their attack modes in MonsterSlamAttack).
### Task 17: DROPPED (user: only 3 more monsters).
### Task 18: Catnap (CatnapStance family + reused PrototypeRecovery/JointGuard/Rig; drop CatnapGhost/AttackEffects if heavy).
### Task 19: DROPPED (user: only 3 more monsters).
Each: spawn ON, Damage bridge (weapons/bombs/bites), PlacedObjects/erase/reset, Luna-safe (PhysicsMaterial2D/other non-Object types: no implicit bool/.name/Destroy; no referenceAngle/ClosestPoint; NonAlloc where hot), C# 7.3, tests + play checks, size-log.
