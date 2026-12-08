using System;
using Sandbox.Interaction;
using UnityEngine;

namespace _Project.Scripts.Rope
{
    /// <summary>
    /// Rope mode. First tap on a body = end A (body + local anchor); second tap on another body = end B, or on empty
    /// world = a fixed anchor point; then a <see cref="RopeLink"/> is created. A marker shows end A while waiting.
    /// Turning <see cref="Active"/> off (button again, Erase, arming an item, tab switch) cancels a pending end A.
    /// </summary>
    public sealed class RopeTool : MonoBehaviour
    {
        public event Action<bool> ActiveChanged;

        [SerializeField] private Sprite ropeSprite;
        [SerializeField] private Sprite anchorSprite;
        [SerializeField] private Material spriteMaterial;
        [SerializeField] private Transform root;

        private bool _active;
        private Rigidbody2D _pending;
        private Vector2 _pendingLocal;
        private SpriteRenderer _marker;

        public void Configure(Sprite rope, Sprite anchor, Material material, Transform parent)
        {
            this.ropeSprite = rope; this.anchorSprite = anchor; this.spriteMaterial = material; this.root = parent;
        }

        private static RopeTool s_instance;

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => s_instance = null;

        private void OnEnable() { s_instance = this; }

        private void OnDisable() { if (s_instance == this) s_instance = null; }

        /// <summary>Cancels the pending end A when its body is under <paramref name="root"/>.</summary>
        public static void CancelPendingUnder(Transform root)
        {
            RopeTool t = s_instance;
            if (t && t._pending && t._pending.transform.IsChildOf(root)) t.CancelPending();
        }

        public bool HasPending => this._pending;

        public bool Active
        {
            get => this._active;
            set
            {
                if (this._active == value) return;
                this._active = value;
                if (!value) this.CancelPending();
                this.ActiveChanged?.Invoke(value);
            }
        }

        /// <summary>Handles a committed tap in rope mode. True when it did something.</summary>
        public bool HandleTap(Vector2 world)
        {
            if (!this._active) return false;
            Rigidbody2D body = BodyPicker.Pick(world);
            if (!this._pending)
            {
                if (!body) return false;
                this._pending = body;
                this._pendingLocal = body.transform.InverseTransformPoint(world);
                this.ShowMarker();
                return true;
            }

            if (body == this._pending) return false;
            Vector2 a = this._pending.transform.TransformPoint(this._pendingLocal);
            RopeLink link = RopeLink.Create(this._pending, a, body, world, this.ropeSprite, this.anchorSprite, this.spriteMaterial, this.root);
            this.CancelPending();
            return link;
        }

        private void ShowMarker()
        {
            if (!this._marker && this.anchorSprite)
            {
                var go = new GameObject("RopeMarker");
                if (this.root) go.transform.SetParent(this.root, false);
                this._marker = go.AddComponent<SpriteRenderer>();
                this._marker.sprite = this.anchorSprite;
                if (this.spriteMaterial) this._marker.sharedMaterial = this.spriteMaterial;
                this._marker.sortingOrder = 30001;
            }
            if (this._marker) this._marker.gameObject.SetActive(true);
            this.UpdateMarker();
        }

        private void UpdateMarker()
        {
            if (this._marker) this._marker.transform.position = this._pending.transform.TransformPoint(this._pendingLocal);
        }

        private void CancelPending()
        {
            this._pending = null;
            if (this._marker) this._marker.gameObject.SetActive(false);
        }

        private void LateUpdate()
        {
            if (!this._pending) return;
            if (!this._pending.gameObject.activeInHierarchy) this.CancelPending();
            else this.UpdateMarker();
        }
    }
}
