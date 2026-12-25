using System;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Evil Doey's attack (GD 2026-12-07), two forms chosen by how far the victim stands. Far: its two mouth arms
    /// lash out, grab the victim and drag it in, then the mouth tentacles lash the held victim in a frenzy, each in
    /// turn and round again, and a finishing blow by all of them flings it away. Near (a victim too close to be
    /// grabbed): the same tentacles strike it once each, slower, with no grab, no hold and no frenzy. The reaches,
    /// bows and wind-ups are the ones of the first mock-up the GD accepted
    /// (EvilDoey_v2_Attack_A_PlusPlus_AllTentaclesStrike.gif); the frenzy's count and timing are those of
    /// EvilDoey_v5_Attack_Frenzy_BerserkAura_Redder.gif. Offsets are in the head's own space, units, x toward the
    /// facing.
    /// </summary>
    [Serializable]
    public sealed class DoeyGrabSettings
    {
        /// <summary>One mouth arm: where it grips the victim and how it gets there.</summary>
        [Serializable]
        public struct Arm
        {
            [Tooltip("The soft limb's name.")]
            public string limb;

            [Tooltip("The victim's part the hand grips, and how far over that part's centre, units.")]
            public PartKind grip;
            public float gripRise;

            [Tooltip("Where the hand coils back to before the lash, from the limb's root.")]
            public Vector2 coil;

            [Tooltip("How far the arm bows at its middle while it reaches, units; positive bows it down.")]
            public float sag;

            [Tooltip("How long after the other arm it moves, seconds.")]
            public float delay;
        }

        /// <summary>One tentacle's blow on the held victim.</summary>
        [Serializable]
        public struct Strike
        {
            [Tooltip("The soft limb's name.")]
            public string limb;

            [Tooltip("The victim's part the blow damages, and how far over that part's centre the tip lands, units.")]
            public PartKind part;
            public float rise;

            [Tooltip("Where the tip draws back to before the blow, from the limb's root.")]
            public Vector2 windUp;

            [Tooltip("How far the tentacle bows at its middle as it strikes, units; positive bows it down.")]
            public float sag;

            [Tooltip("Lies over the head at rest (the gold whisker): striking, its root slides this far into the mouth and it is drawn at Inside Order, behind the head, or its cut end shows as a loose stub over the open mouth (GD 2026-12-07).")]
            public bool rootsInside;
            public Vector2 insideShift;
            public int insideOrder;
        }

        [Tooltip("Farthest horizontal gap from the body to the target's head the grab starts from, units: the brain's attack range.")]
        [Min(0f)]
        [SerializeField] private float attackRange = 8.5f;

        [Tooltip("Farthest a victim's torso may be from the arms' root for the hands to reach it, units (mock-up: about 5, the arms stretched to twice their length).")]
        [Min(0f)]
        [SerializeField] private float grabReach = 5.4f;

        [Tooltip("Nearest a victim's torso may be ahead of the arms' root when the hands close, units: nearer, it is under the head and the hands miss.")]
        [Min(0f)]
        [SerializeField] private float minAhead = 0.8f;

        [Tooltip("A victim whose torso is nearer than this ahead of the arms' root is too close to grab, units: the tentacles strike it where it stands (GD 2026-12-07).")]
        [Min(0f)]
        [SerializeField] private float nearAhead = 2.6f;

        [Tooltip("Near strikes reach a victim's torso this far from the arms' root, units, and this far behind it.")]
        [Min(0f)]
        [SerializeField] private float nearReach = 3.6f;
        [Min(0f)]
        [SerializeField] private float nearBehind = 0.8f;

        [Tooltip("Near strikes: seconds to the first blow, from one blow to the next (slower than the frenzy's), and from the last blow to the attack's end.")]
        [Min(0.01f)]
        [SerializeField] private float nearFirstStrike = 0.4f;
        [Min(0.01f)]
        [SerializeField] private float nearStrikeInterval = 0.45f;
        [Min(0.01f)]
        [SerializeField] private float nearRecoverSeconds = 0.45f;

        [Tooltip("The arms coil back, seconds (0.35).")]
        [Min(0.01f)]
        [SerializeField] private float windUpSeconds = 0.35f;

        [Tooltip("The arms shoot out to the victim, seconds (0.12): the grab is at its end.")]
        [Min(0.01f)]
        [SerializeField] private float lashSeconds = 0.12f;

        [Tooltip("The victim is held where it was grabbed, seconds (0.28), then dragged in over Drag Seconds (0.4).")]
        [Min(0f)]
        [SerializeField] private float holdOutSeconds = 0.28f;
        [Min(0.01f)]
        [SerializeField] private float dragSeconds = 0.4f;

        [Tooltip("The frenzy on a held victim (mock-up v5): how many lashes, the tentacles taking turns and going round again (10); from the drag's end to the first, seconds (0.07); from one to the next (0.08).")]
        [Min(1)]
        [SerializeField] private int lashCount = 10;
        [Min(0f)]
        [SerializeField] private float firstStrikeDelay = 0.07f;
        [Min(0.01f)]
        [SerializeField] private float strikeInterval = 0.08f;

        [Tooltip("From the last lash to the finishing blow, seconds (0.14): every tentacle at once, and the hands let go.")]
        [Min(0f)]
        [SerializeField] private float releaseDelay = 0.14f;

        [Tooltip("From letting go to the attack's end, seconds (0.62): the arms and tentacles draw back.")]
        [Min(0.01f)]
        [SerializeField] private float recoverSeconds = 0.62f;

        [Tooltip("The frenzy shows this long before the drag ends, seconds: the aura bursts out as the victim arrives.")]
        [Min(0f)]
        [SerializeField] private float frenzyLead = 0.13f;

        [Tooltip("Seconds after an attack before the next (provisional: Catnap's).")]
        [Min(0f)]
        [SerializeField] private float cooldownSeconds = 0.8f;

        [Tooltip("Where the victim's torso is held once dragged in, from the arms' root (mock-up: 2.3 u ahead of the mouth, standing height).")]
        [SerializeField] private Vector2 holdOffset = new Vector2(2.3f, -1.6f);

        [Tooltip("How far the held victim leans toward the mouth, degrees.")]
        [SerializeField] private float holdLean = 20f;

        [Tooltip("How hard the held torso and head are pulled to their places, per second, and no faster than this, units/s.")]
        [Min(0f)]
        [SerializeField] private float holdRate = 14f;
        [Min(0f)]
        [SerializeField] private float holdMaxSpeed = 9f;

        [Tooltip("Damage of each near blow, weapon channel. Provisional: one Catnap blow (6) shared over the five, so the chain plays out on a 3 HP part.")]
        [Min(0f)]
        [SerializeField] private float strikeDamage = 1.2f;

        [Tooltip("Damage of each lash of the frenzy and of its finishing blow (on the head), weapon channel. GD 2026-12-07: the frenzy's total stays one Catnap blow, 10 x 0.5 + 1.")]
        [Min(0f)]
        [SerializeField] private float lashDamage = 0.5f;
        [Min(0f)]
        [SerializeField] private float finisherDamage = 1f;

        [Tooltip("Velocity the finishing blow throws every part of the victim with, units/s, x away from the mouth.")]
        [SerializeField] private Vector2 flingVelocity = new Vector2(9f, 6.5f);

        [Tooltip("Camera shake of a lash and of the finishing blow; 1 is a full monster blow's.")]
        [Min(0f)]
        [SerializeField] private float lashShake = 0.3f;
        [Min(0f)]
        [SerializeField] private float finisherShake = 1.2f;

        [Tooltip("Speed a blow jolts the struck part with, units/s.")]
        [Min(0f)]
        [SerializeField] private float strikeJolt = 2.5f;

        [Tooltip("How long the victim stays down once let go, seconds.")]
        [Min(0f)]
        [SerializeField] private float knockDownSeconds = 1.2f;

        [SerializeField] private Arm[] arms = new Arm[0];
        [SerializeField] private Strike[] strikes = new Strike[0];

        public float AttackRange => this.attackRange;

        public float GrabReach => this.grabReach;

        public float MinAhead => this.minAhead;

        public float NearAhead => this.nearAhead;

        public float NearReach => this.nearReach;

        public float NearBehind => this.nearBehind;

        /// <summary>When a near strike lands, seconds from the start.</summary>
        public float NearStrikeTime(int index) => this.nearFirstStrike + (index * this.nearStrikeInterval);

        /// <summary>When the near strikes end, seconds from the start.</summary>
        public float NearEndTime => this.NearStrikeTime(Mathf.Max(this.strikes.Length - 1, 0)) + this.nearRecoverSeconds;

        public float NearRecoverSeconds => this.nearRecoverSeconds;

        public float WindUpSeconds => this.windUpSeconds;

        /// <summary>When the hands close on the victim, seconds from the start.</summary>
        public float GrabTime => this.windUpSeconds + this.lashSeconds;

        public float DragStart => this.GrabTime + this.holdOutSeconds;

        public float DragEnd => this.DragStart + this.dragSeconds;

        /// <summary>When lash <paramref name="index"/> of the frenzy lands, seconds from the start.</summary>
        public float StrikeTime(int index) => this.DragEnd + this.firstStrikeDelay + (index * this.strikeInterval);

        /// <summary>When the finishing blow lands and the hands let go, seconds from the start.</summary>
        public float ReleaseTime => this.StrikeTime(this.lashCount - 1) + this.releaseDelay;

        /// <summary>When the frenzy begins to show, seconds from the start.</summary>
        public float FrenzyStart => this.DragEnd - this.frenzyLead;

        public int LashCount => this.lashCount;

        public float LashDamage => this.lashDamage;

        public float FinisherDamage => this.finisherDamage;

        public Vector2 FlingVelocity => this.flingVelocity;

        public float LashShake => this.lashShake;

        public float FinisherShake => this.finisherShake;

        public float EndTime => this.ReleaseTime + this.recoverSeconds;

        public float CooldownSeconds => this.cooldownSeconds;

        public Vector2 HoldOffset => this.holdOffset;

        public float HoldLean => this.holdLean;

        public float HoldRate => this.holdRate;

        public float HoldMaxSpeed => this.holdMaxSpeed;

        public float StrikeDamage => this.strikeDamage;

        public float StrikeJolt => this.strikeJolt;

        public float KnockDownSeconds => this.knockDownSeconds;

        public int ArmCount => this.arms.Length;

        public int StrikeCount => this.strikes.Length;

        public Arm ArmAt(int index) => this.arms[index];

        public Strike StrikeAt(int index) => this.strikes[index];

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(Arm[] mouthArms, Strike[] tentacleStrikes, float range, float damage, float lash, float finisher, float cooldown)
        {
            this.arms = mouthArms;
            this.strikes = tentacleStrikes;
            this.attackRange = range;
            this.strikeDamage = damage;
            this.lashDamage = lash;
            this.finisherDamage = finisher;
            this.cooldownSeconds = cooldown;
        }
#endif
    }
}
