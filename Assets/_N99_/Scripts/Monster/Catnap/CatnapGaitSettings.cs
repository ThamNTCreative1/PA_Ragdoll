using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Catnap's step cycle and leg drive (GD 2026-11-30): a cat's lateral-sequence walk, hind near, fore near, hind far,
    /// fore far, a quarter cycle apart, so three paws stand at every moment of the walk.
    /// </summary>
    [Serializable]
    public sealed class CatnapGaitSettings
    {
        [Tooltip("Share of the cycle a paw stands while stalking and walking.")]
        [Range(0.5f, 0.95f)]
        [SerializeField] private float walkDuty = 0.75f;

        [Tooltip("Share of the cycle a paw stands while chasing: shorter, for the quicker cadence.")]
        [Range(0.5f, 0.95f)]
        [SerializeField] private float chaseDuty = 0.6f;

        [Tooltip("Stance stroke a paw covers per step while stalking and walking, units: the stride the cadence is set from. "
            + "1 gave a 0.28 s swing the leg drive could not follow (paws landed 0.28 u off their spot); 1.3 measured 0.05 u.")]
        [Min(0.1f)]
        [SerializeField] private float stride = 1.3f;

        [Tooltip("Stance stroke a paw covers per step while chasing, units. Shorter than the walk's: at 1.3 the chase's legs ran "
            + "out of reach and stepped twice a cycle.")]
        [Min(0.1f)]
        [SerializeField] private float chaseStride = 1f;

        [Tooltip("Slowest step cadence, cycles per second: a slow walk or a stand-still re-step.")]
        [Min(0.05f)]
        [SerializeField] private float minCadence = 0.6f;

        [Tooltip("Fastest step cadence, cycles per second.")]
        [Min(0.1f)]
        [SerializeField] private float maxCadence = 2.2f;

        [Tooltip("How high a swinging paw lifts at mid-swing, units.")]
        [Min(0f)]
        [SerializeField] private float liftHeight = 0.3f;

        [Tooltip("How far a swinging fore paw folds back at the wrist, toes down, degrees: a cat's carpal flick. The ankle "
            + "hinge's limits cap it. Hind paws do not fold: tipped toes-down they scuffed the floor twice as often.")]
        [Range(0f, 90f)]
        [SerializeField] private float swingFold;

        [Tooltip("Standing still, a paw farther than this from its rest spot steps back under its hip, units.")]
        [Min(0f)]
        [SerializeField] private float restSlack = 0.3f;

        [Tooltip("A standing paw past this share of the leg's reach from its hip steps at once.")]
        [Range(0.8f, 1f)]
        [SerializeField] private float overreach = 0.985f;

        [Tooltip("Highest step up (or down) a landing may take, units: the stair a paw can climb (GD 2026-11-30: about 1 u).")]
        [Min(0f)]
        [SerializeField] private float maxStepHeight = 1f;

        [Tooltip("Leg joint servo gain, degrees/s per degree of error.")]
        [Min(0f)]
        [SerializeField] private float legGain = 18f;

        [Tooltip("Leg joint speed ceiling, degrees/s.")]
        [Min(0f)]
        [SerializeField] private float legMaxSpeed = 600f;

        [Tooltip("Leg joint acceleration ceiling, degrees/s²: the joint's give against a hit or the ground.")]
        [Min(0f)]
        [SerializeField] private float legAcceleration = 6000f;

        public float WalkDuty => this.walkDuty;

        public float ChaseDuty => this.chaseDuty;

        public float Stride => this.stride;

        public float ChaseStride => this.chaseStride;

        public float MinCadence => this.minCadence;

        public float MaxCadence => this.maxCadence;

        public float LiftHeight => this.liftHeight;

        public float SwingFold => this.swingFold;

        public float RestSlack => this.restSlack;

        public float Overreach => this.overreach;

        public float MaxStepHeight => this.maxStepHeight;

        public float LegGain => this.legGain;

        public float LegMaxSpeed => this.legMaxSpeed;

        public float LegAcceleration => this.legAcceleration;
    }
}
