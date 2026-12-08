using System;
using UnityEngine;

namespace _Project.Scripts.Interaction
{
    /// <summary>
    /// Engine-free tap/hold/drag classifier for a single pointer. Fed positions and an explicit
    /// time value by its caller, so it is deterministic and drivable from an edit-mode test with
    /// no scene, no MonoBehaviour, and no Unity input APIs.
    /// </summary>
    public class PointerGestureMachine
    {
        public event Action<PointerGestureInfo> Pressed;
        public event Action<PointerGestureInfo> HoldBegan;
        public event Action<PointerGestureInfo> DragBegan;
        public event Action<PointerGestureInfo> DragMoved;
        public event Action<PointerGestureInfo> Ended;

        public PointerGestureState State { get; private set; } = PointerGestureState.Idle;

        public float HoldSeconds { get; set; } = 0.35f;

        private float _dragThreshold = 12f;
        private float _dragThresholdSqr = 144f;

        /// <summary>Distance from the press origin, in whatever unit the caller feeds Tick's position, that starts a drag.</summary>
        public float DragThreshold
        {
            get => this._dragThreshold;
            set
            {
                this._dragThreshold = value;
                this._dragThresholdSqr = value * value;
            }
        }

        private Vector2 _start;
        private Vector2 _position;
        private float _startTime;

        public void Press(Vector2 position, float time)
        {
            this._start = position;
            this._position = position;
            this._startTime = time;
            this.State = PointerGestureState.Pressed;
            this.Pressed?.Invoke(this.MakeInfo(PointerGestureKind.Tap, Vector2.zero, time, false));
        }

        public void Tick(Vector2 position, float time)
        {
            if (this.State == PointerGestureState.Idle) return;

            Vector2 delta = position - this._position;
            this._position = position;

            if (this.State == PointerGestureState.Pressed || this.State == PointerGestureState.Holding)
            {
                if ((position - this._start).sqrMagnitude > this._dragThresholdSqr)
                {
                    this.State = PointerGestureState.Dragging;
                    this.DragBegan?.Invoke(this.MakeInfo(PointerGestureKind.Drag, delta, time, false));
                }
            }

            switch (this.State)
            {
                case PointerGestureState.Dragging:
                {
                    if (delta.sqrMagnitude > 0f)
                    {
                        this.DragMoved?.Invoke(this.MakeInfo(PointerGestureKind.Drag, delta, time, false));
                    }
                    return;
                }
                case PointerGestureState.Pressed when (time - this._startTime) >= this.HoldSeconds:
                    this.State = PointerGestureState.Holding;
                    this.HoldBegan?.Invoke(this.MakeInfo(PointerGestureKind.Hold, delta, time, false));
                    break;
            }
        }

        public void Release(Vector2 position, float time)
        {
            if (this.State == PointerGestureState.Idle) return;

            Vector2 delta = position - this._position;
            this._position = position;
            PointerGestureKind kind = this.KindForState();
            this.State = PointerGestureState.Idle;
            this.Ended?.Invoke(this.MakeInfo(kind, delta, time, false));
        }

        public void Cancel(float time)
        {
            if (this.State == PointerGestureState.Idle) return;

            PointerGestureKind kind = this.KindForState();
            this.State = PointerGestureState.Idle;
            this.Ended?.Invoke(this.MakeInfo(kind, Vector2.zero, time, true));
        }

        private PointerGestureKind KindForState()
        {
            return this.State == PointerGestureState.Dragging ? PointerGestureKind.Drag
                : this.State == PointerGestureState.Holding ? PointerGestureKind.Hold
                : PointerGestureKind.Tap;
        }

        private PointerGestureInfo MakeInfo(PointerGestureKind kind, Vector2 delta, float time, bool isCanceled)
        {
            return new PointerGestureInfo(kind, this._start, this._position, delta, time - this._startTime, isCanceled);
        }
    }
}
