using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// A monster's arm attack: by default the one-handed vertical hammer blow, hands alternating between slams (GDD
    /// 1.0.6 Mechanic XIX §3), or one of the variants the flags below select (two-handed, uppercut, sweep, ground pound).
    /// Playable port: every mode the ported monsters use - uppercut (Huggy Wuggy Monster), two-handed slam (Nightmare),
    /// sweep (Mama Long Legs), ground pound (Verity Monster).
    /// Each monster's builder writes its own values; the fist path, the body motion and the strike timing were tuned on
    /// each rig against headless probes.
    /// </summary>
    [Serializable]
    public sealed class MonsterAttackSettings
    {
        [Tooltip("Horizontal gap to the target's head at which the monster starts winding up, units. GDD Verity Monster: 2.")]
        [Min(0f)]
        [SerializeField] private float attackRange = 2f;

        [Tooltip("Weapon-channel damage dealt to the part that was struck, once per target per slam. GDD Verity Monster: 3 (the builder writes it).")]
        [Min(0f)]
        [SerializeField] private float damage = 1f;

        [Tooltip("Seconds spent raising the striking arm before the slam. GDD Verity Monster: 0.2 (the builder writes it).")]
        [Min(0.01f)]
        [SerializeField] private float windupSeconds = 0.6f;

        [Tooltip("Seconds the arm takes to come down. The slam damages from the start of this phase to the end of the hold.")]
        [Min(0.01f)]
        [SerializeField] private float strikeSeconds = 0.15f;

        [Tooltip("Seconds the arm stays down after the slam, still damaging.")]
        [Min(0f)]
        [SerializeField] private float holdSeconds = 0.1f;

        [Tooltip("Seconds from the end of a slam (hit or miss) until the next windup may start. GDD Verity Monster: 0.4 (the builder writes it).")]
        [Min(0f)]
        [SerializeField] private float cooldownSeconds = 1.2f;

        [Tooltip("Height above the aim the windup raises the fist to, units. The strike then drives it straight down that line, so the fist never travels past the target's x - a wall just behind the target does not stop the blow.")]
        [Min(0f)]
        [SerializeField] private float raiseHeight = 2.5f;

        [Tooltip("Depth below the aim the strike drives the fist to, units, so the blow travels through the head rather than stopping on it.")]
        [Min(0f)]
        [SerializeField] private float strikeDepth = 0.6f;

        [Tooltip("Aim used when the slam has none (a slam started by hand): offset from the striking shoulder, units, facing right.")]
        [SerializeField] private Vector2 unaimedPoint = new Vector2(1.9f, -4.6f);

        [Tooltip("Trunk lean target added to the clip, degrees: x at the top of the windup (positive leans back), y at the end of the strike (negative pitches forward). The trunk reaches about half of x against the arms' reaction (measured: 16 gives about 7); the strike's own swing adds to y.")]
        [SerializeField] private Vector2 torsoLean = new Vector2(16f, -8f);

        [Tooltip("Share of the trunk's backward lean the head turns against, so the eyes stay on the target while the arm is raised.")]
        [Range(0f, 1f)]
        [SerializeField] private float headGaze = 0.8f;

        [Tooltip("Other arm for the whole slam, shoulder and elbow degrees, facing right (0/0 hangs straight down, a positive shoulder swings forward, a positive elbow folds the forearm up): hung back beside the trunk, clear of the target.")]
        [SerializeField] private Vector2 guardPose = new Vector2(-25f, 20f);

        [Tooltip("Seconds the body takes to ease back to the clip after a slam. Runs inside the cooldown and does not block walking or turning.")]
        [Min(0f)]
        [SerializeField] private float recoverySeconds = 0.35f;

        [Tooltip("Extra elbow fold at the middle of the recovery, degrees, drawing the forearm back off what it struck.")]
        [Min(0f)]
        [SerializeField] private float recoveryElbowFold = 80f;

        [Tooltip("Arm motor torque multiplier while winding up.")]
        [Min(0f)]
        [SerializeField] private float windupTorqueScale = 1.5f;

        [Tooltip("Elbow motor torque multiplier while slamming and holding.")]
        [Min(0f)]
        [SerializeField] private float strikeTorqueScale = 3f;

        [Tooltip("Shoulder motor torque multiplier while slamming and holding. The shoulder swings the whole arm, so it needs more than the elbow to lead it.")]
        [Min(0f)]
        [SerializeField] private float strikeShoulderTorqueScale = 4f;

        [Tooltip("Impulse given to the struck part along the arm's motion, reference units (× ReferenceScale.Impulse). A loose melee weapon gives 3. An uppercut gives it along LaunchAngle instead.")]
        [Min(0f)]
        [SerializeField] private float hitImpulse = 3f;

        [Tooltip("Layers a slam can damage. Empty means RagdollPart and EnemyPart (humans and zombies).")]
        [SerializeField] private LayerMask victimMask;

        [Tooltip("With one arm cut, keep walking and striking with the arm still whole; only with no arm whole does the monster stop (GD 2026-12-03: Huggy Wuggy Monster and Mama Long Legs). Off, losing any arm segment stops both (GDD Mechanic XIX §4.2).")]
        [SerializeField] private bool fightsOneArmed;

        [Tooltip("Both arms raise and strike together, fists side by side, instead of one hand at a time with the other hung back in the guard pose. Like the one-handed slam, it stops once any arm segment is lost (MonsterStance.CanSwing).")]
        [SerializeField] private bool isTwoHanded;

        [Tooltip("Two-handed only: where the second fist rides relative to the first, units, facing right in the trunk's frame, so it shows beside the first instead of hidden behind it.")]
        [SerializeField] private Vector2 secondFistOffset = new Vector2(-0.12f, 0.06f);

        [Tooltip("Two-handed only: where the windup raises the fists to, offset from the striking shoulder in the trunk's frame, units, facing right - over the monster's own head. The strike then drives them from there down to StrikeDepth below the aim, ending at the aim's x so they never pass the target. Replaces RaiseHeight, whose point over the target is out of reach for a short arm.")]
        [SerializeField] private Vector2 overheadPoint = new Vector2(0.5f, 1.4f);

        [Tooltip("An uppercut instead of a slam (Huggy Wuggy Monster, GD 2026-11-30): one hand at a time, the monster squats while the fist is drawn down under the target's chin, then rises as the fist drives up through the head, launching the target and knocking it down. IsTwoHanded is ignored.")]
        [SerializeField] private bool isUppercut;

        [Tooltip("Uppercut, sweep and ground pound: how far the pelvis is lowered, units at rig scale 1. The uppercut squats through the windup and stands back up in the strike; the sweep and the pound hold the squat to the end of the hold. On Huggy 0.8 folds the knees about 118 degrees and holds; 1.0 drove them into their 140-degree limit and the rig fell (headless 2026-11-30).")]
        [Min(0f)]
        [SerializeField] private float squatDepth = 0.8f;

        [Tooltip("Uppercut only: where the windup draws the fist back to, units, facing right, world frame: x from the striking shoulder, y from the aim (the target's head), never lower than 0.5 u above the ground. Low under the target's chin but back by the monster's own body, so the fist rises at it with room to gather speed. Drawn in right under the chin, it rested against the chest and the strike met it at 2-6 u/s; drawn to the monster's hip, it sat above a human's head and the blow went in flat (headless 2026-11-30).")]
        [SerializeField] private Vector2 uppercutLow = new Vector2(0.3f, -0.6f);

        [Tooltip("Uppercut only: where the strike drives the fist to, offset from the aim (the target's head), units, facing right: above the head, so the blow travels through the chin rather than stopping at it.")]
        [SerializeField] private Vector2 uppercutHigh = new Vector2(0.05f, 0.6f);

        [Tooltip("A low sweep instead of a slam (Mama Long Legs, GD 2026-12-01): one arm, the other as the guard. The windup squats and draws the arm back behind the shoulder; the strike swings it forward round the shoulder, high behind the body and skimming the ground in front, while its forearm telescopes out (MonsterArmStretch). Every character it touches is launched along LaunchAngle and knocked down, once each per sweep. IsTwoHanded and IsUppercut are ignored.")]
        [SerializeField] private bool isSweep;

        [Tooltip("Sweep only: the arm's angle round the striking shoulder, degrees from straight down, facing right (positive forward): x where the windup draws it back to, y where the strike ends.")]
        [SerializeField] private Vector2 sweepAngles = new Vector2(-130f, 115f);

        [Tooltip("Sweep only: the lowest the fist is driven, units above the ground under the torso, so the swing skims the floor instead of digging into it.")]
        [Min(0f)]
        [SerializeField] private float sweepClearance = 0.35f;

        [Tooltip("Sweep only: how far the forearm telescopes out at full stretch, units at rig scale 1. It starts once the arm swings past straight down, is full 50 degrees later, is held through the hold and drawn back in over the recovery.")]
        [Min(0f)]
        [SerializeField] private float sweepStretch = 1.1f;

        [Tooltip("Uppercut and sweep: the launch's direction, degrees above the horizontal, away from the monster.")]
        [Range(0f, 90f)]
        [SerializeField] private float launchAngle = 75f;

        [Tooltip("Uppercut, sweep and the ground pound's shockwave: seconds the struck character cannot right itself, so it tumbles down instead of landing on its feet (Ragdoll.KnockDown). A launch at impulse 20 stays up about 2.1 s.")]
        [Min(0f)]
        [SerializeField] private float knockDownSeconds = 3f;

        [Tooltip("Uppercut only: a wall within this distance behind the struck character's torso, units, takes the launch on the torso instead of the struck part. A head launched at a wall bounced 2-6 u back onto the monster; the torso came off it 0.4-1.5 u (headless 2026-11-30, GD: torso at a wall).")]
        [Min(0f)]
        [SerializeField] private float wallProbeDistance = 0.95f;

        [Tooltip("Uppercut only: layers that count as a wall. Empty means Tile.")]
        [SerializeField] private LayerMask wallMask;

        [Tooltip("A ground pound (Verity Monster, GD 2026-12-02): both fists raised over the head, then driven into the floor ahead while the body squats. The fists damage what they meet on the way down; where they land, a shockwave throws every character within ShockwaveRadius away and knocks it down, unhurt. Implies two hands; IsUppercut and IsSweep must be off. Stops once any arm segment is lost (MonsterStance.CanSwing).")]
        [SerializeField] private bool isGroundPound;

        [Tooltip("Ground pound: how far ahead of the torso the strike drives the fists into the floor, units: under the aim, kept between x and y. A target nearer than y is struck by the fists; one further off is left to the shockwave, the fists landing at y (the accepted mock-up, GD 2026-12-02).")]
        [SerializeField] private Vector2 poundAhead = new Vector2(1.2f, 1.7f);

        [Tooltip("Ground pound: multiplier on the arms' own pose drive (MonsterPart.DrivePose) through the strike and the hold, so the long arms keep to the strike's pose instead of trailing it and whipping out. 1: unchanged.")]
        [Min(1f)]
        [SerializeField] private float poundArmDrive = 1f;

        [Tooltip("Ground pound: the same multiplier through the windup, as the arms rise. Lower than the strike's: the long arms driven up hard rock the trunk. 1: unchanged.")]
        [Min(1f)]
        [SerializeField] private float poundWindupArmDrive = 1f;

        [Tooltip("Ground pound: how high over the floor the strike drives the fists, units. The arms never push on the floor itself: pushed down on it, an arm levers the monster over (headless 2026-11-30, the uppercut's chamber).")]
        [Min(0f)]
        [SerializeField] private float poundClearance = 0.3f;

        [Tooltip("Ground pound: the shockwave's reach either side of where the fists land, units (GD 2026-12-02: 3.5).")]
        [Min(0f)]
        [SerializeField] private float shockwaveRadius = 3.5f;

        [Tooltip("Ground pound: the speed the shockwave throws a character away and up with, units/s.")]
        [Min(0f)]
        [SerializeField] private float shockwaveSpeed = 4f;

        [Tooltip("Ground pound: how fast the shockwave tips a thrown character over away from the landing, degrees per second; 0 throws it upright, and it lands on its feet.")]
        [Min(0f)]
        [SerializeField] private float shockwaveTipSpin = 360f;

        [Tooltip("Ground pound: damage the shockwave deals each character in its reach that the fists did not strike, on its part nearest the landing, once per pound; 0 only throws.")]
        [Min(0f)]
        [SerializeField] private float shockwaveDamage;

        public float AttackRange => this.attackRange;

        public float Damage => this.damage;

        public float WindupSeconds => this.windupSeconds;

        public float StrikeSeconds => this.strikeSeconds;

        public float HoldSeconds => this.holdSeconds;

        public float CooldownSeconds => this.cooldownSeconds;

        public float RaiseHeight => this.raiseHeight;

        public float StrikeDepth => this.strikeDepth;

        public Vector2 UnaimedPoint => this.unaimedPoint;

        public Vector2 TorsoLean => this.torsoLean;

        public float HeadGaze => this.headGaze;

        public Vector2 GuardPose => this.guardPose;

        public float RecoverySeconds => this.recoverySeconds;

        public float RecoveryElbowFold => this.recoveryElbowFold;

        public float WindupTorqueScale => this.windupTorqueScale;

        public float StrikeTorqueScale => this.strikeTorqueScale;

        public float StrikeShoulderTorqueScale => this.strikeShoulderTorqueScale;

        public float HitImpulse => this.hitImpulse;

        public LayerMask VictimMask => this.victimMask;

        public bool FightsOneArmed => this.fightsOneArmed;

        public bool IsTwoHanded => this.isTwoHanded || this.isGroundPound;

        public Vector2 SecondFistOffset => this.secondFistOffset;

        public Vector2 OverheadPoint => this.overheadPoint;

        public bool IsUppercut => this.isUppercut;

        public float SquatDepth => this.squatDepth;

        public Vector2 UppercutLow => this.uppercutLow;

        public Vector2 UppercutHigh => this.uppercutHigh;

        public bool IsSweep => this.isSweep;

        public Vector2 SweepAngles => this.sweepAngles;

        public float SweepClearance => this.sweepClearance;

        public float SweepStretch => this.sweepStretch;

        /// <summary>The blow launches and knocks down what it hits instead of pushing it along the arm.</summary>
        public bool IsLaunching => this.isUppercut || this.isSweep;

        public float LaunchAngle => this.launchAngle;

        public float KnockDownSeconds => this.knockDownSeconds;

        public float WallProbeDistance => this.wallProbeDistance;

        public LayerMask WallMask => this.wallMask;

        public bool IsGroundPound => this.isGroundPound;

        public Vector2 PoundAhead => this.poundAhead;

        public float PoundClearance => this.poundClearance;

        public float PoundArmDrive => this.poundArmDrive;

        public float PoundWindupArmDrive => this.poundWindupArmDrive;

        public float ShockwaveRadius => this.shockwaveRadius;

        public float ShockwaveSpeed => this.shockwaveSpeed;

        public float ShockwaveTipSpin => this.shockwaveTipSpin;

        public float ShockwaveDamage => this.shockwaveDamage;
    }
}
