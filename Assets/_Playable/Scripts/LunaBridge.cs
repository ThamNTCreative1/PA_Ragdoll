using UnityEngine;

// Điểm gọi Luna duy nhất (gọi trực tiếp, không bọc #if).
public static class LunaBridge
{
    static bool started;
    static bool ended;

    public static void GameStarted()
    {
        if (started) return;
        started = true;
        Debug.Log("[Luna] GameStarted");
        Luna.Unity.LifeCycle.GameStarted();
    }

    public static void GameEnded()
    {
        if (ended) return;
        ended = true;
        Debug.Log("[Luna] GameEnded");
        Luna.Unity.LifeCycle.GameEnded();
    }

    public static void InstallFullGame()
    {
        Debug.Log("[Luna] InstallFullGame");
        Luna.Unity.Playable.InstallFullGame();
    }
}
