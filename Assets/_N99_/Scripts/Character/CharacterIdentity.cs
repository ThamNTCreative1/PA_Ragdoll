using UnityEngine;

namespace Sandbox.Character
{
    // Appended, never reordered: prefabs serialize the value as its int (Monster = 2, GDD Mechanic XIX §1).
    public enum Faction { Human, Zombie, Monster }

    /// <summary>
    /// Who this character is: its faction (Human/Zombie) and variant number. Human_N and Zombie_N share
    /// VariantId = N — that's the entire basis <see cref="CharacterRoster"/> uses to know Human_1 turns
    /// into Zombie_1, rather than relying on prefab or GameObject name (instance names change on spawn).
    /// Attached on Base_Character; BaseHuman/Base_Zombie override Faction, Human_N/Zombie_N override
    /// VariantId (see the Sandbox > Character > Setup Health menu).
    /// </summary>
    [DisallowMultipleComponent]
    public class CharacterIdentity : MonoBehaviour
    {
        public Faction Faction = Faction.Human;
        [Tooltip("Matching Human_N and Zombie_N share VariantId = N.")]
        [Min(0)] public int VariantId;

        [Tooltip("Analytics content id for this character (object_id/source_id/killer_id/target_id). Format: ^[a-z][a-z0-9_]*$, at most 100 characters. Filled by Sandbox/Analytics/Fill Missing Ids; never overwritten once set.")]
        [SerializeField] private string analyticsId;

        /// <summary>The analytics content id sent as object_id/source_id/killer_id/target_id for this character.</summary>
        public string AnalyticsId => this.analyticsId;
    }
}
