using System.Collections.Generic;
using Sandbox.Character;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Weapon
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// The one driver of every weapon and bullet (source WeaponSystem, cut down): a tick list of the live weapons
    /// (<see cref="WeaponBody.Tick"/> once per FixedUpdate, <see cref="WeaponBody.LateTick"/> once per LateUpdate),
    /// one <see cref="ObjectPool{T}"/> of <see cref="BulletBody"/> per bullet prefab, the per-step bullet flight,
    /// and the enemy query the guns aim with. Created on demand by the first weapon that wakes up in play mode, so
    /// the scene needs no extra object.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class WeaponSystem : MonoBehaviour
    {
        private static WeaponSystem s_instance;
        private static readonly List<WeaponBody> s_weapons = new List<WeaponBody>(16);

        private readonly Dictionary<BulletBody, ObjectPool<BulletBody>> _pools = new Dictionary<BulletBody, ObjectPool<BulletBody>>();
        private readonly List<BulletBody> _live = new List<BulletBody>(32);
        private AudioSource _audio;
        private Transform _bulletRoot;

        /// <summary>Bullets fired since load (play checks).</summary>
        public static int BulletsFired { get; private set; }

        /// <summary>Bullets that hit a body part since load (play checks).</summary>
        public static int PartHits { get; internal set; }

        public static int LiveBulletCount => s_instance ? s_instance._live.Count : 0;

        public static IReadOnlyList<WeaponBody> Weapons => s_weapons;

        /// <summary>The scene's system; created the first time anything asks for it in play mode.</summary>
        public static WeaponSystem Instance
        {
            get
            {
                if (s_instance || !Application.isPlaying) return s_instance;
                s_instance = new GameObject("WeaponSystem").AddComponent<WeaponSystem>();
                return s_instance;
            }
        }

        public static void Register(WeaponBody weapon)
        {
            if (!weapon || s_weapons.Contains(weapon)) return;
            s_weapons.Add(weapon);
            if (Application.isPlaying && !s_instance) { WeaponSystem unused = Instance; }
        }

        public static void Unregister(WeaponBody weapon) => s_weapons.Remove(weapon);

        private void Awake()
        {
            if (s_instance && s_instance != this)
            {
                Destroy(this);
                return;
            }
            s_instance = this;
            this._audio = this.gameObject.AddComponent<AudioSource>();
            this._audio.playOnAwake = false;
            this._audio.spatialBlend = 0f;
            this._bulletRoot = new GameObject("Bullets").transform;
            this._bulletRoot.SetParent(this.transform, false);
        }

        private void OnDestroy()
        {
            if (s_instance == this) s_instance = null;
        }

        private void FixedUpdate()
        {
            float dt = Time.fixedDeltaTime;
            float now = Time.fixedTime;
            // Indexed and tolerant of removals: a tick may release a weapon (holder died) or fire.
            for (int i = s_weapons.Count - 1; i >= 0; i--)
            {
                if (i >= s_weapons.Count) continue;
                WeaponBody weapon = s_weapons[i];
                if (!weapon)
                {
                    s_weapons.RemoveAt(i);
                    continue;
                }
                weapon.Tick(now, dt);
            }

            for (int i = this._live.Count - 1; i >= 0; i--)
            {
                BulletBody bullet = this._live[i];
                if (bullet && bullet.Step(dt)) continue;
                this._live.RemoveAt(i);
                if (bullet) this.Recycle(bullet);
            }
        }

        private void LateUpdate()
        {
            for (int i = s_weapons.Count - 1; i >= 0; i--)
            {
                if (i >= s_weapons.Count) continue;
                WeaponBody weapon = s_weapons[i];
                if (weapon) weapon.LateTick();
            }
        }

        // ------------------------------------------------------------------ bullets

        /// <summary>Takes a bullet of <paramref name="prefab"/> from its pool and launches it.</summary>
        public BulletBody FireBullet(BulletBody prefab, Vector2 origin, Vector2 direction, float damage, bool manual, WeaponBody shooter)
        {
            if (!prefab) return null;
            ObjectPool<BulletBody> pool;
            if (!this._pools.TryGetValue(prefab, out pool))
            {
                BulletBody key = prefab;
                pool = new ObjectPool<BulletBody>(
                    () => this.CreateBullet(key),
                    b => b.gameObject.SetActive(true),
                    b => b.gameObject.SetActive(false),
                    b => { if (b) Destroy(b.gameObject); },
                    false, 16, 64);
                this._pools.Add(prefab, pool);
            }

            BulletBody bullet = pool.Get();
            bullet.Launch(origin, direction, damage, manual, shooter);
            this._live.Add(bullet);
            BulletsFired++;
            return bullet;
        }

        private BulletBody CreateBullet(BulletBody prefab)
        {
            BulletBody bullet = Instantiate(prefab, this._bulletRoot);
            bullet.SourcePrefab = prefab;
            return bullet;
        }

        private void Recycle(BulletBody bullet)
        {
            ObjectPool<BulletBody> pool;
            if (bullet.SourcePrefab && this._pools.TryGetValue(bullet.SourcePrefab, out pool)) pool.Release(bullet);
            else Destroy(bullet.gameObject);
        }

        // ------------------------------------------------------------------ audio

        public void PlayClip(AudioClip[] clips, float volume)
        {
            if (clips == null || clips.Length == 0 || !this._audio) return;
            AudioClip clip = clips[Random.Range(0, clips.Length)];
            if (clip) this._audio.PlayOneShot(clip, volume);
        }

        // ------------------------------------------------------------------ layers and targets

        private static int s_ragdollLayer = -2, s_enemyLayer, s_monsterLayer, s_tileLayer, s_bombLayer, s_weaponLayer, s_worldLayer;

        private static void EnsureLayers()
        {
            if (s_ragdollLayer != -2) return;
            s_ragdollLayer = LayerMask.NameToLayer("RagdollPart");
            s_enemyLayer = LayerMask.NameToLayer("EnemyPart");
            s_monsterLayer = LayerMask.NameToLayer("MonsterPart");
            s_tileLayer = LayerMask.NameToLayer("Tile");
            s_bombLayer = LayerMask.NameToLayer("Bomb");
            s_weaponLayer = LayerMask.NameToLayer("Weapon");
            s_worldLayer = LayerMask.NameToLayer("World");
        }

        private static int Bit(int layer) => layer >= 0 ? 1 << layer : 0;

        public static int RagdollLayer { get { EnsureLayers(); return s_ragdollLayer; } }
        public static int TileLayer { get { EnsureLayers(); return s_tileLayer; } }
        public static int WeaponLayer { get { EnsureLayers(); return s_weaponLayer; } }
        public static int WorldLayer { get { EnsureLayers(); return s_worldLayer; } }

        /// <summary>Zombie and monster part layers: what a human's weapons hunt.</summary>
        public static int EnemyMask { get { EnsureLayers(); return Bit(s_enemyLayer) | Bit(s_monsterLayer); } }

        public static int TileMask { get { EnsureLayers(); return Bit(s_tileLayer); } }

        public static bool IsEnemyLayer(int layer)
        {
            EnsureLayers();
            return layer >= 0 && (layer == s_enemyLayer || layer == s_monsterLayer);
        }

        /// <summary>
        /// What a bullet's ray looks at: enemies, tiles / the level frame, bombs and the Default layer (props, loose
        /// weapons) always; humans only for a shot the player fired (source CanHurt: a human's auto-fire passes
        /// through humans, its holder included). Which of those hits actually stops the bullet is
        /// <see cref="BulletBody"/>'s walk over every hit (weapons, dead and severed parts are passed through).
        /// </summary>
        public static int BulletMask(bool manual)
        {
            EnsureLayers();
            int mask = EnemyMask | Bit(s_tileLayer) | Bit(s_bombLayer) | Bit(s_worldLayer) | Bit(0);
            if (manual) mask |= Bit(s_ragdollLayer);
            return mask;
        }

        /// <summary>
        /// Source CanBeHit (BulletImpactResolver.TryHit / MeleeWeapon): a part attached to a living body with hp left.
        /// A severed part (no owner), a part of a dead body, a 0-hp part or gear lets a bullet through and takes no
        /// melee hit.
        /// </summary>
        public static bool IsHittablePart(RagdollPart part)
        {
            if (!part || part.Kind == PartKind.Gear || !part.Owner || part.Owner.Torso == null) return false;
            if (!IsAlive(part.Owner)) return false;
            PartHealth health = part.GetComponent<PartHealth>();
            return !health || health.Hp > 0f;
        }

        /// <summary>Where a weapon aims on a body: the head (source aims at the zombie's head), else the torso.</summary>
        public static Vector2 AimPoint(Ragdoll ragdoll)
        {
            RagdollPart head = ragdoll.Head;
            if (head && head.Rigidbody) return head.Rigidbody.position;
            return ragdoll.TorsoRigidbody2D ? ragdoll.TorsoRigidbody2D.position : (Vector2)ragdoll.transform.position;
        }

        public static bool IsAlive(Ragdoll ragdoll)
        {
            if (!ragdoll || !ragdoll.Torso) return false;
            CharacterLife life = ragdoll.Life;
            return !life || !life.IsDead;
        }

        /// <summary>
        /// The nearest living enemy whose aim point is within <paramref name="range"/> of <paramref name="from"/>
        /// and not hidden behind tiles. Enemies of a human (<paramref name="forHuman"/>) are the bodies on the
        /// EnemyPart (zombies) and MonsterPart (monsters) layers; enemies of a zombie / monster are humans. Read
        /// from the torso's layer, so any future body on those layers is found without a change here.
        /// </summary>
        public static Ragdoll NearestEnemy(Vector2 from, float range, bool forHuman)
        {
            EnsureLayers();
            Ragdoll best = null;
            float bestSq = range * range;
            int tiles = TileMask;
            for (int i = 0; i < Ragdoll.ActiveCount; i++)
            {
                Ragdoll r = Ragdoll.ActiveAt(i);
                if (!r || !r.Torso) continue;
                int layer = r.Torso.gameObject.layer;
                bool enemy = forHuman ? IsEnemyLayer(layer) : layer == s_ragdollLayer;
                if (!enemy || !IsAlive(r)) continue;

                Vector2 point = AimPoint(r);
                Vector2 d = point - from;
                float sq = d.sqrMagnitude;
                if (sq > bestSq) continue;
                if (sq > 1e-6f && tiles != 0)
                {
                    float dist = Mathf.Sqrt(sq);
                    RaycastHit2D block = Physics2D.Raycast(from, d / dist, dist, tiles);
                    if (block.collider) continue;
                }
                best = r;
                bestSq = sq;
            }
            return best;
        }

        /// <summary>
        /// Where a human's weapon aims: the nearest living enemy (<see cref="NearestEnemy"/>), or a hostile monster
        /// whose head is nearer (source HumanCombatAgent.FindTargetHead: the monster wins a tie), both in clear line of
        /// tiles. <paramref name="ragdoll"/> is the enemy ragdoll, null when a monster is the target.
        /// </summary>
        public static bool TryNearestEnemyPoint(Vector2 from, float range, out Vector2 point, out Ragdoll ragdoll)
        {
            Sandbox.Monster.MonsterBrain monster;
            Rigidbody2D head;
            return SearchEnemyPoint(from, range, out point, out ragdoll, out monster, out head);
        }

        private static bool SearchEnemyPoint(Vector2 from, float range, out Vector2 point, out Ragdoll ragdoll,
                                             out Sandbox.Monster.MonsterBrain monster, out Rigidbody2D head)
        {
            ragdoll = NearestEnemy(from, range, true);
            point = ragdoll ? AimPoint(ragdoll) : from;
            float monsterRange = ragdoll ? Vector2.Distance(from, point) : range;
            monster = Sandbox.Monster.MonsterTargeting.FindNearestHostile(from, monsterRange, TileMask, out head);
            if (monster && head)
            {
                ragdoll = null;
                point = head.position;
                return true;
            }
            monster = null;
            head = null;
            return ragdoll;
        }

        /// <summary>
        /// <see cref="TryNearestEnemyPoint(Vector2, float, out Vector2, out Ragdoll)"/> searched only every
        /// <see cref="EnemyTargetCache.SearchInterval"/> physics steps per weapon: in between, the last target's
        /// current aim point is used while it is still alive, active and in range (a target that died / despawned /
        /// left range forces a new search at once).
        /// </summary>
        public static bool TryNearestEnemyPoint(Vector2 from, float range, EnemyTargetCache cache, out Vector2 point, out Ragdoll ragdoll)
        {
            if (cache == null) return TryNearestEnemyPoint(from, range, out point, out ragdoll);
            if (cache.StepsLeft > 0)
            {
                cache.StepsLeft--;
                if (!cache.HasTarget)
                {
                    // Nothing was found at the last search: wait for the next one.
                    point = from;
                    ragdoll = null;
                    return false;
                }
                if (cache.TryCurrent(from, range, out point, out ragdoll)) return true;
                // The cached target died, despawned or left range: search now.
            }

            Sandbox.Monster.MonsterBrain monster;
            Rigidbody2D head;
            bool found = SearchEnemyPoint(from, range, out point, out ragdoll, out monster, out head);
            cache.Store(ragdoll, monster, head);
            return found;
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            s_instance = null;
            s_weapons.Clear();
            s_ragdollLayer = -2;
            BulletsFired = 0;
            PartHits = 0;
        }
    }

    /// <summary>One weapon's last target between searches (see <see cref="WeaponSystem.TryNearestEnemyPoint(Vector2, float, EnemyTargetCache, out Vector2, out Ragdoll)"/>).</summary>
    public sealed class EnemyTargetCache
    {
        /// <summary>Physics steps between two full target searches.</summary>
        public const int SearchInterval = 4;

        internal int StepsLeft;
        private Ragdoll _ragdoll;
        private Sandbox.Monster.MonsterBrain _monster;
        private Rigidbody2D _head;

        internal bool HasTarget => this._ragdoll || this._head;

        /// <summary>Forces a search at the next query (weapon dropped / re-held).</summary>
        public void Clear()
        {
            this.StepsLeft = 0;
            this._ragdoll = null;
            this._monster = null;
            this._head = null;
        }

        internal void Store(Ragdoll ragdoll, Sandbox.Monster.MonsterBrain monster, Rigidbody2D head)
        {
            this.StepsLeft = SearchInterval - 1;
            this._ragdoll = ragdoll;
            this._monster = monster;
            this._head = head;
        }

        internal bool TryCurrent(Vector2 from, float range, out Vector2 point, out Ragdoll ragdoll)
        {
            float rangeSq = range * range;
            if (this._ragdoll)
            {
                if (this._ragdoll.gameObject.activeInHierarchy && WeaponSystem.IsAlive(this._ragdoll))
                {
                    point = WeaponSystem.AimPoint(this._ragdoll);
                    if ((point - from).sqrMagnitude <= rangeSq)
                    {
                        ragdoll = this._ragdoll;
                        return true;
                    }
                }
            }
            else if (this._monster && this._head)
            {
                if (this._monster.IsHostile && this._head.gameObject.activeInHierarchy)
                {
                    point = this._head.position;
                    if ((point - from).sqrMagnitude <= rangeSq)
                    {
                        ragdoll = null;
                        return true;
                    }
                }
            }

            point = from;
            ragdoll = null;
            this._ragdoll = null;
            this._monster = null;
            this._head = null;
            return false;
        }
    }
}
