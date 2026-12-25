using _Project.Scripts.Weapon;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The Deer's slap VFX (mock-up A "Claw rip", GD 2026-12-17), carried on the monster itself: five claw streaks behind
    /// the slapping hand, and on a character it strikes a white flash of claw rips that turns red and fades, dark and
    /// red chips, and a light camera shake. A miss draws the streaks alone. Read-only: it reads which hand strikes from
    /// the stance, listens to <see cref="MonsterAttackEvents.Clawed"/> for its own monster, and never touches gameplay.
    /// The thrust draws nothing here.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class DeerClawEffects : MonoBehaviour
    {
        // Mock-up values, per hit.
        private const int ChipCount = 14;
        private const float ChipSpread = 75f;
        private const float ChipLift = 0.9f;
        private const float RedChipShare = 0.4f;
        private static readonly Color s_darkChip = new Color(0.16f, 0.05f, 0.05f, 1f);
        private static readonly Color s_redChip = new Color(0.75f, 0.09f, 0.09f, 1f);

        [SerializeField] private MonsterStance stance;
        [SerializeField] private Rigidbody2D nearHand;
        [SerializeField] private Rigidbody2D farHand;

        [Tooltip("The claw streaks, a child of each hand: its local +Y runs along the fingers.")]
        [SerializeField] private BladeTrail nearTrail;
        [SerializeField] private BladeTrail farTrail;

        [Tooltip("Length of the streaks' band along the fingers, units.")]
        [Min(0.01f)]
        [SerializeField] private float trailWidth = 0.9f;

        [Tooltip("How fast the hand must turn down into the slap to leave streaks, degrees per second.")]
        [Min(0f)]
        [SerializeField] private float trailTurnSpeed = 250f;

        [SerializeField] private ParticleSystem rips;
        [SerializeField] private ParticleSystem flash;
        [SerializeField] private ParticleSystem chips;

        [Tooltip("The rips' centre from the contact point, units, facing right. The contact is at the top of the victim, so the rips go below it, onto the body.")]
        [SerializeField] private Vector2 ripOffset = new Vector2(0.05f, -0.5f);

        [Tooltip("The way the claws are drawn through the victim, degrees, facing right: down and back toward the monster.")]
        [SerializeField] private float ripHeading = -128f;

        [Tooltip("Speed range of the chips thrown out of a hit, units per second.")]
        [SerializeField] private Vector2 chipSpeed = new Vector2(2f, 7f);

        [Tooltip("Camera shake asked for per attack that hits; 1 is the scene's strength for a monster's sweep.")]
        [Min(0f)]
        [SerializeField] private float shake = 0.2f;

        // Each hand's rotation at the last physics step, and whether it turned down into the slap over that step.
        private float _nearRotation;
        private float _farRotation;
        private bool _isNearSlapping;
        private bool _isFarSlapping;

        private void OnEnable()
        {
            if (this.nearTrail) this.nearTrail.Length = this.trailWidth;
            if (this.farTrail) this.farTrail.Length = this.trailWidth;
            MonsterAttackEvents.Clawed += this.OnClawed;
        }

        private void OnDisable()
        {
            MonsterAttackEvents.Clawed -= this.OnClawed;
            // A hand cut off and destroyed takes its trail with it.
            if (this.nearTrail) this.nearTrail.IsEmitting = false;
            if (this.farTrail) this.farTrail.IsEmitting = false;
        }

        private void FixedUpdate()
        {
            this._isNearSlapping = this.IsSlappingDown(this.nearHand, ref this._nearRotation);
            this._isFarSlapping = this.IsSlappingDown(this.farHand, ref this._farRotation);
        }

        // Before the trails' own LateUpdate (BladeTrail runs at order 100).
        private void LateUpdate()
        {
            if (!this.stance) return;

            bool isNearStriking = this.nearHand && this.stance.IsStrikingWith(this.nearHand);
            bool isFarStriking = this.farHand && this.stance.IsStrikingWith(this.farHand);
            // Both hands strike only in the thrust, which moves along the fingers and has no arc to draw.
            bool isSlap = isNearStriking != isFarStriking;
            if (this.nearTrail) this.nearTrail.IsEmitting = isSlap && isNearStriking && this._isNearSlapping;
            if (this.farTrail) this.farTrail.IsEmitting = isSlap && isFarStriking && this._isFarSlapping;
        }

        // Clockwise when facing right. The damage starts while the hand still rises, which would fold the streaks back. The
        // turn is measured: the pose drive rotates the hand directly, so its angularVelocity reads 0 (Play Mode 2026-12-17).
        private bool IsSlappingDown(Rigidbody2D hand, ref float lastRotation)
        {
            if (!hand || !this.stance) return false;

            float rotation = hand.rotation;
            float turn = Mathf.DeltaAngle(rotation, lastRotation) * this.stance.FacingSign;
            lastRotation = rotation;
            return turn > (this.trailTurnSpeed * Time.fixedDeltaTime);
        }

        private void OnClawed(Component monster, Vector2 point)
        {
            if (monster != this.stance) return;

            bool isFacingRight = this.stance.FacingSign > 0f;
            float heading = isFacingRight ? this.ripHeading : (180f - this.ripHeading);
            Vector2 centre = point + new Vector2(this.ripOffset.x * this.stance.FacingSign, this.ripOffset.y);
            // The sheet's rips run along +x and bow to one side; a particle's rotation is clockwise. Facing left the rips are
            // the right-facing ones turned over about the vertical: turned in the plane alone they bow against the streaks.
            Vector3 rotation = new Vector3(0f, isFacingRight ? 0f : 180f, -this.ripHeading);
            MonsterVfx.Emit(this.rips, centre, 1);
            MonsterVfx.Emit(this.flash, centre, 1);
            this.ThrowChips(centre, heading);
            MonsterAttackEvents.RaiseShake(this.stance, point, this.shake);
        }

        private void ThrowChips(Vector2 centre, float heading)
        {
            for (int i = 0; i < ChipCount; i++)
            {
                float radians = (heading + Random.Range(-ChipSpread, ChipSpread)) * Mathf.Deg2Rad;
                Vector2 velocity = new Vector2(Mathf.Cos(radians), Mathf.Sin(radians)) * Random.Range(this.chipSpeed.x, this.chipSpeed.y);
                velocity.y += ChipLift;
                MonsterVfx.Emit(this.chips, centre, 1);
            }
        }



#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(MonsterStance rigStance, Rigidbody2D near, Rigidbody2D far, BladeTrail nearStreaks, BladeTrail farStreaks,
            ParticleSystem ripSystem, ParticleSystem flashSystem, ParticleSystem chipSystem)
        {
            this.stance = rigStance;
            this.nearHand = near;
            this.farHand = far;
            this.nearTrail = nearStreaks;
            this.farTrail = farStreaks;
            this.rips = ripSystem;
            this.flash = flashSystem;
            this.chips = chipSystem;
        }
#endif
    }
}
