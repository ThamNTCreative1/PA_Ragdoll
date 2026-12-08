using UnityEngine;
using UnityEngine.Rendering;

namespace Sandbox.Character
{
    /// <summary>
    /// Gives each newly spawned body its own sorting-order band, so two overlapping characters don't
    /// interleave their parts (one character's hand poking between another's torso and head).
    ///
    /// The reference does this via SandboxGame.NextCharactersOrder(): scan every renderer in the world,
    /// take the highest sortingOrder (floor 999), then return highest + 8 — so each new character claims
    /// a band of 8 slots ABOVE everything that already exists, enough for the six body parts (z 0..5)
    /// plus room for held gear.
    ///
    /// This differs from the reference in implementation only, not in result: this rig has a SortingGroup
    /// at its root, so the six parts' order is LOCAL to the group, and only the group's own sortingOrder
    /// is needed to separate one character from another. The reference doesn't use SortingGroup
    /// (NextCharactersOrder even deliberately skips any renderer inside a group), so it has to lay the
    /// order out by hand. The band width of 8 and the floor of 999 are kept so the numbers read the same
    /// as the reference, and so the band still has room left if someone later removes the SortingGroup.
    ///
    /// An increasing counter is used instead of scanning for the current highest: both approaches give
    /// the same order (newest always on top), and the reference never reuses a deleted character's band
    /// either — highest + 8 only ever goes up. Scanning would require FindObjectsOfType, which the
    /// project's rules forbid using at runtime.
    /// </summary>
    public static class CharacterSorting
    {
        /// <summary>The reference's floor: the first band is 999 + 8 = 1007, above every tilemap in the world.</summary>
        public const int FloorOrder = 999;

        /// <summary>Width of one band, matching the reference: six body parts plus room for held gear.</summary>
        public const int Band = 8;

        private static int _issued;

        /// <summary>The next band. The newest is always on top.</summary>
        public static int NextGroupOrder() => FloorOrder + (++_issued) * Band;

        /// <summary>Assigns the next band to the SortingGroup at a body's root. Does nothing if there's
        /// no group — the draw order is then decided by each part's own sortingOrder, and
        /// RagdollReferenceSync.DrawOrder already sets those to match the reference.</summary>
        public static void Apply(GameObject character)
        {
            if (character == null) return;
            if (character.TryGetComponent(out SortingGroup group))
                group.sortingOrder = NextGroupOrder();
        }

        /// <summary>Resets the counter to 0 — call when rebuilding the world, so a long play session
        /// doesn't drift the band up to Unity's sortingOrder ceiling (32767, roughly 4000 characters).</summary>
        public static void Reset() => _issued = 0;

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => _issued = 0;
    }
}
