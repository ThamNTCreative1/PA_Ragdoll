using System.IO;
using System.Reflection;
using System.Text;
using UnityEditor;
using UnityEngine;

// Công cụ cân bằng: chạy nhiều trận liên tiếp trong Play Mode rồi ghi tỉ lệ thắng ra Temp/ClaudePreview/sim.txt.
public static class PsfBattleSim
{
    const BindingFlags BF = BindingFlags.Instance | BindingFlags.NonPublic | BindingFlags.Public;
    static GameFlow flow;
    static int trial, perSide, side, lastFrame;
    static bool running;
    static float t0;
    static readonly int[] human = new int[3];
    static readonly float[] dur = new float[3];
    static StringBuilder log;

    static FieldInfo F(string n) { return typeof(GameFlow).GetField(n, BF); }

    public static string Run(int trialsPerSide)
    {
        if (!EditorApplication.isPlaying) return "not playing";
        flow = Object.FindObjectOfType<GameFlow>();
        flow.autoStoreTime = 0f;
        flow.sfx.volume = 0f;
        if (flow.bgm != null) flow.bgm.volume = 0f;
        Application.runInBackground = true;
        Time.captureFramerate = 30;
        perSide = trialsPerSide;
        trial = 0; side = 1; running = false;
        human[1] = human[2] = 0; dur[1] = dur[2] = 0f;
        log = new StringBuilder();
        EditorApplication.update -= Step;
        EditorApplication.update += Step;
        return "started";
    }

    static void Step()
    {
        if (!EditorApplication.isPlaying) { Stop("aborted"); return; }
        if (Time.frameCount == lastFrame) return;
        lastFrame = Time.frameCount;
        try
        {
            if (!running) { Begin(); return; }
            if (!(bool)F("resolving").GetValue(flow)) return;
            bool hw = flow.resultText.text == flow.humanWinText;
            if (hw) human[side]++;
            float d = Time.time - t0;
            dur[side] += d;
            log.AppendLine("side" + side + " #" + trial + " " + (hw ? "HUMAN" : "MONSTER") + " " + d.ToString("F1") + "s");
            flow.StopAllCoroutines();
            F("resolving").SetValue(flow, false);
            flow.resultText.gameObject.SetActive(false);
            running = false;
            trial++;
            if (trial < perSide) return;
            trial = 0;
            side++;
            if (side > 2) Stop("DONE");
        }
        catch (System.Exception e) { Stop(e.ToString()); }
    }

    static void Begin()
    {
        foreach (var u in flow.hostileUnits) u.gameObject.SetActive(false);
        foreach (var u in flow.neutralUnits) u.gameObject.SetActive(false);
        foreach (var u in flow.hostileUnits) u.alive = false;
        foreach (var u in flow.neutralUnits) u.alive = false;
        foreach (var b in flow.bullets) b.gameObject.SetActive(false);
        flow.top.Revive();
        F("barrelExploded").SetValue(flow, false);
        flow.barrel.enabled = true;
        F("phase").SetValue(flow, 1);
        flow.winnerSide = side;
        for (int i = 0; i < 3; i++)
        {
            flow.hostileUnits[i].Setup(flow.hostileDefs[(trial + i) % 6], 1, new Vector3(3.4f + i * 1.6f, flow.groundY, 0f));
            flow.neutralUnits[i].Setup(flow.neutralDefs[(trial + i) % 6], 0, new Vector3(-6.8f + i * 1.7f, flow.groundY, 0f));
        }
        flow.neutralUnits[0].GiveWeapon(flow.weapons[5], false);
        flow.neutralUnits[1].GiveWeapon(flow.weapons[4], false);
        flow.neutralUnits[2].Morph(flow.weapons[trial % 4]);
        typeof(GameFlow).GetMethod("StartFight", BF).Invoke(flow, null);
        t0 = Time.time;
        running = true;
    }

    static void Stop(string why)
    {
        EditorApplication.update -= Step;
        Time.captureFramerate = 0;
        log.AppendLine(why + " favorHuman: human " + human[1] + "/" + perSide + " avg " + (dur[1] / perSide).ToString("F1") + "s | favorMonster: human " + human[2] + "/" + perSide + " avg " + (dur[2] / perSide).ToString("F1") + "s");
        Directory.CreateDirectory("Temp/ClaudePreview");
        File.WriteAllText("Temp/ClaudePreview/sim.txt", log.ToString());
    }
}
