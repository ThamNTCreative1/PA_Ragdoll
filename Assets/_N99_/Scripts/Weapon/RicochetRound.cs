using System.Collections.Generic;
using _Project.Scripts.Bomb;
using _Project.Scripts.Breakable;
using Sandbox.Equipment;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Ricochet
{
    using _Project.Scripts.Weapon;

    /// <summary>
    /// One Ricochet Gun round in flight (source class name, GUID and serialized fields, so the copied RicochetRound
    /// prefab keeps its visuals). It carries no collider: <see cref="Step"/> casts its circle along its path each
    /// physics tick (RicochetSystem calls it) and follows the source per-contact rules (RicochetImpactResolver):
    /// everything solid reflects it (<see cref="RicochetBounce.Solve"/>) and pushes what it hits on every bounce;
    /// damage is dealt only on a NEW contact (one not touching at the end of the last step), to a living character /
    /// monster piece; a prop breaks on a new contact; a bomb only takes the push (never detonated); dead bodies,
    /// severed parts and loose weapons / gear just bounce it. Debris, triggers, held weapons, worn gear and the
    /// firing gun are passed through. It ends only with its lifetime.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class RicochetRound : MonoBehaviour
    {
        private const float Skin = 0.01f;
        private const float StartOverlapDistance = 1e-5f;
        private const int MaxBouncesPerStep = 4;
        private const float PushImpulse = 0.6f;

        [Tooltip("Radius (u) of the round's circle, used for every cast. Matches the 12 px sprite at PPU 75.")]
        [SerializeField, Min(0.01f)] private float radius = 0.08f;

        [Tooltip("Trails; a pooled round is deactivated while it is moved, which resets them (no TrailRenderer.Clear).")]
        [SerializeField] private TrailRenderer[] trails;

        private readonly List<int> _touching = new List<int>(4);
        private readonly List<int> _touchedStep = new List<int>(4);
        private readonly List<int> _struck = new List<int>(8);
        private float _speed;
        private float _damage;
        private float _life;
        private int _mask;
        private int _debrisLayer;
        private float _minOffset;
        private float _maxOffset;
        private WeaponBody _shooter;

        public float Radius => this.radius;
        public int Bounces { get; private set; }
        public Vector2 Position { get; private set; }
        public Vector2 Direction { get; private set; }

        /// <summary>The prefab this instance was pooled from (RicochetSystem's pool key).</summary>
        public RicochetRound SourcePrefab { get; internal set; }

        /// <summary>Turns the round (play checks and tests).</summary>
        public void SetDirection(Vector2 direction)
        {
            if (direction.sqrMagnitude > 1e-8f) this.Direction = direction.normalized;
        }

        /// <summary>Places the round at <paramref name="origin"/> and sends it along <paramref name="direction"/>.</summary>
        public void Launch(Vector2 origin, Vector2 direction, float speed, float damage, bool manual, WeaponBody shooter,
                           float lifetimeSeconds, float minOffsetDegrees, float maxOffsetDegrees)
        {
            // Moved while inactive: reactivation resets the trails, so no TrailRenderer.Clear is needed.
            bool wasActive = this.gameObject.activeSelf;
            if (wasActive) this.gameObject.SetActive(false);
            this._speed = speed;
            this._damage = damage;
            this._shooter = shooter;
            this._life = lifetimeSeconds;
            this._minOffset = Mathf.Min(minOffsetDegrees, maxOffsetDegrees);
            this._maxOffset = Mathf.Max(minOffsetDegrees, maxOffsetDegrees);
            this._mask = WeaponSystem.BulletMask(manual);
            this._debrisLayer = LayerMask.NameToLayer("Debris");
            this.Bounces = 0;
            this._touching.Clear();
            this.Position = origin;
            this.Direction = direction.sqrMagnitude > 1e-8f ? direction.normalized : Vector2.right;
            this.Pose();
            if (wasActive || Application.isPlaying) this.gameObject.SetActive(true);
        }

        private enum Kind { Pass, Ground, Living, Body, Prop, Bomb, Other }

        private struct Target
        {
            public Kind Kind;
            public int Key;
            public RagdollPart Part;
            public Sandbox.Monster.MonsterPart Piece;
            public BreakableBody Prop;
        }

        /// <summary>The source TryClassify: what a collider is to this round. Key = the whole object behind it
        /// (the character, not one of its parts; never a shared container), 0 for ground.</summary>
        private Target Classify(Collider2D c)
        {
            Target t = default(Target);
            if (!c || c.isTrigger) return t;
            if (this._shooter && c == this._shooter.Collider) return t;

            int layer = c.gameObject.layer;
            if (layer == WeaponSystem.TileLayer || layer == WeaponSystem.WorldLayer)
            {
                t.Kind = Kind.Ground;
                return t;
            }

            Rigidbody2D rb = c.attachedRigidbody;
            RagdollPart part = rb ? rb.GetComponent<RagdollPart>() : null;
            if (part)
            {
                bool living = WeaponSystem.IsHittablePart(part);
                t.Part = part;
                t.Kind = living ? Kind.Living : Kind.Body;
                t.Key = part.Owner ? part.Owner.GetInstanceID() : rb.GetInstanceID();
                return t;
            }

            Sandbox.Monster.MonsterPart piece = rb ? rb.GetComponent<Sandbox.Monster.MonsterPart>() : null;
            if (piece)
            {
                Sandbox.Monster.MonsterBrain brain = piece.GetComponentInParent<Sandbox.Monster.MonsterBrain>();
                t.Piece = piece;
                t.Kind = Sandbox.Combat.Damage.IsHittable(piece) ? Kind.Living : Kind.Body;
                t.Key = brain ? brain.GetInstanceID() : rb.GetInstanceID();
                return t;
            }

            // Debris is everything else that falls apart (prop shards, tile chips): nothing to bounce off.
            if (this._debrisLayer >= 0 && layer == this._debrisLayer) return t;

            WeaponBody weapon = c.GetComponentInParent<WeaponBody>();
            if (weapon)
            {
                if (weapon.IsHeld) return t;
                t.Kind = Kind.Other;
                t.Key = weapon.GetInstanceID();
                return t;
            }

            EquipmentBody gear = c.GetComponentInParent<EquipmentBody>();
            if (gear)
            {
                if (gear.IsWorn) return t;
                t.Kind = Kind.Other;
                t.Key = gear.GetInstanceID();
                return t;
            }

            BombBody bomb = c.GetComponentInParent<BombBody>();
            if (bomb)
            {
                t.Kind = Kind.Bomb;
                t.Key = bomb.GetInstanceID();
                return t;
            }

            BreakableBody prop = c.GetComponentInParent<BreakableBody>();
            if (prop)
            {
                if (prop.IsBroken) return t;
                t.Kind = Kind.Prop;
                t.Prop = prop;
                t.Key = prop.GetInstanceID();
                return t;
            }

            t.Kind = Kind.Other;
            t.Key = rb ? rb.GetInstanceID() : c.GetInstanceID();
            return t;
        }

        /// <summary>One flight step. False once the round's lifetime ran out.</summary>
        public bool Step(float deltaTime)
        {
            this._life -= deltaTime;
            if (this._life <= 0f) return false;

            this._touchedStep.Clear();
            float remaining = this._speed * deltaTime;
            for (int pass = 0; pass < MaxBouncesPerStep && remaining > 0f; pass++)
            {
                RaycastHit2D[] hits = s_castHits;
                int count = Physics2D.CircleCastNonAlloc(this.Position, this.radius, this.Direction, hits, remaining, this._mask);
                BulletBody.SortByDistance(hits, count);
                bool bounced = false;
                for (int i = 0; i < count; i++)
                {
                    if (hits[i].distance <= StartOverlapDistance) continue;
                    // A copy: Strike may run other physics queries before this hit is fully read.
                    RaycastHit2D hit = hits[i];
                    Target target = this.Classify(hit.collider);
                    if (target.Kind == Kind.Pass) continue;

                    Vector2 normal = hit.normal;
                    if (normal.sqrMagnitude < 1e-8f) normal = -this.Direction;
                    normal.Normalize();
                    this.Strike(hit.collider, target, hit.point, normal);
                    this.Direction = RicochetBounce.Solve(this.Direction, normal, Random.value, Random.value,
                        this._minOffset, this._maxOffset, 10f);
                    this.Position = hit.centroid + normal * Skin;
                    remaining -= hit.distance;
                    this.Bounces++;
                    bounced = true;
                    break;
                }

                if (bounced) continue;
                this.Position += this.Direction * remaining;
                remaining = 0f;
            }

            this.RecordContacts();
            this.Pose();
            return true;
        }

        /// <summary>One bounce off a target: the push every time, the damage / break on a new contact only.</summary>
        private void Strike(Collider2D collider, Target target, Vector2 point, Vector2 normal)
        {
            float impulse = PushImpulse * Mathf.Max(0f, -Vector2.Dot(this.Direction, normal)) * ReferenceScale.Impulse;
            Rigidbody2D rb = collider.attachedRigidbody;
            if (rb && rb.simulated && rb.bodyType == RigidbodyType2D.Dynamic && impulse > 0f)
                rb.AddForce(-normal * impulse, ForceMode2D.Impulse);

            bool isNew = target.Key == 0 || (!this._touching.Contains(target.Key) && !this._touchedStep.Contains(target.Key));
            if (target.Key != 0) this._touchedStep.Add(target.Key);
            if (!isNew) return;

            switch (target.Kind)
            {
                case Kind.Living:
                    WeaponSystem.PartHits++;
                    if (target.Part) BulletBody.HitPart(target.Part, point, this._damage, this.Direction);
                    else if (target.Piece) BulletBody.HitMonster(target.Piece, point, this._damage, this.Direction);
                    break;
                case Kind.Prop:
                    target.Prop.Break(Vector2.zero, DamageKind.Bullet);
                    break;
            }
        }

        // Source RecordContacts: a contact is unbroken only for a target struck (now or earlier) that the round still overlaps.
        private void RecordContacts()
        {
            this._struck.Clear();
            this._struck.AddRange(this._touching);
            this._struck.AddRange(this._touchedStep);
            this._touching.Clear();
            if (this._struck.Count == 0) return;

            Collider2D[] overlaps = s_overlaps;
            int count = Physics2D.OverlapCircleNonAlloc(this.Position, this.radius + 2f * Skin, overlaps, this._mask);
            for (int i = 0; i < count; i++)
            {
                Target t = this.Classify(overlaps[i]);
                if (t.Key != 0 && this._struck.Contains(t.Key) && !this._touching.Contains(t.Key)) this._touching.Add(t.Key);
            }
        }

        private void Pose()
        {
            float angle = Mathf.Atan2(this.Direction.y, this.Direction.x) * Mathf.Rad2Deg;
            this.transform.SetPositionAndRotation(new Vector3(this.Position.x, this.Position.y, 0f), Quaternion.Euler(0f, 0f, angle));
        }

        // Shared query buffers (one round's step at a time).
        private static readonly RaycastHit2D[] s_castHits = new RaycastHit2D[64];
        private static readonly Collider2D[] s_overlaps = new Collider2D[64];

        private void Awake()
        {
            // Moved by hand along a ray, never simulated: no contacts, no solver cost.
            Rigidbody2D body = this.GetComponent<Rigidbody2D>();
            if (body) body.simulated = false;
        }
    }
}
