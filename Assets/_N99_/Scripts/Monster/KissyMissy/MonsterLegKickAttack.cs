using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// KissyMissy's kick (GDD Mechanic §12.2): draw one leg back, swing it forward, then a cooldown. The shape is
    /// <see cref="MonsterKickPose"/>, carried by <see cref="MonsterKickRig"/>; the pelvis and the other leg stay under
    /// the stance's ordinary control.
    /// <list type="bullet">
    /// <item>Windup: the leg goes back, the arms swing against it and the pose is held for a beat so the kick can be
    /// read. Nothing is hurt.</item>
    /// <item>Kick: the thigh swings through and the knee straightens just before the foot reaches a human. Whatever the
    /// foot or the shin meets is damaged and thrown along the kick, once per character per kick.</item>
    /// <item>After (inside the cooldown): the body is eased back to the clip and then handed to the stance.</item>
    /// </list>
    /// Standing, the legs take turns; out of a stride the raised or rear leg kicks and the planted one stands. A kick needs
    /// the other foot on the ground. A cancel and an abort both start the cooldown.
    /// </summary>
    public sealed class MonsterLegKickAttack : IMonsterStanceAttack
    {
        // A kicked character always leaves forward and a little up, whatever the foot's own heading at contact.
        private const float MinForward = 0.7f;
        private const float MinLift = 0.35f;
        // One foot this much higher, or this far behind, than the other: she is mid-stride. Units at rig scale 1.
        private const float RaisedFoot = 0.08f;
        private const float FootBehind = 0.15f;
        // Heel, middle and toe, as shares of the foot's length from its middle.
        private static readonly float[] s_footSamples = { -0.4f, 0f, 0.4f };
        // Shares of the shin from the ankle to the knee, close enough together that nobody fits between two.
        private static readonly float[] s_shinSamples = { 0.1f, 0.3f, 0.5f, 0.7f, 0.9f };
        // The foot comes first: one caught by both is struck where the foot is.
        private static readonly int s_sampleCount = s_footSamples.Length + s_shinSamples.Length;

        private readonly MonsterStance _stance;
        private readonly Rigidbody2D _torso;
        private readonly MonsterAttackSettings _settings;
        private readonly MonsterLegKick _kick;
        private readonly CatnapStrike _strike;
        private readonly Vector2[] _previous = new Vector2[s_sampleCount];
        private readonly Vector2[] _current = new Vector2[s_sampleCount];
        private readonly MonsterPart _torsoPart;
        private MonsterKickRig _rig;
        private MonsterIkLeg _leg;
        private BoxCollider2D _footShape;
        private int _legIndex;
        private int _nextLeg;
        private float _timer;
        private float _cooldownLeft;
        private float _recoveryLeft;
        private float _clock;
        private float _recoveryFrom;

        public MonsterLegKickAttack(MonsterStance stance, Rigidbody2D torso, MonsterPart torsoPart, MonsterAttackSettings settings, MonsterLegKick kick)
        {
            this._stance = stance;
            this._torso = torso;
            this._torsoPart = torsoPart;
            this._settings = settings;
            this._kick = kick;
            this._strike = new CatnapStrike(stance, settings.VictimMask, settings.KnockDownSeconds, this.OnFootHit)
            {
                Blow = CatnapBlow.Kick,
            };
        }

        public MonsterAttackPhase Phase { get; private set; }

        public bool IsActive => this.Phase != MonsterAttackPhase.Idle;

        public bool IsDamaging => this.Phase == MonsterAttackPhase.Strike;

        public bool IsRooted => this.IsActive || (this._recoveryLeft > 0f);

        public bool IsPosing => this.IsRooted;

        public bool HoldsLimbsFirm => false;

        public bool IsPosingLegs => false;

        public bool NeedsArms => false;

        public float PinLead { get; private set; }

        public float PinScale { get; private set; } = 1f;

        public float Squat => 0f;

        public float Lunge => 0f;

        // The foot slides free while it is in the air: the whole kick and the first half of the way back.
        public int LiftedFoot => ((this._leg != null) && (this.IsActive || (this._recoveryLeft > this._settings.RecoverySeconds * 0.5f)))
            ? this._leg.FootIndex
            : -1;

        public float GroundY { private get; set; } = float.NegativeInfinity;

        public int ArmIndex => -1;

        public int HitCount => this._strike.HitCount;

        // All the while the rig carries the pelvis over the standing foot, the pin's point comes along. Left where a walk
        // ended, it read as a lost pin a second later and dropped her (headless 2026-12-17).
        public bool ConsumePinRebase() => (this._rig != null) && this._rig.IsCarrying;

        public bool IsStrikingWith(Rigidbody2D body)
        {
            return this.IsDamaging && (this._leg != null)
                   && ((body == this._leg.Hip.Body) || (body == this._leg.Knee.Body) || (body == this._leg.Foot.Body));
        }

        // The kick always goes straight ahead.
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
            this._nextLeg = 0;
            this.GroundY = float.NegativeInfinity;
            this._strike.ResetCount();
        }

        public bool Begin()
        {
            if (this.IsActive || (this._cooldownLeft > 0f)) return false;

            this.Release();
            if (!this.TryPickLeg()) return false;

            this._strike.Clear();
            this._strike.TipSpin = this._kick.TipSpin;
            // Here, not in the constructor: the stance has not collected its legs yet when it creates the attack.
            if (this._rig == null) this._rig = new MonsterKickRig(this._stance, this._torsoPart, this._settings.VictimMask);
            this._rig.Take(this._legIndex);
            this._timer = 0f;
            this._clock = 0f;
            this.Phase = MonsterAttackPhase.Windup;
            this.PinLead = 1f;
            this.PinScale = this._kick.SupportPinScale;
            MonsterAttackEvents.RaiseStarted(this, this._stance, this._torso.position);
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
            if (wasActive) this._cooldownLeft = this._settings.CooldownSeconds;
            this.Phase = MonsterAttackPhase.Idle;
            this.Release();
            if (wasActive) MonsterAttackEvents.RaiseCancelled(this);
        }

        public void Tick(float dt)
        {
            if (!this.IsActive)
            {
                this._cooldownLeft = Mathf.Max(0f, this._cooldownLeft - dt);
                if (this._recoveryLeft > 0f) this.Recover(dt);
                return;
            }

            // What the last physics step of the kick swept through.
            if (this.IsDamaging) this.ResolveHits();

            this._timer += dt;
            if ((this.Phase == MonsterAttackPhase.Windup) && (this._timer >= this._settings.WindupSeconds))
            {
                this.Phase = MonsterAttackPhase.Strike;
                MonsterAttackEvents.RaiseCancelled(this);
                this._timer -= this._settings.WindupSeconds;
                this.SampleLeg(this._previous);
                MonsterAttackEvents.RaiseStruck(this._stance, MonsterBlow.Kick, this._previous[1]);
            }

            if (this.IsDamaging && (this._timer >= this._settings.StrikeSeconds))
            {
                this.Finish();
                return;
            }

            this._clock = (this.Phase == MonsterAttackPhase.Windup)
                ? this._timer / this._settings.WindupSeconds
                : 1f + (this._timer / this._settings.StrikeSeconds);
            this._rig.Drive(new MonsterKickPose(this._clock), this.GroundY, dt);
        }

        /// <summary>Takes the next leg in turn that is whole and whose partner is on the ground. O(legs²), two legs.</summary>
        private bool TryPickLeg()
        {
            MonsterIkLeg[] legs = this._stance.Legs;
            int first = this.FirstChoice(legs);
            for (int tried = 0; tried < legs.Length; tried++)
            {
                int index = (first + tried) % legs.Length;
                if (!legs[index].IsIntact || !this.HasSupport(legs, index)) continue;
                if (!legs[index].Foot.Body.TryGetComponent(out this._footShape)) continue;

                this._leg = legs[index];
                this._legIndex = index;
                this._nextLeg = (index + 1) % legs.Length;
                return true;
            }
            return false;
        }

        /// <summary>Mid-stride the leg already off the ground, else the one behind: the planted leg carries her. With the
        /// feet together, the leg whose turn it is.</summary>
        private int FirstChoice(MonsterIkLeg[] legs)
        {
            if ((legs.Length != 2) || !legs[0].IsIntact || !legs[1].IsIntact) return this._nextLeg;

            Vector2 apart = (legs[0].Foot.Body.position - legs[1].Foot.Body.position) / this.RigScale;
            if (Mathf.Abs(apart.y) > RaisedFoot) return (apart.y > 0f) ? 0 : 1;
            if (Mathf.Abs(apart.x) > FootBehind) return ((apart.x * this._stance.FacingSign) < 0f) ? 0 : 1;
            return this._nextLeg;
        }

        private bool HasSupport(MonsterIkLeg[] legs, int kicking)
        {
            float highest = this.GroundY + (this._kick.SupportHeight * this.RigScale);
            for (int i = 0; i < legs.Length; i++)
            {
                if ((i != kicking) && legs[i].IsIntact && (legs[i].Foot.Body.position.y <= highest)) return true;
            }
            return false;
        }

        private float RigScale => Mathf.Abs(this._stance.transform.lossyScale.y);

        private void Finish()
        {
            this.Phase = MonsterAttackPhase.Idle;
            this._cooldownLeft = this._settings.CooldownSeconds;
            this._recoveryFrom = this._clock;
            this._recoveryLeft = this._settings.RecoverySeconds;
            if (this._recoveryLeft <= 0f) this.Release();
        }

        private void Recover(float dt)
        {
            this._recoveryLeft -= dt;
            if (this._recoveryLeft <= 0f)
            {
                this.Release();
                return;
            }

            // A kick cut short eases back from wherever it was: a windup along its own way, a kick through the way back.
            float share = this._recoveryLeft / this._settings.RecoverySeconds;
            this._clock = (this._recoveryFrom < 1f) ? this._recoveryFrom * share : Mathf.Lerp(3f, this._recoveryFrom, share);
            this._rig.Drive(new MonsterKickPose(this._clock), this.GroundY, dt);
            this.PinLead = share;
            this.PinScale = Mathf.Lerp(1f, this._kick.SupportPinScale, share);
        }

        /// <summary>Hands the body back to the stance: the clip's angles and the ordinary pose drive.</summary>
        private void Release()
        {
            this._rig?.Release();
            this._leg = null;
            this._recoveryLeft = 0f;
            this.PinLead = 0f;
            this.PinScale = 1f;
        }

        private void SampleLeg(Vector2[] points)
        {
            Transform foot = this._footShape.transform;
            Vector2 offset = this._footShape.offset;
            for (int i = 0; i < s_footSamples.Length; i++)
            {
                points[i] = foot.TransformPoint(new Vector2(offset.x + (this._footShape.size.x * s_footSamples[i]), offset.y));
            }

            Vector2 ankle = foot.TransformPoint(this._leg.Foot.Anchor);
            Vector2 knee = this._leg.Knee.Body.transform.TransformPoint(this._leg.Knee.Anchor);
            for (int i = 0; i < s_shinSamples.Length; i++)
            {
                points[s_footSamples.Length + i] = Vector2.Lerp(ankle, knee, s_shinSamples[i]);
            }
        }

        // O(samples × hits), during the kick only. Swept from the last step, so a fast leg passes through nobody.
        private void ResolveHits()
        {
            if (!this._footShape || !this._leg.Foot.IsConnected) return;

            float facing = this._stance.FacingSign;
            float radius = this._kick.FootRadius * this.RigScale;
            this.SampleLeg(this._current);
            for (int i = 0; i < s_sampleCount; i++)
            {
                Vector2 heading = (this._current[i] - this._previous[i]).normalized;
                Vector2 direction = new Vector2(facing * Mathf.Max(heading.x * facing, MinForward), Mathf.Max(heading.y, MinLift)).normalized;
                this._strike.Sweep(this._previous[i], this._current[i], radius, this._settings.Damage, direction, this._kick.ThrowSpeed);
                this._previous[i] = this._current[i];
            }
        }

        // The hit flash and sparks, at the spot the leg really struck.
        private void OnFootHit(CatnapBlow blow, Vector2 point, Vector2 direction)
        {
            MonsterAttackEvents.RaiseSweepHit(this._stance, point, direction);
        }
    }
}
