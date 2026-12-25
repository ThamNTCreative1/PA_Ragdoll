using Sandbox.Character;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Equipment
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// The rules <see cref="EquipmentBody"/> wears by (source EquipmentBody.Tick / TryAttach / IsTaken /
    /// AnchorWorld): which touched collider leads to a wearer, whether that wearer can take a piece in a slot,
    /// where the piece sits and how it is drawn. Static and allocation-light; read only on a contact.
    /// </summary>
    public static class HelmetAttach
    {
        /// <summary>Source contact filter: only the human and zombie part layers can be worn on.</summary>
        public static bool IsWearableLayer(int layer)
        {
            return layer == LayerMask.NameToLayer("RagdollPart") || layer == LayerMask.NameToLayer("EnemyPart");
        }

        /// <summary>The character a touched collider belongs to, or null (not a body part, gear, a detached part).</summary>
        public static Ragdoll WearerOf(Collider2D touched)
        {
            if (!touched || !IsWearableLayer(touched.gameObject.layer)) return null;
            Rigidbody2D rb = touched.attachedRigidbody;
            if (!rb) return null;
            RagdollPart part = rb.GetComponent<RagdollPart>();
            if (!part || part.Kind == PartKind.Gear) return null;
            return part.Owner;
        }

        /// <summary>The part a piece of <paramref name="slot"/> sits on (null when the head came off).</summary>
        public static RagdollPart SlotPart(Ragdoll ragdoll, EquipmentSlot slot)
        {
            if (!ragdoll) return null;
            return slot == EquipmentSlot.Head ? ragdoll.Head : ragdoll.Torso;
        }

        /// <summary>Source TryAttach skips a dead character (and a converted one, which this port does not have).</summary>
        public static bool IsAlive(Ragdoll ragdoll)
        {
            if (!ragdoll) return false;
            CharacterLife life = ragdoll.GetComponent<CharacterLife>();
            return !life || !life.IsDead;
        }

        /// <summary>Whether a piece is already worn on <paramref name="part"/>.</summary>
        public static bool IsTaken(RagdollPart part)
        {
            if (!part) return false;
            EquipmentBody[] pieces = part.GetComponentsInChildren<EquipmentBody>(true);
            for (int i = 0; i < pieces.Length; i++)
            {
                if (pieces[i] && pieces[i].WornOn == part) return true;
            }
            return false;
        }

        /// <summary>The free, living part a piece of <paramref name="slot"/> can go on, or null.</summary>
        public static RagdollPart FreeSlot(Ragdoll ragdoll, EquipmentSlot slot)
        {
            if (!IsAlive(ragdoll)) return null;
            RagdollPart part = SlotPart(ragdoll, slot);
            if (!part || IsTaken(part)) return null;
            return part;
        }

        /// <summary>Source AnchorWorld: a helmet's pivot on the head's EquipmentAnchor, armor on the torso's origin.</summary>
        public static Vector2 AnchorWorld(RagdollPart part, EquipmentSlot slot)
        {
            return slot == EquipmentSlot.Head
                ? (Vector2)part.transform.TransformPoint(part.EquipmentAnchor)
                : (Vector2)part.transform.position;
        }

        /// <summary>Source SyncSortingOrder: part order + offset, capped below the leading hand and its weapon.</summary>
        public static int WornOrder(int partOrder, int offset)
        {
            return Mathf.Min(partOrder + offset, CharacterMirror.MaxWornOrder);
        }
    }
}
