using System;
using UnityEngine;
using UnityEngine.Serialization;

namespace Sandbox.Monster
{
    /// <summary>One of the Deer's arms, as the attack poses it: three bones and the fingertips.</summary>
    [Serializable]
    public sealed class DeerClawArm
    {
        [SerializeField] private MonsterPart upperArm;
        [SerializeField] private MonsterPart forearm;
        [SerializeField] private MonsterPart hand;

        [Tooltip("The fingertips in the hand's own space, units: the end of the claws, which the hand bone points at.")]
        [SerializeField] private Vector2 fingertips;

        public MonsterPart UpperArm => this.upperArm;

        public MonsterPart Forearm => this.forearm;

        public MonsterPart Hand => this.hand;

        public Vector2 Fingertips => this.fingertips;

        /// <summary>Every piece is still on the rig: the arm can strike and be posed.</summary>
        public bool IsWhole => IsOn(this.upperArm) && IsOn(this.forearm) && IsOn(this.hand);

        private static bool IsOn(MonsterPart part) => part && part.IsPresent;

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public static DeerClawArm EditorCreate(MonsterPart upper, MonsterPart lower, MonsterPart claw, Vector2 tips)
        {
            return new DeerClawArm { upperArm = upper, forearm = lower, hand = claw, fingertips = tips };
        }
#endif
    }

    /// <summary>
    /// Gives The Deer Monster's <see cref="MonsterStance"/> its two claw attacks (GDD Mechanic §17) instead of the slam:
    /// a one-handed slap down and a two-handed thrust raked back, picked at random, 50/50, at the start of each attack
    /// turn, the legs standing locked under it. Holds the arms, the legs and the two timelines; timing beyond the
    /// timelines (cooldown, recovery), damage and range come from the stance's attack settings. The claws are the hand art's own (GD 2026-12-16): they never grow.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class DeerClawAttack : MonoBehaviour, IMonsterStanceAttackSource
    {
        [SerializeField] private DeerClawArm nearArm;
        [SerializeField] private DeerClawArm farArm;

        [Tooltip("The near leg's bones, hip down: thigh, shin, cannon, hoof.")]
        [SerializeField] private MonsterPart[] nearLeg = new MonsterPart[0];

        [Tooltip("The far leg's bones, the same way.")]
        [SerializeField] private MonsterPart[] farLeg = new MonsterPart[0];

        [Tooltip("Multiplier on the leg bones' motor torque through an attack and its recovery. At 1 the rear knee buckled 60 degrees under a blow (headless 2026-12-16).")]
        [Min(1f)]
        [SerializeField] private float legTorqueScale = 2f;

        [Tooltip("Multiplier on the leg bones' pose drive through an attack and its recovery.")]
        [Min(1f)]
        [SerializeField] private float legDriveScale = 2f;

        [Tooltip("The near hoof's index in the stance's feet: the foot that slides free while the legs settle into their stance.")]
        [Min(0)]
        [FormerlySerializedAs("steppingFoot")]
        [SerializeField] private int settlingFoot;

        [Tooltip("One hand raised and slapped down ahead (GDD §17.4). The keys' arm is the slapping one.")]
        [SerializeField] private DeerClawMove slap = new DeerClawMove();

        [Tooltip("Both hands drawn to the chest, thrust ahead and raked down and back (GDD §17.5).")]
        [SerializeField] private DeerClawMove thrust = new DeerClawMove();

        [Tooltip("Share of attack turns that pick the thrust when both arms are whole. GDD §17.2: 0.5.")]
        [Range(0f, 1f)]
        [SerializeField] private float thrustChance = 0.5f;

        [Tooltip("Radius swept along the fingertips' path between physics steps, units at rig scale 1, so a fast claw passes through nobody.")]
        [Min(0.01f)]
        [SerializeField] private float fingertipRadius = 0.12f;

        public DeerClawArm NearArm => this.nearArm;

        public DeerClawArm FarArm => this.farArm;

        public MonsterPart[] NearLeg => this.nearLeg;

        public MonsterPart[] FarLeg => this.farLeg;

        public int SettlingFoot => this.settlingFoot;

        public float LegTorqueScale => this.legTorqueScale;

        public float LegDriveScale => this.legDriveScale;

        public DeerClawMove Slap => this.slap;

        public DeerClawMove Thrust => this.thrust;

        public float ThrustChance => this.thrustChance;

        public float FingertipRadius => this.fingertipRadius;

        public IMonsterStanceAttack Create(Component owner, Rigidbody2D torso, MonsterPart torsoPart, MonsterAttackSettings settings)
        {
            return new DeerClawAttackRunner(owner.GetComponent<MonsterStance>(), torso, torsoPart, settings, this);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(DeerClawArm near, DeerClawArm far, MonsterPart[] nearLegBones, MonsterPart[] farLegBones, int settleFoot,
            DeerClawMove slapMove, DeerClawMove thrustMove)
        {
            this.nearArm = near;
            this.farArm = far;
            this.nearLeg = nearLegBones;
            this.farLeg = farLegBones;
            this.settlingFoot = settleFoot;
            this.slap = slapMove;
            this.thrust = thrustMove;
        }
#endif
    }
}
