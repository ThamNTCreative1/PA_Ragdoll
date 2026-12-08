using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Core
{
    /// <summary>
    /// A character component driven by <see cref="CharacterTickSystem"/> instead of by its own
    /// FixedUpdate. An implementer registers while it is enabled and unregisters when it is disabled, so
    /// "a disabled component does not tick" still holds exactly as it did when Unity called FixedUpdate
    /// on it directly.
    /// </summary>
    public interface ICharacterTick
    {
        /// <summary>Lower runs first. The constants on <see cref="CharacterTickSystem"/> carry the same
        /// values the [DefaultExecutionOrder] attributes on these components used to declare.</summary>
        int TickOrder { get; }

        void Tick(float deltaTime);
    }

    /// <summary>
    /// Ticks every character component from one FixedUpdate, in one explicit order, instead of letting
    /// Unity call FixedUpdate on the four or five components each character carries.
    ///
    /// Two reasons, in this order of importance:
    ///   1. The order becomes explicit and testable. It used to live in [DefaultExecutionOrder] attributes
    ///      spread over eight classes, and within order 0 — Ragdoll, ZombieInfector, EquipmentBody,
    ///      HumanWeaponHolder — Unity guarantees no order at all, while the editor tests drive them as
    ///      agent -> Ragdoll -> infector. Play mode now runs the order the tests assert.
    ///   2. Every MonoBehaviour that defines FixedUpdate costs a native-to-managed transition per instance
    ///      per physics step; N characters x ~4 components collapse into one.
    ///
    /// The driver object is created at runtime and lives in DontDestroyOnLoad. Editor tests never go
    /// through it — they call each component's Tick directly, which is why every Tick stayed public.
    /// </summary>
    [DefaultExecutionOrder(DriverOrder)]
    [DisallowMultipleComponent]
    public sealed class CharacterTickSystem : MonoBehaviour
    {
        /// <summary>Ahead of every other MonoBehaviour in the project, where the earliest character
        /// component (the combat commander, -110) used to sit.</summary>
        public const int DriverOrder = -200;

        /// <summary>Decides what the character does this tick (HumanCombatAgent).</summary>
        public const int OrderCommand = -110;
        /// <summary>A debug override, deliberately between the command and the pose (HumanAimDebugger).</summary>
        public const int OrderDebugOverride = -105;
        /// <summary>Writes the RagdollPose the body consumes on this same tick (HumanWeaponAim, ZombieChaseAgent).</summary>
        public const int OrderPose = -100;
        /// <summary>The body itself, consuming that pose (Ragdoll).</summary>
        public const int OrderBody = 0;
        /// <summary>Reads the body after it has been driven: contacts, worn equipment, the held weapon.</summary>
        public const int OrderAfterBody = 10;

        private readonly struct Entry
        {
            public readonly ICharacterTick Target;
            public readonly MonoBehaviour Owner;
            public readonly int Order;

            public Entry(ICharacterTick target, MonoBehaviour owner, int order)
            {
                this.Target = target;
                this.Owner = owner;
                this.Order = order;
            }
        }

        private static readonly List<Entry> s_entries = new List<Entry>(64);
        private static readonly List<Entry> s_pending = new List<Entry>(8);
        private static CharacterTickSystem s_driver;
        private static bool s_isTicking;
        private static bool s_hasHoles;

        /// <summary>True while <see cref="Tick"/> is walking the entries. A per-step cache (the target
        /// snapshot in ZombieTargeting) only trusts itself inside a tick, and falls back to a live read
        /// when an editor test drives a component's Tick directly.</summary>
        public static bool IsTicking => s_isTicking;

        /// <summary>Advances once per <see cref="Tick"/>, so a per-step cache can tell a new physics step
        /// from the one it was built in.</summary>
        public static int StepIndex { get; private set; }

        public static void Register<T>(T component) where T : MonoBehaviour, ICharacterTick
        {
            if (!component) return;
            Entry entry = new Entry(component, component, component.TickOrder);
            // Registering from inside a tick — an infection spawning a zombie does exactly that — must not
            // reorder the list being walked, so the entry joins on the next tick instead.
            if (s_isTicking) s_pending.Add(entry);
            else Insert(entry);
        }

        public static void Unregister(ICharacterTick component)
        {
            for (int i = 0; i < s_entries.Count; i++)
            {
                if (s_entries[i].Target != component) continue;
                // Cleared rather than removed: Unregister runs from OnDisable, which a tick can trigger,
                // and removing would shift every entry the walk has not reached yet.
                s_entries[i] = default;
                s_hasHoles = true;
                return;
            }
            for (int i = s_pending.Count - 1; i >= 0; i--)
            {
                if (s_pending[i].Target == component) s_pending.RemoveAt(i);
            }
        }

        private void FixedUpdate() => Tick(Time.fixedDeltaTime);

        /// <summary>One pass over every registered component, lowest TickOrder first. Public and static so
        /// editor tooling can drive a whole scene the way play mode does.</summary>
        public static void Tick(float deltaTime)
        {
            if (s_hasHoles) Compact();
            for (int i = 0; i < s_pending.Count; i++)
            {
                Insert(s_pending[i]);
            }
            s_pending.Clear();

            StepIndex++;
            s_isTicking = true;
            try
            {
                for (int i = 0; i < s_entries.Count; i++)
                {
                    Entry entry = s_entries[i];
                    // A tick can destroy a character — infection converts one — so skip both the hole its
                    // Unregister left behind and an object destroyed without one.
                    if (entry.Target == null || !entry.Owner) continue;
                    entry.Target.Tick(deltaTime);
                }
            }
            finally
            {
                s_isTicking = false;
            }
        }

        /// <summary>Inserts ahead of the first entry that ticks later, so components sharing a TickOrder keep
        /// the order they registered in.</summary>
        private static void Insert(Entry entry)
        {
            for (int i = 0; i < s_entries.Count; i++)
            {
                if (s_entries[i].Target == null || s_entries[i].Order <= entry.Order) continue;
                s_entries.Insert(i, entry);
                return;
            }
            s_entries.Add(entry);
        }

        private static void Compact()
        {
            for (int i = s_entries.Count - 1; i >= 0; i--)
            {
                Entry entry = s_entries[i];
                if (entry.Target == null || !entry.Owner) s_entries.RemoveAt(i);
            }
            s_hasHoles = false;
        }

        /// <summary>Drops stale registrations when domain reload is disabled in Enter Play Mode options.</summary>
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            s_entries.Clear();
            s_pending.Clear();
            s_driver = null;
            s_isTicking = false;
            s_hasHoles = false;
            StepIndex = 0;
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
        private static void CreateDriver()
        {
            if (s_driver) return;
            GameObject go = new GameObject(nameof(CharacterTickSystem));
            s_driver = go.AddComponent<CharacterTickSystem>();
            DontDestroyOnLoad(go);
        }
    }
}
