using System;
using UnityEngine;
using UnityEngine.Serialization;

namespace Sandbox.Monster
{
    /// <summary>
    /// The front-leg strike (GDD Mechanic XIX §5.2, Config → Monster, The Prototype). Range and damage are the GDD's;
    /// the timing (windup, strike, hold, cooldown), the choice of legs, the leg targets and the body's pitch are the reference's
    /// <c>SpiderAttack</c> on its Prototype prefab (GD 2026-11-26: as fast as the reference, over the GDD's 0.8 s
    /// windup and 1.5 s cooldown).
    /// </summary>
    [Serializable]
    public sealed class PrototypeStrikeSettings
    {
        [Tooltip("Horizontal gap to the target's head at which the monster starts winding up, units. GDD: Attack Range 3.")]
        [Min(0f)]
        [SerializeField] private float attackRange = 3f;

        [Tooltip("Weapon-channel damage dealt to the struck part, once per character per strike. GDD: 2.")]
        [Min(0f)]
        [SerializeField] private float damage = 2f;

        [Tooltip("Seconds the front leg rises before it comes down. Reference 0.2 (GD 2026-11-26: strike as fast as the reference; GDD 0.8).")]
        [Min(0.01f)]
        [SerializeField] private float windupSeconds = 0.2f;

        [Tooltip("Seconds the leg takes to come down (reference 0.12). It damages from here to the end of the hold.")]
        [Min(0.01f)]
        [SerializeField] private float strikeSeconds = 0.12f;

        [Tooltip("Seconds the leg stays down after the strike, still damaging (reference 0.08).")]
        [Min(0f)]
        [SerializeField] private float holdSeconds = 0.08f;

        [Tooltip("Seconds from the end of a strike until the next windup may start: Config -> Monster Attack Cooldown 0.8 (GD 2026-11-27; the reference's 0.4 before).")]
        [Min(0f)]
        [SerializeField] private float cooldownSeconds = 0.8f;

        [Tooltip("Chance an attack strikes with both front legs; otherwise one picked at random strikes (reference prefab 0.2).")]
        [Range(0f, 1f)]
        [SerializeField] private float bothLegsChance = 0.2f;

        [Tooltip("Seconds the second leg of a two-legged attack starts its strike after the first (reference 0.04).")]
        [Min(0f)]
        [SerializeField] private float legStagger = 0.04f;

        [Tooltip("Raised claw, from the hip in the body's frame and rest-reach units: forward, up (reference 0.4, 0.65).")]
        [SerializeField] private Vector2 windupReach = new Vector2(0.4f, 0.65f);

        [Tooltip("Struck claw, from the hip in the body's frame and rest-reach units: forward, up (reference 1.05, -1.35; the leg's reach clamps it).")]
        [SerializeField] private Vector2 strikeReach = new Vector2(1.05f, -1.35f);

        [Tooltip("Nose-up pitch the body takes at the top of the windup, degrees (reference prefab RearPitch 3).")]
        [SerializeField] private float rearPitch = 3f;

        [Tooltip("Leg servo gain and acceleration multiplier during the windup and the hold; the speed ceiling stays (reference prefab 3, its speed and torque scales).")]
        [Min(1f)]
        [SerializeField] private float windupScale = 3f;

        [Tooltip("Leg servo gain and acceleration multiplier while the leg comes down; the speed ceiling stays (reference prefab 4, its speed and torque scales).")]
        [Min(1f)]
        [SerializeField] private float strikeScale = 4f;

        [Tooltip("Impulse pushed into a struck part along the claw's motion, in reference units (scaled by ReferenceScale.Impulse).")]
        [Min(0f)]
        [SerializeField] private float hitImpulse = 3f;

        [Tooltip("Impulse given to a struck character's torso (human or zombie) straight away from the core, in reference units (scaled by ReferenceScale.Impulse): the claw comes down, so its own push barely moves the character off (GD 2026-11-26: zombies, then every character, at 6). 6 pushes a standing zombie 0.97 u off in 0.5 s, against 0.07 u with none.")]
        [Min(0f)]
        [FormerlySerializedAs("zombieKnockImpulse")]
        [SerializeField] private float knockImpulse = 6f;

        [Tooltip("Layers the strike damages: the humans' and the zombies' parts. Empty uses RagdollPart and EnemyPart.")]
        [SerializeField] private LayerMask victimMask;

        public float AttackRange => this.attackRange;
        public float Damage => this.damage;
        public float WindupSeconds => this.windupSeconds;
        public float StrikeSeconds => this.strikeSeconds;
        public float HoldSeconds => this.holdSeconds;
        public float CooldownSeconds => this.cooldownSeconds;
        public float BothLegsChance => this.bothLegsChance;
        public float LegStagger => this.legStagger;
        public Vector2 WindupReach => this.windupReach;
        public Vector2 StrikeReach => this.strikeReach;
        public float RearPitch => this.rearPitch;
        public float WindupScale => this.windupScale;
        public float StrikeScale => this.strikeScale;
        public float HitImpulse => this.hitImpulse;

        public float KnockImpulse => this.knockImpulse;
        public LayerMask VictimMask => this.victimMask;
    }
}
