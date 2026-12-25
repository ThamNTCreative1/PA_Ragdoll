namespace Sandbox.Character
{
    /// <summary>
    /// Construct's "Every X seconds" clock, ported as-is from the reference (99Night-Unity, ReferenceEveryClock):
    /// fires once last + Period is reached; if more than 40 ms late relative to the mark, it snaps the mark
    /// to the current time, otherwise it adds exactly one period (keeping the beat). Time going backward by
    /// more than 0.1 s resets it. Pure class, no Unity dependency.
    /// </summary>
    public sealed class EveryClock
    {
        private readonly double _period;
        private double _last;

        public EveryClock(double period) => this._period = period;

        public bool TryEvaluate(double now)
        {
            if (now < this._last + this._period)
            {
                if (now < this._last - 0.1) this._last = now;
                return false;
            }
            this._last = now >= this._last + this._period + 0.04 ? now : this._last + this._period;
            return true;
        }

        public void Reset() => this._last = 0;
    }
}
