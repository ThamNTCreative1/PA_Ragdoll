using System;
using _Project.Scripts.Tutorial.Core;
using UnityEngine;

namespace _Project.Scripts.Tutorial.Config
{
    [Serializable]
    public sealed class TutorialStepConfig
    {
        [TextArea(2, 4)]
        public string instructionText;

        public TutorialHandGesture handGesture;

        [Tooltip("Hold-drag travel of the hand, in 1920x1080 canvas reference units - not device pixels.")]
        public Vector2 handDragOffset;

        [Tooltip("Extra margin around a UI target's own rect for the input hole, in 1920x1080 canvas reference units. Not applied to a hole the target supplies explicitly (TutorialTarget.HoleRect).")]
        public Vector2 holePadding;

        [Tooltip("Full size of the input hole around a world target, in world units - scales with camera zoom.")]
        public Vector2 holeWorldSize;

        [Tooltip("World-space target for steps that point at a fixed spot in the scene. Ignored by steps whose target is resolved at runtime.")]
        public Vector2 worldPoint;

        [Tooltip("Dims everything outside the step's input hole with TutorialConfig.DimColor. The instruction box and hand stay above the dim.")]
        public bool shouldDimBackground;

        [Tooltip("Makes the input hole (and its dim cutout) the ellipse inscribed in the hole rect instead of the rect itself.")]
        public bool isHoleCircular;

        [Tooltip("Analytics step id (tutorial_state's step_id). Format: ^[a-z][a-z0-9_]*$, at most 100 characters, unique within the step namespace. Filled by Sandbox/Analytics/Fill Missing Ids; never overwritten once set.")]
        [SerializeField] private string analyticsId;

        /// <summary>The analytics step id sent as step_id for this tutorial step.</summary>
        public string AnalyticsId => this.analyticsId;

        /// <summary>The authored instruction text.</summary>
        public string InstructionText => this.instructionText; // playable: English only, no localization tables
    }
}
