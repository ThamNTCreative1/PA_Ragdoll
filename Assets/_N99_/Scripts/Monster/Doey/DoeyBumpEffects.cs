using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The belly bump's VFX (GD 2026-12-17, accepted on a mock-up GIF), carried on Doey itself. Through the thrust a bow
    /// of pressed air rides ahead of the belly and speed lines stay behind the back, with dust where the feet push off
    /// and where they land. On a character it hits: a star, two rings, sparks and a light camera shake; a miss draws none
    /// of those.
    /// <para>
    /// Presentation only: it reads <see cref="MonsterStance.IsStriking"/>, listens to
    /// <see cref="MonsterAttackEvents.Landed"/> for its own monster, and never touches gameplay. The particle systems
    /// never emit on their own and simulate in world space. Nothing is drawn while no camera sees the body.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class DoeyBumpEffects : MonoBehaviour
    {
        // Mock-up values. Lengths in units, speeds in units per second, times in seconds.
        private const int LaunchPuffs = 22;
        private const int LandingPuffs = 8;
        private const int SparkCount = 18;
        private const float SparkSpread = 75f;
        private const float LinesPerSecond = 120f;
        private const float LinesFrom = 0.05f;
        private const float LinesUntil = 0.28f;
        private const float BowFrom = 0.03f;
        private const float BowRiseSeconds = 0.07f;
        private const float BowFallSeconds = 0.12f;
        private const float HalfTurn = 180f;
        // The dust looks for the floor from this far above the foot down to this far below it: none in the air.
        private const float FloorProbeUp = 0.5f;
        private const float FloorProbeDown = 1f;
        private static readonly Vector2 s_puffSize = new Vector2(0.15f, 0.36f);
        private static readonly Vector2 s_puffRise = new Vector2(0.1f, 0.9f);
        private static readonly Vector2 s_lineLength = new Vector2(0.7f, 1.5f);
        private static readonly Vector2 s_lineWidth = new Vector2(0.03f, 0.07f);
        private static readonly Vector2 s_lineBehind = new Vector2(1.2f, 2f);
        private static readonly Vector2 s_sparkSpeed = new Vector2(3f, 7.2f);
        private static readonly Vector2 s_sparkLength = new Vector2(0.2f, 0.36f);
        private static readonly Vector2 s_sparkWidth = new Vector2(0.03f, 0.06f);
        private static readonly Color s_outerRing = new Color(1f, 0.96f, 0.89f, 0.92f);
        private static readonly Color s_innerRing = new Color(1f, 0.69f, 0.36f, 0.92f);

        [SerializeField] private MonsterStance stance;

        [Tooltip("The torso's collider: its front edge is the belly.")]
        [SerializeField] private Collider2D belly;

        [Tooltip("The torso's sprite. While no camera sees it the bump draws nothing.")]
        [SerializeField] private SpriteRenderer body;

        [Tooltip("The foot the dust rises from; a foot cut off raises none.")]
        [SerializeField] private Transform foot;

        [SerializeField] private LayerMask floorLayers;

        [SerializeField] private SpriteRenderer bow;
        [SerializeField] private ParticleSystem lines;
        [SerializeField] private ParticleSystem dust;
        [SerializeField] private ParticleSystem star;
        [SerializeField] private ParticleSystem rings;
        [SerializeField] private ParticleSystem sparks;

        [Tooltip("The bow's centre from the front middle of the torso's box, units, facing right.")]
        [SerializeField] private Vector2 bowOffset = new Vector2(-0.74f, -0.42f);

        [Tooltip("Size of the outer ring at its widest, units; the inner one is three quarters of it.")]
        [Min(0.01f)]
        [SerializeField] private float ringSize = 3.1f;

        [Tooltip("Camera shake asked for per bump that hits; 1 is the scene's strength for a monster's sweep.")]
        [Min(0f)]
        [SerializeField] private float shake = 0.3f;

        private bool _wasStriking;
        private bool _hasHit;
        private float _sinceStrike;
        private float _bowShare;
        private float _linesOwed;

        private void OnEnable()
        {
            MonsterAttackEvents.Landed += this.OnLanded;
            this.ShowBow(0f);
        }

        private void OnDisable()
        {
            MonsterAttackEvents.Landed -= this.OnLanded;
            this.ShowBow(0f);
            this._wasStriking = false;
        }

        private void LateUpdate()
        {
            this.Advance(Time.deltaTime);
        }

        /// <summary>One frame of the effects. Public so the editor harness can step it outside play mode.</summary>
        public void Advance(float dt)
        {
            if (!this.stance || !this.belly) return;

            bool isStriking = this.stance.IsStriking;
            if (!isStriking && !this._wasStriking && (this._bowShare <= 0f)) return;

            bool isSeen = this.body && this.body.isVisible;
            if (isStriking && !this._wasStriking) this.Launch(isSeen);
            if (!isStriking && this._wasStriking && isSeen) this.RaiseDust(LandingPuffs, -1f, 1f);
            this._wasStriking = isStriking;

            this._sinceStrike += dt;
            this.MoveBow(isStriking && isSeen && !this._hasHit && (this._sinceStrike >= BowFrom), dt);
            if (isStriking && isSeen) this.DrawLines(dt);
        }

        private void Launch(bool isSeen)
        {
            this._hasHit = false;
            this._sinceStrike = 0f;
            this._linesOwed = 0f;
            if (isSeen) this.RaiseDust(LaunchPuffs, -1f, -0.1f);
        }

        private void MoveBow(bool isPressing, float dt)
        {
            float rate = isPressing ? (1f / BowRiseSeconds) : (-1f / BowFallSeconds);
            this.ShowBow(Mathf.Clamp01(this._bowShare + (rate * dt)));
            if (this._bowShare <= 0f) return;

            float facing = this.stance.FacingSign;
            Vector2 centre = this.BellyFront() + new Vector2(this.bowOffset.x * facing, this.bowOffset.y);
            this.bow.transform.position = centre;
        }

        private void ShowBow(float share)
        {
            this._bowShare = share;
            if (!this.bow) return;

            this.bow.enabled = share > 0f;
            this.bow.color = new Color(1f, 1f, 1f, share);
        }

        // The box is the physics step's; the body is drawn between two steps, so the box moves with what is drawn.
        private Vector2 BellyFront()
        {
            Bounds bounds = this.belly.bounds;
            Rigidbody2D torso = this.stance.Torso;
            Vector2 drawnLag = (Vector2)torso.transform.position - torso.position;
            return new Vector2(bounds.center.x + (bounds.extents.x * this.stance.FacingSign), bounds.center.y) + drawnLag;
        }

        private void DrawLines(float dt)
        {
            if ((this._sinceStrike < LinesFrom) || (this._sinceStrike > LinesUntil)) return;

            this._linesOwed += LinesPerSecond * dt;
            Vector2 front = this.BellyFront() + new Vector2(0f, this.bowOffset.y);
            float facing = this.stance.FacingSign;
            for (; this._linesOwed >= 1f; this._linesOwed -= 1f)
            {
                Vector2 offset = new Vector2(-Pick(s_lineBehind) * facing, Random.Range(-1.2f, 1.25f));
                MonsterVfx.Emit(this.lines, front + offset, 1);
            }
        }

        private void OnLanded(Component monster, Vector2 point)
        {
            if ((monster != this.stance) || !this.body || !this.body.isVisible) return;

            MonsterVfx.Emit(this.star, point, 1);
            // A bump into a crowd raises one hit per character; only the first gets the rest, or they would add up.
            if (this._hasHit) return;

            this._hasHit = true;
            this.EmitRing(point, this.ringSize, s_outerRing);
            this.EmitRing(point, this.ringSize * 0.75f, s_innerRing);
            this.ThrowSparks(point);
            MonsterAttackEvents.RaiseShake(this.stance, point, this.shake);
        }

        // The shockwave sheet draws only the upper half of the ring in each tile, centred on the tile: a second particle
        // turned half a turn about that centre draws the lower half.
        private void EmitRing(Vector2 point, float size, Color color)
        {
            MonsterVfx.Emit(this.rings, point, 1);
            MonsterVfx.Emit(this.rings, point, 1);
        }

        private void ThrowSparks(Vector2 point)
        {
            float ahead = (this.stance.FacingSign > 0f) ? 0f : 180f;
            for (int i = 0; i < SparkCount; i++)
            {
                float heading = ahead + Random.Range(-SparkSpread, SparkSpread);
                Vector2 direction = new Vector2(Mathf.Cos(heading * Mathf.Deg2Rad), Mathf.Sin(heading * Mathf.Deg2Rad));
                MonsterVfx.Emit(this.sparks, point + (direction * 0.2f), 1);
            }
        }

        /// <summary>Puffs on the floor under the foot, each thrown along it by a share of full speed picked between
        /// <paramref name="from"/> and <paramref name="to"/>, forward positive.</summary>
        private void RaiseDust(int count, float from, float to)
        {
            const float FullSpeed = 5f;
            if (!this.foot || !this.foot.IsChildOf(this.transform)) return;

            Vector2 above = (Vector2)this.foot.position + new Vector2(0f, FloorProbeUp);
            RaycastHit2D floor = Physics2D.Raycast(above, Vector2.down, FloorProbeUp + FloorProbeDown, this.floorLayers);
            if (!floor.collider) return;

            float facing = this.stance.FacingSign;
            for (int i = 0; i < count; i++)
            {
                MonsterVfx.Emit(this.dust, floor.point + new Vector2(Random.Range(-0.12f, 0.12f), Random.Range(0f, 0.08f)), 1);
            }
        }

        private static float Pick(Vector2 range) => Random.Range(range.x, range.y);



#if UNITY_EDITOR
        /// <summary>Editor-only wiring of the rig for the prefab builder.</summary>
        public void EditorConfigureRig(MonsterStance rigStance, Collider2D torsoCollider, SpriteRenderer torsoSprite, Transform dustFoot, LayerMask floors)
        {
            this.stance = rigStance;
            this.belly = torsoCollider;
            this.body = torsoSprite;
            this.foot = dustFoot;
            this.floorLayers = floors;
        }

        /// <summary>Editor-only wiring of the visuals for the prefab builder.</summary>
        public void EditorConfigureVisuals(SpriteRenderer bowSprite, ParticleSystem lineSystem, ParticleSystem dustSystem, ParticleSystem starSystem,
            ParticleSystem ringSystem, ParticleSystem sparkSystem)
        {
            this.bow = bowSprite;
            this.lines = lineSystem;
            this.dust = dustSystem;
            this.star = starSystem;
            this.rings = ringSystem;
            this.sparks = sparkSystem;
        }
#endif
    }
}
