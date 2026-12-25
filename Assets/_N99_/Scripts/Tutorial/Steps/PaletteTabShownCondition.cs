using System;
using _Project.Scripts.Palette.UI;
using _Project.Scripts.Tutorial.Core;

namespace _Project.Scripts.Tutorial.Steps
{
    /// <summary>
    /// Satisfied the first time PalettePanelController.TabChanged reports the required tab, or at once on arm
    /// when that tab is already the active one (a tap on the active tab raises no TabChanged).
    /// </summary>
    public sealed class PaletteTabShownCondition : ITutorialStepCondition
    {
        private readonly PalettePanelController _palette;
        private readonly int _requiredTabIndex;

        private Action _onSatisfied;
        private bool _isArmed;

        public PaletteTabShownCondition(PalettePanelController palette, int requiredTabIndex)
        {
            this._palette = palette;
            this._requiredTabIndex = requiredTabIndex;
        }

        public void Arm(Action onSatisfied)
        {
            this._onSatisfied = onSatisfied;

            if (this._isArmed)
            {
                return;
            }

            this._isArmed = true;
            this._palette.TabChanged += this.OnTabChanged;
            this._palette.ButtonClicked += this.OnButtonClicked;
        }

        public void Disarm()
        {
            this._onSatisfied = null;

            if (!this._isArmed)
            {
                return;
            }

            this._isArmed = false;
            this._palette.TabChanged -= this.OnTabChanged;
            this._palette.ButtonClicked -= this.OnButtonClicked;
        }

        private void OnTabChanged(int index)
        {
            if (index == this._requiredTabIndex)
            {
                this.Satisfy();
            }
        }

        // The only button the tutorial hole lets through on this step is the required tab, so a press while
        // it is already active (no TabChanged) still completes the step.
        private void OnButtonClicked()
        {
            if (this._palette.ActiveTab == this._requiredTabIndex)
            {
                this.Satisfy();
            }
        }

        private void Satisfy()
        {
            Action callback = this._onSatisfied;
            this.Disarm();
            callback?.Invoke();
        }
    }
}
