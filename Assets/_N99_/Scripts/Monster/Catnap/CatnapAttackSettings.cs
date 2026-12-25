using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Catnap's three attacks (GD 2026-12-01, replacing the swipe and the pounce): the rear-up stomp ahead, and behind it
    /// the hind-leg kick up close and the tail whip farther off. The timings, the pitch, the drops and the poses are the
    /// ones of the mock-ups the GD accepted (stomp/, kickback/ and tailback/ renders of 2026-12-01). Poses are each
    /// joint's deflection from its authored angle, degrees, positive counter-clockwise facing right.
    /// </summary>
    [Serializable]
    public sealed class CatnapAttackSettings
    {
        [Header("Stomp (ahead)")]
        [Tooltip("Farthest horizontal gap from the chest to the target's head the stomp starts from, units: also the brain's attack range.")]
        [Min(0f)]
        [SerializeField] private float stompRange = 2.8f;

        [Tooltip("Rearing up, seconds (GD mock-up 2026-12-01: 0.5).")]
        [Min(0.01f)]
        [SerializeField] private float rearSeconds = 0.5f;

        [Tooltip("Held at the top of the rear, the tell, seconds (0.1).")]
        [Min(0f)]
        [SerializeField] private float rearTopSeconds = 0.1f;

        [Tooltip("Coming down, seconds (0.15).")]
        [Min(0.01f)]
        [SerializeField] private float slamSeconds = 0.15f;

        [Tooltip("Back to standing after the slam, seconds (0.5).")]
        [Min(0.01f)]
        [SerializeField] private float stompRecoverSeconds = 0.5f;

        [Tooltip("The body's pitch at the top of the rear, degrees nose-up, about the hind hips (about 42).")]
        [SerializeField] private float rearPitch = 42f;

        [Tooltip("The body's pitch as the fore paws land, degrees nose-up (slightly nose-down).")]
        [SerializeField] private float slamPitch = -4f;

        [Tooltip("How far the hind hips lunge forward over the slam, units (0.45).")]
        [Min(0f)]
        [SerializeField] private float lunge = 0.45f;

        [Tooltip("Nearest and farthest the fore paws land ahead of where they stood, units: aimed at the target within this (mock-up: 1).")]
        [SerializeField] private Vector2 slamReach = new Vector2(0.5f, 1.5f);

        [Tooltip("Where the fore ankles are drawn up to while rearing, rig units from their hips: forward and down, elbows back (mock-up pose). Drawn up as high as the mock-up's 0.95, the paws dropped too far in the slam to land without swinging into a wall ahead; 1.6 under keeps them where 1.3 was before the body stood 0.3 taller (2026-12-02).")]
        [SerializeField] private Vector2 foreTuck = new Vector2(0.6f, -1.6f);

        [Tooltip("The fore paws' angle tucked up, rig degrees from level, negative toes-down: they hang curled under the chest (mock-up: -70).")]
        [SerializeField] private float tuckPawAngle = -70f;

        [Tooltip("How far the hind hips sink at most while rearing and as the fore paws land, units: the hind knees fold forward under the weight (mock-up: 0.25, 0.15).")]
        [SerializeField] private Vector2 rearDrops = new Vector2(0.25f, 0.15f);

        [Tooltip("Damage of a fore paw coming down on a character, weapon channel (GD 2026-12-01: 3).")]
        [Min(0f)]
        [SerializeField] private float stompDamage = 3f;

        [Tooltip("How long into the recovery the landed paws still hit, seconds.")]
        [Min(0f)]
        [SerializeField] private float stompHitLinger = 0.1f;

        [Tooltip("Radius of the shockwave around the landing, units: every character within is knocked down, unhurt (GD 2026-12-01: 2).")]
        [Min(0f)]
        [SerializeField] private float shockwaveRadius = 2f;

        [Tooltip("Speed the shockwave throws a character away and up with, units/s.")]
        [Min(0f)]
        [SerializeField] private float shockwaveSpeed = 2.5f;

        [Tooltip("How fast a character the stomp strikes or shocks is tipped over away from the landing, degrees per second: thrown without it, it landed on its feet still upright (mock-up: down about 70 degrees within 0.25 s).")]
        [Min(0f)]
        [SerializeField] private float knockTipSpin = 360f;

        [Tooltip("Fastest the body turns toward its rear pitch, degrees per second: the slam drops about 46 degrees in 0.15 s, eased in.")]
        [Min(0f)]
        [SerializeField] private float maxRearSpin = 720f;

        [Header("Kick (behind, near)")]
        [Tooltip("Farthest a target may stand behind the hind paws for the kick, units; past it the tail whip takes over. Behind the paws means the target's torso.")]
        [Min(0f)]
        [SerializeField] private float kickRange = 1.7f;

        [Tooltip("Gathering the leg up under the belly, seconds (GD 2026-12-01 strong version: 0.3).")]
        [Min(0.01f)]
        [SerializeField] private float chamberSeconds = 0.3f;

        [Tooltip("Held coiled, the tell, seconds (0.12).")]
        [Min(0f)]
        [SerializeField] private float chamberHoldSeconds = 0.12f;

        [Tooltip("The kick itself, seconds (two frames at 30 fps).")]
        [Min(0.01f)]
        [SerializeField] private float kickSeconds = 0.067f;

        [Tooltip("Held out after the kick, seconds (hit-stop 0.1 + follow-through 0.2).")]
        [Min(0f)]
        [SerializeField] private float kickFollowSeconds = 0.3f;

        [Tooltip("The leg back down, seconds (0.3).")]
        [Min(0.01f)]
        [SerializeField] private float kickRecoverSeconds = 0.3f;

        [Tooltip("Where the paw gathers, rig units from where it stands: forward and up under the belly (0.6, 1.4).")]
        [SerializeField] private Vector2 chamberOffset = new Vector2(0.6f, 1.4f);

        [Tooltip("How much lower the body rides while kicking, units: the weight sinks onto the other three legs.")]
        [Min(0f)]
        [SerializeField] private float kickCrouch = 0.2f;

        [Tooltip("How far over the target's torso the kick aims, units: about its belly on a standing human, where the "
            + "mock-up's straight leg lands (GD 2026-12-02). The leg kicks out straight to that height.")]
        [SerializeField] private float kickAimRise = 0.6f;

        [Tooltip("Paw angle coiled and kicked out, rig degrees from level, negative toes-down: the sole turns back.")]
        [SerializeField] private Vector2 kickPawAngles = new Vector2(-30f, -95f);

        [Tooltip("Damage of the kick, weapon channel. Not GD-given: the tail whip's 3.")]
        [Min(0f)]
        [SerializeField] private float kickDamage = 3f;

        [Tooltip("How long into the follow-through the kicked paw still hits, seconds.")]
        [Min(0f)]
        [SerializeField] private float kickHitLinger = 0.15f;

        [Tooltip("Speed the kick throws a character with, units/s: about 2.4 u back (GD 2026-12-01 strong version).")]
        [Min(0f)]
        [SerializeField] private float kickLaunchSpeed = 5.5f;

        [Tooltip("Angle of the kick's throw above level, degrees.")]
        [SerializeField] private float kickLaunchAngle = 30f;

        [Header("Tail whip (behind, far)")]
        [Tooltip("Farthest a target's torso may stand behind the hind paws for the tail whip, units (GD 2026-12-01: 2.5).")]
        [Min(0f)]
        [SerializeField] private float whipRange = 2.5f;

        [Tooltip("Crouching and raising the tail, seconds (0.4).")]
        [Min(0.01f)]
        [SerializeField] private float whipWindupSeconds = 0.4f;

        [Tooltip("The tail quivering up high, the tell, seconds (0.1).")]
        [Min(0f)]
        [SerializeField] private float whipTopSeconds = 0.1f;

        [Tooltip("The tail coming down, seconds (0.12).")]
        [Min(0.01f)]
        [SerializeField] private float whipStrikeSeconds = 0.12f;

        [Tooltip("Held down on impact, seconds (0.13).")]
        [Min(0f)]
        [SerializeField] private float whipImpactSeconds = 0.13f;

        [Tooltip("Standing back up and drawing the tail in, seconds (0.45).")]
        [Min(0.01f)]
        [SerializeField] private float whipRecoverSeconds = 0.45f;

        [Tooltip("How much lower the body rides, level, at the top of the wind-up and at impact, units (GD 2026-12-01: 0.22, 0.38).")]
        [SerializeField] private Vector2 whipDrops = new Vector2(0.22f, 0.38f);

        [Tooltip("The raised tail: its arc's angle at the root and at the tip, degrees in the hindquarters' frame.")]
        [SerializeField] private Vector2 whipWindupArc = new Vector2(100f, 20f);

        [Tooltip("Farthest the spade may come down from the target and the whip still start, units.")]
        [Min(0f)]
        [SerializeField] private float whipMaxMiss = 0.45f;

        [Tooltip("Reach of the spade around its tip, units.")]
        [Min(0f)]
        [SerializeField] private float spadeRadius = 0.35f;

        [Tooltip("Damage of the spade, weapon channel (GD 2026-12-01: 3).")]
        [Min(0f)]
        [SerializeField] private float whipDamage = 3f;

        [Tooltip("Speed the spade knocks a character away with, units/s.")]
        [Min(0f)]
        [SerializeField] private float whipLaunchSpeed = 3f;

        [Tooltip("Angle of the whip's knock above level, degrees.")]
        [SerializeField] private float whipLaunchAngle = 20f;

        [Header("Shared")]
        [Tooltip("Rest after any attack, seconds of normal pace.")]
        [Min(0f)]
        [SerializeField] private float cooldownSeconds = 0.8f;

        [Tooltip("How long a struck or shocked character lies down before it may get up, seconds.")]
        [Min(0f)]
        [SerializeField] private float knockDownSeconds = 1.2f;

        [Tooltip("How much faster than the walk an attacking leg's joints may move.")]
        [Min(1f)]
        [SerializeField] private float attackLegBoost = 4f;

        [Tooltip("The layers a strike looks for victims on. Empty: human and zombie body parts.")]
        [SerializeField] private LayerMask victimMask;

        public float StompRange => this.stompRange;

        public float RearSeconds => this.rearSeconds;

        public float RearTopSeconds => this.rearTopSeconds;

        public float SlamSeconds => this.slamSeconds;

        public float StompRecoverSeconds => this.stompRecoverSeconds;

        public float RearPitch => this.rearPitch;

        public float SlamPitch => this.slamPitch;

        public float Lunge => this.lunge;

        public Vector2 SlamReach => this.slamReach;

        public Vector2 ForeTuck => this.foreTuck;

        public float TuckPawAngle => this.tuckPawAngle;

        public Vector2 RearDrops => this.rearDrops;

        public float StompDamage => this.stompDamage;

        public float StompHitLinger => this.stompHitLinger;

        public float ShockwaveRadius => this.shockwaveRadius;

        public float ShockwaveSpeed => this.shockwaveSpeed;

        public float KnockTipSpin => this.knockTipSpin;

        public float MaxRearSpin => this.maxRearSpin;

        public float KickRange => this.kickRange;

        public float ChamberSeconds => this.chamberSeconds;

        public float ChamberHoldSeconds => this.chamberHoldSeconds;

        public float KickSeconds => this.kickSeconds;

        public float KickFollowSeconds => this.kickFollowSeconds;

        public float KickRecoverSeconds => this.kickRecoverSeconds;

        public Vector2 ChamberOffset => this.chamberOffset;

        public float KickCrouch => this.kickCrouch;

        public Vector2 KickPawAngles => this.kickPawAngles;

        public float KickAimRise => this.kickAimRise;

        public float KickDamage => this.kickDamage;

        public float KickHitLinger => this.kickHitLinger;

        public float KickLaunchSpeed => this.kickLaunchSpeed;

        public float KickLaunchAngle => this.kickLaunchAngle;

        public float WhipRange => this.whipRange;

        public float WhipWindupSeconds => this.whipWindupSeconds;

        public float WhipTopSeconds => this.whipTopSeconds;

        public float WhipStrikeSeconds => this.whipStrikeSeconds;

        public float WhipImpactSeconds => this.whipImpactSeconds;

        public float WhipRecoverSeconds => this.whipRecoverSeconds;

        public Vector2 WhipDrops => this.whipDrops;

        public Vector2 WhipWindupArc => this.whipWindupArc;

        public float WhipMaxMiss => this.whipMaxMiss;

        public float SpadeRadius => this.spadeRadius;

        public float WhipDamage => this.whipDamage;

        public float WhipLaunchSpeed => this.whipLaunchSpeed;

        public float WhipLaunchAngle => this.whipLaunchAngle;

        public float CooldownSeconds => this.cooldownSeconds;

        public float KnockDownSeconds => this.knockDownSeconds;

        public float AttackLegBoost => this.attackLegBoost;

        public LayerMask VictimMask => this.victimMask;
    }
}
