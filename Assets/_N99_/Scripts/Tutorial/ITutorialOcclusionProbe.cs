using UnityEngine;

namespace _Project.Scripts.Tutorial
{
    /// <summary>
    /// Whether a screen point is covered by gameplay UI - defined as exactly what would make
    /// PointerGestureInput drop a press starting there. Kept as an interface so
    /// TutorialControllerBase never references UnityEngine.EventSystems (TECHSPEC §3 rule 3) and its
    /// EditMode tests can pass a fake. See TECHSPEC §4.3 (Revision 1).
    /// </summary>
    public interface ITutorialOcclusionProbe
    {
        bool IsCoveredByUi(Vector2 screenPoint);
    }
}
