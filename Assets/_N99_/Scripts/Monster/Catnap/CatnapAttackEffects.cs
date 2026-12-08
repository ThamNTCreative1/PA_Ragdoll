using _Project.Scripts.Bomb;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Catnap's attack VFX (source CatnapAttackEffects). Read-only: it listens to the stance's
    /// <see cref="CatnapStance.BlowLanded"/> and attack phase and never touches gameplay.
    /// <list type="bullet">
    /// <item><b>Stomp:</b> where the fore paws come down, shock rings and dust.</item>
    /// <item><b>Kick:</b> speed streaks behind the kicking paw, then at the contact a flash, a ring and sparks.</item>
    /// <item><b>Tail whip:</b> a ring and a few sparks where the spade lands.</item>
    /// </list>
    /// Each also shakes the camera.
    /// <para>
    /// Luna port: Luna's ParticleSystem has only <c>Emit(int)</c> and its TrailRenderer no <c>emitting</c>, so each burst
    /// moves its world-space system to the point and emits with the system's own speed and size (the source's ring sizes
    /// and spark directions are not reproduced), a streak is its TrailRenderer switched on (saved emitting by the setup),
    /// and the shake goes straight to the scene's <see cref="CameraShake"/> as well as <see cref="MonsterAttackEvents.Shook"/>.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class CatnapAttackEffects : MonoBehaviour
    {
        // Mock-up values. The stomp's two rings sit this far either side of the landing spot.
        private const float StompRingSpread = 0.2f;
        private const int DustCount = 14;
        private const int KickSparkCount = 10;
        private const int WhipSparkCount = 5;

        [SerializeField] private CatnapStance stance;

        [Tooltip("One trail per hind paw; each leaves the kick's speed streaks while its leg kicks.")]
        [SerializeField] private TrailRenderer[] streaks = new TrailRenderer[0];

        [Tooltip("The paw body each streak rides, in the same order: its speed decides whether the streak shows.")]
        [SerializeField] private Rigidbody2D[] streakBodies = new Rigidbody2D[0];

        [Tooltip("Paw speed above which a kicking leg leaves streaks, units per second.")]
        [Min(0f)]
        [SerializeField] private float streakSpeed = 6f;

        [SerializeField] private ParticleSystem rings;
        [SerializeField] private ParticleSystem dust;
        [SerializeField] private ParticleSystem flash;
        [SerializeField] private ParticleSystem sparks;





        [Tooltip("Camera shake per blow, 1 being the scene shaker's own strength: stomp landing, kick, tail whip.")]
        [SerializeField] private Vector3 shakes = new Vector3(1f, 1.3f, 0.7f);

        private void OnEnable()
        {
            if (this.stance) this.stance.BlowLanded += this.OnBlowLanded;
        }

        private void OnDisable()
        {
            if (this.stance) this.stance.BlowLanded -= this.OnBlowLanded;
            MonsterVfx.ShowSmears(this.streaks, this.streakBodies, false, 0f);
        }

        private void LateUpdate()
        {
            if (!this.stance) return;

            CatnapAttackPhase phase = this.stance.AttackPhase;
            bool isKicking = (phase == CatnapAttackPhase.Kick) || (phase == CatnapAttackPhase.KickFollow);
            MonsterVfx.ShowSmears(this.streaks, this.streakBodies, isKicking, this.streakSpeed);
        }

        private void OnBlowLanded(CatnapBlow blow, Vector2 point, Vector2 direction)
        {
            switch (blow)
            {
                case CatnapBlow.Shockwave:
                    MonsterVfx.Emit(this.rings, point + new Vector2(-StompRingSpread, 0f), 1);
                    MonsterVfx.Emit(this.rings, point + new Vector2(StompRingSpread, 0f), 1);
                    MonsterVfx.Emit(this.dust, point + new Vector2(0f, 0.1f), DustCount);
                    this.Shake(point, this.shakes.x);
                    break;
                case CatnapBlow.Kick:
                    MonsterVfx.Emit(this.flash, point, 1);
                    MonsterVfx.Emit(this.rings, point, 1);
                    MonsterVfx.Emit(this.sparks, point, KickSparkCount);
                    this.Shake(point, this.shakes.y);
                    break;
                case CatnapBlow.Whip:
                    MonsterVfx.Emit(this.rings, point, 1);
                    MonsterVfx.Emit(this.sparks, point, WhipSparkCount);
                    this.Shake(point, this.shakes.z);
                    break;
            }
        }

        private void Shake(Vector2 point, float strength)
        {
            MonsterAttackEvents.RaiseShake(this.stance, point, strength);
            CameraShake.Shake(BombBody.ShakeSeconds, BombBody.ShakeMagnitude * strength);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(CatnapStance rigStance, TrailRenderer[] pawStreaks, Rigidbody2D[] pawBodies, ParticleSystem ringSystem,
            ParticleSystem dustSystem, ParticleSystem flashSystem, ParticleSystem sparkSystem)
        {
            this.stance = rigStance;
            this.streaks = pawStreaks;
            this.streakBodies = pawBodies;
            this.rings = ringSystem;
            this.dust = dustSystem;
            this.flash = flashSystem;
            this.sparks = sparkSystem;
        }
#endif
    }
}
