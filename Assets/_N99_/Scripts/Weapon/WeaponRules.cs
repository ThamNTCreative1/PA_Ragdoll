using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Weapon
{
    /// <summary>
    /// The pure weapon rules (source WeaponRules + the spec 5.4 firing rule), kept free of scene state so the
    /// EditMode tests can pin them: the auto-fire cone, the melee hit speeds, cooldowns, pellet counts, recoil and
    /// the bullet push.
    /// </summary>
    public static class WeaponRules
    {
        /// <summary>Half-angle (deg) of the cone a held gun fires into (source FireAimTolerance 30).</summary>
        public const float AutoFireHalfAngle = 30f;

        /// <summary>Loose melee speed (u/s) for a touch to deal damage (source 350 px/s at 100 px/u).</summary>
        public const float MeleeLooseSpeed = 3.5f;

        /// <summary>Angular speed (deg/s) of the holding hand for a held melee touch to deal damage (source 300).</summary>
        public const float MeleeHeldAngularSpeed = 300f;

        /// <summary>True when <paramref name="target"/> is within <paramref name="range"/> of
        /// <paramref name="origin"/> and at most <paramref name="halfAngleDeg"/> off <paramref name="forward"/>.</summary>
        public static bool InCone(Vector2 origin, Vector2 forward, Vector2 target, float range, float halfAngleDeg)
        {
            Vector2 d = target - origin;
            float sq = d.sqrMagnitude;
            if (sq > range * range) return false;
            if (sq < 1e-8f) return true;
            if (forward.sqrMagnitude < 1e-8f) return false;
            return Vector2.Angle(forward, d) <= halfAngleDeg;
        }

        /// <summary>Source MeleeWeapon: loose and faster than 3.5 u/s, or held with the hand spinning faster than 300 deg/s.</summary>
        public static bool MeleeHits(float looseSpeed, float handAngularSpeedDeg, bool held)
        {
            return held ? Mathf.Abs(handAngularSpeedDeg) > MeleeHeldAngularSpeed : looseSpeed > MeleeLooseSpeed;
        }

        /// <summary>The earliest time the next shot may leave (a negative cooldown counts as 0).</summary>
        public static float NextShotTime(float now, float cooldown) => now + Mathf.Max(0f, cooldown);

        public static bool CanFire(float now, float nextShotTime) => now >= nextShotTime;

        /// <summary>Source: <c>min + floor(random x (max - min + 1))</c> (shotgun 3..5).</summary>
        public static int PelletCount(int min, int max, float random01)
        {
            if (max < min) max = min;
            int count = min + Mathf.FloorToInt(Mathf.Clamp01(random01) * (max - min + 1));
            return count > max ? max : count;
        }

        /// <summary>Source: cooldown drawn from [min, max).</summary>
        public static float Cooldown(float min, float max, float random01) => min + (max - min) * Mathf.Clamp01(random01);

        /// <summary>Source recoil torque on a loose gun fired by the player (|base| x mass x 10 x Deg2Rad x SameMassTorque).</summary>
        public static float RecoilTorque(float referenceMagnitude, float massKg)
            => referenceMagnitude * massKg * 10f * Mathf.Deg2Rad * ReferenceScale.SameMassTorque;

        /// <summary>Source HitImpulse (reference N.s, before ReferenceScale.Impulse): <c>damage x 3 / clamp(hp, 0.3, 100)</c>.</summary>
        public static float HitImpulse(float damage, float partHp) => damage * 3f / Mathf.Clamp(partHp, 0.3f, 100f);

        /// <summary>Source CanHurt: a round always hurts an enemy, a human only when the player fired it.</summary>
        public static bool CanHurt(bool targetIsEnemy, bool manualShot) => targetIsEnemy || manualShot;
    }
}
