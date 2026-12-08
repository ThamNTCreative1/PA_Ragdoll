namespace _Project.Scripts.Tutorial.Core
{
    /// <summary>
    /// Where tutorial progress survives between sessions. Carries no save policy of its own - the
    /// controller decides whether and when to call SaveStep; see TutorialSavePolicy.
    /// </summary>
    public interface ITutorialCheckpointStore
    {
        bool IsCompleted(string tutorialId);

        /// <summary>Returns -1 when no step has been saved for this tutorial.</summary>
        int GetStep(string tutorialId);

        void SaveStep(string tutorialId, int stepIndex);

        /// <summary>Marks the tutorial completed and deletes its saved step key.</summary>
        void SaveCompleted(string tutorialId);

        /// <summary>Forces pending writes to durable storage.</summary>
        void Flush();
    }
}
