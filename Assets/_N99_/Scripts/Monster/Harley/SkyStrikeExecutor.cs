using System.Collections.Generic;
using Sandbox.Character;
using Sandbox.Monster.Harley.Core;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Sky Strike (Tech Spec section 4): at the release Harley throws his arm up and marks a zone on the floor where the
    /// target stood, fixed there (GD ruling A6). After the warning, lightning strikes the zone and hits every character
    /// with a part inside it, once. It needs no line of sight. The zone's centre and radius are the numbers the damage and
    /// the picture share. Aborted during the warning, the zone fizzles and nothing is hit.
    /// </summary>
    internal sealed class SkyStrikeExecutor : IElectricMoveExecutor
    {
        private const int HitCapacity = 16;
        // Where the zone sits when the ground under the target cannot be found: about its feet.
        private const float FallbackFootDrop = 0.8f;
        // The zone's hit box starts a little below the floor so a foot resting on it is inside.
        private const float FloorMargin = 0.1f;
        private const float GatherCrouchScale = 1.6f;
        private const float GatherLean = 8f;
        private const float GatherArmBack = 0.3f;
        private const float GatherArmDrop = 0.9f;
        private const float GatherBackArmShare = 1.5f;
        private const float CallLean = 4f;
        private const float CallReach = 1.4f;
        private const float CallSide = 0.15f;

        private readonly IElectricCaster _caster;
        private readonly List<SensedCharacter> _found = new List<SensedCharacter>(HitCapacity);
        private Sandbox.Ragdoll.Ragdoll _aim;
        private Vector2 _zone;
        private float _elapsed;
        private bool _isMarked;

        public SkyStrikeExecutor(IElectricCaster caster)
        {
            this._caster = caster;
        }

        public bool IsDone { get; private set; }

        /// <summary>The marked zone's centre on the floor. Diagnostics and tests.</summary>
        public Vector2 Zone => this._zone;

        /// <summary>Whether a zone is marked and waiting for its strike. Diagnostics and tests.</summary>
        public bool IsMarked => this._isMarked;

        public void Begin()
        {
            this._aim = this._caster.Target;
            this._elapsed = 0f;
            this._isMarked = false;
            this.IsDone = false;
        }

        public void Release()
        {
            if (!HarleyElectricSensing.IsLive(this._aim))
            {
                this._caster.Cue(ElectricMove.SkyStrike, ElectricCue.Fizzle, this._caster.HandPosition, 0f);
                this.IsDone = true;
                return;
            }

            HarleyElectricSettings s = this._caster.Settings;
            Vector2 torso = this._aim.TorsoRigidbody2D.position;
            float floor = this._caster.Sensing.TryGetGroundY(torso, out float groundY) ? groundY : torso.y - FallbackFootDrop;
            this._zone = new Vector2(torso.x, floor);
            this._elapsed = 0f;
            this._isMarked = true;
            this._caster.Cue(ElectricMove.SkyStrike, ElectricCue.ZoneMarked, this._zone, 1f);
            HarleyElectricFx fx = this._caster.Fx;
            if (fx) fx.MarkSky(this._zone, s.skyRadius, s.skyWarningSeconds);
        }

        public void Tick(float dt)
        {
            if (!this._isMarked || this.IsDone) return;

            HarleyElectricSettings s = this._caster.Settings;
            this._elapsed += dt;
            if (this._elapsed >= s.skyWarningSeconds) this.Strike(s);
        }

        public void Abort()
        {
            this._isMarked = false;
            this.IsDone = true;
        }

        // Gather low (a deep crouch, both arms down and back) and shake, then rise and throw the front arm straight up;
        // it stays up through the warning and the strike, and eases down over the recovery.
        public HarleyAttackPose BuildPose(MovePhase phase, float progress, Vector2 chest, float facing)
        {
            HarleyElectricSettings s = this._caster.Settings;
            float eased = HarleyRigMath.SmoothStep01(progress);
            Vector2 lowFront = chest + new Vector2(-facing * GatherArmBack, -GatherArmDrop);
            Vector2 lowBack = chest + new Vector2(-facing * GatherArmBack * GatherBackArmShare, -GatherArmDrop);
            Vector2 up = chest + new Vector2(facing * CallSide, CallReach);
            float gatherCrouch = s.crouchDepth * GatherCrouchScale;
            switch (phase)
            {
                case MovePhase.WindUp:
                    return new HarleyAttackPose(eased * gatherCrouch, -eased * GatherLean, 0f, 0f, new HarleyArmPose(lowFront, eased), new HarleyArmPose(lowBack, eased));
                case MovePhase.Tremble:
                    return new HarleyAttackPose(gatherCrouch, -GatherLean, 0f, eased, new HarleyArmPose(lowFront, 1f), new HarleyArmPose(lowBack, 1f));
                case MovePhase.Release:
                case MovePhase.Active:
                    return HarleyAttackPose.WithFrontArm(0f, CallLean, s.headBack, 0f, new HarleyArmPose(up, 1f));
                default:
                    float fade = 1f - eased;
                    return HarleyAttackPose.WithFrontArm(0f, CallLean * fade, s.headBack * fade, 0f, new HarleyArmPose(up, fade));
            }
        }

        // O(characters in the zone).
        private void Strike(HarleyElectricSettings s)
        {
            this._isMarked = false;
            this.IsDone = true;
            HarleyElectricFx fx = this._caster.Fx;
            if (fx) fx.StrikeSky();
            this._caster.Cue(ElectricMove.SkyStrike, ElectricCue.Strike, this._zone, 1f);
            this._caster.Shake(this._zone, s.skyShakeStrength);

            Vector2 min = new Vector2(this._zone.x - s.skyRadius, this._zone.y - FloorMargin);
            Vector2 max = new Vector2(this._zone.x + s.skyRadius, this._zone.y + s.skyStrikeHeight);
            this._caster.Sensing.GatherInBox(min, max, this._found);
            ElectricHitEffect effect = new ElectricHitEffect(ElectricMove.SkyStrike, s.skyStunSeconds, Vector2.zero);
            for (int i = 0; i < this._found.Count; i++)
            {
                if (!HarleyElectricSensing.TryGetTorsoPart(this._found[i].Ragdoll, out Sandbox.Ragdoll.RagdollPart part)) continue;

                this._caster.Applier.Hit(part, this._zone, s.skyDamage, effect);
            }
        }
    }
}
