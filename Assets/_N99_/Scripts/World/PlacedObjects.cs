using System.Collections.Generic;
using Sandbox.Character;
using UnityEngine;

namespace _Project.Scripts.World
{
    /// <summary>
    /// Everything the player placed (characters, monsters, weapons, bombs, props, outfits): the registry behind
    /// Erase and Reset. Characters are registered by the placement controller and unregistered by
    /// <see cref="CharacterSystem.Release"/>; other items are registered when placed and unregistered on despawn.
    /// The level's own floor is never registered, so it can never be erased.
    /// </summary>
    public static class PlacedObjects
    {
        private static readonly List<GameObject> s_items = new List<GameObject>();
        private static readonly List<GameObject> s_scratch = new List<GameObject>();

        /// <summary>Live placed objects (destroyed entries are pruned on read).</summary>
        public static IReadOnlyList<GameObject> All
        {
            get
            {
                Prune();
                return s_items;
            }
        }

        public static void Register(GameObject go)
        {
            if (!go || s_items.Contains(go)) return;
            s_items.Add(go);
        }

        public static void Unregister(GameObject go)
        {
            if (ReferenceEquals(go, null)) return;
            s_items.Remove(go);
        }

        /// <summary>The nearest registered object at or above <paramref name="t"/>, or null (level geometry).</summary>
        public static GameObject RootOf(Transform t)
        {
            while (t)
            {
                if (s_items.Contains(t.gameObject)) return t.gameObject;
                t = t.parent;
            }
            return null;
        }

        /// <summary>
        /// Removes one placed object: attached things detach first (<see cref="IDespawnHandler"/>), then a
        /// character goes back through <see cref="CharacterSystem.Release"/> and anything else is destroyed.
        /// False when the object is already gone.
        /// </summary>
        public static bool Despawn(GameObject go)
        {
            if (!go)
            {
                Unregister(go);
                return false;
            }

            IDespawnHandler[] handlers = go.GetComponentsInChildren<IDespawnHandler>(true);
            for (int i = 0; i < handlers.Length; i++)
            {
                if (handlers[i] != null) handlers[i].OnDespawning();
            }

            s_items.Remove(go);
            if (go.GetComponent<CharacterHandle>())
            {
                CharacterSystem.Release(go);
                return true;
            }

            go.SetActive(false);
            if (Application.isPlaying) Object.Destroy(go);
            else Object.DestroyImmediate(go);
            return true;
        }

        /// <summary>Reset: removes everything placed.</summary>
        public static void DespawnAll()
        {
            s_scratch.Clear();
            s_scratch.AddRange(s_items);
            for (int i = 0; i < s_scratch.Count; i++) Despawn(s_scratch[i]);
            s_scratch.Clear();
            // Each despawn already unregistered its item; prune (not Clear) so anything registered while the
            // loop ran (a handler spawning something) stays tracked for the next Erase / Reset.
            Prune();
        }

        private static void Prune()
        {
            for (int i = s_items.Count - 1; i >= 0; i--)
            {
                if (!s_items[i]) s_items.RemoveAt(i);
            }
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            s_items.Clear();
            s_scratch.Clear();
        }
    }
}
