using Sandbox.Ragdoll;
using UnityEngine;
using UnityEngine.Rendering;

namespace Sandbox.Interaction
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// Picks the body a click will grab — the reference build's rule (99Night-Unity, SandboxGame.Pick):
    /// among the dynamic or temporarily posed bodies whose shape contains the click point, take the one drawn ON TOP (the
    /// body's SortingGroup order first, then the part's order within the body, so if the left hand is
    /// currently drawn over the head, clicking there grabs the left hand). Plus three exceptions, also
    /// from the reference build: a DEAD zombie's part can't be grabbed; a click landing on a weapon or a
    /// piece of clothing excludes human parts (the weapon takes priority); a click landing on a zombie
    /// part excludes weapons. Weapons and clothing are recognised by <see cref="IPickFamily"/> on their
    /// rigidbody, NOT by layer: a loose weapon lies on the Default layer and only moves to the Weapon
    /// layer while held, and it is exactly the loose weapon dropped across a body that this rule exists
    /// for. Debris (the Debris layer) can never be grabbed.
    ///
    /// Split out of DragController because this is a selection POLICY (anyone can ask it — placing a
    /// character also needs to know whether a touch point hit a dynamic body or not), not something
    /// specific to the pointer and the weld.
    /// </summary>
    public static class BodyPicker
    {
        private static readonly Collider2D[] OverlapBuffer = new Collider2D[32];

        public static Rigidbody2D Pick(Vector2 world)
        {
            var filter = new ContactFilter2D { useTriggers = false, useLayerMask = false };
            int count = Physics2D.OverlapPoint(world, filter, OverlapBuffer);
            int debris = LayerMask.NameToLayer("Debris");
            int enemy = LayerMask.NameToLayer("EnemyPart");
            // A monster ranks with the zombies: a click on it beats a weapon lying across it.
            int monster = LayerMask.NameToLayer("MonsterPart");

            // Pass 1: which families are present at the click point (decides priority between weapon and character).
            bool touchesWeaponOrClothes = false, touchesEnemy = false;
            for (int i = 0; i < count; i++)
            {
                Collider2D col = OverlapBuffer[i];
                if (!IsPickable(col, debris)) continue;
                if (FamilyOf(col).HasValue) touchesWeaponOrClothes = true;
                int layer = col.gameObject.layer;
                if (((layer == enemy) || (layer == monster)) && IsLiveBodyPart(col)) touchesEnemy = true;
            }

            Rigidbody2D best = null;
            long bestOrder = long.MinValue;
            float bestDistance = float.MaxValue;
            for (int i = 0; i < count; i++)
            {
                Collider2D col = OverlapBuffer[i];
                if (!IsPickable(col, debris)) continue;
                int layer = col.gameObject.layer;
                if (touchesEnemy && FamilyOf(col) == PickFamily.Weapon) continue;

                RagdollPart part = col.GetComponent<RagdollPart>();
                if (part && part.Kind != PartKind.Gear)
                {
                    if (layer == enemy && !IsLiveBodyPart(col)) continue;
                    if (touchesWeaponOrClothes && layer != enemy) continue;
                }

                long order = DrawOrderOf(col);
                float distance = Vector2.Distance(world, col.bounds.center);
                bool better = order > bestOrder || (order == bestOrder && distance < bestDistance);
                if (!better) continue;
                best = col.attachedRigidbody;
                bestOrder = order;
                bestDistance = distance;
            }
            return best;
        }

        // Harley and the attacking Deer pose dynamic bones as kinematic bodies.
        // Their controllers still listen for grabs, unlike a fixed scenery collider.
        internal static bool IsMovable(Rigidbody2D body)
        {
            if (body.bodyType == RigidbodyType2D.Dynamic) return true;
            if (body.bodyType != RigidbodyType2D.Kinematic) return false;
            IPosedBody posed = body.GetComponent<IPosedBody>();
            return posed != null && posed.IsPosedKinematic;
        }

        private static bool IsPickable(Collider2D col, int debrisLayer)
        {
            Rigidbody2D rb = col.attachedRigidbody;
            if (!rb || col.gameObject.layer == debrisLayer) return false;
            if (rb.TryGetComponent(out IUnpickable _)) return false;
            if (IsMovable(rb)) return true;

            // The reference's Pick adds every ATTACHED weapon on top of the dynamic bodies it finds: a held
            // weapon is unsimulated there (kinematic here), and grabbing it grabs the hand it sits in. So a
            // non-dynamic body is pickable when it redirects its grab to a dynamic body other than itself.
            return rb.TryGetComponent(out IGrabbable grabbable)
                   && grabbable.DragTarget && grabbable.DragTarget != rb
                   && grabbable.DragTarget.bodyType == RigidbodyType2D.Dynamic;
        }

        /// <summary>The pick family declared on the collider's rigidbody (a weapon's or helmet's root); null for a body part or a plain prop.</summary>
        private static PickFamily? FamilyOf(Collider2D col)
        {
            Rigidbody2D rb = col.attachedRigidbody;
            return rb && rb.TryGetComponent(out IPickFamily family) ? family.PickFamily : (PickFamily?)null;
        }

        /// <summary>A body part still attached to a body that's still alive (not yet Limp). Always true for anything that isn't a body part.</summary>
        private static bool IsLiveBodyPart(Collider2D col)
        {
            RagdollPart part = col.GetComponent<RagdollPart>();
            if (!part) return true;
            return part.Owner && part.Owner.State != Ragdoll.BodyState.Limp;
        }

        /// <summary>Absolute draw order for comparing two colliders: the nearest SortingGroup (if any) is
        /// the major key, the sprite's sortingOrder is the minor key — the same way the renderer actually
        /// orders them. An ungrouped collider instead scales its own sortingOrder up to the major-key
        /// scale, so an ungrouped breakable prop (which carries no SortingGroup, unlike a character body)
        /// compares correctly against a character's group.sortingOrder rather than always losing to it.
        /// A weapon or bomb — also ungrouped, but always left at sortingOrder 0 — keys to 0 either way, so
        /// this change is a no-op for them. Public so the eraser ranks its hits on the same scale.</summary>
        public static long DrawOrderOf(Component target)
        {
            SortingGroup sortingGroup = target.GetComponentInParent<SortingGroup>();
            long sprite = 0;
            SpriteRenderer sr = target.GetComponent<SpriteRenderer>();
            if (sr) sprite = sr.sortingOrder;

            return sortingGroup ? (sortingGroup.sortingOrder * 100000L) + sprite : sprite * 100000L;
        }
    }
}
