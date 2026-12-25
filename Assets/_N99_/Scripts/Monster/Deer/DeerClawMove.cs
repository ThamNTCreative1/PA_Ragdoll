using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// One pose of a Deer claw attack, reached at <see cref="time"/> seconds after the attack began. Arm angles are each
    /// bone's direction measured from hanging straight down, positive swinging forward, facing right, the world
    /// (not relative to the bone above): upper arm, forearm, hand. Leg angles are rest angles as the clips write them.
    /// Lengths are units at rig scale 1.
    /// </summary>
    [Serializable]
    public struct DeerClawKey
    {
        [Tooltip("Seconds after the attack began.")]
        [Min(0f)]
        public float time;

        [Tooltip("The leading arm: upper arm, forearm and hand directions, degrees from hanging, forward positive.")]
        public Vector3 arm;

        [Tooltip("The other arm, the same way.")]
        public Vector3 otherArm;

        [Tooltip("The near leg's rest angles: thigh, shin, cannon, hoof, degrees, as the clips write them.")]
        public Vector4 nearLeg;

        [Tooltip("The far leg's rest angles, the same way.")]
        public Vector4 farLeg;

        [Tooltip("Trunk pitch added to the clip, degrees, forward positive.")]
        public float lean;

        [Tooltip("How far ahead of the clip's pelvis point the body goes, units at rig scale 1.")]
        public float lunge;

        [Tooltip("How far under the clip's pelvis height the body sinks, units at rig scale 1.")]
        [Min(0f)]
        public float squat;
    }

    /// <summary>
    /// One of the Deer's two claw attacks (GDD Mechanic §17.4, §17.5) as a timeline of key poses. The body reaches the
    /// first key from the clip, then moves from key to key; the attack damages between <see cref="DamageStart"/> and
    /// <see cref="DamageEnd"/> and ends there, after which the body eases back to the clip inside the cooldown.
    /// </summary>
    [Serializable]
    public sealed class DeerClawMove
    {
        [Tooltip("Both arms strike (the thrust and rake); otherwise one arm strikes and the other hangs as the keys say.")]
        [SerializeField] private bool isTwoHanded;

        [Tooltip("Both arms pass through humans and zombies from the start of the attack until clear of every one after it. GD 2026-12-16: the thrust does, the slap does not.")]
        [SerializeField] private bool passesThroughCharacters;

        [Tooltip("Seconds after the start by which the legs stand: the near foot slides free until then, and both legs are locked from then until the blow ends.")]
        [Min(0f)]
        [SerializeField] private float braceSeconds = 0.12f;

        [Tooltip("Seconds after the start when the damage switches on: the windup is everything before.")]
        [Min(0f)]
        [SerializeField] private float damageStart = 0.3f;

        [Tooltip("Seconds after the start when the damage switches off and the attack ends.")]
        [Min(0f)]
        [SerializeField] private float damageEnd = 0.45f;

        [Tooltip("Multiplier on how fast both arms' pose drive closes on the keys through the windup. At 1 the arms trailed the approved timing by about 0.2 s (headless, 2026-12-16).")]
        [Min(1f)]
        [SerializeField] private float windupDriveScale = 3f;

        [Tooltip("Multiplier on how fast the striking arms' pose drive closes on the keys while the damage is on. The arms otherwise trail a fast blow.")]
        [Min(1f)]
        [SerializeField] private float strikeDriveScale = 3f;

        [Tooltip("Multiplier on the striking arms' motor torque while the damage is on. The motors cap how fast a bone turns (about 900 deg/s) and held the blow back against the pose drive; below 1 the pose drive leads the swing.")]
        [Range(0f, 1f)]
        [SerializeField] private float strikeMotorScale = 0.2f;

        [Tooltip("Multiplier on the pelvis pin's ceiling and its upright hold for the whole attack, so the lunge and the lean are carried.")]
        [Min(1f)]
        [SerializeField] private float pinScale = 2f;

        [Tooltip("Key poses in time order. The first is reached from the clip.")]
        [SerializeField] private DeerClawKey[] keys = new DeerClawKey[0];

        public bool IsTwoHanded => this.isTwoHanded;

        public bool PassesThroughCharacters => this.passesThroughCharacters;

        public float BraceSeconds => this.braceSeconds;

        public float DamageStart => this.damageStart;

        public float DamageEnd => this.damageEnd;

        public float WindupDriveScale => this.windupDriveScale;

        public float StrikeDriveScale => this.strikeDriveScale;

        public float StrikeMotorScale => this.strikeMotorScale;

        public float PinScale => this.pinScale;

        public DeerClawKey[] Keys => this.keys;

        /// <summary>
        /// The pose at <paramref name="time"/> and how much of it is over the clip: before the first key the weight
        /// rises from 0, after it the pose is whole. Between keys each value eases in and out. O(keys).
        /// </summary>
        public DeerClawKey Sample(float time, out float weight)
        {
            DeerClawKey first = this.keys[0];
            if (time <= first.time)
            {
                weight = (first.time > 0f) ? Mathf.SmoothStep(0f, 1f, time / first.time) : 1f;
                return first;
            }

            weight = 1f;
            for (int i = 1; i < this.keys.Length; i++)
            {
                DeerClawKey next = this.keys[i];
                if (time > next.time) continue;

                DeerClawKey previous = this.keys[i - 1];
                float span = next.time - previous.time;
                float share = (span > 0f) ? Mathf.SmoothStep(0f, 1f, (time - previous.time) / span) : 1f;
                return Lerp(previous, next, share);
            }
            return this.keys[this.keys.Length - 1];
        }

        private static DeerClawKey Lerp(DeerClawKey from, DeerClawKey to, float share)
        {
            return new DeerClawKey
            {
                time = Mathf.Lerp(from.time, to.time, share),
                arm = Vector3.Lerp(from.arm, to.arm, share),
                otherArm = Vector3.Lerp(from.otherArm, to.otherArm, share),
                nearLeg = Vector4.Lerp(from.nearLeg, to.nearLeg, share),
                farLeg = Vector4.Lerp(from.farLeg, to.farLeg, share),
                lean = Mathf.Lerp(from.lean, to.lean, share),
                lunge = Mathf.Lerp(from.lunge, to.lunge, share),
                squat = Mathf.Lerp(from.squat, to.squat, share),
            };
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(bool twoHanded, bool ghosted, float brace, float start, float end, float windupDrive, float driveScale, float motorScale,
            float pin, DeerClawKey[] poses)
        {
            this.passesThroughCharacters = ghosted;
            this.braceSeconds = brace;
            this.strikeMotorScale = motorScale;
            this.windupDriveScale = windupDrive;
            this.isTwoHanded = twoHanded;
            this.damageStart = start;
            this.damageEnd = end;
            this.strikeDriveScale = driveScale;
            this.pinScale = pin;
            this.keys = poses;
        }
#endif
    }
}
