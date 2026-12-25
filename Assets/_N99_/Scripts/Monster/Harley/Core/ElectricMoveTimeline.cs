using System;

namespace Sandbox.Monster.Harley.Core
{
    /// <summary>
    /// Steps one move through WindUp, Tremble, Release, Active and Recover (Tech Spec §3's state machine) and
    /// back to Idle. It owns the clock of the four timed phases only; Active has no length of its own, because
    /// the move's executor decides when it is done and the host passes that in through <see cref="Tick"/>.
    /// </summary>
    /// <remarks>
    /// Time that overshoots a phase carries into the next, and a zero-length phase (the Tether's tremble) is
    /// passed in the same tick, so a long step never delays an effect. Every phase entered during a tick is
    /// reported by <see cref="JustEntered"/>, not only the last one: the effect fires on entering Release even
    /// when the same tick also crossed Tremble. <see cref="JustEntered"/> covers the phases entered since the
    /// previous <see cref="Tick"/> started, including WindUp from a <see cref="Begin"/> made in the same step.
    /// An abort or a pre-emption is <see cref="Abort"/> followed, for a pre-emption, by a new
    /// <see cref="Begin"/>; neither refunds anything, which is the host's concern.
    /// </remarks>
    public sealed class ElectricMoveTimeline
    {
        private MoveTuning _tuning;
        private MovePhase _phase;
        private ElectricMove _move;
        private float _phaseElapsed;
        private int _enteredMask;
        private bool _hasBegunSinceTick;
        private bool _isFinished;

        public ElectricMove Move => this._move;

        public MovePhase Phase => this._phase;

        public bool IsRunning => this._phase != MovePhase.Idle;

        /// <summary>Seconds spent in the current phase.</summary>
        public float PhaseElapsed => this._phaseElapsed;

        /// <summary>How far through the current timed phase, 0..1. Idle and Active report 0: the executor
        /// knows how far along Active is.</summary>
        public float PhaseProgress
        {
            get
            {
                if ((this._phase == MovePhase.Idle) || (this._phase == MovePhase.Active))
                {
                    return 0f;
                }

                float duration = this.DurationOf(this._phase);
                return (duration <= 0f) ? 1f : ElectricMath.Clamp01(this._phaseElapsed / duration);
            }
        }

        /// <summary>True for the tick in which Recover ran out and the timeline returned to Idle. An abort does
        /// not set it.</summary>
        public bool IsFinished => this._isFinished;

        /// <summary>Starts the move in WindUp, replacing any move already running. Call <see cref="Abort"/>
        /// first when the cut move needs a Fizzle cue.</summary>
        public void Begin(ElectricMove move, MoveTuning tuning)
        {
            if (move == ElectricMove.None)
            {
                throw new ArgumentOutOfRangeException(nameof(move), move, "A timeline cannot begin no move.");
            }

            this._move = move;
            this._tuning = tuning;
            this._phase = MovePhase.WindUp;
            this._phaseElapsed = 0f;
            this._isFinished = false;
            this._hasBegunSinceTick = true;
            this._enteredMask = PhaseBit(MovePhase.WindUp);
        }

        /// <summary>Cuts the running move and returns it, or <see cref="ElectricMove.None"/> when idle.</summary>
        public ElectricMove Abort()
        {
            ElectricMove cut = this._move;
            this._move = ElectricMove.None;
            this._phase = MovePhase.Idle;
            this._phaseElapsed = 0f;
            this._enteredMask = 0;
            this._hasBegunSinceTick = false;
            this._isFinished = false;
            return cut;
        }

        /// <summary>
        /// Advances by <paramref name="dt"/> seconds. <paramref name="isActiveDone"/> is the executor's
        /// verdict: while in Active, the timeline moves on to Recover only when it is true, and never in
        /// the tick that entered Active, so the verdict counts only for an Active that was already current when
        /// the tick began.
        /// </summary>
        public void Tick(float dt, bool isActiveDone)
        {
            this._enteredMask = this._hasBegunSinceTick ? PhaseBit(MovePhase.WindUp) : 0;
            this._hasBegunSinceTick = false;
            this._isFinished = false;

            float remaining = Math.Max(dt, 0f);
            while (this._phase != MovePhase.Idle)
            {
                if (!this.TryFinishPhase(ref remaining, isActiveDone))
                {
                    return;
                }

                this.EnterNextPhase();
            }
        }

        /// <summary>True when <paramref name="phase"/> was entered since the previous <see cref="Tick"/> began.</summary>
        public bool JustEntered(MovePhase phase)
        {
            return (this._enteredMask & PhaseBit(phase)) != 0;
        }

        // Spends time in the current phase. Returns true when the phase is over, with the leftover in remaining.
        private bool TryFinishPhase(ref float remaining, bool isActiveDone)
        {
            if (this._phase == MovePhase.Active)
            {
                // A verdict read before this tick released the move cannot end an Active entered during it.
                if (!isActiveDone || this.JustEntered(MovePhase.Active))
                {
                    this._phaseElapsed += remaining;
                    return false;
                }

                return true;
            }

            float left = this.DurationOf(this._phase) - this._phaseElapsed;
            if (remaining < left)
            {
                this._phaseElapsed += remaining;
                return false;
            }

            remaining -= left;
            return true;
        }

        private void EnterNextPhase()
        {
            this._phaseElapsed = 0f;
            this._phase = NextPhase(this._phase);
            if (this._phase == MovePhase.Idle)
            {
                this._move = ElectricMove.None;
                this._isFinished = true;
                return;
            }

            this._enteredMask |= PhaseBit(this._phase);
        }

        private float DurationOf(MovePhase phase)
        {
            switch (phase)
            {
                case MovePhase.WindUp:
                    return this._tuning.WindUpSeconds;
                case MovePhase.Tremble:
                    return this._tuning.TrembleSeconds;
                case MovePhase.Release:
                    return this._tuning.ReleaseSeconds;
                case MovePhase.Recover:
                    return this._tuning.RecoverSeconds;
                default:
                    return 0f;
            }
        }

        private static MovePhase NextPhase(MovePhase phase)
        {
            switch (phase)
            {
                case MovePhase.WindUp:
                    return MovePhase.Tremble;
                case MovePhase.Tremble:
                    return MovePhase.Release;
                case MovePhase.Release:
                    return MovePhase.Active;
                case MovePhase.Active:
                    return MovePhase.Recover;
                default:
                    return MovePhase.Idle;
            }
        }

        private static int PhaseBit(MovePhase phase)
        {
            return 1 << (int)phase;
        }
    }
}
