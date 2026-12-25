using System.Collections.Generic;
using _Project.Scripts.Combat.Core;
using Sandbox.Character;
using Sandbox.Monster.Harley.Core;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Tether (Tech Spec sections 4 and 6.4): at the release it ties itself to the target if that is still in reach, in
    /// sight and not stun-immune, then holds it for up to the hold length. Each step it renews the victim's knock-down
    /// and its fire suppression, hangs it (damped velocity, a small alternating twitch) and applies the damage ticks the
    /// Core says are due, on the torso. It breaks at once when the victim is farther than the break distance, dead or
    /// converted, or grabbed by the player. A zombie biting Harley does not break it (GD, 2026-12-10, replacing that
    /// part of ruling R1): the host's Static zaps the biter and the hold goes on. Harley's own gate failing reaches it
    /// as <see cref="Abort"/>. However it ends, the shared stun ledger records the end, so
    /// the victim is immune for the usual window after it.
    /// </summary>
    internal sealed class TetherExecutor : IElectricMoveExecutor
    {
        // Suppression and the knock-down are renewed for a step plus this, so they lapse by themselves just after a break.
        private const float RenewMarginSeconds = 0.1f;
        private const float BraceCrouchShare = 0.8f;
        private const float BraceLeanShare = 1.2f;
        // The hand is drawn back low, by the hip: the elbow, which only folds the anatomical way, then points back
        // as in a chambered punch. Drawn up behind the shoulder it rose above the hood with the forearm trailing.
        private const float DrawnBackReach = 0.35f;
        private const float DrawnBackLift = -0.55f;
        private const float AimFallbackReach = 2f;
        private const float ThrustCrouchShare = 0.4f;

        private readonly IElectricCaster _caster;
        private Sandbox.Ragdoll.Ragdoll _aim;
        private Sandbox.Ragdoll.RagdollPart _aimPart;
        private Rigidbody2D _aimBody;
        private Sandbox.Ragdoll.Ragdoll _victim;
        private Sandbox.Ragdoll.RagdollPart _torsoPart;
        private Rigidbody2D _torso;
        private float _elapsed;
        private float _twitchLeft;
        private float _twitchSign = 1f;
        private int _ticksDone;
        private bool _isHeld;

        public TetherExecutor(IElectricCaster caster)
        {
            this._caster = caster;
        }

        public bool IsDone { get; private set; }

        public void Begin()
        {
            this.Clear();
            this.CacheAim(this._caster.Target);
            this.IsDone = false;
        }

        public void Release()
        {
            HarleyElectricSettings s = this._caster.Settings;
            if (!this.TryAttach(s))
            {
                this._caster.Cue(ElectricMove.Tether, ElectricCue.Fizzle, this._caster.HandPosition, 0f);
                this.IsDone = true;
                return;
            }

            this._isHeld = true;
            this._caster.Cue(ElectricMove.Tether, ElectricCue.TetherAttached, this._torso.position, 1f);
            this._elapsed = 0f;
            this._ticksDone = 0;
            this._twitchLeft = 0f;
            // The whole hold counts as one stun from the attach, so the victim cannot be re-stunned until the window after it.
            HarleyElectricGates.Stun.RecordStun(this._victim.GetInstanceID(), HarleyElectricGates.FixedNow, s.tetherHoldSeconds);
            this._caster.Shake(this._torso.position, s.tetherShakeStrength);
            HarleyElectricFx fx = this._caster.Fx;
            if (fx) fx.BeginTether(this._caster.HandBone, this._torso);
        }

        public void Tick(float dt)
        {
            if (!this._isHeld) return;

            HarleyElectricSettings s = this._caster.Settings;
            this._elapsed += dt;
            if (this.IsVictimGone())
            {
                // A kill is a normal end of the move, not a break: no Fizzle cue to cut the voice.
                this.Detach();
                return;
            }

            if (this.IsCut(s))
            {
                this.Cut();
                return;
            }

            this.Hold(s, dt);
            if (!this.ApplyDueTicks(s))
            {
                this.Cut();
                return;
            }

            if (this._elapsed >= s.tetherHoldSeconds) this.Detach();
        }

        public void Abort()
        {
            this.Detach();
            this.IsDone = true;
        }

        // Draw the arm back, thrust at the victim on the release, then brace: crouched and leaning back as if pulling.
        public HarleyAttackPose BuildPose(MovePhase phase, float progress, Vector2 chest, float facing)
        {
            HarleyElectricSettings s = this._caster.Settings;
            Vector2 drawn = chest + new Vector2(-facing * DrawnBackReach, DrawnBackLift);
            Vector2 reach = this.TryGetReach(out Vector2 point) ? point : chest + new Vector2(facing * AimFallbackReach, 0f);
            float eased = HarleyRigMath.SmoothStep01(progress);
            switch (phase)
            {
                case MovePhase.WindUp:
                case MovePhase.Tremble:
                    return HarleyAttackPose.WithFrontArm(eased * s.crouchDepth * ThrustCrouchShare, eased * s.leanBack, eased * s.headBack, 0f, new HarleyArmPose(drawn, eased));
                case MovePhase.Release:
                    return HarleyAttackPose.WithFrontArm(s.crouchDepth * ThrustCrouchShare, -s.leanForward, 0f, 0f, new HarleyArmPose(reach, 1f));
                case MovePhase.Active:
                    return HarleyAttackPose.WithFrontArm(s.crouchDepth * BraceCrouchShare, s.leanBack * BraceLeanShare, s.headBack, 0f, new HarleyArmPose(reach, 1f));
                default:
                    float fade = 1f - eased;
                    return HarleyAttackPose.WithFrontArm(s.crouchDepth * BraceCrouchShare * fade, s.leanBack * BraceLeanShare * fade, s.headBack * fade, 0f, new HarleyArmPose(reach, fade));
            }
        }

        private bool TryGetReach(out Vector2 point)
        {
            Rigidbody2D body = this._isHeld ? this._torso : this._aimBody;
            bool isLive = body && (this._isHeld || HarleyElectricSensing.IsLive(this._aimPart));
            point = isLive ? body.position : default(Vector2);
            return isLive;
        }

        private void CacheAim(Sandbox.Ragdoll.Ragdoll aim)
        {
            this._aim = aim;
            this._aimPart = null;
            this._aimBody = null;
            if (!HarleyElectricSensing.TryGetTorsoPart(aim, out this._aimPart)) return;

            this._aimBody = aim.TorsoRigidbody2D;
        }

        // Attaches to the target the wind-up aimed at, or to nothing: unlike the chain it does not look for another.
        private bool TryAttach(HarleyElectricSettings s)
        {
            Sandbox.Ragdoll.Ragdoll target = this._aim;
            if (!HarleyElectricSensing.TryGetTorsoPart(target, out Sandbox.Ragdoll.RagdollPart part) || !target.TorsoRigidbody2D) return false;

            Vector2 chest = this._caster.ChestPosition;
            float reach = s.tetherBreakDistance;
            if (((target.TorsoRigidbody2D.position - this._caster.RangeOrigin).sqrMagnitude > (reach * reach))
                || !this._caster.Sensing.HasLineOfSight(chest, HarleyElectricSensing.SightPoint(target))
                || !HarleyElectricGates.Stun.CanStun(target.GetInstanceID(), HarleyElectricGates.FixedNow)) return false;

            this._victim = target;
            this._torsoPart = part;
            this._torso = target.TorsoRigidbody2D;
            return true;
        }

        private bool IsCut(HarleyElectricSettings s)
        {
            if (this._victim.AnyGrabbed) return true;

            float reach = s.tetherBreakDistance;
            return (this._torso.position - this._caster.RangeOrigin).sqrMagnitude > (reach * reach);
        }

        // Renews the knock-down and the fire suppression and hangs the victim: velocity shed, plus a twitch that flips side
        // every twitch interval. O(parts).
        private void Hold(HarleyElectricSettings s, float dt)
        {
            float renew = dt + RenewMarginSeconds;
            this._victim.KnockDown(renew);

            this._twitchLeft -= dt;
            Vector2 twitch = Vector2.zero;
            if (this._twitchLeft <= 0f)
            {
                this._twitchLeft = s.tetherTwitchSeconds;
                this._twitchSign = -this._twitchSign;
                Vector2 along = this._torso.position - (Vector2)this._caster.HandBone.position;
                twitch = new Vector2(-along.y, along.x).normalized * (this._twitchSign * s.tetherTwitchSpeed);
            }

            float keep = 1f - Mathf.Min(s.tetherHoldDamping * dt, 1f);
            IReadOnlyList<RagdollPart> parts = this._victim.Parts;
            for (int i = 0; i < parts.Count; i++)
            {
                Rigidbody2D body = parts[i] ? parts[i].Rigidbody : null;
                if (body) body.linearVelocity = (body.linearVelocity * keep) + twitch;
            }
        }

        // The ticks the Core says are due and have not landed yet, on the torso. False when the torso refused one.
        private bool ApplyDueTicks(HarleyElectricSettings s)
        {
            int due = ElectricDamageRules.TetherTicksDue(this._elapsed, s.tetherTickSeconds, s.tetherHoldSeconds);
            while (this._ticksDone < due)
            {
                this._ticksDone++;
                ElectricHitEffect effect = new ElectricHitEffect(ElectricMove.Tether, 0f, Vector2.zero);
                if (this._caster.Applier.Hit(this._torsoPart, this._caster.HandPosition, s.tetherTickDamage, effect) == false) return false;

                HarleyElectricFx fx = this._caster.Fx;
                if (fx) fx.PulseTether();
            }

            return true;
        }

        // The victim died or was converted (or was destroyed): the hold has nothing left to hold.
        private bool IsVictimGone()
        {
            return !this._torso || !HarleyElectricSensing.IsLive(this._torsoPart);
        }

        // A break: the hold ends and the cut cue cuts the move's voice.
        private void Cut()
        {
            this.Detach();
            this._caster.Cue(ElectricMove.Tether, ElectricCue.Fizzle, this._caster.HandPosition, 0f);
        }

        // Ends the hold, however it ended: the stun is recorded from now, the picture snaps, the references are dropped.
        // Suppression and the knock-down are not reset: they lapse on their own within a step plus the margin.
        private void Detach()
        {
            if (!this._isHeld) return;

            this._caster.Cue(ElectricMove.Tether, ElectricCue.TetherDetached, this._caster.HandPosition, 0f);

            HarleyElectricGates.Stun.RecordStun(this._victim.GetInstanceID(), HarleyElectricGates.FixedNow, 0f);
            HarleyElectricFx fx = this._caster.Fx;
            if (fx) fx.EndTether();
            this.Clear();
            this.IsDone = true;
        }

        private void Clear()
        {
            this._victim = null;
            this._torsoPart = null;
            this._torso = null;
            this._isHeld = false;
        }
    }
}
