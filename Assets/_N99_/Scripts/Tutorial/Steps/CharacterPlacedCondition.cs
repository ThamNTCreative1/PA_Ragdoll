using System;
using _Project.Scripts.Tutorial.Core;
using Sandbox.Character;

namespace _Project.Scripts.Tutorial.Steps
{
    /// <summary>
    /// Satisfied the first time CharacterPlacementController.CharacterPlaced reports a valid handle.
    /// PlacedCharacter is assigned before the callback runs, so a subscriber (OnboardingTutorialController
    /// .OnStepEntered) can read it the same frame the step advances.
    /// </summary>
    public sealed class CharacterPlacedCondition : ITutorialStepCondition
    {
        private readonly CharacterPlacementController _placement;

        private Action _onSatisfied;
        private bool _isArmed;

        public CharacterPlacedCondition(CharacterPlacementController placement)
        {
            this._placement = placement;
        }

        public CharacterHandle PlacedCharacter { get; private set; }

        public void Arm(Action onSatisfied)
        {
            this._onSatisfied = onSatisfied;

            if (this._isArmed)
            {
                return;
            }

            this._isArmed = true;
            this._placement.CharacterPlaced += this.OnCharacterPlaced;
        }

        public void Disarm()
        {
            this._onSatisfied = null;

            if (!this._isArmed)
            {
                return;
            }

            this._isArmed = false;
            this._placement.CharacterPlaced -= this.OnCharacterPlaced;
        }

        private void OnCharacterPlaced(CharacterHandle handle)
        {
            if (!handle)
            {
                return;
            }

            this.PlacedCharacter = handle;

            Action callback = this._onSatisfied;
            this.Disarm();
            callback?.Invoke();
        }
    }
}
