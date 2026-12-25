using _Project.Scripts.World;
using Sandbox.Character;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Weapon
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// How a weapon sits in a human's hand (source WeaponPickup.Attach / SyncWithHand / Release, without the
    /// HumanWeaponHolder policy class): no joint, the weapon is made KINEMATIC, moved to the Weapon layer (which
    /// meets no body part, so it never shoves its own holder), parented into the human's root (inside its
    /// SortingGroup, one order below the holding hand) and re-posed on the fingertip every FixedUpdate (physics
    /// pose) and LateUpdate (drawn pose). Grip convention as the source: HandHeldAnchor's +Y is laid along the
    /// hand's -Y (shoulder to fingertip), the anchor point on the fingertip (<see cref="RagdollPart.LimbTipLocal"/>);
    /// a human facing left mirrors the weapon about the forearm (localScale.y = -1).
    ///
    /// <see cref="Release"/> restores everything it changed (body type, layers, parent, sorting, any aim pose it
    /// wrote) and re-registers the weapon as a loose placed item. It runs when the holder dies, the hand comes off,
    /// the holder is erased / reset / pooled (<see cref="WeaponBody.ReleaseAll"/>) or the weapon itself is erased.
    /// Plain class owned by <see cref="WeaponBody"/>, not a component.
    /// </summary>
    public sealed class WeaponHold
    {
        /// <summary>The weapon draws this many sorting steps below the hand that holds it (source).</summary>
        public const int SortingOrderBelowHand = 1;

        private readonly WeaponBody _weapon;
        private readonly SpriteRenderer[] _sprites;
        private readonly int[] _savedOrders;
        private readonly int[] _savedSortingLayers;
        private readonly Transform[] _layerTargets;
        private readonly int[] _savedLayers;
        private readonly Vector2 _anchorLocalPos;
        private readonly float _anchorLocalAngle;
        private readonly float _baseScaleY;

        private Ragdoll _holder;
        private CharacterLife _life;
        private RagdollPart _hand;
        private Vector2 _tipLocal;
        private Transform _homeParent;
        private RigidbodyType2D _savedBodyType = RigidbodyType2D.Dynamic;
        private bool _mirrored;
        private bool _aimApplied;
        private int _appliedOrder = int.MinValue;

        public WeaponHold(WeaponBody weapon)
        {
            this._weapon = weapon;
            this._sprites = weapon.GetComponentsInChildren<SpriteRenderer>(true);
            this._savedOrders = new int[this._sprites.Length];
            this._savedSortingLayers = new int[this._sprites.Length];
            this._layerTargets = weapon.GetComponentsInChildren<Transform>(true);
            this._savedLayers = new int[this._layerTargets.Length];
            this._homeParent = weapon.transform.parent;

            Transform t = weapon.transform;
            this._baseScaleY = Mathf.Abs(t.localScale.y) < 1e-4f ? 1f : Mathf.Abs(t.localScale.y);
            this._mirrored = t.localScale.y < 0f;
            Transform anchor = weapon.HandHeldAnchor;
            if (anchor && anchor.parent == t)
            {
                this._anchorLocalPos = anchor.localPosition;
                this._anchorLocalAngle = anchor.localEulerAngles.z;
            }
            else if (anchor)
            {
                this._anchorLocalPos = t.InverseTransformPoint(anchor.position);
                this._anchorLocalAngle = (Quaternion.Inverse(t.rotation) * anchor.rotation).eulerAngles.z;
            }
        }

        public bool IsHeld => this._hand;
        public Ragdoll Holder => this._holder;
        public RagdollPart Hand => this._hand;
        public bool IsMirrored => this._mirrored;

        /// <summary>Holder present, not dead, and the hand still on its body.</summary>
        public bool HolderAlive => this._hand && this._holder && this._hand.Owner == this._holder
                                   && this._hand.gameObject.activeInHierarchy && (!this._life || !this._life.IsDead);

        /// <summary>+1 facing right, -1 facing left.</summary>
        public float FacingSign => this._holder && CharacterMirror.IsMirrored(this._holder) ? -1f : 1f;

        // ------------------------------------------------------------------ pickup

        /// <summary>
        /// Source pickup rule: a loose weapon touching a part of a living human takes the nearest free hand of that
        /// human. Returns the hand taken, or null.
        /// </summary>
        public static RagdollPart FreeHandFor(Ragdoll human, Vector2 near)
        {
            if (!human || !human.Torso || human.Torso.gameObject.layer != WeaponSystem.RagdollLayer) return null;
            if (!WeaponSystem.IsAlive(human)) return null;
            RagdollPart left = IsHandFree(human.HandLeft) ? human.HandLeft : null;
            RagdollPart right = IsHandFree(human.HandRight) ? human.HandRight : null;
            if (!left) return right;
            if (!right) return left;
            float dl = (left.Rigidbody.position - near).sqrMagnitude;
            float dr = (right.Rigidbody.position - near).sqrMagnitude;
            return dl <= dr ? left : right;
        }

        public static bool IsHandFree(RagdollPart hand)
        {
            if (!hand || !hand.Rigidbody) return false;
            var weapons = WeaponSystem.Weapons;
            for (int i = 0; i < weapons.Count; i++)
            {
                if (weapons[i] && weapons[i].HoldingHand == hand) return false;
            }
            return true;
        }

        public void Attach(Ragdoll holder, RagdollPart hand)
        {
            if (this._hand || !holder || !hand) return;
            Rigidbody2D body = this._weapon.Body;
            this._holder = holder;
            this._life = holder.GetComponent<CharacterLife>();
            this._hand = hand;
            this._tipLocal = hand.LimbTipLocal(new Vector2(0f, -0.5f));
            if (this._weapon.transform.parent != holder.transform) this._homeParent = this._weapon.transform.parent;

            this._savedBodyType = body.bodyType;
            body.linearVelocity = Vector2.zero;
            body.angularVelocity = 0f;
            body.bodyType = RigidbodyType2D.Kinematic;

            int heldLayer = WeaponSystem.WeaponLayer;
            for (int i = 0; i < this._layerTargets.Length; i++)
            {
                if (!this._layerTargets[i]) continue;
                this._savedLayers[i] = this._layerTargets[i].gameObject.layer;
                if (heldLayer >= 0) this._layerTargets[i].gameObject.layer = heldLayer;
            }
            for (int i = 0; i < this._sprites.Length; i++)
            {
                if (!this._sprites[i]) continue;
                this._savedOrders[i] = this._sprites[i].sortingOrder;
                this._savedSortingLayers[i] = this._sprites[i].sortingLayerID;
            }

            this._weapon.transform.SetParent(holder.transform, true);
            this._appliedOrder = int.MinValue;
            this._mirrored = CharacterMirror.IsMirrored(holder);
            this.ApplyMirrorScale();
            this.Sync();
        }

        // ------------------------------------------------------------------ follow

        /// <summary>Before the physics step: mirror with the holder, teleport the body onto the hand, sort under it.</summary>
        public void Sync()
        {
            if (!this._hand) return;
            bool mirrored = CharacterMirror.IsMirrored(this._holder);
            if (mirrored != this._mirrored)
            {
                this._mirrored = mirrored;
                this.ApplyMirrorScale();
            }

            Rigidbody2D hand = this._hand.Rigidbody;
            Vector2 position;
            float angle;
            this.PoseFor(hand.position, hand.rotation, out position, out angle);
            Rigidbody2D body = this._weapon.Body;
            body.position = position;
            body.rotation = angle;
            this.ApplyTransformPose(position, angle);

            SpriteRenderer handSprite = this._hand.Sprite;
            if (!handSprite) return;
            int target = handSprite.sortingOrder - SortingOrderBelowHand;
            if (target == this._appliedOrder) return;
            this._appliedOrder = target;
            for (int i = 0; i < this._sprites.Length; i++)
            {
                if (!this._sprites[i]) continue;
                this._sprites[i].sortingLayerID = handSprite.sortingLayerID;
                this._sprites[i].sortingOrder = target;
            }
        }

        /// <summary>After the physics step: draw the weapon on the hand's drawn transform.</summary>
        public void LateSync()
        {
            if (!this._hand) return;
            Transform hand = this._hand.transform;
            Vector2 position;
            float angle;
            this.PoseFor(hand.position, hand.eulerAngles.z, out position, out angle);
            this.ApplyTransformPose(position, angle);
        }

        // Source GripAngle / PoseFor: unmirrored, anchor +Y along the hand's -Y (hand + 180 - a); mirrored, hand + a.
        private void PoseFor(Vector2 handPosition, float handRotation, out Vector2 position, out float angle)
        {
            angle = this._mirrored ? handRotation + this._anchorLocalAngle : handRotation + 180f - this._anchorLocalAngle;
            Vector2 tipWorld = handPosition + Rotate(this._tipLocal, handRotation);
            Vector2 anchor = this._mirrored ? new Vector2(this._anchorLocalPos.x, -this._anchorLocalPos.y) : this._anchorLocalPos;
            anchor = new Vector2(anchor.x, anchor.y * this._baseScaleY);
            position = tipWorld - Rotate(anchor, angle);
        }

        private void ApplyTransformPose(Vector2 position, float angle)
        {
            Transform t = this._weapon.transform;
            t.SetPositionAndRotation(new Vector3(position.x, position.y, t.position.z), Quaternion.Euler(0f, 0f, angle));
        }

        private void ApplyMirrorScale()
        {
            Transform t = this._weapon.transform;
            Vector3 s = t.localScale;
            s.y = this._mirrored ? -this._baseScaleY : this._baseScaleY;
            t.localScale = s;
        }

        // ------------------------------------------------------------------ aim

        /// <summary>Turns the holding hand toward <paramref name="worldAngle"/> with <paramref name="gain"/>
        /// (the holder's pose, consumed by Ragdoll.Tick; source HumanWeaponAim).</summary>
        public void ApplyAim(float worldAngle, float gain)
        {
            if (!this._hand || !this._holder) return;
            RagdollPose pose = RagdollPose.Stand;
            if (this._hand.Kind == PartKind.HandLeft)
            {
                pose.AimWorldAngle = worldAngle;
                pose.AimTorqueGain = gain;
            }
            else
            {
                pose.AimRightWorldAngle = worldAngle;
                pose.AimRightTorqueGain = gain;
            }
            this._holder.Apply(pose);
            this._aimApplied = true;
        }

        public void ClearAim()
        {
            if (!this._aimApplied) return;
            this._aimApplied = false;
            if (this._holder && (!this._life || !this._life.IsDead)) this._holder.Apply(RagdollPose.Stand);
        }

        // ------------------------------------------------------------------ release

        /// <summary>
        /// Drops the weapon loose: physics back on (with the hand's velocity when it is still simulated), original
        /// layers / sorting / parent, the aim pose cleared, registered as a placed item again. Idempotent.
        /// <paramref name="canReparent"/> is false only from OnDisable (Unity refuses SetParent mid-deactivation).
        /// </summary>
        public void Release(bool canReparent)
        {
            if (!this._hand) return;
            RagdollPart hand = this._hand;
            this.ClearAim();
            this._hand = null;
            this._holder = null;
            this._life = null;

            for (int i = 0; i < this._layerTargets.Length; i++)
            {
                if (this._layerTargets[i]) this._layerTargets[i].gameObject.layer = this._savedLayers[i];
            }
            for (int i = 0; i < this._sprites.Length; i++)
            {
                if (!this._sprites[i]) continue;
                this._sprites[i].sortingLayerID = this._savedSortingLayers[i];
                this._sprites[i].sortingOrder = this._savedOrders[i];
            }
            this._appliedOrder = int.MinValue;

            Rigidbody2D body = this._weapon.Body;
            body.bodyType = this._savedBodyType;
            Rigidbody2D handBody = hand ? hand.Rigidbody : null;
            if (handBody && handBody.simulated && body.bodyType == RigidbodyType2D.Dynamic)
            {
                // Source: GetPointVelocity at the weapon (v + w x r), written out.
                Vector2 r = body.position - handBody.position;
                float w = handBody.angularVelocity * Mathf.Deg2Rad;
                body.linearVelocity = handBody.linearVelocity + new Vector2(-w * r.y, w * r.x);
                body.angularVelocity = handBody.angularVelocity;
            }

            if (canReparent)
            {
                Transform home = this._homeParent;
                this._weapon.transform.SetParent(home, true);
                if (this._weapon.gameObject.activeInHierarchy) PlacedObjects.Register(this._weapon.gameObject);
            }
        }

        private static Vector2 Rotate(Vector2 v, float degrees)
        {
            float r = degrees * Mathf.Deg2Rad;
            float c = Mathf.Cos(r);
            float s = Mathf.Sin(r);
            return new Vector2(v.x * c - v.y * s, v.x * s + v.y * c);
        }
    }
}
