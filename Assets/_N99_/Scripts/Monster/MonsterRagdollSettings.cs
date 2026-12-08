using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>When the rig gives up and goes limp, and when it counts as settled (reference: HuggyRagdollSettings).</summary>
    [Serializable]
    public sealed class MonsterRagdollSettings
    {
        [Tooltip("How far the pelvis may lag the pin's set point, units. Only checked where the clip leads the pelvis: if the pin cannot close this much, the monster is being carried or pinned, not walking.")]
        [SerializeField] private float maxPinDrift = 0.03f;

        [Tooltip("How far the pelvis may lean from the angle the clip asks for, degrees. Needed on top of the drift: a pin can drag a body lying down along the ground with no drift at all. Not checked while getting up.")]
        [SerializeField] private float maxPinTilt = 30f;

        [Tooltip("Seconds the loss must last to count as a fall rather than a shove.")]
        [SerializeField] private float pinDriftSeconds = 1f;

        [Tooltip("Pelvis speed below which the ragdoll counts as settled, units/s.")]
        [SerializeField] private float settleSpeed = 0.2f;

        [Tooltip("Seconds it must stay settled before getting up.")]
        [SerializeField] private float settleSeconds = 0.5f;

        public float MaxPinDrift => this.maxPinDrift;

        public float MaxPinTilt => this.maxPinTilt;

        public float DriftSeconds => this.pinDriftSeconds;

        public float SettleSpeed => this.settleSpeed;

        public float SettleSeconds => this.settleSeconds;
    }
}
