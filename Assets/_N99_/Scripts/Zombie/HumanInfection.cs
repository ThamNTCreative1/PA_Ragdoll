using Sandbox.Character;
using UnityEngine;

namespace Sandbox.Zombie
{
    /// <summary>
    /// On the root of Base_Character (written by N99ZombieSetup): the roster this character converts through, and
    /// whether a conversion has already been asked for (so a human is converted once, however many bites land in the
    /// same step). Spawn reset brings every part's <see cref="InfectionCounter"/> back to full, so a pooled human
    /// never comes back half infected.
    /// </summary>
    [DisallowMultipleComponent]
    public class HumanInfection : MonoBehaviour, ICharacterSpawnReset
    {
        [Tooltip("Human_N <-> Zombie_N table (Settings/Character/CharacterRoster, built from the Character tab).")]
        public CharacterRoster Roster;

        /// <summary>A conversion was requested for this body; no bite counts on it any more until it is respawned.</summary>
        public bool IsInfected { get; private set; }

        private void Awake() => this.Initialize();

        public void Initialize()
        {
            this.IsInfected = false;
            foreach (InfectionCounter counter in this.GetComponentsInChildren<InfectionCounter>(true)) counter.ResetLife();
        }

        internal void MarkInfected() => this.IsInfected = true;

        /// <summary>The conversion did not happen: the body stays a biteable human.</summary>
        internal void ClearInfected() => this.IsInfected = false;
    }
}
