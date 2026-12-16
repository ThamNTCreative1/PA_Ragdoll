using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;

// Dáng nhân vật được NƯỚNG từ prefab vào scene lúc Build. Nếu chỉnh prefab rồi bấm Play ngay thì scene còn dáng cũ.
// Script này: bấm Play ở scene PSF_V09 mà có prefab nhân vật PSF mới hơn file scene -> dừng, build lại scene, rồi Play tiếp.
[InitializeOnLoad]
static class PsfAutoRebake
{
    const string Scene = "Assets/Scenes/PSF_V09.unity";
    const string PrefabDir = "Assets/_Playable/Prefabs/Characters/PSF";

    static PsfAutoRebake()
    {
        EditorApplication.playModeStateChanged += OnPlayMode;
    }

    static void OnPlayMode(PlayModeStateChange s)
    {
        if (s != PlayModeStateChange.ExitingEditMode) return;
        if (EditorSceneManager.GetActiveScene().path != Scene || !Stale()) return;
        EditorApplication.isPlaying = false;
        EditorApplication.delayCall += () =>
        {
            Debug.Log("[PsfAutoRebake] Prefab nhân vật mới hơn scene -> Build SCP Scene (PSF_V09) rồi Play");
            ScpSceneBuilder.BuildPsf();
            EditorApplication.isPlaying = true;
        };
    }

    static bool Stale()
    {
        if (!File.Exists(Scene) || !Directory.Exists(PrefabDir)) return false;
        System.DateTime scene = File.GetLastWriteTime(Scene);
        foreach (string f in Directory.GetFiles(PrefabDir, "*.prefab", SearchOption.AllDirectories))
            if (File.GetLastWriteTime(f) > scene) return true;
        return false;
    }
}
