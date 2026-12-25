using System.Collections.Generic;
using Sandbox.Character;
using Sandbox.Monster.Harley.Core;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>One character an electric query found: its body and where its torso is and how fast it moves.</summary>
    internal struct SensedCharacter
    {
        public readonly Sandbox.Ragdoll.Ragdoll Ragdoll;
        public readonly Vector2 Position;
        public readonly Vector2 Velocity;

        public SensedCharacter(Sandbox.Ragdoll.Ragdoll ragdoll, Vector2 position, Vector2 velocity)
        {
            this.Ragdoll = ragdoll;
            this.Position = position;
            this.Velocity = velocity;
        }
    }

    /// <summary>The slow-changing facts of one measurement, kept between the measurements that refresh them.</summary>
    internal struct SensedFacts
    {
        public bool HasTarget;
        public float TargetDistance;
        public bool HasLineOfSight;
        public bool IsSameLevel;
        public bool IsTargetDisabled;
        public bool IsTargetStunImmune;
        public bool IsTargetMovingAway;
        public int EnemiesNearSelf;
        public int EnemiesNearTarget;
        public bool IsSecondEnemyClosing;
    }

    /// <summary>
    /// Every Physics2D query of Doctor Harley's electric attacks (Tech Spec sections 5 and 6.5), through preallocated
    /// buffers so a measurement allocates nothing: characters near a point, line of sight, the ground under a point, the
    /// zombie that bit him, and the situation the selector reads. A character is a living, unconverted human or zombie
    /// found through <see cref="Sandbox.Ragdoll.RagdollPart"/> on the target layers; monsters, bombs and props are never one.
    /// </summary>
    internal sealed class HarleyElectricSensing
    {
        // Worst case 12 characters x about 6 colliders each, with headroom.
        private const int ColliderCapacity = 96;
        // Overlap queries match any collider of a character, but its position is its torso's: ask a little wider.
        private const float TorsoOffsetMargin = 0.6f;
        // How high a standing human's or zombie's torso rides above the ground, units.
        private const float CharacterTorsoHeight = 0.8f;

        private readonly HarleyElectricSettings _settings;
        private readonly int _groundMask;
        private readonly Collider2D[] _colliders = new Collider2D[ColliderCapacity];
        private readonly List<SensedCharacter> _near = new List<SensedCharacter>(ColliderCapacity);
        private readonly List<SensedCharacter> _cluster = new List<SensedCharacter>(ColliderCapacity);
        private ContactFilter2D _filter;

        public HarleyElectricSensing(HarleyElectricSettings settings, int targetMask, int groundMask)
        {
            this._settings = settings;
            this._groundMask = groundMask;
            this._filter = new ContactFilter2D { useLayerMask = true, layerMask = targetMask, useTriggers = false };
        }

        /// <summary>The filter that finds characters' colliders.</summary>
        public ContactFilter2D Filter => this._filter;

        /// <summary>Whether <paramref name="part"/> belongs to a character that can still be hit.</summary>
        public static bool IsLive(Sandbox.Ragdoll.RagdollPart part)
        {
            return MonsterHit.Live(part);
        }

        /// <summary>Resolves a collider to a live character's part. False for anything else.</summary>
        public static bool TryResolve(Collider2D collider, out Sandbox.Ragdoll.RagdollPart part)
        {
            part = null;
            Rigidbody2D body = collider ? collider.attachedRigidbody : null;
            return body && body.TryGetComponent(out part) && IsLive(part);
        }

        /// <summary>A live character's torso part, where the Chain Arc and the Tether land. False when it has none.</summary>
        public static bool TryGetTorsoPart(Sandbox.Ragdoll.Ragdoll ragdoll, out Sandbox.Ragdoll.RagdollPart part)
        {
            part = null;
            return ragdoll && ragdoll.Torso && ragdoll.Torso.TryGetComponent(out part) && IsLive(part);
        }

        /// <summary>Where line of sight to a character is measured: its head, else its torso. One endpoint for the selector and the executors.</summary>
        public static Vector2 SightPoint(Sandbox.Ragdoll.Ragdoll ragdoll)
        {
            return (ragdoll.Head && ragdoll.Head.Rigidbody) ? ragdoll.Head.Rigidbody.position : ragdoll.TorsoRigidbody2D.position;
        }

        /// <summary>Whether <paramref name="ragdoll"/> is a live character with a torso.</summary>
        public static bool IsLive(Sandbox.Ragdoll.Ragdoll ragdoll)
        {
            return TryGetTorsoPart(ragdoll, out _) && ragdoll.TorsoRigidbody2D;
        }

        /// <summary>
        /// Fills <paramref name="into"/> with every live character with a part within <paramref name="radius"/> of
        /// <paramref name="centre"/>, once each, at its torso. Returns the count. O(overlaps x characters found).
        /// </summary>
        public int Gather(Vector2 centre, float radius, List<SensedCharacter> into)
        {
            into.Clear();
            int count = Physics2D.OverlapCircle(centre, radius, this._filter, this._colliders);
            for (int i = 0; i < count; i++)
            {
                if (!TryResolve(this._colliders[i], out Sandbox.Ragdoll.RagdollPart part)) continue;

                Sandbox.Ragdoll.Ragdoll ragdoll = part.Owner;
                if (!ragdoll.TorsoRigidbody2D || Contains(into, ragdoll)) continue;

                into.Add(new SensedCharacter(ragdoll, ragdoll.TorsoRigidbody2D.position, ragdoll.TorsoRigidbody2D.linearVelocity));
            }

            return into.Count;
        }

        /// <summary>
        /// Fills <paramref name="into"/> with every live character whose torso is within <paramref name="radius"/> of
        /// <paramref name="centre"/>. The overlap is asked a little wider, because it matches any collider of a character.
        /// </summary>
        public int GatherByTorso(Vector2 centre, float radius, List<SensedCharacter> into)
        {
            this.Gather(centre, radius + TorsoOffsetMargin, into);
            float limit = radius * radius;
            for (int i = into.Count - 1; i >= 0; i--)
            {
                if ((into[i].Position - centre).sqrMagnitude > limit) into.RemoveAt(i);
            }

            return into.Count;
        }

        /// <summary>
        /// Fills <paramref name="into"/> with every live character with any part inside the axis-aligned box from
        /// <paramref name="min"/> to <paramref name="max"/>, once each, at its torso. Returns the count. O(overlaps x found).
        /// </summary>
        public int GatherInBox(Vector2 min, Vector2 max, List<SensedCharacter> into)
        {
            into.Clear();
            int count = Physics2D.OverlapBoxNonAlloc((min + max) * 0.5f, max - min, 0f, this._colliders, this._filter.layerMask);
            for (int i = 0; i < count; i++)
            {
                if (!TryResolve(this._colliders[i], out Sandbox.Ragdoll.RagdollPart part)) continue;

                Sandbox.Ragdoll.Ragdoll ragdoll = part.Owner;
                if (!ragdoll.TorsoRigidbody2D || Contains(into, ragdoll)) continue;

                into.Add(new SensedCharacter(ragdoll, ragdoll.TorsoRigidbody2D.position, ragdoll.TorsoRigidbody2D.linearVelocity));
            }

            return into.Count;
        }

        /// <summary>The nearest live character to <paramref name="centre"/> within <paramref name="radius"/> of it,
        /// skipping every ragdoll in <paramref name="excluded"/>. Torso distance, so a limb in reach does not decide.</summary>
        public bool TryFindNearest(Vector2 centre, float radius, List<Sandbox.Ragdoll.Ragdoll> excluded, out SensedCharacter nearest)
        {
            nearest = default(SensedCharacter);
            this.Gather(centre, radius + TorsoOffsetMargin, this._near);
            float best = float.MaxValue;
            for (int i = 0; i < this._near.Count; i++)
            {
                SensedCharacter candidate = this._near[i];
                float squared = (candidate.Position - centre).sqrMagnitude;
                if ((squared > (radius * radius)) || (squared >= best) || excluded.Contains(candidate.Ragdoll)) continue;

                best = squared;
                nearest = candidate;
            }

            return best < float.MaxValue;
        }

        /// <summary>Whether any character has a torso within <paramref name="radius"/> of <paramref name="centre"/>.</summary>
        public bool HasCharacterWithin(Vector2 centre, float radius)
        {
            this.Gather(centre, radius + TorsoOffsetMargin, this._near);
            for (int i = 0; i < this._near.Count; i++)
            {
                if ((this._near[i].Position - centre).sqrMagnitude <= (radius * radius)) return true;
            }

            return false;
        }

        /// <summary>
        /// Where Harley's attack ranges are measured from (GD, 2026-12-10): under <paramref name="hips"/>, at the height
        /// a character's torso rides above the ground he stands on. A character on the same ground is then as far as it
        /// is to the side, however tall he is drawn, and one on a ledge or in a pit is still farther. The hips, not the
        /// chest: the chest swings up to 0.6 u back and forth as he leans into a walk and straightens to strike, which
        /// carried a standing target out of the Chain Arc's reach between its choice and its release (2026-12-10).
        /// The hips themselves when no ground is under him.
        /// </summary>
        public Vector2 RangeOrigin(Vector2 hips)
        {
            return this.TryGetGroundY(hips, out float groundY) ? new Vector2(hips.x, groundY + CharacterTorsoHeight) : hips;
        }

        /// <summary>The line from <paramref name="from"/> to <paramref name="to"/> is clear of the ground mask.</summary>
        public bool HasLineOfSight(Vector2 from, Vector2 to)
        {
            return !Physics2D.Linecast(from, to, this._groundMask);
        }

        /// <summary>The ground's height straight below <paramref name="from"/>. False when none is within the probe distance.</summary>
        public bool TryGetGroundY(Vector2 from, out float y)
        {
            RaycastHit2D hit = Physics2D.Raycast(from, Vector2.down, this._settings.groundProbeDistance, this._groundMask);
            y = hit.point.y;
            return hit.collider;
        }

        /// <summary>
        /// The zombie part that bit Harley at <paramref name="origin"/>, which is the biting part's own rigidbody
        /// position (section 6.5): the collider whose body is nearest to it within the search radius. False when the
        /// zombie is already gone.
        /// </summary>
        public bool TryResolveBiter(Vector2 origin, out Sandbox.Ragdoll.RagdollPart biter)
        {
            biter = null;
            int count = Physics2D.OverlapCircle(origin, this._settings.biterSearchRadius, this._filter, this._colliders);
            float best = float.MaxValue;
            for (int i = 0; i < count; i++)
            {
                if (!TryResolve(this._colliders[i], out Sandbox.Ragdoll.RagdollPart part)) continue;
                if (!part.Owner.GetComponent<Sandbox.Zombie.ZombieChaseAgent>()) continue;

                float squared = (this._colliders[i].attachedRigidbody.position - origin).sqrMagnitude;
                if (squared >= best) continue;

                best = squared;
                biter = part;
            }

            return biter;
        }

        /// <summary>
        /// Measures what the selector needs of the target and its surroundings (section 5): distance, sight, level,
        /// whether it is disabled, immune to a stun or moving away, and how many enemies stand near Harley and near it.
        /// Distances run from <paramref name="origin"/> (<see cref="RangeOrigin"/>), sight and level from the chest.
        /// Two overlap queries and a few rays, run at most every decision throttle.
        /// </summary>
        public SensedFacts Sense(Vector2 chest, Vector2 origin, Sandbox.Ragdoll.Ragdoll target, float now)
        {
            SensedFacts facts = default(SensedFacts);
            HarleyElectricSettings s = this._settings;
            bool hasTarget = IsLive(target);
            Vector2 targetAt = default(Vector2);
            if (hasTarget)
            {
                Rigidbody2D torso = target.TorsoRigidbody2D;
                targetAt = torso.position;
                facts.HasTarget = true;
                facts.TargetDistance = Vector2.Distance(origin, targetAt);
                facts.HasLineOfSight = this.HasLineOfSight(chest, SightPoint(target));
                facts.IsSameLevel = this.IsSameLevel(chest, targetAt);
                facts.IsTargetDisabled = target.IsKnockedDown || target.IsRigid || target.IsFloating;
                facts.IsTargetStunImmune = !HarleyElectricGates.Stun.CanStun(target.GetInstanceID(), now);
                facts.IsTargetMovingAway = (Mathf.Sign(targetAt.x - chest.x) * torso.linearVelocity.x) > s.movementSpeedThreshold;
            }

            this.CountAroundSelf(origin, hasTarget ? target : null, ref facts);
            if (hasTarget) facts.EnemiesNearTarget = this.CountAroundTarget(targetAt, target);
            return facts;
        }

        private bool IsSameLevel(Vector2 chest, Vector2 targetAt)
        {
            return this.TryGetGroundY(chest, out float ownGround)
                && this.TryGetGroundY(targetAt, out float targetGround)
                && (Mathf.Abs(ownGround - targetGround) <= this._settings.sameLevelTolerance);
        }

        private void CountAroundSelf(Vector2 chest, Sandbox.Ragdoll.Ragdoll target, ref SensedFacts facts)
        {
            HarleyElectricSettings s = this._settings;
            this.Gather(chest, Mathf.Max(s.nearSelfRadius, s.closingRadius) + TorsoOffsetMargin, this._near);
            for (int i = 0; i < this._near.Count; i++)
            {
                SensedCharacter other = this._near[i];
                Vector2 toSelf = chest - other.Position;
                float distance = toSelf.magnitude;
                if (distance <= s.nearSelfRadius) facts.EnemiesNearSelf++;
                if ((other.Ragdoll == target) || (distance > s.closingRadius) || (distance <= 0f)) continue;

                // Speed along the line to Harley, positive when it comes closer.
                if ((Vector2.Dot(other.Velocity, toSelf) / distance) > s.movementSpeedThreshold) facts.IsSecondEnemyClosing = true;
            }
        }

        private int CountAroundTarget(Vector2 targetAt, Sandbox.Ragdoll.Ragdoll target)
        {
            float radius = this._settings.nearTargetRadius;
            this.Gather(targetAt, radius + TorsoOffsetMargin, this._cluster);
            int count = 0;
            for (int i = 0; i < this._cluster.Count; i++)
            {
                SensedCharacter other = this._cluster[i];
                if ((other.Ragdoll != target) && ((other.Position - targetAt).sqrMagnitude <= (radius * radius))) count++;
            }

            return count;
        }

        private static bool Contains(List<SensedCharacter> list, Sandbox.Ragdoll.Ragdoll ragdoll)
        {
            for (int i = 0; i < list.Count; i++)
            {
                if (list[i].Ragdoll == ragdoll) return true;
            }

            return false;
        }
    }
}
