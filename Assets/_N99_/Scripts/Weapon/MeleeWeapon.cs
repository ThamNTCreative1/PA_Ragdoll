using System.Collections.Generic;
using _Project.Scripts.Breakable;
using Sandbox.Character;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Weapon
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// A melee weapon - the Axe (source class name, script GUID and serialized field names). Damage is dealt only by
    /// touching a body part while moving fast enough (source <c>ProcessMeleeEvents</c>, <see cref="WeaponRules.MeleeHits"/>):
    ///   - LOOSE (thrown / swung by the player): <see cref="OnContact"/> with <c>relativeVelocity</c> above
    ///     looseHitSpeed (3.5 u/s) hits the touched part, a human's or an enemy's, with looseHitImpulse;
    ///   - HELD by a living human: the human raises the axe at the nearest enemy within aimRange (source ready angle
    ///     aim + 140) and, once it is within attackRange, swings it (source 0.5 s sweep 180 -> 0 -> 180, gain 7). A held
    ///     weapon is on the Weapon layer, which meets no body part, so the touch is an overlap box of the weapon's
    ///     collider each tick; a NEWLY overlapping enemy part while the hand spins above heldHitAngularSpeed
    ///     (300 deg/s) is hit with heldHitImpulse. A held axe never hurts a human.
    /// Every hit is <see cref="Damage.Hit"/> with <see cref="DamageKind.Melee"/> and plays the axe-hit sound. A severed,
    /// dead or 0-hp part takes no hit (source IsDetached / Health &lt;= 0). A loose fast touch on an intact breakable
    /// prop breaks it for <see cref="DamageKind.Melee"/> (source; a held weapon does not).
    /// </summary>
    public class MeleeWeapon : WeaponBody
    {
        private const float HoldGain = 20f;
        private const float SwingGain = 7f;
        private const float SwingSeconds = 0.5f;
        private const float SwingSweep = 180f;
        private const float SwingGripOffset = 140f;
        /// <summary>A loose weapon does not hit the same part again within this time (one touch, one hit).</summary>
        private const float LooseRehitSeconds = 0.25f;

        [Tooltip("Swing range (u): a human holding it swings when an enemy's head is inside it. Source 1.5.")]
        [SerializeField, Min(0f)] private float attackRange = 1.5f;
        [SerializeField, Min(0f)] private float looseHitSpeed = WeaponRules.MeleeLooseSpeed;
        [SerializeField, Min(0f)] private float heldHitAngularSpeed = WeaponRules.MeleeHeldAngularSpeed;
        [SerializeField, Min(0f)] private float looseHitImpulse = 3f;
        [SerializeField, Min(0f)] private float heldHitImpulse = 1f;

        [Tooltip("Played on each hit (source AxeHit).")]
        [SerializeField] private AudioClip[] hitClips = new AudioClip[0];
        [SerializeField] private float hitVolume = 0.18f;

        private readonly HashSet<int> _previous = new HashSet<int>();
        private readonly HashSet<int> _current = new HashSet<int>();
        private Vector2 _boxCenterLocal;
        private Vector2 _boxSizeLocal = new Vector2(0.4f, 1f);
        private float _swingElapsed = -1f;
        private int _lastLoosePart;
        private float _lastLooseTime = -10f;

        /// <summary>Hits that dealt damage since spawn (play checks).</summary>
        public int MeleeHits { get; private set; }

        /// <summary>Props this weapon broke with a loose fast touch since spawn (play checks).</summary>
        public int PropBreaks { get; private set; }

        public bool IsSwinging => this._swingElapsed >= 0f;
        public float AttackRange => this.attackRange;

        protected override void OnInitialize()
        {
            // The overlap box used while held: the collider's local bounds (read once, Luna-safe .points).
            var poly = this.GetComponent<PolygonCollider2D>();
            if (!poly || poly.points == null || poly.points.Length == 0) return;
            Vector2[] pts = poly.points;
            Vector2 min = pts[0], max = pts[0];
            for (int i = 1; i < pts.Length; i++)
            {
                min = Vector2.Min(min, pts[i]);
                max = Vector2.Max(max, pts[i]);
            }
            this._boxCenterLocal = (min + max) * 0.5f + poly.offset;
            this._boxSizeLocal = max - min;
        }

        // ------------------------------------------------------------------ loose

        protected override bool OnContact(Collision2D collision)
        {
            if (this.IsHeld) return false;
            float speed = collision.relativeVelocity.magnitude;
            if (!WeaponRules.MeleeHits(speed, 0f, false) || speed <= this.looseHitSpeed) return false;
            Rigidbody2D rb = collision.rigidbody;
            RagdollPart part = rb ? rb.GetComponent<RagdollPart>() : null;
            Sandbox.Monster.MonsterPart piece = (!part && rb) ? rb.GetComponent<Sandbox.Monster.MonsterPart>() : null;
            if (piece)
            {
                // Source MeleeWeapon: a monster piece takes a loose weapon's hit as a zombie part does.
                if (!Sandbox.Combat.Damage.IsHittable(piece)) return false;
                int pieceId = piece.GetInstanceID();
                if (pieceId == this._lastLoosePart && Time.time - this._lastLooseTime < LooseRehitSeconds) return true;
                this._lastLoosePart = pieceId;
                this._lastLooseTime = Time.time;
                this.HitMonster(piece, (this.Body.position + rb.position) * 0.5f, this.looseHitImpulse);
                return true;
            }
            if (!part)
            {
                // Source: a loose, fast weapon touching a breakable prop breaks it (held does not).
                BreakableBody prop = collision.collider ? collision.collider.GetComponentInParent<BreakableBody>() : null;
                if (!prop || prop.IsBroken) return false;
                if (prop.Break(Vector2.zero, DamageKind.Melee)) PropBreaks++;
                return true;
            }
            // Source skips a severed, dead or 0-hp part (no hit; a dead body cannot pick the weapon up either).
            if (!WeaponSystem.IsHittablePart(part)) return false;

            // A fast touch is a hit (never a pickup), but the same part is hit once per touch.
            int id = part.GetInstanceID();
            if (id == this._lastLoosePart && Time.time - this._lastLooseTime < LooseRehitSeconds) return true;
            this._lastLoosePart = id;
            this._lastLooseTime = Time.time;
            Vector2 point = (this.Body.position + rb.position) * 0.5f;
            this.HitPart(part, point, this.looseHitImpulse);
            return true;
        }

        // ------------------------------------------------------------------ held

        protected override void OnTick(float now, float deltaTime)
        {
            if (!this.IsHeld)
            {
                this._swingElapsed = -1f;
                this._previous.Clear();
                return;
            }

            Ragdoll holder = this.Holder;
            RagdollPart hand = this.HoldingHand;
            Vector2 from = holder.TorsoRigidbody2D ? holder.TorsoRigidbody2D.position : (Vector2)holder.transform.position;
            Ragdoll target;
            Vector2 point;
            if (!WeaponSystem.TryNearestEnemyPoint(from, this.AimRange, this.TargetCache, out point, out target))
            {
                this._swingElapsed = -1f;
                this._previous.Clear();
                this.Hold.ClearAim();
                return;
            }

            CharacterMirror.FaceToward(holder, from.x, point.x);
            float facing = this.Hold.FacingSign;
            Vector2 aim = point - hand.Rigidbody.position;
            float aimAngle = Mathf.Atan2(aim.y, aim.x) * Mathf.Rad2Deg;

            if (!this.IsSwinging && (point - from).sqrMagnitude <= this.attackRange * this.attackRange) this._swingElapsed = 0f;

            // Source HumanWeaponAim.BuildPose: ready stance +50 above the aim line, the sweep relative to it, both mirrored.
            float offset = SwingGripOffset - RangedWeapon.GripAngleOffset;
            if (this.IsSwinging)
            {
                float ramp = Mathf.Clamp(this._swingElapsed / (SwingSeconds * 0.5f), 0f, 2f);
                offset += SwingSweep * Mathf.Abs(1f - ramp) - SwingGripOffset;
            }
            this.Hold.ApplyAim(aimAngle + RangedWeapon.GripAngleOffset + offset * facing, this.IsSwinging ? SwingGain : HoldGain);

            if (this.IsSwinging)
            {
                this._swingElapsed += deltaTime;
                if (this._swingElapsed >= SwingSeconds) this._swingElapsed = -1f;
            }

            this.ScanHeld(hand);
        }

        // Shared overlap buffer (one scan at a time; hits are read before any other query).
        private static readonly Collider2D[] s_boxHits = new Collider2D[64];

        private void ScanHeld(RagdollPart hand)
        {
            bool fast = WeaponRules.MeleeHits(0f, hand.Rigidbody.angularVelocity, true)
                        && Mathf.Abs(hand.Rigidbody.angularVelocity) > this.heldHitAngularSpeed;
            Transform t = this.transform;
            Vector3 scale = t.lossyScale;
            Vector2 size = new Vector2(this._boxSizeLocal.x * Mathf.Abs(scale.x), this._boxSizeLocal.y * Mathf.Abs(scale.y));
            Vector2 center = t.TransformPoint(this._boxCenterLocal);
            Collider2D[] hits = s_boxHits;
            int count = Physics2D.OverlapBoxNonAlloc(center, size, t.eulerAngles.z, hits, WeaponSystem.EnemyMask);

            this._current.Clear();
            for (int i = 0; i < count; i++)
            {
                Rigidbody2D rb = hits[i] ? hits[i].attachedRigidbody : null;
                RagdollPart part = rb ? rb.GetComponent<RagdollPart>() : null;
                Sandbox.Monster.MonsterPart piece = (!part && rb) ? rb.GetComponent<Sandbox.Monster.MonsterPart>() : null;
                if (piece)
                {
                    int pieceId = piece.GetInstanceID();
                    if (!this._current.Add(pieceId) || this._previous.Contains(pieceId) || !fast) continue;
                    if (!Sandbox.Combat.Damage.IsHittable(piece)) continue;
                    this.HitMonster(piece, center, this.heldHitImpulse);
                    continue;
                }
                if (!part || part.Kind == PartKind.Gear) continue;
                int id = part.GetInstanceID();
                if (!this._current.Add(id) || this._previous.Contains(id) || !fast) continue;
                if (!WeaponSystem.IsHittablePart(part)) continue;
                this.HitPart(part, center, this.heldHitImpulse);
            }
            this._previous.Clear();
            foreach (int id in this._current) this._previous.Add(id);
        }

        private void HitPart(RagdollPart part, Vector2 point, float referenceImpulse)
        {
            Vector2 direction = part.Rigidbody ? part.Rigidbody.position - this.Body.position : Vector2.zero;
            direction = direction.sqrMagnitude > 1e-6f ? direction.normalized : Vector2.right;
            Vector2 impulse = direction * (referenceImpulse * ReferenceScale.Impulse);
            Sandbox.Combat.Damage.Hit(part, this.Damage, point, impulse, DamageKind.Melee);
            this.MeleeHits++;
            if (WeaponSystem.Instance) WeaponSystem.Instance.PlayClip(this.hitClips, this.hitVolume);
        }

        private void HitMonster(Sandbox.Monster.MonsterPart piece, Vector2 point, float referenceImpulse)
        {
            Vector2 direction = piece.Body ? piece.Body.position - this.Body.position : Vector2.zero;
            direction = direction.sqrMagnitude > 1e-6f ? direction.normalized : Vector2.right;
            Vector2 impulse = direction * (referenceImpulse * ReferenceScale.Impulse);
            Sandbox.Combat.Damage.Hit(piece, this.Damage, point, impulse, DamageKind.Melee);
            this.MeleeHits++;
            if (WeaponSystem.Instance) WeaponSystem.Instance.PlayClip(this.hitClips, this.hitVolume);
        }

        protected override void OnReleased()
        {
            this._swingElapsed = -1f;
            this._previous.Clear();
        }

#if UNITY_EDITOR
        public void EditorConfigureHitSound(AudioClip[] clips, float volume)
        {
            this.hitClips = clips ?? new AudioClip[0];
            this.hitVolume = volume;
        }
#endif
    }
}
