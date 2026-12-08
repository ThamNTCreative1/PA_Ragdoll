using System.Collections.Generic;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Character
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// A component that keeps its own record of which way its character faces (the human's aim) and must
    /// be the one to change it: <see cref="CharacterMirror.Face"/> goes through it, so that record and the
    /// flipped art can never disagree.
    /// </summary>
    public interface ICharacterFacing
    {
        void SetFacingLeft(bool facingLeft);
    }

    /// <summary>
    /// Flips a character's facing direction, matching the reference (99Night-Unity, ReferenceCharacterMirror):
    /// every part mirrors, the feet switch to art drawn specifically for that direction (the
    /// "Mirrored" / "NotMirrored" animation — real art, not a flipped sprite), and the DRAW ORDER of
    /// the six parts changes with the facing direction.
    ///
    /// Draw order is the part that's easy to miss. The reference spawns with z Foot_Right 0, Foot_Left 1,
    /// Hand_Right 2, Body 3, Head 4, Hand_Left 5, but on the very next tick (Spawn → Wait(0) → MirrorFunc)
    /// it reorders: the hand on the VIEWER'S side (the leading hand — left hand when facing right) goes
    /// on top, the other hand goes below both feet. And every time it mirrors (ApplySourceValue: a zombie
    /// mirrors toward its target position, a human mirrors toward its weapon direction) it reorders again
    /// for the new direction. Result:
    ///
    ///   facing right (not mirrored): Hand_Right 0, Foot_Right 1, Foot_Left 2, Body 3, Head 4, Hand_Left 8
    ///   facing left (mirrored):      Hand_Left 0,  Foot_Left 1,  Foot_Right 2, Body 3, Head 4, Hand_Right 8
    ///
    /// The leading hand sits at <see cref="LeadHandOrder"/> rather than right after Head, which opens the
    /// two slots below it (<see cref="MaxWornOrder"/> and the weapon's) so a helmet worn on the head can
    /// no longer cover the leading hand or the weapon it carries. Without that gap the weapon — drawn one
    /// step below its hand — landed on Head's own order, and a helmet drawn above the head covered both.
    /// The hands still swap with the facing direction, exactly as the reference does: the hand on the far
    /// side of the body belongs behind it, weapon included.
    ///
    /// The weapon isn't handled here: WeaponPickup tracks the wielding hand's sortingOrder − 1 every tick,
    /// which is always right below the leading hand — the same slot the reference inserts it into
    /// (MoveWeaponBehindHand).
    ///
    /// Mirrors via flipX instead of localScale.x = −1 like the reference: flipX mirrors the image about the
    /// pivot and doesn't touch joint anchors, so there's no need to restore anchors the way the reference
    /// has to (SnapshotAnchors / RestoreAnchors). It doesn't touch colliders either, which only works for
    /// art that is symmetric about its pivot; each part mirrors its own colliders alongside the flip
    /// (<see cref="RagdollPart.MirrorColliders"/>) so asymmetric heads keep their physics shape on the art.
    /// </summary>
    public static class CharacterMirror
    {
        /// <summary>
        /// Sorting order of the leading hand — the one on the viewer's side, which alternates with the facing
        /// direction. Kept clear of any equipment's worn order (see <see cref="MaxWornOrder"/>) so the leading
        /// hand, and the weapon synced one step below it
        /// (<see cref="Sandbox.Human.WeaponPickup.SortingOrderBelowHand"/>), draw above a helmet or armor
        /// piece worn on the head or torso.
        /// </summary>
        public const int LeadHandOrder = 8;

        /// <summary>
        /// Highest sorting order a worn equipment piece may use. Leaves the two slots above it
        /// (<see cref="LeadHandOrder"/> and the weapon one step below) always on top, regardless of how far
        /// above its part an equipment piece is configured to draw.
        /// </summary>
        public const int MaxWornOrder = LeadHandOrder - 2;

        /// <summary>Draw order (sortingOrder local to the body's SortingGroup) of a part given a facing direction.</summary>
        public static int DrawOrder(PartKind kind, bool mirrored)
        {
            switch (kind)
            {
                case PartKind.HandRight: return mirrored ? LeadHandOrder : 0;
                case PartKind.FootRight: return mirrored ? 2 : 1;
                case PartKind.FootLeft:  return mirrored ? 1 : 2;
                case PartKind.Torso:     return 3;
                case PartKind.Head:      return 4;
                case PartKind.HandLeft:  return mirrored ? 0 : LeadHandOrder;
                default:                 return 0;
            }
        }

        /// <summary>Currently facing left? Read from the torso's flipX (a part that never detaches).</summary>
        public static bool IsMirrored(Ragdoll ragdoll)
        {
            if (!ragdoll || !ragdoll.Torso) return false;
            SpriteRenderer sprite = ragdoll.Torso.Sprite;
            return sprite && sprite.flipX;
        }

        /// <summary>
        /// Sets the facing direction. Idempotent and cheap: writes nothing when unchanged. Gear (a weapon
        /// welded to a hand) is left untouched — WeaponPickup mirrors and tracks the hand's order itself.
        /// </summary>
        public static void Apply(Ragdoll ragdoll, bool mirrored)
        {
            if (!ragdoll) return;
            // Indexed, not foreach: Parts is interface-typed, and a zombie calls this every physics tick to
            // face its target, so a boxed enumerator here is a heap allocation per chasing character per tick.
            IReadOnlyList<RagdollPart> parts = ragdoll.Parts;
            for (int i = 0; i < parts.Count; i++)
            {
                RagdollPart part = parts[i];
                if (!part || part.Kind == PartKind.Gear) continue;
                SpriteRenderer sprite = part.Sprite;
                if (!sprite) continue;
                if (sprite.flipX != mirrored)
                {
                    sprite.flipX = mirrored;
                    part.MirrorColliders();
                }
                int order = DrawOrder(part.Kind, mirrored);
                if (sprite.sortingOrder != order) sprite.sortingOrder = order;
                // Sprite facing = mirrored ? part.MirroredSprite : part.NormalSprite;
                // if (facing != null && sprite.sprite != facing) sprite.sprite = facing;
            }
        }

        /// <summary>Sets the facing from outside the character's own behaviour (the palette's spawn mirror).
        /// Routed through its <see cref="ICharacterFacing"/> when it has one - applying the flip directly
        /// would leave that component's record behind, and its next turn back would be skipped as a no-op.</summary>
        public static void Face(Ragdoll ragdoll, bool mirrored)
        {
            if (!ragdoll) return;
            if (ragdoll.TryGetComponent(out ICharacterFacing facing)) facing.SetFacingLeft(mirrored);
            else Apply(ragdoll, mirrored);
        }

        /// <summary>Faces toward a point: mirrors if it's to the left, doesn't if it's to the right, and
        /// keeps the current facing if it's directly overhead (dx = 0) — the same comparison the reference
        /// uses (ReferenceEnemySystem.DriveEnemy comparing target.x against head.x).</summary>
        public static void FaceToward(Ragdoll ragdoll, float fromX, float targetX)
        {
            if (targetX > fromX) Apply(ragdoll, false);
            else if (targetX < fromX) Apply(ragdoll, true);
        }
    }
}
