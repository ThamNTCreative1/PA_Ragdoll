using System;
using Sandbox.Monster;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Combat
{
    /// <summary>What dealt a hit. Listeners (sounds, zombie infection, monster reactions) can tell them apart.</summary>
    public enum DamageKind { Bullet, Melee, Blast, Bite, Monster }

    /// <summary>
    /// The one entry point every damage source (weapons, bombs, zombies, monsters) calls: pushes the part,
    /// takes hit points off its <see cref="PartHealth"/>, spawns one blood splash, raises <see cref="PartHit"/>,
    /// and lets the owner's <see cref="CharacterLife"/> decide what a depleted part means (limb off, or death).
    /// Hits on a dead character or a part that has already come off still push it and bleed, but take no hp
    /// (source BodyPartHealth.CanBeHit).
    /// </summary>
    public static class Damage
    {
        /// <summary>A part was hit: the part, the hp actually removed (0 when nothing was taken), the kind.</summary>
        public static event Action<RagdollPart, float, DamageKind> PartHit;

        public static void Hit(RagdollPart part, float amount, Vector2 point, Vector2 impulse, DamageKind kind)
        {
            if (!part) return;

            Push(part.Rigidbody, point, impulse);

            PartHealth health = part.GetComponent<PartHealth>();
            Sandbox.Ragdoll.Ragdoll owner = part.Owner;
            CharacterLife life = owner ? owner.GetComponent<CharacterLife>() : null;

            float removed = 0f;
            bool canTakeHp = health && owner && (!life || !life.IsDead);
            if (canTakeHp) removed = health.Apply(amount);

            if (health) BloodFx.Spawn(point, impulse);

            Action<RagdollPart, float, DamageKind> handler = PartHit;
            if (handler != null) handler(part, removed, kind);

            if (canTakeHp && removed > 0f && health.IsDepleted && life) life.OnPartDepleted(part);
        }

        /// <summary>A monster piece was hit: the piece, the hp actually removed, the kind.</summary>
        public static event Action<MonsterPart, float, DamageKind> MonsterHit;

        /// <summary>
        /// The bridge for monsters (Task 10): a monster piece has no RagdollPart / PartHealth but its own
        /// <see cref="MonsterPartHealth"/> (source: every damage source resolves a monster piece and calls its
        /// ApplyDamage). Pushes the piece, takes the hp through <see cref="MonsterPartHealth.Apply"/> (which decides a
        /// lost limb or death), bleeds once and raises <see cref="MonsterHit"/>. A piece of a dead monster or one already
        /// cut off still takes the push and bleeds, but no hp.
        /// </summary>
        public static void Hit(MonsterPart part, float amount, Vector2 point, Vector2 impulse, DamageKind kind)
        {
            if (!part) return;

            Push(part.Body, point, impulse);
            MonsterPartHealth health = part.GetComponent<MonsterPartHealth>();
            float removed = health ? health.Apply(amount) : 0f;
            if (health) BloodFx.Spawn(point, impulse);

            Action<MonsterPart, float, DamageKind> handler = MonsterHit;
            if (handler != null) handler(part, removed, kind);
        }

        /// <summary>The monster piece a collider belongs to (on its rigidbody), or null.</summary>
        public static MonsterPart MonsterPartOf(Collider2D collider)
        {
            Rigidbody2D body = collider ? collider.attachedRigidbody : null;
            return body ? body.GetComponent<MonsterPart>() : null;
        }

        /// <summary>A monster piece that still takes hp: on the body of a living monster.</summary>
        public static bool IsHittable(MonsterPart part)
        {
            MonsterPartHealth health = part ? part.GetComponent<MonsterPartHealth>() : null;
            return health && health.CanBeHit;
        }

        /// <summary>AddForceAtPosition written out (linear impulse + the torque about the centre of mass), using
        /// <see cref="LunaPhysicsCompat.WorldCenterOfMass"/> since Luna lacks worldCenterOfMass.</summary>
        private static void Push(Rigidbody2D body, Vector2 point, Vector2 impulse)
        {
            if (!body || impulse.sqrMagnitude <= RagdollPose.ImpulseEpsilonSqr) return;
            body.AddForce(impulse, ForceMode2D.Impulse);
            Vector2 arm = point - LunaPhysicsCompat.WorldCenterOfMass(body);
            float torque = arm.x * impulse.y - arm.y * impulse.x;
            if (Mathf.Abs(torque) > 1e-5f) body.AddTorque(torque, ForceMode2D.Impulse);
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            PartHit = null;
            MonsterHit = null;
        }
    }
}
