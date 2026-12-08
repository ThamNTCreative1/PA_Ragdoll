using System;
using System.Collections.Generic;
using Sandbox.Character;
using Sandbox.Combat;
using Sandbox.Core;
using Sandbox.Monster;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Zombie
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// Zombie infection (source ZombieInfector / ReferenceEnemySystem.ScanContacts): every (zombie part, human part)
    /// pair that NEWLY touches counts as one entry, and each entry the "Every 0.05 seconds" clock lets through takes
    /// 1 x (1 - helmet protection) off that human part's <see cref="InfectionCounter"/> (life 3). A part reaching 0
    /// converts the human into its roster zombie (<see cref="CharacterConverter"/>). The zombie's swinging arms are
    /// what produce repeated entries. A bite takes no weapon hp and applies no force; it bleeds once
    /// (<see cref="Damage.Hit"/> with 0 hp, <see cref="DamageKind.Bite"/>). A monster piece (MonsterPart layer) is
    /// hit for <see cref="MonsterBiteDamage"/> hp instead and never converts.
    ///
    /// Luna port: the source polled Rigidbody2D.GetContacts(filter) every step; here each zombie part's
    /// <see cref="ZombiePartContact"/> forwards OnCollisionEnter2D (a pair newly touching) to <see cref="OnContact"/>,
    /// which only queues it. The queue is spent in <see cref="Tick"/> (CharacterTickSystem, after the body), so a
    /// conversion never runs inside a physics callback, and a human erased between the contact and the tick is
    /// simply skipped.
    /// The clock is per zombie, as in the source (each zombie its own 0.05 s beat).
    /// </summary>
    [DisallowMultipleComponent]
    [RequireComponent(typeof(Ragdoll))]
    public class ZombieInfector : MonoBehaviour, ICharacterTick, ICharacterSpawnReset
    {
        public enum BiteResult { None, Counted, Converted }

        /// <summary>Period of the "Every 0.05 seconds" clock (ReferenceEveryClock.Period).</summary>
        public const double ClockPeriod = 0.05;
        /// <summary>Infection taken per entry: the reference's 1 x ((1 - body armor) - helmet armor).</summary>
        public const float ContactDamage = 1f;
        /// <summary>HP a zombie's touch takes off a monster piece: source ContactDamage 1 (GDD Mechanic XIX §6, "HP 2" is the channel).</summary>
        public const float MonsterBiteDamage = 1f;

        /// <summary>Runs the conversion. Defaults to <see cref="CharacterConverter.Convert"/>; editor tests swap it to
        /// count requests without spawning.</summary>
        public static Func<CharacterHandle, CharacterHandle> Converter = CharacterConverter.Convert;

        /// <summary>Reads the queued contacts after the body has been driven this tick.</summary>
        public int TickOrder => CharacterTickSystem.OrderAfterBody;

        private struct PendingContact
        {
            public RagdollPart Mine;
            public Collider2D Other;
        }

        private readonly List<PendingContact> _pending = new List<PendingContact>(8);
        private readonly EveryClock _clock = new EveryClock(ClockPeriod);
        private Ragdoll _ragdoll;
        private CharacterLife _life;
        private double _time;
        private int _humanLayer;
        private int _monsterLayer;

        /// <summary>Infection reductions applied. Diagnostics / tests only.</summary>
        public int BiteCount { get; private set; }
        /// <summary>Conversions this zombie asked for. Diagnostics / tests only.</summary>
        public int ConversionCount { get; private set; }
        /// <summary>HP hits dealt to monster pieces. Diagnostics / tests only.</summary>
        public int MonsterHitCount { get; private set; }

        private void Awake() => this.Initialize();

        private void OnEnable() => CharacterTickSystem.Register(this);

        private void OnDisable()
        {
            CharacterTickSystem.Unregister(this);
            this._pending.Clear();
        }

        public void Initialize()
        {
            this._ragdoll = this.GetComponent<Ragdoll>();
            this._life = this.GetComponent<CharacterLife>();
            this._humanLayer = LayerMask.NameToLayer("RagdollPart");
            this._monsterLayer = LayerMask.NameToLayer("MonsterPart");
            this._pending.Clear();
            this._clock.Reset();
            this._time = 0;
            this.BiteCount = 0;
            this.ConversionCount = 0;
            this.MonsterHitCount = 0;
            foreach (ZombiePartContact contact in this.GetComponentsInChildren<ZombiePartContact>(true)) contact.ClearContacts();
        }

        /// <summary>Can this zombie bite now? Not dead, not limp, not frozen (Ice Gun: Ragdoll.IsRigid).</summary>
        public bool CanBite
        {
            get
            {
                if (!this._ragdoll) this.Initialize();
                if (this._life && this._life.IsDead) return false;
                return this._ragdoll && this._ragdoll.State != Ragdoll.BodyState.Limp && !this._ragdoll.IsRigid;
            }
        }

        /// <summary>A part of this zombie started touching <paramref name="other"/> (from <see cref="ZombiePartContact"/>).
        /// Only queued; <see cref="Tick"/> decides.</summary>
        public void OnContact(RagdollPart mine, Collider2D other)
        {
            if (!mine || !other) return;
            int layer = other.gameObject.layer;
            if (layer != this._humanLayer && layer != this._monsterLayer) return;
            PendingContact entry;
            entry.Mine = mine;
            entry.Other = other;
            this._pending.Add(entry);
        }

        public void Tick(float dt)
        {
            if (!this._ragdoll) this.Initialize();
            this._time += dt;
            if (this._pending.Count == 0) return;

            if (!this.CanBite)
            {
                this._pending.Clear();
                return;
            }

            // A conversion releases the victim mid-walk: later entries on that body fail RegisterBite's checks
            // (inactive / already infected) instead of reaching a pooled body.
            for (int i = 0; i < this._pending.Count; i++)
            {
                PendingContact entry = this._pending[i];
                if (!entry.Mine || !entry.Other || entry.Mine.Owner != this._ragdoll) continue;
                Rigidbody2D body = entry.Other.attachedRigidbody;
                if (entry.Other.gameObject.layer == this._monsterLayer)
                {
                    MonsterPart piece = body ? body.GetComponent<MonsterPart>() : null;
                    if (piece) this.HitMonster(piece, this._time, entry.Mine.Rigidbody.position);
                    continue;
                }

                RagdollPart theirs = body ? body.GetComponent<RagdollPart>() : null;
                if (theirs) this.RegisterBite(theirs, this._time, entry.Mine.Rigidbody.position);
            }
            this._pending.Clear();
        }

        /// <summary>One bite on <paramref name="victim"/> at <paramref name="time"/> (seconds on this zombie's clock).</summary>
        public BiteResult RegisterBite(RagdollPart victim, double time) =>
            this.RegisterBite(victim, time, victim ? (Vector2)victim.transform.position : Vector2.zero);

        /// <summary>
        /// One bite: the part must belong to a living, not yet infected human, still attached and active; the clock
        /// must allow it (at most one per 0.05 s). Takes the infection off the part; a part reaching 0 asks for the
        /// conversion through <see cref="Converter"/> once. <paramref name="origin"/> orients the blood.
        /// </summary>
        public BiteResult RegisterBite(RagdollPart victim, double time, Vector2 origin)
        {
            if (!this.CanBite) return BiteResult.None;
            if (!victim || !victim.gameObject.activeInHierarchy || victim.Kind == PartKind.Gear) return BiteResult.None;
            Ragdoll owner = victim.Owner;
            if (!owner || owner == this._ragdoll || !owner.gameObject.activeInHierarchy) return BiteResult.None;

            CharacterIdentity identity = owner.GetComponent<CharacterIdentity>();
            if (!identity || identity.Faction != Faction.Human) return BiteResult.None;
            HumanInfection infection = owner.GetComponent<HumanInfection>();
            if (!infection || infection.IsInfected) return BiteResult.None;
            CharacterLife life = owner.GetComponent<CharacterLife>();
            if (life && life.IsDead) return BiteResult.None;
            // The reference only infects a part whose weapon hp is still > 0.
            PartHealth health = victim.GetComponent<PartHealth>();
            if (health && health.IsDepleted) return BiteResult.None;
            InfectionCounter counter = victim.GetComponent<InfectionCounter>();
            if (!counter) return BiteResult.None;

            if (!this._clock.TryEvaluate(time)) return BiteResult.None;

            float protection = health ? Mathf.Clamp01(health.Protection) : 0f;
            bool depleted = counter.Take(ContactDamage * (1f - protection));
            this.BiteCount++;
            // Blood + PartHit (DamageKind.Bite) with no hp: the source's bite only drains the infection channel.
            Damage.Hit(victim, 0f, origin, Vector2.zero, DamageKind.Bite);
            if (!depleted) return BiteResult.Counted;

            // Marked before the call, so a bite reached from inside the conversion cannot ask again.
            infection.MarkInfected();
            this.ConversionCount++;
            CharacterHandle handle = owner.GetComponent<CharacterHandle>();
            Func<CharacterHandle, CharacterHandle> convert = Converter;
            CharacterHandle zombie = handle && convert != null ? convert(handle) : null;
            if (zombie) return BiteResult.Converted;

            // Failed (no roster pair, erased meanwhile): change nothing, as the source does - the next bite tries again.
            infection.ClearInfected();
            return BiteResult.Counted;
        }

        /// <summary>
        /// A zombie's touch on a monster piece (source ZombieInfector.QueuePiece / ApplyPendingHits): on the same 0.05 s
        /// clock as the bites, it takes <see cref="MonsterBiteDamage"/> hp through <see cref="Damage.Hit(MonsterPart, float, Vector2, Vector2, DamageKind)"/>.
        /// A piece that cannot be hit (cut off, dead monster) costs nothing, and neither does the monster's own striking
        /// arm: that touch is the monster hitting the zombie (source GD ruling, 2026-11-23).
        /// </summary>
        public bool HitMonster(MonsterPart piece, double time, Vector2 origin)
        {
            if (!this.CanBite) return false;
            MonsterPartHealth health = piece ? piece.GetComponent<MonsterPartHealth>() : null;
            if (!health || !health.CanBeHit || health.IsStriking) return false;
            if (!this._clock.TryEvaluate(time)) return false;
            Damage.Hit(piece, MonsterBiteDamage, origin, Vector2.zero, DamageKind.Bite);
            this.MonsterHitCount++;
            return true;
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => Converter = CharacterConverter.Convert;
    }
}
