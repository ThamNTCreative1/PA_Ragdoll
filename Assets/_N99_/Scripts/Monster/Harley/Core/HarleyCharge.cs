using System;

namespace Sandbox.Monster.Harley.Core
{
    /// <summary>
    /// Harley's battery. Refills at a constant rate, is spent when a move begins, and sets how fast his
    /// ambient arcs flicker. Starts full. Static Body never touches it.
    /// </summary>
    public sealed class HarleyCharge
    {
        private readonly ChargeTuning _tuning;

        public HarleyCharge(ChargeTuning tuning)
        {
            this._tuning = tuning;
            this.Value = tuning.Max;
        }

        public float Value { get; private set; }

        /// <summary>Value as a 0..1 share of the maximum.</summary>
        public float Fraction => ElectricMath.Clamp01(this.Value / this._tuning.Max);

        /// <summary>Ambient arcs per second: interpolated between the tuning's minimum and maximum by charge.</summary>
        public float IdleArcRate => ElectricMath.Lerp(this._tuning.IdleArcRateMin, this._tuning.IdleArcRateMax, this.Fraction);

        public void Tick(float dt)
        {
            if (dt <= 0f)
            {
                return;
            }

            this.Value = Math.Min(this._tuning.Max, this.Value + (this._tuning.RatePerSecond * dt));
        }

        public bool CanAfford(float cost)
        {
            return this.Value >= cost;
        }

        /// <summary>Takes the cost if it can be paid. Returns false and changes nothing otherwise.</summary>
        public bool Spend(float cost)
        {
            if (!this.CanAfford(cost))
            {
                return false;
            }

            this.Value = Math.Max(0f, this.Value - cost);
            return true;
        }

        public void Reset()
        {
            this.Value = this._tuning.Max;
        }
    }
}
