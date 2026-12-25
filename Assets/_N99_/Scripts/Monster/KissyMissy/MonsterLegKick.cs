using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Gives a <see cref="MonsterStance"/> the back-swing kick (KissyMissy, GDD Mechanic §12) instead of the slam, and
    /// holds its contact values. Timing, damage, cooldown, range and the knock-down time come from the stance's attack
    /// settings, the pose from <see cref="MonsterKickPose"/>. Lengths and heights are units at rig scale 1.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MonsterLegKick : MonoBehaviour, IMonsterStanceAttackSource
    {
        [Tooltip("Multiplier on the pelvis pin's ceiling and on its upright hold while the body stands on one leg.")]
        [Min(1f)]
        [SerializeField] private float supportPinScale = 3f;

        [Tooltip("The other foot's ankle must be this close to the ground to carry the body, or the leg does not kick.")]
        [Min(0f)]
        [SerializeField] private float supportHeight = 0.55f;

        [Tooltip("Radius around the kicking foot and shin that hits.")]
        [Min(0.01f)]
        [SerializeField] private float footRadius = 0.1f;

        [Tooltip("Speed a kicked character is thrown at, units per second.")]
        [Min(0f)]
        [SerializeField] private float throwSpeed = 14f;

        [Tooltip("How fast a kicked character tips over as it flies, degrees per second.")]
        [Min(0f)]
        [SerializeField] private float tipSpin = 200f;

        public float SupportPinScale => this.supportPinScale;

        public float SupportHeight => this.supportHeight;

        public float FootRadius => this.footRadius;

        public float ThrowSpeed => this.throwSpeed;

        public float TipSpin => this.tipSpin;

        public IMonsterStanceAttack Create(Component owner, Rigidbody2D torso, MonsterPart torsoPart, MonsterAttackSettings settings)
        {
            return new MonsterLegKickAttack(owner.GetComponent<MonsterStance>(), torso, torsoPart, settings, this);
        }
    }
}
