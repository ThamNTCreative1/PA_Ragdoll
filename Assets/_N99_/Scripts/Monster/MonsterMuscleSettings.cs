using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>The joint motors that follow the clip (reference: HuggyMuscleSettings, values from the HuggyWuggy prefab).</summary>
    [Serializable]
    public sealed class MonsterMuscleSettings
    {
        [Tooltip("Motor rate: degrees per second commanded per degree of error. Not a stiffness - the motor sets the joint's speed, and the torque ceiling below limits the effort.")]
        [SerializeField] private float boneKp = 8f;

        [Tooltip("Motor torque ceiling, N*m. It bounds the whole muscle. Zero turns the motors off, leaving only each part's own pose drive.")]
        [SerializeField] private float boneMaxTorque = 18f;

        [Tooltip("Share of the target's own speed fed straight into the command. Without it a speed drive must lag by V / Kp to move at speed V.")]
        [Range(0f, 1f)]
        [SerializeField] private float boneFeedforward = 1f;

        public float Kp => this.boneKp;

        public float MaxTorque => this.boneMaxTorque;

        public float Feedforward => this.boneFeedforward;
    }
}
