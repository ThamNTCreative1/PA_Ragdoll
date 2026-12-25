using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>Sole friction and the leg IK that sets each foot on the real ground (reference: HuggyFootSettings).</summary>
    [Serializable]
    public sealed class MonsterFootSettings
    {
        [Tooltip("Seconds for a foot to blend into and out of lying along the ground.")]
        [SerializeField] private float footGroundBlend = 0.25f;

        [Tooltip("Friction of a supporting foot. While the clip says the foot is down it gets a material with this friction; while it swings, zero; only a ragdoll gets its own material back.")]
        [SerializeField] private float groundedFriction = 6f;

        [Header("Foot placement on the ground (IK)")]
        [Tooltip("Put each foot on the real surface rather than where the clip, drawn for a flat floor at height 0, puts it. Only the muscle's target changes: hip and knee are re-solved so the foot lands on the surface found.")]
        [SerializeField] private bool groundReach = true;

        [Tooltip("How far above the clip's foot point to look for ground, units (walking uphill).")]
        [SerializeField] private float groundReachUp = 1.05f;

        [Tooltip("How far below the clip's foot point to look for ground, units (walking downhill). Past it the foot does not reach: over a drop it should miss, not fly down.")]
        [SerializeField] private float groundReachDown = 1.05f;

        [Tooltip("Seconds for the reach to gain its weight.")]
        [SerializeField] private float groundReachRampIn = 0.12f;

        [Tooltip("Seconds for the reach to drop its weight.")]
        [SerializeField] private float groundReachRampOut = 0.2f;

        [Tooltip("Ceiling on the reach weight. It only corrects the clip: at full weight the IK overrides the step and the gait falls apart.")]
        [Range(0f, 1f)]
        [SerializeField] private float groundReachWeight = 0.6f;

        public float GroundBlend => this.footGroundBlend;

        public float GroundedFriction => this.groundedFriction;

        public bool GroundReach => this.groundReach;

        public float ReachUp => this.groundReachUp;

        public float ReachDown => this.groundReachDown;

        public float RampIn => this.groundReachRampIn;

        public float RampOut => this.groundReachRampOut;

        public float ReachWeight => this.groundReachWeight;
    }
}
