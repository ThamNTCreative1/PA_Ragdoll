using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Mama Long Legs' sweep VFX (source MonsterSweepEffects), carried on the monster itself: a smear behind each
    /// swinging forearm, dust where the hand skims the floor, and a flash, sparks and speed streaks where a character is
    /// caught. Read-only: it listens to <see cref="MonsterAttackEvents"/> for its own monster and to the stance's strike
    /// phase, and never touches gameplay.
    /// <para>
    /// Luna port: Luna's ParticleSystem only has <c>Emit(int)</c> (no EmitParams) and its TrailRenderer has no
    /// <c>emitting</c>, so each burst moves its (world-space) system to the point and emits there with the system's own
    /// start speed and size, and a smear is shown by enabling its TrailRenderer.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MonsterSweepEffects : MonoBehaviour
    {
        // Mockup values, per event.
        private const int SparkCount = 9;
        private const int StreakCount = 4;
        private const int DustPerSkim = 3;

        [SerializeField] private MonsterStance stance;

        [Tooltip("One trail per arm, on its hand; each shows while its forearm swings fast during a strike.")]
        [SerializeField] private TrailRenderer[] smears = new TrailRenderer[0];

        [Tooltip("The forearm body each smear rides, in the same order: its speed decides whether the smear shows.")]
        [SerializeField] private Rigidbody2D[] smearBodies = new Rigidbody2D[0];

        [Tooltip("Forearm speed above which a striking arm leaves the smear, units per second.")]
        [Min(0f)]
        [SerializeField] private float smearSpeed = 7f;

        [SerializeField] private ParticleSystem dust;
        [SerializeField] private ParticleSystem flash;
        [SerializeField] private ParticleSystem sparks;
        [SerializeField] private ParticleSystem streaks;

        private void OnEnable()
        {
            MonsterAttackEvents.SweepHit += this.OnSweepHit;
            MonsterAttackEvents.SweepSkimmed += this.OnSweepSkimmed;
        }

        private void OnDisable()
        {
            MonsterAttackEvents.SweepHit -= this.OnSweepHit;
            MonsterAttackEvents.SweepSkimmed -= this.OnSweepSkimmed;
            MonsterVfx.ShowSmears(this.smears, this.smearBodies, false, 0f);
        }

        private void LateUpdate()
        {
            if (!this.stance) return;
            MonsterVfx.ShowSmears(this.smears, this.smearBodies, this.stance.IsStriking, this.smearSpeed);
        }

        private void OnSweepHit(Component monster, Vector2 point, Vector2 direction)
        {
            if (monster != this.stance) return;

            MonsterVfx.Emit(this.flash, point, 1);
            MonsterVfx.Emit(this.sparks, point, SparkCount);
            MonsterVfx.Emit(this.streaks, point, StreakCount);
        }

        private void OnSweepSkimmed(Component monster, Vector2 point)
        {
            if (monster != this.stance) return;

            MonsterVfx.Emit(this.dust, point, DustPerSkim);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(MonsterStance rigStance, TrailRenderer[] armSmears, Rigidbody2D[] armBodies,
            ParticleSystem dustSystem, ParticleSystem flashSystem, ParticleSystem sparkSystem, ParticleSystem streakSystem)
        {
            this.stance = rigStance;
            this.smears = armSmears;
            this.smearBodies = armBodies;
            this.dust = dustSystem;
            this.flash = flashSystem;
            this.sparks = sparkSystem;
            this.streaks = streakSystem;
        }
#endif
    }
}
