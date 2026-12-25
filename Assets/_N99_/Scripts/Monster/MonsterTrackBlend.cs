using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Reads one clip track as a continuous signal (reference: HuggyTrackBlend). A jump larger than the seam - a
    /// loop wrapping or a clip change - is absorbed into an offset instead of reaching the pin as a jerk. A
    /// persistent track (distance) keeps that offset, so the path carries on from where the last loop ended; any
    /// other track (height) bleeds it back to zero over the blend time.
    /// </summary>
    public sealed class MonsterTrackBlend
    {
        private readonly bool _isPersistent;
        private float _previous;
        private bool _isKnown;
        private float _offset;
        private float _span;

        public MonsterTrackBlend(bool isPersistent)
        {
            this._isPersistent = isPersistent;
        }

        public float Offset => this._offset;

        public void Reset()
        {
            this._isKnown = false;
            this._offset = 0f;
            this._span = 0f;
        }

        public float Sample(float raw, float dt, float seam, float blendSeconds)
        {
            if (!this._isKnown)
            {
                this._previous = raw;
                this._isKnown = true;
                return raw;
            }

            float delta = raw - this._previous;
            this._previous = raw;
            if (Mathf.Abs(delta) > seam)
            {
                this._offset -= delta;
                this._span = Mathf.Abs(this._offset);
            }

            if (!this._isPersistent && (this._offset != 0f))
            {
                float rate = (blendSeconds > 0f) ? (this._span * dt / blendSeconds) : float.PositiveInfinity;
                this._offset = Mathf.MoveTowards(this._offset, 0f, rate);
            }
            return raw + this._offset;
        }
    }
}
