using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The Prototype's step scheduling and foot placement, the reference's <c>SpiderLocomotion</c> gait:
    /// <list type="bullet">
    /// <item>One cycle phase for the rig, and each leg's own phase is it plus the leg's offset and the pair stagger,
    /// which with the authored offsets gives two alternating tripods. A leg swings while its phase is inside the swing
    /// window (the first <c>1 − duty</c> of its cycle) and lands when it leaves it, so the swing's progress is the
    /// phase itself and the tripods stay in lockstep. Two legs of one pair never swing at once; on rough ground no two
    /// legs do.</item>
    /// <item>The rhythm follows the (filtered) speed: a longer stride, a shorter duty and a higher cadence as the speed
    /// rises (duty 0.66 → 0.44, cadence 0.7 → 3.5 Hz). Over rough ground (the stations' heights spread apart) the
    /// stride shortens to 0.3 and the lift grows 1.8 times.</item>
    /// <item>A foot lands where a ray down the surface normal from its hip's level meets the ground, at its rest spot
    /// along the surface (a little narrower) plus a lead toward the motion. The spot is bounded before the cast by the
    /// leg's working range and by the horizontal it reaches at its hip's height. The landing is re-planned every step
    /// of the swing, and the foot travels there from where the claw actually was on a smooth arc with one bump of
    /// lift, raised along the mean of the two surfaces it leaves and lands on. A landing that finds no ground leaves
    /// the leg unplanted, tucked at its rest pose until ground comes within its reach.</item>
    /// <item>Climbing: a leg that finds a surface ahead of its hip unlike the one the claws stand on (a wall, or the
    /// ceiling from a wall) plants on it, a little way up from where its ray met it; a plant whose line from the hip
    /// is blocked lands on what blocks it instead. Each claw keeps the normal of the surface it stands on. With claws
    /// on two surfaces, the rearmost claw stretched far enough lets go and steps over to the new one.</item>
    /// <item>Standing, while any claw has drifted from its plant spot every leg steps in its window, at the slowest
    /// cadence. Walking, a claw left behind by more than <see cref="PrototypeGaitSettings.OutOfTurnStretch"/> working
    /// ranges steps out of turn, on a timer of one swing. A planted claw its leg can no longer reach is re-planted
    /// where it can, and one with no ground in reach lets go.</item>
    /// </list>
    /// Writes one claw target per leg; <see cref="PrototypeStance"/> solves and drives the legs. O(legs²) per step (the
    /// crossing checks); no allocation.
    /// </summary>
    internal sealed class PrototypeGait
    {
        private const float StrideShare = 0.95f;
        private const float LeadCap = 1.2f;
        private const float MovingSpeed = 0.2f;
        // The reference's rhythm, from a crawl (ratio 0) to full speed (ratio 1): the stride's share of its longest,
        // the stance share of the cycle (duty), the step height's share, and the share of the stride the body covers
        // per stance (cadence = speed × duty / (stride × StanceCover)).
        private const float CrawlStrideShare = 0.45f;
        private const float CrawlDuty = 0.66f;
        private const float RunDuty = 0.44f;
        private const float CrawlLiftShare = 0.5f;
        private const float StanceCover = 0.7f;
        // The plan blends the measured and the commanded speed half and half.
        private const float PlanBlend = 0.5f;
        // A foot lands this share of its rest spot out from the hip (reference StanceNarrowing 0.1).
        private const float PlantNarrowing = 0.9f;
        // A stance re-plant leads by half the swing's lead (reference).
        private const float ReplantLeadShare = 0.5f;
        // The step's lift is done by this share of the swing, so the claw comes down before the swing ends (reference
        // SwingTouchdown 0.95), rising over the first half of that and falling over the second (LiftEdge 0.5).
        private const float SwingTouchdown = 0.95f;
        private const float LiftEdge = 0.5f;
        // A planted claw is pressed no deeper than this share of its height over its anchor (reference 0.85).
        private const float PressFollow = 0.85f;
        // A plant's line from the hip is checked for a blocking surface over this share of its length.
        private const float BlockedShare = 0.95f;
        // The hip is never taken closer to the ground than this when the plant's horizontal is measured, units.
        private const float MinHipHeight = 0.1f;
        // A planted claw's footing is looked for this far either side of its anchor along its normal, units.
        private const float FootingProbe = 0.2f;

        private readonly PrototypeLeg[] _legs;
        private readonly PrototypeGroundSensor _sensor;
        private readonly bool[] _isSwinging;
        private readonly bool[] _hasAnchor;
        private readonly bool[] _isTransfer;
        private readonly bool[] _isLandingOnGround;
        private readonly float[] _swing;
        private readonly float[] _forcedLeft;
        private readonly float[] _forcedTotal;
        private readonly Vector2[] _anchor;
        private readonly Vector2[] _liftoff;
        private readonly Vector2[] _landing;
        private readonly Vector2[] _target;
        private readonly Vector2[] _footNormal;
        private readonly Vector2[] _liftoffNormal;
        private float _phase;
        private float _trackedSpeed;
        private float _roughness;
        // This step's rhythm.
        private float _frequency;
        private float _swingShare;
        private float _lead;
        private float _stepHeight;

        public PrototypeGait(PrototypeLeg[] legs, PrototypeGroundSensor sensor)
        {
            this._legs = legs;
            this._sensor = sensor;
            int count = legs.Length;
            this._isSwinging = new bool[count];
            this._hasAnchor = new bool[count];
            this._isTransfer = new bool[count];
            this._isLandingOnGround = new bool[count];
            this._swing = new float[count];
            this._forcedLeft = new float[count];
            this._forcedTotal = new float[count];
            this._anchor = new Vector2[count];
            this._liftoff = new Vector2[count];
            this._landing = new Vector2[count];
            this._target = new Vector2[count];
            this._footNormal = new Vector2[count];
            this._liftoffNormal = new Vector2[count];
            for (int i = 0; i < count; i++)
            {
                this._footNormal[i] = Vector2.up;
                this._liftoffNormal[i] = Vector2.up;
            }
        }

        /// <summary>Held up by a drag, a hanging leg keeps its authored pose against the body instead of reaching for the
        /// ground below (the reference's legs stay tucked; reaching down, ours splayed and tumbled the rig on release).</summary>
        public bool HangsWithBody { get; set; }

        public Vector2 Target(int leg) => this._target[leg];

        /// <summary>Where a planted leg's claw is anchored; meaningful only while <see cref="IsStanding"/>.</summary>
        public Vector2 Anchor(int leg) => this._anchor[leg];

        /// <summary>The rhythm's speed as a share of the walk speed, 0..1.</summary>
        public float SpeedRatio { get; private set; }

        /// <summary>The fastest walk the legs can step for, units/s, as of the last step (the reference's
        /// <c>gaitSpeedLimit</c>): the walk command is held to it. Unbounded before the first step.</summary>
        public float SpeedLimit { get; private set; } = float.PositiveInfinity;

        /// <summary>The normal of the surface a leg's claw stands on, or of the one it is swinging to.</summary>
        public Vector2 FootNormal(int leg) => this._footNormal[leg];

        /// <summary>The claws stand on, or swing between, two surfaces (a wall's foot, a ledge's edge).</summary>
        public bool IsCrossing { get; private set; }

        /// <summary>This leg's swing leaves one surface for another.</summary>
        public bool IsChangingSurface(int leg, PrototypeGaitSettings settings) =>
            this._isSwinging[leg] && (Vector2.Dot(this._liftoffNormal[leg], this._footNormal[leg]) < settings.SurfaceDot);

        public bool IsSwinging(int leg) => this._isSwinging[leg];

        /// <summary>This leg has let go of its surface to step over to another and has not lifted off yet.</summary>
        public bool IsTransferring(int leg) => this._isTransfer[leg] && !this._isSwinging[leg];

        /// <summary>Planted and bearing its share of the stance.</summary>
        public bool IsStanding(int leg) => this._hasAnchor[leg] && !this._isSwinging[leg];

        /// <summary>A swinging leg's progress 0..1; 0 while it stands.</summary>
        public float SwingProgress(int leg) => this._isSwinging[leg] ? this._swing[leg] : 0f;

        public void Forget()
        {
            for (int i = 0; i < this._legs.Length; i++)
            {
                this.Release(i);
                this._swing[i] = 0f;
            }
            this.IsCrossing = false;
            this._trackedSpeed = 0f;
            this._roughness = 0f;
        }

        /// <summary>Drops one leg out of the gait (the strike takes it); it re-plants when given back.</summary>
        public void Release(int leg)
        {
            this._isSwinging[leg] = false;
            this._hasAnchor[leg] = false;
            this._isTransfer[leg] = false;
            this._forcedLeft[leg] = 0f;
            this._footNormal[leg] = this._sensor.Normal;
        }

        /// <summary>
        /// Lifted off its support (picked up, afloat, or falling), the reference's: a standing claw whose anchor the
        /// leg still reaches keeps its hold, so a small lift leaves the feet planted; one that no longer reaches it takes
        /// hold of ground still within reach under its plant spot, as the reference's re-plant does; any other claw
        /// lets go and hangs at its rest pose. Carried by a drag (<see cref="HangsWithBody"/>) that pose is laid in the body's own
        /// frame, so the legs stay tucked against the body however it hangs; falling or afloat it is laid in the
        /// surface's frame, which is the world's once the surface is forgotten, so the legs reach down for the
        /// ground whichever way the body is turned. Without <paramref name="canHold"/> (afloat) every claw lets go.
        /// </summary>
        public void Dangle(PrototypeGaitSettings settings, bool[] taken, bool canHold)
        {
            this.SpeedRatio = 0f;
            this.IsCrossing = false;
            // Re-planted with no lead: the body is not walking.
            this._lead = 0f;
            for (int i = 0; i < this._legs.Length; i++)
            {
                PrototypeLeg leg = this._legs[i];
                if (taken[i] || !leg.IsIntact)
                {
                    this.Release(i);
                    continue;
                }

                if (canHold && !this._isSwinging[i] && !this._isTransfer[i] && this.HoldAnchor(settings, i))
                {
                    this._target[i] = this._anchor[i];
                    continue;
                }

                this.Release(i);
                this._swing[i] = 0f;
                this._target[i] = this.HangsWithBody ? this.BodyRestTarget(i) : this.RestTarget(i);
            }
        }

        /// <summary>
        /// Where a leg's claw is pointed: against its surface's normal. A leg hanging with a held body points it along
        /// the body's own down instead, the frame its rest spot is laid in: aimed at the world's down while the spot
        /// turned with the body, the solver wound a held rig's legs up to 85° off their pose (Play Mode, core held,
        /// 2026-11-27).
        /// </summary>
        public Vector2 ClawDirection(int leg)
        {
            if (this.IsHangingWithBody(leg)) return -this._sensor.Up();
            return -this._footNormal[leg];
        }

        /// <summary>This leg hangs at its authored pose against a held body (<see cref="HangsWithBody"/>), holding
        /// nothing.</summary>
        public bool IsHangingWithBody(int leg) => this.HangsWithBody && !this._hasAnchor[leg] && !this._isSwinging[leg];

        /// <summary>A claw's rest spot off the ground, the reference's: the authored offset from the hip laid along the
        /// surface's tangent and the alignment normal.</summary>
        public Vector2 RestTarget(int leg)
        {
            Vector2 offset = this._legs[leg].RestOffset;
            return this._legs[leg].HipWorld + (this._sensor.Tangent * offset.x) + (this._sensor.AlignNormal * offset.y);
        }

        /// <summary>A claw's rest spot in the body's own frame: the authored pose, however the body is turned.</summary>
        public Vector2 BodyRestTarget(int leg)
        {
            Vector2 offset = this._legs[leg].RestOffset;
            return this._legs[leg].HipWorld + (this._sensor.Forward() * offset.x) + (this._sensor.Up() * offset.y);
        }

        /// <summary>The sum of the standing claws' surface normals; zero with none standing.</summary>
        public Vector2 StandingNormalSum()
        {
            Vector2 sum = Vector2.zero;
            for (int i = 0; i < this._legs.Length; i++)
            {
                if (this.IsStanding(i)) sum += this._footNormal[i];
            }
            return sum;
        }

        /// <summary>
        /// One step of the gait. <paramref name="command"/> and <paramref name="along"/> are the commanded and the
        /// body's actual speed along <see cref="PrototypeGroundSensor.Tangent"/> (the actual one is filtered here);
        /// <paramref name="taken"/> marks legs the gait must leave alone. <paramref name="sag"/> is the body's height
        /// error (units, positive above the ride height) and <paramref name="tilt"/> its alignment error (radians,
        /// positive for a counter-clockwise correction) about <paramref name="center"/>; the planted claws follow both,
        /// as the reference's do. Unsupported, see <see cref="Dangle"/>.
        /// </summary>
        public void Step(PrototypeGaitSettings settings, float maxSpeed, float command, float along, float pace, bool[] taken,
            float sag, float tilt, Vector2 center, float dt)
        {
            this._trackedSpeed = Mathf.Lerp(this._trackedSpeed, along, Mathf.Clamp01(settings.SpeedFollow * dt));
            if (this._sensor.Support <= 0f)
            {
                this.Dangle(settings, taken, true);
                return;
            }

            bool isMoving = Mathf.Abs(command) > MovingSpeed;
            this.UpdateRhythm(settings, maxSpeed, command, pace, taken, dt);
            this.Scan(settings, taken, isMoving, out bool isAnySwinging, out bool needsRegroom, out int swingingPairs);
            bool isStepping = isMoving || needsRegroom;
            if (isStepping || isAnySwinging)
            {
                float cadence = isMoving ? this._frequency : (settings.CadenceFloor * pace);
                this._phase = Mathf.Repeat(this._phase + (cadence * dt), 1f);
            }

            this.IsCrossing = this.FindCrossing(settings);
            this.StartTransfer(settings, taken);
            bool isScrambling = this._sensor.HeightSpread > settings.ScrambleSpread;
            for (int i = 0; i < this._legs.Length; i++)
            {
                if (taken[i] || !this._legs[i].IsIntact)
                {
                    this.Release(i);
                    continue;
                }

                this.StepLeg(settings, i, isStepping, isScrambling, ref swingingPairs, sag, tilt, center, dt);
            }
        }

        /// <summary>
        /// The reference's rhythm. The speed the rhythm follows is the command, or the filtered actual speed up to the
        /// headroom over it; roughness eases toward the stations' height spread over the scramble spread. The half
        /// stride is the shortest working range of the legs in the gait, cut by the speed and the roughness; the step
        /// height grows with the roughness.
        /// </summary>
        private void UpdateRhythm(PrototypeGaitSettings settings, float maxSpeed, float command, float pace, bool[] taken, float dt)
        {
            float speed = Mathf.Max(Mathf.Abs(command), Mathf.Min(Mathf.Abs(this._trackedSpeed), Mathf.Abs(command) * settings.SpeedHeadroom));
            float ratio = (maxSpeed > 0f) ? Mathf.Clamp01(speed / maxSpeed) : 0f;
            this.SpeedRatio = ratio;
            float rough = Mathf.Clamp01(this._sensor.HeightSpread / Mathf.Max(settings.ScrambleSpread, 0.01f));
            this._roughness = Mathf.Lerp(this._roughness, rough, Mathf.Clamp01(settings.RoughFollow * dt));

            float longest = this.ShortestWorkingRange(settings, taken);
            // The fastest walk the legs can step for, at the longest stride, the run's duty and the top cadence.
            this.SpeedLimit = 2f * longest * StanceCover * settings.MaxCadence / RunDuty;
            float halfStride = Mathf.Max(settings.MinStride,
                longest * Mathf.Lerp(CrawlStrideShare, 1f, ratio) * Mathf.Lerp(1f, settings.RoughStride, this._roughness));
            float duty = Mathf.Lerp(CrawlDuty, RunDuty, ratio);
            this._frequency = Mathf.Clamp(speed * duty / (2f * halfStride * StanceCover), settings.CadenceFloor, settings.MaxCadence) * pace;
            this._swingShare = 1f - duty;
            float plan = Mathf.Lerp(this._trackedSpeed, command, PlanBlend);
            this._lead = Mathf.Sign(plan) * Mathf.Min(Mathf.Abs(plan) * duty / Mathf.Max(this._frequency, 0.1f), LeadCap * halfStride);
            this._stepHeight = settings.StepHeight * Mathf.Lerp(CrawlLiftShare, 1f, ratio) * Mathf.Lerp(1f, settings.RoughLift, this._roughness);
        }

        // The shortest working range of the legs in the gait, each at its hip's live height: the longest half stride
        // they all allow.
        private float ShortestWorkingRange(PrototypeGaitSettings settings, bool[] taken)
        {
            float shortest = float.PositiveInfinity;
            for (int i = 0; i < this._legs.Length; i++)
            {
                if (taken[i] || !this._legs[i].IsIntact) continue;
                shortest = Mathf.Min(shortest, this.WorkingRange(settings, this._legs[i]));
            }
            return float.IsPositiveInfinity(shortest) ? settings.MinStride : shortest;
        }

        /// <summary>The reference's working range: the half stride the leg allows with its hip at its live height over
        /// the surface, × 0.95.</summary>
        private float WorkingRange(PrototypeGaitSettings settings, PrototypeLeg leg)
        {
            float hipHeight = Vector2.Dot(leg.HipWorld - this._sensor.SurfacePoint, this._sensor.Normal);
            return Mathf.Max(settings.MinStride, leg.StrideRange(hipHeight) * StrideShare);
        }

        /// <summary>Which legs swing (and of which pairs), and whether the standing rig needs to re-groom: a claw
        /// stepping over to a new surface, or, standing, any claw drifted from its plant spot.</summary>
        private void Scan(PrototypeGaitSettings settings, bool[] taken, bool isMoving, out bool isAnySwinging, out bool needsRegroom, out int swingingPairs)
        {
            isAnySwinging = false;
            needsRegroom = false;
            swingingPairs = 0;
            for (int i = 0; i < this._legs.Length; i++)
            {
                if (taken[i] || !this._legs[i].IsIntact) continue;

                if (this._isSwinging[i])
                {
                    isAnySwinging = true;
                    swingingPairs |= PairMask(this._legs[i]);
                }
                else if (this._isTransfer[i])
                {
                    needsRegroom = true;
                }
                else if (!isMoving && this._hasAnchor[i] && (Mathf.Abs(this.Drift(i)) > settings.RegroomDrift))
                {
                    needsRegroom = true;
                }
            }
        }

        /// <summary>
        /// One leg's step, the reference's <c>DriveLeg</c>. A standing leg starts its swing anywhere in its window
        /// unless a leg of its pair swings (any leg, scrambling); past the window it starts only out of turn, which
        /// runs on its own timer. A swing lands when the leg's phase leaves the window, or when its timer runs out.
        /// </summary>
        private void StepLeg(PrototypeGaitSettings settings, int i, bool isStepping, bool isScrambling, ref int swingingPairs,
            float sag, float tilt, Vector2 center, float dt)
        {
            PrototypeLeg leg = this._legs[i];
            float legPhase = Mathf.Repeat(this._phase + leg.PhaseOffset + (settings.PairStagger * leg.PairIndex), 1f);
            bool isInWindow = legPhase < this._swingShare;
            int mask = PairMask(leg);
            bool isBlocked = !this._isSwinging[i] && (isScrambling ? (swingingPairs != 0) : ((swingingPairs & mask) != 0));
            bool isForced = isStepping && !isInWindow && !this._isSwinging[i] && (this._isTransfer[i] || (this._hasAnchor[i] && this.IsLeftBehind(settings, i)));

            if (isStepping && !this._isSwinging[i] && (isInWindow || isForced) && !isBlocked)
            {
                if (this.TryStartSwing(settings, i, isForced)) swingingPairs |= mask;
            }
            else if (!isInWindow && this._isSwinging[i] && (this._forcedLeft[i] <= 0f))
            {
                this.Land(i);
            }

            float t = this._isSwinging[i] ? Mathf.Clamp01(legPhase / Mathf.Max(this._swingShare, 1e-3f)) : 0f;
            if (this._forcedLeft[i] > 0f)
            {
                this._forcedLeft[i] -= dt;
                t = Mathf.Clamp01(1f - (this._forcedLeft[i] / Mathf.Max(this._forcedTotal[i], 0.01f)));
                if ((this._forcedLeft[i] <= 0f) && this._isSwinging[i]) this.Land(i);
            }

            this._swing[i] = t;
            this._target[i] = this._isSwinging[i] ? this.SwingTarget(settings, i, t) : this.StanceTarget(settings, i, sag, tilt, center);
        }

        // Walking, a claw left behind (or ahead) of its plant spot by more than the out-of-turn stretch, in working
        // ranges along the surface.
        private bool IsLeftBehind(PrototypeGaitSettings settings, int i)
        {
            float range = this.WorkingRange(settings, this._legs[i]);
            return Mathf.Abs(this.Drift(i)) > (settings.OutOfTurnStretch * range);
        }

        // How far a planted claw sits from its plant spot along the surface, units.
        private float Drift(int i)
        {
            PrototypeLeg leg = this._legs[i];
            return Vector2.Dot(this._anchor[i] - leg.HipWorld, this._sensor.Tangent) - this.PlantAlong(leg);
        }

        // A leg's plant spot along the surface from its hip: its rest spot, a little narrower.
        private float PlantAlong(PrototypeLeg leg) => leg.RestOffset.x * PlantNarrowing;

        /// <summary>The reference's swing start: refused while the landing's surface lies further below the hip than
        /// the leg reaches (the leg stays planted); otherwise the claw lifts off from where it actually is, and an
        /// out-of-turn step gets one swing's time on its own timer.</summary>
        private bool TryStartSwing(PrototypeGaitSettings settings, int i, bool isForced)
        {
            PrototypeLeg leg = this._legs[i];
            Vector2 standing = this._footNormal[i];
            Vector2 landing = this.PlantPoint(settings, i, this._lead, true, out _);
            if (Vector2.Dot(leg.HipWorld - landing, this._footNormal[i]) > (leg.MaxReach * settings.SwingReachLimit))
            {
                this._footNormal[i] = standing;
                return false;
            }

            this._isSwinging[i] = true;
            this._liftoff[i] = leg.ClawWorld;
            this._liftoffNormal[i] = standing;
            float forced = isForced ? (this._swingShare / Mathf.Max(settings.CadenceFloor, this._frequency)) : 0f;
            this._forcedLeft[i] = forced;
            this._forcedTotal[i] = forced;
            return true;
        }

        // A landing on ground anchors the claw there; one that found none leaves it unplanted.
        private void Land(int i)
        {
            this._isSwinging[i] = false;
            this._isTransfer[i] = false;
            this._forcedLeft[i] = 0f;
            this._hasAnchor[i] = this._isLandingOnGround[i];
            if (this._hasAnchor[i]) this._anchor[i] = this._landing[i];
        }

        private Vector2 SwingTarget(PrototypeGaitSettings settings, int i, float t)
        {
            this._landing[i] = this.PlantPoint(settings, i, this._lead, true, out this._isLandingOnGround[i]);
            Vector2 normal = this._footNormal[i] + this._liftoffNormal[i];
            normal = (normal.sqrMagnitude > 1e-6f) ? normal.normalized : this._sensor.Normal;
            float u = Mathf.Clamp01(t / SwingTouchdown);
            float lift = PrototypeRig.Smooth(u / LiftEdge) * (1f - PrototypeRig.Smooth((u - 1f + LiftEdge) / LiftEdge));
            return Vector2.Lerp(this._liftoff[i], this._landing[i], PrototypeRig.Smooth(t))
                + (normal * (this._stepHeight * this._legs[i].LiftScale * lift));
        }

        /// <summary>
        /// A planted claw's target, the reference's: its anchor, moved along the normal by the body's height error
        /// (so the leg keeps its bend while the suspension works), pressed into the ground (no deeper than it already
        /// sits over its anchor allows) and moved by the tilt error times its distance across the body (the claws on
        /// the side to be raised reach down). A claw that holds no anchor (stepping over to a new surface, or nothing
        /// in reach) is tucked at its rest spot.
        /// </summary>
        // Moved along the claw's own surface normal; the press eases off on a surface the body does not stand square to.
        private Vector2 StanceTarget(PrototypeGaitSettings settings, int i, float sag, float tilt, Vector2 center)
        {
            if (this._isTransfer[i] || !this.HoldAnchor(settings, i)) return this.RestTarget(i);

            Vector2 anchor = this._anchor[i];
            Vector2 normal = this._footNormal[i];
            Vector2 stance = this._sensor.StanceNormal;
            float height = Vector2.Dot(this._legs[i].ClawWorld - anchor, normal);
            float press = Mathf.Min(height * PressFollow, -settings.Press * Mathf.Clamp01(Vector2.Dot(normal, stance)));
            Vector2 across = new Vector2(stance.y, -stance.x);
            float lean = -tilt * Vector2.Dot(anchor - center, across) * settings.TiltCompensation;
            return anchor + (normal * (sag + press + lean));
        }

        /// <summary>
        /// The reference's hold: an anchor the leg still reaches (within the re-plant trigger of its reach) is kept,
        /// as long as there is still something under it. Otherwise the claw is re-planted at once, half a lead ahead; a
        /// plant with no ground, or one whose surface lies deeper below the hip than the leg reaches, leaves it
        /// unplanted. Letting go and taking hold again use two depths (0.97 and 0.95 of the reach) so a claw at the edge
        /// of its reach does not chatter.
        /// </summary>
        private bool HoldAnchor(PrototypeGaitSettings settings, int i)
        {
            PrototypeLeg leg = this._legs[i];
            Vector2 hip = leg.HipWorld;
            bool isInReach = (this._anchor[i] - hip).sqrMagnitude <= Square(leg.GateReach * settings.ReplantTrigger);
            if (this._hasAnchor[i] && isInReach && this.HasFooting(i)) return true;

            float lead = this._hasAnchor[i] ? (this._lead * ReplantLeadShare) : 0f;
            Vector2 plant = this.PlantPoint(settings, i, lead, false, out bool isOnGround);
            float depth = this._hasAnchor[i] ? settings.UnreachEnter : settings.UnreachExit;
            if (!isOnGround || (Vector2.Dot(hip - plant, this._footNormal[i]) > (leg.MaxReach * depth)))
            {
                this._hasAnchor[i] = false;
                return false;
            }

            this._anchor[i] = plant;
            this._hasAnchor[i] = true;
            return true;
        }

        // Something is still under a planted claw's anchor. The reference keeps an anchor in reach whatever happens to
        // the surface; on what the ground mask lets ours stand on (a body's debris, a dropped weapon, a block), that
        // left a claw standing on thin air once the thing it stood on faded, was cleared or rolled away (GD report
        // 2026-11-26). One short ray along the claw's own normal.
        private bool HasFooting(int i)
        {
            Vector2 normal = this._footNormal[i];
            return this._sensor.Cast(this._anchor[i] + (normal * FootingProbe), -normal, 2f * FootingProbe, out _);
        }

        // Feet on two surfaces: a swing between unlike normals, or two standing claws on unlike normals.
        private bool FindCrossing(PrototypeGaitSettings settings)
        {
            bool hasFirst = false;
            Vector2 first = Vector2.zero;
            for (int i = 0; i < this._legs.Length; i++)
            {
                if (this._isSwinging[i])
                {
                    if (Vector2.Dot(this._liftoffNormal[i], this._footNormal[i]) < settings.SurfaceDot) return true;
                    continue;
                }
                if (!this._hasAnchor[i]) continue;

                if (hasFirst && (Vector2.Dot(first, this._footNormal[i]) < settings.SurfaceDot)) return true;
                if (!hasFirst)
                {
                    first = this._footNormal[i];
                    hasFirst = true;
                }
            }
            return false;
        }

        /// <summary>
        /// With claws on two surfaces, the standing claw furthest behind the walk and stretched past the transfer share
        /// of its reach lets go and steps over: it bears no stance until it lands, and steps on its next chance, out of
        /// turn if need be. One at a time. O(legs²).
        /// </summary>
        private void StartTransfer(PrototypeGaitSettings settings, bool[] taken)
        {
            if (this.AnyTransferring()) return;

            Vector2 motion = this._sensor.Tangent * this._sensor.MoveSign;
            int chosen = -1;
            float furthest = 0f;
            for (int i = 0; i < this._legs.Length; i++)
            {
                if (taken[i] || !this.IsStanding(i) || !this._legs[i].IsIntact || !this.HasUnlikeNeighbour(settings, i)) continue;

                Vector2 reach = this._anchor[i] - this._legs[i].HipWorld;
                float behind = -Vector2.Dot(reach, motion);
                if ((reach.magnitude < settings.TransferStretch * this._legs[i].GateReach) || (behind <= furthest)) continue;

                chosen = i;
                furthest = behind;
            }

            if (chosen < 0) return;
            this._isTransfer[chosen] = true;
            this._hasAnchor[chosen] = false;
        }

        private bool HasUnlikeNeighbour(PrototypeGaitSettings settings, int leg)
        {
            for (int i = 0; i < this._legs.Length; i++)
            {
                if ((i != leg) && this.IsStanding(i) && (Vector2.Dot(this._footNormal[leg], this._footNormal[i]) < settings.SurfaceDot)) return true;
            }
            return false;
        }

        private bool AnyTransferring()
        {
            foreach (bool transfer in this._isTransfer)
            {
                if (transfer) return true;
            }
            return false;
        }

        /// <summary>
        /// The reference's plant point. The claw's plant spot along the surface plus <paramref name="lead"/> is
        /// bounded first: the lead to the leg's working range, the whole offset to the hip span of it, and then to the
        /// horizontal the leg reaches at its hip's height (no closer to the hip than the plant spot itself), so a
        /// landing never asks for a straightened leg. With <paramref name="canGrab"/>, a leg stepping toward the walk
        /// (or over to a new surface, or while the feet cross between two) first looks for a surface ahead to grab.
        /// Then a ray down the surface normal from the hip's level; with none found the point is laid at the hip's
        /// depth and <paramref name="isOnGround"/> is false. A plant whose line from the hip is blocked lands on what
        /// blocks it. Sets the leg's foot normal.
        /// </summary>
        private Vector2 PlantPoint(PrototypeGaitSettings settings, int i, float lead, bool canGrab, out bool isOnGround)
        {
            isOnGround = true;
            PrototypeLeg leg = this._legs[i];
            Vector2 normal = this._sensor.Normal;
            Vector2 tangent = this._sensor.Tangent;
            Vector2 hip = leg.HipWorld;
            float range = this.WorkingRange(settings, leg);
            float along = this.PlantAlong(leg);
            float span = range * settings.HipSpan;
            float offset = Mathf.Clamp(along + Mathf.Clamp(lead, -range, range), -span, span);
            float hipHeight = Mathf.Max(MinHipHeight, Vector2.Dot(hip - this._sensor.SurfacePoint, normal));
            float reach = leg.MaxReach * settings.PlantReach;
            float horizontal = Mathf.Sqrt(Mathf.Max(0f, (reach * reach) - (hipHeight * hipHeight)));
            offset = Mathf.Clamp(offset, Mathf.Min(along, -horizontal), Mathf.Max(along, horizontal));

            bool isHeadingOn = (offset * this._sensor.MoveSign) > 0f;
            if (canGrab && (this._isTransfer[i] || this.IsCrossing || isHeadingOn) && this.TryGrab(settings, i, out Vector2 grabbed)) return grabbed;

            Vector2 origin = hip + (tangent * offset);
            Vector2 plant;
            if (this._sensor.Cast(origin, -normal, range + hipHeight, out RaycastHit2D hit))
            {
                this._footNormal[i] = hit.normal;
                plant = hit.point;
            }
            else
            {
                this._footNormal[i] = normal;
                isOnGround = false;
                plant = origin - (normal * hipHeight);
            }

            Vector2 line = plant - hip;
            float length = line.magnitude;
            if ((length > 1e-4f) && this._sensor.Cast(hip, line / length, length * BlockedShare, out RaycastHit2D blocked))
            {
                plant = this.PlantOn(settings, i, blocked);
            }
            return plant;
        }

        /// <summary>A surface ahead of the hip, along the claws' surface toward the walk, unlike the one they stand on
        /// and near enough to reach: the claw is planted on it.</summary>
        private bool TryGrab(PrototypeGaitSettings settings, int i, out Vector2 plant)
        {
            plant = default;
            PrototypeLeg leg = this._legs[i];
            Vector2 stance = this._sensor.FootNormal;
            Vector2 ahead = new Vector2(stance.y, -stance.x);
            if (Vector2.Dot(ahead, this._sensor.Tangent * this._sensor.MoveSign) < 0f) ahead = -ahead;

            Vector2 hip = leg.HipWorld;
            float reach = leg.GateReach;
            if (!this._sensor.Cast(hip, ahead, reach * settings.GrabLook, out RaycastHit2D hit)) return false;
            if (Vector2.Dot(hit.normal, stance) >= settings.SurfaceDot) return false;
            if (Mathf.Abs(Vector2.Dot(hip - hit.point, hit.normal)) > reach * settings.GrabReach) return false;

            plant = this.PlantOn(settings, i, hit);
            return true;
        }

        /// <summary>
        /// A claw put on the surface <paramref name="met"/>: along that surface, away from the one the claws stand on
        /// (up a wall from the floor), as far as the grab reach allows at the hip's distance from it and no higher
        /// above the hip, along the body's up, than the climb share of the reach, then a ray onto it. Sets the leg's
        /// foot normal.
        /// </summary>
        private Vector2 PlantOn(PrototypeGaitSettings settings, int i, RaycastHit2D met)
        {
            PrototypeLeg leg = this._legs[i];
            Vector2 face = met.normal;
            Vector2 along = new Vector2(-face.y, face.x);
            Vector2 away = (this._sensor.Tangent * this._sensor.MoveSign) + this._sensor.FootNormal;
            if (Vector2.Dot(along, away) < 0f) along = -along;

            Vector2 hip = leg.HipWorld;
            float reach = leg.GateReach;
            float distance = Vector2.Dot(hip - met.point, face);
            float grab = reach * settings.GrabReach;
            float span = Mathf.Sqrt(Mathf.Max(0f, (grab * grab) - (distance * distance)));
            // Measured along the body's own up, as the reference's is: a body pitching onto a wall lets its first claws
            // climb higher up it.
            float rise = Vector2.Dot(along, this._sensor.Up());
            if (rise > 0f) span = Mathf.Min(span, reach * settings.ClawRise / rise);

            if (this._sensor.Cast(hip + (along * span), -face, reach, out RaycastHit2D hit))
            {
                this._footNormal[i] = hit.normal;
                return hit.point;
            }

            this._footNormal[i] = face;
            return met.point;
        }

        private static int PairMask(PrototypeLeg leg) => 1 << Mathf.Clamp(leg.PairIndex, 0, 30);

        private static float Square(float value) => value * value;
    }
}
