using System;
using Sandbox.Interaction;
using UnityEngine;

namespace _Project.Scripts.World
{
    /// <summary>
    /// The Erase tool and Reset. While <see cref="Active"/>, a tap removes the topmost placed object under the point
    /// (ranked by <see cref="BodyPicker.DrawOrderOf"/>), else a placed tile via <see cref="TileEraser"/>. The level's
    /// own floor is never registered in <see cref="PlacedObjects"/>, so it is never erased. A body the player is
    /// holding is let go first so no drag weld outlives it.
    /// </summary>
    public sealed class EraseTool : MonoBehaviour
    {
        /// <summary>Raised when <see cref="Active"/> changes.</summary>
        public event Action<bool> ActiveChanged;

        [SerializeField] private DragController drag;

        private bool _active;

        public DragController Drag { get => this.drag; set => this.drag = value; }

        /// <summary>Optional: erases placed tiles, cleared by Reset (null-safe).</summary>
        public ITileEraser TileEraser { get; set; }

        public bool Active
        {
            get => this._active;
            set
            {
                if (this._active == value) return;
                this._active = value;
                this.ActiveChanged?.Invoke(value);
            }
        }

        /// <summary>Erases whatever is on top at <paramref name="world"/>; false when nothing was there.</summary>
        public bool TryEraseAt(Vector2 world)
        {
            Collider2D[] hits = Physics2D.OverlapPointAll(world);
            GameObject bestRoot = null;
            long bestOrder = long.MinValue;
            for (int i = 0; i < hits.Length; i++)
            {
                Collider2D col = hits[i];
                if (!col) continue;
                GameObject root = PlacedObjects.RootOf(col.transform);
                if (!root) continue;
                // A trigger (a sensor or pickup zone) only counts for an object with no solid collider of its own.
                if (col.isTrigger && HasSolidCollider(root)) continue;
                long order = BodyPicker.DrawOrderOf(col);
                if (order <= bestOrder && bestRoot) continue;
                bestOrder = order;
                bestRoot = root;
            }

            if (bestRoot)
            {
                this.Remove(bestRoot);
                return true;
            }

            // a rope has no collider: pick its line (after bodies, before tiles)
            if (_Project.Scripts.Rope.RopeLink.TryEraseNear(world)) return true;
            return this.TileEraser != null && this.TileEraser.TryErase(world);
        }

        /// <summary>Reset: removes everything placed (grabs are dropped first).</summary>
        public void ResetAll()
        {
            if (this.drag) this.drag.ReleaseAll();
            PlacedObjects.DespawnAll();
            if (this.TileEraser != null) this.TileEraser.Clear();
        }

        private static bool HasSolidCollider(GameObject root)
        {
            Collider2D[] colliders = root.GetComponentsInChildren<Collider2D>();
            for (int i = 0; i < colliders.Length; i++)
            {
                if (colliders[i] && colliders[i].enabled && !colliders[i].isTrigger) return true;
            }
            return false;
        }

        private void Remove(GameObject root)
        {
            if (this.drag) this.drag.ReleaseGrabsOn(root.transform);
            PlacedObjects.Despawn(root);
        }
    }
}
