using _Project.Scripts.Bomb;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTools
{
    /// <summary>
    /// Task 5 asset step, run by <see cref="N99SceneBuilder.Build"/> (idempotent): makes the four copied bomb prefabs
    /// and the two explosion VFX Luna-safe and writes the bombs' presentation.
    /// - Bombs: strips the source-only components whose scripts are not ported (BombPinEjector, BombFlameTarget),
    ///   swaps the URP sprite material for Sprites-Default, and writes VFX + clips on <see cref="BombBody"/> from the
    ///   source AudioEntry / VfxEffect references (Grenade/TNT/Mine: VFX_Explosion + GrinadeBoom1/2 at 0.6;
    ///   Atomic: VFX_Nuclear_Explosion + NuclearBomb at 0.6; start cues GrinadeStart 0.6 / TNTStart 1; mine chirp
    ///   MinaChecka 1).
    /// - VFX: strips the source VfxEffect/VfxAuthoredParticleLayer scripts, puts every particle renderer above the
    ///   characters (32000+), turns off a renderer whose material was never in the source (Nuclear slot e823…),
    ///   switches URP particle materials to Legacy particle shaders and drops their URP _BaseMap reference
    ///   (the 1.5 MB 1280 sheet is replaced by the identical 77 KB atomic_nuke.png already on _MainTex).
    /// - Audio mono, Vorbis 50%; particle textures capped small.
    /// </summary>
    public static class N99BombSetup
    {
        const string BombRoot = "Assets/_N99_/Prefabs/Bombs/";
        const string Vfx = "Assets/_N99_/Prefabs/VFX 2/";
        const string Mat = Vfx + "material/";
        const string Sfx = "Assets/_N99_/Audio/SFX/";
        public const string ExplosionVfx = Vfx + "VFX_Explosion.prefab";
        public const string NuclearVfx = Vfx + "VFX_Nuclear_Explosion.prefab";

        static readonly string[] Clips = { "GrinadeBoom1", "GrinadeBoom2", "NuclearBomb", "TNTStart", "GrinadeStart", "MinaChecka" };
        static readonly string[] UrpParticleMats = { "glow_orange", "glow_yellow", "hard_round_512x512", "circle" };
        static readonly string[] LegacyParticleMats = { "flare", "explosion_06", "explosion_vivid_additive" };

        [MenuItem("Game/N99/Setup Bombs")]
        public static void Apply()
        {
            foreach (string c in Clips) Compress(Sfx + c + ".wav");
            CapTexture(Mat + "explosion.png", 512);
            CapTexture(Mat + "atomic_nuke.png", 512);
            CapTexture(Mat + "flare_starburst_simple_256.png", 128);
            CapTexture(Mat + "hard_round_512x512.png", 128);
            CapTexture(Mat + "circle.png", 128);
            CapTexture(Mat + "glow.png", 128);

            Shader additive = Shader.Find("Legacy Shaders/Particles/Additive");
            foreach (string m in UrpParticleMats) UrpToLegacy(Mat + m + ".mat", additive);
            foreach (string m in LegacyParticleMats) DropBaseMap(Mat + m + ".mat");

            SetupVfx(ExplosionVfx);
            SetupVfx(NuclearVfx);

            GameObject explosion = AssetDatabase.LoadAssetAtPath<GameObject>(ExplosionVfx);
            GameObject nuclear = AssetDatabase.LoadAssetAtPath<GameObject>(NuclearVfx);
            AudioClip[] boom = { Clip("GrinadeBoom1"), Clip("GrinadeBoom2") };
            AudioClip[] nuke = { Clip("NuclearBomb") };
            SetupBomb("Grenade", explosion, 2.5f, boom, Clip("GrinadeStart"), 0.6f, null);
            SetupBomb("TNT", explosion, 2.5f, boom, Clip("TNTStart"), 1f, null);
            SetupBomb("Mine", explosion, 2.5f, boom, null, 1f, Clip("MinaChecka"));
            SetupBomb("Atomic", nuclear, 4f, nuke, null, 1f, null);
            AssetDatabase.SaveAssets();
        }

        static AudioClip Clip(string name) => AssetDatabase.LoadAssetAtPath<AudioClip>(Sfx + name + ".wav");

        static void SetupBomb(string name, GameObject vfx, float lifetime, AudioClip[] explode, AudioClip start, float startVolume, AudioClip fuseStart)
        {
            string path = BombRoot + "Bomb_" + name + ".prefab";
            if (!AssetDatabase.LoadAssetAtPath<GameObject>(path))
            {
                Debug.LogWarning("[N99BombSetup] missing " + path);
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

                BombBody body = root.GetComponent<BombBody>();
                if (!body)
                {
                    Debug.LogWarning("[N99BombSetup] no BombBody on " + path);
                    return;
                }

                var so = new SerializedObject(body);
                dirty |= so.FindProperty("explosionVfx").objectReferenceValue != vfx
                         || so.FindProperty("startClip").objectReferenceValue != start
                         || so.FindProperty("fuseStartClip").objectReferenceValue != fuseStart
                         || so.FindProperty("explodeClips").arraySize != explode.Length
                         || !Mathf.Approximately(so.FindProperty("vfxLifetime").floatValue, lifetime);
                if (!dirty) return;

                body.EditorConfigurePresentation(vfx, lifetime, explode, 0.6f, start, startVolume, fuseStart, 1f);
                PrefabUtility.SaveAsPrefabAsset(root, path);
                Debug.Log("[N99BombSetup] configured " + path);
            }
            finally
            {
                PrefabUtility.UnloadPrefabContents(root);
            }
        }

        static void SetupVfx(string path)
        {
            if (!AssetDatabase.LoadAssetAtPath<GameObject>(path))
            {
                Debug.LogWarning("[N99BombSetup] missing " + path);
                return;
            }

            GameObject root = PrefabUtility.LoadPrefabContents(path);
            try
            {
                bool dirty = false;
                foreach (Transform t in root.GetComponentsInChildren<Transform>(true))
                    dirty |= GameObjectUtility.RemoveMonoBehavioursWithMissingScript(t.gameObject) > 0;

                foreach (ParticleSystemRenderer r in root.GetComponentsInChildren<ParticleSystemRenderer>(true))
                {
                    if (r.sortingOrder < 32000)
                    {
                        // Keep the authored layering between the sub-systems, above every character.
                        r.sortingOrder = 32000 + r.sortingOrder;
                        dirty = true;
                    }
                    if (!r.sharedMaterial && r.enabled)
                    {
                        r.enabled = false;
                        dirty = true;
                    }
                }

                if (dirty) PrefabUtility.SaveAsPrefabAsset(root, path);
            }
            finally
            {
                PrefabUtility.UnloadPrefabContents(root);
            }
        }

        internal static void UrpToLegacy(string path, Shader shader)
        {
            var mat = AssetDatabase.LoadAssetAtPath<Material>(path);
            if (!mat || !shader)
            {
                Debug.LogWarning("[N99BombSetup] missing " + path + " or legacy particle shader");
                return;
            }
            if (mat.shader == shader && !HasSavedTexture(mat, "_BaseMap")) return;

            // Read from the saved properties: the URP shader may not even be loaded here.
            Texture texture = SavedTexture(mat, "_BaseMap");
            if (!texture) texture = SavedTexture(mat, "_MainTex");
            Color tint = SavedColor(mat, "_BaseColor");

            mat.shader = shader;
            DropSavedTexture(mat, "_BaseMap");
            mat.SetTexture("_MainTex", texture);
            // Legacy particle shaders double _TintColor.
            if (mat.HasProperty("_TintColor")) mat.SetColor("_TintColor", new Color(tint.r * 0.5f, tint.g * 0.5f, tint.b * 0.5f, tint.a * 0.5f));
            EditorUtility.SetDirty(mat);
        }

        internal static void DropBaseMap(string path)
        {
            var mat = AssetDatabase.LoadAssetAtPath<Material>(path);
            if (!mat) return;
            if (DropSavedTexture(mat, "_BaseMap")) EditorUtility.SetDirty(mat);
        }

        static bool HasSavedTexture(Material mat, string name)
        {
            var so = new SerializedObject(mat);
            SerializedProperty envs = so.FindProperty("m_SavedProperties.m_TexEnvs");
            for (int i = 0; envs != null && i < envs.arraySize; i++)
                if (envs.GetArrayElementAtIndex(i).FindPropertyRelative("first").stringValue == name) return true;
            return false;
        }

        static Color SavedColor(Material mat, string name)
        {
            var so = new SerializedObject(mat);
            SerializedProperty colors = so.FindProperty("m_SavedProperties.m_Colors");
            for (int i = 0; colors != null && i < colors.arraySize; i++)
            {
                SerializedProperty entry = colors.GetArrayElementAtIndex(i);
                if (entry.FindPropertyRelative("first").stringValue == name) return entry.FindPropertyRelative("second").colorValue;
            }
            return Color.white;
        }

        static Texture SavedTexture(Material mat, string name)
        {
            var so = new SerializedObject(mat);
            SerializedProperty envs = so.FindProperty("m_SavedProperties.m_TexEnvs");
            for (int i = 0; envs != null && i < envs.arraySize; i++)
            {
                SerializedProperty entry = envs.GetArrayElementAtIndex(i);
                if (entry.FindPropertyRelative("first").stringValue == name)
                    return entry.FindPropertyRelative("second.m_Texture").objectReferenceValue as Texture;
            }
            return null;
        }

        static bool DropSavedTexture(Material mat, string name)
        {
            var so = new SerializedObject(mat);
            SerializedProperty envs = so.FindProperty("m_SavedProperties.m_TexEnvs");
            for (int i = 0; envs != null && i < envs.arraySize; i++)
            {
                if (envs.GetArrayElementAtIndex(i).FindPropertyRelative("first").stringValue != name) continue;
                envs.DeleteArrayElementAtIndex(i);
                return so.ApplyModifiedPropertiesWithoutUndo();
            }
            return false;
        }

        static void CapTexture(string path, int max)
        {
            var imp = AssetImporter.GetAtPath(path) as TextureImporter;
            if (imp == null || imp.maxTextureSize == max) return;
            imp.maxTextureSize = max;
            imp.SaveAndReimport();
        }

        internal static void Compress(string path)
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
