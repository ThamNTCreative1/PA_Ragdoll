using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Monster
{
    internal static class MonsterHit
    {
        public static bool Live(RagdollPart part)
        {
            if (!part || !part.Owner || !part.Owner.Torso) return false;
            var life = part.Owner.GetComponent<CharacterLife>();
            var hp = part.GetComponent<PartHealth>();
            return (!life || !life.IsDead) && (!hp || hp.Hp > 0f);
        }

        public static RagdollPart Find(Sandbox.Ragdoll.Ragdoll owner, PartKind kind)
        {
            foreach (var part in owner.Parts)
                if (part && part.Kind == kind) return part;
            return null;
        }

        public static bool Apply(RagdollPart part, float damage, Vector2 from)
        {
            if (!Live(part)) return false;
            Damage.Hit(part, damage, MonsterGeometry.ClosestPoint(part.Collider, from), Vector2.zero, DamageKind.Monster);
            return true;
        }
    }
}
