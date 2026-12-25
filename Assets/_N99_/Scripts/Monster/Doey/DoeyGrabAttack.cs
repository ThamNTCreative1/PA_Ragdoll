using System;
using _Project.Scripts.Combat.Core;
using Sandbox.Character;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>Where Evil Doey's grab is in its timeline.</summary>
    public enum DoeyGrabPhase
    {
        Idle,

        /// <summary>The mouth arms coil back and lash out.</summary>
        Lash,

        /// <summary>The hands hold the victim: dragged in, then struck by each tentacle in turn.</summary>
        Hold,

        /// <summary>The hands have let go (or missed) and everything draws back.</summary>
        Recover,

        /// <summary>A victim too close to grab: the tentacles strike it in turn where it stands.</summary>
        Flurry,
    }

    /// <summary>
    /// Evil Doey's attack (GD 2026-12-07, mock-up "A++"): the two mouth arms lash out and grab the brain's target, drag
    /// it in front of the mouth and hold it there while every mouth tentacle strikes it in turn, then let it drop.
    /// Hosted by <see cref="CatnapStance"/> (<see cref="ICatnapHostedAttack"/>), which ticks it once per physics step
    /// and stands still while it runs.
    /// <list type="bullet">
    /// <item><b>Far or near</b> (GD 2026-12-07). A victim far enough ahead is grabbed and struck in a frenzy. One too
    /// close for the hands is struck where it stands by the same tentacles, slower, neither held nor knocked down;
    /// once it leaves their reach the blows stop, and the next attack can grab it.</item>
    /// <item><b>Lost legs</b> (GD 2026-12-11). Whatever legs are gone, the tentacles still strike a victim near enough,
    /// even with the body lying where it fell. Grabbing needs at least one whole front leg: with both gone a victim
    /// out of the tentacles' near reach is not attacked.</item>
    /// <item><b>Grab.</b> Decided at the end of the lash: the victim's torso must still be ahead and within the arms'
    /// reach. A miss draws the arms back and costs the cooldown.</item>
    /// <item><b>Hold.</b> The victim's torso and head are carried by velocity to their places in front of the mouth,
    /// so it cannot walk, fall or be knocked out of the hands (GD: "nạn nhân không thoát được"); it is kept off its
    /// balance meanwhile. The hold ends early only when the victim dies, is converted or is removed, or the monster
    /// itself can no longer act.</item>
    /// <item><b>Frenzy</b> (GD 2026-12-07, mock-up v5). On a held victim the tentacles lash in turn and round again,
    /// ten lashes 0.08 s apart, then all strike at once: the finishing blow, which throws the victim away as the
    /// hands let go. <see cref="IsFrenzied"/>, <see cref="Lashed"/> and <see cref="Finished"/> tell
    /// <see cref="DoeyFrenzyFx"/> what to draw; each blow also asks for a camera shake.</item>
    /// <item><b>Blows.</b> Each on its own part of the victim, each dealing its damage on the weapon channel
    /// credited to the monster (the grab itself deals none). The limbs are drawn only
    /// (<see cref="MonsterSoftLimbs"/>): a blow lands by the timeline, not by a collision.</item>
    /// <item><b>Pose.</b> Every step the arms and tentacles are given their reach for the moment; the limbs' own
    /// component draws them.</item>
    /// </list>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class DoeyGrabAttack : MonoBehaviour, ICatnapHostedAttack
    {
        // The shape of each move inside the timeline, seconds, from the accepted mock-up's key frames.
        private const float CoilShare = 0.75f;
        private const float CoilRelease = 0.05f;
        private const float ArmRetract = 0.42f;
        private const float ArmSagEase = 0.6f;
        private const float StrikeWindLead = 0.32f;
        private const float StrikeLead = 0.10f;
        private const float StrikeWindShare = 0.85f;
        private const float StrikeHold = 0.07f;
        private const float StrikeRetract = 0.36f;
        private const float StrikeSagEase = 0.45f;
        // A lash of the frenzy is the same move, quicker; the finishing blow winds up shorter still and lingers.
        private const float LashWindLead = 0.2f;
        private const float LashLead = 0.07f;
        private const float LashHold = 0.04f;
        private const float LashRetract = 0.18f;
        private const float FinisherWindLead = 0.14f;
        private const float FinisherLead = 0.06f;
        private const float FinisherHold = 0.06f;
        private const float FinisherRetract = 0.3f;
        private const float InsideSlide = 0.1f;
        private const float InsideLead = 0.25f;
        // The tentacles flare while the attack runs: their sway at its widest through the lash, then a little wider
        // than idle until everything has drawn back.
        private const float FlareSeconds = 0.3f;
        private const float FlarePeak = 2.2f;
        private const float FlareHeld = 1.2f;
        // A held victim is kept off its balance this long past each step, so it never rights itself in the hands.
        private const float HeldOffBalance = 0.25f;
        // Share of its turn rate a held torso keeps each step.
        private const float HeldSpinKeep = 0.8f;
        // A blow's jolt: mostly along the facing, a little up.
        private const float JoltRise = 0.3f;
        // A victim being struck in the near form may stray this share past the near reach before the blows stop.
        private const float NearLeaveSlack = 1.25f;

        [SerializeField] private MonsterSoftLimbs limbs;
        [SerializeField] private MonsterBrain brain;
        [SerializeField] private DoeyGrabSettings settings = new DoeyGrabSettings();

        private int[] _armLimbs;
        private int[] _strikeLimbs;
        private Vector2[] _armPoints;
        private Vector2[] _strikePoints;
        private Ragdoll _victim;
        private Sandbox.Ragdoll.Ragdoll _victimHealth;
        private Vector2 _grabPoint;
        private float _headGap;
        private float _time;
        private float _cooldown;
        private float _facing = 1f;
        private int _nextStrike;
        // Blows from this one on are not thrown: the victim was lost, or never caught.
        private int _strikeLimit;
        private bool _isHolding;
        private bool _isGrabDecided;
        private bool _grabSoundSent;
        // The near form: no arms, no hold, slower blows.
        private bool _isNear;
        // This attack's timeline, seconds from its start: the first blow, the gap between blows, the blows' end
        // (where the hands let go), the attack's end.
        private float _firstStrikeAt;
        private float _strikeGap;
        private float _releaseAt;
        private float _endAt;
        private bool _isMisbuilt;

        /// <summary>A lash of the frenzy landed: where the tentacle swung from, where it struck, and its bow, world space.</summary>
        public event Action<Vector2, Vector2, float> Lashed;

        /// <summary>The frenzy's finishing blow landed at this point, world space.</summary>
        public event Action<Vector2> Finished;

        public DoeyGrabPhase Phase { get; private set; }

        /// <summary>Holding a victim with the frenzy showing: from just before the drag ends until the hands let go.</summary>
        public bool IsFrenzied => this._isHolding && (this._time >= this.settings.FrenzyStart);

        public bool IsActive => this.Phase != DoeyGrabPhase.Idle;

        public bool StrikesWhileDown => true;

        public float AttackRange => this.settings.AttackRange;

        public bool IsTargetBeyondReach(float facing)
        {
            Ragdoll target = this.brain ? this.brain.Target : null;
            if (!IsGrabbable(target) || !this.EnsureBound()) return false;

            Vector2 offset = target.TorsoRigidbody2D.position - this.limbs.RootWorld(this._armLimbs[0]);
            float reach = this.settings.GrabReach;
            return ((offset.x * facing) >= this.settings.NearAhead) && (offset.sqrMagnitude > (reach * reach));
        }

        /// <summary>The victim in the hands now; null when none is held.</summary>
        public Ragdoll Victim => this._isHolding ? this._victim : null;

        /// <summary>Blows that dealt damage since the last spawn. Diagnostics and tests.</summary>
        public int HitCount { get; private set; }

        /// <summary>Seconds into the running attack. Diagnostics and tests.</summary>
        public float Elapsed => this._time;

        public DoeyGrabSettings Settings => this.settings;

        public void ResetState()
        {
            this.Cancel();
            this._cooldown = 0f;
            this.HitCount = 0;
        }

        public bool TryBegin(float facing, int intactFrontLegs)
        {
            if (this.IsActive || (this._cooldown > 0f) || !this.EnsureBound()) return false;

            Ragdoll target = this.brain ? this.brain.Target : null;
            if (!IsGrabbable(target)) return false;

            bool isFar = (intactFrontLegs > 0) && this.IsInReach(target, facing, this.settings.NearAhead);
            if (!isFar && !this.IsNear(target, facing, 1f)) return false;

            DoeyGrabSettings s = this.settings;
            this._isNear = !isFar;
            this._firstStrikeAt = isFar ? s.StrikeTime(0) : s.NearStrikeTime(0);
            this._strikeGap = isFar ? (s.StrikeTime(1) - s.StrikeTime(0)) : (s.NearStrikeTime(1) - s.NearStrikeTime(0));
            this._releaseAt = isFar ? s.ReleaseTime : (s.NearEndTime - s.NearRecoverSeconds);
            this._endAt = isFar ? s.EndTime : s.NearEndTime;
            this._victim = target;
            this._victimHealth = target.GetComponent<Sandbox.Ragdoll.Ragdoll>();
            this._facing = facing;
            this._time = 0f;
            this._nextStrike = 0;
            this._strikeLimit = this._isNear ? s.StrikeCount : s.LashCount;
            this._isHolding = false;
            this._isGrabDecided = this._isNear;
            this._grabSoundSent = false;
            this.Phase = this._isNear ? DoeyGrabPhase.Flurry : DoeyGrabPhase.Lash;
            this.AimAtVictim();
            MonsterAttackEvents.RaiseStarted(this, this, this.limbs.RootWorld(this._armLimbs[0]));
            return true;
        }

        public void Tick(float dt, bool canAct, float facing)
        {
            if (!this.IsActive)
            {
                this._cooldown = Mathf.Max(0f, this._cooldown - dt);
                return;
            }

            if (!canAct)
            {
                this.Cancel();
                return;
            }

            this._facing = facing;
            this._time += dt;
            if (!this._isNear && !this._grabSoundSent && this._time >= this.settings.WindUpSeconds)
            {
                this._grabSoundSent = true;
                MonsterAttackEvents.RaiseAction(this, MonsterActionCue.GrabExtend, this.limbs.RootWorld(this._armLimbs[0]));
            }
            if (!this._isGrabDecided && (this._time >= this.settings.GrabTime)) this.DecideGrab();
            if (this.Phase == DoeyGrabPhase.Flurry) this.TickFlurry();
            else if (this._isHolding) this.TickHold();
            else if (!this._isGrabDecided && IsGrabbable(this._victim)) this.AimAtVictim();

            this.PoseLimbs();
            if (this._time >= this._endAt) this.Finish();
        }

        public void Cancel()
        {
            if (!this.IsActive) return;

            this.Release();
            this.Finish();
            MonsterAttackEvents.RaiseCancelled(this);
        }

        private void OnDisable()
        {
            // A pool return or a delete mid-attack must not leave a victim marked as held.
            this.Cancel();
        }

        private void Finish()
        {
            this.Phase = DoeyGrabPhase.Idle;
            this._cooldown = this.settings.CooldownSeconds;
            this._victim = null;
            this._victimHealth = null;
            this._isHolding = false;
            if (!this.limbs || (this._armLimbs == null)) return;

            this.limbs.SwayGain = 1f;
            foreach (int limb in this._armLimbs)
            {
                this.limbs.ClearPose(limb);
            }
            foreach (int limb in this._strikeLimbs)
            {
                this.limbs.ClearPose(limb);
            }
        }

        // The end of the lash: the hands close on a victim still in reach, or on nothing.
        private void DecideGrab()
        {
            this._isGrabDecided = true;
            if (IsGrabbable(this._victim) && this.IsInReach(this._victim, this._facing, this.settings.MinAhead))
            {
                this._isHolding = true;
                this.Phase = DoeyGrabPhase.Hold;
                MonsterAttackEvents.RaiseAction(this, MonsterActionCue.GrabCatch, this._victim.TorsoRigidbody2D.position);
                this._grabPoint = this._victim.TorsoRigidbody2D.position;
                RagdollPart head = this._victim.Head;
                this._headGap = head ? Vector2.Distance(head.Rigidbody.position, this._grabPoint) : 0f;
                return;
            }

            // A miss: no blows, and the arms draw back from where they reached.
            this._strikeLimit = 0;
            this._time = Mathf.Max(this._time, this._releaseAt);
            this.Phase = DoeyGrabPhase.Recover;
        }

        private void TickHold()
        {
            if (!IsGrabbable(this._victim))
            {
                this.CutShort();
                return;
            }

            this.CarryVictim();
            this.AimAtVictim();
            if (!this.ThrowDueStrikes()) return;

            if (this._time >= this._releaseAt)
            {
                this.ThrowFinisher(this._victim);
                this.Phase = DoeyGrabPhase.Recover;
            }
        }

        // The finishing blow: every tentacle on the victim at once, and the victim thrown from the opening hands. Its
        // damage goes to the head: the torso has taken four lashes by then, and one more point there would kill a
        // full-health human, where the GD wants a whole frenzy survived.
        private void ThrowFinisher(Ragdoll victim)
        {
            Vector2 point = victim.TorsoRigidbody2D.position;
            Sandbox.Ragdoll.RagdollPart head = this.PartFor(PartKind.Head);
            if (head && (MonsterHit.Apply(head, this.settings.FinisherDamage, this.limbs.RootWorld(this._armLimbs[0])) != false))
            {
                this.HitCount++;
                MonsterAttackEvents.RaiseLanded(this, point);
            }

            this.Release();
            MonsterAttackEvents.RaiseShake(this, point, this.settings.FinisherShake);
            this.Finished?.Invoke(point);
            MonsterAttackEvents.RaiseAction(this, MonsterActionCue.Finisher, point);
            if (!victim) return;

            Vector2 fling = new Vector2(this.settings.FlingVelocity.x * this._facing, this.settings.FlingVelocity.y);
            foreach (RagdollPart part in victim.Parts)
            {
                if (part && part.Rigidbody) part.Rigidbody.linearVelocity = fling;
            }
        }

        // The near form: the victim is free, so each step it must still be there to strike.
        private void TickFlurry()
        {
            if (!IsGrabbable(this._victim) || !this.IsNear(this._victim, this._facing, NearLeaveSlack))
            {
                this.CutShort();
                return;
            }

            this.AimAtVictim();
            if (this.ThrowDueStrikes() && (this._time >= this._releaseAt)) this.Phase = DoeyGrabPhase.Recover;
        }

        // Lands every blow whose time has come. False when one of them ended the attack's blows (the victim died).
        private bool ThrowDueStrikes()
        {
            while ((this._nextStrike < this._strikeLimit) && (this._time >= this.StrikeTime(this._nextStrike)))
            {
                this.Strike(this._nextStrike++);
                if (!IsGrabbable(this._victim))
                {
                    this.CutShort();
                    return false;
                }
            }
            return true;
        }

        private float StrikeTime(int index) => this._firstStrikeAt + (index * this._strikeGap);

        // The victim died, was converted, is gone or (free, the near form) left the tentacles' reach: the blows not
        // yet thrown are dropped and everything draws back.
        private void CutShort()
        {
            this._strikeLimit = this._nextStrike;
            this.Release();
            this._time = Mathf.Max(this._time, this._releaseAt);
            this.Phase = DoeyGrabPhase.Recover;
        }

        private void Release()
        {
            if (!this._isHolding) return;

            this._isHolding = false;
            if (this._victim) this._victim.KnockDown(this.settings.KnockDownSeconds);
        }

        /// <summary>
        /// Carries the held victim: its torso toward its place (where it was grabbed, then in front of the mouth as the
        /// drag runs) and its head toward a point over the torso, leaning in, both by velocity under a speed ceiling.
        /// Set every step, the velocities override whatever the victim, gravity or a shove would do: that is the hold.
        /// </summary>
        private void CarryVictim()
        {
            DoeyGrabSettings s = this.settings;
            float drag = Ramp(this._time, s.DragStart, s.DragEnd);
            Vector2 root = this.limbs.RootWorld(this._armLimbs[0]);
            Vector2 held = root + new Vector2(s.HoldOffset.x * this._facing, s.HoldOffset.y);
            Vector2 place = Vector2.Lerp(this._grabPoint, held, drag);

            this._victim.KnockDown(HeldOffBalance);
            Rigidbody2D torso = this._victim.TorsoRigidbody2D;
            torso.linearVelocity = this.Pull(torso.position, place);
            torso.angularVelocity *= HeldSpinKeep;

            RagdollPart head = this._victim.Head;
            if (!head) return;

            // The head leans toward the mouth, which is behind the victim's place along the facing.
            Vector2 up = PrototypeRig.Rotate(Vector2.up, s.HoldLean * drag * this._facing);
            head.Rigidbody.linearVelocity = this.Pull(head.Rigidbody.position, place + (up * this._headGap));
        }

        private Vector2 Pull(Vector2 from, Vector2 to)
        {
            return Vector2.ClampMagnitude((to - from) * this.settings.HoldRate, this.settings.HoldMaxSpeed);
        }

        private void Strike(int index)
        {
            // The tentacles take turns: past the last one the frenzy goes round again.
            int slot = index % this._strikeLimbs.Length;
            DoeyGrabSettings.Strike strike = this.settings.StrikeAt(slot);
            Sandbox.Ragdoll.RagdollPart part = this.PartFor(strike.part);
            if (!part) return;

            int limb = this._strikeLimbs[slot];
            Vector2 origin = this.limbs.RootWorld(limb);
            Vector2 point = this._strikePoints[slot];
            Rigidbody2D body = part ? part.Rigidbody : null;
            float damage = this._isNear ? this.settings.StrikeDamage : this.settings.LashDamage;
            bool result = MonsterHit.Apply(part, damage, origin);
            if (!this._isNear)
            {
                MonsterAttackEvents.RaiseShake(this, point, this.settings.LashShake);
                this.Lashed?.Invoke(this.FromRoot(limb, strike.windUp), point, strike.sag * this._facing);
            }
            if (result == false) return;

            this.HitCount++;
            MonsterAttackEvents.RaiseLanded(this, point);
            // A held victim is carried by velocity: a jolt would only be overwritten.
            MonsterAttackEvents.RaiseAction(this, this._isNear ? MonsterActionCue.NearHit : MonsterActionCue.FrenzyLash, point);
            if (body && this._isNear) body.linearVelocity += new Vector2(this._facing, JoltRise) * this.settings.StrikeJolt;
        }

        // The victim's part of that kind still on its body; its torso when that part is gone.
        private Sandbox.Ragdoll.RagdollPart PartFor(PartKind kind)
        {
            if (!this._victimHealth) return null;

            Sandbox.Ragdoll.RagdollPart part = MonsterHit.Find(this._victimHealth, kind);
            return (MonsterHit.Live(part)) ? part : MonsterHit.Find(this._victimHealth, PartKind.Torso);
        }

        // Where each hand grips and each tentacle lands, world space, read off the victim as it is now.
        private void AimAtVictim()
        {
            for (int i = 0; i < this._armPoints.Length; i++)
            {
                DoeyGrabSettings.Arm arm = this.settings.ArmAt(i);
                this._armPoints[i] = this.PartPoint(arm.grip) + (Vector2.up * arm.gripRise);
            }
            for (int i = 0; i < this._strikePoints.Length; i++)
            {
                DoeyGrabSettings.Strike strike = this.settings.StrikeAt(i);
                this._strikePoints[i] = this.PartPoint(strike.part) + (Vector2.up * strike.rise);
            }
        }

        private Vector2 PartPoint(PartKind kind)
        {
            Vector2 torso = this._victim.TorsoRigidbody2D.position;
            RagdollPart part = MonsterHit.Find(this._victim, kind);
            return (part && part.Rigidbody) ? part.Rigidbody.position : torso;
        }

        /// <summary>
        /// Gives every arm and tentacle its reach for this moment of the timeline. An arm coils back, lashes to its
        /// grip and stays there until the release; a tentacle draws back, strikes, lingers and draws in, each around
        /// its own blow's time. O(arms + strikes).
        /// </summary>
        private void PoseLimbs()
        {
            DoeyGrabSettings s = this.settings;
            float t = this._time;
            float release = this._releaseAt;
            this.limbs.SwayGain = 1f + ((FlarePeak - 1f) * Ramp(t, 0f, FlareSeconds))
                - ((FlarePeak - FlareHeld) * Ramp(t, FlareSeconds, this._firstStrikeAt))
                - ((FlareHeld - 1f) * Ramp(t, release, this._endAt));

            for (int i = 0; i < this._armLimbs.Length; i++)
            {
                DoeyGrabSettings.Arm arm = s.ArmAt(i);
                int limb = this._armLimbs[i];
                float local = t - arm.delay;
                float coil = CoilShare * Ramp(local, 0f, s.WindUpSeconds) * (1f - Ramp(local, s.WindUpSeconds, s.WindUpSeconds + CoilRelease));
                float reach = Ramp(local, s.WindUpSeconds, s.GrabTime) * (1f - Ramp(local, release, release + ArmRetract));
                this.limbs.ClearPose(limb);
                if (this._isNear) continue;

                this.limbs.AddReach(limb, this.FromRoot(limb, arm.coil), coil, 0f);
                this.limbs.AddReach(limb, this._armPoints[i], reach, arm.sag * (1f - (ArmSagEase * reach)));
            }

            for (int i = 0; i < this._strikeLimbs.Length; i++)
            {
                DoeyGrabSettings.Strike strike = s.StrikeAt(i);
                int limb = this._strikeLimbs[i];
                this.limbs.ClearPose(limb);
                if (i >= this._strikeLimit) continue;

                float wind;
                float hit;
                float insideFrom;
                float insideTo;
                if (this._isNear)
                {
                    float at = this.StrikeTime(i);
                    wind = StrikeWindShare * Ramp(t, at - StrikeWindLead, at - StrikeLead) * (1f - Ramp(t, at - StrikeLead, at));
                    hit = Ramp(t, at - StrikeLead, at) * (1f - Ramp(t, at + StrikeHold, at + StrikeRetract));
                    insideFrom = at - StrikeWindLead;
                    insideTo = at + InsideLead;
                }
                else
                {
                    this.FrenzyPose(i, t, out wind, out hit);
                    insideFrom = this._firstStrikeAt - LashWindLead;
                    insideTo = release + InsideLead;
                }

                if (strike.rootsInside)
                {
                    float slide = Ramp(t, insideFrom, insideFrom + InsideSlide) * (1f - Ramp(t, insideTo - InsideSlide, insideTo + InsideSlide));
                    this.limbs.ShiftRoot(limb, strike.insideShift * slide);
                    if ((t > insideFrom + (InsideSlide * 0.5f)) && (t < insideTo)) this.limbs.SetOrder(limb, strike.insideOrder);
                }
                this.limbs.AddReach(limb, this.FromRoot(limb, strike.windUp), wind, 0f);
                this.limbs.AddReach(limb, this._strikePoints[i], hit, strike.sag * (1f - (StrikeSagEase * hit)));
            }
        }

        // How far tentacle slot is drawn back and how far onto the victim at time t of the frenzy: the most of each
        // over its own lashes (one in every round) and the finishing blow, which is thrown only if no lash was dropped.
        private void FrenzyPose(int slot, float t, out float wind, out float hit)
        {
            wind = 0f;
            hit = 0f;
            int slots = this._strikeLimbs.Length;
            for (int n = slot; n < this._strikeLimit; n += slots)
            {
                float at = this.StrikeTime(n);
                wind = Mathf.Max(wind, Ramp(t, at - LashWindLead, at - LashLead) * (1f - Ramp(t, at - LashLead, at)));
                hit = Mathf.Max(hit, Ramp(t, at - LashLead, at) * (1f - Ramp(t, at + LashHold, at + LashRetract)));
            }

            if (this._strikeLimit < this.settings.LashCount) return;

            float end = this._releaseAt;
            wind = Mathf.Max(wind, Ramp(t, end - FinisherWindLead, end - FinisherLead) * (1f - Ramp(t, end - FinisherLead, end)));
            hit = Mathf.Max(hit, Ramp(t, end - FinisherLead, end) * (1f - Ramp(t, end + FinisherHold, end + FinisherRetract)));
        }

        // A point given from a limb's root in the head's own space, x toward the facing, as a world point.
        private Vector2 FromRoot(int limb, Vector2 offset)
        {
            return this.limbs.RootWorld(limb) + new Vector2(offset.x * this._facing, offset.y);
        }

        // Within the tentacles' reach of the arms' root, and not far behind it. The slack widens both for a victim
        // already being struck, so one swaying at the edge does not end the blows.
        private bool IsNear(Ragdoll target, float facing, float slack)
        {
            Vector2 offset = target.TorsoRigidbody2D.position - this.limbs.RootWorld(this._armLimbs[0]);
            if ((offset.x * facing) < (-this.settings.NearBehind * slack)) return false;

            float reach = this.settings.NearReach * slack;
            return offset.sqrMagnitude <= (reach * reach);
        }

        // At least minAhead ahead of the arms' root and no farther than the hands reach.
        private bool IsInReach(Ragdoll target, float facing, float minAhead)
        {
            Vector2 offset = target.TorsoRigidbody2D.position - this.limbs.RootWorld(this._armLimbs[0]);
            if ((offset.x * facing) < minAhead) return false;

            float reach = this.settings.GrabReach;
            return offset.sqrMagnitude <= (reach * reach);
        }

        // Alive, whole and still in the scene.
        private static bool IsGrabbable(Ragdoll target)
        {
            if (!target || !target.gameObject.activeInHierarchy || !target.TorsoRigidbody2D) return false;

            return !target.TryGetComponent(out Sandbox.Ragdoll.Ragdoll health) || (MonsterHit.Live(health.Torso));
        }

        // 0 before from, 1 after to, eased between.
        private static float Ramp(float time, float from, float to)
        {
            return (to <= from) ? ((time >= to) ? 1f : 0f) : PrototypeRig.Smooth(Mathf.Clamp01((time - from) / (to - from)));
        }

        // Finds each arm's and each tentacle's limb once. False, logged once, when the prefab is
        // miswired: an unassigned slot or a limb the settings name that the rig does not have.
        private bool EnsureBound()
        {
            if (this._armLimbs != null) return true;
            if (this._isMisbuilt) return false;

            if (!this.limbs || (this.settings.ArmCount == 0))
            {
                return this.Misbuilt("has no soft limbs or no mouth arm");
            }

            int[] arms = new int[this.settings.ArmCount];
            for (int i = 0; i < arms.Length; i++)
            {
                arms[i] = this.limbs.IndexOf(this.settings.ArmAt(i).limb);
                if (arms[i] < 0) return this.Misbuilt($"names a mouth arm '{this.settings.ArmAt(i).limb}' the rig does not have");
            }

            int[] strikes = new int[this.settings.StrikeCount];
            for (int i = 0; i < strikes.Length; i++)
            {
                strikes[i] = this.limbs.IndexOf(this.settings.StrikeAt(i).limb);
                if (strikes[i] < 0) return this.Misbuilt($"names a tentacle '{this.settings.StrikeAt(i).limb}' the rig does not have");
            }

            this._armLimbs = arms;
            this._strikeLimbs = strikes;
            this._armPoints = new Vector2[arms.Length];
            this._strikePoints = new Vector2[strikes.Length];
            return true;
        }

        private bool Misbuilt(string what)
        {
            Debug.LogError($"[DoeyGrabAttack] '{this.name}' {what}; rebuild the prefab. The attack is switched off.", this);
            this._isMisbuilt = true;
            return false;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(MonsterSoftLimbs softLimbs, MonsterBrain monsterBrain)
        {
            this.limbs = softLimbs;
            this.brain = monsterBrain;
        }
#endif
    }
}
