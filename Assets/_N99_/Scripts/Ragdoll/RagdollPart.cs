using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Ragdoll
{
    /// <summary>Which body part a rigidbody belongs to. Gear is anything welded on additionally (weapons).</summary>
    public enum PartKind { Torso, Head, HandLeft, HandRight, FootLeft, FootRight, Gear }

    /// <summary>
    /// A single rigid part of the ragdoll. Labeled by <see cref="Ragdoll"/> during Initialize, so the prefab
    /// only needs children with the right names. Tracks how many pointers are currently holding it, and holds
    /// the foot's two facing-direction sprite pair.
    /// </summary>
    [DisallowMultipleComponent]
    public class RagdollPart : MonoBehaviour, Sandbox.Interaction.IGrabbable
    {
        public PartKind Kind;
        public Ragdoll Owner;
        public Rigidbody2D Rigidbody;
        /// <summary>Hinge joint connecting to the torso (hand, head, foot). Null for the torso and gear.</summary>
        public HingeJoint2D HingeJoint;

        // [Tooltip("Sprite when the character faces right (default). Only used by feet: the reference art has two " +
        //          "separate NotMirrored / Mirrored sets drawn for each facing direction, not one flipped sprite. " +
        //          "RagdollReferenceSync writes this pair from frames.json; CharacterMirror swaps between them at runtime.")]
        // [SerializeField] private Sprite normalSprite;
        // [Tooltip("Sprite when the character faces left. See normalSprite.")]
        // [SerializeField] private Sprite mirroredSprite;

        [Tooltip("Where a helmet's pivot sits, in this part's local space (the reference head's 'Image Point 1'). " +
                 "Only read on the head. Sandbox > Equipment > Set Default Head Anchors fills a zero value from the " +
                 "head sprite's bounds; tune per prefab by hand afterward.")]
        [SerializeField] private Vector2 equipmentAnchor;

        [System.NonSerialized] private SpriteRenderer _sprite;
        [System.NonSerialized] private Collider2D _collider;
        [System.NonSerialized] private Collider2D[] _allColliders;

        // Scratch for PolygonCollider2D paths. A part's colliders flip on a facing change only, never per tick.

        public bool IsLimb => this.Kind != PartKind.Torso && this.Kind != PartKind.Gear;

        /// <summary>Current joint angle (degrees), 0 if there is no joint. A free hinge (shoulder) accumulates
        /// past 360, so any comparison must go through Mathf.DeltaAngle.</summary>
        public float JointAngle => this.HingeJoint ? this.HingeJoint.jointAngle : 0f;

        /// <summary>The joint's torso-side anchor point (torso-local) — this is the hip/shoulder position.</summary>
        public Vector2 ConnectedAnchor => this.HingeJoint ? this.HingeJoint.connectedAnchor : Vector2.zero;

        public int GrabCount { get; private set; }
        public bool IsGrabbed => this.GrabCount > 0;

        /// <summary>IGrabbable: a body part is always its own drag target — nothing to redirect to.</summary>
        public Rigidbody2D DragTarget => this.Rigidbody;

        /// <summary>Body parts carry the scaled character mass the proxy was tuned against.</summary>
        public float DragProxyMassScale => 1f;

        public void BeginGrab() => this.GrabCount++;
        public void EndGrab() => this.GrabCount = Mathf.Max(0, this.GrabCount - 1);

        /// <summary>True when this part is touching anything outside its own ragdoll.</summary>
        public bool Touching => this.Rigidbody && LunaPhysicsCompat.IsTouchingLayers(this.Rigidbody, Physics2D.AllLayers);

        // /// <summary>Facing-direction sprite pair for feet (reference: NotMirrored / Mirrored animation). Null on every other part.</summary>
        // public Sprite NormalSprite => this.normalSprite;
        // public Sprite MirroredSprite => this.mirroredSprite;

        // /// <summary>Editor-only: RagdollReferenceSync assigns the two-facing sprite pair for feet.</summary>
        // public void SetFacingSprites(Sprite normal, Sprite mirrored)
        // {
        //     this.normalSprite = normal;
        //     this.mirroredSprite = mirrored;
        // }

        /// <summary>The part's SpriteRenderer (same GameObject as the rigidbody). Cached because CharacterMirror reads it every tick.</summary>
        public SpriteRenderer Sprite
        {
            get
            {
                if (!this._sprite) this._sprite = this.GetComponent<SpriteRenderer>();
                return this._sprite;
            }
        }

        /// <summary>This part's currently enabled collider. Cached because it's read every tick; re-searches
        /// when the cached collider is disabled or destroyed, since a part may carry an extra disabled collider.</summary>
        public Collider2D Collider
        {
            get
            {
                if (this._collider && this._collider.enabled) return this._collider;
                this._collider = null;
                foreach (Collider2D col in this.GetComponents<Collider2D>())
                {
                    if (!col.enabled) continue;
                    this._collider = col;
                    break;
                }
                return this._collider;
            }
        }

        /// <summary>
        /// Mirrors every collider on this part about its local x axis: the offset of each one, plus every
        /// path of a PolygonCollider2D. SpriteRenderer.flipX mirrors the image about the pivot and leaves
        /// colliders alone, so asymmetric art (hair, antlers) ends up with its physics shape on the wrong
        /// side after a flip. Negating x is the exact counterpart of flipX because the pivot is the local
        /// origin. Call it once per flipX change, with the flip - the authored geometry matches the authored
        /// flipX, and each call toggles, so the two stay in step by induction.
        /// </summary>
        public void MirrorColliders()
        {
            if (this._allColliders == null) this._allColliders = this.GetComponents<Collider2D>();
            foreach (Collider2D collider in this._allColliders)
            {
                if (!collider) continue;
                Vector2 offset = collider.offset;
                if (offset.x != 0f)
                {
                    offset.x = -offset.x;
                    collider.offset = offset;
                }
                if (collider is PolygonCollider2D polygon) MirrorPaths(polygon);
            }
        }

        private static void MirrorPaths(PolygonCollider2D polygon)
        {
            int pathCount = polygon.pathCount;
            for (int i = 0; i < pathCount; i++)
            {
                Vector2[] path = polygon.GetPath(i);
                for (int j = 0; j < path.Length; j++)
                {
                    Vector2 point = path[j];
                    point.x = -point.x;
                    path[j] = point;
                }
                polygon.SetPath(i, path);
            }
        }

        /// <summary>The midpoint of the collider's bottom edge in local space: the toe (ground contact point) or
        /// fingertip — where weapons get welded on. Returns <paramref name="fallback"/> when the collider isn't a box/capsule.</summary>
        public Vector2 LimbTipLocal(Vector2 fallback)
        {
            switch (this.Collider)
            {
                case BoxCollider2D box:
                    return box.offset + new Vector2(0f, -box.size.y * 0.5f);
                case CapsuleCollider2D capsule:
                    return capsule.offset + new Vector2(0f, -capsule.size.y * 0.5f);
                default:
                    return fallback;
            }
        }

        public Vector2 EquipmentAnchor => this.equipmentAnchor;

#if UNITY_EDITOR
        /// <summary>Editor-only: the equipment tooling writes the helmet anchor into the prefab.</summary>
        public void EditorSetEquipmentAnchor(Vector2 anchor) => this.equipmentAnchor = anchor;
#endif

        public static PartKind KindFromName(string name)
        {
            switch (name)
            {
                case "Torso":      return PartKind.Torso;
                case "Head":       return PartKind.Head;
                case "Hand_Left":  return PartKind.HandLeft;
                case "Hand_Right": return PartKind.HandRight;
                case "Foot_Left":  return PartKind.FootLeft;
                case "Foot_Right": return PartKind.FootRight;
                default:           return PartKind.Gear;
            }
        }
    }
}
