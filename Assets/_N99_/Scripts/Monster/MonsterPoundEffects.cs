using _Project.Scripts.Bomb;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Verity Monster's ground pound VFX (source MonsterPoundEffects). Read-only: it listens to the monster's own attack
    /// events and phase and never touches gameplay.
    /// <list type="bullet">
    /// <item><b>Top of the windup</b> (<see cref="MonsterAttackEvents.Cocked"/>): a glint on the raised fist.</item>
    /// <item><b>Strike:</b> a smear behind each fist while its forearm swings fast.</item>
    /// <item><b>Landing</b> (<see cref="MonsterAttackEvents.Pounded"/>): a flash, a shock ring, dust, cracks, debris and
    /// sparks, and a heavy camera shake.</item>
    /// <item><b>Fist hit</b> (<see cref="MonsterAttackEvents.Landed"/>): a flash and sparks, and a light shake.</item>
    /// </list>
    /// <para>
    /// Luna port: Luna's ParticleSystem only has <c>Emit(int)</c>, so each burst moves its (world-space) system to the
    /// point and emits with the system's own speed, size and rotation (the source's per-particle sizes, ring widths and
    /// crack runs are not reproduced); smears enable their TrailRenderer; the shake goes straight to the scene's
    /// <see cref="CameraShake"/> (the bombs' shake, scaled by the source's strengths) and is also raised as
    /// <see cref="MonsterAttackEvents.Shook"/>.
    /// </para>
    /// </summary>
    public sealed class MonsterPoundEffects : MonoBehaviour
    {
        private const int DustCount = 14;
        private const int DebrisCount = 9;
        private const int LandingSparkCount = 14;
        private const int HitSparkCount = 8;
        private const int CrackCount = 8;

        [SerializeField] private MonsterStance stance;

        [Tooltip("One trail per fist, on its forearm; each shows while that forearm swings fast during the strike.")]
        [SerializeField] private TrailRenderer[] smears = new TrailRenderer[0];

        [Tooltip("The forearm body each smear rides, in the same order: its speed decides whether the smear shows.")]
        [SerializeField] private Rigidbody2D[] smearBodies = new Rigidbody2D[0];

        [Tooltip("Forearm speed above which a striking fist leaves the smear, units per second.")]
        [Min(0f)]
        [SerializeField] private float smearSpeed = 6f;

        [SerializeField] private ParticleSystem flash;
        [SerializeField] private ParticleSystem rings;
        [SerializeField] private ParticleSystem dust;
        [SerializeField] private ParticleSystem sparks;
        [SerializeField] private ParticleSystem debris;
        [SerializeField] private ParticleSystem cracks;

        [Tooltip("Camera shake, 1 being the bombs' shake: x the landing, y a fist hit.")]
        [SerializeField] private Vector2 shakes = new Vector2(2f, 0.5f);

        private void OnEnable()
        {
            MonsterAttackEvents.Cocked += this.OnCocked;
            MonsterAttackEvents.Pounded += this.OnPounded;
            MonsterAttackEvents.Landed += this.OnLanded;
        }

        private void OnDisable()
        {
            MonsterAttackEvents.Cocked -= this.OnCocked;
            MonsterAttackEvents.Pounded -= this.OnPounded;
            MonsterAttackEvents.Landed -= this.OnLanded;
            MonsterVfx.ShowSmears(this.smears, this.smearBodies, false, 0f);
        }

        private void LateUpdate()
        {
            if (!this.stance) return;
            MonsterVfx.ShowSmears(this.smears, this.smearBodies, this.stance.AttackPhase == MonsterAttackPhase.Strike, this.smearSpeed);
        }

        private void OnCocked(Component monster, Vector2 fist)
        {
            if (monster != this.stance) return;
            MonsterVfx.Emit(this.flash, fist, 1);
        }

        private void OnPounded(Component monster, Vector2 point, float radius)
        {
            if (monster != this.stance) return;

            MonsterVfx.Emit(this.flash, point + new Vector2(0f, 0.3f), 1);
            MonsterVfx.Emit(this.rings, point, 1);
            MonsterVfx.Emit(this.dust, point + new Vector2(0f, 0.2f), DustCount);
            MonsterVfx.Emit(this.cracks, point + new Vector2(0f, -0.04f), CrackCount);
            MonsterVfx.Emit(this.debris, point + new Vector2(0f, 0.1f), DebrisCount);
            MonsterVfx.Emit(this.sparks, point + new Vector2(0f, 0.2f), LandingSparkCount);
            this.Shake(point, this.shakes.x);
        }

        private void OnLanded(Component monster, Vector2 point)
        {
            if (monster != this.stance) return;

            MonsterVfx.Emit(this.flash, point, 1);
            MonsterVfx.Emit(this.sparks, point, HitSparkCount);
            this.Shake(point, this.shakes.y);
        }

        private void Shake(Vector2 point, float strength)
        {
            MonsterAttackEvents.RaiseShake(this.stance, point, strength);
            CameraShake.Shake(BombBody.ShakeSeconds, BombBody.ShakeMagnitude * strength);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(MonsterStance rigStance, TrailRenderer[] fistSmears, Rigidbody2D[] forearms, ParticleSystem flashSystem,
            ParticleSystem ringSystem, ParticleSystem dustSystem, ParticleSystem sparkSystem, ParticleSystem debrisSystem,
            ParticleSystem crackSystem)
        {
            this.stance = rigStance;
            this.smears = fistSmears;
            this.smearBodies = forearms;
            this.flash = flashSystem;
            this.rings = ringSystem;
            this.dust = dustSystem;
            this.sparks = sparkSystem;
            this.debris = debrisSystem;
            this.cracks = crackSystem;
        }
#endif
    }
}
