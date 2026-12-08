using Sandbox.Character;
using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Weapon
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// A gun (source class name, script GUID and serialized field names, so WeaponPistol / WeaponShotgun keep their
    /// damage, pellets, spread, cooldowns and recoil). Firing rule (spec 5.4 - a playable has no fire button):
    ///   - AUTO, held by a living human: <see cref="WeaponSystem.NearestEnemy"/> (zombies + monsters) within
    ///     aimRange; the holding hand is turned toward it (source HumanWeaponAim: hand = aim + 90, gain 20) and the
    ///     human faces it. While a target is in sight, the first tick the muzzle is within the 30 deg cone starts
    ///     the auto cooldown (prefab autoCooldownMin..Max); the shot leaves when it is due (source AutoTimer).
    ///     Every auto shot kicks the hand back (autoHandRecoilImpulse).
    ///   - MANUAL, loose and grabbed by the player: fires continuously along <see cref="WeaponBody.Forward"/> on
    ///     the manual cooldown, the first shot as soon as it is grabbed; each shot spins the loose gun
    ///     (manualRecoilTorque). Only these shots can hurt a human (source CanHurt).
    /// A shot: pellets (pelletsMin..Max) spread over spreadDegrees, each a pooled <see cref="BulletBody"/> - or one
    /// launch of the <see cref="RangedShotPayload"/> when the prefab has one - plus the shared muzzle flash and the
    /// gun's sound.
    /// </summary>
    public class RangedWeapon : WeaponBody
    {
        /// <summary>Source HumanWeaponAimConfig.HoldGain.</summary>
        public const float HoldGain = 20f;

        /// <summary>Hand angle = aim angle + this (the hand hangs along -Y, the gun along the forearm).</summary>
        public const float GripAngleOffset = 90f;

        [Header("Round")]
        [SerializeField] private BulletBody bulletPrefab;
        [Tooltip("Optional: what a gun fires that is not a pooled bullet (Ricochet Gun). Pellets do not apply then.")]
        [SerializeField] private RangedShotPayload payload;
        [Tooltip("Muzzle point; +X local is the fire direction. Empty = the weapon's own transform.")]
        [SerializeField] private Transform muzzle;
        [SerializeField, Min(1)] private int pelletsMin = 1;
        [SerializeField, Min(1)] private int pelletsMax = 1;
        [SerializeField, Min(0f)] private float spreadDegrees;

        [Header("Cooldown (s)")]
        [SerializeField, Min(0.001f)] private float manualCooldownMin = 0.2f;
        [SerializeField, Min(0.001f)] private float manualCooldownMax = 0.25f;
        [SerializeField, Min(0.001f)] private float autoCooldownMin = 0.75f;
        [SerializeField, Min(0.001f)] private float autoCooldownMax = 1f;

        [Header("Recoil")]
        [SerializeField, Min(0f)] private float manualRecoilTorque = 500f;
        [SerializeField, Min(0f)] private float autoHandRecoilImpulse;

        [Header("Muzzle effect")]
        [SerializeField] private MuzzleEffect muzzleEffect;
        [Tooltip("One picked at random per shot (source SO_Audio_Pistol / SO_Audio_Shotgun).")]
        [SerializeField] private AudioClip[] fireClips = new AudioClip[0];
        [SerializeField] private float fireVolume = 0.4f;

        private bool _autoRunning;
        private float _nextAuto;
        private float _nextManual;
        private bool _wasGrabbed;

        public int ShotsFired { get; private set; }
        public int AutoShots { get; private set; }
        public int ManualShots { get; private set; }
        public Ragdoll CurrentTarget { get; private set; }

        public int PelletsMin => this.pelletsMin;
        public int PelletsMax => this.pelletsMax;
        public float SpreadDegrees => this.spreadDegrees;
        public float AutoCooldownMin => this.autoCooldownMin;
        public float AutoCooldownMax => this.autoCooldownMax;
        public BulletBody BulletPrefab => this.bulletPrefab;
        public RangedShotPayload Payload => this.payload;

        private Transform MuzzleTransform => this.muzzle ? this.muzzle : this.transform;

        public override Vector2 Muzzle => this.MuzzleTransform.position;

        public override Vector2 Forward => this.MuzzleTransform.right;

        protected override void OnTick(float now, float deltaTime)
        {
            if (this.IsHeld)
            {
                this._wasGrabbed = false;
                this.TickHeld(now);
                return;
            }

            this._autoRunning = false;
            this.CurrentTarget = null;
            bool grabbed = this.IsGrabbedByPlayer;
            // Letting go resets the manual cooldown, so the next grab fires at once (source ManualTimer.Stop).
            if (grabbed && !this._wasGrabbed) this._nextManual = now;
            this._wasGrabbed = grabbed;
            if (!grabbed || !WeaponRules.CanFire(now, this._nextManual)) return;

            if (!this.Fire(true)) return;
            this.Body.AddTorque(WeaponRules.RecoilTorque(this.manualRecoilTorque, this.Body.mass));
            this._nextManual = WeaponRules.NextShotTime(now, WeaponRules.Cooldown(this.manualCooldownMin, this.manualCooldownMax, Random.value));
        }

        private void TickHeld(float now)
        {
            // Searched from the hand's pivot (the shoulder), not the muzzle: a hanging gun can dip into the floor,
            // and a sight line starting inside a tile is always blocked.
            Rigidbody2D hand = this.HoldingHand.Rigidbody;
            Ragdoll target;
            Vector2 point;
            bool hasTarget = WeaponSystem.TryNearestEnemyPoint(hand.position, this.AimRange, this.TargetCache, out point, out target);
            this.CurrentTarget = target;
            if (!hasTarget)
            {
                this._autoRunning = false;
                this.Hold.ClearAim();
                return;
            }

            Ragdoll holder = this.Holder;
            if (holder.TorsoRigidbody2D) CharacterMirror.FaceToward(holder, holder.TorsoRigidbody2D.position.x, point.x);
            Vector2 aim = point - hand.position;
            this.Hold.ApplyAim(Mathf.Atan2(aim.y, aim.x) * Mathf.Rad2Deg + GripAngleOffset, HoldGain);

            bool aligned = WeaponRules.InCone(this.Muzzle, this.Forward, point, this.AimRange, WeaponRules.AutoFireHalfAngle);
            if (aligned && !this._autoRunning)
            {
                this._autoRunning = true;
                this._nextAuto = WeaponRules.NextShotTime(now, WeaponRules.Cooldown(this.autoCooldownMin, this.autoCooldownMax, Random.value));
            }
            if (!this._autoRunning || !WeaponRules.CanFire(now, this._nextAuto)) return;

            this._autoRunning = false;
            this.Fire(false);
        }

        /// <summary>One shot along <see cref="WeaponBody.Forward"/> from <see cref="WeaponBody.Muzzle"/>.
        /// False when nothing could be fired.</summary>
        public bool Fire(bool manual)
        {
            WeaponSystem system = WeaponSystem.Instance;
            if (!system) return false;
            Vector2 origin = this.Muzzle;
            Vector2 aim = this.Forward.normalized;

            if (this.payload)
            {
                if (!this.payload.Launch(new RangedShot(this, origin, aim, this.Damage, manual))) return false;
            }
            else
            {
                if (!this.bulletPrefab) return false;
                int count = WeaponRules.PelletCount(this.pelletsMin, this.pelletsMax, Random.value);
                for (int i = 0; i < count; i++)
                {
                    Vector2 dir = aim;
                    if (count > 1 && this.spreadDegrees > 0f)
                    {
                        float half = this.spreadDegrees * 0.5f;
                        dir = Rotate(aim, Random.Range(-half, half));
                    }
                    system.FireBullet(this.bulletPrefab, origin, dir, this.Damage, manual, this);
                }
            }

            if (this.muzzleEffect) this.muzzleEffect.Play(this.MainRenderer);
            system.PlayClip(this.fireClips, this.fireVolume);

            RagdollPart hand = this.HoldingHand;
            if (!manual && hand && hand.Rigidbody && this.autoHandRecoilImpulse > 0f)
                hand.Rigidbody.AddForce(-this.autoHandRecoilImpulse * ReferenceScale.Impulse * aim, ForceMode2D.Impulse);

            this.ShotsFired++;
            if (manual) this.ManualShots++;
            else this.AutoShots++;
            return true;
        }

        protected override void OnReleased()
        {
            this._autoRunning = false;
            this.CurrentTarget = null;
        }

        private static Vector2 Rotate(Vector2 v, float degrees)
        {
            float r = degrees * Mathf.Deg2Rad;
            float c = Mathf.Cos(r);
            float s = Mathf.Sin(r);
            return new Vector2(v.x * c - v.y * s, v.x * s + v.y * c);
        }

#if UNITY_EDITOR
        public void EditorConfigureFireSound(AudioClip[] clips, float volume)
        {
            this.fireClips = clips ?? new AudioClip[0];
            this.fireVolume = volume;
        }
#endif
    }
}
