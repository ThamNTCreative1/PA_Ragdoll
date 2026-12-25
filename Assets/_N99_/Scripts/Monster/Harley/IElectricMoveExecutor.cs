using Sandbox.Monster.Harley.Core;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// What a move's executor may ask of the host that runs it. The host owns the rule state (charge, cooldowns, the
    /// timeline); an executor only carries out the move's effect on the world and never decides when it runs.
    /// </summary>
    internal interface IElectricCaster
    {
        HarleyElectricSettings Settings { get; }

        HarleyElectricSensing Sensing { get; }

        ElectricHitApplier Applier { get; }

        /// <summary>The brain's current target; null when it has none.</summary>
        Sandbox.Ragdoll.Ragdoll Target { get; }

        Vector2 ChestPosition { get; }

        /// <summary>Where attack ranges are measured from: <see cref="HarleyElectricSensing.RangeOrigin"/> under the hips. Sight is still from the chest.</summary>
        Vector2 RangeOrigin { get; }

        /// <summary>The casting hand.</summary>
        Vector2 HandPosition { get; }

        /// <summary>The chest bone, for an effect that follows it.</summary>
        Transform ChestBone { get; }

        /// <summary>The casting hand's bone (the chest when the rig has none), for an effect that follows it.</summary>
        Transform HandBone { get; }

        /// <summary>The effects driver; null on a Harley built without one.</summary>
        HarleyElectricFx Fx { get; }

        void Cue(ElectricMove move, ElectricCue cue, Vector2 point, float strength);

        /// <summary>A screen shake, through the process-wide gate.</summary>
        void Shake(Vector2 point, float strength);
    }

    /// <summary>
    /// One cast move's effect on the world (Tech Spec section 2). The host calls <see cref="Begin"/> when the wind-up
    /// starts, <see cref="Release"/> when the release is entered, <see cref="Tick"/> every step from then until the move
    /// ends, and <see cref="Abort"/> if the move is cut. <see cref="IsDone"/> tells the timeline's Active phase it may end.
    /// The move also owns its body language: <see cref="BuildPose"/> is asked every step the move runs.
    /// </summary>
    internal interface IElectricMoveExecutor
    {
        bool IsDone { get; }

        void Begin();

        void Release();

        void Tick(float dt);

        void Abort();

        /// <summary>The pose for this step: <paramref name="progress"/> is 0..1 through the timed <paramref name="phase"/>.</summary>
        HarleyAttackPose BuildPose(MovePhase phase, float progress, Vector2 chest, float facing);
    }
}
