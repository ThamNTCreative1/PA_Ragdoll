using Sandbox.Monster;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTools
{
    /// <summary>
    /// Task 10/16 asset step, run by <see cref="N99SceneBuilder.Build"/> (idempotent). For each copied monster prefab
    /// (Prefabs/Character/Monsters/HuggyWuggyMonster, HuggyWuggyNightmare, MamaLongLegs, VerityMonster, Catnap, Verity,
    /// ThePrototype):
    /// - drops the source components that are not ported (missing scripts: MonsterIce, MonsterBalloon,
    ///   MonsterFlameTarget, MonsterVoice) and the character-only CharacterHandle / CharacterIdentity, so the monster is
    ///   placed and despawned as an item (PlacedObjects instantiates / destroys it, no pool);
    /// - swaps the URP sprite material for Sprites-Default;
    /// - switches the brain ON at spawn (spec 9.1), targeting humans (RagdollPart) plus zombies (EnemyPart) as the source;
    ///   Verity has no brain (a physics sphere that never hunts, as the source) and keeps none;
    /// - adds <see cref="MonsterSounds"/> with the attack clips (AttackStart, Swing, AttackHit) and compresses them
    ///   (mono, Vorbis 50%) - a monster without copied clips (Verity Monster: no voice in the source) gets none;
    /// - saves every attack smear (TrailRenderer) emitting, since Luna can only switch it on and off;
    /// - puts the copied monster VFX materials (Art/Materials/VFX) on the legacy particle shaders.
    /// </summary>
    public static class N99MonsterSetup
    {
        const string PrefabRoot = "Assets/_N99_/Prefabs/Character/Monsters/";
        const string Sfx = "Assets/_N99_/Audio/SFX/Monster/";
        public static readonly string[] Monsters = { "HuggyWuggyMonster", "HuggyWuggyNightmare", "MamaLongLegs", "VerityMonster", "Catnap", "Verity", "ThePrototype", "BoxyBoo", "DoctorHarley", "Doey", "EvilDoey", "KissyMissy", "TheDeer", "Yarnaby" };
        const string CatnapArt = "Assets/_N99_/Art/NewSprites/Characters/Catnap/";
        const string VfxMaterials = "Assets/_N99_/Art/Materials/VFX/";

        [MenuItem("Game/N99/Setup Monsters")]
        public static void Apply()
        {
            SetupVfxMaterials();
            SetupTailMaterials();
            foreach (string name in Monsters) Setup(name);
            AssetDatabase.SaveAssets();
        }

        internal static void Setup(string name)
        {
            string path = PrefabRoot + name + ".prefab";
            if (!AssetDatabase.LoadAssetAtPath<GameObject>(path)) return; // not copied (size budget)

            AudioClip start = Clip(name + "AttackStart");
            AudioClip swing = Clip(name + "Swing");
            AudioClip hit = Clip(name + "AttackHit");
            AudioClip stomp = Clip(name + "Stomp");
            AudioClip kick = Clip(name + "BackKick");
            AudioClip tailWhip = Clip(name + "TailWhip");

            AudioClip[] actions = null;
            AudioClip[] electric = null;
            if (name == "BoxyBoo")
            {
                hit = Clip("BoxyBooPunchHit");
                actions = new AudioClip[7];
                actions[(int)MonsterActionCue.PunchRelease] = Clip("BoxyBooPunchRelease");
                actions[(int)MonsterActionCue.SpringBreak] = Clip("BoxyBooSpringBreak");
            }
            if (name == "KissyMissy") { kick = Clip("KissyMissyKickSwing"); hit = Clip("KissyMissyKickHit"); }
            if (name == "TheDeer") { swing = Clip("TheDeerSlapSwing"); kick = Clip("TheDeerThrustRake"); }
            if (name == "EvilDoey")
                actions = new[] { Clip("EvilDoeyGrabExtend"), Clip("EvilDoeyGrabCatch"), Clip("EvilDoeyFinisher"), Clip("EvilDoeyNearHit"), Clip("EvilDoeyLashHit") };
            if (name == "DoctorHarley")
                electric = new[] { Clip("DoctorHarleyCharge"), Clip("DoctorHarleyChainArc"), Clip("DoctorHarleyPulse"), Clip("DoctorHarleyStaticHit"), Clip("DoctorHarleyTetherLoop"), Clip("DoctorHarleySkyWarning"), Clip("DoctorHarleySkyStrike") };

            Material spriteMat = AssetDatabase.GetBuiltinExtraResource<Material>("Sprites-Default.mat");
            GameObject root = PrefabUtility.LoadPrefabContents(path);
            try
            {
                bool dirty = false;
                foreach (Transform t in root.GetComponentsInChildren<Transform>(true))
                    dirty |= GameObjectUtility.RemoveMonoBehavioursWithMissingScript(t.gameObject) > 0;

                var handle = root.GetComponent<Sandbox.Character.CharacterHandle>();
                if (handle)
                {
                    Object.DestroyImmediate(handle, true);
                    dirty = true;
                }
                var identity = root.GetComponent<Sandbox.Character.CharacterIdentity>();
                if (identity)
                {
                    Object.DestroyImmediate(identity, true);
                    dirty = true;
                }

                foreach (SpriteRenderer sr in root.GetComponentsInChildren<SpriteRenderer>(true))
                {
                    if (sr.sharedMaterial == spriteMat) continue;
                    sr.sharedMaterial = spriteMat;
                    dirty = true;
                }

                // Luna has no TrailRenderer.emitting: the smears are shown by enabling the renderer (MonsterVfx), so
                // each trail must be saved emitting (the source prefabs save m_Emitting: 0 and switch it at runtime).
                foreach (TrailRenderer trail in root.GetComponentsInChildren<TrailRenderer>(true))
                {
                    if (trail.emitting) continue;
                    trail.emitting = true;
                    dirty = true;
                }

                MonsterBrain brain = root.GetComponent<MonsterBrain>();
                if (brain)
                {
                    var so = new SerializedObject(brain);
                    bool brainDirty = !so.FindProperty("activeOnSpawn").boolValue
                                      || so.FindProperty("targetLayers").intValue != (1 << 8)
                                      || so.FindProperty("extraTargetLayers").intValue != (1 << 9);
                    if (brainDirty)
                    {
                        brain.EditorConfigure(true, 1 << 8, 1 << 9);
                        dirty = true;
                    }
                }
                // Only a body that moves on its own needs a brain; Verity (VerityBody) has none, as the source.
                else if (root.GetComponent<IMonsterLocomotion>() != null) Debug.LogWarning("[N99MonsterSetup] no MonsterBrain on " + path);

                MonsterSounds sounds = root.GetComponent<MonsterSounds>();
                bool hasClips = actions != null || electric != null || start || swing || hit || stomp || kick || tailWhip;
                if (!sounds && hasClips)
                {
                    sounds = root.AddComponent<MonsterSounds>();
                    dirty = true;
                }
                if (actions != null || electric != null)
                {
                    sounds.EditorConfigureActions(actions, electric);
                    dirty = true;
                }
                var jet = root.GetComponentInChildren<FlameJet>(true);
                if (jet && !jet.GetComponent<LineRenderer>())
                {
                    var line = jet.gameObject.AddComponent<LineRenderer>();
                    line.sharedMaterial = spriteMat;
                    line.useWorldSpace = true;
                    line.positionCount = 2;
                    line.startColor = new Color(1, 0.84f, 0.13f, 1);
                    line.endColor = new Color(1, 0.18f, 0.02f, 0.05f);
                    line.sortingOrder = 40;
                    line.enabled = false;
                    var jetData = new SerializedObject(jet);
                    jetData.FindProperty("flame").objectReferenceValue = line;
                    jetData.ApplyModifiedPropertiesWithoutUndo();
                    dirty = true;
                }
                var sso = sounds ? new SerializedObject(sounds) : null;
                if (sso != null && (sso.FindProperty("attackStart").objectReferenceValue != start
                    || sso.FindProperty("swing").objectReferenceValue != swing
                    || sso.FindProperty("attackHit").objectReferenceValue != hit
                    || sso.FindProperty("stomp").objectReferenceValue != stomp
                    || sso.FindProperty("kick").objectReferenceValue != kick
                    || sso.FindProperty("tailWhip").objectReferenceValue != tailWhip))
                {
                    sounds.EditorConfigure(start, swing, hit);
                    sounds.EditorConfigureBlows(stomp, kick, tailWhip);
                    dirty = true;
                }

                if (dirty)
                {
                    PrefabUtility.SaveAsPrefabAsset(root, path);
                    Debug.Log("[N99MonsterSetup] configured " + path);
                }
            }
            finally
            {
                PrefabUtility.UnloadPrefabContents(root);
            }
        }

        static AudioClip Clip(string name)
        {
            // A monster whose source prefab has no voice (Verity Monster) has no attack clips copied: silent, as the source.
            string path = Sfx + name + ".wav";
            if (AssetImporter.GetAtPath(path) == null) return null;
            N99BombSetup.Compress(path);
            return AssetDatabase.LoadAssetAtPath<AudioClip>(path);
        }

        /// <summary>Catnap's tail strip and cap (a mesh drawn by CatnapTailStrip): the source's URP sprite shader becomes
        /// Sprites/Default, which draws a mesh with its texture and vertex colours.</summary>
        static void SetupTailMaterials()
        {
            Shader sprites = Shader.Find("Sprites/Default");
            // Each material's texture by path: the source's URP shader does not resolve here, so its _BaseMap cannot be
            // read back from the material (reading it wiped the texture, review 2026-12-08).
            string[,] pairs = { { "Mat_CatnapTailStrip", "Catnap_Tail_Strip.png" }, { "Mat_CatnapTailCap", "Catnap_Tail_Cap.png" } };
            for (int i = 0; i < pairs.GetLength(0); i++)
            {
                var mat = AssetDatabase.LoadAssetAtPath<Material>(CatnapArt + pairs[i, 0] + ".mat");
                var texture = AssetDatabase.LoadAssetAtPath<Texture2D>(CatnapArt + pairs[i, 1]);
                if (!mat || !sprites || !texture)
                {
                    Debug.LogWarning("[N99MonsterSetup] missing " + pairs[i, 0] + " / " + pairs[i, 1] + " / Sprites/Default");
                    continue;
                }
                if (mat.shader == sprites && mat.mainTexture == texture) continue;
                mat.shader = sprites;
                mat.SetTexture("_MainTex", texture);
                EditorUtility.SetDirty(mat);
            }
        }

        /// <summary>The copied monster VFX materials (source URP particle shader) on the legacy particle shaders:
        /// the cracks alpha blended, every glow / star / ring additive; the texture moves from _BaseMap to _MainTex.</summary>
        static void SetupVfxMaterials()
        {
            Shader additive = Shader.Find("Legacy Shaders/Particles/Additive");
            Shader blended = Shader.Find("Legacy Shaders/Particles/Alpha Blended");
            foreach (string guid in AssetDatabase.FindAssets("t:Material", new[] { VfxMaterials.TrimEnd('/') }))
            {
                string path = AssetDatabase.GUIDToAssetPath(guid);
                var mat = AssetDatabase.LoadAssetAtPath<Material>(path);
                if (!mat) continue;
                Shader shader = path.Contains("Crack") ? blended : additive;
                if (!shader || mat.shader == shader) continue;
                Texture texture = mat.HasProperty("_BaseMap") ? mat.GetTexture("_BaseMap") : mat.mainTexture;
                mat.shader = shader;
                mat.SetTexture("_MainTex", texture);
                if (mat.HasProperty("_TintColor")) mat.SetColor("_TintColor", new Color(0.5f, 0.5f, 0.5f, 0.5f));
                EditorUtility.SetDirty(mat);
            }
        }
    }
}
