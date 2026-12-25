using System;
using _Project.Scripts.Interaction;
using _Project.Scripts.Tutorial.Core;
using Sandbox.Character;
using Sandbox.Interaction;
using UnityEngine;

namespace _Project.Scripts.Tutorial.Steps
{
    /// <summary>
    /// Satisfied by a drag that starts on any character's body (not only the one placed in step 2)
    /// and ends without being cancelled. Which body counts is decided once, on the press edge - see
    /// OnPressed - never re-evaluated per frame.
    /// </summary>
    public sealed class CharacterDraggedCondition : ITutorialStepCondition
    {
        private readonly PointerGestureInput _gesture;
        private readonly Camera _camera;

        private Action _onSatisfied;
        private bool _isArmed;
        private bool _startedOnCharacter;

        public CharacterDraggedCondition(PointerGestureInput gesture, Camera camera)
        {
            this._gesture = gesture;
            this._camera = camera;
        }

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
            if (!this._camera)
            {
                this._startedOnCharacter = false;
                return;
            }

            Rigidbody2D body = BodyPicker.Pick(Sandbox.Interaction.CameraMath.ScreenToWorld(this._camera, info.Position));
            this._startedOnCharacter = body && body.GetComponentInParent<CharacterHandle>();
        }

        private void OnEnded(PointerGestureInfo info)
        {
            bool satisfied = this._startedOnCharacter && info.Kind == PointerGestureKind.Drag && !info.IsCanceled;
            this._startedOnCharacter = false;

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
