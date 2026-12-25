using Sandbox.Monster.Harley.Core;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The process-wide limiters every Harley shares (Tech Spec sections 6.3 and 7): the screen-shake gate and the
    /// stun-immunity ledger. They are shared because the cap is on what the player sees and on what one victim suffers,
    /// whichever Harley caused it. The screen-flash cap is screen-wide, so it lives in <c>ScreenFlash</c> itself.
    /// </summary>
    internal static class HarleyElectricGates
    {
        private const float ShakeIntervalSeconds = 0.25f;
        private const float ShakeMaxStrength = 0.8f;
        private const float StunImmunitySeconds = 1.5f;

        private static readonly IntervalGate s_shake = new IntervalGate(ShakeIntervalSeconds, ShakeMaxStrength);
        private static readonly StunImmunityLedger s_stun = new StunImmunityLedger(StunImmunitySeconds);

        // Edit mode runs no Time.fixedTime, so the editor harness advances this clock instead.
        private static float s_editClock;

        /// <summary>The clock the stun ledger reads: <c>Time.fixedTime</c> in play, the harness clock in edit mode.</summary>
        public static float FixedNow => Application.isPlaying ? Time.fixedTime : s_editClock;

        /// <summary>Real time, for the caps that are about what the player sees.</summary>
        public static float UnscaledNow => Application.isPlaying ? Time.unscaledTime : s_editClock;

        public static StunImmunityLedger Stun => s_stun;

        /// <summary>Advances the edit-mode clock; a no-op in play. Called once per host tick.</summary>
        public static void AdvanceEditClock(float dt)
        {
            if (!Application.isPlaying) s_editClock += dt;
        }

        /// <summary>True when a Harley shake of <paramref name="strength"/> may fire now, with it clamped.</summary>
        public static bool TryShake(float strength, out float clamped)
        {
            return s_shake.TryPass(UnscaledNow, strength, out clamped);
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            s_shake.Reset();
            s_stun.Clear();
            s_editClock = 0f;
        }
    }
}
