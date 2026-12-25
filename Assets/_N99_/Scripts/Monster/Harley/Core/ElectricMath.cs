namespace Sandbox.Monster.Harley.Core
{
    /// <summary>The few scalar helpers the Core needs, written here so it never touches UnityEngine.Mathf.</summary>
    internal static class ElectricMath
    {
        public static float Clamp01(float value)
        {
            if (value < 0f)
            {
                return 0f;
            }

            return (value > 1f) ? 1f : value;
        }

        public static float Lerp(float from, float to, float fraction)
        {
            return from + ((to - from) * Clamp01(fraction));
        }
    }
}
