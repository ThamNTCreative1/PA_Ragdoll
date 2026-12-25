using Sandbox.Equipment;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTools
{
    /// <summary>
    /// Task 6 asset step, run by <see cref="N99SceneBuilder.Build"/> (idempotent): makes the four copied helmet
    /// prefabs (Helmet_00..03) Luna-safe and writes their pickup sound.
    /// - Strips the source-only components whose scripts are not ported (EquipmentFlameTarget).
    /// - Swaps the URP sprite material for Sprites-Default.
    /// - Writes ClothesGet1/2/3 at 0.6 (source SO_Audio_ClothesGet) on <see cref="EquipmentBody"/>.
    /// - Audio mono, Vorbis 50%.
    /// </summary>
    public static class N99EquipmentSetup
    {
        const string Root = "Assets/_N99_/Prefabs/Equipment/";
        const string Sfx = "Assets/_N99_/Audio/SFX/";
        static readonly string[] Helmets = { "Helmet_00", "Helmet_01", "Helmet_02", "Helmet_03" };
        static readonly string[] Clips = { "ClothesGet1", "ClothesGet2", "ClothesGet3" };
        const float Volume = 0.6f;

        [MenuItem("Game/N99/Setup Equipment")]
        public static void Apply()
        {
            foreach (string c in Clips) Compress(Sfx + c + ".wav");
            var clips = new AudioClip[Clips.Length];
            for (int i = 0; i < Clips.Length; i++) clips[i] = AssetDatabase.LoadAssetAtPath<AudioClip>(Sfx + Clips[i] + ".wav");
            foreach (string h in Helmets) SetupHelmet(Root + h + ".prefab", clips);
            AssetDatabase.SaveAssets();
        }

        static void SetupHelmet(string path, AudioClip[] clips)
        {
            if (!AssetDatabase.LoadAssetAtPath<GameObject>(path))
            {
                Debug.LogWarning("[N99EquipmentSetup] missing " + path);
                return;
            }

            Material spriteMat = AssetDatabase.GetBuiltinExtraResource<Material>("Sprites-Default.mat");
            GameObject root = PrefabUtility.LoadPrefabContents(path);
            try
            {
                bool dirty = false;
                foreach (Transform t in root.GetComponentsInChildren<Transform>(true))
                    dirty |= GameObjectUtility.RemoveMonoBehavioursWithMissingScript(t.gameObject) > 0;

                foreach (SpriteRenderer sr in root.GetComponentsInChildren<SpriteRenderer>(true))
                {
                    if (sr.sharedMaterial == spriteMat) continue;
                    sr.sharedMaterial = spriteMat;
                    dirty = true;
                }

                EquipmentBody body = root.GetComponent<EquipmentBody>();
                if (!body)
                {
                    Debug.LogWarning("[N99EquipmentSetup] no EquipmentBody on " + path);
                    return;
                }

                var so = new SerializedObject(body);
                SerializedProperty list = so.FindProperty("equipClips");
                bool sameClips = list.arraySize == clips.Length;
                for (int i = 0; sameClips && i < clips.Length; i++)
                    sameClips = list.GetArrayElementAtIndex(i).objectReferenceValue == clips[i];
                dirty |= !sameClips || !Mathf.Approximately(so.FindProperty("equipVolume").floatValue, Volume);
                if (!dirty) return;

                body.EditorConfigureSound(clips, Volume);
                PrefabUtility.SaveAsPrefabAsset(root, path);
                Debug.Log("[N99EquipmentSetup] configured " + path);
            }
            finally
            {
                PrefabUtility.UnloadPrefabContents(root);
            }
        }

        static void Compress(string path)
        {
            var importer = AssetImporter.GetAtPath(path) as AudioImporter;
            if (!importer) return;
            AudioImporterSampleSettings s = importer.defaultSampleSettings;
            bool dirty = !importer.forceToMono || s.compressionFormat != AudioCompressionFormat.Vorbis || s.quality > 0.5f;
            if (!dirty) return;
            importer.forceToMono = true;
            s.compressionFormat = AudioCompressionFormat.Vorbis;
            s.quality = 0.5f;
            s.loadType = AudioClipLoadType.DecompressOnLoad;
            importer.defaultSampleSettings = s;
            importer.SaveAndReimport();
        }
    }
}
