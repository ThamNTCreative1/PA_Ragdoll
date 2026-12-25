using System.Collections.Generic;
using Sandbox.Character;
using Sandbox.Monster.Harley.Core;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Chain Arc (Tech Spec section 4): a bolt from the casting hand to the first target, then on to the nearest unhit
    /// character within the bounce radius of the last, twice. The chain is chosen once at the release and drawn hop by
    /// hop, one interval per hop, and each hit lands as its hop arrives: the first one interval after the release, each
    /// bounce one interval after that, with the damage falling off by the Core's
    /// <see cref="ElectricDamageRules.BounceDamage"/>. The picture and the damage read the same interval. A character that dies or is
    /// gone before its hit is skipped. Aborted, it keeps the hits already dealt and drops the rest.
    /// </summary>
    internal sealed class ChainArcExecutor : IElectricMoveExecutor
    {
        private const int MaxNodes = 8;
        // The jolt leans away a little and mostly lifts, so the character leaves the floor.
        private const float JoltSideShare = 0.5f;
        private const float JoltLift = 1f;
        // The hand is drawn back low, by the hip: the elbow, which only folds the anatomical way, then points back
        // as in a chambered punch. Drawn up behind the shoulder it rose above the hood with the forearm trailing.
        private const float DrawnBackReach = 0.35f;
        private const float DrawnBackLift = -0.55f;
        private const float AimFallbackReach = 2f;
        private const float ReleaseCrouchShare = 0.4f;
        private const float ActiveCrouchShare = 0.2f;
        private const float ActiveLeanShare = 0.6f;

        private readonly IElectricCaster _caster;
        private readonly List<Sandbox.Ragdoll.Ragdoll> _nodes = new List<Sandbox.Ragdoll.Ragdoll>(MaxNodes);
        private readonly Vector2[] _path = new Vector2[MaxNodes + 1];
        // The same path as bones, so the drawn hops follow the hand and the thrown victims.
        private readonly Transform[] _pathBones = new Transform[MaxNodes + 1];
        private Sandbox.Ragdoll.Ragdoll _aim;
        private Sandbox.Ragdoll.RagdollPart _aimPart;
        private Rigidbody2D _aimBody;
        private float _elapsed;
        private int _hitsDone;
        private bool _isReleased;

        public ChainArcExecutor(IElectricCaster caster)
        {
            this._caster = caster;
        }

        public bool IsDone { get; private set; }

        public void Begin()
        {
            this._nodes.Clear();
            this.CacheAim(this._caster.Target);
            this._elapsed = 0f;
            this._hitsDone = 0;
            this._isReleased = false;
            this.IsDone = false;
        }

        public void Release()
        {
            this._isReleased = true;
            this._elapsed = 0f;
            this._hitsDone = 0;
            HarleyElectricSettings s = this._caster.Settings;
            Vector2 hand = this._caster.HandPosition;
            if (!this.TryChoosePath(s))
            {
                this._caster.Cue(ElectricMove.ChainArc, ElectricCue.Fizzle, hand, 0f);
                this.IsDone = true;
                return;
            }

            this._path[0] = hand;
            this._pathBones[0] = this._caster.HandBone;
            for (int i = 0; i < this._nodes.Count; i++)
            {
                Rigidbody2D torso = this._nodes[i].TorsoRigidbody2D;
                this._path[i + 1] = torso.position;
                this._pathBones[i + 1] = torso.transform;
            }

            HarleyElectricFx fx = this._caster.Fx;
            if (fx) fx.ShowChain(this._path, this._pathBones, this._nodes.Count + 1, s.chainBounceInterval);
        }

        public void Tick(float dt)
        {
            if (!this._isReleased || this.IsDone) return;

            this._elapsed += dt;
            float interval = this._caster.Settings.chainBounceInterval;
            while ((this._hitsDone < this._nodes.Count) && (this._elapsed >= ((this._hitsDone + 1) * interval)))
            {
                this.ApplyHit(this._hitsDone);
            }

            if (this._hitsDone >= this._nodes.Count) this.IsDone = true;
        }

        public void Abort()
        {
            this.IsDone = true;
        }

        // Crouch, lean back and draw the front arm back through the wind-up and tremble, snap forward and reach at the
        // release, then ease out over the recovery. Presentation only: the phases and their lengths are the Core's.
        public HarleyAttackPose BuildPose(MovePhase phase, float progress, Vector2 chest, float facing)
        {
            HarleyElectricSettings s = this._caster.Settings;
            Vector2 drawn = chest + new Vector2(-facing * DrawnBackReach, DrawnBackLift);
            Vector2 reach = this.TryGetAim(out Vector2 aim) ? aim : chest + new Vector2(facing * AimFallbackReach, 0f);
            float eased = HarleyRigMath.SmoothStep01(progress);
            switch (phase)
            {
                case MovePhase.WindUp:
                    return HarleyAttackPose.WithFrontArm(eased * s.crouchDepth, eased * s.leanBack, eased * s.headBack, 0f, new HarleyArmPose(drawn, eased));
                case MovePhase.Tremble:
                    return HarleyAttackPose.WithFrontArm(s.crouchDepth, s.leanBack, s.headBack, 1f, new HarleyArmPose(drawn, 1f));
                case MovePhase.Release:
                    return HarleyAttackPose.WithFrontArm(s.crouchDepth * ReleaseCrouchShare, -s.leanForward, 0f, 0f, new HarleyArmPose(reach, 1f));
                case MovePhase.Active:
                    return HarleyAttackPose.WithFrontArm(s.crouchDepth * ActiveCrouchShare, -s.leanForward * ActiveLeanShare, 0f, 0f, new HarleyArmPose(reach, 1f));
                default:
                    float fade = 1f - eased;
                    return HarleyAttackPose.WithFrontArm(s.crouchDepth * ActiveCrouchShare * fade, -s.leanForward * ActiveLeanShare * fade, 0f, 0f, new HarleyArmPose(reach, fade));
            }
        }

        private bool TryGetAim(out Vector2 point)
        {
            // Cached at Begin and Release, so a step costs no component lookup.
            bool isLive = this._aimBody && HarleyElectricSensing.IsLive(this._aimPart);
            point = isLive ? this._aimBody.position : default(Vector2);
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

        // The first node is the target the wind-up aimed at if it is still in reach and in sight, else the nearest
        // character in reach and in sight (a fallback the Tech Spec does not state: the bolt is never wasted on a
        // target that walked off). Sight is measured to the head for both, as the selector does.
        // Each bounce is the nearest unhit one within the bounce radius of the last.
        private bool TryChoosePath(HarleyElectricSettings s)
        {
            this._nodes.Clear();
            Vector2 chest = this._caster.ChestPosition;
            Vector2 origin = this._caster.RangeOrigin;
            float reach = s.chainArcRange.max;
            Sandbox.Ragdoll.Ragdoll first = this._aim;
            bool isFirstUsable = HarleyElectricSensing.IsLive(first)
                && ((first.TorsoRigidbody2D.position - origin).sqrMagnitude <= (reach * reach))
                && this._caster.Sensing.HasLineOfSight(chest, HarleyElectricSensing.SightPoint(first));
            if (!isFirstUsable)
            {
                if (!this._caster.Sensing.TryFindNearest(origin, reach, this._nodes, out SensedCharacter nearest)
                    || !this._caster.Sensing.HasLineOfSight(chest, HarleyElectricSensing.SightPoint(nearest.Ragdoll))) return false;

                first = nearest.Ragdoll;
            }

            this.CacheAim(first);
            this._nodes.Add(first);
            Vector2 last = first.TorsoRigidbody2D.position;
            for (int bounce = 0; (bounce < s.chainBounces) && (this._nodes.Count < MaxNodes); bounce++)
            {
                if (!this._caster.Sensing.TryFindNearest(last, s.chainBounceRadius, this._nodes, out SensedCharacter next)) break;

                this._nodes.Add(next.Ragdoll);
                last = next.Position;
            }

            return true;
        }

        private void ApplyHit(int index)
        {
            this._hitsDone = index + 1;
            Sandbox.Ragdoll.Ragdoll victim = this._nodes[index];
            if (!HarleyElectricSensing.TryGetTorsoPart(victim, out Sandbox.Ragdoll.RagdollPart part)) return;

            HarleyElectricSettings s = this._caster.Settings;
            Vector2 from = this._path[index];
            Vector2 at = victim.TorsoRigidbody2D.position;
            float away = (at.x >= from.x) ? 1f : -1f;
            Vector2 jolt = new Vector2(away * JoltSideShare, JoltLift).normalized * s.chainJoltSpeed;
            float damage = ElectricDamageRules.BounceDamage(s.chainDamage, s.chainFalloff, index);
            if (index == 0) this._caster.Shake(at, s.chainShakeStrength);
            this._caster.Applier.Hit(part, from, damage, new ElectricHitEffect(ElectricMove.ChainArc, s.chainStunSeconds, jolt));
        }
    }
}
