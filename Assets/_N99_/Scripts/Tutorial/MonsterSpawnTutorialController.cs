using System.Collections.Generic;
using _Project.Scripts.Interaction;
using _Project.Scripts.Palette.UI;
using _Project.Scripts.Tutorial.Config;
using _Project.Scripts.Tutorial.Core;
using _Project.Scripts.Tutorial.Steps;
using Sandbox.Character;
using Sandbox.Interaction;
using UnityEngine;
using UnityEngine.UI;

namespace _Project.Scripts.Tutorial
{
    /// <summary>
    /// Monster-spawn tutorial, in the onboarding tutorial's style: open the Monster tab, then for each monster in
    /// turn choose its cell and tap the scene to spawn it, then hold-drag the last one spawned (Verity Monster by
    /// default). Step layout: 0 = Monster tab; per monster m, 1 + 2m = choose its cell, 2 + 2m = tap the scene;
    /// last, 1 + 2 * monsterCount = drag. The config must therefore hold 2 + 2 * monsterCount steps.
    /// </summary>
    public sealed class MonsterSpawnTutorialController : TutorialControllerBase
    {
        public const string MonsterCategoryId = "Monster";

        private const int TabStep = 0;

        // Spawn points as fractions of the camera's visible rect. Each monster prefers its own column so the three
        // do not land on each other; a column with a body under it is skipped (a tap on a body places nothing).
        private static readonly float[] s_columns = { 0.5f, 0.3f, 0.65f, 0.2f, 0.75f, 0.4f, 0.6f };
        private const float SpawnRowFraction = 0.45f;

        // Drag step: the hand waits for the spawned monster to land - its core falling slower than this for
        // SettleConfirmSeconds in a row - or at most MaxSettleWaitSeconds, so a monster that keeps moving still gets
        // the hint.
        private const float SettledFallSpeed = 1f;
        private const float SettleConfirmSeconds = 0.2f;
        private const float MaxSettleWaitSeconds = 1.5f;

        private readonly TutorialOverlayHost _overlay;
        private readonly PalettePanelController _palette;
        private readonly PaletteItemGridAdapter _paletteGrid;
        private readonly CharacterPlacementController _placement;
        private readonly PointerGestureInput _gesture;
        private readonly CameraPanController _panController;
        private readonly string[] _monsterNames;

        private MonsterPlacedCondition[] _placedConditions;
        private MonsterDraggedCondition _dragCondition;
        private Rigidbody2D _dragBody;
        private float _dragEnteredAt;
        private float _calmSince = -1f;
        private bool _hasSettled;
        private int _monsterTabIndex = -1;
        private int _cellIndex = -1;
        private Vector2 _placementPoint;

        public MonsterSpawnTutorialController(TutorialConfig config, ITutorialCheckpointStore store,
            ITutorialPresenter presenter, Camera camera,
            PalettePanelController palette, PaletteItemGridAdapter paletteGrid,
            CharacterPlacementController placement, PointerGestureInput gesture, CameraPanController panController,
            ITutorialOcclusionProbe occlusionProbe, string[] monsterNames)
            : base(config, store, presenter, camera, occlusionProbe)
        {
            this._overlay = presenter as TutorialOverlayHost;
            this._palette = palette;
            this._paletteGrid = paletteGrid;
            this._placement = placement;
            this._gesture = gesture;
            this._panController = panController;
            this._monsterNames = monsterNames ?? new string[0];
        }

        private int DragStep => 1 + 2 * this._monsterNames.Length;

        private bool IsCellStep(int step) => step > TabStep && step < this.DragStep && (step % 2) == 1;

        private static int MonsterOf(int step) => (step - 1) / 2;

        protected override IReadOnlyList<ITutorialStepCondition> BuildConditions()
        {
            this._monsterTabIndex = this.FindMonsterTab();
            if (this._monsterTabIndex < 0)
            {
                Debug.LogError("[MonsterSpawnTutorial] the palette has no '" + MonsterCategoryId + "' tab.");
                return null;
            }

            var conditions = new List<ITutorialStepCondition> { new PaletteTabShownCondition(this._palette, this._monsterTabIndex) };
            this._placedConditions = new MonsterPlacedCondition[this._monsterNames.Length];
            for (int m = 0; m < this._monsterNames.Length; m++)
            {
                int cell = this.FindCell(this._monsterNames[m]);
                if (cell < 0)
                {
                    Debug.LogError("[MonsterSpawnTutorial] no Monster cell named '" + this._monsterNames[m] + "'.");
                    return null;
                }

                if (Application.isPlaying) this._placement.PrepareMonsterEffects(this._palette.Tabs[this._monsterTabIndex].cells[cell].prefab);
                this._placedConditions[m] = new MonsterPlacedCondition(this._placement);
                conditions.Add(new PaletteItemTappedCondition(this._palette, MonsterCategoryId, cell));
                conditions.Add(this._placedConditions[m]);
            }

            this._dragCondition = new MonsterDraggedCondition(this._gesture, this.Camera);
            conditions.Add(this._dragCondition);
            return conditions;
        }

        protected override bool TryResolveTarget(int stepIndex, out TutorialTarget target)
        {
            if (stepIndex == TabStep)
            {
                return this.TryResolveTabTarget(out target);
            }

            if (this.IsCellStep(stepIndex))
            {
                return this.TryResolveCellTarget(out target);
            }

            if (stepIndex == this.DragStep)
            {
                return this.TryResolveDragTarget(out target);
            }

            // Placement: lost while a body (e.g. a monster that walked over) covers the point, since a tap there
            // would place nothing - RecoverLostTarget then moves the point to a free column.
            if (BodyPicker.Pick(this._placementPoint))
            {
                target = default;
                return false;
            }

            target = TutorialTarget.World(this._placementPoint);
            return true;
        }

        protected override void OnStepEntered(int stepIndex)
        {
            if (stepIndex == TabStep)
            {
                return;
            }

            if (stepIndex == this.DragStep)
            {
                this.EnterDragStep();
                return;
            }

            int monster = MonsterOf(stepIndex);
            if (this.IsCellStep(stepIndex))
            {
                // A cell tap toggles arming: start every choose step from a clean selection so one tap arms.
                this._palette.ClearSelection();
                this._cellIndex = this.FindCell(this._monsterNames[monster]);
                if (this._paletteGrid.IsInitialized && this._cellIndex >= 0)
                {
                    this._paletteGrid.ScrollTo(this._cellIndex);
                }

                return;
            }

            this._placedConditions[monster].RequiredName = this.PrefabNameOf(this._monsterNames[monster]);
            this._placementPoint = this.PickPlacementPoint(monster);
        }

        protected override void RecoverLostTarget(int stepIndex)
        {
            if (stepIndex == TabStep)
            {
                return;
            }

            if (stepIndex == this.DragStep)
            {
                this.RecoverDragTarget();
                return;
            }

            if (this.IsCellStep(stepIndex))
            {
                if (this._paletteGrid.IsInitialized && !this._paletteGrid.IsDragging && this._cellIndex >= 0)
                {
                    this._paletteGrid.ScrollTo(this._cellIndex);
                }

                return;
            }

            if (!this._gesture.HasActivePointer)
            {
                this._placementPoint = this.PickPlacementPoint(MonsterOf(stepIndex));
            }
        }

        // The last monster spawned, tracked by its core body (the part its drag holds best).
        private void EnterDragStep()
        {
            this._dragBody = null;
            this._calmSince = -1f;
            this._hasSettled = false;
            this._dragEnteredAt = Time.unscaledTime;

            GameObject placed = this._monsterNames.Length > 0
                ? this._placedConditions[this._monsterNames.Length - 1].PlacedMonster
                : null;
            this._dragCondition.Target = placed ? placed.transform : null;
            if (!placed)
            {
                return;
            }

            if (this._overlay) this._overlay.AllowMonsterGrab(this._dragCondition.CanGrabAt);
            Sandbox.Monster.IMonsterBody body = placed.GetComponent<Sandbox.Monster.IMonsterBody>();
            this._dragBody = body != null ? body.Core : null;
            if (!this._dragBody)
            {
                this._dragBody = placed.GetComponentInChildren<Rigidbody2D>();
            }
        }

        private bool IsDragBodyAlive()
        {
            return this._dragBody && this._dragBody.gameObject.activeInHierarchy;
        }

        private bool TryResolveDragTarget(out TutorialTarget target)
        {
            if (!this.IsDragBodyAlive() || !this.HasSettled())
            {
                target = default;
                return false;
            }

            Vector2 point = this._dragBody.position;
            // Prefer the torso. On tall rigs the torso can sit under the top controls or above the viewport.
            Rect view = CameraMath.PixelRect(this.Camera);
            Vector2 screen = CameraMath.WorldToScreen(this.Camera, point);
            Vector2 inside = new Vector2(Mathf.Clamp(screen.x, view.xMin + view.width * 0.15f, view.xMax - view.width * 0.15f),
                Mathf.Clamp(screen.y, view.yMin + view.height * 0.15f, view.yMax - view.height * 0.3f));
            if (screen != inside && this._dragCondition.CanGrabAt(inside))
                point = CameraMath.ScreenToWorld(this.Camera, inside);
            target = TutorialTarget.World(point);
            return true;
        }

        // Latches true once the monster has landed (see SettledFallSpeed), so the hand never flickers off again.
        private bool HasSettled()
        {
            if (this._hasSettled)
            {
                return true;
            }

            float now = Time.unscaledTime;
            if (Mathf.Abs(this._dragBody.linearVelocity.y) > SettledFallSpeed)
            {
                this._calmSince = -1f;
            }
            else if (this._calmSince < 0f)
            {
                this._calmSince = now;
            }

            this._hasSettled = (this._calmSince >= 0f && now - this._calmSince >= SettleConfirmSeconds)
                || now - this._dragEnteredAt >= MaxSettleWaitSeconds;
            return this._hasSettled;
        }

        // Monster gone (erased, destroyed): choose and spawn it again. Off screen: bring the camera back to it.
        private void RecoverDragTarget()
        {
            if (!this.IsDragBodyAlive())
            {
                this.RewindTo(this.DragStep - 2);
                return;
            }

            if (this._hasSettled && this._panController && !this._gesture.HasActivePointer)
            {
                this._panController.ResetTo((Vector2)this._dragBody.transform.position);
            }
        }

        private bool TryResolveTabTarget(out TutorialTarget target)
        {
            IReadOnlyList<PaletteTab> tabs = this._palette.Tabs;
            Button tabButton = (this._monsterTabIndex >= 0 && this._monsterTabIndex < tabs.Count) ? tabs[this._monsterTabIndex].tabButton : null;
            if (!tabButton || !tabButton.gameObject.activeInHierarchy)
            {
                target = default;
                return false;
            }

            target = TutorialTarget.Ui((RectTransform)tabButton.transform);
            return true;
        }

        private bool TryResolveCellTarget(out TutorialTarget target)
        {
            if (this._cellIndex < 0 || !this._paletteGrid.IsInitialized
                || !this._paletteGrid.TryGetCellRect(this._cellIndex, out RectTransform rect))
            {
                target = default;
                return false;
            }

            target = TutorialTarget.Ui(rect);
            return true;
        }

        // The first free column, starting at this monster's own, in the camera's current view.
        private Vector2 PickPlacementPoint(int monster)
        {
            Camera cam = this.Camera;
            if (!cam)
            {
                return this._placementPoint;
            }

            Rect view = Sandbox.Interaction.CameraMath.PixelRect(cam);
            // Landscape: the palette covers the left of a full-screen camera (portrait reports nothing here, the
            // camera already renders above the panel). Columns are taken across the open part only, otherwise the
            // point lands under the palette and the step never shows its hole.
            float left = Mathf.Clamp(CameraViewObstruction.LeftPixels - view.xMin, 0f, view.width * 0.8f);
            float right = Mathf.Clamp(view.xMax - (Screen.width - CameraViewObstruction.RightPixels), 0f, view.width * 0.8f - left);
            view = new Rect(view.xMin + left, view.yMin, view.width - left - right, view.height);
            int first = monster % s_columns.Length;
            Vector2 fallback = default;
            for (int i = 0; i < s_columns.Length; i++)
            {
                float column = s_columns[(first + i) % s_columns.Length];
                Vector2 screen = new Vector2(view.xMin + view.width * column, view.yMin + view.height * SpawnRowFraction);
                Vector2 world = Sandbox.Interaction.CameraMath.ScreenToWorld(cam, screen);
                if (i == 0)
                {
                    fallback = world;
                }

                if (!BodyPicker.Pick(world))
                {
                    return world;
                }
            }

            return fallback;
        }

        private int FindMonsterTab()
        {
            IReadOnlyList<PaletteTab> tabs = this._palette.Tabs;
            for (int t = 0; t < tabs.Count; t++)
            {
                if (tabs[t] != null && string.CompareOrdinal(tabs[t].categoryId, MonsterCategoryId) == 0)
                {
                    return t;
                }
            }

            return -1;
        }

        // Matches a Monster cell by display name or prefab name.
        private int FindCell(string name)
        {
            if (this._monsterTabIndex < 0 || string.IsNullOrEmpty(name))
            {
                return -1;
            }

            List<PaletteCell> cells = this._palette.Tabs[this._monsterTabIndex].cells;
            if (cells == null)
            {
                return -1;
            }

            for (int i = 0; i < cells.Count; i++)
            {
                PaletteCell cell = cells[i];
                if (cell == null || !cell.prefab)
                {
                    continue;
                }

                if (string.CompareOrdinal(cell.displayName, name) == 0 || string.CompareOrdinal(cell.prefab.name, name) == 0)
                {
                    return i;
                }
            }

            return -1;
        }

        private string PrefabNameOf(string name)
        {
            int cell = this.FindCell(name);
            return cell >= 0 ? this._palette.Tabs[this._monsterTabIndex].cells[cell].prefab.name : name;
        }
    }
}
