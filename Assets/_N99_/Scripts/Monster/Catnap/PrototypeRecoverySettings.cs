using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Getting back onto the legs (GD ruling 2026-11-25, plan §1.6): a knockdown's limp time, and the reference's
    /// roll-over (<c>SpiderLocomotion.UpdateRollOver</c>: a spin and a hop once it rests on its back or side), followed
    /// by a PD assist toward upright.
    /// </summary>
    [Serializable]
    public sealed class PrototypeRecoverySettings
    {
        [Tooltip("Seconds a knockdown keeps the rig limp before it tries to stand again.")]
        [Min(0f)]
        [SerializeField] private float knockdownSeconds = 1.5f;

        [Tooltip("At rest means slower than this, units/s (reference RestSpeed 0.5).")]
        [Min(0f)]
        [SerializeField] private float restSpeed = 0.5f;

        [Tooltip("At rest means spinning slower than this, degrees/s (reference RestSpin 45).")]
        [Min(0f)]
        [SerializeField] private float restSpin = 45f;

        [Tooltip("Seconds it rests on its back or side before it rolls over (reference 0.6).")]
        [Min(0f)]
        [SerializeField] private float rollOverDelay = 0.6f;

        [Tooltip("Spin given to every body toward upright, degrees/s (reference 360).")]
        [Min(0f)]
        [SerializeField] private float rollSpin = 360f;

        [Tooltip("Upward velocity given to every body, units/s (reference Hop 2).")]
        [Min(0f)]
        [SerializeField] private float rollHop = 2f;

        [Tooltip("Assist toward upright after the roll, 1/s² on the rig's inertia (reference 36).")]
        [Min(0f)]
        [SerializeField] private float assistStiffness = 36f;

        [Tooltip("Assist damping, 1/s (reference 12).")]
        [Min(0f)]
        [SerializeField] private float assistDamping = 12f;

        [Tooltip("Clamp of the assist's angular acceleration, rad/s².")]
        [Min(0f)]
        [SerializeField] private float maxAssistAccel = 120f;

        [Tooltip("The body counts as on its back or side once its up axis is this far from straight up, degrees.")]
        [Range(0f, 180f)]
        [SerializeField] private float overturnedAngle = 70f;

        public float KnockdownSeconds => this.knockdownSeconds;
        public float RestSpeed => this.restSpeed;
        public float RestSpin => this.restSpin;
        public float RollOverDelay => this.rollOverDelay;
        public float RollSpin => this.rollSpin;
        public float RollHop => this.rollHop;
        public float AssistStiffness => this.assistStiffness;
        public float AssistDamping => this.assistDamping;
        public float MaxAssistAccel => this.maxAssistAccel;
        public float OverturnedAngle => this.overturnedAngle;
    }
}
