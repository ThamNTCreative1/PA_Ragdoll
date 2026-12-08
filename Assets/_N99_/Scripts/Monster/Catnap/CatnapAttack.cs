using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>Where Catnap's attack is in its timeline.</summary>
    public enum CatnapAttackPhase
    {
        Idle,
        Rear,
        RearTop,
        Slam,
        StompRecover,
        Chamber,
        ChamberHold,
        Kick,
        KickFollow,
        KickRecover,
        WhipWindup,
        WhipTop,
        WhipStrike,
        WhipImpact,
        WhipRecover,
    }

    /// <summary>What a blow reported to <see cref="CatnapStance.BlowLanded"/> was, for the effects it shows.</summary>
    public enum CatnapBlow
    {
        /// <summary>A fore paw of the stomp struck a character.</summary>
        Stomp,

        /// <summary>The stomp's fore paws came down: raised once per stomp, struck or not, at the landing spot.</summary>
        Shockwave,

        Kick,
        Whip,
    }

    /// <summary>
    /// Catnap's attacks (GD 2026-12-01, replacing the swipe and the pounce), one at a time under one cooldown:
    /// <list type="bullet">
    /// <item><b>Ahead:</b> the rear-up stomp (<see cref="CatnapStomp"/>), a target's head within
    /// <see cref="CatnapAttackSettings.StompRange"/> of the chest.</item>
    /// <item><b>Behind</b>, measured from the hind paws to the target's torso: the back kick (<see cref="CatnapKick"/>)
    /// up to <see cref="CatnapAttackSettings.KickRange"/>, the tail whip (<see cref="CatnapTailWhip"/>) past it up to
    /// <see cref="CatnapAttackSettings.WhipRange"/>. Started by the brain through
    /// <see cref="IMonsterRearAttack"/>, so a target close behind is struck instead of turned to.</item>
    /// </list>
    /// Each character takes damage at most once per attack; kills are credited to the monster
    /// (<see cref="CatnapStrike"/>). The stance reads the running attack's pose from here.
    /// </summary>
    internal sealed class CatnapAttack
    {
        // A target this far ahead of the hind paws (under the hindquarters) still counts as behind for the kick, units.
        private const float UnderHips = 0.3f;

        private readonly Component _owner;
        private readonly Transform _hindquarters;
        private readonly CatnapAttackSettings _settings;
        private readonly CatnapStrike _strike;
        private readonly CatnapStomp _stomp;
        private readonly CatnapKick _kick;
        private readonly CatnapTailWhip _whip;
        private readonly CatnapMove[] _moves;
        private readonly System.Action<CatnapBlow, Vector2, Vector2> _onBlow;
        private CatnapMove _current;
        private CatnapAttackPhase _announcedPhase;
        private float _cooldown;

        /// <param name="tail">The tail's geometry; null leaves Catnap without the tail whip.</param>
        /// <param name="onBlow">Told of every blow that lands and of each stomp's landing (see <see cref="CatnapBlow"/>):
        /// what it was, where, and the direction it throws.</param>
        public CatnapAttack(Component owner, CatnapAttackSettings settings, CatnapLeg[] legs, Transform rig, Transform hindquarters,
            CatnapTailChain tail, int ground, System.Action<CatnapBlow, Vector2, Vector2> onBlow)
        {
            this._owner = owner;
            this._hindquarters = hindquarters;
            this._settings = settings;
            this._onBlow = onBlow;
            int mask = settings.VictimMask.value;
            if (mask == 0) mask = PrototypeRig.CharacterMask();
            this._strike = new CatnapStrike(owner, mask, settings.KnockDownSeconds, this.OnBlow);
            this._stomp = new CatnapStomp(settings, legs, rig, this._strike, ground, mask);
            this._kick = new CatnapKick(settings, legs, rig, this._strike, ground, mask);
            this._whip = (tail != null) ? new CatnapTailWhip(settings, tail, hindquarters, this._strike) : null;
            this._moves = (this._whip != null) ? new CatnapMove[] { this._stomp, this._kick, this._whip } : new CatnapMove[] { this._stomp, this._kick };
        }

        public CatnapAttackPhase Current => (this._current != null) ? this._current.Phase : CatnapAttackPhase.Idle;

        public bool IsActive => (this._current != null) && this._current.IsActive;

        public bool IsDamaging => this.IsActive && this._current.IsDamaging;

        /// <summary>The stomp carries the body: the stance holds it on <see cref="TryGetBodyPose"/> instead of the
        /// suspension.</summary>
        public bool HoldsBody => this.IsActive && this._current.TryGetBodyPose(out _, out _);

        /// <summary>Characters damaged since the last spawn. Diagnostics and tests.</summary>
        public int HitCount => this._strike.HitCount;

        public float Crouch => this.IsActive ? this._current.Crouch : 0f;

        public float ForeCrouch => this.IsActive ? this._current.ForeCrouch : 0f;

        public bool IsStrikingWith(Rigidbody2D body) => this.IsActive && this._current.IsStrikingWith(body);

        /// <summary>Share of the attack leg boost the posed legs move with now.</summary>
        public float LegBoostShare => this.IsActive ? this._current.LegBoostShare : 1f;

        public bool BracesLegs => this.IsActive && this._current.BracesLegs;

        /// <summary>Sets leg <paramref name="index"/>'s target if the running attack moves it.</summary>
        public bool PoseLeg(int index) => this.IsActive && this._current.PoseLeg(index);

        public bool TryGetBodyPose(out Vector2 pivot, out float pitch)
        {
            pivot = Vector2.zero;
            pitch = 0f;
            return this.IsActive && this._current.TryGetBodyPose(out pivot, out pitch);
        }

        /// <summary>The stomp's body met a wall at <paramref name="pitch"/> (see <see cref="CatnapStomp.Blocked"/>).</summary>
        public void BlockRear(float pitch)
        {
            if (this.IsActive && (this._current == this._stomp)) this._stomp.Blocked(pitch);
        }

        public bool TryGetTailPose(out float a0, out float a5, out float blend)
        {
            a0 = 0f;
            a5 = 0f;
            blend = 0f;
            return this.IsActive && this._current.TryGetTailPose(out a0, out a5, out blend);
        }

        /// <summary>
        /// The stomp at a target ahead. <paramref name="gap"/>: horizontal distance from the chest to
        /// <paramref name="aim"/>, the target's head, along the facing; <paramref name="roomAhead"/>: how far the body can
        /// move ahead before a wall. False while cooling down or attacking, or with the target behind or out of range.
        /// </summary>
        public bool BeginAhead(Vector2 aim, float gap, Vector2 hips, float facing, float roomAhead)
        {
            if (!this.IsReady || (gap < 0f) || (gap > this._settings.StompRange)) return false;

            return this.Start(this._stomp, this._stomp.Begin(aim, hips, facing, roomAhead));
        }

        /// <summary>
        /// The kick or the tail whip at a target behind. <paramref name="behind"/>: how far the target's torso
        /// (<paramref name="target"/>) stands behind the hind paws, units; <paramref name="groundY"/> the floor under
        /// them. The kick up to its range, the whip past it; nearer than the whip's reach with no hind leg to kick, the
        /// whip. False while cooling down or attacking, or with nothing that reaches.
        /// </summary>
        public bool BeginBehind(Vector2 target, float behind, float groundY, float facing)
        {
            if (!this.IsReady || (behind < -UnderHips) || (behind > this._settings.WhipRange)) return false;

            if ((behind <= this._settings.KickRange) && this._kick.CanKick) return this.Start(this._kick, this._kick.Begin(target, facing));
            return (this._whip != null) && this.Start(this._whip, this._whip.Begin(target, groundY, facing));
        }

        public void Cancel()
        {
            if (!this.IsActive) return;

            this._current.Stop();
            MonsterAttackEvents.RaiseCancelled(this);
            this._cooldown = this._settings.CooldownSeconds;
        }

        /// <summary>Gives every ghosted leg its collisions back at once (a delete or reset mid-attack).</summary>
        public void Restore()
        {
            this._stomp.Restore();
            this._kick.Restore();
        }

        public void Reset()
        {
            this.Cancel();
            this._stomp.Restore();
            this._kick.Restore();
            this._cooldown = 0f;
            this._strike.ResetCount();
        }

        /// <summary>One step of the timeline. <paramref name="cooldownDt"/> is the step scaled by the pace (Chilled cools
        /// down slower).</summary>
        public void Tick(float dt, float cooldownDt)
        {
            foreach (CatnapMove move in this._moves)
            {
                move.Settle();
            }
            if (!this.IsActive)
            {
                this._cooldown = Mathf.Max(0f, this._cooldown - cooldownDt);
                return;
            }

            this._current.Tick(dt);
            this.AnnounceThrownBlow();
            if (!this._current.IsActive) this._cooldown = this._settings.CooldownSeconds;
        }

        // The kick and the whip sound as they are thrown, hit or miss; the stomp sounds as its paws land (OnBlow).
        private void AnnounceThrownBlow()
        {
            CatnapAttackPhase phase = this.Current;
            if (phase == this._announcedPhase) return;

            this._announcedPhase = phase;
            if (phase == CatnapAttackPhase.Kick)
            {
                MonsterAttackEvents.RaiseStruck(this._owner, MonsterBlow.Kick, this._hindquarters.position);
            }
            else if (phase == CatnapAttackPhase.WhipStrike)
            {
                MonsterAttackEvents.RaiseStruck(this._owner, MonsterBlow.TailWhip, this._hindquarters.position);
            }
        }

        private void OnBlow(CatnapBlow blow, Vector2 point, Vector2 direction)
        {
            if (blow == CatnapBlow.Shockwave) MonsterAttackEvents.RaiseStruck(this._owner, MonsterBlow.Stomp, point);
            if (this._onBlow != null) this._onBlow(blow, point, direction);
        }

        private bool IsReady => !this.IsActive && (this._cooldown <= 0f);

        private bool Start(CatnapMove move, bool hasStarted)
        {
            if (!hasStarted) return false;

            this._current = move;
            this._strike.Clear();
            this._strike.Blow = (move == this._stomp) ? CatnapBlow.Stomp : ((move == this._kick) ? CatnapBlow.Kick : CatnapBlow.Whip);
            // Only the stomp's throws tip characters over: the kick's and the whip's distances were tuned without.
            this._strike.TipSpin = (move == this._stomp) ? this._settings.KnockTipSpin : 0f;
            // The owner carries the MonsterVoice; the rig root never moves with the body, the hindquarters do.
            MonsterAttackEvents.RaiseStarted(this, this._owner, this._hindquarters.position);
            return true;
        }
    }
}
