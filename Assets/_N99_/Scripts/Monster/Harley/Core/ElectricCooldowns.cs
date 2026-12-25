using System;

namespace Sandbox.Monster.Harley.Core
{
    /// <summary>
    /// A remaining cooldown per move plus the global cooldown that every move start also triggers. The
    /// durations are copied from the <see cref="SelectorTuning"/> given at construction, so a changed tuning
    /// needs a new instance (which also clears the running cooldowns). Time arrives
    /// through <see cref="Tick"/>, so it follows whatever clock the host feeds it.
    /// </summary>
    public sealed class ElectricCooldowns
    {
        // Indexed by (int)ElectricMove, so None's slot exists and stays unused.
        private const int MoveSlots = (int)ElectricMove.SkyStrike + 1;

        private readonly float[] _durations = new float[MoveSlots];
        private readonly float[] _remaining = new float[MoveSlots];
        private readonly float _globalSeconds;
        private float _globalRemaining;

        public ElectricCooldowns(SelectorTuning tuning)
        {
            this._globalSeconds = tuning.GlobalCooldownSeconds;
            this._durations[(int)ElectricMove.ChainArc] = tuning.ChainArc.CooldownSeconds;
            this._durations[(int)ElectricMove.Pulse] = tuning.Pulse.CooldownSeconds;
            this._durations[(int)ElectricMove.Tether] = tuning.Tether.CooldownSeconds;
            this._durations[(int)ElectricMove.SkyStrike] = tuning.SkyStrike.CooldownSeconds;
        }

        public float GlobalRemaining => this._globalRemaining;

        public float RemainingOf(ElectricMove move)
        {
            return (move == ElectricMove.None) ? 0f : this._remaining[(int)move];
        }

        public void Tick(float dt)
        {
            if (dt <= 0f)
            {
                return;
            }

            this._globalRemaining = Math.Max(0f, this._globalRemaining - dt);
            for (int slot = 0; slot < MoveSlots; slot++)
            {
                this._remaining[slot] = Math.Max(0f, this._remaining[slot] - dt);
            }
        }

        /// <summary>True when neither the move's own cooldown nor the global one is running.</summary>
        public bool IsReady(ElectricMove move)
        {
            return (move != ElectricMove.None)
                && (this._globalRemaining <= 0f)
                && (this._remaining[(int)move] <= 0f);
        }

        /// <summary>Starts the move's own cooldown and the global one. Restarts them if already running.</summary>
        public void Start(ElectricMove move)
        {
            if (move == ElectricMove.None)
            {
                throw new ArgumentOutOfRangeException(nameof(move), move, "No move has no cooldown.");
            }

            this._remaining[(int)move] = this._durations[(int)move];
            this._globalRemaining = this._globalSeconds;
        }

        public void Reset()
        {
            this._globalRemaining = 0f;
            Array.Clear(this._remaining, 0, MoveSlots);
        }
    }
}
