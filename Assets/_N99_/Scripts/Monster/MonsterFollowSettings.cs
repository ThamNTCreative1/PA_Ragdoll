using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// How hard the pelvis pin and the upright hold carry the torso (reference: HuggyFollowSettings). Defaults are
    /// the values serialized on the reference's HuggyWuggy prefab.
    /// </summary>
    [Serializable]
    public sealed class MonsterFollowSettings
    {
        [Tooltip("How much tighter the rig follows the clip. 1 is the authored response, 2 twice as fast. The drive is velocity based, so it cannot blow the rig up: past the physics step's limit the factor stops changing anything.")]
        [SerializeField] private float followStrength = 1f;

        [Tooltip("Pin spring, 1/s^2. Pulls the pelvis toward the point the clip puts it at.")]
        [SerializeField] private float pinStiffness = 1500f;

        [Tooltip("Pin damper, 1/s.")]
        [SerializeField] private float pinDamping = 26f;

        [Tooltip("Ceiling on the pin's acceleration, units/s^2, horizontal and vertical separately. This is what lets something knock the monster over: without it the pin holds the pelvis against any hit.")]
        [SerializeField] private float maxPinAccel = 30f;

        [Tooltip("How much weaker the pin is while standing, where the clip has no tracks and the set point just stays put. Scales stiffness and ceiling alike; the damper scales by the square root.")]
        [Range(0f, 1f)]
        [SerializeField] private float standPinScale = 0.3f;

        [Tooltip("Torso roll spring, 1/s^2.")]
        [SerializeField] private float alignStiffness = 2000f;

        [Tooltip("Torso roll damper, 1/s.")]
        [SerializeField] private float alignDamping = 25f;

        [Tooltip("Ceiling on the torso's angular acceleration, rad/s^2. Past maxAlignAccel / alignStiffness radians of lean the spring saturates, so a hard lean is not corrected and the rig falls for real.")]
        [SerializeField] private float maxAlignAccel = 700f;

        public float PinStiffness => this.pinStiffness;

        public float PinDamping => this.pinDamping;

        public float MaxPinAccel => this.maxPinAccel;

        public float StandPinScale => this.standPinScale;

        public float AlignStiffness => this.alignStiffness;

        public float AlignDamping => this.alignDamping;

        public float MaxAlignAccel => this.maxAlignAccel;

        public float Stiffness(float stiffness)
        {
            return this.followStrength * stiffness;
        }

        /// <summary>The damper scaled with the follow strength, capped where an explicit step would overshoot for
        /// a body carrying <paramref name="massShare"/> times its own mass.</summary>
        public float Damping(float damping, float massShare)
        {
            float scaled = damping * Mathf.Sqrt(Mathf.Max(this.followStrength, 0f));
            return Mathf.Min(scaled, 1.4f / (Mathf.Max(massShare, 0.01f) * Time.fixedDeltaTime));
        }
    }
}
