using System;

namespace Sandbox.Monster.Harley.Core
{
    /// <summary>
    /// Static Body's per-target cooldown: a victim zapped within the last
    /// <see cref="StaticTuning.TargetCooldownSeconds"/> is not zapped again. One ledger per Harley, keyed by
    /// the victim's id. Entries count down in <see cref="Tick"/> and are dropped when they reach zero, so size
    /// follows the victims zapped in the last second; the arrays double if that ever exceeds capacity.
    /// Lookups are linear scans, which beats a dictionary at this size.
    /// </summary>
    public sealed class StaticZapLedger
    {
        private const int InitialCapacity = 16;

        private readonly float _cooldownSeconds;
        private int[] _ids = new int[InitialCapacity];
        private float[] _remaining = new float[InitialCapacity];
        private int _count;

        public StaticZapLedger(StaticTuning tuning)
        {
            this._cooldownSeconds = tuning.TargetCooldownSeconds;
        }

        public int Count => this._count;

        public bool CanZap(int id)
        {
            int index = this.IndexOf(id);
            return (index < 0) || (this._remaining[index] <= 0f);
        }

        /// <summary>Starts (or restarts) the victim's cooldown.</summary>
        public void RecordZap(int id)
        {
            int index = this.IndexOf(id);
            if (index >= 0)
            {
                this._remaining[index] = this._cooldownSeconds;
                return;
            }

            if (this._count == this._ids.Length)
            {
                Array.Resize(ref this._ids, this._count * 2);
                Array.Resize(ref this._remaining, this._count * 2);
            }

            this._ids[this._count] = id;
            this._remaining[this._count] = this._cooldownSeconds;
            this._count++;
        }

        /// <summary>Counts every cooldown down and drops the ones that have run out.</summary>
        public void Tick(float dt)
        {
            if (dt <= 0f)
            {
                return;
            }

            int index = 0;
            while (index < this._count)
            {
                this._remaining[index] -= dt;
                if (this._remaining[index] <= 0f)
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

        // Swap-remove: order carries no meaning.
        private void RemoveAt(int index)
        {
            this._count--;
            this._ids[index] = this._ids[this._count];
            this._remaining[index] = this._remaining[this._count];
        }
    }
}
