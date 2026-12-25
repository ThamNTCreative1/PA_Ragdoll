using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>The spring numbers every piece of Doctor Harley's coat shares (<see cref="HarleyCoatSwing"/>). The
    /// per-step shares are per physics step.</summary>
    [Serializable]
    public sealed class HarleyCoatSwingTuning
    {
        [Tooltip("Share of a hem's speed kept per step.")]
        [Range(0f, 1f)] public float damping = 0.94f;

        [Tooltip("Share of the scene's gravity on a segment of the reference length. A shorter segment takes less, or it sags further and uncovers edges the art keeps hidden under other pieces.")]
        [Min(0f)] public float gravityShare = 0.6f;

        [Tooltip("Segment length that takes the full gravity share, units.")]
        [Min(0.01f)] public float referenceLength = 2.2f;

        [Tooltip("Pull of the upper segment back toward where it was drawn, per step.")]
        [Range(0f, 1f)] public float upperStiffness = 0.045f;

        [Tooltip("Pull of the lower segment back into line with the upper one, per step.")]
        [Range(0f, 1f)] public float lowerStiffness = 0.03f;

        [Tooltip("Farthest the upper segment turns from where it was drawn, degrees.")]
        [Range(0f, 180f)] public float upperLimit = 60f;

        [Tooltip("Farthest the lower segment bends from the upper one, degrees.")]
        [Range(0f, 180f)] public float lowerLimit = 40f;

        [Tooltip("How far above the floor a segment's end is kept, units.")]
        [Min(0f)] public float floorMargin = 0.1f;

        [Tooltip("How far below the coat the floor is looked for, units.")]
        [Min(0f)] public float floorProbeDistance = 8f;

        [Tooltip("What the coat lies on: terrain and props, never a body.")]
        public LayerMask groundMask;
    }
}
