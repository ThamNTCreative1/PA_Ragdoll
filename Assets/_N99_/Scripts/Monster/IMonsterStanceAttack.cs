using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The attack a <see cref="MonsterStance"/> carries: <see cref="MonsterSlamAttack"/> unless a component on the root
    /// supplies another (<see cref="IMonsterStanceAttackSource"/>). The stance ticks it once per physics step, before
    /// the pose drive, and reads from it how the pelvis pin, the legs and the walk must answer.
    /// </summary>
    public interface IMonsterStanceAttack
    {
        MonsterAttackPhase Phase { get; }

        /// <summary>Winding up, striking or holding.</summary>
        bool IsActive { get; }

        /// <summary>The blow can land.</summary>
        bool IsDamaging { get; }

        /// <summary>The monster may neither walk nor turn.</summary>
        bool IsRooted { get; }

        /// <summary>The attack is leading the body, so the standing weight shift holds back.</summary>
        bool IsPosing { get; }

        /// <summary>The loose limbs are held as firmly as in a walk.</summary>
        bool HoldsLimbsFirm { get; }

        /// <summary>The legs are posed by the attack, so the stance leaves its ground-reach IK out.</summary>
        bool IsPosingLegs { get; }

        /// <summary>Whether losing the arms ends the monster's ability to act.</summary>
        bool NeedsArms { get; }

        /// <summary>0 to 1: how far the pelvis pin goes from its standing strength to the strength of a walk.</summary>
        float PinLead { get; }

        /// <summary>Multiplier on the pelvis pin's acceleration ceiling and on its upright hold.</summary>
        float PinScale { get; }

        /// <summary>How far under the clip's pelvis height the body should sit, units at rig scale 1.</summary>
        float Squat { get; }

        /// <summary>How far ahead of the clip's pelvis point the body should be, along the facing, units at rig scale 1.</summary>
        float Lunge { get; }

        /// <summary>The foot that slides free, as an index in the rig's feet, or -1.</summary>
        int LiftedFoot { get; }

        /// <summary>The ground under the torso, as the stance last probed it.</summary>
        float GroundY { set; }

        /// <summary>The striking arm's index in rig order, or -1 while idle or when no arm strikes.</summary>
        int ArmIndex { get; }

        /// <summary>Characters damaged since the rig was set up. Diagnostics and tests.</summary>
        int HitCount { get; }

        /// <summary>True once after an attack that moved the pelvis ended: the pin must take the body where it now is,
        /// not pull it back to where the attack began.</summary>
        bool ConsumePinRebase();

        bool IsStrikingWith(Rigidbody2D body);

        void Aim(Vector2 point);

        void ClearAim();

        /// <summary>Back to a fresh rig: no attack, no cooldown.</summary>
        void Reset();

        bool Begin();

        /// <summary>Ends a running attack the way a miss ends: the cooldown starts and the body eases back.</summary>
        void Cancel();

        /// <summary>Ends a running attack and any recovery at once, for a body that fell or was grabbed.</summary>
        void Abort();

        void Tick(float dt);
    }

    /// <summary>A component on a monster's root that gives its stance another attack than the slam.</summary>
    public interface IMonsterStanceAttackSource
    {
        IMonsterStanceAttack Create(Component owner, Rigidbody2D torso, MonsterPart torsoPart, MonsterAttackSettings settings);
    }
}
