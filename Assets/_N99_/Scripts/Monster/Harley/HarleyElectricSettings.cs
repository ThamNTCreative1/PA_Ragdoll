using System;
using Sandbox.Monster.Harley.Core;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>The timed phases, cooldown and cost of one cast move (Tech Spec section 4). The Core reads exactly these.</summary>
    [Serializable]
    public sealed class ElectricMoveTimes
    {
        [Min(0f)] public float windUp;
        [Min(0f)] public float tremble;
        [Min(0f)] public float release;
        [Min(0f)] public float recover;
        [Min(0f)] public float cooldown;
        [Min(0f)] public float cost;

        public ElectricMoveTimes(float windUp, float tremble, float release, float recover, float cooldown, float cost)
        {
            this.windUp = windUp;
            this.tremble = tremble;
            this.release = release;
            this.recover = recover;
            this.cooldown = cooldown;
            this.cost = cost;
        }

        public MoveTuning ToTuning()
        {
            return new MoveTuning(this.windUp, this.tremble, this.release, this.recover, this.cooldown, this.cost);
        }
    }

    /// <summary>A closed distance range, units, as an Inspector pair.</summary>
    [Serializable]
    public struct ElectricBand
    {
        [Min(0f)] public float min;
        [Min(0f)] public float max;

        public ElectricBand(float min, float max)
        {
            this.min = min;
            this.max = max;
        }

        public DistanceBand ToBand()
        {
            return new DistanceBand(this.min, this.max);
        }
    }

    /// <summary>
    /// Every number of Doctor Harley's electric attacks (Tech Spec section 4, GD-approved provisional defaults), held as
    /// <see cref="HarleySettings.electric"/>: the shared charge and selection numbers, then each move's own. The four
    /// move timings sit together because the Core's selector and cooldowns need every move's.
    /// </summary>
    [Serializable]
    public sealed class HarleyElectricSettings
    {
        [Header("Shared")]
        [Min(0.0001f)] public float chargeMax = 1f;

        [Tooltip("Charge refilled per second.")]
        [Min(0f)] public float chargeRate = 0.25f;

        [Tooltip("Ambient battery arcs per second at an empty charge.")]
        [Min(0f)] public float idleArcRateMin = 2f;

        [Tooltip("Ambient battery arcs per second at a full charge.")]
        [Min(0f)] public float idleArcRateMax = 8f;

        [Tooltip("Seconds no move is ready after any move begins.")]
        [Min(0f)] public float globalCooldown = 1f;

        [Min(0f)] public float minSecondsUpright = 0.5f;

        [Tooltip("Seconds between two measurements of the situation, and so between two selector runs.")]
        [Min(0.02f)] public float decisionThrottle = 0.1f;

        [Tooltip("Horizontal gap to the target within which the brain asks for an attack, units.")]
        [Min(0f)] public float attackRange = 4f;

        [Header("Moves (wind-up, tremble, release, recover, cooldown, cost)")]
        public ElectricMoveTimes chainArc = new ElectricMoveTimes(0.50f, 0.17f, 0.05f, 1.0f, 3f, 0.6f);
        public ElectricMoveTimes pulse = new ElectricMoveTimes(0.50f, 0.22f, 0.05f, 0.9f, 6f, 0.6f);
        public ElectricMoveTimes tether = new ElectricMoveTimes(0.40f, 0f, 0.05f, 0.5f, 5f, 0.6f);
        public ElectricMoveTimes skyStrike = new ElectricMoveTimes(0.45f, 0.13f, 0.07f, 0.8f, 7f, 0.8f);

        [Header("Selection")]
        public ElectricBand chainArcRange = new ElectricBand(1.2f, 2.5f);
        public ElectricBand tetherRange = new ElectricBand(1.2f, 2.5f);

        [Min(0f)] public float skyStrikeFarDistance = 3.5f;
        [Min(0f)] public float skyStrikeMaxDistance = 4f;

        [Tooltip("Charge Pulse needs to begin, separate from its cost.")]
        [Min(0f)] public float pulseMinCharge = 0.6f;

        [Min(1)] public int pulseEnemyCount = 2;
        [Min(1)] public int skyStrikeClusterCount = 2;

        [Header("Sensing")]
        [Tooltip("Enemies within this of Harley count toward the Pulse trigger.")]
        [Min(0f)] public float nearSelfRadius = 1.5f;

        [Tooltip("Enemies within this of the target (not counting it) count as a cluster.")]
        [Min(0f)] public float nearTargetRadius = 1.0f;

        [Tooltip("Another character within this of Harley and closing in counts as a second enemy closing.")]
        [Min(0f)] public float closingRadius = 2.0f;

        [Tooltip("Speed along the line to Harley, units per second, past which a character counts as closing in or moving away.")]
        [Min(0f)] public float movementSpeedThreshold = 0.3f;

        [Tooltip("Ground under Harley and under the target within this counts as the same level, units.")]
        [Min(0f)] public float sameLevelTolerance = 0.3f;

        [Tooltip("How far below a point the ground is looked for, units.")]
        [Min(0f)] public float groundProbeDistance = 6f;

        [Tooltip("A zombie bite on Harley counts for the Pulse decision this long, seconds.")]
        [Min(0f)] public float biteWindow = 0.3f;

        [Tooltip("Radius around a bite's origin in which the biting zombie is looked for, units.")]
        [Min(0f)] public float biterSearchRadius = 0.3f;

        [Header("Chain Arc")]
        [Tooltip("Damage of the first hit.")]
        [Min(0f)] public float chainDamage = 3f;

        [Tooltip("Share of the damage kept at each bounce: 3, 2.1, 1.47.")]
        [Range(0f, 1f)] public float chainFalloff = 0.7f;

        [Min(0)] public int chainBounces = 2;

        [Tooltip("Seconds the bolt takes per hop; each hit lands as its hop arrives, so it is also the time between hits.")]
        [Min(0.01f)] public float chainBounceInterval = 0.12f;

        [Tooltip("A bounce goes to the nearest unhit character within this of the last, units.")]
        [Min(0f)] public float chainBounceRadius = 1.0f;

        [Tooltip("Seconds the arc knocks a character down.")]
        [Min(0f)] public float chainStunSeconds = 0.5f;

        [Tooltip("Speed of the jolt a hit character is thrown at, straight up and slightly away, units per second.")]
        [Min(0f)] public float chainJoltSpeed = 2f;

        [Min(0f)] public float chainShakeStrength = 0.2f;

        [Header("Static Body")]
        [Min(0f)] public float staticDamage = 1f;
        [Min(0f)] public float staticStunSeconds = 0.4f;

        [Tooltip("Speed a zapped character is thrown away at, units per second.")]
        [Min(0f)] public float staticKnockbackSpeed = 4f;

        [Tooltip("Seconds before the same character may be zapped again.")]
        [Min(0f)] public float staticTargetCooldown = 1f;

        [Tooltip("An armed Static shows its tell when an enemy is within this, units.")]
        [Min(0f)] public float staticTellRadius = 1.0f;

        [Header("Pulse")]
        [Tooltip("The ring's and the shell's radius at the end of its growth, units.")]
        [Min(0f)] public float pulseRadius = 3f;

        [Tooltip("Seconds the radius takes to grow from 0 to its full size.")]
        [Min(0.01f)] public float pulseRadiusSeconds = 0.45f;

        [Min(0f)] public float pulseDamage = 2f;
        [Min(0f)] public float pulseStunSeconds = 0.6f;

        [Tooltip("Speed a character is thrown away at, units per second.")]
        [Min(0f)] public float pulseKnockbackSpeed = 3f;

        [Min(0f)] public float pulseShakeStrength = 0.5f;

        [Tooltip("Strength of the screen flash at the release; ScreenFlash caps it.")]
        [Range(0f, 1f)] public float pulseFlashStrength = 0.15f;

        [Header("Tether")]
        [Tooltip("The hold breaks when the victim is farther than this from the chest, units. It also limits where a tether can attach.")]
        [Min(0f)] public float tetherBreakDistance = 3.2f;

        [Tooltip("Longest hold, seconds.")]
        [Min(0f)] public float tetherHoldSeconds = 1.6f;

        [Tooltip("Seconds between two damage ticks; the first lands one interval after the attach.")]
        [Min(0.01f)] public float tetherTickSeconds = 0.4f;

        [Min(0f)] public float tetherTickDamage = 1f;
        [Min(0f)] public float tetherShakeStrength = 0.1f;

        [Tooltip("Share of the pinned victim's speed shed per second, so it hangs instead of falling or flying.")]
        [Min(0f)] public float tetherHoldDamping = 10f;

        [Tooltip("Size of the alternating sideways jerk the pinned victim twitches with, units per second.")]
        [Min(0f)] public float tetherTwitchSpeed = 1.5f;

        [Tooltip("Seconds between one twitch and the opposite one.")]
        [Min(0.01f)] public float tetherTwitchSeconds = 0.05f;

        [Header("Sky Strike")]
        [Tooltip("Radius of the marked zone on the floor, units.")]
        [Min(0f)] public float skyRadius = 0.95f;

        [Tooltip("Seconds the zone is marked before the strike.")]
        [Min(0f)] public float skyWarningSeconds = 0.65f;

        [Tooltip("Height of the strike's hit area above the floor, units.")]
        [Min(0f)] public float skyStrikeHeight = 2.6f;

        [Min(0f)] public float skyDamage = 4f;
        [Min(0f)] public float skyStunSeconds = 0.6f;
        [Min(0f)] public float skyShakeStrength = 0.7f;

        [Tooltip("Strength of the screen flash at the strike; ScreenFlash caps it.")]
        [Range(0f, 1f)] public float skyFlashStrength = 0.25f;

        [Header("Attack pose")]
        [Tooltip("How far the trunk sinks at the bottom of the crouch, units.")]
        [Min(0f)] public float crouchDepth = 0.35f;

        [Tooltip("Degrees the trunk leans back while winding up.")]
        public float leanBack = 12f;

        [Tooltip("Degrees the trunk snaps forward on the release.")]
        public float leanForward = 10f;

        [Tooltip("Degrees the head tips back while winding up.")]
        public float headBack = 8f;

        /// <summary>The Pulse's radius after <paramref name="elapsedSeconds"/> of its growth: the damage and the picture read the same number.</summary>
        public float PulseRadiusAt(float elapsedSeconds)
        {
            return this.pulseRadius * Mathf.Clamp01(elapsedSeconds / this.pulseRadiusSeconds);
        }

        /// <summary>
        /// A copy with Harley's own distances multiplied by <paramref name="bodyScale"/> (<see cref="HarleySettings.bodyScale"/>):
        /// the attack range, every move's cast range and radius, the Pulse and Static radii around him, the Tether's
        /// break distance and the ground probe. Distances that belong to his victims stay: the Chain's bounce radius,
        /// the cluster around a target, the bite search, the level tolerance and every throw speed. The crouch is not
        /// here because the stance already scales the pose it reads.
        /// </summary>
        public HarleyElectricSettings ScaledBy(float bodyScale)
        {
            HarleyElectricSettings scaled = (HarleyElectricSettings)this.MemberwiseClone();
            scaled.attackRange *= bodyScale;
            scaled.chainArcRange = new ElectricBand(this.chainArcRange.min * bodyScale, this.chainArcRange.max * bodyScale);
            scaled.tetherRange = new ElectricBand(this.tetherRange.min * bodyScale, this.tetherRange.max * bodyScale);
            scaled.skyStrikeFarDistance *= bodyScale;
            scaled.skyStrikeMaxDistance *= bodyScale;
            scaled.nearSelfRadius *= bodyScale;
            scaled.closingRadius *= bodyScale;
            scaled.groundProbeDistance *= bodyScale;
            scaled.staticTellRadius *= bodyScale;
            scaled.pulseRadius *= bodyScale;
            scaled.tetherBreakDistance *= bodyScale;
            scaled.skyRadius *= bodyScale;
            scaled.skyStrikeHeight *= bodyScale;
            return scaled;
        }

        public ChargeTuning ToChargeTuning()
        {
            return new ChargeTuning(this.chargeMax, this.chargeRate, this.idleArcRateMin, this.idleArcRateMax);
        }

        public StaticTuning ToStaticTuning()
        {
            return new StaticTuning(this.staticTargetCooldown);
        }

        public SelectorTuning ToSelectorTuning()
        {
            return new SelectorTuning(
                this.chainArc.ToTuning(),
                this.pulse.ToTuning(),
                this.tether.ToTuning(),
                this.skyStrike.ToTuning(),
                this.globalCooldown,
                this.minSecondsUpright,
                this.chainArcRange.ToBand(),
                this.tetherRange.ToBand(),
                this.skyStrikeFarDistance,
                this.skyStrikeMaxDistance,
                this.pulseEnemyCount,
                this.skyStrikeClusterCount,
                this.pulseMinCharge);
        }
    }
}
