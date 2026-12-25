using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The back kick (GD 2026-12-01, the "strong, decisive" version): for a target close behind, a hind leg gathers up
    /// and forward under the belly, holds coiled, then snaps out straight back into it in two frames, holds out, and
    /// comes back down. The body stays level and sinks onto the other three legs. A character the kicking leg meets
    /// takes the kick's damage and is thrown back and knocked down.
    /// <list type="bullet">
    /// <item>The near hind leg kicks, or the far one when the near is gone. Its knee keeps its side in the leg's own
    /// frame (<see cref="CatnapLeg.Solve"/>), so it points forward standing and down with the leg kicked out back.</item>
    /// <item>The kicking leg passes through characters until its paw is back on the ground and clear of them, so it
    /// cannot shove the victim out of the kick; hits are read by overlap. Luna port: the source's CatnapGhost
    /// (excludeLayers) becomes <see cref="MonsterGhost"/>'s layer switch.</item>
    /// </list>
    /// </summary>
    internal sealed class CatnapKick : CatnapMove
    {
        private static readonly CatnapAttackPhase[] s_phases =
        {
            CatnapAttackPhase.Chamber, CatnapAttackPhase.ChamberHold, CatnapAttackPhase.Kick, CatnapAttackPhase.KickFollow,
            CatnapAttackPhase.KickRecover,
        };

        private const int NearHindLeg = 1;
        private const int FarHindLeg = 2;
        // The paw's path bows up by this much on the way to the chamber and back down, units.
        private const float PathBow = 0.3f;
        // The kick aims no lower than this over the ground and no higher than this under the hip, units.
        private const float MinKickHeight = 0.5f;
        private const float HipClearance = 0.4f;
        // Share of the leg's reach the kicked-out leg spans: locked out, as in the mock-up, with a little slack so the IK
        // never fights a fully straight knee.
        private const float LockedReach = 0.95f;

        private readonly CatnapAttackSettings _settings;
        private readonly CatnapLeg[] _legs;
        private readonly Transform _rig;
        private readonly CatnapStrike _strike;
        private readonly int _ground;
        private readonly MonsterGhost[] _ghosts;
        private readonly Collider2D[][] _striking;
        private readonly Collider2D[][] _paws;
        private readonly float[] _lengths;
        private int _leg = -1;
        private Vector2 _rest;
        private Vector2 _target;
        private float _facing;

        public CatnapKick(CatnapAttackSettings settings, CatnapLeg[] legs, Transform rig, CatnapStrike strike, int ground,
            int characterMask)
        {
            this._settings = settings;
            this._legs = legs;
            this._rig = rig;
            this._strike = strike;
            this._ground = ground;
            this._lengths = new[]
            {
                settings.ChamberSeconds, settings.ChamberHoldSeconds, settings.KickSeconds, settings.KickFollowSeconds,
                settings.KickRecoverSeconds,
            };
            this._ghosts = new MonsterGhost[legs.Length];
            this._striking = new Collider2D[legs.Length][];
            this._paws = new Collider2D[legs.Length][];
            foreach (int index in new[] { NearHindLeg, FarHindLeg })
            {
                CatnapLeg leg = legs[index];
                this._ghosts[index] = new MonsterGhost(new List<MonsterPart> { leg.Lower, leg.Paw }, characterMask, MonsterGhost.Mode.Characters);
                List<Collider2D> colliders = new List<Collider2D>(leg.Lower.GetComponents<Collider2D>());
                colliders.AddRange(leg.Paw.GetComponents<Collider2D>());
                this._striking[index] = colliders.ToArray();
                this._paws[index] = leg.Paw.GetComponents<Collider2D>();
            }
        }

        public override float Crouch
        {
            get
            {
                float depth = this._settings.KickCrouch;
                switch (this.Phase)
                {
                    case CatnapAttackPhase.Chamber: return depth * Smooth(this.Progress);
                    case CatnapAttackPhase.KickRecover: return depth * (1f - Smooth(this.Progress));
                    case CatnapAttackPhase.Idle: return 0f;
                    default: return depth;
                }
            }
        }

        public override bool IsDamaging => (this.Phase == CatnapAttackPhase.Kick)
            || ((this.Phase == CatnapAttackPhase.KickFollow) && (this.Clock < this._settings.KickHitLinger));

        public override bool IsStrikingWith(Rigidbody2D body)
        {
            return this.IsDamaging && body && (this._leg >= 0) && this._legs[this._leg].Contains(body);
        }

        /// <summary>A hind leg is left to kick with.</summary>
        public bool CanKick => this.PickLeg() >= 0;

        /// <summary>Starts the kick at <paramref name="target"/> (the victim's torso) behind the monster, the leg locked out
        /// over it (see <see cref="LockedOut"/>). False with no hind leg left.</summary>
        public bool Begin(Vector2 target, float facing)
        {
            int index = this.PickLeg();
            if (index < 0) return false;

            CatnapLeg leg = this._legs[index];
            this._leg = index;
            this._facing = facing;
            this._rest = leg.AnkleWorld;
            this._target = this.LockedOut(leg, target, facing);
            this._ghosts[index].Ghost(Vector2.zero, 0f);
            this.Play(s_phases, this._lengths);
            return true;
        }

        public override bool PoseLeg(int index)
        {
            if (!this.IsActive || (index != this._leg)) return false;

            Vector2 angles = this._settings.KickPawAngles;
            float u = this.Progress;
            Vector2 chamber = this.Chamber();
            Vector2 ankle;
            float paw;
            switch (this.Phase)
            {
                case CatnapAttackPhase.Chamber:
                    ankle = Bowed(this._rest, chamber, Smooth(u));
                    paw = angles.x * Smooth(u);
                    break;
                case CatnapAttackPhase.ChamberHold:
                    ankle = chamber;
                    paw = angles.x;
                    break;
                case CatnapAttackPhase.Kick:
                    // Ease-out cubic: the leg is nearly straight by the first half of the kick. Swung back about the hip
                    // before it reaches out (see Swung): along a straight line, or a curve over the target, the knee
                    // opened while the hip still lagged and the paw dropped to the floor before it went back (Play Mode
                    // 2026-12-02).
                    float snap = 1f - ((1f - u) * (1f - u) * (1f - u));
                    ankle = this.Swung(chamber, snap);
                    paw = Mathf.Lerp(angles.x, angles.y, snap);
                    break;
                case CatnapAttackPhase.KickFollow:
                    ankle = this._target;
                    paw = angles.y;
                    break;
                default:
                    ankle = Bowed(this._target, this._rest, Smooth(u));
                    paw = angles.y * (1f - Smooth(u));
                    break;
            }

            this._legs[index].Solve(ankle, paw);
            return true;
        }

        public override void Settle()
        {
            for (int i = 0; i < this._ghosts.Length; i++)
            {
                MonsterGhost ghost = this._ghosts[i];
                if ((ghost == null) || !ghost.IsGhosted) continue;
                if (this.IsActive && (i == this._leg)) continue;
                if (this.IsPawDown(i)) ghost.RestoreWhenClear();
            }
        }

        /// <summary>A respawn: collides again at once.</summary>
        public void Restore()
        {
            foreach (MonsterGhost ghost in this._ghosts)
            {
                if (ghost != null) ghost.Restore();
            }
        }

        protected override void Run(float dt)
        {
            if (!this.IsDamaging) return;

            float radians = this._settings.KickLaunchAngle * Mathf.Deg2Rad;
            Vector2 back = new Vector2(-this._facing * Mathf.Cos(radians), Mathf.Sin(radians));
            this._strike.Overlaps(this._striking[this._leg], this._settings.KickDamage, back, this._settings.KickLaunchSpeed);
        }

        // Where the paw gathers: its standing spot under the hip as the hip now is, moved forward and up in the rig frame,
        // so it follows the body's crouch.
        private Vector2 Chamber()
        {
            CatnapLeg leg = this._legs[this._leg];
            Vector2 hip = this._rig.InverseTransformPoint(leg.HipWorld);
            return this._rig.TransformPoint(hip + leg.RestOffset + this._settings.ChamberOffset);
        }

        // Where the kicked-out leg ends: straight back from the hip (as it will be, once the body has sunk into the kick) to
        // the aim's height, over the target's torso, so the leg lands locked out whatever the target's distance; a nearer
        // target is met on the way, the leg passing through characters. Aimed at the torso itself, a near target was met
        // by a bent leg, its paw low by the feet (Play Mode 2026-12-02).
        private Vector2 LockedOut(CatnapLeg leg, Vector2 target, float facing)
        {
            Vector2 hip = leg.HipWorld - new Vector2(0f, this._settings.KickCrouch);
            float ground = leg.AnkleWorld.y - leg.AnkleHeight;
            float top = hip.y - HipClearance;
            float y = Mathf.Clamp(target.y + this._settings.KickAimRise, ground + MinKickHeight, Mathf.Max(top, ground + MinKickHeight));
            float reach = LockedReach * leg.Reach;
            float drop = Mathf.Min(hip.y - y, reach);
            float back = Mathf.Sqrt((reach * reach) - (drop * drop));
            return new Vector2(hip.x - (facing * back), hip.y - drop);
        }

        private int PickLeg()
        {
            if (this._legs[NearHindLeg].IsIntact && !this._legs[NearHindLeg].IsHeld()) return NearHindLeg;
            if (this._legs[FarHindLeg].IsIntact && !this._legs[FarHindLeg].IsHeld()) return FarHindLeg;
            return -1;
        }

        // A lost or held leg has no step back to wait for.
        private bool IsPawDown(int index)
        {
            CatnapLeg leg = this._legs[index];
            if (!leg.IsIntact || leg.IsHeld()) return true;

            foreach (Collider2D collider in this._paws[index])
            {
                if (collider && CatnapProbe.IsTouching(collider, this._ground)) return true;
            }
            return false;
        }

        // The kicking ankle on its way from the chamber to the target, about the hip: its direction turns with the kick
        // and its reach lags behind (squared), so the knee stays folded until the hip has swung back.
        private Vector2 Swung(Vector2 chamber, float t)
        {
            Vector2 hip = this._legs[this._leg].HipWorld;
            Vector2 from = chamber - hip;
            Vector2 to = this._target - hip;
            float angle = Mathf.LerpAngle(Mathf.Atan2(from.y, from.x) * Mathf.Rad2Deg, Mathf.Atan2(to.y, to.x) * Mathf.Rad2Deg, t);
            float reach = Mathf.Lerp(from.magnitude, to.magnitude, t * t);
            return hip + (PrototypeRig.Direction(angle) * reach);
        }

        private static Vector2 Bowed(Vector2 from, Vector2 to, float t)
        {
            return Vector2.Lerp(from, to, t) + new Vector2(0f, PathBow * Mathf.Sin(t * Mathf.PI));
        }
    }
}
