using _Project.Scripts.Tutorial.Config;
using UnityEngine;

namespace _Project.Scripts.Tutorial
{
    /// <summary>
    /// What a tutorial controller needs from its on-screen presentation. Kept free of any concrete
    /// view type so TutorialControllerBase never depends on TutorialOverlayHost or TutorialPanelView.
    /// </summary>
    public interface ITutorialPresenter
    {
        /// <summary>The overlay canvas's scale factor - reference units to screen pixels.</summary>
        float PixelsPerReferenceUnit { get; }

        /// <summary>Sets the text, restarts the gesture loop for the step's gesture and drag offset,
        /// and leaves the hand hidden until the next SetTarget.</summary>
        void ShowStep(TutorialStepConfig step);

        /// <summary>Places the hand at screenPoint (screen pixels) and sets the input hole to
        /// screenHole (screen pixels). The hand becomes visible.</summary>
        void SetTarget(Vector2 screenPoint, Rect screenHole);

        /// <summary>Stores the travel for the NEXT HoldDrag cycle, in reference units. A field write
        /// only - never restarts the gesture loop and never changes hand visibility. A no-op after
        /// Dismiss. Ignored by the Tap loop.</summary>
        void SetHandDragOffset(Vector2 referenceOffset);

        /// <summary>Hides the hand and closes the hole, so the whole screen is blocked.</summary>
        void ClearTarget();

        /// <summary>Opens the input hole at screenHole (screen pixels) and hides the hand. Safe to
        /// call every frame. Does not touch the stored HoldDrag offset. A no-op after Dismiss. The
        /// next SetTarget after this is a first appearance (hand snaps in, gesture restarts), exactly
        /// like after ClearTarget.</summary>
        void SetHoleOnly(Rect screenHole);

        /// <summary>Idempotent. After this, every other member is a no-op.</summary>
        void Dismiss();
    }
}
