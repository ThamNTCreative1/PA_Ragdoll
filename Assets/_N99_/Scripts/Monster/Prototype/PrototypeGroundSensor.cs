using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// What The Prototype stands on, and which way is up for it, the reference's <c>SpiderLocomotion</c> sensing:
    /// <list type="bullet">
    /// <item>Rays from stations along the core's x axis through its origin, cast down its own up axis, give the
    /// surface's height and normal under it. A station whose ray finds nothing casts again tilted back from the
    /// motion, so the body over an edge still finds the face it is wrapping onto.</item>
    /// <item>Walking, rows of rays ahead from the front station find a wall, and a probe past the front station finds
    /// a ledge's face where the surface ahead drops away. Both tilt the surface normal toward them, nearer walls
    /// more, so the body turns onto the wall or over the edge.</item>
    /// <item>The surface normal is filtered (a target that follows the probes, and a normal that turns toward the
    /// target at a bounded rate), and snaps back to straight up after a short time without support. Coming back
    /// from no support, a steep surface is not caught at speed, nor one facing against the body.</item>
    /// <item>The planted claws' mean normal (the stance normal) is filtered the same way. The body aligns to it,
    /// weighted against the surface normal, and walks along it.</item>
    /// </list>
    /// Also casts the single rays the gait and the suspension need, through the same ground mask. No allocation.
    /// <para>
    /// Luna port: the source's <c>ContactFilter2D</c> ray becomes a layer-mask <c>Physics2D.RaycastNonAlloc</c> (64-entry
    /// buffer) that skips triggers, as the filter did, besides the rig's own colliders; it also skips any other
    /// monster's piece, which a ghost (<see cref="MonsterGhost"/>, <see cref="PrototypeLegGhost"/>) may have moved onto
    /// the Debris layer the mask includes. <c>Vector2.SignedAngle</c> goes through <see cref="MonsterGeometry"/>.
    /// </para>
    /// </summary>
    internal sealed class PrototypeGroundSensor
    {
        private const int WallRows = 3;

        private static readonly RaycastHit2D[] s_hits = new RaycastHit2D[64];

        private readonly Transform _rig;
        private readonly Rigidbody2D _core;
        private readonly int _mask;
        private Vector2 _normalTarget = Vector2.up;
        private Vector2 _stanceTarget = Vector2.up;
        private Vector2 _surfacePoint;
        private float _unsupportedSeconds;
        private float _moveSign;
        private float _recentSpeed;

        public PrototypeGroundSensor(Transform rig, Rigidbody2D core, LayerMask groundMask)
        {
            this._rig = rig;
            this._core = core;
            this._mask = groundMask.value;
        }

        /// <summary>The filtered surface normal under and ahead of the body: the plant rays are cast against it.</summary>
        public Vector2 Normal { get; private set; } = Vector2.up;

        /// <summary>The filtered mean normal of the planted claws: the suspension pushes along it and the body walks
        /// across it.</summary>
        public Vector2 StanceNormal { get; private set; } = Vector2.up;

        /// <summary>The planted claws' mean normal this step, unfiltered (the surface normal with none planted): a
        /// surface whose normal differs from it is a new one to grab.</summary>
        public Vector2 FootNormal { get; private set; } = Vector2.up;

        /// <summary>The body's up axis is turned toward this: the stance normal, weighted, plus the surface normal.</summary>
        public Vector2 AlignNormal { get; private set; } = Vector2.up;

        /// <summary>Along the surface, toward the rig's forward (its facing).</summary>
        public Vector2 Tangent { get; private set; } = Vector2.right;

        /// <summary>0 with no ground within reach, 1 with the body at or below ride height, linear in between.</summary>
        public float Support { get; private set; }

        /// <summary>Any probe touched ground this step.</summary>
        public bool HasGround { get; private set; }

        /// <summary>Lowest station height over the surface along its normal, units; +infinity without ground.</summary>
        public float Clearance { get; private set; } = float.PositiveInfinity;

        /// <summary>How far the stations' mean height stands over the lowest, units; 0 with fewer than two stations on
        /// ground. The gait reads it as how rough the ground is (the reference's <c>heightSpread</c>).</summary>
        public float HeightSpread { get; private set; }

        /// <summary>The mean point the stations last found ground at: the surface the hips' heights are measured from.</summary>
        public Vector2 SurfacePoint => this._surfacePoint;

        /// <summary>+1 walking (or last walking) toward the facing, -1 away from it, 0 before the first walk since the
        /// spawn, as the reference's starts: a rig that has not walked has no way ahead, so a claw stepping under it
        /// reaches for no wall. Starting at +1, a fresh rig thrown or shoved toward its facing at a wall grabbed it
        /// and hung half up it (Play Mode, 2026-11-25); the reference's stepped back and stood. A turn keeps it.</summary>
        public float MoveSign => this._moveSign;

        /// <summary>The layers the probes and the claws stand on.</summary>
        public int Mask => this._mask;

        public void Forget()
        {
            this.Normal = Vector2.up;
            this.StanceNormal = Vector2.up;
            this.FootNormal = Vector2.up;
            this.AlignNormal = Vector2.up;
            this._normalTarget = Vector2.up;
            this._stanceTarget = Vector2.up;
            this.Support = 0f;
            this.HasGround = false;
            this.Clearance = float.PositiveInfinity;
            this.HeightSpread = 0f;
            this._unsupportedSeconds = 0f;
            this._recentSpeed = 0f;
        }

        /// <summary>A spawn: no walk is remembered (<see cref="MoveSign"/> 0).</summary>
        public void ForgetWalk()
        {
            this._moveSign = 0f;
        }

        /// <summary>
        /// One step of sensing. <paramref name="moveSign"/> is the walk's direction along the rig's forward (+1, -1,
        /// or 0 standing); only a walk looks for a wall or a ledge.
        /// </summary>
        public void Sense(PrototypeBodySettings settings, float moveSign, float dt)
        {
            bool isMoving = Mathf.Abs(moveSign) > 0f;
            if (isMoving) this._moveSign = Mathf.Sign(moveSign);
            float speed = this._core.linearVelocity.magnitude;
            this._recentSpeed = Mathf.Max(speed, Mathf.MoveTowards(this._recentSpeed, 0f, settings.SpeedMemoryFade * dt));

            Vector2 up = ((Vector2)this._core.transform.TransformVector(Vector3.up)).normalized;
            Vector2 motion = this.Forward() * this._moveSign;
            float ride = settings.RideHeight;
            Vector2 stationSum = this.ProbeStations(settings, up, motion, out Vector2 pointSum, out float lowest, out float heightSum, out int count);
            Vector2 lean = isMoving ? this.WallAhead(settings, up, motion) + this.DropAhead(settings) : Vector2.zero;

            bool wasSupported = this.Support > 0f;
            this.HasGround = count > 0;
            this.Clearance = lowest;
            this.HeightSpread = (count > 1) ? (heightSum / count) - lowest : 0f;
            float release = ride * settings.LiftReleaseFactor;
            this.Support = this.HasGround ? Mathf.Clamp01((release - lowest) / (release - ride)) : 0f;
            if ((this.Support > 0f) && !wasSupported && !this.IsCatchable(settings, stationSum.normalized, up)) this.Support = 0f;

            this._unsupportedSeconds = (this.Support > 0f) ? 0f : this._unsupportedSeconds + dt;
            if (count > 0) this._surfacePoint = pointSum / count;
            if (this._unsupportedSeconds > settings.ForgetDelay)
            {
                this._normalTarget = Vector2.up;
                this.Normal = Vector2.up;
            }
            else if (count > 0)
            {
                Vector2 sum = stationSum + lean;
                if (sum.sqrMagnitude > 1e-6f) this.Normal = TurnToward(settings, this.Normal, ref this._normalTarget, sum.normalized, dt);
            }
        }

        /// <summary>
        /// Follows the planted claws: <paramref name="footNormalSum"/> is the sum of their surface normals (zero with
        /// none planted). Sets the stance normal, the alignment normal and the tangent.
        /// </summary>
        public void Settle(PrototypeBodySettings settings, Vector2 footNormalSum, float dt)
        {
            if (footNormalSum.sqrMagnitude < 1e-6f)
            {
                this.FootNormal = this.Normal;
                this.StanceNormal = this.Normal;
                this._stanceTarget = this.Normal;
                this.AlignNormal = this.Normal;
            }
            else
            {
                this.FootNormal = footNormalSum.normalized;
                this.StanceNormal = TurnToward(settings, this.StanceNormal, ref this._stanceTarget, this.FootNormal, dt);
                this.AlignNormal = ((this.StanceNormal * settings.StanceNormalWeight) + this.Normal).normalized;
            }

            // A fixed handedness: toward the facing on a floor, up a wall the body faces, along a ceiling back the way
            // it came. Never flips with how the body happens to be turned (held, or rolling). The reference's flips to
            // agree with the body's right; the two only differ while the body is turned past 90° from its surface.
            this.Tangent = new Vector2(this.StanceNormal.y, -this.StanceNormal.x) * PrototypeRig.Mirror(this._rig);
        }

        /// <summary>A ray through the ground filter, ignoring the monster's own colliders.</summary>
        public bool Cast(Vector2 origin, Vector2 direction, float length, out RaycastHit2D hit)
        {
            int count = Physics2D.RaycastNonAlloc(origin, direction, s_hits, length, this._mask);
            float best = float.PositiveInfinity;
            hit = default;
            for (int i = 0; i < count; i++)
            {
                RaycastHit2D candidate = s_hits[i];
                Collider2D collider = candidate.collider;
                if (!collider || collider.isTrigger || (candidate.distance >= best) || collider.transform.IsChildOf(this._rig)) continue;
                Rigidbody2D body = collider.attachedRigidbody;
                if (body && body.GetComponent<MonsterPart>()) continue;

                best = candidate.distance;
                hit = candidate;
            }

            return best < float.PositiveInfinity;
        }

        /// <summary>The body's up in the world: the core's y axis.</summary>
        public Vector2 Up()
        {
            return ((Vector2)this._core.transform.TransformVector(Vector3.up)).normalized;
        }

        /// <summary>The body's forward in the world: the core's x axis, which turns with it up a wall and points left
        /// on a mirrored rig. (The rig root's axis stays level, so on a wall it says nothing about up or down.)</summary>
        public Vector2 Forward()
        {
            return ((Vector2)this._core.transform.TransformVector(Vector3.right)).normalized;
        }

        // O(stations). Sums the normals, contact points and heights found; each height is measured along the surface
        // normal.
        private Vector2 ProbeStations(PrototypeBodySettings settings, Vector2 up, Vector2 motion, out Vector2 pointSum, out float lowest,
            out float heightSum, out int count)
        {
            heightSum = 0f;
            Vector2 down = -up;
            float seek = settings.CornerSeekAngle * Mathf.Deg2Rad;
            Vector2 seekDown = (down * Mathf.Cos(seek)) - (motion * Mathf.Sin(seek));
            float length = settings.RideHeight * settings.ProbeRangeFactor;
            Vector2 normals = Vector2.zero;
            pointSum = Vector2.zero;
            lowest = float.PositiveInfinity;
            count = 0;
            foreach (float station in settings.Stations)
            {
                Vector2 origin = this._core.transform.TransformPoint(new Vector3(station, 0f, 0f));
                if (!this.Cast(origin, down, length, out RaycastHit2D hit) && !this.Cast(origin, seekDown, length, out hit)) continue;

                normals += hit.normal;
                pointSum += hit.point;
                float height = Vector2.Dot(origin - hit.point, this.Normal);
                lowest = Mathf.Min(lowest, height);
                heightSum += height;
                count++;
            }
            return normals;
        }

        // The nearest wall ahead of the front station, over rows from the core's origin down to the probe depth,
        // weighted by how near it is.
        private Vector2 WallAhead(PrototypeBodySettings settings, Vector2 up, Vector2 motion)
        {
            float front = 0f;
            foreach (float station in settings.Stations)
            {
                front = Mathf.Max(front, Mathf.Abs(station));
            }

            Vector2 origin = (Vector2)this._core.transform.position + (motion * front);
            float length = settings.WallProbeLength;
            RaycastHit2D best = default;
            float nearest = float.PositiveInfinity;
            for (int row = 0; row < WallRows; row++)
            {
                float depth = settings.WallProbeDepth * row / (WallRows - 1);
                if (this.Cast(origin - (up * depth), motion, length, out RaycastHit2D hit) && (hit.distance < nearest))
                {
                    nearest = hit.distance;
                    best = hit;
                }
            }

            if (nearest == float.PositiveInfinity) return Vector2.zero;
            return best.normal * (settings.WallWeight * (1f - (nearest / length)));
        }

        // With no surface where the walk is heading, the face of the ledge it drops off, looked for from below the
        // edge back toward the body.
        private Vector2 DropAhead(PrototypeBodySettings settings)
        {
            float ride = settings.RideHeight;
            float front = 0f;
            foreach (float station in settings.Stations)
            {
                front = Mathf.Max(front, Mathf.Abs(station));
            }

            Vector2 direction = this.Tangent * this._moveSign;
            float look = front + (ride * settings.DropLook);
            Vector2 ahead = this._surfacePoint + (direction * look);
            if (this.Cast(ahead + (this.Normal * ride), -this.Normal, ride * settings.ProbeRangeFactor, out _)) return Vector2.zero;
            if (!this.Cast(ahead - (this.Normal * (ride * settings.DropFaceDepth)), -direction, look, out RaycastHit2D face)) return Vector2.zero;

            return face.normal * (settings.WallWeight * settings.DropWeight);
        }

        // Coming back from no support: not onto a steep surface at speed (a body thrown at a wall), nor onto one
        // facing against the body (it lands on its back).
        private bool IsCatchable(PrototypeBodySettings settings, Vector2 normal, Vector2 up)
        {
            bool isSteepAtSpeed = (normal.y < settings.SteepCatchNormalY) && (this._recentSpeed > settings.WallCatchSpeed);
            bool isAgainst = Vector2.Dot(normal, up) < settings.InvertedCatchDot;
            return !isSteepAtSpeed && !isAgainst;
        }

        // A target that follows the raw normal, and a normal that turns toward the target at a bounded rate.
        private static Vector2 TurnToward(PrototypeBodySettings settings, Vector2 current, ref Vector2 target, Vector2 raw, float dt)
        {
            target = Vector2.Lerp(target, raw, Mathf.Clamp01(settings.NormalFollow * dt)).normalized;
            if (target.sqrMagnitude < 1e-6f) target = raw;
            float turn = MonsterGeometry.SignedAngle(current, target);
            float step = Mathf.Clamp(turn, -settings.NormalTurnSpeed * dt, settings.NormalTurnSpeed * dt);
            return PrototypeRig.Rotate(current, step).normalized;
        }
    }
}
