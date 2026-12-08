using System.Collections.Generic;
using Sandbox.Character;
using UnityEngine;

namespace _Project.Scripts.Ricochet
{
    using _Project.Scripts.Weapon;

    /// <summary>
    /// Pools and steps every live Ricochet Gun round on the physics tick. Created on demand by the first shot (like
    /// <see cref="WeaponSystem"/>), so the scene needs no extra object.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class RicochetSystem : MonoBehaviour
    {
        private static RicochetSystem s_instance;

        private readonly Dictionary<RicochetRound, ObjectPool<RicochetRound>> _pools = new Dictionary<RicochetRound, ObjectPool<RicochetRound>>();
        private readonly List<RicochetRound> _live = new List<RicochetRound>(16);

        /// <summary>Rounds fired since load (play checks).</summary>
        public static int RoundsFired { get; private set; }

        public int LiveCount => this._live.Count;

        public static RicochetSystem Instance
        {
            get
            {
                if (s_instance || !Application.isPlaying) return s_instance;
                s_instance = new GameObject("RicochetSystem").AddComponent<RicochetSystem>();
                return s_instance;
            }
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            s_instance = null;
            RoundsFired = 0;
        }

        private void Awake()
        {
            if (s_instance && s_instance != this)
            {
                Destroy(this);
                return;
            }
            s_instance = this;
        }

        private void OnDestroy()
        {
            if (s_instance == this) s_instance = null;
        }

        internal void Fire(RicochetRound prefab, RangedShot shot, float speed, float lifetime, float minOffset, float maxOffset)
        {
            ObjectPool<RicochetRound> pool;
            if (!this._pools.TryGetValue(prefab, out pool))
            {
                RicochetRound key = prefab;
                pool = new ObjectPool<RicochetRound>(
                    () => this.Create(key),
                    r => { },
                    r => r.gameObject.SetActive(false),
                    r => { if (r) Destroy(r.gameObject); },
                    false, 8, 32);
                this._pools.Add(prefab, pool);
            }

            RicochetRound round = pool.Get();
            round.Launch(shot.Origin, shot.Direction, speed, shot.Damage, shot.Manual, shot.Shooter, lifetime, minOffset, maxOffset);
            this._live.Add(round);
            RoundsFired++;
        }

        private RicochetRound Create(RicochetRound prefab)
        {
            RicochetRound round = Instantiate(prefab, this.transform);
            round.SourcePrefab = prefab;
            round.gameObject.SetActive(false);
            return round;
        }

        private void FixedUpdate()
        {
            float dt = Time.fixedDeltaTime;
            for (int i = this._live.Count - 1; i >= 0; i--)
            {
                RicochetRound round = this._live[i];
                if (round && round.Step(dt)) continue;
                this._live.RemoveAt(i);
                if (!round) continue;
                ObjectPool<RicochetRound> pool;
                if (round.SourcePrefab && this._pools.TryGetValue(round.SourcePrefab, out pool)) pool.Release(round);
                else Destroy(round.gameObject);
            }
        }
    }
}
