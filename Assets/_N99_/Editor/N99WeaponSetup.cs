using _Project.Scripts.Weapon;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTools
{
    /// <summary>
    /// Task 8 asset step, run by <see cref="N99SceneBuilder.Build"/> (idempotent): makes the copied Shotgun / Pistol /
    /// Axe prefabs, the shared PistolMuzzle flash and the shared BulletPistol (+ its trail) Luna-safe.
    /// - Strips the source-only components whose scripts are not ported (WeaponPickup - its job is WeaponHold now -
    ///   and WeaponFlameTarget).
    /// - Sprites on Sprites-Default; the URP particle materials (muzzle, hard_square) on Legacy Particles/Additive;
    ///   the legacy ones drop their unused URP _BaseMap so its texture is not shipped.
    /// - Weapon rigidbodies without interpolation (Luna has none; a held weapon is posed by hand every frame).
    /// - Sounds (the source AudioEntry assets are not ported): Pistol RevolverShot1 0.4, Shotgun ShotgunShoot1 0.4,
    ///   Axe AxeHit 0.18, pickup GetGun0 0.5 on all three; one clip per entry to keep the build small.
    /// - Audio mono, Vorbis 50%.
    /// </summary>
    public static class N99WeaponSetup
    {
        public const string Root = "Assets/_N99_/Prefabs/Weapons/";
        const string Mat = "Assets/_N99_/Prefabs/VFX 2/material/";
        const string Sfx = "Assets/_N99_/Audio/SFX/";
        static readonly string[] Clips = { "RevolverShot1", "ShotgunShoot1", "AxeHit", "GetGun0", "IceGunShoot", "RicochetGunShoot" };

        [MenuItem("Game/N99/Setup Weapons")]
        public static void Apply()
        {
            foreach (string c in Clips) N99BombSetup.Compress(Sfx + c + ".wav");

            Shader additive = Shader.Find("Legacy Shaders/Particles/Additive");
            N99BombSetup.UrpToLegacy(Mat + "muzzle.mat", additive);
            N99BombSetup.UrpToLegacy(Mat + "hard_square.mat", additive);
            N99BombSetup.DropBaseMap(Mat + "smooth_glow.mat");
            N99BombSetup.DropBaseMap(Mat + "glow_square_01.mat");

            N99BombSetup.UrpToLegacy(Mat + "laser_trail.mat", additive);
            N99BombSetup.UrpToLegacy(Mat + "snow_flake_mat.mat", additive);
            N99BombSetup.UrpToLegacy(Mat + "laser_muzzle.mat", additive);
            N99BombSetup.UrpToLegacy("Assets/_N99_/Prefabs/VFX/Ricochet/Materials/Mat_FxRicochetMuzzle.mat", additive);

            SetupPrefab(Root + "PistolMuzzle.prefab", null);
            SetupPrefab(Root + "Pistol_Bullet_Trail.prefab", null);
            SetupPrefab(Root + "BulletPistol.prefab", null);

            AudioClip[] getGun = { Clip("GetGun0") };
            SetupPrefab(Root + "WeaponPistol.prefab", w => ConfigureGun(w, getGun, Clip("RevolverShot1")));
            SetupPrefab(Root + "WeaponShotgun.prefab", w => ConfigureGun(w, getGun, Clip("ShotgunShoot1")));
            SetupPrefab(Root + "WeaponAxe.prefab", w => ConfigureAxe(w, getGun, Clip("AxeHit")));
            SetupPrefab(Root + "IceGun/BulletIce.prefab", null);
            SetupPrefab(Root + "IceGun/WeaponIceGun.prefab", w => ConfigureGun(w, getGun, Clip("IceGunShoot")));
            SetupPrefab(Root + "RicochetGun/Laser_Muzzle.prefab", null);
            SetupPrefab(Root + "RicochetGun/Laser_Bullet_Trail.prefab", null);
            SetupPrefab(Root + "RicochetGun/RicochetRound.prefab", null);
            SetupPrefab(Root + "RicochetGun/WeaponRicochetGun.prefab", w => ConfigureGun(w, getGun, Clip("RicochetGunShoot")));
            AddCharacterIce();
            AssetDatabase.SaveAssets();
        }

        // Task 11: the freeze lives on Base_Character, so every human and zombie variant carries it.
        static void AddCharacterIce()
        {
            const string path = "Assets/_N99_/Prefabs/Character/Base_Character.prefab";
            GameObject root = PrefabUtility.LoadPrefabContents(path);
            try
            {
                if (root.GetComponent<_Project.Scripts.Ice.CharacterIce>()) return;
                root.AddComponent<_Project.Scripts.Ice.CharacterIce>();
                PrefabUtility.SaveAsPrefabAsset(root, path);
                Debug.Log("[N99WeaponSetup] CharacterIce written to " + path);
            }
            finally
            {
                PrefabUtility.UnloadPrefabContents(root);
            }
        }

        static AudioClip Clip(string name) => AssetDatabase.LoadAssetAtPath<AudioClip>(Sfx + name + ".wav");

        static bool ConfigureGun(GameObject root, AudioClip[] equip, AudioClip fire)
        {
            var gun = root.GetComponent<RangedWeapon>();
            if (!gun) return false;
            bool dirty = !SameClips(gun, "equipClips", equip) || !SameClips(gun, "fireClips", new[] { fire });
            if (!dirty) return false;
            gun.EditorConfigureEquipSound(equip, 0.5f);
            gun.EditorConfigureFireSound(new[] { fire }, 0.4f);
            return true;
        }

        static bool ConfigureAxe(GameObject root, AudioClip[] equip, AudioClip hit)
        {
            var axe = root.GetComponent<MeleeWeapon>();
            if (!axe) return false;
            bool dirty = !SameClips(axe, "equipClips", equip) || !SameClips(axe, "hitClips", new[] { hit });
            if (!dirty) return false;
            axe.EditorConfigureEquipSound(equip, 0.5f);
            axe.EditorConfigureHitSound(new[] { hit }, 0.18f);
            return true;
        }

        static bool SameClips(Object target, string field, AudioClip[] clips)
        {
            SerializedProperty list = new SerializedObject(target).FindProperty(field);
            if (list == null || list.arraySize != clips.Length) return false;
            for (int i = 0; i < clips.Length; i++)
                if (list.GetArrayElementAtIndex(i).objectReferenceValue != clips[i]) return false;
            return true;
        }

        static void SetupPrefab(string path, System.Func<GameObject, bool> configure)
        {
            if (!AssetDatabase.LoadAssetAtPath<GameObject>(path))
            {
                Debug.LogWarning("[N99WeaponSetup] missing " + path);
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

                foreach (ParticleSystemRenderer r in root.GetComponentsInChildren<ParticleSystemRenderer>(true))
                {
                    if (r.sharedMaterial || !r.enabled) continue;
                    r.enabled = false;
                    dirty = true;
                }

                Rigidbody2D body = root.GetComponent<Rigidbody2D>();
                if (body && root.GetComponent<WeaponBody>() && body.interpolation != RigidbodyInterpolation2D.None)
                {
                    body.interpolation = RigidbodyInterpolation2D.None;
                    dirty = true;
                }

                if (configure != null) dirty |= configure(root);
                if (!dirty) return;
                PrefabUtility.SaveAsPrefabAsset(root, path);
                Debug.Log("[N99WeaponSetup] configured " + path);
            }
            finally
            {
                PrefabUtility.UnloadPrefabContents(root);
            }
        }
    }
}
