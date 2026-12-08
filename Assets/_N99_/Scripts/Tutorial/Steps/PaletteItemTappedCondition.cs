using System;
using _Project.Scripts.Palette.UI;
using _Project.Scripts.Tutorial.Core;

namespace _Project.Scripts.Tutorial.Steps
{
    /// <summary>
    /// Satisfied the first time PalettePanelController.ItemSelected reports a matching category and
    /// item index. AnyItem lets a future tutorial arm on any item within a category, without a
    /// per-item condition of its own.
    /// </summary>
    public sealed class PaletteItemTappedCondition : ITutorialStepCondition
    {
        public const int AnyItem = -1;

        private readonly PalettePanelController _palette;
        private readonly string _categoryName;
        private readonly int _requiredItemIndex;

        private Action _onSatisfied;
        private bool _isArmed;

        public PaletteItemTappedCondition(PalettePanelController palette, string categoryName, int requiredItemIndex)
        {
            this._palette = palette;
            this._categoryName = categoryName;
            this._requiredItemIndex = requiredItemIndex;
        }

        public void Arm(Action onSatisfied)
        {
            this._onSatisfied = onSatisfied;

            if (this._isArmed)
            {
                return;
            }

            this._isArmed = true;
            this._palette.ItemSelected += this.OnItemSelected;
        }

        public void Disarm()
        {
            this._onSatisfied = null;

            if (!this._isArmed)
            {
                return;
            }

            this._isArmed = false;
            this._palette.ItemSelected -= this.OnItemSelected;
        }

        private void OnItemSelected(string category, int index)
        {
            if (string.CompareOrdinal(category, this._categoryName) != 0)
            {
                return;
            }

            if (this._requiredItemIndex != AnyItem && index != this._requiredItemIndex)
            {
                return;
            }

            Action callback = this._onSatisfied;
            this.Disarm();
            callback?.Invoke();
        }
    }
}
