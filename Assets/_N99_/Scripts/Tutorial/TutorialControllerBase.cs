using System;
using System.Collections.Generic;
using _Project.Scripts.Tutorial.Config;
using _Project.Scripts.Tutorial.Core;
using UnityEngine;

namespace _Project.Scripts.Tutorial
{
    /// <summary>
    /// Generic tutorial runtime shared by every tutorial. It owns the flow machine, the checkpoint
    /// policy and the per-frame target-tracking math; a subclass only supplies which conditions gate
    /// each step (BuildConditions), where each step's target currently is (TryResolveTarget) and how to
    /// recover when that target is lost or off-screen (RecoverLostTarget). The method bodies below
    /// follow a fixed ordering that other code (a presenter, a checkpoint store) is allowed to depend
    /// on - see the remarks on Begin, Tick and the StepEntered/Completed handlers.
    /// </summary>
    public abstract class TutorialControllerBase
    {
        // Reused every Tick so UI-rect projection allocates nothing; safe because the buffer is
        // filled and read within a single synchronous call on the main thread (see ProjectUiRect) -
        // nothing else can observe it between the write and the read.
        private static readonly Vector3[] s_corners = new Vector3[4];

        // Reference units: how far from the tracked point the hint's direction must be clear for
        // (TECHSPEC.md §2.4 Y1).
        private const float DragStartClearance = 60f;

        private readonly TutorialConfig _config;
        private readonly ITutorialCheckpointStore _store;
        private readonly ITutorialPresenter _presenter;
        private readonly Camera _camera;
        private readonly ITutorialOcclusionProbe _occlusionProbe;
        private readonly Action _onConditionSatisfied;

        private TutorialFlowMachine _flow;
        private IReadOnlyList<ITutorialStepCondition> _conditions;
        private bool _hasBegun;

        protected TutorialControllerBase(TutorialConfig config, ITutorialCheckpointStore store,
            ITutorialPresenter presenter, Camera camera, ITutorialOcclusionProbe occlusionProbe)
        {
            this._config = config;
            this._store = store;
            this._presenter = presenter;
            this._camera = camera;
            this._occlusionProbe = occlusionProbe;
            // Cached once so arming a step never allocates a per-step closure (§5.5).
            this._onConditionSatisfied = this.OnConditionSatisfied;
        }

        public event Action Finished;

        /// <summary>Raised once, from Begin, after configuration validates but before the flow
        /// machine enters its start step (TECHSPEC.md §4.3 S7). Never raised if Begin aborts.</summary>
        public event Action Started;

        /// <summary>Raised when a step's condition is satisfied, carrying that step's own analytics
        /// id, before the flow machine advances past it. A step with no analytics id (empty/null)
        /// raises nothing - there is no CSV-legal step_id to report.</summary>
        public event Action<string> StepCompleted;

        /// <summary>Raised every time the flow machine enters a step, carrying that step's 0-based
        /// index, after the presenter shows the step and OnStepEntered runs but before the new
        /// step's condition is armed (Analytics TECHSPEC.md §10.5 S20a). Unlike StepCompleted this
        /// fires unconditionally, including for a step re-entered after a relaunch.</summary>
        public event Action<int> StepEntered;

        public bool IsRunning { get; private set; }

        protected TutorialConfig Config => this._config;

        protected Camera Camera => this._camera;

        protected abstract IReadOnlyList<ITutorialStepCondition> BuildConditions();

        /// <summary>No side effects - anything that mutates flow, camera or grid belongs in
        /// RecoverLostTarget, which runs on every lost frame, never on a tracked or hole-only frame,
        /// so it must be idempotent. Return a target with an explicit hole (Ui(rect, holeRect) or
        /// HoleOnly(holeRect)) only when every press that hole lets through reaches UI that can
        /// complete the step or bring the anchor back. The base opens such a hole with no hand and no
        /// recovery, and it cannot check the promise.</summary>
        protected abstract bool TryResolveTarget(int stepIndex, out TutorialTarget target);

        protected virtual void OnStepEntered(int stepIndex)
        {
        }

        protected virtual void RecoverLostTarget(int stepIndex)
        {
        }

        /// <summary>Legal from RecoverLostTarget. A no-op once the tutorial has completed.</summary>
        protected void RewindTo(int stepIndex)
        {
            this._flow.Enter(stepIndex);
        }

        /// <summary>No-op if already begun. Validates BuildConditions() against the config once; on a
        /// mismatch this logs one error and aborts without ever raising Finished. Otherwise resolves the
        /// start step from the save policy and enters it.</summary>
        public void Begin()
        {
            if (this._hasBegun)
            {
                return;
            }

            this._hasBegun = true;

            IReadOnlyList<ITutorialStepCondition> conditions = this.BuildConditions();
            int stepCount = this._config.Steps.Count;

            if (!IsValidConfiguration(conditions, stepCount, this._config.TutorialId, out string invalidReason))
            {
                Debug.LogError($"Tutorial '{this._config.TutorialId}' has an invalid configuration " +
                    $"({invalidReason}) and will not start.");
                this.Abort();
                return;
            }

            this._conditions = conditions;

            this._flow = new TutorialFlowMachine(stepCount);
            this._flow.StepEntered += this.OnFlowStepEntered;
            this._flow.Completed += this.OnFlowCompleted;

            this.IsRunning = true;

            int start = this._config.SavePolicy == TutorialSavePolicy.PerStep
                ? Mathf.Clamp(this._store.GetStep(this._config.TutorialId), 0, stepCount - 1)
                : 0;

            this.Started?.Invoke();
            this._flow.Enter(start);
        }

        /// <summary>True when the tutorial has an id and conditions has exactly one non-null entry per
        /// configured step. Kept separate from Begin() so each rejection reason gets its own message
        /// instead of the count-mismatch message misreporting an empty id (R2-F1).</summary>
        private static bool IsValidConfiguration(IReadOnlyList<ITutorialStepCondition> conditions,
            int stepCount, string tutorialId, out string invalidReason)
        {
            if (string.IsNullOrEmpty(tutorialId))
            {
                invalidReason = "an empty TutorialId";
                return false;
            }

            if (conditions == null || conditions.Count != stepCount || stepCount == 0)
            {
                invalidReason = $"{(conditions == null ? 0 : conditions.Count)} conditions for {stepCount} steps";
                return false;
            }

            for (int i = 0; i < conditions.Count; i++)
            {
                if (conditions[i] == null)
                {
                    invalidReason = $"a null condition at index {i}";
                    return false;
                }
            }

            invalidReason = null;
            return true;
        }

        /// <summary>Runs once per rendered frame, after the camera has updated. Allocation-free: at most
        /// four screen-space projections, one hole rect and - for an on-screen world target only - one
        /// occlusion probe call (§4.3, Revision 1). Sorts each frame, from scratch, into exactly one of
        /// three outcomes (§4.3, Revisions 6-7): tracked (hand and hole), hole-only (hand hidden, an
        /// explicit hole stays open, no recovery) or lost (hand hidden, hole closed, RecoverLostTarget
        /// runs). No state carries over between frames.
        /// A target with no explicit HoleRect (every world target, and Ui(rect) without one) can only
        /// ever be tracked or lost - hasExplicitHole is false for it, so the hole-only branch below can
        /// never fire, which keeps every pre-Revision-6 step's behaviour unchanged.</summary>
        public void Tick()
        {
            if (!this.IsRunning)
            {
                return;
            }

            int step = this._flow.CurrentStep;

            if (!this.TryResolveTarget(step, out TutorialTarget target) || !this._camera)
            {
                this._presenter.ClearTarget();
                this.RecoverLostTarget(step);
                return;
            }

            // Explicit hole (Revision 6, H2): projected unpadded, straight from its own rect's
            // corners. holePadding applies only to a hole derived from the anchor below.
            bool hasExplicitHole = target.HoleRect;
            Rect hole = hasExplicitHole ? this.ProjectUiRect(target.HoleRect) : default;

            bool anchorProjected = false;
            Vector2 screenPoint = default;
            if (target.HasAnchor)
            {
                if (target.IsUi)
                {
                    anchorProjected = target.Rect;
                    if (anchorProjected)
                    {
                        Rect anchorRect = this.ProjectUiRect(target.Rect);
                        screenPoint = anchorRect.center;
                        if (!hasExplicitHole)
                        {
                            hole = this.PadRect(anchorRect, step);
                        }
                    }
                }
                else
                {
                    anchorProjected = true;
                    screenPoint = Sandbox.Interaction.CameraMath.WorldToScreen(this._camera, target.WorldPoint);
                    if (!hasExplicitHole)
                    {
                        hole = this.ProjectWorldHole(target.WorldPoint, step);
                    }
                }
            }

            // Clause order matters: the occlusion probe is the most expensive check, so it goes last
            // and short-circuits away for UI targets (gameplay UI by definition, §4.3) and off-screen
            // points. A UI target's lost state stays "unresolved or off-screen" only.
            // Playable port: a UI target lives on the full screen; only a world target is bound to the camera's
            // pixel rect (which, in portrait, covers just the area above the palette).
            Rect visibleRect = target.IsUi ? new Rect(0f, 0f, Screen.width, Screen.height) : Sandbox.Interaction.CameraMath.PixelRect(this._camera);
            if (anchorProjected
                && visibleRect.Contains(screenPoint)
                && (!hasExplicitHole || hole.Contains(screenPoint))
                && (target.IsUi || !this._occlusionProbe.IsCoveredByUi(screenPoint)))
            {
                TutorialStepConfig stepConfig = this._config.Steps[step];
                if (stepConfig.handGesture == TutorialHandGesture.HoldDrag)
                {
                    // Resolved and applied before SetTarget: the first SetTarget call after the hand
                    // was hidden starts the HoldDrag loop synchronously, so its very first cycle must
                    // already read the resolved offset (TECHSPEC Revision 3).
                    this._presenter.SetHandDragOffset(this.ResolveHandDragOffset(stepConfig, screenPoint));
                }

                this._presenter.SetTarget(screenPoint, hole);
                return;
            }

            if (hasExplicitHole && visibleRect.Overlaps(hole))
            {
                this._presenter.SetHoleOnly(hole);
                return;
            }

            this._presenter.ClearTarget();
            this.RecoverLostTarget(step);
        }

        /// <summary>Idempotent and permanent - Abort() also marks the controller as begun, so a
        /// subsequent Begin() is a no-op rather than restarting the tutorial against a presenter that
        /// has already been dismissed. Disarms every condition and dismisses the presenter, without
        /// touching the store and without ever raising Finished.</summary>
        public void Abort()
        {
            this._hasBegun = true;
            this.DisarmAllConditions();
            this._presenter.Dismiss();
            this.IsRunning = false;
        }

        /// <summary>Disarm → SaveStep (PerStep only) → Flush → ShowStep → ClearTarget → OnStepEntered →
        /// arm the new step. This order matters: the presenter and any per-step target cache must be
        /// updated before the new condition is armed, otherwise a condition satisfied on the same frame
        /// it is armed could read a stale cached target.</summary>
        private void OnFlowStepEntered(int stepIndex)
        {
            this.DisarmAllConditions();

            if (this._config.SavePolicy == TutorialSavePolicy.PerStep)
            {
                this._store.SaveStep(this._config.TutorialId, stepIndex);
                this._store.Flush();
            }

            this._presenter.ShowStep(this._config.Steps[stepIndex]);
            this._presenter.ClearTarget();

            this.OnStepEntered(stepIndex);
            this.StepEntered?.Invoke(stepIndex);

            this._conditions[stepIndex].Arm(this._onConditionSatisfied);
        }

        private void OnConditionSatisfied()
        {
            if (!this.IsRunning)
            {
                return;
            }

            // Read before Advance(): once the flow machine advances, CurrentStep already points at
            // the next step (or the machine is completed), so the id of the step that just finished
            // must be captured first (INV12-equivalent: raise before the state it describes moves on).
            string stepId = this._config.Steps[this._flow.CurrentStep].AnalyticsId;

            // Raised before Advance(), not after (fixes S7 r1 F1): on the LAST step, Advance()
            // synchronously completes the tutorial and OnFlowCompleted unsubscribes every listener
            // before control returns here, so an Invoke placed after Advance() would have no
            // subscriber left and the final step would never be reported.
            if (!string.IsNullOrEmpty(stepId))
            {
                this.StepCompleted?.Invoke(stepId);
            }

            this._flow.Advance();
        }

        /// <summary>Disarm → SaveCompleted → Flush → Dismiss → IsRunning = false → raise Finished.
        /// Nothing on this controller is touched after Finished is raised.</summary>
        private void OnFlowCompleted()
        {
            this.DisarmAllConditions();
            this._store.SaveCompleted(this._config.TutorialId);
            this._store.Flush();
            this._presenter.Dismiss();
            this.IsRunning = false;
            this.Finished?.Invoke();
        }

        private void DisarmAllConditions()
        {
            if (this._conditions == null)
            {
                return;
            }

            for (int i = 0; i < this._conditions.Count; i++)
            {
                this._conditions[i].Disarm();
            }
        }

        // One helper serves both a target's anchor rect and its explicit hole rect (TECHSPEC §4.3):
        // the static s_corners buffer is filled and read inside this single synchronous call before
        // any second call reuses it, so the two uses never overlap. Assumes an unrotated UI target,
        // true for every palette cell and the grid viewport this ships with. The caller is
        // responsible for the implicit-bool null check on rect before calling this (Tick already
        // performs it, once for the anchor and once for the explicit hole).
        private static Camera UiCameraOf(RectTransform rect)
        {
            Canvas canvas = rect.GetComponentInParent<Canvas>();
            if (!canvas) return null;
            canvas = canvas.rootCanvas;
            return canvas.renderMode == RenderMode.ScreenSpaceOverlay ? null : canvas.worldCamera;
        }

        private Rect ProjectUiRect(RectTransform rect)
        {
            rect.GetWorldCorners(s_corners);
            // Playable port: the UI is a Screen Space - Overlay canvas (the game's was Screen Space - Camera on the
            // world camera), so project with the rect's own canvas camera - null for overlay.
            Camera uiCamera = UiCameraOf(rect);
            Vector2 screenMin = RectTransformUtility.WorldToScreenPoint(uiCamera, s_corners[0]);
            Vector2 screenMax = RectTransformUtility.WorldToScreenPoint(uiCamera, s_corners[2]);
            return Rect.MinMaxRect(screenMin.x, screenMin.y, screenMax.x, screenMax.y);
        }

        // Derives a hole from a UI anchor rect that carries no explicit HoleRect (Tick, Revision 6):
        // the anchor padded outward by the step's own holePadding, converted from reference units to
        // screen pixels. Allocation-free: Vector2/Rect value-type locals only.
        private Rect PadRect(Rect anchorRect, int step)
        {
            Vector2 padding = this._config.Steps[step].holePadding * this._presenter.PixelsPerReferenceUnit;
            return Rect.MinMaxRect(anchorRect.xMin - padding.x, anchorRect.yMin - padding.y,
                anchorRect.xMax + padding.x, anchorRect.yMax + padding.y);
        }

        // Derives a hole from a world anchor that carries no explicit HoleRect (Tick, Revision 6): the
        // step's own holeWorldSize projected around the world point, corner-order-independent since the
        // two projected corners are re-sorted into a min/max rect with Mathf.Min/Max. Allocation-free:
        // Vector2/Rect value-type locals only.
        private Rect ProjectWorldHole(Vector2 worldPoint, int step)
        {
            Vector2 half = this._config.Steps[step].holeWorldSize * 0.5f;
            Vector2 screenA = Sandbox.Interaction.CameraMath.WorldToScreen(this._camera, worldPoint - half);
            Vector2 screenB = Sandbox.Interaction.CameraMath.WorldToScreen(this._camera, worldPoint + half);
            return Rect.MinMaxRect(Mathf.Min(screenA.x, screenB.x), Mathf.Min(screenA.y, screenB.y),
                Mathf.Max(screenA.x, screenB.x), Mathf.Max(screenA.y, screenB.y));
        }

        // TECHSPEC Revision 4 (§2.4 Y1): dynamic drag-direction resolution, tested at the START of the
        // gesture only. The authored offset P is the preferred direction; this mirrors P.x only when
        // even the first DragStartClearance reference units of travel would walk the hand somewhere a
        // press could never reach (off-screen or under gameplay UI). The far end of the authored
        // travel is deliberately NOT tested - Revision 3 tested the far end and that made the hint
        // mirror for almost any on-screen position against the palette's wide span, which is the bug
        // this revision fixes (GD playtest). Promising a clear start, not a clear path, is an accepted
        // trade-off (§9 R16), not an oversight. Only X is ever mirrored - the hand sprite itself is
        // never flipped (a view-level concern, out of scope here). Allocation-free: local
        // Vector2/float/bool only, no LINQ, no per-call new beyond the returned Vector2 value.
        private Vector2 ResolveHandDragOffset(TutorialStepConfig step, Vector2 screenPoint)
        {
            Vector2 authoredOffset = step.handDragOffset;
            if (authoredOffset.x == 0f)
            {
                return authoredOffset;
            }

            float probePixels = Mathf.Sign(authoredOffset.x) * Mathf.Min(DragStartClearance, Mathf.Abs(authoredOffset.x))
                * this._presenter.PixelsPerReferenceUnit;

            if (this.IsDragStartClear(screenPoint, probePixels))
            {
                return authoredOffset;
            }

            // The mirrored probe only runs once the authored direction is confirmed blocked - the more
            // expensive of the two checks never runs twice per frame for nothing.
            if (this.IsDragStartClear(screenPoint, -probePixels))
            {
                return new Vector2(-authoredOffset.x, authoredOffset.y);
            }

            // Both directions blocked: fall back to the authored default rather than guessing further.
            return authoredOffset;
        }

        // A drag direction is "clear" iff a press DragStartClearance reference units along it would
        // still reach the world: on-screen, and not covered by gameplay UI per the same occlusion
        // probe world targets already use (§4.3). Tests only the start of the travel, not its end.
        private bool IsDragStartClear(Vector2 screenPoint, float probePixels)
        {
            Vector2 point = new Vector2(screenPoint.x + probePixels, screenPoint.y);
            return Sandbox.Interaction.CameraMath.PixelRect(this._camera).Contains(point) && !this._occlusionProbe.IsCoveredByUi(point);
        }
    }
}
