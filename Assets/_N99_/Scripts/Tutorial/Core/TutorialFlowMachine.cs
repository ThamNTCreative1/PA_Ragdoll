using System;

namespace _Project.Scripts.Tutorial.Core
{
    /// <summary>
    /// Drives a tutorial's step sequence. Owns no gameplay or presentation knowledge - it only tracks
    /// which step index is current and raises events when that changes. TutorialControllerBase is the
    /// only intended caller; CurrentStep starts at -1 (not running) and reaches StepCount once on
    /// completion (IsCompleted), never beyond, so Enter/Advance can safely no-op past that point instead
    /// of the caller having to guard every call site itself.
    /// </summary>
    public sealed class TutorialFlowMachine
    {
        public event Action<int> StepEntered;

        public event Action Completed;

        public int StepCount { get; }

        public int CurrentStep { get; private set; }

        public bool IsRunning => this.CurrentStep >= 0 && this.CurrentStep < this.StepCount;

        public bool IsCompleted => this.CurrentStep == this.StepCount;

        public TutorialFlowMachine(int stepCount)
        {
            if (stepCount < 1)
            {
                throw new ArgumentOutOfRangeException(nameof(stepCount));
            }

            this.StepCount = stepCount;
            this.CurrentStep = -1;
        }

        /// <summary>No-op once completed (guards teardown races). Otherwise throws when stepIndex is
        /// outside [0, StepCount). Re-entering the current step or an earlier step (rewind) is legal.
        /// State is updated before StepEntered is raised, so a handler always reads the new state.</summary>
        public void Enter(int stepIndex)
        {
            if (this.IsCompleted)
            {
                return;
            }

            if (stepIndex < 0 || stepIndex >= this.StepCount)
            {
                throw new ArgumentOutOfRangeException(nameof(stepIndex));
            }

            this.CurrentStep = stepIndex;
            this.StepEntered?.Invoke(stepIndex);
        }

        /// <summary>No-op unless IsRunning. On the last step this completes the machine and raises
        /// Completed exactly once; otherwise it behaves as Enter(CurrentStep + 1).</summary>
        public void Advance()
        {
            if (!this.IsRunning)
            {
                return;
            }

            if (this.CurrentStep == this.StepCount - 1)
            {
                this.CurrentStep = this.StepCount;
                this.Completed?.Invoke();
                return;
            }

            this.Enter(this.CurrentStep + 1);
        }
    }
}
