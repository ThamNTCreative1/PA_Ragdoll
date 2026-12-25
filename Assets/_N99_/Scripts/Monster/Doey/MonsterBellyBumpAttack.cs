using System.Collections.Generic;
using _Project.Scripts.Combat.Core;
using Sandbox.Character;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Doey's belly bump (GDD Mechanic §9.2): wind up, thrust, then a cooldown. Everything is a target for the stance's
    /// capped pin and upright hold, never a path the body is forced along, so a wall or a target can stop the thrust or
    /// push the monster back.
    /// <list type="bullet">
    /// <item>Windup: the pelvis point is drawn back (<see cref="Lunge"/> below 0), the attack's own capped force
    /// (<see cref="MonsterBellyBump.DrawAcceleration"/>) takes the hips there, and the trunk's rest angle bows
    /// forward.</item>
    /// <item>Thrust: the pelvis point is driven forward past where it stood, the attack's own capped force
    /// (<see cref="MonsterBellyBump.ThrustAcceleration"/>) pushes the hips there, and the trunk swings from its bow past
    /// upright into a backward arch (<see cref="MonsterBellyBump.ArchDegrees"/>), so the belly leads in a point. Only
    /// now does a contact on the front of the belly hurt and throw, once per character per attack.</item>
    /// <item>After: the extra drive is gone at once, the pin takes the body where it ended up
    /// (<see cref="ConsumePinRebase"/>) and the trunk eases back upright over the recovery.</item>
    /// </list>
    /// <see cref="MonsterBellyBumpArms"/> holds the arms out in front through the windup and pulls them behind the back
    /// with the thrust. The legs and the balance are left to the stance as when it stands: no step, no foot lock,
    /// the pin at its standing strength and the weight shift over the feet running. A cancel and an abort both start the
    /// cooldown.
    /// </summary>
    public sealed class MonsterBellyBumpAttack : IMonsterStanceAttack
    {
        private static readonly Collider2D[] s_contacts = new Collider2D[48];
        private static readonly List<Rigidbody2D> s_bodies = new List<Rigidbody2D>();

        // How much of the thrust, from its start, the hop pushes.
        private const float HopShare = 0.5f;

        private readonly Component _owner;
        private readonly Rigidbody2D _torso;
        private readonly MonsterPart _torsoPart;
        private readonly MonsterAttackSettings _settings;
        private readonly MonsterBellyBump _bump;
        private readonly MonsterBellyBumpArms _arms;
        private readonly HashSet<Sandbox.Ragdoll.Ragdoll> _struck = new HashSet<Sandbox.Ragdoll.Ragdoll>();
        private float _timer;
        private float _cooldownLeft;
        private float _recoveryLeft;
        // Mass of everything still on the body as the attack began; what the thrust pushes.
        private float _rigMass;
        // The trunk's forward bow now and as the attack ended, degrees.
        private float _bend;
        private float _bendEnd;
        // The clip's trunk angle under the bow, and what the attack last wrote over it.
        private float _clipAngle;
        private float _writtenAngle;
        private bool _isWritten;
        private bool _needsPinRebase;

        public MonsterBellyBumpAttack(Component owner, Rigidbody2D torso, MonsterPart torsoPart, MonsterAttackSettings settings, MonsterBellyBump bump)
        {
            this._owner = owner;
            this._torso = torso;
            this._torsoPart = torsoPart;
            this._settings = settings;
            this._bump = bump;
            this._arms = new MonsterBellyBumpArms(bump, settings, torso);
        }

        public MonsterAttackPhase Phase { get; private set; }

        public bool IsActive => this.Phase != MonsterAttackPhase.Idle;

        public bool IsDamaging => this.Phase == MonsterAttackPhase.Strike;

        public bool IsRooted => this.IsActive;

        public bool IsPosing => false;

        public bool HoldsLimbsFirm => false;

        public bool IsPosingLegs => false;

        public bool NeedsArms => false;

        /// <summary>Never raised: the pin that holds the balance stays at its standing strength (GDD Mechanic §9.4).</summary>
        public float PinLead => 0f;

        /// <summary>Never raised. It also scales the upright hold's damping, and at 2 the trunk flipped 18 degrees and
        /// back every physics step through the thrust (headless 2026-12-07); at 1 the pin still covers the thrust.</summary>
        public float PinScale => 1f;

        /// <summary>How far the pelvis set point is lowered, units at rig scale 1: the knees fold as in sitting down.</summary>
        public float Squat { get; private set; }

        public float Lunge { get; private set; }

        public int LiftedFoot => -1;

        public float GroundY { private get; set; }

        public int ArmIndex => -1;

        public int HitCount { get; private set; }

        public bool ConsumePinRebase()
        {
            bool needsRebase = this._needsPinRebase;
            this._needsPinRebase = false;
            return needsRebase;
        }

        public bool IsStrikingWith(Rigidbody2D body) => this.IsDamaging && (body == this._torso);

        // The bump always goes straight ahead.
        public void Aim(Vector2 point)
        {
        }

        public void ClearAim()
        {
        }

        public void Reset()
        {
            this.Abort();
            this._cooldownLeft = 0f;
            this._needsPinRebase = false;
            this.HitCount = 0;
        }

        public bool Begin()
        {
            if (this.IsActive || (this._cooldownLeft > 0f)) return false;

            this._struck.Clear();
            this._timer = 0f;
            this._recoveryLeft = 0f;
            this._rigMass = this.MeasureRigMass();
            this._arms.Begin();
            this.Phase = MonsterAttackPhase.Windup;
            MonsterAttackEvents.RaiseStarted(this, this._owner, this._torso.position);
            return true;
        }

        public void Cancel()
        {
            if (!this.IsActive) return;

            this.Finish();
            MonsterAttackEvents.RaiseCancelled(this);
        }

        public void Abort()
        {
            bool wasActive = this.IsActive;
            if (wasActive)
            {
                this._cooldownLeft = this._settings.CooldownSeconds;
                this._needsPinRebase = true;
            }

            this.Phase = MonsterAttackPhase.Idle;
            this.Release();
            this._arms.RestoreCollisions();
            if (wasActive) MonsterAttackEvents.RaiseCancelled(this);
        }

        public void Tick(float dt)
        {
            this._arms.UpdateCollisions();
            if (!this.IsActive)
            {
                this._cooldownLeft = Mathf.Max(0f, this._cooldownLeft - dt);
                if (this._recoveryLeft > 0f) this.Recover(dt);
                return;
            }

            // What the last physics step of the thrust brought into contact.
            if (this.IsDamaging) this.ResolveHits();

            this._timer += dt;
            if ((this.Phase == MonsterAttackPhase.Windup) && (this._timer >= this._settings.WindupSeconds))
            {
                this.Phase = MonsterAttackPhase.Strike;
                this._timer -= this._settings.WindupSeconds;
            }

            if (this.IsDamaging && (this._timer >= this._settings.StrikeSeconds))
            {
                this.Finish();
                return;
            }

            this.WritePose();
            float sinceBegin = this.IsDamaging ? (this._settings.WindupSeconds + this._timer) : this._timer;
            this._arms.Pose(sinceBegin, this._writtenAngle);
        }

        private void WritePose()
        {
            if (this.Phase == MonsterAttackPhase.Windup)
            {
                float drawn = Mathf.SmoothStep(0f, 1f, this._timer / this._settings.WindupSeconds);
                this.Lunge = -this._bump.PullBack * drawn;
                this.Squat = this._bump.SquatDepth * drawn;
                this.Bow(this._bump.BendDegrees * drawn);
                this.Push(-this._bump.DrawAcceleration);
                return;
            }

            // Fastest at the start: the hips are thrown forward rather than eased there.
            float left = 1f - Mathf.Clamp01(this._timer / this._settings.StrikeSeconds);
            float thrown = 1f - (left * left);
            this.Lunge = Mathf.Lerp(-this._bump.PullBack, this._bump.PushForward, thrown);
            this.Squat = this._bump.SquatDepth * (1f - thrown);
            this.Bow(Mathf.Lerp(this._bump.BendDegrees, -this._bump.ArchDegrees, thrown));
            this.Push(this._bump.ThrustAcceleration);
            // The hop: the body springs up from the squat as the belly goes out, through the first part of the thrust.
            if (this._timer < (this._settings.StrikeSeconds * HopShare)) this.Hop(this._bump.HopAcceleration);
        }

        // One physics step of the attack's own upward push on the hips.
        private void Hop(float acceleration)
        {
            this._torso.AddForce(new Vector2(0f, acceleration * this._rigMass));
        }

        // One physics step of the attack's own push on the hips, forward positive. A constant force, so whatever stands
        // in the way can hold it.
        private void Push(float acceleration)
        {
            float facing = Mathf.Sign(this._torso.transform.lossyScale.x);
            this._torso.AddForce(new Vector2(facing * acceleration * this._rigMass, 0f));
        }

        // O(parts), once per attack. A severed piece has left the hierarchy.
        private float MeasureRigMass()
        {
            this._owner.GetComponentsInChildren(s_bodies);
            float mass = 0f;
            foreach (Rigidbody2D body in s_bodies)
            {
                mass += body.mass;
            }
            s_bodies.Clear();
            return mass;
        }

        private void Finish()
        {
            this.Phase = MonsterAttackPhase.Idle;
            this._cooldownLeft = this._settings.CooldownSeconds;
            this.Lunge = 0f;
            this.Squat = 0f;
            this._needsPinRebase = true;
            this._bendEnd = this._bend;
            this._arms.Finish();
            this._recoveryLeft = this._settings.RecoverySeconds;
            if (this._recoveryLeft <= 0f) this.Release();
        }

        private void Recover(float dt)
        {
            this._recoveryLeft -= dt;
            if (this._recoveryLeft <= 0f)
            {
                this.Release();
                // Righting the trunk moves the hips. Against a wall the arched pose stood 0.15 u nearer than the upright
                // one fits, and a pin still asking for that spot dropped it 3 s later (headless 2026-12-10).
                this._needsPinRebase = true;
                return;
            }

            float left = this._recoveryLeft / this._settings.RecoverySeconds;
            this.Bow(this._bendEnd * left);
            this._arms.Recover(left);
        }

        /// <summary>Writes the trunk's rest angle <paramref name="degrees"/> forward of the clip's; below 0 it arches
        /// back. A rest angle that no longer holds the last write is the clip's again.</summary>
        private void Bow(float degrees)
        {
            this._bend = degrees;
            if (!this._torsoPart) return;

            float rest = this._torsoPart.RestRotation;
            if (!this._isWritten || (rest != this._writtenAngle)) this._clipAngle = rest;
            this._writtenAngle = this._clipAngle - degrees;
            this._torsoPart.RestRotation = this._writtenAngle;
            this._isWritten = true;
        }

        private void Release()
        {
            if (this._isWritten && this._torsoPart) this._torsoPart.RestRotation = this._clipAngle;
            this._isWritten = false;
            this._arms.Release();
            this._recoveryLeft = 0f;
            this._bend = 0f;
            this.Lunge = 0f;
            this.Squat = 0f;
        }

        private void ResolveHits()
        {
            Rect zone = this._bump.BellyZone;
            var frame = this._torso.transform;
            Vector2 centre = frame.TransformPoint(zone.center);
            var scale = frame.lossyScale;
            Vector2 size = new Vector2(zone.width * Mathf.Abs(scale.x), zone.height * Mathf.Abs(scale.y));
            int count = Physics2D.OverlapBoxNonAlloc(centre, size, this._torso.rotation, s_contacts, this._settings.VictimMask);
            for (int i = 0; i < count; i++)
                this.TryStrike(s_contacts[i], MonsterGeometry.ClosestPoint(s_contacts[i], centre));
        }

        private void TryStrike(Collider2D hit, Vector2 point)
        {
            Rigidbody2D victimBody = hit ? hit.attachedRigidbody : null;
            if (!victimBody || !victimBody.TryGetComponent(out Sandbox.Ragdoll.RagdollPart part)) return;

            Sandbox.Ragdoll.Ragdoll character = part.Owner;
            if (!character || this._struck.Contains(character)) return;

            // Read before the damage: a blow that kills detaches the struck part, which then no longer knows its body.
            Sandbox.Ragdoll.Ragdoll ragdoll = part ? part.Owner : null;
            float bodyMass = MonsterSlamAttack.MassOf(ragdoll, victimBody);
            bool result = MonsterHit.Apply(part, this._settings.Damage, this._torso.position);
            if (result == false) return;

            this._struck.Add(character);
            this.HitCount++;
            MonsterAttackEvents.RaiseLanded(this._owner, point);
            this.Throw(ragdoll, victimBody, bodyMass);
        }

        /// <summary>Throws the whole character forward and up and knocks it down. A killing blow has detached the struck
        /// piece, so it and the torso take the same speed each.</summary>
        private void Throw(Sandbox.Ragdoll.Ragdoll ragdoll, Rigidbody2D struck, float bodyMass)
        {
            float facing = Mathf.Sign(this._torso.transform.lossyScale.x);
            float radians = this._settings.LaunchAngle * Mathf.Deg2Rad;
            Vector2 impulse = new Vector2(Mathf.Cos(radians) * facing, Mathf.Sin(radians)) * (this._settings.HitImpulse * ReferenceScale.Impulse);
            Vector2 speed = impulse / Mathf.Max(bodyMass, struck.mass);
            if (!ragdoll)
            {
                struck.linearVelocity = speed;
                return;
            }

            ragdoll.KnockDown(this._settings.KnockDownSeconds);
            if (struck.transform.IsChildOf(ragdoll.transform))
            {
                MonsterSlamAttack.LaunchWhole(ragdoll, speed);
                return;
            }

            if (ragdoll.TorsoRigidbody2D) ragdoll.TorsoRigidbody2D.linearVelocity = speed;
            struck.linearVelocity = speed;
        }
    }
}
