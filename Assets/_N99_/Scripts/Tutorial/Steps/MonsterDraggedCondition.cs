using System;
using _Project.Scripts.Interaction;
using _Project.Scripts.Tutorial.Core;
using Sandbox.Interaction;
using UnityEngine;

namespace _Project.Scripts.Tutorial.Steps
{
    /// <summary>
    /// Satisfied by a drag that starts on the target monster's body (any of its parts) and ends without being
    /// cancelled. Which body counts is decided once, on the press edge. A monster has no CharacterHandle, so
    /// CharacterDraggedCondition cannot be used here.
    /// </summary>
    public sealed class MonsterDraggedCondition : ITutorialStepCondition
    {
        private readonly PointerGestureInput _gesture;
        private readonly Camera _camera;

        private Action _onSatisfied;
        private bool _isArmed;
        private bool _startedOnMonster;

        public MonsterDraggedCondition(PointerGestureInput gesture, Camera camera)
        {
            this._gesture = gesture;
            this._camera = camera;
        }

        /// <summary>Root of the monster to drag; set on step entry, before Arm.</summary>
        public Transform Target { get; set; }

        public void Arm(Action onSatisfied)
        {
            this._onSatisfied = onSatisfied;

            if (this._isArmed)
            {
                return;
            }

            this._isArmed = true;
            this._gesture.Pressed += this.OnPressed;
            this._gesture.Ended += this.OnEnded;
        }

        public void Disarm()
        {
            this._onSatisfied = null;

            if (!this._isArmed)
            {
                return;
            }

            this._isArmed = false;
            this._gesture.Pressed -= this.OnPressed;
            this._gesture.Ended -= this.OnEnded;
        }

        private void OnPressed(PointerGestureInfo info)
        {
            if (!this._camera || !this.Target)
            {
                this._startedOnMonster = false;
                return;
            }

            Rigidbody2D body = BodyPicker.Pick(Sandbox.Interaction.CameraMath.ScreenToWorld(this._camera, info.Position));
            this._startedOnMonster = body && body.transform.IsChildOf(this.Target);
        }

        private void OnEnded(PointerGestureInfo info)
        {
            bool satisfied = this._startedOnMonster && info.Kind == PointerGestureKind.Drag && !info.IsCanceled;
            this._startedOnMonster = false;

            if (!satisfied)
            {
                return;
            }

            Action callback = this._onSatisfied;
            this.Disarm();
            callback?.Invoke();
        }
    }
}
