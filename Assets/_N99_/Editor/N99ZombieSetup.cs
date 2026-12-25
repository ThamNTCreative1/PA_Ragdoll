using System.Collections.Generic;
using Sandbox.Character;
using Sandbox.Ragdoll;
using Sandbox.Zombie;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTools
{
    /// <summary>
    /// Task 9 asset step, run by <see cref="N99SceneBuilder.Build"/> (idempotent):
    /// - writes Settings/Character/CharacterRoster.asset from the Character-tab table (<see cref="N99SceneBuilder.Items"/>),
    ///   pairing every Humans/Human_N with the Zombies/Zombie_N of the same CharacterIdentity.VariantId;
    /// - Base_Character: <see cref="HumanInfection"/> (roster) on the root, <see cref="InfectionCounter"/> (life 3) on
    ///   every body part;
    /// - Base_Zombie: <see cref="ZombieChaseAgent"/> + <see cref="ZombieInfector"/> on the root,
    ///   <see cref="ZombiePartContact"/> on every body part.
    /// </summary>
    public static class N99ZombieSetup
    {
        const string CharRoot = "Assets/_N99_/Prefabs/Character/";
        public const string RosterPath = "Assets/_N99_/Settings/Character/CharacterRoster.asset";

        static readonly string[] BodyParts = { "Torso", "Head", "Hand_Left", "Hand_Right", "Foot_Left", "Foot_Right" };

        [MenuItem("Game/N99/Setup Zombies")]
        public static void Apply()
        {
            CharacterRoster roster = BuildRoster();
            SetupHuman(CharRoot + "Base_Character.prefab", roster);
            SetupZombie(CharRoot + "Zombies/Base_Zombie.prefab");
            AssetDatabase.SaveAssets();
        }

        static CharacterRoster BuildRoster()
        {
            var humans = new Dictionary<int, GameObject>();
            var zombies = new Dictionary<int, GameObject>();
            string[,] items = N99SceneBuilder.Items;
            for (int i = 0; i < items.GetLength(0); i++)
            {
                string rel = items[i, 1];
                var go = AssetDatabase.LoadAssetAtPath<GameObject>(CharRoot + rel + ".prefab");
                CharacterIdentity id = go ? go.GetComponent<CharacterIdentity>() : null;
                if (!id) continue;
                if (id.Faction == Faction.Human) humans[id.VariantId] = go;
                else if (id.Faction == Faction.Zombie) zombies[id.VariantId] = go;
            }

            var entries = new List<CharacterRoster.Entry>();
            var ids = new List<int>(humans.Keys);
            ids.Sort();
            foreach (int id in ids)
            {
                GameObject zombie;
                if (!zombies.TryGetValue(id, out zombie))
                {
                    Debug.LogWarning("[N99ZombieSetup] Human VariantId " + id + " has no zombie pair: not convertible");
                    continue;
                }
                entries.Add(new CharacterRoster.Entry { VariantId = id, HumanPrefab = humans[id], ZombiePrefab = zombie });
            }

            var roster = AssetDatabase.LoadAssetAtPath<CharacterRoster>(RosterPath);
            if (!roster)
            {
                roster = ScriptableObject.CreateInstance<CharacterRoster>();
                AssetDatabase.CreateAsset(roster, RosterPath);
            }
            if (!SameEntries(roster.Entries, entries))
            {
                roster.Entries = entries;
                EditorUtility.SetDirty(roster);
                Debug.Log("[N99ZombieSetup] roster written: " + entries.Count + " pairs");
            }
            return roster;
        }

        static bool SameEntries(List<CharacterRoster.Entry> a, List<CharacterRoster.Entry> b)
        {
            if (a == null || a.Count != b.Count) return false;
            for (int i = 0; i < a.Count; i++)
            {
                if (a[i] == null || a[i].VariantId != b[i].VariantId || a[i].HumanPrefab != b[i].HumanPrefab
                    || a[i].ZombiePrefab != b[i].ZombiePrefab) return false;
            }
            return true;
        }

        static void SetupHuman(string path, CharacterRoster roster)
        {
            GameObject root = PrefabUtility.LoadPrefabContents(path);
            try
            {
                bool dirty = false;
                HumanInfection infection = root.GetComponent<HumanInfection>();
                if (!infection)
                {
                    infection = root.AddComponent<HumanInfection>();
                    dirty = true;
                }
                if (infection.Roster != roster)
                {
                    infection.Roster = roster;
                    dirty = true;
                }
                foreach (Transform part in Parts(root.transform))
                {
                    if (part.GetComponent<InfectionCounter>()) continue;
                    part.gameObject.AddComponent<InfectionCounter>();
                    dirty = true;
                }
                if (dirty)
                {
                    PrefabUtility.SaveAsPrefabAsset(root, path);
                    Debug.Log("[N99ZombieSetup] infection written to " + path);
                }
            }
            finally
            {
                PrefabUtility.UnloadPrefabContents(root);
            }
        }

        static void SetupZombie(string path)
        {
            GameObject root = PrefabUtility.LoadPrefabContents(path);
            try
            {
                bool dirty = false;
                if (!root.GetComponent<ZombieChaseAgent>())
                {
                    root.AddComponent<ZombieChaseAgent>();
                    dirty = true;
                }
                if (!root.GetComponent<ZombieInfector>())
                {
                    root.AddComponent<ZombieInfector>();
                    dirty = true;
                }
                foreach (Transform part in Parts(root.transform))
                {
                    if (part.GetComponent<ZombiePartContact>()) continue;
                    part.gameObject.AddComponent<ZombiePartContact>();
                    dirty = true;
                }
                if (dirty)
                {
                    PrefabUtility.SaveAsPrefabAsset(root, path);
                    Debug.Log("[N99ZombieSetup] chase + infector written to " + path);
                }
            }
            finally
            {
                PrefabUtility.UnloadPrefabContents(root);
            }
        }

        /// <summary>The six body parts (by the names Ragdoll keys on), each with its own Rigidbody2D.</summary>
        static IEnumerable<Transform> Parts(Transform root)
        {
            foreach (Rigidbody2D rb in root.GetComponentsInChildren<Rigidbody2D>(true))
            {
                if (System.Array.IndexOf(BodyParts, rb.name) < 0) continue;
                if (RagdollPart.KindFromName(rb.name) == PartKind.Gear) continue;
                yield return rb.transform;
            }
        }
    }
}
