using System;
using _Project.Scripts.Palette;
using _Project.Scripts.Tutorial.Core;
using Sandbox.Character;
using UnityEngine;

namespace _Project.Scripts.Tutorial.Steps
{
    /// <summary>
    /// Satisfied the first time CharacterPlacementController.ItemPlaced reports a Monster whose name matches the
    /// required prefab name (PlaceItem names the instance after its prefab). An empty name accepts any monster.
    /// A placed monster never raises CharacterPlaced, so CharacterPlacedCondition cannot be used here.
    /// </summary>
    public sealed class MonsterPlacedCondition : ITutorialStepCondition
    {
        private readonly CharacterPlacementController _placement;

        private Action _onSatisfied;
        private bool _isArmed;

        public MonsterPlacedCondition(CharacterPlacementController placement)
        {
            this._placement = placement;
        }

        /// <summary>Prefab name the next placement must match; set on step entry, before Arm.</summary>
        public string RequiredName { get; set; }

        public GameObject PlacedMonster { get; private set; }

        public void Arm(Action onSatisfied)
        {
            this._onSatisfied = onSatisfied;

            if (this._isArmed)
            {
                return;
            }

            this._isArmed = true;
            this._placement.ItemPlaced += this.OnItemPlaced;
        }

        public void Disarm()
        {
            this._onSatisfied = null;

            if (!this._isArmed)
            {
                return;
            }

            this._isArmed = false;
            this._placement.ItemPlaced -= this.OnItemPlaced;
        }

        private void OnItemPlaced(GameObject placed, PaletteItemKind kind)
        {
            if (!placed || kind != PaletteItemKind.Monster)
            {
                return;
            }

            if (!string.IsNullOrEmpty(this.RequiredName) && string.CompareOrdinal(placed.name, this.RequiredName) != 0)
            {
                return;
            }

            this.PlacedMonster = placed;

            Action callback = this._onSatisfied;
            this.Disarm();
            callback?.Invoke();
        }
    }
}
