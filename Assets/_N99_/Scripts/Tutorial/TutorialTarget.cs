using UnityEngine;

namespace _Project.Scripts.Tutorial
{
    /// <summary>
    /// A resolved tutorial anchor - a UI rect, a world point, or a UI hole with nothing to point at.
    /// TutorialControllerBase projects the anchor and the hole into screen space through the same
    /// private method, so every step (and every future tutorial) shares the exact same tracking math.
    /// </summary>
    public readonly struct TutorialTarget
    {
        public bool IsUi { get; }

        /// <summary>False only for a HoleOnly or a default target (Revision 7).</summary>
        public bool HasAnchor { get; }

        /// <summary>Null when !IsUi or !HasAnchor.</summary>
        public RectTransform Rect { get; }

        /// <summary>Null unless supplied by Ui(rect, holeRect) or HoleOnly (Revision 6).</summary>
        public RectTransform HoleRect { get; }

        /// <summary>Default when IsUi.</summary>
        public Vector2 WorldPoint { get; }

        private TutorialTarget(bool isUi, bool hasAnchor, RectTransform rect, RectTransform holeRect, Vector2 worldPoint)
        {
            this.IsUi = isUi;
            this.HasAnchor = hasAnchor;
            this.Rect = rect;
            this.HoleRect = holeRect;
            this.WorldPoint = worldPoint;
        }

        public static TutorialTarget Ui(RectTransform rect)
        {
            return new TutorialTarget(true, true, rect, null, default(Vector2));
        }

        public static TutorialTarget Ui(RectTransform rect, RectTransform holeRect)
        {
            return new TutorialTarget(true, true, rect, holeRect, default(Vector2));
        }

        public static TutorialTarget HoleOnly(RectTransform holeRect)
        {
            return new TutorialTarget(true, false, null, holeRect, default(Vector2));
        }

        public static TutorialTarget World(Vector2 worldPoint)
        {
            return new TutorialTarget(false, true, null, null, worldPoint);
        }
    }
}
