using UnityEngine;

namespace _Project.Scripts.Ricochet
{
    using _Project.Scripts.Weapon;

    /// <summary>
    /// The Ricochet Gun's launch (source class name, GUID and serialized fields): one bouncing round per shot, flown
    /// by <see cref="RicochetSystem"/>. The gun keeps its cooldowns, recoil, muzzle flash and shot sound.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class RicochetPayload : RangedShotPayload
    {
        [SerializeField] private RicochetRound roundPrefab;

        [Tooltip("Projectile speed (u/s). Kept after every bounce.")]
        [SerializeField, Min(0.01f)] private float speed = 20f;

        [Tooltip("Seconds from the shot; bounces do not renew it.")]
        [SerializeField, Min(0.01f)] private float lifetimeSeconds = 3f;

        [Tooltip("The random turn left or right of the mirror direction (degrees).")]
        [SerializeField, Range(0f, 89f)] private float bounceOffsetMinDegrees = 15f;

        [SerializeField, Range(0f, 89f)] private float bounceOffsetMaxDegrees = 60f;

        public override float Speed => this.speed;

        public override bool Launch(RangedShot shot)
        {
            if (!this.roundPrefab) return false;
            RicochetSystem system = RicochetSystem.Instance;
            if (!system) return false;
            system.Fire(this.roundPrefab, shot, this.speed, this.lifetimeSeconds,
                this.bounceOffsetMinDegrees, this.bounceOffsetMaxDegrees);
            return true;
        }
    }
}
