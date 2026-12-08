using UnityEngine;

namespace _Project.Scripts.Weapon
{
    /// <summary>
    /// What a <see cref="RangedWeapon"/> fires when it is not a pooled <see cref="BulletBody"/> (source class name):
    /// a component on the gun prefab, assigned to <c>RangedWeapon.payload</c>. The gun keeps its cooldowns, aiming,
    /// muzzle flash, sound and recoil and hands the payload only the launch (Task 12: the Ricochet Gun's round).
    /// </summary>
    public abstract class RangedShotPayload : MonoBehaviour
    {
        /// <summary>Speed (u/s) of what this payload fires.</summary>
        public abstract float Speed { get; }

        /// <summary>Launches one shot; false when nothing was fired (no flash, no sound, no recoil then).</summary>
        public abstract bool Launch(RangedShot shot);
    }

    /// <summary>Everything a payload needs for one shot, captured by the gun when it fires.</summary>
    public struct RangedShot
    {
        public WeaponBody Shooter;
        public Vector2 Origin;
        public Vector2 Direction;
        public float Damage;

        /// <summary>Fired by the player (a dragged gun): only such a shot may hurt a human.</summary>
        public bool Manual;

        public RangedShot(WeaponBody shooter, Vector2 origin, Vector2 direction, float damage, bool manual)
        {
            this.Shooter = shooter;
            this.Origin = origin;
            this.Direction = direction;
            this.Damage = damage;
            this.Manual = manual;
        }
    }
}
