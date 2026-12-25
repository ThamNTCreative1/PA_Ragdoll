using System;
using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>This game's side of Boxy Boo's punch: what the reference left to its player's button.</summary>
    [Serializable]
    public sealed class BoxyBooPunchSettings
    {
        [Tooltip("Horizontal gap to the target's head within which the brain starts a punch, units.")]
        [Min(0f)] public float attackRange = 1.3f;

        [Tooltip("Damage per character struck, once per punch (provisional).")]
        [Min(0f)] public float damage = 3f;

        [Tooltip("Speed a struck character is thrown at, along the punch and a little up, units per second.")]
        [Min(0f)] public float throwSpeed = 3f;

        [Tooltip("Seconds a struck character stays knocked down.")]
        [Min(0f)] public float knockDownSeconds = 1.5f;

        [Tooltip("Seconds between the starts of two punches; the arms take turns.")]
        [Min(0f)] public float cooldownSeconds = 0.5f;

        [Tooltip("Characters a punch can hit and aim at.")]
        public LayerMask victimMask;

        [Tooltip("The reference's target scan ahead of the shoulder: width and height, units.")]
        public Vector2 scanSize = new Vector2(1.8f, 1.5f);

        [Tooltip("How far ahead of the shoulder a punch with no target in the scan goes, units.")]
        [Min(0f)] public float defaultReach = 0.9f;

        [Tooltip("Share of the throw that goes up.")]
        [Min(0f)] public float throwLift = 0.4f;

        /// <summary>Rescales the distances for a rig <paramref name="scale"/> times the reference's size.</summary>
        public void ScaleBy(float scale)
        {
            this.attackRange *= scale;
            this.scanSize *= scale;
            this.defaultReach *= scale;
        }
    }

    /// <summary>
    /// Starts and lands Boxy Boo's punches (the reference's BoxyBooControl punch button, driven by the brain). A punch
    /// takes the front-most free arm, the other one than last time when both are free, and aims at the nearest point of
    /// a character in the scan box ahead of the shoulder with a clear line to it, as the reference did; failing that at
    /// the brain's aim point, then straight ahead. A fist that touches a character during the strike or the recovery
    /// damages it once and throws it down (<see cref="CatnapStrike"/>, the game's monster blow).
    /// </summary>
    internal sealed class BoxyBooPunch
    {
        private const float MinDirection = 0.0001f;

        private readonly Component _owner;
        private readonly BoxyBooPunchSettings _settings;
        private readonly BoxyBooLimb[] _arms;
        private readonly HashSet<Collider2D> _own;
        private readonly CatnapStrike _strike;
        private readonly List<BoxyBooLimb> _available = new List<BoxyBooLimb>();
        private readonly List<Collider2D> _scanHits = new List<Collider2D>();
        private readonly List<RaycastHit2D> _lineHits = new List<RaycastHit2D>();
        private ContactFilter2D _scanFilter;
        private ContactFilter2D _sightFilter;
        private BoxyBooLimb _lastArm;
        private Vector2? _aim;
        private float _cooldownLeft;

        public BoxyBooPunch(Component owner, BoxyBooPunchSettings settings, BoxyBooLimb[] arms, HashSet<Collider2D> own, int sightMask)
        {
            this._owner = owner;
            this._settings = settings;
            this._arms = arms;
            this._own = own;
            this._strike = new CatnapStrike(owner, settings.victimMask, settings.knockDownSeconds, null);
            this._scanFilter = new ContactFilter2D { useLayerMask = true, layerMask = settings.victimMask, useTriggers = false };
            this._sightFilter = new ContactFilter2D { useLayerMask = true, layerMask = sightMask | settings.victimMask, useTriggers = false };
        }

        public bool IsAttacking
        {
            get
            {
                foreach (BoxyBooLimb arm in this._arms)
                {
                    if (IsPunching(arm)) return true;
                }
                return false;
            }
        }

        public bool IsStriking
        {
            get
            {
                foreach (BoxyBooLimb arm in this._arms)
                {
                    if (IsPunching(arm) && arm.Machine.Get<BoxyBooArmPunchState>().IsDamaging) return true;
                }
                return false;
            }
        }

        /// <summary>Characters struck since the last spawn. Diagnostics and tests.</summary>
        public int HitCount => this._strike.HitCount;

        public void Bind()
        {
            foreach (BoxyBooLimb arm in this._arms)
            {
                arm.Machine.Get<BoxyBooArmPunchState>().Landed += this.OnLanded;
            }
        }

        public void Unbind()
        {
            foreach (BoxyBooLimb arm in this._arms)
            {
                if (arm && (arm.Machine != null)) arm.Machine.Get<BoxyBooArmPunchState>().Landed -= this.OnLanded;
            }
        }

        public void Reset()
        {
            this._lastArm = null;
            this._aim = null;
            this._cooldownLeft = 0f;
            this._strike.ResetCount();
        }

        public void Tick(float dt)
        {
            this._cooldownLeft = Mathf.Max(0f, this._cooldownLeft - dt);
        }

        public void Aim(Vector2 point)
        {
            this._aim = point;
        }

        public void ClearAim()
        {
            this._aim = null;
        }

        public bool IsStrikingWith(Rigidbody2D body)
        {
            foreach (BoxyBooLimb arm in this._arms)
            {
                if (IsPunching(arm) && arm.Machine.Get<BoxyBooArmPunchState>().IsDamaging && arm.IsTipBody(body)) return true;
            }
            return false;
        }

        /// <summary>Throws a punch toward <paramref name="facing"/>. False while cooling down or with no free arm.</summary>
        public bool TryBegin(float facing)
        {
            if (this._cooldownLeft > 0f) return false;

            BoxyBooLimb arm = this.FindArm(facing);
            if (!arm) return false;

            Vector2 target = this.FindTarget(arm, facing);
            arm.Machine.Get<BoxyBooArmPunchState>().SetTarget(target);
            arm.Machine.Set<BoxyBooArmPunchState>();
            this._lastArm = arm;
            this._cooldownLeft = this._settings.cooldownSeconds;
            this._strike.Clear();
            MonsterAttackEvents.RaiseStarted(this, this._owner, arm.AttachWorld);
            return true;
        }

        /// <summary>Drops every punch under way back to rest; the cooldown keeps running.</summary>
        public void Cancel()
        {
            bool wasPunching = false;
            foreach (BoxyBooLimb arm in this._arms)
            {
                if (!IsPunching(arm)) continue;
                arm.Machine.Set<BoxyBooLimbRestState>();
                wasPunching = true;
            }
            if (wasPunching) MonsterAttackEvents.RaiseCancelled(this);
        }

        private static bool IsPunching(BoxyBooLimb arm)
        {
            return arm && !arm.IsTorn && (arm.Machine != null) && arm.Machine.IsIn<BoxyBooArmPunchState>();
        }

        private void OnLanded(IReadOnlyList<Collider2D> fist, Vector2 direction)
        {
            Vector2 throwDirection = new Vector2(Mathf.Sign(direction.x), this._settings.throwLift).normalized;
            this._strike.Overlaps(fist, this._settings.damage, throwDirection, this._settings.throwSpeed);
        }

        private BoxyBooLimb FindArm(float facing)
        {
            this._available.Clear();
            foreach (BoxyBooLimb arm in this._arms)
            {
                if (arm && !arm.IsTorn && !arm.IsHeld && (arm.Freeze01 < 1f) && !arm.Machine.IsIn<BoxyBooArmPunchState>()) this._available.Add(arm);
            }
            if ((this._available.Count > 1) && this._lastArm) this._available.Remove(this._lastArm);

            BoxyBooLimb best = null;
            float maximum = float.NegativeInfinity;
            foreach (BoxyBooLimb arm in this._available)
            {
                float score = arm.AttachWorld.x * facing;
                if (score <= maximum) continue;
                maximum = score;
                best = arm;
            }
            return best;
        }

        // O(characters' colliders in the scan box): the nearest point of one with a clear line from the shoulder.
        private Vector2 FindTarget(BoxyBooLimb arm, float facing)
        {
            Vector2 origin = arm.AttachWorld;
            Vector2 size = this._settings.scanSize;
            Vector2 centre = origin + (Vector2.right * (facing * size.x * 0.5f));
            this._scanHits.Clear();
            this._scanHits.AddRange(Physics2D.OverlapBoxAll(centre, size, 0f, this._scanFilter.layerMask));
            float nearest = float.MaxValue;
            Vector2? found = null;
            foreach (Collider2D candidate in this._scanHits)
            {
                if (!candidate || this._own.Contains(candidate)) continue;

                Vector2 point = MonsterGeometry.ClosestPoint(candidate, origin);
                float distance = (point - origin).sqrMagnitude;
                if ((distance >= nearest) || !this.HasLineOfSight(origin, candidate, point)) continue;
                nearest = distance;
                found = point;
            }
            if (found.HasValue) return found.Value;

            if (this._aim.HasValue && (((this._aim.Value.x - origin.x) * facing) > MinDirection)) return this._aim.Value;
            return origin + (Vector2.right * (facing * this._settings.defaultReach));
        }

        private bool HasLineOfSight(Vector2 origin, Collider2D target, Vector2 point)
        {
            this._lineHits.Clear();
            this._lineHits.AddRange(Physics2D.LinecastAll(origin, point, this._sightFilter.layerMask));
            foreach (RaycastHit2D hit in this._lineHits)
            {
                Collider2D collider = hit.collider;
                if (!collider || this._own.Contains(collider)) continue;

                return (collider == target) || (collider.attachedRigidbody && (collider.attachedRigidbody == target.attachedRigidbody));
            }
            return true;
        }
    }
}
