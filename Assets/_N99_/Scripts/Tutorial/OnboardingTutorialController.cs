using System.Collections.Generic;
using _Project.Scripts.Interaction;
using _Project.Scripts.Palette.UI;
using _Project.Scripts.Tutorial.Config;
using _Project.Scripts.Tutorial.Core;
using _Project.Scripts.Tutorial.Steps;
using _Project.Scripts.World;
using Sandbox.Character;
using Sandbox.Interaction;
using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Tutorial
{
    /// <summary>
    /// The 3-step onboarding tutorial: choose a Character item, tap to place it, then hold-drag to
    /// move it. Combines TutorialControllerBase's framework contract with the gameplay types the
    /// onboarding steps observe - the module boundary (TECHSPEC §3 rule 5) allows only this file and
    /// TutorialManager to do so. Per-step behaviour is a straight lookup table keyed by stepIndex -
    /// see BuildConditions, TryResolveTarget, OnStepEntered and RecoverLostTarget below, which mirror
    /// TECHSPEC §4.4's table row for row.
    /// </summary>
    public sealed class OnboardingTutorialController : TutorialControllerBase
    {
        private const int PaletteStep = 0;
        private const int PlacementStep = 1;
        private const int DragStep = 2;

        // The torso counts as settled once both its linear and angular speed drop under these
        // thresholds. A fixed post-landing delay (an earlier approach) either flickers in while the
        // ragdoll is still toppling (delay too short) or outlasts a ragdoll that settles quickly
        // (delay too long) -- checking the torso's actual speed tracks the real settle time instead of
        // guessing it, so the hand only ever appears once it has nothing left to visibly slide toward.
        private const float SettledLinearSpeedThreshold = 0.75f;
        private const float SettledAngularSpeedThreshold = 20f;

        // A single below-threshold frame is not enough: small physics jitter around the threshold
        // flips IsTorsoSettled() true/false frame to frame, and Tick's SetTarget/ClearTarget calls
        // that off makes the hand flicker in and out. The torso must stay below both thresholds
        // continuously for this long before HasLanded() latches to true (GD-reported regression).
        private const float SettleConfirmSeconds = 0.15f;

        private readonly PalettePanelController _palette;
        private readonly PaletteItemGridAdapter _paletteGrid;
        private readonly CharacterPlacementController _placement;
        private readonly PointerGestureInput _gesture;
        private readonly CameraPanController _panController;

        private CharacterPlacedCondition _placedCondition;

        // Cached only for step 1 (PaletteStep): the Character cell the hand points at, resolved on entry. Not
        // always cell 0: a remote palette_order can put a locked character first, and a tap on a locked cell
        // opens the buy flow instead of satisfying the step.
        private int _paletteTargetIndex;

        // Cached only for step 3 (DragStep): the torso Rigidbody2D actually rendered, per TECHSPEC
        // §2 C3 - the CharacterHandle root never moves once the ragdoll's limbs take over.
        private Rigidbody2D _torso;

        // Cached only for step 3 (DragStep): the ragdoll owning _torso, so the drag hand can wait
        // for a foot to touch the ground instead of appearing while the character is still falling.
        private Ragdoll _ragdoll;

        // Cached only for step 3 (DragStep): unscaled-time timestamp of the start of the current
        // unbroken below-threshold streak. Unset (< 0) whenever the torso is not currently below both
        // settle thresholds.
        private float _belowThresholdSinceUnscaledTime = -1f;

        // Cached only for step 3 (DragStep): once HasLanded() first reports true it stays true for
        // the rest of this step (one-way latch) - without this, a torso that drifts a hair back over
        // a threshold after settling (e.g. a held drag nudging it) would re-trigger the flicker this
        // fix exists to remove.
        private bool _hasLandedLatched;

        // Resolved lazily (LayerMask.GetMask cannot run from a field initializer / MonoBehaviour
        // constructor context) and cached for the controller's lifetime - the Tile layer never
        // changes at runtime.
        private LayerMask _groundLayerMask;
        private bool _hasGroundLayerMask;

        public OnboardingTutorialController(TutorialConfig config, ITutorialCheckpointStore store,
            ITutorialPresenter presenter, Camera camera,
            PalettePanelController palette, PaletteItemGridAdapter paletteGrid,
            CharacterPlacementController placement, PointerGestureInput gesture,
            CameraPanController panController, ITutorialOcclusionProbe occlusionProbe)
            : base(config, store, presenter, camera, occlusionProbe)
        {
            this._palette = palette;
            this._paletteGrid = paletteGrid;
            this._placement = placement;
            this._gesture = gesture;
            this._panController = panController;
        }

        private Vector2 _placementPoint;

        protected override IReadOnlyList<ITutorialStepCondition> BuildConditions()
        {
            this._placedCondition = new CharacterPlacedCondition(this._placement);

            return new ITutorialStepCondition[]
            {
                new PaletteItemTappedCondition(this._palette, CharacterPaletteSource.CategoryId, PaletteItemTappedCondition.AnyItem),
                this._placedCondition,
                new CharacterDraggedCondition(this._gesture, this.Camera),
            };
        }

        protected override bool TryResolveTarget(int stepIndex, out TutorialTarget target)
        {
            switch (stepIndex)
            {
                case PaletteStep:
                    return this.TryResolvePaletteTarget(out target);

                case PlacementStep:
                    target = TutorialTarget.World(this._placementPoint);
                    return true;

                case DragStep:
                    return this.TryResolveDragTarget(out target);

                default:
                    target = default;
                    return false;
            }
        }

        protected override void OnStepEntered(int stepIndex)
        {
            if (stepIndex == PaletteStep)
            {
                // TECHSPEC Revision 3: a step-1 rewind (e.g. the step-3 character was lost) can leave
                // item 0 still armed from before. Since a cell tap toggles arming (decision 11), the
                // player's first tap would then deselect instead of arm, silently needing two taps to
                // advance. Clearing here runs every time step 0 is entered, including the very first
                // time at fresh scene start, where nothing is selected yet and this is a no-op.
                this._palette.ClearSelection();
                this._paletteTargetIndex = this._palette.FirstUnlockedIndex(CharacterPaletteSource.CategoryId);

                // TECHSPEC §2.7 (J5): scrolled to item 12+ before a rewind, step 1 would otherwise
                // reopen with the target cell off-screen and no hand. Runs once, on entry, before the player
                // can touch the grid this step - guarded by IsInitialized only, since the grid cannot
                // be mid-drag at step-1 entry (no other step's hole covers the palette).
                if (this._paletteGrid.IsInitialized)
                {
                    this._paletteGrid.ScrollTo(this._paletteTargetIndex);
                }

                return;
            }

            if (stepIndex == PlacementStep)
            {
                // Playable: the drop point is the middle of what the camera shows when the step opens (portrait
                // shows a narrow slice of the world, where the configured point sat off to the right).
                this._placementPoint = this.Config.Steps[PlacementStep].worldPoint;
                Camera cam = this.Camera;
                if (cam)
                {
                    Rect view = Sandbox.Interaction.CameraMath.PixelRect(cam);
                    this._placementPoint = Sandbox.Interaction.CameraMath.ScreenToWorld(cam, view.center);
                }
                return;
            }

            if (stepIndex != DragStep)
            {
                return;
            }

            // Cached once, on entry, per TryResolveTarget's no-side-effects contract - not re-read
            // every Tick.
            this._torso = null;
            this._ragdoll = null;
            this._belowThresholdSinceUnscaledTime = -1f;
            this._hasLandedLatched = false;
            CharacterHandle placed = this._placedCondition.PlacedCharacter;
            if (placed && placed.TryGetComponent(out Ragdoll ragdoll))
            {
                this._torso = ragdoll.TorsoRigidbody2D;
                this._ragdoll = ragdoll;
            }
        }

        protected override void RecoverLostTarget(int stepIndex)
        {
            switch (stepIndex)
            {
                // Revision 9: a drag that starts on the target cell can still scroll the grid and push it
                // out of view, which closes the hole - scroll back once the drag has ended.
                case PaletteStep:
                    if (this._paletteGrid.IsInitialized && !this._paletteGrid.IsDragging)
                    {
                        this._paletteGrid.ScrollTo(this._paletteTargetIndex);
                    }
                    break;

                case PlacementStep:
                    if (!this._gesture.HasActivePointer)
                    {
                        this._panController.ResetTo(this._placementPoint);
                    }
                    break;

                case DragStep:
                    this.RecoverDragTarget();
                    break;
            }
        }

        // Revision 9: the hole is the target cell's own rect plus the step's holePadding, so only the item the
        // hand points at can be pressed. When that cell cannot be resolved (grid not initialized, or the
        // cell was scrolled out and recycled) the target is lost and RecoverLostTarget scrolls it back.
        private bool TryResolvePaletteTarget(out TutorialTarget target)
        {
            if (!this._paletteGrid.IsInitialized
                || !this._paletteGrid.TryGetCellRect(this._paletteTargetIndex, out RectTransform rect))
            {
                target = default;
                return false;
            }

            target = TutorialTarget.Ui(rect);
            return true;
        }

        private bool TryResolveDragTarget(out TutorialTarget target)
        {
            if (!this.IsTorsoAlive() || !this.HasLanded())
            {
                target = default;
                return false;
            }

            target = TutorialTarget.World(this._torso.transform.position);
            return true;
        }

        // Q1 (TECHSPEC §8): always rewinds to step 1, never step 2 - a Reset disarms placement, so a
        // rewind to step 2 would show a step whose tap could place nothing.
        private void RecoverDragTarget()
        {
            if (!this.IsTorsoAlive())
            {
                this.RewindTo(PaletteStep);
                return;
            }

            // Still falling/settling: no rewind (the character is not lost, just airborne) and no
            // camera pan (the torso's in-air position is not where the hand should end up pointing).
            // Tick simply keeps clearing the hand target every frame until HasLanded() turns true.
            if (!this.HasLanded())
            {
                return;
            }

            if (!this._gesture.HasActivePointer)
            {
                this._panController.ResetTo(this._torso.transform.position);
            }
        }

        private bool IsTorsoAlive()
        {
            return this._torso && this._torso.gameObject.activeInHierarchy;
        }

        // The drag hint must not appear while the character is still airborne from being placed -
        // only once a foot actually touches the ground (Tile layer), never on torso velocity alone,
        // since a held or bouncing body can sit still in mid-air too. It also must not appear while
        // the torso is still visibly toppling/settling after that first contact - otherwise the hand
        // tracks the torso's still-moving position and visibly slides to its final resting spot right
        // after appearing. Latches to true once confirmed (see _hasLandedLatched) so a momentary
        // post-settle nudge can never flip the hand back off and re-trigger the same flicker.
        private bool HasLanded()
        {
            if (this._hasLandedLatched)
            {
                return true;
            }

            if (!this._ragdoll || !this._torso || !this.IsFootTouchingGround()
                || !this.IsTorsoBelowSettleThresholdStreak())
            {
                return false;
            }

            this._hasLandedLatched = true;
            return true;
        }

        private bool IsFootTouchingGround()
        {
            LayerMask groundMask = this.GroundLayerMask;
            RagdollPart footLeft = this._ragdoll.FootLeft;
            RagdollPart footRight = this._ragdoll.FootRight;

            return (footLeft && Sandbox.Ragdoll.LunaPhysicsCompat.IsTouchingLayers(footLeft.Rigidbody, groundMask))
                || (footRight && Sandbox.Ragdoll.LunaPhysicsCompat.IsTouchingLayers(footRight.Rigidbody, groundMask));
        }

        // True only once the torso has stayed below both settle thresholds for an unbroken
        // SettleConfirmSeconds streak - a single below-threshold frame amid jitter is not enough
        // (see _belowThresholdSinceUnscaledTime). Any frame back above a threshold resets the streak.
        private bool IsTorsoBelowSettleThresholdStreak()
        {
            bool isBelowThresholdNow = this._torso.linearVelocity.sqrMagnitude
                    <= SettledLinearSpeedThreshold * SettledLinearSpeedThreshold
                && Mathf.Abs(this._torso.angularVelocity) <= SettledAngularSpeedThreshold;

            if (!isBelowThresholdNow)
            {
                this._belowThresholdSinceUnscaledTime = -1f;
                return false;
            }

            if (this._belowThresholdSinceUnscaledTime < 0f)
            {
                this._belowThresholdSinceUnscaledTime = Time.unscaledTime;
            }

            return Time.unscaledTime - this._belowThresholdSinceUnscaledTime >= SettleConfirmSeconds;
        }

        private LayerMask GroundLayerMask
        {
            get
            {
                if (!this._hasGroundLayerMask)
                {
                    this._groundLayerMask = LayerMask.GetMask(TileChunkView.TileLayerName);
                    this._hasGroundLayerMask = true;
                }

                return this._groundLayerMask;
            }
        }
    }
}
