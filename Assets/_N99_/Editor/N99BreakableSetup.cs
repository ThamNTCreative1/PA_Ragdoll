using _Project.Scripts.Breakable;
using Sandbox.Combat;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTools
{
    /// <summary>
    /// Task 4 asset step, run by <see cref="N99SceneBuilder.Build"/> (idempotent): makes the six copied furniture
    /// prefabs Luna-safe and writes their per-prop values. Strips the source-only components whose scripts are not
    /// ported (PropFlameTarget), swaps the URP sprite material for Sprites-Default, puts every shard in its intact
    /// "off" state (not simulated, sprite hidden), and writes immunity + break sound on <see cref="BreakableBody"/>
    /// from the source SO_Breakable_* definitions (Chair and Ham: immunity 40 = Ice|Explosion → Blast; the rest
    /// 32 = Ice only, which has no DamageKind here). Also compresses the break clip (mono, Vorbis 50%).
    /// </summary>
    public static class N99BreakableSetup
    {
        const string PropRoot = "Assets/_N99_/Prefabs/Props/";
        public const string BreakClip = "Assets/_N99_/Audio/SFX/BoxDestroy.wav";

        static readonly string[] Props = { "Crate", "Chair", "Bed", "Ham", "Radish", "Potted_Flower" };
        static readonly bool[] BlastImmune = { false, true, false, true, false, false };

        [MenuItem("Game/N99/Setup Breakables")]
        public static void Apply()
        {
            SetupAudio();
            AudioClip clip = AssetDatabase.LoadAssetAtPath<AudioClip>(BreakClip);
            Material spriteMat = AssetDatabase.GetBuiltinExtraResource<Material>("Sprites-Default.mat");
            for (int i = 0; i < Props.Length; i++)
            {
                string path = PropRoot + "Breakable_" + Props[i] + ".prefab";
                if (AssetDatabase.LoadAssetAtPath<GameObject>(path)) SetupProp(path, BlastImmune[i] ? BreakRules.MaskOf(DamageKind.Blast) : 0, clip, spriteMat);
            }
            AssetDatabase.SaveAssets();
        }

        static void SetupProp(string path, int immunity, AudioClip clip, Material spriteMat)
        {
            GameObject root = PrefabUtility.LoadPrefabContents(path);
            try
            {
                foreach (Transform t in root.GetComponentsInChildren<Transform>(true))
                    GameObjectUtility.RemoveMonoBehavioursWithMissingScript(t.gameObject);

                foreach (SpriteRenderer sr in root.GetComponentsInChildren<SpriteRenderer>(true))
                    sr.sharedMaterial = spriteMat;

                foreach (BreakablePiece piece in root.GetComponentsInChildren<BreakablePiece>(true))
                {
                    Rigidbody2D rb = piece.GetComponent<Rigidbody2D>();
                    if (rb) rb.simulated = false;
                    SpriteRenderer sr = piece.GetComponent<SpriteRenderer>();
                    if (sr) sr.enabled = false;
                }

                BreakableBody body = root.GetComponent<BreakableBody>();
                if (!body) body = root.AddComponent<BreakableBody>();
                body.EditorConfigure(immunity, clip);

                PrefabUtility.SaveAsPrefabAsset(root, path);
            }
            finally
            {
                PrefabUtility.UnloadPrefabContents(root);
            }
        }

        static void SetupAudio()
        {
            var importer = AssetImporter.GetAtPath(BreakClip) as AudioImporter;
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
