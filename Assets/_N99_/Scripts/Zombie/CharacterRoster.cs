using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Character
{
    /// <summary>
    /// Variant table (source CharacterRoster): VariantId -> the Human prefab and the Zombie prefab. When a human is
    /// infected, <see cref="CharacterConverter"/> looks up the zombie to spawn here. The asset
    /// (Settings/Character/CharacterRoster.asset) is written by N99ZombieSetup from the Character-tab item table of
    /// N99SceneBuilder, pairing Humans/Human_N with Zombies/Zombie_N by CharacterIdentity.VariantId.
    /// </summary>
    [CreateAssetMenu(fileName = "CharacterRoster", menuName = "Sandbox/Character Roster")]
    public class CharacterRoster : ScriptableObject
    {
        [System.Serializable]
        public class Entry
        {
            public int VariantId;
            public GameObject HumanPrefab;
            public GameObject ZombiePrefab;
        }

        public List<Entry> Entries = new List<Entry>();

        public GameObject ZombieFor(int variantId)
        {
            for (int i = 0; i < this.Entries.Count; i++)
                if (this.Entries[i] != null && this.Entries[i].VariantId == variantId) return this.Entries[i].ZombiePrefab;
            return null;
        }

        public GameObject HumanFor(int variantId)
        {
            for (int i = 0; i < this.Entries.Count; i++)
                if (this.Entries[i] != null && this.Entries[i].VariantId == variantId) return this.Entries[i].HumanPrefab;
            return null;
        }
    }
}
