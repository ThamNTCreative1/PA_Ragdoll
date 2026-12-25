using _Project.Scripts.Bomb;
using _Project.Scripts.Breakable;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Weapon
{
    /// <summary>
    /// A pooled bullet (source class name, script GUID and serialized fields, so the copied BulletPistol prefab keeps
    /// its speed / lifetime). It flies in a straight line at constant speed with its rigidbody switched off: each
    /// FixedUpdate <see cref="WeaponSystem"/> calls <see cref="Step"/>, which casts <c>Physics2D.RaycastAll</c> from
    /// the previous position to the new one (replacing the source's sampled overlap scan, Luna-safe) and walks the
    /// hits nearest first until one consumes the bullet (<see cref="TryHit"/>, source BulletImpactResolver.TryHit):
    ///   - a living body part: push (source HitImpulse) + <see cref="Damage.Hit"/> with <see cref="DamageKind.Bullet"/>;
    ///     a severed / dead / 0-hp part is passed through;
    ///   - a tile or the level frame: gone;
    ///   - a bomb: it is set off (<see cref="BombBody.Chain"/>, source bullet damage starts a bomb);
    ///   - an intact breakable prop: pushed and broken;
    ///   - weapons (the firing gun included) and anything else: passed through.
    /// A special bullet type (Ice Gun, ...) adds a <see cref="BulletHitBehaviour"/> on its prefab, which sees every
    /// hit first and may replace the default damage.
    /// </summary>
    [DisallowMultipleComponent]
    public class BulletBody : MonoBehaviour
    {
        [Tooltip("Flight speed (u/s). Source: 2500 px/s = 25 u/s.")]
        [SerializeField, Min(0f)] private float speed = 25f;

        [Tooltip("Seconds a bullet that hits nothing lives before returning to the pool.")]
        [SerializeField, Min(0.01f)] private float lifetimeSeconds = 3f;

        [Tooltip("Distance from the origin to the bullet's tip along its flight.")]
        [SerializeField, Min(0f)] private float tipOffset;

        [SerializeField] private Rigidbody2D body;
        [SerializeField] private Collider2D bulletCollider;
        [SerializeField] private SpriteRenderer bulletRenderer;

        [Tooltip("Optional per-bullet-type hit hook (the Ice Gun's shard). Found on this object when left empty.")]
        [SerializeField] private BulletHitBehaviour hitBehaviour;

        private TrailRenderer[] _trails;
        private bool _initialized;
        private float _life;
        private Vector2 _position;
        private int _mask;

        public float Speed => this.speed;
        public float TipOffset => this.tipOffset;
        public float Damage { get; private set; }
        public bool Manual { get; private set; }
        public Vector2 Direction { get; private set; }
        public Vector2 Position => this._position;
        public WeaponBody Shooter { get; private set; }
        public BulletHitBehaviour HitBehaviour { get { this.EnsureInitialized(); return this.hitBehaviour; } }

        /// <summary>The prefab this instance was pooled from (WeaponSystem's pool key).</summary>
        public BulletBody SourcePrefab { get; internal set; }

        private void Awake() => this.EnsureInitialized();

        private void EnsureInitialized()
        {
            if (this._initialized) return;
            this._initialized = true;
            if (!this.body) this.body = this.GetComponent<Rigidbody2D>();
            if (!this.bulletCollider) this.bulletCollider = this.GetComponent<Collider2D>();
            if (!this.bulletRenderer) this.bulletRenderer = this.GetComponentInChildren<SpriteRenderer>();
            if (!this.hitBehaviour) this.hitBehaviour = this.GetComponent<BulletHitBehaviour>();
            this._trails = this.GetComponentsInChildren<TrailRenderer>(true);
            // Moved by hand along a raycast, never simulated: no contacts, no trigger callbacks, no solver cost.
            if (this.body) this.body.simulated = false;
        }

        /// <summary>Places the bullet at <paramref name="origin"/> and sends it along <paramref name="direction"/>.</summary>
        public void Launch(Vector2 origin, Vector2 direction, float damage, bool manual, WeaponBody shooter)
        {
            this.EnsureInitialized();
            this.Damage = damage;
            this.Manual = manual;
            this.Shooter = shooter;
            this.Direction = direction.sqrMagnitude > 1e-8f ? direction.normalized : Vector2.right;
            this._life = this.lifetimeSeconds;
            this._position = origin;
            this._mask = WeaponSystem.BulletMask(manual);

            float angle = Mathf.Atan2(this.Direction.y, this.Direction.x) * Mathf.Rad2Deg;
            this.transform.SetPositionAndRotation(new Vector3(origin.x, origin.y, 0f), Quaternion.Euler(0f, 0f, angle));
            // A pooled bullet still holds its last flight's trail points: clear after the move.
            for (int i = 0; i < this._trails.Length; i++)
            {
                if (this._trails[i]) this._trails[i].Clear();
            }
        }

        /// <summary>One flight step. False once the bullet hit something or ran out of life (back to the pool).</summary>
        public bool Step(float deltaTime)
        {
            this._life -= deltaTime;
            if (this._life <= 0f) return false;

            float distance = this.speed * deltaTime;
            // Every hit along this step, walked nearest first; the first one that consumes the bullet stops it
            // (source BulletImpactResolver: dead / severed parts, weapons and other things pass through).
            RaycastHit2D[] hits = s_hits;
            int count = Physics2D.RaycastNonAlloc(this._position, this.Direction, hits, distance, this._mask);
            SortByDistance(hits, count);
            for (int i = 0; i < count; i++)
            {
                Collider2D collider = hits[i].collider;
                if (!collider || !this.TryHit(collider, hits[i].point)) continue;
                this._position = hits[i].point;
                this.transform.position = new Vector3(this._position.x, this._position.y, 0f);
                return false;
            }

            this._position += this.Direction * distance;
            this.transform.position = new Vector3(this._position.x, this._position.y, 0f);
            return true;
        }

        // Shared hit buffer (one flight step at a time; read fully before the next query).
        private static readonly RaycastHit2D[] s_hits = new RaycastHit2D[64];

        // Insertion sort: a step crosses a handful of colliders at most, and the order Luna returns is not relied on.
        internal static void SortByDistance(RaycastHit2D[] hits) => SortByDistance(hits, hits.Length);

        /// <summary>Sorts the first <paramref name="count"/> hits nearest first (NonAlloc buffers).</summary>
        internal static void SortByDistance(RaycastHit2D[] hits, int count)
        {
            for (int i = 1; i < count; i++)
            {
                RaycastHit2D h = hits[i];
                int j = i - 1;
                while (j >= 0 && hits[j].distance > h.distance)
                {
                    hits[j + 1] = hits[j];
                    j--;
                }
                hits[j + 1] = h;
            }
        }

        /// <summary>What one collider on a round's path did to it (<see cref="ResolveHit"/>).</summary>
        internal enum HitOutcome
        {
            /// <summary>Not a target: the round flies on.</summary>
            PassThrough,

            /// <summary>A tile or the level frame: a bullet stops, a ricochet round bounces. Nothing was applied.</summary>
            Ground,

            /// <summary>A living body part or monster piece was pushed and damaged.</summary>
            Living,

            /// <summary>A bomb was set off or a prop was broken (or an immune prop stopped the round).</summary>
            Consumed,
        }

        /// <summary>Source TryHit for one collider on the path: true = the bullet is consumed here.</summary>
        private bool TryHit(Collider2D hit, Vector2 point)
        {
            BulletHitBehaviour behaviour = this.HitBehaviour;
            HitOutcome outcome = ResolveHit(hit, point, this.Direction, this.Damage, this.Shooter, behaviour, this);
            if (outcome == HitOutcome.Ground && behaviour) behaviour.OnGroundHit(this, point);
            return outcome != HitOutcome.PassThrough;
        }

        /// <summary>
        /// The shared hit rules of a round (<see cref="BulletBody"/> and the Ricochet Gun's round): ground (Tile / level
        /// frame) is reported, not applied; a hittable body part is pushed and damaged; a bomb is set off; an intact
        /// breakable prop is pushed (source impulse 3) and broken for <see cref="DamageKind.Bullet"/> (the source
        /// Projectile cause; an immune prop still stops the round). Triggers, weapons (the firing gun included),
        /// severed / dead / 0-hp parts, broken props and anything else pass through. <paramref name="behaviour"/> and
        /// <paramref name="bullet"/> are null for rounds without a per-type hit hook.
        /// </summary>
        internal static HitOutcome ResolveHit(Collider2D hit, Vector2 point, Vector2 flight, float damage,
                                              WeaponBody shooter, BulletHitBehaviour behaviour, BulletBody bullet)
        {
            if (hit.isTrigger) return HitOutcome.PassThrough;
            if (shooter && hit == shooter.Collider) return HitOutcome.PassThrough;
            if (hit.GetComponentInParent<WeaponBody>()) return HitOutcome.PassThrough;

            int layer = hit.gameObject.layer;
            if (layer == WeaponSystem.TileLayer || layer == WeaponSystem.WorldLayer) return HitOutcome.Ground;

            Rigidbody2D rb = hit.attachedRigidbody;
            RagdollPart part = rb ? rb.GetComponent<RagdollPart>() : null;
            if (part)
            {
                if (!WeaponSystem.IsHittablePart(part)) return HitOutcome.PassThrough;
                WeaponSystem.PartHits++;
                if (behaviour && behaviour.OnPartHit(bullet, part, point)) return HitOutcome.Living;
                HitPart(part, point, damage, flight);
                return HitOutcome.Living;
            }

            // Source BulletImpactResolver.TryHitMonster: a monster piece takes a bullet as a zombie part does; a dead or
            // severed piece lets the bullet through.
            Sandbox.Monster.MonsterPart piece = rb ? rb.GetComponent<Sandbox.Monster.MonsterPart>() : null;
            if (piece)
            {
                if (!Sandbox.Combat.Damage.IsHittable(piece)) return HitOutcome.PassThrough;
                WeaponSystem.PartHits++;
                if (behaviour && behaviour.OnMonsterHit(bullet, piece, point)) return HitOutcome.Living;
                HitMonster(piece, point, damage, flight);
                return HitOutcome.Living;
            }

            BombBody bomb = hit.GetComponentInParent<BombBody>();
            BreakableBody prop = bomb ? null : hit.GetComponentInParent<BreakableBody>();
            if (prop && prop.IsBroken) return HitOutcome.PassThrough;
            if (!bomb && !prop) return HitOutcome.PassThrough;

            if (behaviour && behaviour.OnOtherHit(bullet, hit, point)) return HitOutcome.Consumed;
            if (bomb)
            {
                bomb.Chain();
                return HitOutcome.Consumed;
            }

            PropHits++;
            Rigidbody2D propBody = rb;
            if (propBody && propBody.bodyType == RigidbodyType2D.Dynamic)
            {
                Vector2 d = propBody.position - point;
                if (d.sqrMagnitude > 1e-6f) propBody.AddForce(d.normalized * (3f * ReferenceScale.Impulse), ForceMode2D.Impulse);
            }
            prop.Break(Vector2.zero, DamageKind.Bullet);
            return HitOutcome.Consumed;
        }

        /// <summary>The ordinary round's hit on a monster piece: the same push (sized against the piece's hp) and damage.</summary>
        public static void HitMonster(Sandbox.Monster.MonsterPart piece, Vector2 point, float damage, Vector2 flight)
        {
            Sandbox.Monster.MonsterPartHealth health = piece.GetComponent<Sandbox.Monster.MonsterPartHealth>();
            float hp = health ? health.Health : 1f;
            Vector2 direction = piece.Body ? piece.Body.position - point : flight;
            direction = direction.sqrMagnitude > 1e-6f ? direction.normalized : flight;
            Vector2 impulse = direction * (WeaponRules.HitImpulse(damage, hp) * ReferenceScale.Impulse);
            Sandbox.Combat.Damage.Hit(piece, damage, point, impulse, DamageKind.Bullet);
        }

        /// <summary>Breakable props a bullet stopped on since load (play checks).</summary>
        public static int PropHits { get; private set; }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => PropHits = 0;

        /// <summary>The ordinary round's hit (source BulletImpactResolver.TryHit): a push of
        /// <see cref="WeaponRules.HitImpulse"/> away from the bullet, then the damage.</summary>
        public static void HitPart(RagdollPart part, Vector2 point, float damage, Vector2 flight)
        {
            PartHealth health = part.GetComponent<PartHealth>();
            float hp = health ? health.Hp : 1f;
            Vector2 direction = part.Rigidbody ? part.Rigidbody.position - point : flight;
            direction = direction.sqrMagnitude > 1e-6f ? direction.normalized : flight;
            Vector2 impulse = direction * (WeaponRules.HitImpulse(damage, hp) * ReferenceScale.Impulse);
            Sandbox.Combat.Damage.Hit(part, damage, point, impulse, DamageKind.Bullet);
        }
    }
}
