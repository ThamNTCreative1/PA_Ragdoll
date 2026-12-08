using UnityEngine;

namespace _Project.Scripts.Interaction
{
    public readonly struct PointerGestureInfo
    {
        public readonly PointerGestureKind Kind;
        public readonly Vector2 StartPosition;
        public readonly Vector2 Position;
        public readonly Vector2 Delta;
        public readonly float Duration;
        public readonly bool IsCanceled;

        public PointerGestureInfo(PointerGestureKind kind, Vector2 startPosition, Vector2 position, Vector2 delta, float duration, bool isCanceled)
        {
            this.Kind = kind;
            this.StartPosition = startPosition;
            this.Position = position;
            this.Delta = delta;
            this.Duration = duration;
            this.IsCanceled = isCanceled;
        }
    }
}