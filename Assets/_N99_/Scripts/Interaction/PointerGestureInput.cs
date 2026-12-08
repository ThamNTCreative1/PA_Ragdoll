using System;
using System.Collections.Generic;
using _Project.Scripts.Interaction;
using UnityEngine;
using UnityEngine.EventSystems;

namespace Sandbox.Interaction
{
    /// <summary>
    /// Reads the generated GameInput actions (Press + PointerMove) and drives a
    /// PointerGestureMachine, re-exposing its events. Guarantees Press/PointerMove stay scoped
    /// to a single latched device — two independently-resolved InputActions can otherwise
    /// desync when a mouse and a touchscreen are both active — and drops a press that starts
    /// over UI before it ever reaches the machine.
    /// </summary>
    public class PointerGestureInput : MonoBehaviour
    {
        const float ReferenceHeight = 720f;

        [Tooltip("Seconds a stationary press must last before it counts as a hold.")]
        [SerializeField] private float holdSeconds = 0.35f;

        [Tooltip("Movement that starts a drag, in pixels at a 720-pixel-tall screen. Scaled to the real screen at runtime.")]
        [SerializeField] private float dragThreshold = 12f;

        private readonly PointerGestureMachine _machine = new PointerGestureMachine();
        private static readonly List<RaycastResult> UiRaycastResults = new List<RaycastResult>();

        // Playable port: legacy UnityEngine.Input instead of the generated GameInput actions (Luna has no Input System).
        private bool _isActive;
        private int _fingerId = -1; // -1 = mouse
        private Vector2 _latestPosition;
        private int _screenHeight;

        public PointerGestureState State => this._machine.State;

        /// <summary>Whether a pointer is currently pressed. False between presses, and on a
        /// touchscreen there is no meaningful position once every finger has lifted.</summary>
        public bool HasActivePointer => this._isActive;

        /// <summary>The latest known screen-space pointer position. Only updated while
        /// HasActivePointer is true - it holds the last value once the pointer is released.</summary>
        public Vector2 PointerPosition => this._latestPosition;

        public event Action<PointerGestureInfo> Pressed
        {
            add => this._machine.Pressed += value;
            remove => this._machine.Pressed -= value;
        }

        public event Action<PointerGestureInfo> HoldBegan
        {
            add => this._machine.HoldBegan += value;
            remove => this._machine.HoldBegan -= value;
        }

        public event Action<PointerGestureInfo> DragBegan
        {
            add => this._machine.DragBegan += value;
            remove => this._machine.DragBegan -= value;
        }

        public event Action<PointerGestureInfo> DragMoved
        {
            add => this._machine.DragMoved += value;
            remove => this._machine.DragMoved -= value;
        }

        public event Action<PointerGestureInfo> Ended
        {
            add => this._machine.Ended += value;
            remove => this._machine.Ended -= value;
        }

        private void Awake()
        {
            this._machine.HoldSeconds = this.holdSeconds;
            this.ApplyDragThreshold();
        }

        private void OnDisable()
        {
            this.CancelActive(Time.unscaledTime);
        }

        private void OnValidate()
        {
            if (!Application.isPlaying) return;
            this._machine.HoldSeconds = this.holdSeconds;
            this.ApplyDragThreshold();
        }

        private void ApplyDragThreshold()
        {
            this._screenHeight = Screen.height;
            this._machine.DragThreshold = this.dragThreshold * (this._screenHeight / ReferenceHeight);
        }

        private void Update()
        {
            if (Screen.height != this._screenHeight)
                this.ApplyDragThreshold();

            // A pinch takes over the finger this gesture was following: cancelled, so the pan stops and a
            // tap never commits a spawn or an erase.
            if (this._isActive && TwoFingerPinch.IsActive)
            {
                this.CancelActive(Time.unscaledTime);
                return;
            }

            if (!this._isActive)
            {
                this.TryBeginPress();
                return;
            }

            if (LegacyPointer.TryRead(this._fingerId, out Vector2 position, out bool released))
            {
                this._latestPosition = position;
                if (released)
                {
                    this._isActive = false;
                    this._machine.Release(position, Time.unscaledTime);
                    return;
                }
                this._machine.Tick(this._latestPosition, Time.unscaledTime);
            }
            else
            {
                this.CancelActive(Time.unscaledTime);
            }
        }

        private void TryBeginPress()
        {
            if (TwoFingerPinch.IsActive) return;
            if (!LegacyPointer.TryGetNewPress(out int fingerId, out Vector2 position)) return;
            if (IsOverUi(position)) return;

            this._isActive = true;
            this._fingerId = fingerId;
            this._latestPosition = position;
            this._machine.Press(this._latestPosition, Time.unscaledTime);
        }

        private void CancelActive(float time)
        {
            if (!this._isActive) return;
            this._isActive = false;
            this._machine.Cancel(time);
        }

        private void OnApplicationFocus(bool hasFocus)
        {
            if (!hasFocus) this.CancelActive(Time.unscaledTime);
        }

        private void OnApplicationPause(bool isPaused)
        {
            if (isPaused) this.CancelActive(Time.unscaledTime);
        }

        /// <summary>
        /// Whether a screen position lands on a raycastable UI element. Position-based rather
        /// than pointer-id-based, so the same check covers the Editor mouse and a real
        /// touchscreen without branching. Returns false with no EventSystem in the scene. Shared with
        /// DragController so a press on UI reaches neither gestures nor grabs.
        /// </summary>
        internal static bool IsOverUi(Vector2 screenPosition)
        {
            if (!EventSystem.current) 
                return false;

            PointerEventData pointerData = new PointerEventData(EventSystem.current) { position = screenPosition };
            UiRaycastResults.Clear();
            EventSystem.current.RaycastAll(pointerData, UiRaycastResults);
            return UiRaycastResults.Count > 0;
        }
    }
}
