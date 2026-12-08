using System.Collections.Generic;
using _Project.Scripts.Tutorial.Core;

namespace _Project.Scripts.Tutorial
{
    /// <summary>Playable: every ad view starts the tutorial fresh, so checkpoints live only in memory
    /// (the game persisted them to PlayerPrefs).</summary>
    public sealed class InMemoryTutorialCheckpointStore : ITutorialCheckpointStore
    {
        private readonly HashSet<string> _completed = new HashSet<string>();
        private readonly Dictionary<string, int> _steps = new Dictionary<string, int>();

        public bool IsCompleted(string tutorialId) => this._completed.Contains(tutorialId);

        public int GetStep(string tutorialId) => this._steps.TryGetValue(tutorialId, out int step) ? step : 0;

        public void SaveStep(string tutorialId, int stepIndex) => this._steps[tutorialId] = stepIndex;

        public void SaveCompleted(string tutorialId) => this._completed.Add(tutorialId);

        public void Flush()
        {
        }
    }
}
