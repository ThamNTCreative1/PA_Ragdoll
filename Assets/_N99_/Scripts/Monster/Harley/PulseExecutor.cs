using System.Collections.Generic;
using Sandbox.Character;
using Sandbox.Monster.Harley.Core;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Pulse (Tech Spec section 4): a ring that grows from nothing to its full radius around Harley's chest and hits
    /// every character its radius passes over, once each, on the torso. Hits land on the step the radius first reaches a
    /// character's torso, so a close character is hit early and a far one later; the same radius
    /// (<see cref="HarleyElectricSettings.PulseRadiusAt"/>) drives the picture. Whether Pulse begins at all is the
    /// host's decision, from the Core's trigger; this carries it out. Aborted, it keeps the hits already dealt.
    /// </summary>
    internal sealed class PulseExecutor : IElectricMoveExecutor
    {
        private const int HitCapacity = 16;
        // The blast throws away along the floor, with a little lift so a character at his feet leaves it.
        private const float KnockLift = 0.3f;
        private const float WindUpTremble = 0.5f;
        private const float CurlCrouchScale = 1.6f;
        private const float CurlLean = 8f;
        private const float HugReach = 0.25f;
        private const float HugDrop = 0.15f;
        private const float BurstLean = 6f;
        private const float BurstReach = 1.1f;
        private const float BurstLift = 0.7f;

        private readonly IElectricCaster _caster;
        private readonly List<Sandbox.Ragdoll.Ragdoll> _hit = new List<Sandbox.Ragdoll.Ragdoll>(HitCapacity);
        private readonly List<SensedCharacter> _found = new List<SensedCharacter>(HitCapacity);
        private float _elapsed;
        private bool _isReleased;

        public PulseExecutor(IElectricCaster caster)
        {
            this._caster = caster;
        }

        public bool IsDone { get; private set; }

        public void Begin()
        {
            this._hit.Clear();
            this._elapsed = 0f;
            this._isReleased = false;
            this.IsDone = false;
        }

        public void Release()
        {
            this._isReleased = true;
            this._elapsed = 0f;
            HarleyElectricSettings s = this._caster.Settings;
            Vector2 chest = this._caster.ChestPosition;
            this._caster.Shake(chest, s.pulseShakeStrength);
            HarleyElectricFx fx = this._caster.Fx;
            if (fx) fx.StartPulse(chest, s.pulseRadius);
        }

        public void Tick(float dt)
        {
            if (!this._isReleased || this.IsDone) return;

            HarleyElectricSettings s = this._caster.Settings;
            this._elapsed += dt;
            this.HitWithin(s, s.PulseRadiusAt(this._elapsed));
            if (this._elapsed >= s.pulseRadiusSeconds) this.IsDone = true;
        }

        public void Abort()
        {
            this.IsDone = true;
            HarleyElectricFx fx = this._caster.Fx;
            if (fx) fx.HidePulse();
        }

        // Curl into a deep crouch with the arms hugged in and a growing tremble, then burst: stand tall and fling the
        // arms wide, and ease back out over the recovery.
        public HarleyAttackPose BuildPose(MovePhase phase, float progress, Vector2 chest, float facing)
        {
            HarleyElectricSettings s = this._caster.Settings;
            float eased = HarleyRigMath.SmoothStep01(progress);
            Vector2 hugFront = chest + new Vector2(facing * HugReach, -HugDrop);
            Vector2 hugBack = chest + new Vector2(facing * HugReach * 0.5f, -HugDrop);
            Vector2 wideFront = chest + new Vector2(facing * BurstReach, BurstLift);
            Vector2 wideBack = chest + new Vector2(-facing * BurstReach, BurstLift);
            float curlCrouch = s.crouchDepth * CurlCrouchScale;
            switch (phase)
            {
                case MovePhase.WindUp:
                    return new HarleyAttackPose(eased * curlCrouch, -eased * CurlLean, -eased * s.headBack, eased * WindUpTremble, new HarleyArmPose(hugFront, eased), new HarleyArmPose(hugBack, eased));
                case MovePhase.Tremble:
                    return new HarleyAttackPose(curlCrouch, -CurlLean, -s.headBack, Mathf.Lerp(WindUpTremble, 1f, eased), new HarleyArmPose(hugFront, 1f), new HarleyArmPose(hugBack, 1f));
                case MovePhase.Release:
                case MovePhase.Active:
                    return new HarleyAttackPose(0f, BurstLean, 0f, 0f, new HarleyArmPose(wideFront, 1f), new HarleyArmPose(wideBack, 1f));
                default:
                    float fade = 1f - eased;
                    return new HarleyAttackPose(0f, BurstLean * fade, 0f, 0f, new HarleyArmPose(wideFront, fade), new HarleyArmPose(wideBack, fade));
            }
        }

        // O(characters in the overlap x characters already hit); both are bounded by the sensing buffer.
        private void HitWithin(HarleyElectricSettings s, float radius)
        {
            if (radius <= 0f) return;

            Vector2 chest = this._caster.ChestPosition;
            this._caster.Sensing.GatherByTorso(this._caster.RangeOrigin, radius, this._found);
            for (int i = 0; i < this._found.Count; i++)
            {
                SensedCharacter character = this._found[i];
                if (this._hit.Contains(character.Ragdoll) || !HarleyElectricSensing.TryGetTorsoPart(character.Ragdoll, out Sandbox.Ragdoll.RagdollPart part)) continue;

                float away = (character.Position.x >= chest.x) ? 1f : -1f;
                Vector2 knockback = new Vector2(away, KnockLift).normalized * s.pulseKnockbackSpeed;
                ElectricHitEffect effect = new ElectricHitEffect(ElectricMove.Pulse, s.pulseStunSeconds, knockback);
                // A refused hit leaves the character eligible, so it is tried again on the next step.
                if (this._caster.Applier.Hit(part, chest, s.pulseDamage, effect) != false) this._hit.Add(character.Ragdoll);
            }
        }
    }
}
