using System.Collections.Generic;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>Where The Prototype's leg strike is in its timeline.</summary>
    public enum PrototypeAttackPhase
    {
        Idle,
        Windup,
        Strike,
        Hold,
    }

    /// <summary>
    /// The Prototype's attack (GDD Mechanic XIX §5.2), the reference's <c>SpiderAttack</c> (GD 2026-11-26: "theo ref
    /// hoàn toàn"): one front leg picked at random, or both front legs at <see cref="PrototypeStrikeSettings.BothLegsChance"/>,
    /// the second starting its strike <see cref="PrototypeStrikeSettings.LegStagger"/> later. Each leg lifts its claw to a
    /// raised point ahead of its hip, then whips it down to a fixed strike point ahead and below, claw along the blow
    /// (see <see cref="ClawTarget"/> for the raised claw's direction). Both points are in the body's own frame (it pitches nose-up through the windup),
    /// measured in the leg's rest reach; nothing is aimed at the target.
    /// <para>
    /// From the start of a leg's strike to the end of its hold, a human or zombie part its segments overlap takes the
    /// damage on the weapon channel (<see cref="DamageSource.Melee"/>), once per character per attack whichever leg
    /// lands, and a push along the claw's motion; the character is also knocked straight away from the core. It raises <see cref="MonsterAttackEvents"/> for the sounds.
    /// </para>
    /// <para>
    /// From the windup on, the striking legs do not collide with humans or zombies (GD request 2026-11-26): a claw the
    /// solver pushes back catches on the body it stabs and drags the leg. The stance ghosts every leg this
    /// <see cref="Takes"/> (<see cref="PrototypeLegGhost"/>), so hits are read by overlap, a geometric query the
    /// exclusion does not affect.
    /// </para>
    /// <para>
    /// Luna port: <c>Rigidbody2D.Overlap(filter)</c> and <c>Collider2D.ClosestPoint</c> go through
    /// <see cref="PrototypeProbe"/> / <see cref="MonsterGeometry"/>; the source's BodyPartHealth hit becomes
    /// <see cref="Damage.Hit(RagdollPart, float, Vector2, Vector2, DamageKind)"/> (<see cref="DamageKind.Monster"/>),
    /// refused as the source's was on gear, a dead character or a part with no hp left (as <c>CatnapStrike</c>).
    /// </para>
    /// </summary>
    internal sealed class PrototypeLegStrike
    {
        // Overlap margin for a striking segment, units (as CatnapStrike's).
        private const float StrikeMargin = 0.02f;

        private static readonly List<Collider2D> s_contacts = new List<Collider2D>();

        private readonly Component _owner;
        private readonly Transform _body;
        private readonly PrototypeLeg[] _front;
        private readonly PrototypeStrikeSettings _settings;
        private readonly HashSet<Sandbox.Ragdoll.Ragdoll> _struck = new HashSet<Sandbox.Ragdoll.Ragdoll>();
        private readonly List<PrototypeLeg> _attackers = new List<PrototypeLeg>(2);
        private float _time;
        private float _cooldown;

        /// <param name="body">The body the legs hang from (the core): the strike's points live in its frame, as the
        /// reference's live in its locomotion body's.</param>
        public PrototypeLegStrike(Component owner, Transform body, PrototypeLeg[] frontLegs, PrototypeStrikeSettings settings)
        {
            this._owner = owner;
            this._body = body;
            this._front = frontLegs;
            this._settings = settings;
            int mask = settings.VictimMask.value;
            if (mask == 0) mask = PrototypeRig.CharacterMask();
            this.VictimMask = mask;
        }

        /// <summary>The layers the strike hits on: human and zombie body parts unless the settings name others.</summary>
        public int VictimMask { get; private set; }

        /// <summary>The attack's phase on its first leg's timeline; Hold until the last leg's hold ends.</summary>
        public PrototypeAttackPhase Current { get; private set; }

        public bool IsActive => this.Current != PrototypeAttackPhase.Idle;

        /// <summary>A leg is coming down or holding down: it deals damage now.</summary>
        public bool IsDamaging
        {
            get
            {
                for (int i = 0; i < this._attackers.Count; i++)
                {
                    if (this.IsLegDamaging(i)) return true;
                }
                return false;
            }
        }

        /// <summary>The striking legs, first to strike first; empty while idle.</summary>
        public IReadOnlyList<PrototypeLeg> Legs => this._attackers;

        /// <summary>Characters damaged since the last spawn. Diagnostics and tests.</summary>
        public int HitCount { get; private set; }

        /// <summary>Nose-up pitch, degrees in the rig frame: up over the windup, back down over the strike.</summary>
        public float Pitch
        {
            get
            {
                float rate;
                return this.PitchMotion(out rate);
            }
        }

        /// <summary>
        /// <see cref="Pitch"/> with its rate, degrees per second, so the body can be turned along the curve rather than
        /// chase it: a smoothstep from 0 to the rear pitch over the windup, then back to 0 over the strike, as the
        /// reference's <c>PitchBias</c>.
        /// </summary>
        public float PitchMotion(out float rate)
        {
            float rear = this._settings.RearPitch;
            float windup = this._settings.WindupSeconds;
            float strike = this._settings.StrikeSeconds;
            switch (this.Current)
            {
                case PrototypeAttackPhase.Windup:
                {
                    float share = Mathf.Clamp01(this._time / windup);
                    rate = rear * SmoothSlope(share) / windup;
                    return rear * PrototypeRig.Smooth(share);
                }
                case PrototypeAttackPhase.Strike:
                {
                    float share = Mathf.Clamp01((this._time - windup) / strike);
                    rate = -rear * SmoothSlope(share) / strike;
                    return rear * (1f - PrototypeRig.Smooth(share));
                }
                default:
                    rate = 0f;
                    return 0f;
            }
        }

        public bool Takes(PrototypeLeg leg) => this.IsActive && this._attackers.Contains(leg);

        public bool IsStrikingWith(Rigidbody2D body)
        {
            for (int i = 0; i < this._attackers.Count; i++)
            {
                if (this.IsLegDamaging(i) && this._attackers[i].Contains(body)) return true;
            }
            return false;
        }

        /// <summary>Gain and speed multiplier for <paramref name="leg"/>'s servo: the strike's while it comes down, the
        /// windup's while it rises and holds (the reference's).</summary>
        public float Boost(PrototypeLeg leg)
        {
            int i = this._attackers.IndexOf(leg);
            bool isComingDown = (this._time >= this.WindupEnd(i)) && (this._time < this.StrikeEnd(i));
            return isComingDown ? this._settings.StrikeScale : this._settings.WindupScale;
        }

        /// <summary>Starts an attack with one front leg or both, picked as the reference does. False during the
        /// cooldown, while one runs, or with no intact front leg.</summary>
        public bool Begin()
        {
            if (this.IsActive || (this._cooldown > 0f)) return false;

            this.SelectAttackers();
            if (this._attackers.Count == 0) return false;

            this.Current = PrototypeAttackPhase.Windup;
            this._time = 0f;
            this._struck.Clear();
            MonsterAttackEvents.RaiseStarted(this, this._owner, this._attackers[0].HipWorld);
            return true;
        }

        /// <summary>Cuts a running attack short, the way a miss ends: the switch going OFF, or the body no longer able
        /// to strike (a fall, a drag, a freeze, a lost front leg). The cooldown starts, so a strike that already
        /// landed cannot repeat at once.</summary>
        public void Cancel()
        {
            if (!this.IsActive) return;

            this.Finish();
            MonsterAttackEvents.RaiseCancelled(this);
        }

        /// <summary>A spawn: no attack, no cooldown.</summary>
        public void Reset()
        {
            this.Cancel();
            this._cooldown = 0f;
            this.HitCount = 0;
        }

        /// <summary>
        /// Advances the timeline by <paramref name="dt"/> (the cooldown by <paramref name="cooldownDt"/>, slowed while
        /// chilled) and resolves the hits. A striking leg no longer whole ends the attack, as the reference's does.
        /// </summary>
        public void Tick(float dt, float cooldownDt)
        {
            if (!this.IsActive)
            {
                this._cooldown = Mathf.Max(0f, this._cooldown - cooldownDt);
                return;
            }

            foreach (PrototypeLeg leg in this._attackers)
            {
                if (!leg || !leg.IsIntact)
                {
                    this.Cancel();
                    return;
                }
            }

            this._time += dt;
            if (this._time >= this.HoldEnd(this._attackers.Count - 1))
            {
                this.Finish();
                return;
            }

            float windup = this._settings.WindupSeconds;
            float strikeEnd = windup + this._settings.StrikeSeconds;
            this.Current = (this._time < windup) ? PrototypeAttackPhase.Windup : ((this._time < strikeEnd) ? PrototypeAttackPhase.Strike : PrototypeAttackPhase.Hold);
            for (int i = 0; i < this._attackers.Count; i++)
            {
                if (this.IsLegDamaging(i)) this.ResolveHits(this._attackers[i]);
            }
        }

        /// <summary>
        /// <paramref name="leg"/>'s claw target now, world, and the direction its claw should point (zero: none): the
        /// raised point until its strike starts, then the strike point, claw along the blow from the raised point. The
        /// leg's reach clamps a point beyond it.
        /// <para>
        /// The reference also points the claw down at the raised point. Ours does not: the claw joint stands at its
        /// 70° limit there either way (the claw 174° from straight down without the aim, 175° with it), and the aim
        /// pass then left the hip and knee short, the claw at (0.36, 0.54) rest reaches of the (0.40, 0.65) asked;
        /// without it, (0.43, 0.69) (headless probe 2026-11-26).
        /// </para>
        /// </summary>
        public Vector2 ClawTarget(PrototypeLeg leg, out Vector2 clawDirection)
        {
            Vector2 forward = this._body.TransformVector(Vector3.right).normalized;
            Vector2 up = this._body.TransformVector(Vector3.up).normalized;
            Vector2 hip = leg.HipWorld;
            float reach = leg.RestReach;
            Vector2 raised = hip + (forward * (reach * this._settings.WindupReach.x)) + (up * (reach * this._settings.WindupReach.y));
            if (this._time < this.WindupEnd(this._attackers.IndexOf(leg)))
            {
                clawDirection = Vector2.zero;
                return raised;
            }

            Vector2 struck = hip + (forward * (reach * this._settings.StrikeReach.x)) + (up * (reach * this._settings.StrikeReach.y));
            clawDirection = (struck - raised).normalized;
            return struck;
        }

        // The derivative of PrototypeRig.Smooth (3x² − 2x³) on 0..1.
        private static float SmoothSlope(float share) => 6f * share * (1f - share);

        private float WindupEnd(int leg) => this._settings.WindupSeconds + (leg * this._settings.LegStagger);

        private float StrikeEnd(int leg) => this.WindupEnd(leg) + this._settings.StrikeSeconds;

        private float HoldEnd(int leg) => this.StrikeEnd(leg) + this._settings.HoldSeconds;

        private bool IsLegDamaging(int leg) => this.IsActive && (this._time >= this.WindupEnd(leg)) && (this._time < this.HoldEnd(leg));

        // The reference's SelectAttackers: every intact front leg at BothLegsChance (or when only one is left),
        // otherwise one of them at random.
        private void SelectAttackers()
        {
            this._attackers.Clear();
            foreach (PrototypeLeg leg in this._front)
            {
                if (leg && leg.IsIntact) this._attackers.Add(leg);
            }
            if ((this._attackers.Count <= 1) || (Random.value < this._settings.BothLegsChance)) return;

            PrototypeLeg chosen = this._attackers[Random.Range(0, this._attackers.Count)];
            this._attackers.Clear();
            this._attackers.Add(chosen);
        }

        private void Finish()
        {
            this.Current = PrototypeAttackPhase.Idle;
            this._attackers.Clear();
            this._time = 0f;
            this._cooldown = this._settings.CooldownSeconds;
        }

        private void ResolveHits(PrototypeLeg leg)
        {
            foreach (MonsterPart segment in leg.Segments)
            {
                if (!segment || !segment.IsPresent) continue;

                Rigidbody2D body = segment.Body;
                PrototypeProbe.Overlap(body, this.VictimMask, StrikeMargin, s_contacts);
                foreach (Collider2D contact in s_contacts)
                {
                    this.TryStrike(body, contact);
                }
                s_contacts.Clear();
            }
        }

        private void TryStrike(Rigidbody2D segment, Collider2D contact)
        {
            Rigidbody2D victimBody = contact ? contact.attachedRigidbody : null;
            RagdollPart part = victimBody ? victimBody.GetComponent<RagdollPart>() : null;
            if (!part || (part.Kind == PartKind.Gear)) return;

            Sandbox.Ragdoll.Ragdoll owner = part.Owner;
            if (!owner || this._struck.Contains(owner)) return;
            // A part that refuses the hit leaves the character open to another of its parts this attack.
            if (!CanBeHit(part)) return;

            Vector2 origin = segment.position;
            Vector2 point = MonsterGeometry.ClosestPoint(contact, origin);
            Damage.Hit(part, this._settings.Damage, point, Vector2.zero, DamageKind.Monster);
            this._struck.Add(owner);
            this.HitCount++;
            MonsterAttackEvents.RaiseLanded(this._owner, point);
            Vector2 motion = segment.linearVelocity;
            Vector2 direction = (motion.sqrMagnitude > 0f) ? motion.normalized : Vector2.down;
            victimBody.AddForce(direction * (this._settings.HitImpulse * ReferenceScale.Impulse), ForceMode2D.Impulse);
            this.Knock(owner, victimBody);
        }

        // The source's BodyPartHealth.CanBeHit: a live character's part with hp left.
        private static bool CanBeHit(RagdollPart part)
        {
            Sandbox.Ragdoll.Ragdoll owner = part.Owner;
            if (!owner || !owner.Torso) return false;
            CharacterLife life = owner.GetComponent<CharacterLife>();
            if (life && life.IsDead) return false;
            PartHealth health = part.GetComponent<PartHealth>();
            return !health || (health.Hp > 0f);
        }

        /// <summary>
        /// Shoves a struck character, human or zombie, off the monster (GD 2026-11-26): an impulse straight away from the
        /// core on its torso. The claw's own push follows the blow, mostly down, and lands on the struck part, which a
        /// killing blow can cut loose, taking that push with it.
        /// </summary>
        private void Knock(Sandbox.Ragdoll.Ragdoll ragdoll, Rigidbody2D victimBody)
        {
            Rigidbody2D torso = (ragdoll && ragdoll.TorsoRigidbody2D) ? ragdoll.TorsoRigidbody2D : victimBody;
            Vector2 away = new Vector2((torso.position.x < this._body.position.x) ? -1f : 1f, 0f);
            torso.AddForce(away * (this._settings.KnockImpulse * ReferenceScale.Impulse), ForceMode2D.Impulse);
        }
    }
}
