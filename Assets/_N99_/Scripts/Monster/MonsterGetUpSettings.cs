using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>Standing back up after a fall (reference: HuggyGetUpSettings).</summary>
    [Serializable]
    public sealed class MonsterGetUpSettings
    {
        [Tooltip("Get up unaided once the rig has settled.")]
        [SerializeField] private bool getUpAfterFall = true;

        [Tooltip("Torso lean past which the rig counts as fallen, degrees.")]
        [SerializeField] private float fallenTiltAngle = 55f;

        [Tooltip("Seconds to lie there before getting up.")]
        [SerializeField] private float fallenSettleSeconds = 1.5f;

        [Tooltip("Blend into the get-up pose, seconds. The clip is held on its first frame while each muscle's target moves from the pose the rig lay in to that frame. Also the time the stance gains its strength when the rig rises without a clip.")]
        [SerializeField] private float getUpBlendSeconds = 0.3f;

        [Tooltip("How much the muscles' torque ceiling rises while getting up. The get-up clips are far sharper than the walk: measured on the reference's curves, the shoulder needs up to 48 N*m against 15 in the walk, the hip up to 176 against 31.")]
        [SerializeField] private float getUpTorqueScale = 6f;

        public bool AfterFall => this.getUpAfterFall;

        public float FallenTiltAngle => this.fallenTiltAngle;

        public float FallenSettleSeconds => this.fallenSettleSeconds;

        public float BlendSeconds => this.getUpBlendSeconds;

        public float TorqueScale => this.getUpTorqueScale;
    }
}
