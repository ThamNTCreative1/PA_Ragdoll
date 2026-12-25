using System;

namespace _Project.Scripts.Tutorial.Core
{
    /// <summary>
    /// One step's completion signal. An implementation observes a gameplay event and reports back
    /// exactly once when the step's action happens - see Steps/* for the concrete conditions used by
    /// the onboarding tutorial.
    /// </summary>
    public interface ITutorialStepCondition
    {
        /// <summary>Starts listening. Never invokes onSatisfied synchronously from inside Arm. Calling
        /// Arm while already armed replaces the callback without double-subscribing. When satisfied,
        /// an implementation disarms itself first, then invokes onSatisfied exactly once.</summary>
        void Arm(Action onSatisfied);

        /// <summary>Idempotent, safe when never armed. After this, onSatisfied is never invoked.</summary>
        void Disarm();
    }
}
