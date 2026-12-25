using UnityEngine;
using UnityEngine.UI;

namespace _Project.Scripts.Tutorial
{
    /// <summary>
    /// Full-stretch overlay image that blocks every raycast except inside one screen-space hole.
    /// The hole stays in screen pixels end to end - SetTarget on TutorialOverlayHost hands it screen
    /// pixels straight from TutorialControllerBase's projection, so this class needs no aspect-ratio
    /// or reference-unit conversion of its own.
    /// </summary>
    [RequireComponent(typeof(Image))]
    public sealed class TutorialInputBlocker : MonoBehaviour, ICanvasRaycastFilter
    {
        internal System.Func<Vector2, bool> CanGrabAt;
        private bool _hasHole;
        private Rect _holeScreenRect;
        private bool _isCircular;

        /// <summary>Makes the hole the ellipse inscribed in its rect. Takes effect on the next raycast.</summary>
        public void SetCircular(bool isCircular)
        {
            this._isCircular = isCircular;
        }

        /// <summary>Opens a hole at screenRect (screen pixels). Raycasts inside it pass through.</summary>
        public void SetHole(Rect screenRect)
        {
            this._holeScreenRect = screenRect;
            this._hasHole = true;
        }

        /// <summary>Closes the hole, so the whole screen is blocked again.</summary>
        public void ClearHole()
        {
            this._hasHole = false;
        }

        public bool IsRaycastLocationValid(Vector2 screenPoint, Camera eventCamera)
        {
            // A large monster can extend well beyond the hand hint, even outside the camera.
            if (this.CanGrabAt != null && this.CanGrabAt(screenPoint)) return false;
            if (!this._hasHole)
            {
                return true;
            }

            return !this.HoleContains(screenPoint);
        }

        private bool HoleContains(Vector2 screenPoint)
        {
            if (!this._isCircular)
            {
                return this._holeScreenRect.Contains(screenPoint);
            }

            Vector2 halfSize = this._holeScreenRect.size * 0.5f;
            if (halfSize.x <= 0f || halfSize.y <= 0f)
            {
                return false;
            }

            Vector2 offset = screenPoint - this._holeScreenRect.center;
            float x = offset.x / halfSize.x;
            float y = offset.y / halfSize.y;
            return ((x * x) + (y * y)) <= 1f;
        }
    }
}
