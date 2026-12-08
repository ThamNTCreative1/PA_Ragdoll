using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>How the clip's distance and height tracks become the pelvis set point (reference: HuggyPelvisSettings).</summary>
    [Serializable]
    public sealed class MonsterPelvisSettings
    {
        [Tooltip("Seconds over which a jump in the height track (a loop wrap or a clip change) is blended out. The distance track keeps its seam offset for good: the path accumulates.")]
        [SerializeField] private float trackBlendSeconds = 0.2f;

        [Tooltip("At how many ride heights above the ground the rig goes slack: something is carrying it, it is not standing.")]
        [SerializeField] private float liftReleaseFactor = 1.6f;

        [Tooltip("Initial walking direction as a sign. It is multiplied by the way the body faces, so a flip turns the walk around.")]
        [SerializeField] private float facing = 1f;

        public float TrackBlendSeconds => this.trackBlendSeconds;

        public float LiftReleaseFactor => this.liftReleaseFactor;

        public float Facing => this.facing;
    }
}
