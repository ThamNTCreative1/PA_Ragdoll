using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The zombie bites on Doctor Harley that have not yet been answered (Tech Spec section 3, step 1): a fixed ring of
    /// eight facts, each the bite's origin and the host clock it landed at. It only records; the host decides, its
    /// own tick, whether Pulse or Static answers. A fact is answered at most once and stops counting after the bite
    /// window. When full, the oldest fact is overwritten.
    /// </summary>
    internal sealed class HarleyBiteBuffer
    {
        private const int Capacity = 8;

        private readonly Vector2[] _origins = new Vector2[Capacity];
        private readonly float[] _times = new float[Capacity];
        private readonly bool[] _isLive = new bool[Capacity];
        private int _next;

        public void Record(Vector2 origin, float now)
        {
            this._origins[this._next] = origin;
            this._times[this._next] = now;
            this._isLive[this._next] = true;
            this._next = (this._next + 1) % Capacity;
        }

        /// <summary>Whether any unanswered bite landed within <paramref name="window"/> of <paramref name="now"/>.</summary>
        public bool HasRecent(float now, float window)
        {
            for (int i = 0; i < Capacity; i++)
            {
                if (this._isLive[i] && ((now - this._times[i]) <= window)) return true;
            }

            return false;
        }

        /// <summary>Takes one unanswered bite within the window, marking it answered. False when none is left.</summary>
        public bool TryTake(float now, float window, out Vector2 origin)
        {
            for (int i = 0; i < Capacity; i++)
            {
                if (!this._isLive[i] || ((now - this._times[i]) > window)) continue;

                this._isLive[i] = false;
                origin = this._origins[i];
                return true;
            }

            origin = default(Vector2);
            return false;
        }

        /// <summary>Marks every bite answered, as a Pulse does.</summary>
        public void Clear()
        {
            for (int i = 0; i < Capacity; i++)
            {
                this._isLive[i] = false;
            }
        }
    }
}
