using System;

namespace Sandbox.Monster.Harley.Core
{
    /// <summary>
    /// Stun immunity for electric knockdowns (Tech Spec §6.3). A victim cannot be stunned again until
    /// <c>immunitySeconds</c> after its last electric stun ended, so a stun requested during a stun, or during
    /// the window after it, is dropped rather than extended or restarted. One instance is shared by every
    /// Harley, so the clock is absolute: the caller passes the same time source on every call.
    /// </summary>
    /// <remarks>
    /// <see cref="RecordStun"/> overwrites the victim's entry, which is how a tether that breaks early shortens
    /// the end it recorded when it attached (record the full hold at attach, then record a zero-length stun
    /// at the break). <see cref="Tick"/> drops entries whose window has passed and is safe to call from every
    /// Harley in the same step. Memory follows the victims stunned within the last window; the arrays double
    /// if that ever exceeds capacity. Lookups are linear scans, which beats a dictionary at this size.
    /// </remarks>
    public sealed class StunImmunityLedger
    {
        private const int InitialCapacity = 32;

        private readonly float _immunitySeconds;
        private int[] _ids = new int[InitialCapacity];
        private float[] _stunEnds = new float[InitialCapacity];
        private int _count;

        public StunImmunityLedger(float immunitySeconds)
        {
            this._immunitySeconds = Math.Max(immunitySeconds, 0f);
        }

        public int Count => this._count;

        /// <summary>True when the victim has no recorded stun, or its immunity window has passed.</summary>
        public bool CanStun(int id, float now)
        {
            int index = this.IndexOf(id);
            return (index < 0) || (now >= (this._stunEnds[index] + this._immunitySeconds));
        }

        /// <summary>Records a stun that starts now and lasts <paramref name="seconds"/>.</summary>
        public void RecordStun(int id, float now, float seconds)
        {
            float stunEnd = now + Math.Max(seconds, 0f);
            int index = this.IndexOf(id);
            if (index >= 0)
            {
                this._stunEnds[index] = stunEnd;
                return;
            }

            if (this._count == this._ids.Length)
            {
                Array.Resize(ref this._ids, this._count * 2);
                Array.Resize(ref this._stunEnds, this._count * 2);
            }

            this._ids[this._count] = id;
            this._stunEnds[this._count] = stunEnd;
            this._count++;
        }

        /// <summary>Drops every entry whose immunity window has passed.</summary>
        public void Tick(float now)
        {
            int index = 0;
            while (index < this._count)
            {
                if (now >= (this._stunEnds[index] + this._immunitySeconds))
                {
                    this.RemoveAt(index);
                    continue;
                }

                index++;
            }
        }

        public void Clear()
        {
            this._count = 0;
        }

        private int IndexOf(int id)
        {
            for (int index = 0; index < this._count; index++)
            {
                if (this._ids[index] == id)
                {
                    return index;
                }
            }

            return -1;
        }

        private void RemoveAt(int index)
        {
            this._count--;
            this._ids[index] = this._ids[this._count];
            this._stunEnds[index] = this._stunEnds[this._count];
        }
    }
}
