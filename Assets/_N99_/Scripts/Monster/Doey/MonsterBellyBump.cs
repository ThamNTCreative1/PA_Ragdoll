using System;
using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Gives a <see cref="MonsterStance"/> the belly bump (Doey, GDD Mechanic §9.2) instead of the slam, and holds its
    /// pose-control values. Timing, damage, cooldown, range and the throw come from the stance's attack settings.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MonsterBellyBump : MonoBehaviour, IMonsterStanceAttackSource
    {
        [Tooltip("How far the trunk bows forward through the windup, degrees. Under the stance's fall tilt.")]
        [Range(0f, 45f)]
        [SerializeField] private float bendDegrees = 40f;

        [Tooltip("How far the hips are drawn back through the windup, units at rig scale 1.")]
        [Min(0f)]
        [SerializeField] private float pullBack = 0.9f;

        [Tooltip("How far the hips sink through the windup, as in getting ready to sit: the pelvis set point is lowered and the knees fold, units at rig scale 1.")]
        [Min(0f)]
        [SerializeField] private float squatDepth = 0.6f;

        [Tooltip("The attack's own push on the hips, backward, while they are being drawn back: an acceleration of the whole rig's mass, units per second squared. Without it the standing pin takes them back less than half the way.")]
        [Min(0f)]
        [SerializeField] private float drawAcceleration = 10f;

        [Tooltip("How far past its standing point the pelvis is driven in the thrust, units at rig scale 1. A target, not a path: a blocked body stops short.")]
        [Min(0f)]
        [SerializeField] private float pushForward = 2.2f;

        [Tooltip("The attack's own push on the hips, forward, through the thrust only: an acceleration of the whole rig's mass, units per second squared. It is what drives the belly; the pin that holds the balance stays at its standing strength.")]
        [Min(0f)]
        [SerializeField] private float thrustAcceleration = 18f;

        [Tooltip("The attack's own push on the hips, upward, through the first half of the thrust: an acceleration of the whole rig's mass, units per second squared. It springs the body up as the belly goes out; gravity must be beaten for the feet to leave the floor.")]
        [Min(0f)]
        [SerializeField] private float hopAcceleration = 8f;

        [Tooltip("How far past upright the trunk arches back as the thrust ends, degrees, so the belly leads in a point. Under the stance's fall tilt.")]
        [Range(0f, 45f)]
        [SerializeField] private float archDegrees = 22f;

        [Tooltip("The front of the belly in the torso's frame, facing right, units at rig scale 1. Only a contact inside it hurts.")]
        [SerializeField] private Rect bellyZone = new Rect(0.5f, -0.2f, 1.2f, 2.4f);

        [Tooltip("The arms the attack throws; none, and they are left to the stance.")]
        [SerializeField] private MonsterBellyBumpArm[] arms = new MonsterBellyBumpArm[0];

        [Tooltip("Where the windup holds the arms, degrees: the shoulder against the world (0 hangs, 90 is level in front) and the elbow (positive folds the forearm up).")]
        [SerializeField] private Vector2 armFront = new Vector2(90f, 16f);

        [Tooltip("Where the thrust pulls the arms to, degrees, as above (-90 is level behind the back).")]
        [SerializeField] private Vector2 armBack = new Vector2(-112f, 12f);

        [Tooltip("How much further the elbows fold halfway through the pull, degrees, so the long forearms clear the floor.")]
        [Range(0f, 120f)]
        [SerializeField] private float armPullFold = 70f;

        [Tooltip("Share of the thrust the pull takes, from its start.")]
        [Range(0.1f, 1f)]
        [SerializeField] private float armPullShare = 0.5f;

        [Tooltip("Multiplier on the arms' pose drive through the attack; at 1 the loose arms only drift toward their pose.")]
        [Min(1f)]
        [SerializeField] private float armDrive = 30f;

        [Tooltip("What the arms pass through from the windup until they are clear again: characters, so held out they do not shove the target away, and the tiles of a wall.")]
        [SerializeField] private LayerMask armGhostLayers;

        public IReadOnlyList<MonsterBellyBumpArm> Arms => this.arms;

        public Vector2 ArmFront => this.armFront;

        public Vector2 ArmBack => this.armBack;

        public float ArmPullFold => this.armPullFold;

        public float ArmPullShare => this.armPullShare;

        public float ArmDrive => this.armDrive;

        public LayerMask ArmGhostLayers => this.armGhostLayers;

        public float BendDegrees => this.bendDegrees;

        public float PullBack => this.pullBack;

        public float SquatDepth => this.squatDepth;

        public float DrawAcceleration => this.drawAcceleration;

        public float PushForward => this.pushForward;

        public float ThrustAcceleration => this.thrustAcceleration;

        public float HopAcceleration => this.hopAcceleration;

        public float ArchDegrees => this.archDegrees;

        public Rect BellyZone => this.bellyZone;

        public IMonsterStanceAttack Create(Component owner, Rigidbody2D torso, MonsterPart torsoPart, MonsterAttackSettings settings)
        {
            return new MonsterBellyBumpAttack(owner, torso, torsoPart, settings, this);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigureArms(MonsterBellyBumpArm[] thrownArms, LayerMask ghostLayers)
        {
            this.arms = thrownArms;
            this.armGhostLayers = ghostLayers;
        }
#endif
    }
}
