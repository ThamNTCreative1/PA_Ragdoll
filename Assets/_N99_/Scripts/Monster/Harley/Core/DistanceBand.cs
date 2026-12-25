namespace Sandbox.Monster.Harley.Core
{
    /// <summary>A closed distance range, units. Both ends are inclusive, so where two moves' bands touch
    /// (Chain Arc and Tether share 1.2..2.5) the selector's priority order decides.</summary>
    public struct DistanceBand
    {
        public readonly float Min;
        public readonly float Max;

        public DistanceBand(float min, float max)
        {
            this.Min = min;
            this.Max = max;
        }

        public bool Contains(float distance)
        {
            return (distance >= this.Min) && (distance <= this.Max);
        }
    }
}
