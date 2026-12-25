using System.Collections.Generic;
using UnityEngine;
using UnityEngine.EventSystems;

namespace _Project.Scripts.Tutorial
{
    /// <summary>
    /// Concrete ITutorialOcclusionProbe backed by EventSystem.RaycastAll - the exact mechanism
    /// PointerGestureInput.IsOverUi uses to decide whether a press reaches the world
    /// (Sandbox.Interaction.PointerGestureInput.cs:223-231), so the two never disagree. A point counts
    /// as covered when at least one raycast hit's GameObject is not a child of ignoredRoot - the
    /// tutorial's own overlay root, which must never mark itself as the thing blocking the player.
    /// See TECHSPEC §4.3 (Revision 1).
    /// </summary>
    public sealed class EventSystemOcclusionProbe : ITutorialOcclusionProbe
    {
        // Reused every call so a per-frame world-target probe allocates nothing (§5.5). Instance
        // fields, not static, so no destroyed UI reference stays reachable from a static root once the
        // overlay (and this probe with it) is gone.
        private readonly List<RaycastResult> _raycastResults = new List<RaycastResult>();
        private readonly Transform _ignoredRoot;

        private PointerEventData _pointerEventData;
        private EventSystem _pointerEventDataOwner;

        public EventSystemOcclusionProbe(Transform ignoredRoot)
        {
            this._ignoredRoot = ignoredRoot;
        }

        public bool IsCoveredByUi(Vector2 screenPoint)
        {
            EventSystem eventSystem = EventSystem.current;
            if (!eventSystem)
            {
                return false;
            }

            this.EnsurePointerEventData(eventSystem);
            this._pointerEventData.position = screenPoint;

            this._raycastResults.Clear();
            eventSystem.RaycastAll(this._pointerEventData, this._raycastResults);

            bool isCovered = this.HasUnexcludedHit();

            this._raycastResults.Clear();
            return isCovered;
        }

        private bool HasUnexcludedHit()
        {
            // A destroyed overlay root excludes nothing, so any hit counts as covering (the controller
            // is no longer ticking by then, per §4.3).
            bool excludesNothing = !this._ignoredRoot;

            for (int i = 0; i < this._raycastResults.Count; i++)
            {
                if (excludesNothing || !this._raycastResults[i].gameObject.transform.IsChildOf(this._ignoredRoot))
                {
                    return true;
                }
            }

            return false;
        }

        private void EnsurePointerEventData(EventSystem eventSystem)
        {
            if (this._pointerEventData != null && this._pointerEventDataOwner == eventSystem)
            {
                return;
            }

            this._pointerEventDataOwner = eventSystem;
            this._pointerEventData = new PointerEventData(eventSystem);
        }
    }
}
