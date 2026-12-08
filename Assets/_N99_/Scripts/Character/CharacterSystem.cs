using System.Collections.Generic;
using Sandbox.Ragdoll;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace Sandbox.Character
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// A behaviour component that has to start over when its character is spawned. Every implementer
    /// already had an idempotent <c>Initialize()</c> for the editor tests, which run without Awake; the
    /// interface only tells <see cref="CharacterSystem"/> which components to call it on, so a pooled body
    /// comes back in the state a freshly instantiated one would be in.
    /// </summary>
    public interface ICharacterSpawnReset
    {
        void Initialize();
    }

    /// <summary>
    /// A component holding something that belongs to another system and must be handed back to the world before
    /// its character is released — the way <see cref="EquipmentBody.ReleaseAll"/> drops worn gear. Lets
    /// <see cref="CharacterSystem"/> ask for that without depending on the systems that own those objects.
    /// </summary>
    public interface ICharacterReleaseHandler
    {
        void OnCharacterReleasing();
    }

    /// <summary>
    /// The one place characters are spawned and let go of, and the pool behind both — the
    /// <c>CharacterSystem</c> that <c>Palette/DEBT.md</c> item 7 left for later, taking over
    /// <see cref="CharacterHandle.Despawn"/>'s body exactly as that item described, with neither the
    /// palette nor the eraser changing.
    ///
    /// Pooling a ragdoll is not pooling a bullet: the body comes back in whatever pose it was let go in,
    /// carrying its own health, facing, draw order and grab counts. <see cref="Spawn"/> therefore restores
    /// the authored rest pose recorded when the instance was built, then re-runs every component's
    /// Initialize, which is the same reset the editor tests have always driven by hand.
    ///
    /// A body is only reusable while it is still whole. <see cref="CharacterHandle.CanRecycle"/> decides
    /// that, and <see cref="Release"/> destroys anything it rejects, so this is a pool for the common
    /// cases — an erased character, a human converted without ever being hit — and the old path for the
    /// rest. See the Known limitations in this feature's notes before widening it.
    ///
    /// Static rather than a scene service because <see cref="CharacterConverter"/>, which is itself static
    /// and runs from a physics tick deep inside CharacterHealth, is one of the two callers; a MonoBehaviour
    /// would have to be found or injected from there. The pools hold real GameObjects, so they are cleared
    /// when the scene that holds them unloads.
    /// </summary>
    public static class CharacterSystem
    {
        /// <summary>Instances kept per prefab. Past this, a released body is destroyed rather than stored —
        /// a pool that grows without a ceiling is a leak with extra steps.</summary>
        private const int MaxPooledPerPrefab = 32;

        private static readonly Dictionary<CharacterHandle, ObjectPool<CharacterHandle>> s_pools = new Dictionary<CharacterHandle, ObjectPool<CharacterHandle>>();
        /// <summary>Instances currently sitting in a pool. Guards against a second Release on a body already
        /// returned, which is exactly what collectionCheck throws on.</summary>
        private static readonly HashSet<CharacterHandle> s_pooled = new HashSet<CharacterHandle>();
        private static bool s_sceneHookInstalled;

        /// <summary>Total instances handed out. Diagnostics / tests only.</summary>
        public static int SpawnCount { get; private set; }
        /// <summary>How many of those came back from a pool rather than being built. Diagnostics / tests only.</summary>
        public static int ReuseCount { get; private set; }
        /// <summary>Bodies returned to a pool. Diagnostics / tests only.</summary>
        public static int RecycleCount { get; private set; }

        /// <summary>
        /// A character of <paramref name="prefab"/> at <paramref name="position"/>, reused from the pool when
        /// one is waiting. The body is posed and reset while still inactive, so it never shows for a frame in
        /// the pose it was let go in; the caller still owns draw order and spawn torque, exactly as it did
        /// when it called Instantiate itself.
        /// </summary>
        public static CharacterHandle Spawn(CharacterHandle prefab, Vector2 position, Quaternion rotation, Transform parent = null)
        {
            if (!prefab) return null;

            ObjectPool<CharacterHandle> pool = GetOrCreatePool(prefab);
            CharacterHandle instance;
            int before = pool.CountInactive;
            // A scene reload destroys pooled instances without telling the pool, so keep pulling until a live
            // one comes out. An empty pool builds a fresh instance, so this always ends.
            do
            {
                instance = pool.Get();
            }
            while (!instance);

            instance.PrepareForSpawn(position, rotation, parent);
            instance.gameObject.SetActive(true);
            instance.RestoreJoints();
            ResetComponents(instance);

            SpawnCount++;
            if (before > 0) ReuseCount++;
            return instance;
        }

        /// <summary>
        /// Lets go of a character: back to its pool when the body is still whole, destroyed otherwise. The
        /// single exit for every character in the project — the palette's eraser and the conversion that
        /// replaces a human both land here. Returns true when it was pooled.
        /// </summary>
        public static bool Release(GameObject character)
        {
            if (!character) return false;
            _Project.Scripts.World.PlacedObjects.Unregister(character);
            // The player lets go first, whatever the exit (erase, reset, corpse fade, conversion): tearing a held body
            // down strands its drag proxy. Before the gear drops, so a grab on a held weapon (parented in the hand)
            // ends too.
            Sandbox.Interaction.DragController.ReleaseGrabsOnAll(character.transform);

            // Worn equipment survives its wearer (reference: SandboxDeletion calls ReleaseFrom before
            // deleting), and a pooled body must not take a helmet down with it either.
            // Same for a held weapon: parented into the body, it made CanRecycle refuse the character and was then
            // left deactivated inside it — out of the world and out of its own pool.
            _Project.Scripts.Rope.RopeLink.OnBodyReleased(character);
            Sandbox.Equipment.EquipmentBody.ReleaseAll(character);
            _Project.Scripts.Weapon.WeaponBody.ReleaseAll(character);
            foreach (ICharacterReleaseHandler handler in character.GetComponents<ICharacterReleaseHandler>())
            {
                handler.OnCharacterReleasing();
            }

            // After the handlers, which may still read the life, and before the pool or the destroy, so a body
            // that is not alive never reads a life id (Missions TECHSPEC.md §3.1, M9).

            CharacterHandle handle = character.GetComponent<CharacterHandle>();
            if (handle && handle.Prefab && !s_pooled.Contains(handle) && handle.CanRecycle()
                && s_pools.TryGetValue(handle.Prefab, out ObjectPool<CharacterHandle> pool))
            {
                pool.Release(handle);
                RecycleCount++;
                return true;
            }

            // Out of physics IMMEDIATELY, before the destroy that Unity defers to the end of the frame: a
            // converted human is lying exactly where the new zombie just spawned, and two overlapping
            // skeletons push each other apart given even one physics step.
            character.SetActive(false);
            if (Application.isPlaying) Object.Destroy(character);
            else Object.DestroyImmediate(character);
            return false;
        }

        /// <summary>Destroys every pooled instance and forgets every pool. Runs when a scene unloads, since
        /// the instances live in it, and is the teardown hook for editor tooling that must not leave a pooled
        /// body behind in the open scene.</summary>
        public static void Clear()
        {
            foreach (ObjectPool<CharacterHandle> pool in s_pools.Values)
            {
                pool.Clear();
            }
            s_pools.Clear();
            s_pooled.Clear();
        }

        private static ObjectPool<CharacterHandle> GetOrCreatePool(CharacterHandle prefab)
        {
            if (s_pools.TryGetValue(prefab, out ObjectPool<CharacterHandle> pool)) return pool;

            InstallSceneHook();
            pool = new ObjectPool<CharacterHandle>(
                () => CreateInstance(prefab), OnGetInstance, OnReleaseInstance, OnDestroyInstance,
                collectionCheck: true, defaultCapacity: 4, maxSize: MaxPooledPerPrefab);
            s_pools[prefab] = pool;
            return pool;
        }

        private static CharacterHandle CreateInstance(CharacterHandle prefab)
        {
            CharacterHandle instance = Object.Instantiate(prefab);
            instance.name = prefab.name;
            // Before anything has had a chance to move it, so the rest pose is the prefab's own.
            instance.Bind(prefab);
            instance.gameObject.SetActive(false);
            return instance;
        }

        // Deliberately does not activate: Spawn poses and resets first, so a reused body never shows for a
        // frame in the pose it was let go in.
        private static void OnGetInstance(CharacterHandle instance) => s_pooled.Remove(instance);

        private static void OnReleaseInstance(CharacterHandle instance)
        {
            s_pooled.Add(instance);
            instance.gameObject.SetActive(false);
        }

        private static void OnDestroyInstance(CharacterHandle instance)
        {
            if (!instance) return;
            s_pooled.Remove(instance);
            if (Application.isPlaying) Object.Destroy(instance.gameObject);
            else Object.DestroyImmediate(instance.gameObject);
        }

        /// <summary>
        /// Puts the body back into the state a freshly instantiated one is in. Awake runs once per instance,
        /// never again on reuse, so every Initialize the prefab would have run at birth is driven from here —
        /// the same list the editor tests drive by hand, plus the state no Initialize owns: the limp flag, the
        /// pose, the facing, and grab counts left raised by a drag that was still on when the body was let go.
        /// </summary>
        private static void ResetComponents(CharacterHandle instance)
        {
            instance.ResetForSpawn();

            if (instance.TryGetComponent(out Ragdoll ragdoll))
            {
                ragdoll.Initialize();
                ragdoll.SetLimp(false);
                ragdoll.Apply(RagdollPose.Stand);
                CharacterMirror.Apply(ragdoll, false);
                ReleaseGrabs(ragdoll);
            }

            foreach (ICharacterSpawnReset reset in instance.GetComponents<ICharacterSpawnReset>())
            {
                reset.Initialize();
            }
        }

        /// <summary>A body let go of mid-drag comes back with its grab count still raised. DragHandle drops an
        /// inactive target by itself (DragHandle.Alive), but the count on the part is ours to clear.</summary>
        private static void ReleaseGrabs(Ragdoll ragdoll)
        {
            IReadOnlyList<RagdollPart> parts = ragdoll.Parts;
            for (int i = 0; i < parts.Count; i++)
            {
                RagdollPart part = parts[i];
                while (part && part.IsGrabbed)
                {
                    part.EndGrab();
                }
            }
        }

        private static void InstallSceneHook()
        {
            if (s_sceneHookInstalled) return;
            s_sceneHookInstalled = true;
            // Subtracted first: with domain reload disabled the delegate outlives the flag below.
            SceneManager.sceneUnloaded -= OnSceneUnloaded;
            SceneManager.sceneUnloaded += OnSceneUnloaded;
        }

        private static void OnSceneUnloaded(Scene scene) => Clear();

        /// <summary>Drops pools that outlived their instances when domain reload is disabled in Enter Play
        /// Mode options. The instances themselves are already gone with the old scene.</summary>
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            s_pools.Clear();
            s_pooled.Clear();
            s_sceneHookInstalled = false;
            SpawnCount = 0;
            ReuseCount = 0;
            RecycleCount = 0;
        }
    }
}
