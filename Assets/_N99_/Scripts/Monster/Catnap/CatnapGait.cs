using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Catnap's step scheduling and paw placement (GD 2026-11-30).
    /// <list type="bullet">
    /// <item><b>Cycle.</b> One clock runs at a cadence set by the walk speed over the stride; each leg lifts when the
    /// clock crosses into its swing window (its own phase plus the duty), so the four lift a quarter cycle apart in the
    /// order the builder's phases give (hind near, fore near, hind far, fore far).</item>
    /// <item><b>Swing.</b> A lifted paw travels to its landing over its own timer, arched by the lift height and raised
    /// by what the paw's turn drops its toes, so they clear the ground; a fore paw folds toes-down early in the swing
    /// and opens flat to land. The
    /// landing is the leg's rest spot under its hip, led by half a stance's travel plus the travel during the swing,
    /// found by a ray down to the ground and refused past the leg's reach or the step height.</item>
    /// <item><b>Standing.</b> The clock stops. A paw left more than the rest slack from its rest spot steps back under
    /// its hip, one leg at a time, and a standing paw the body has moved past its reach steps at once, walking or not.</item>
    /// <item><b>No ground.</b> A paw with nowhere to land hangs at its authored offset from the hip until ground comes
    /// within reach.</item>
    /// </list>
    /// World-space and facing-aware; O(legs) per step plus one ray per landing.
    /// </summary>
    internal sealed class CatnapGait
    {
        // A paw found this close to the ground under its ankle counts as standing on it at a spawn or a landing.
        private const float TouchSlack = 0.2f;
        // The quarter cycle a fore leg lifts after the hind leg on its side, in the lateral sequence.
        private const float SideLag = 0.25f;
        // How far ahead of the fore swing the chest dip runs, share of the swing.
        private const float DipLead = 0.25f;
        // Extra ray length past the deepest landing a leg can take, units.
        private const float RayMargin = 0.5f;
        // A hit whose normal faces back against the step at least this much is a wall (about 45 degrees).
        private const float WallNormal = 0.7f;
        // How far over the highest step the wall ray runs, and how far short of a wall's face the toes stop, units.
        private const float WallRayClearance = 0.05f;
        // A landing drawn back to the leg's reach stops this share of the way, so a slope under it cannot put it just past.
        private const float ReachInset = 0.98f;
        // How long a planted paw must stand on nothing before it steps down, seconds.
        private const float UnsupportedDelay = 0.3f;

        private readonly CatnapLeg[] _legs;
        private readonly int _mask;
        private readonly bool[] _isPlanted;
        private readonly bool[] _isSwinging;
        private readonly Vector2[] _anchor;
        private readonly Vector2[] _normal;
        private readonly Vector2[] _swingFrom;
        private readonly Vector2[] _swingTo;
        private readonly Vector2[] _swingNormal;
        private readonly bool[] _hasLanding;
        private readonly float[] _swingProgress;
        private readonly float[] _swingSeconds;
        private readonly float[] _unsupportedFor;
        // For each hind leg, the fore leg on its side, whose print it steps into; -1 for a fore leg.
        private readonly int[] _printLeg;
        private float _clock;

        public CatnapGait(CatnapLeg[] legs, int groundMask)
        {
            this._legs = legs;
            this._mask = groundMask;
            int count = legs.Length;
            this._isPlanted = new bool[count];
            this._isSwinging = new bool[count];
            this._anchor = new Vector2[count];
            this._normal = new Vector2[count];
            this._swingFrom = new Vector2[count];
            this._swingTo = new Vector2[count];
            this._swingNormal = new Vector2[count];
            this._hasLanding = new bool[count];
            this._swingProgress = new float[count];
            this._swingSeconds = new float[count];
            this._unsupportedFor = new float[count];
            this._printLeg = new int[count];
            for (int i = 0; i < count; i++)
            {
                this._printLeg[i] = legs[i].IsFront ? -1 : SameSideFore(legs, i);
            }
        }

        /// <summary>The step cycle's cadence this step, cycles per second; 0 standing.</summary>
        public float Cadence { get; private set; }

        /// <summary>Where the cycle is, 0..1; the spine sways with it.</summary>
        public float Clock => this._clock;

        public bool IsPlanted(int leg) => this._isPlanted[leg];

        /// <summary>How deep into its swing the swinging fore paw is, 0..1: 0 with no fore paw swinging toward a landing, 1 a
        /// quarter of the swing before its middle, back to 0 a quarter before it lands. Led so: the suspension lags the
        /// ride, and on the swing's own middle the chest sat no lower than with both fore paws down (headless
        /// 2026-12-01).</summary>
        public float ForeSwingArc()
        {
            float arc = 0f;
            for (int i = 0; i < this._legs.Length; i++)
            {
                if (!this._legs[i].IsFront || !this._isSwinging[i] || !this._hasLanding[i]) continue;

                arc = Mathf.Max(arc, Mathf.Sin(Mathf.Clamp01(this._swingProgress[i] + DipLead) * Mathf.PI));
            }
            return arc;
        }

        public bool IsSwinging(int leg) => this._isSwinging[leg];

        /// <summary>How far along its swing the leg is, 0 to 1; meaningless when not swinging.</summary>
        public float SwingProgress(int leg) => this._swingProgress[leg];

        public Vector2 Anchor(int leg) => this._anchor[leg];

        public Vector2 Normal(int leg) => this._normal[leg];

        /// <summary>Drops every plant and swing: a spawn, a landing, a turn or a fall starts from where the paws are.</summary>
        public void Forget()
        {
            for (int i = 0; i < this._legs.Length; i++)
            {
                this._isPlanted[i] = false;
                this._isSwinging[i] = false;
            }
        }

        /// <summary>
        /// One step of the cycle. <paramref name="command"/> is the walk speed toward the facing (negative backs up),
        /// units/s; <paramref name="skip"/> marks legs the gait leaves alone (struck, held, lost);
        /// <paramref name="intoPrints"/> lets a hind paw land in its fore paw's print (see <see cref="PrintLead"/>).
        /// Afterwards each leg's ankle target is read with <see cref="AnkleTarget"/>.
        /// </summary>
        public void Step(CatnapGaitSettings settings, float command, float duty, float stride, float facing, bool[] skip, bool intoPrints,
            float pace, float dt)
        {
            float speed = Mathf.Abs(command);
            float cadence = (speed > 0.01f) ? Mathf.Clamp((speed * duty) / stride, settings.MinCadence, settings.MaxCadence) : 0f;
            this.Cadence = cadence * pace;
            float before = this._clock;
            this._clock = Mathf.Repeat(this._clock + (this.Cadence * dt), 1f);
            float swingSeconds = (1f - duty) / Mathf.Max(cadence, settings.MinCadence);
            float lead = (command * facing) * ((0.5f * duty / Mathf.Max(cadence, settings.MinCadence)) + swingSeconds);

            bool isAnySwinging = false;
            for (int i = 0; i < this._legs.Length; i++)
            {
                if (skip[i])
                {
                    this._isPlanted[i] = false;
                    this._isSwinging[i] = false;
                    continue;
                }

                if (!this._isPlanted[i] && !this._isSwinging[i]) this.TryTouchDown(i, settings);
                if (!this._isPlanted[i] && !this._isSwinging[i]) this.StepDown(i, settings, facing, swingSeconds / Mathf.Max(pace, 0.05f));
                isAnySwinging |= this._isSwinging[i];
            }

            for (int i = 0; i < this._legs.Length; i++)
            {
                if (skip[i]) continue;

                CatnapLeg leg = this._legs[i];
                if (!this._isPlanted[i]) this._unsupportedFor[i] = 0f;
                if (this._isSwinging[i])
                {
                    this.AdvanceSwing(i, settings, dt);
                    continue;
                }

                if (!this._isPlanted[i]) continue;

                this._unsupportedFor[i] = this.IsUnsupported(i, leg) ? (this._unsupportedFor[i] + dt) : 0f;
                if (!isAnySwinging && (this._unsupportedFor[i] >= UnsupportedDelay))
                {
                    this._unsupportedFor[i] = 0f;
                    this.StepDown(i, settings, facing, swingSeconds / Mathf.Max(pace, 0.05f));
                    isAnySwinging |= this._isSwinging[i];
                    continue;
                }

                bool isOverreached = Vector2.Distance(leg.HipWorld, this.PlantedAnkle(i, leg)) > (leg.Reach * settings.Overreach);
                bool isDue = (this.Cadence > 0f) && CrossedInto(before, this._clock, Mathf.Repeat(leg.Phase + duty, 1f));
                bool isStray = (this.Cadence <= 0f) && !isAnySwinging && (this.RestDistance(i, leg, facing) > settings.RestSlack);
                if (isOverreached || isDue || isStray)
                {
                    this.Lift(i, leg, settings, lead, facing, intoPrints, swingSeconds / Mathf.Max(pace, 0.05f));
                    isAnySwinging = true;
                }
            }
        }

        /// <summary>Where leg <paramref name="leg"/>'s ankle should be this step: on its plant, along its swing, or
        /// hanging at its authored offset under the hip when it has no ground.</summary>
        public Vector2 AnkleTarget(int leg, CatnapGaitSettings settings, Transform rig)
        {
            CatnapLeg part = this._legs[leg];
            if (this._isPlanted[leg]) return this.PlantedAnkle(leg, part);
            if (!this._isSwinging[leg]) return HangingAnkle(part, rig);

            float progress = this._swingProgress[leg];
            float along = PrototypeRig.Smooth(progress);
            Vector2 from = this._swingFrom[leg];
            Vector2 to = this._hasLanding[leg] ? this._swingTo[leg] : HangingAnkle(part, rig) - (Vector2.up * part.AnkleHeight);
            Vector2 normal = this._hasLanding[leg] ? this._swingNormal[leg] : Vector2.up;
            Vector2 ground = Vector2.Lerp(from, to, along);
            // Raised by what the paw's turn, as it is now, drops its sole: the fold is capped by the ankle's limits and the
            // drive lags it, and raising for the fold asked for lifted the leg past its reach at a wall (headless 2026-12-01).
            float toes = part.SoleDrop(part.PawTurn(this.GroundAngle(leg, rig)));
            float lift = (settings.LiftHeight * Mathf.Sin(progress * Mathf.PI)) + toes;
            return ground + (normal * part.AnkleHeight) + (Vector2.up * lift);
        }

        /// <summary>The paw's angle this step, rig degrees: squared on the ground under it, folded toes-down along a
        /// swing.</summary>
        public float PawAngle(int leg, CatnapGaitSettings settings, Transform rig)
        {
            return this.GroundAngle(leg, rig) + this.SwingFold(leg, settings);
        }

        // A swinging fore paw's fold from its standing angle, rig degrees, negative toes-down (the rig faces +x). A cat flicks
        // the paw back as it leaves the ground and opens it flat again to land: the fold peaks early (sin(pi * ease-out t)
        // peaks at t = 0.29), is gone at both ends and arrives flat. A sqrt ease, infinitely steep at the lift, folded
        // 30 degrees in one step, and the drive's feedforward flung the paw 0.5 u past its landing (headless 2026-12-01).
        private float SwingFold(int leg, CatnapGaitSettings settings)
        {
            if (!this._isSwinging[leg] || !this._legs[leg].IsFront) return 0f;

            float remaining = 1f - Mathf.Clamp01(this._swingProgress[leg]);
            float shape = Mathf.Sin(Mathf.PI * (1f - (remaining * remaining)));
            return -settings.SwingFold * shape;
        }

        // The ground's slope under the leg, rig degrees, for squaring the paw on it.
        private float GroundAngle(int leg, Transform rig)
        {
            Vector2 normal = this._isPlanted[leg] ? this._normal[leg] : (this._isSwinging[leg] && this._hasLanding[leg] ? this._swingNormal[leg] : Vector2.up);
            Vector2 local = rig.InverseTransformVector(normal);
            return (Mathf.Atan2(local.y, local.x) * Mathf.Rad2Deg) - 90f;
        }

        /// <summary>A hanging leg's ankle: the authored offset from the hip, laid in the rig frame.</summary>
        public static Vector2 HangingAnkle(CatnapLeg leg, Transform rig)
        {
            return (Vector2)rig.TransformPoint((Vector2)rig.InverseTransformPoint(leg.HipWorld) + leg.RestOffset);
        }

        private Vector2 PlantedAnkle(int i, CatnapLeg leg)
        {
            return this._anchor[i] + (this._normal[i] * leg.AnkleHeight);
        }

        // A paw that is not standing and not stepping: one already on the ground under its ankle (a spawn, a landing)
        // plants where it is.
        private void TryTouchDown(int i, CatnapGaitSettings settings)
        {
            CatnapLeg leg = this._legs[i];
            Vector2 ankle = leg.AnkleWorld;
            if (!this.Probe(ankle.x, ankle.y + settings.MaxStepHeight, leg.AnkleHeight + settings.MaxStepHeight + TouchSlack, out RaycastHit2D hit)) return;
            if ((ankle.y - hit.point.y) > (leg.AnkleHeight + TouchSlack)) return;

            this._isPlanted[i] = true;
            this._anchor[i] = new Vector2(ankle.x, hit.point.y);
            this._normal[i] = hit.normal;
        }

        // A leg back in the gait with its paw off the ground (the swipe's leg after its recovery) steps down to its rest
        // spot. Left hanging in its authored pose, it pressed on the floor short of a touchdown and stayed there, knee
        // bent, until the next walk (Play Mode 2026-11-30). With no ground to step to, it hangs as before.
        private void StepDown(int i, CatnapGaitSettings settings, float facing, float seconds)
        {
            CatnapLeg leg = this._legs[i];
            this._anchor[i] = leg.AnkleWorld - (Vector2.up * leg.AnkleHeight);
            this.Lift(i, leg, settings, 0f, facing, false, seconds);
            if (!this._hasLanding[i]) this._isSwinging[i] = false;
        }

        private void Lift(int i, CatnapLeg leg, CatnapGaitSettings settings, float lead, float facing, bool intoPrints, float seconds)
        {
            this._isPlanted[i] = false;
            this._isSwinging[i] = true;
            this._swingFrom[i] = this._anchor[i];
            this._swingProgress[i] = 0f;
            this._swingSeconds[i] = Mathf.Max(seconds, 0.05f);
            this._hasLanding[i] = (intoPrints && this.PrintLead(i, leg, lead, facing, out float printLead)
                    && this.FindLanding(leg, settings, printLead, facing, out this._swingTo[i], out this._swingNormal[i]))
                || this.FindLanding(leg, settings, lead, facing, out this._swingTo[i], out this._swingNormal[i])
                || this.FindLanding(leg, settings, 0f, facing, out this._swingTo[i], out this._swingNormal[i]);
        }

        // A cat walks in direct register: a hind paw lands in the print its fore paw on the same side is about to leave
        // (the fore lifts a quarter cycle after the hind, as the hind lands). The lead that puts hind leg i there, while
        // walking forward with that fore paw planted; false otherwise, and the usual lead stands.
        private bool PrintLead(int i, CatnapLeg leg, float lead, float facing, out float printLead)
        {
            printLead = 0f;
            int fore = this._printLeg[i];
            if ((fore < 0) || !this._isPlanted[fore] || (lead * facing <= 0f)) return false;

            float rest = leg.HipWorld.x + (leg.RestOffset.x * facing);
            printLead = this._anchor[fore].x - rest;
            return true;
        }

        // The fore leg on hind leg i's side: in the lateral sequence it lifts a quarter cycle after the hind one.
        private static int SameSideFore(CatnapLeg[] legs, int hind)
        {
            for (int i = 0; i < legs.Length; i++)
            {
                if (legs[i].IsFront && Mathf.Approximately(Mathf.Repeat(legs[i].Phase - legs[hind].Phase, 1f), SideLag)) return i;
            }
            return -1;
        }

        private void AdvanceSwing(int i, CatnapGaitSettings settings, float dt)
        {
            this._swingProgress[i] += dt / this._swingSeconds[i];
            if (this._swingProgress[i] < 1f) return;

            this._isSwinging[i] = false;
            if (!this._hasLanding[i]) return;

            this._isPlanted[i] = true;
            this._anchor[i] = this._swingTo[i];
            this._normal[i] = this._swingNormal[i];
        }

        // The rest spot under the hip (the authored lead, mirrored with the facing) plus the lead, on the ground below it.
        private bool FindLanding(CatnapLeg leg, CatnapGaitSettings settings, float lead, float facing, out Vector2 point, out Vector2 normal)
        {
            point = Vector2.zero;
            normal = Vector2.up;
            Vector2 hip = leg.HipWorld;
            float x = this.ShortOfWall(leg, settings, hip, hip.x + (leg.RestOffset.x * facing) + lead);
            if (!this.ProbeLanding(leg, settings, hip, x, out RaycastHit2D hit)) return false;

            // Past the leg's reach, the spot is drawn back along the ground to the reach's edge rather than given up: a
            // given-up lead landed the paw under its hip, and it overreached and stepped again at once (the far fore leg,
            // 0.09 u shorter than the near one, stepped 11 times to the near one's 7 chasing; headless 2026-12-01).
            float reach = leg.Reach * settings.Overreach;
            Vector2 ankle = hit.point + (hit.normal * leg.AnkleHeight);
            if (Vector2.Distance(hip, ankle) > reach)
            {
                float rise = hip.y - ankle.y;
                if (rise >= reach) return false;

                float along = Mathf.Sqrt((reach * reach) - (rise * rise)) * Mathf.Sign(ankle.x - hip.x) * ReachInset;
                if (!this.ProbeLanding(leg, settings, hip, hip.x + along, out hit)) return false;

                ankle = hit.point + (hit.normal * leg.AnkleHeight);
                if (Vector2.Distance(hip, ankle) > reach) return false;
            }

            point = hit.point;
            normal = hit.normal;
            return true;
        }

        // The ground under x, within the step height of where the leg's authored drop puts it.
        private bool ProbeLanding(CatnapLeg leg, CatnapGaitSettings settings, Vector2 hip, float x, out RaycastHit2D hit)
        {
            float depth = -leg.RestOffset.y + settings.MaxStepHeight + RayMargin;
            if (!this.Probe(x, hip.y, depth, out hit)) return false;

            float drop = hip.y - hit.point.y;
            return Mathf.Abs(drop - (-leg.RestOffset.y + leg.AnkleHeight)) <= settings.MaxStepHeight;
        }

        // A landing spot with a wall between it and the hip is pulled back short of the wall's face by the paw's toe reach.
        // The landing ray, cast down from hip height, cannot see the wall, and the folded, raised swing of a paw stepping
        // past the face drove it 0.14 u into the wall (headless 2026-12-01). The wall ray runs over the highest step,
        // so a riser the paw can climb is never taken for a wall.
        private float ShortOfWall(CatnapLeg leg, CatnapGaitSettings settings, Vector2 hip, float x)
        {
            float span = x - hip.x;
            float direction = Mathf.Sign(span);
            float ground = hip.y + leg.RestOffset.y - leg.AnkleHeight;
            Vector2 origin = new Vector2(hip.x, ground + settings.MaxStepHeight + WallRayClearance);
            float reach = Mathf.Abs(span) + leg.ToeReach;
            if (!CatnapProbe.Cast(origin, new Vector2(direction, 0f), reach, this._mask, out RaycastHit2D hit)) return x;
            if ((hit.normal.x * direction) > -WallNormal) return x;

            return hit.point.x - (direction * (leg.ToeReach + WallRayClearance));
        }

        private float RestDistance(int i, CatnapLeg leg, float facing)
        {
            float rest = leg.HipWorld.x + (leg.RestOffset.x * facing);
            return Mathf.Abs(this._anchor[i].x - rest);
        }

        // A planted paw whose ground is gone: a body it stood on faded away, a prop or a tile broke. Standing still, nothing
        // else lifts it, and the fore paws held 0.34 and 0.57 u over the floor where dead zombies had lain (Play Mode
        // 2026-12-01). The paw must also touch nothing, and the caller waits UnsupportedDelay and steps one leg at a
        // time, as a stray paw does: a dying body slumps and slides under the paws on it, off the anchor's ray, while
        // they still stand on it. One ray per planted leg whose paw touches nothing.
        private bool IsUnsupported(int i, CatnapLeg leg)
        {
            Rigidbody2D paw = leg.Paw ? leg.Paw.Body : null;
            if (paw && CatnapProbe.IsTouching(paw, this._mask)) return false;

            Vector2 normal = this._normal[i];
            Vector2 from = this._anchor[i] + (normal * TouchSlack);
            return !CatnapProbe.Cast(from, -normal, 2f * TouchSlack, this._mask, out _);
        }

        private bool Probe(float x, float top, float depth, out RaycastHit2D hit)
        {
            return CatnapProbe.Cast(new Vector2(x, top), Vector2.down, depth, this._mask, out hit) && (hit.normal.y > 0.3f);
        }

        // Whether the clock passed <paramref name="mark"/> going from before to after (wrapping at 1).
        private static bool CrossedInto(float before, float after, float mark)
        {
            if (after >= before) return (mark > before) && (mark <= after);
            return (mark > before) || (mark <= after);
        }
    }
}
