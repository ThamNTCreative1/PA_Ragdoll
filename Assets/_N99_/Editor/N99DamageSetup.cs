using System.Collections.Generic;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTools
{
    /// <summary>
    /// Task 2 asset step, run by <see cref="N99SceneBuilder.Build"/> (idempotent): puts <see cref="PartHealth"/> on
    /// every body part and <see cref="CharacterLife"/> on the root of Base_Character (humans inherit, hp 3 each,
    /// source BodyPartHealth) and writes the zombie's per-part hp on Base_Zombie (source Base_Zombie overrides:
    /// head 4, torso 10, left hand/foot 3, right hand/foot 6). Also makes the copied blood VFX Luna-safe:
    /// Legacy particle shaders, and the source's VFX scripts (not ported) stripped.
    /// </summary>
    public static class N99DamageSetup
    {
        const string CharRoot = "Assets/_N99_/Prefabs/Character/";
        public const string BloodPrefab = "Assets/_N99_/Prefabs/VFX 2/VFX_Blood_01.prefab";
        const string VfxMaterials = "Assets/_N99_/Prefabs/VFX 2/material/";

        static readonly Dictionary<PartKind, float> HumanHp = new Dictionary<PartKind, float>
        {
            { PartKind.Torso, 3f }, { PartKind.Head, 3f }, { PartKind.HandLeft, 3f }, { PartKind.HandRight, 3f },
            { PartKind.FootLeft, 3f }, { PartKind.FootRight, 3f },
        };

        static readonly Dictionary<PartKind, float> ZombieHp = new Dictionary<PartKind, float>
        {
            { PartKind.Torso, 10f }, { PartKind.Head, 4f }, { PartKind.HandLeft, 3f }, { PartKind.HandRight, 6f },
            { PartKind.FootLeft, 3f }, { PartKind.FootRight, 6f },
        };

        [MenuItem("Game/N99/Setup Damage Model")]
        public static void Apply()
        {
            SetupCharacter(CharRoot + "Base_Character.prefab", HumanHp);
            SetupCharacter(CharRoot + "Zombies/Base_Zombie.prefab", ZombieHp);
            SetupBloodVfx();
            AssetDatabase.SaveAssets();
        }

        static void SetupCharacter(string path, Dictionary<PartKind, float> hp)
        {
            GameObject root = PrefabUtility.LoadPrefabContents(path);
            try
            {
                bool dirty = false;
                if (!root.GetComponent<CharacterLife>())
                {
                    root.AddComponent<CharacterLife>();
                    dirty = true;
                }

                foreach (Rigidbody2D rb in root.GetComponentsInChildren<Rigidbody2D>(true))
                {
                    PartKind kind = RagdollPart.KindFromName(rb.name);
                    float maxHp;
                    if (!hp.TryGetValue(kind, out maxHp)) continue;
                    PartHealth health = rb.GetComponent<PartHealth>();
                    if (!health)
                    {
                        health = rb.gameObject.AddComponent<PartHealth>();
                        dirty = true;
                    }
                    if (!Mathf.Approximately(health.MaxHp, maxHp) || health.Protection != 0f)
                    {
                        health.MaxHp = maxHp;
                        health.Protection = 0f;
                        dirty = true;
                    }
                }

                if (dirty)
                {
                    PrefabUtility.SaveAsPrefabAsset(root, path);
                    Debug.Log("[N99DamageSetup] damage model written to " + path);
                }
            }
            finally
            {
                PrefabUtility.UnloadPrefabContents(root);
            }
        }

        static void SetupBloodVfx()
        {
            // 8-frame 2048x256 strip: a quarter size (64 px frames) is plenty for a splash a fraction of a unit wide;
            // 512 = the N99TextureSetup cap (and Luna's own export cap).
            var imp = (TextureImporter)AssetImporter.GetAtPath(VfxMaterials + "blood_1.png");
            if (imp != null && imp.maxTextureSize != N99TextureSetup.Cap)
            {
                imp.maxTextureSize = N99TextureSetup.Cap;
                imp.SaveAndReimport();
            }

            LegacyParticle(VfxMaterials + "blood.mat", "Legacy Shaders/Particles/Alpha Blended", VfxMaterials + "blood_1.png");
            LegacyParticle(VfxMaterials + "glow_center_hard.mat", "Legacy Shaders/Particles/Additive", VfxMaterials + "glow_center_hard.png");

            if (!AssetDatabase.LoadAssetAtPath<GameObject>(BloodPrefab))
            {
                Debug.LogWarning("[N99DamageSetup] missing " + BloodPrefab);
                return;
            }
            GameObject root = PrefabUtility.LoadPrefabContents(BloodPrefab);
            try
            {
                int removed = 0;
                foreach (Transform t in root.GetComponentsInChildren<Transform>(true))
                    removed += GameObjectUtility.RemoveMonoBehavioursWithMissingScript(t.gameObject);
                if (removed > 0)
                {
                    PrefabUtility.SaveAsPrefabAsset(root, BloodPrefab);
                    Debug.Log("[N99DamageSetup] stripped " + removed + " unported VFX scripts from " + BloodPrefab);
                }
            }
            finally
            {
                PrefabUtility.UnloadPrefabContents(root);
            }
        }

        static void LegacyParticle(string matPath, string shaderName, string texturePath)
        {
            var mat = AssetDatabase.LoadAssetAtPath<Material>(matPath);
            Shader shader = Shader.Find(shaderName);
            if (!mat || !shader)
            {
                Debug.LogWarning("[N99DamageSetup] missing " + matPath + " or " + shaderName);
                return;
            }
            var texture = AssetDatabase.LoadAssetAtPath<Texture2D>(texturePath);
            bool dirty = mat.shader != shader || mat.mainTexture != texture;
            // URP leftover pointing at a texture that is not copied.
            if (HasSavedTexture(mat, "_BaseMap")) dirty |= ClearSavedTexture(mat, "_BaseMap");
            if (!dirty) return;
            mat.shader = shader;
            mat.SetTexture("_MainTex", texture);
            if (mat.HasProperty("_TintColor")) mat.SetColor("_TintColor", new Color(0.5f, 0.5f, 0.5f, 0.5f));
            EditorUtility.SetDirty(mat);
        }

        static bool HasSavedTexture(Material mat, string name)
        {
            var so = new SerializedObject(mat);
            SerializedProperty envs = so.FindProperty("m_SavedProperties.m_TexEnvs");
            for (int i = 0; envs != null && i < envs.arraySize; i++)
                if (envs.GetArrayElementAtIndex(i).FindPropertyRelative("first").stringValue == name) return true;
            return false;
        }

        static bool ClearSavedTexture(Material mat, string name)
        {
            var so = new SerializedObject(mat);
            SerializedProperty envs = so.FindProperty("m_SavedProperties.m_TexEnvs");
            for (int i = 0; envs != null && i < envs.arraySize; i++)
            {
                SerializedProperty entry = envs.GetArrayElementAtIndex(i);
                if (entry.FindPropertyRelative("first").stringValue != name) continue;
                // Removed outright: a reference to a GUID that was never copied reads back as null, so setting it
                // to null would not register as a change and the dangling GUID would stay in the file.
                envs.DeleteArrayElementAtIndex(i);
                return so.ApplyModifiedPropertiesWithoutUndo();
            }
            return false;
        }
    }
}
