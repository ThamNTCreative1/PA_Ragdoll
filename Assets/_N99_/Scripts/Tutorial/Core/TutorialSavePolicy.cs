namespace _Project.Scripts.Tutorial.Core
{
    /// <summary>How TutorialControllerBase persists progress. OnComplete never writes the per-step key -
    /// see TutorialControllerBase's StepEntered handling.</summary>
    public enum TutorialSavePolicy
    {
        OnComplete,
        PerStep,
    }
}
