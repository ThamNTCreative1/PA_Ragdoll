using UnityEngine;

namespace N99.Playable
{
    /// <summary>
    /// The playable's Luna Playworks SDK calls. N99's own copy of the old game's MelonAd.LunaBridge
    /// (Assets/_Game, excluded from the Luna build since Task 15); store links come from the Luna dashboard.
    /// </summary>
    public static class N99LunaBridge
    {
        static bool s_ended;

        /// <summary>api.playableFinished(). Only the first call is forwarded.</summary>
        public static void GameEnded()
        {
            if (s_ended) return;
            s_ended = true;
            Debug.Log("[Luna] GameEnded");
            Luna.Unity.LifeCycle.GameEnded();
        }

        /// <summary>CTA / store redirect (every call opens the store).</summary>
        public static void InstallFullGame()
        {
            Debug.Log("[Luna] InstallFullGame");
            Luna.Unity.Playable.InstallFullGame();
        }
    }
}
