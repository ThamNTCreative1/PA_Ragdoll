using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Combat
{
    /// <summary>
    /// One blood splash per hit (source VFX_Blood_01, Legacy particle materials). A scene object built by
    /// N99SceneBuilder holds the prefab; <see cref="Spawn"/> reuses a small ring of instances, each switched off
    /// once its particles have played out, so a shotgun volley never instantiates. Without that scene object
    /// (editor tests) Spawn does nothing.
    /// </summary>
    [DisallowMultipleComponent]
    public class BloodFx : MonoBehaviour
    {
        /// <summary>Above every character group (CharacterSorting starts at 999 and climbs by 8 per spawn).</summary>
        public const int SortingOrder = 32000;

        [SerializeField] private GameObject prefab;
        [Tooltip("Instances kept; past this the oldest live splash is restarted at the new point.")]
        [SerializeField] private int capacity = 12;
        [Tooltip("Seconds an instance stays on before it is switched off and reused.")]
        [SerializeField] private float lifetime = 1.5f;

        private static BloodFx s_instance;

        private readonly List<GameObject> _items = new List<GameObject>();
        private readonly List<float> _offAt = new List<float>();
        private int _next;

        /// <summary>Number of splashes started. Diagnostics / tests only.</summary>
        public static int SpawnCount { get; private set; }

        public void Configure(GameObject bloodPrefab) => this.prefab = bloodPrefab;

        private void OnEnable() => s_instance = this;

        private void OnDisable()
        {
            if (s_instance == this) s_instance = null;
        }

        /// <summary>A splash at <paramref name="point"/>, facing along <paramref name="direction"/> when it has one.</summary>
        public static void Spawn(Vector2 point, Vector2 direction)
        {
            if (!s_instance || !s_instance.prefab) return;
            s_instance.Play(point, direction);
        }

        private void Play(Vector2 point, Vector2 direction)
        {
            GameObject go = this.Take();
            if (!go) return;

            go.transform.position = new Vector3(point.x, point.y, 0f);
            // The splash is authored spraying to the right; mirror it for a hit pushing to the left.
            Vector3 scale = go.transform.localScale;
            scale.x = Mathf.Abs(scale.x) * (direction.x < 0f ? -1f : 1f);
            go.transform.localScale = scale;

            go.SetActive(false);
            go.SetActive(true);
            ParticleSystem ps = go.GetComponent<ParticleSystem>();
            if (ps)
            {
                // Luna has no ParticleSystem.Clear(bool): clear the root and every child system one by one.
                ParticleSystem[] all = go.GetComponentsInChildren<ParticleSystem>(true);
                for (int i = 0; i < all.Length; i++) all[i].Clear();
                ps.Play(true);
            }
            SpawnCount++;
        }

        private GameObject Take()
        {
            float now = Time.time;
            for (int i = 0; i < this._items.Count; i++)
            {
                if (this._items[i] && !this._items[i].activeSelf)
                {
                    this._offAt[i] = now + this.lifetime;
                    return this._items[i];
                }
            }

            if (this._items.Count < this.capacity)
            {
                GameObject go = this.NewItem();
                this._items.Add(go);
                this._offAt.Add(now + this.lifetime);
                return go;
            }

            // All busy: restart the next one in turn.
            this._next = (this._next + 1) % this._items.Count;
            GameObject reused = this._items[this._next];
            if (!reused)
            {
                reused = this.NewItem();
                this._items[this._next] = reused;
            }
            this._offAt[this._next] = now + this.lifetime;
            return reused;
        }

        private GameObject NewItem()
        {
            GameObject go = Instantiate(this.prefab, this.transform);
            foreach (ParticleSystemRenderer r in go.GetComponentsInChildren<ParticleSystemRenderer>(true))
                r.sortingOrder = SortingOrder;
            return go;
        }

        private void Update()
        {
            float now = Time.time;
            for (int i = 0; i < this._items.Count; i++)
            {
                GameObject go = this._items[i];
                if (go && go.activeSelf && now >= this._offAt[i]) go.SetActive(false);
            }
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            s_instance = null;
            SpawnCount = 0;
        }
    }
}
