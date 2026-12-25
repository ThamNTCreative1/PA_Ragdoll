using System;

namespace Sandbox.Monster.Harley.Core
{
    /// <summary>
    /// A rate limiter with a strength clamp, for the screen shake and the screen flash. At most one request
    /// passes per <c>minIntervalSeconds</c>; any request inside the window is dropped, weaker or stronger, so
    /// two sources in the same window produce one effect. The caller supplies the clock, which for both users
    /// is unscaled time. A passing request is clamped to <c>maxStrength</c>.
    /// </summary>
    public sealed class IntervalGate
    {
        private readonly float _minIntervalSeconds;
        private readonly float _maxStrength;
        private float _lastPassTime = float.NegativeInfinity;

        public IntervalGate(float minIntervalSeconds, float maxStrength)
        {
            this._minIntervalSeconds = Math.Max(minIntervalSeconds, 0f);
            this._maxStrength = Math.Max(maxStrength, 0f);
        }

        /// <summary>
        /// Returns true and the clamped strength when the request may fire, and opens a new window. A request
        /// with no strength never passes and does not open a window. A clock that has gone backwards counts
        /// as a fresh start rather than blocking until it catches up.
        /// </summary>
        public bool TryPass(float now, float strength, out float clampedStrength)
        {
            clampedStrength = 0f;
            if (strength <= 0f)
            {
                return false;
            }

            bool isInsideWindow = (now >= this._lastPassTime) && ((now - this._lastPassTime) < this._minIntervalSeconds);
            if (isInsideWindow)
            {
                return false;
            }

            this._lastPassTime = now;
            clampedStrength = Math.Min(strength, this._maxStrength);
            return true;
        }

        public void Reset()
        {
            this._lastPassTime = float.NegativeInfinity;
        }
    }
}
