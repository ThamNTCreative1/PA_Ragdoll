using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// An outer leg (the front and back pairs): five segments, each on a HingeJoint2D to the one before it, the first
    /// to the core, as the reference's <c>SpiderHingeLeg</c>.
    /// <para>
    /// <see cref="Solve"/> turns a claw target into joint deflections from the authored pose by cyclic coordinate
    /// descent, the reference's method: sweeps from the tip to the hip, each joint turning a share of the angle that
    /// brings the claw onto the target (half as much per joint further out, so the hip bends most), within the
    /// authored limits; then the last segment is pointed along the requested claw direction and the rest re-aimed. A
    /// target the chain cannot reach keeps the closest pose found. (The reference instead refuses such a target and
    /// unwinds toward the authored pose; our longer bones stall at their limits when a swing passes close under the
    /// hip, and the unwind then flung the claw 1.7 u up when the next solve caught on — headless probe 2026-11-25.)
    /// <see cref="Drive"/> then turns each segment toward its solved deflection by velocity.
    /// </para>
    /// Cost: O(sweeps × segments²) trig per solve, about 750 sin/cos for a five-segment leg; no allocation.
    /// </summary>
    public sealed class PrototypeHingeLeg : PrototypeLeg
    {
        private const int SolverSweeps = 10;
        private const int ClawPasses = 2;
        private const float ProximalBias = 0.5f;
        private const float SolveTolerance = 0.05f;
        private const float ReachScale = 1.1f;
        private const float ChainReachShare = 0.98f;
        // The deflections from the authored pose sum to no more than this either way, degrees: a chain free to coil on
        // itself crawled an upturned rig along on its own legs (reference WindLimit). The reference's 120 held our
        // longer legs' strike claw at (0.85, 0.34) rest reaches against (0.40, 0.65); 180 lets it rise there
        // (batchmode PrototypeTests, 2026-11-26).
        private const float WindLimit = 180f;
        // The reference's warm start keeps 0.9 of the last solution per 5 ms step.
        private const float WarmStart = 0.9f;
        private const float WarmStartStep = 0.005f;
        private const float StableGainStep = 0.6f;
        // The hip height is held between these shares of the rest reach when the stride is measured.
        private const float MinHeightShare = 0.05f;
        private const float MaxHeightShare = 0.95f;

        private HingeJoint2D[] _hinges;
        private float[] _lengths;
        private float[] _offsets;
        private float[] _restRelative;
        private float[] _lower;
        private float[] _upper;
        private float[] _bias;
        private float[] _solution;
        private float[] _absolute;
        private float[] _command;
        private float[] _commandRate;
        private Vector2[] _points;
        private float _chain;

        public override bool HasSegments
        {
            get
            {
                if ((this.segments == null) || (this.segments.Length == 0)) return false;
                foreach (MonsterPart segment in this.segments)
                {
                    if (!segment || !segment.Hinge) return false;
                }
                return this.segments[0].Hinge.connectedBody;
            }
        }

        public override Vector2 HipWorld => PrototypeRig.JointPoint(this._hinges[0]);

        public override float StrideRange(float hipHeight)
        {
            float rest = this.RestReach;
            float height = Mathf.Clamp(hipHeight, MinHeightShare * rest, MaxHeightShare * rest);
            return Mathf.Sqrt((rest * rest) - (height * height));
        }

        public override void ResetSolution()
        {
            for (int i = 0; i < this._solution.Length; i++)
            {
                this._solution[i] = 0f;
                this._command[i] = 0f;
                this._commandRate[i] = 0f;
            }
        }

        /// <summary>
        /// Solves the chain for the claw at <paramref name="targetWorld"/>, with its last segment pointed along
        /// <paramref name="clawDirectionWorld"/> when that is not zero. The solution is warm-started from the last
        /// one, eased toward the authored pose the way the reference's is.
        /// </summary>
        public override void Solve(Vector2 targetWorld, Vector2 clawDirectionWorld, bool isPlanted, float dt)
        {
            int count = this.segments.Length;
            float keep = Mathf.Pow(WarmStart, dt / WarmStartStep);
            for (int i = 0; i < count; i++)
            {
                this._solution[i] *= keep;
            }

            Vector2 hip = PrototypeRig.ToRig(this.Rig, this.HipWorld);
            float baseAngle = PrototypeRig.RigAngle(this.Rig, this.BaseTransform);
            Vector2 target = PrototypeRig.ToRig(this.Rig, targetWorld);
            Vector2 reach = target - hip;
            if (reach.sqrMagnitude > this.MaxReach * this.MaxReach) target = hip + (reach.normalized * this.MaxReach);

            this.Sweep(hip, baseAngle, target, count);
            if (clawDirectionWorld.sqrMagnitude > 0f)
            {
                Vector2 claw = this.Rig.InverseTransformVector(clawDirectionWorld);
                float clawAngle = Mathf.Atan2(claw.y, claw.x) * Mathf.Rad2Deg;
                for (int pass = 0; pass < ClawPasses; pass++)
                {
                    this.AimClaw(hip, baseAngle, clawAngle);
                    this.Sweep(hip, baseAngle, target, count - 1);
                }
                // The reference ends on one more claw aim. Ours does only for a planted claw: there it sets the claw
                // square on its surface, which is also what lets a dead rig's limp legs fold and the body sink, as the
                // reference's does. Swinging or hanging, ending on the aim left a held front leg's claw 1.7 u off its
                // hanging pose and the rig stuck at a ledge's edge (batchmode PrototypeTests, 2026-11-26).
                if (isPlanted) this.AimClaw(hip, baseAngle, clawAngle);
            }
        }

        /// <summary>
        /// The authored pose is every deflection at zero, so it is eased to directly, at the warm start's own rate,
        /// rather than solved for: five joints reach one claw spot in many poses, and the sweep, warm-started from
        /// wherever a held leg had been swung, settled in another one, a joint up to 72° off the standing pose (a trial
        /// preview-shaped leg pose, Editor PrototypeTests "Held legs hang", 2026-11-27).
        /// </summary>
        public override void SolveRest(Vector2 targetWorld, Vector2 clawDirectionWorld, float dt)
        {
            float keep = Mathf.Pow(WarmStart, dt / WarmStartStep);
            for (int i = 0; i < this._solution.Length; i++)
            {
                this._solution[i] *= keep;
            }
        }

        /// <summary>
        /// Moves each segment toward its solved deflection. The turn rate per joint is the reference's servo: gain ×
        /// error (scaled by <paramref name="speedBoost"/> and the pace) plus the solution's own rate of change, under
        /// the speed ceiling, which only the pace scales: the reference's motor keeps its 600 °/s however the gait
        /// boosts it. The rates are applied as velocities, hip to claw: each segment turns at its parent's
        /// angular velocity plus its joint's rate, and moves with its parent's velocity at the joint plus that turn
        /// about the joint, so the chain's velocities already satisfy every hinge.
        /// <para>
        /// The give: a joint's rate moves from the one the solver left it with toward the servo's by at most its
        /// acceleration ceiling × <paramref name="boost"/> per step (the reference motor's torque over the inertia it
        /// moves, its torque scaled by the same boost). A claw stopped by the ground or knocked by a hit bends its
        /// joints, and the drive brings them back as fast as the reference's motors would.
        /// </para>
        /// <para>
        /// Why not the hinge motors, as the reference does: five chained motors on segments this light do not
        /// converge in the 2D solver at this project's 60 Hz. Each motor's reaction undoes its neighbour's, the joints
        /// drift up to 35° from a held pose, and more torque makes it worse (headless probe 2026-11-25). Driven this
        /// way, a claw following a 2.5 Hz target stays within 0.1 u of it. The legs carry no load, so a drive with no
        /// reaction on the body is what the reference's design asks for anyway.
        /// </para>
        /// </summary>
        public override void Drive(float dt, PrototypeGaitSettings settings, float boost, float speedBoost, float pace)
        {
            if (dt <= 0f) return;

            float mirror = PrototypeRig.Mirror(this.Rig);
            float previous = PrototypeRig.RigAngle(this.Rig, this.BaseTransform);
            float maxSpeed = settings.LegMaxSpeed * pace;
            // A step closing more than StableGainStep of the error overshoots and the leg rings at 60 Hz, so the
            // boosted gain is capped (the reference boosts it freely at 200 Hz).
            float gain = Mathf.Min(settings.LegGain * speedBoost * pace, StableGainStep / dt);
            Rigidbody2D parent = this._hinges[0].connectedBody;
            float parentSpin = parent.angularVelocity;
            // The parent's spin as the solver left it, before this drive overwrote it: the joint's actual rate is
            // measured against it.
            float parentSolved = parentSpin;
            for (int i = 0; i < this.segments.Length; i++)
            {
                float angle = PrototypeRig.RigAngle(this.Rig, this.segments[i].transform);
                float measured = Mathf.DeltaAngle(this._restRelative[i], Mathf.DeltaAngle(previous, angle));
                previous = angle;

                float target = this._solution[i];
                float rate = (target - this._command[i]) / dt;
                float feedforward = 0.5f * (rate + this._commandRate[i]);
                this._commandRate[i] = rate;
                this._command[i] = target;
                // A joint that can only gain speed at its ceiling must also shed it at that rate: the servo asks for no
                // more than it can still stop from within the error left, or it would overshoot and swing the claw.
                float acceleration = settings.LegAcceleration(i) * boost * pace;
                float error = target - measured;
                float braking = Mathf.Sqrt(2f * acceleration * Mathf.Abs(error));
                float servo = Mathf.Clamp(PrototypeRig.ServoRate(error, gain, float.MaxValue), -braking, braking);
                float speed = Mathf.Clamp(servo + feedforward, -maxSpeed, maxSpeed);

                HingeJoint2D hinge = this._hinges[i];
                if (hinge.useMotor) hinge.useMotor = false;
                Rigidbody2D body = this.segments[i].Body;
                float solved = body.angularVelocity;
                float give = acceleration * dt;
                float turn = Mathf.MoveTowards(solved - parentSolved, mirror * speed, give);
                float spin = parentSpin + turn;
                PrototypeRig.SetTurn(parent, body, PrototypeRig.JointPoint(hinge), spin);
                parent = body;
                parentSpin = spin;
                parentSolved = solved;
            }
        }

        public override void Release()
        {
            if (this._hinges == null) return;

            foreach (HingeJoint2D hinge in this._hinges)
            {
                PrototypeRig.Release(hinge);
            }
        }

        /// <summary>Segment lengths, how each segment's hip-to-next-joint vector sits on its body, the rest angles
        /// between neighbours and the limits as deflection ranges.</summary>
        protected override void BuildChain(Transform rig)
        {
            int count = this.segments.Length;
            this._hinges = new HingeJoint2D[count];
            this._lengths = new float[count];
            this._offsets = new float[count];
            this._restRelative = new float[count];
            this._lower = new float[count];
            this._upper = new float[count];
            this._bias = new float[count];
            this._solution = new float[count];
            this._absolute = new float[count];
            this._command = new float[count];
            this._commandRate = new float[count];
            this._points = new Vector2[count + 1];

            for (int i = 0; i < count; i++)
            {
                this._hinges[i] = this.segments[i].Hinge;
                this._points[i] = PrototypeRig.ToRig(rig, PrototypeRig.JointPoint(this._hinges[i]));
                this._bias[i] = Mathf.Pow(ProximalBias, i);
                Vector2 range = PrototypeRig.DeflectionRange(this._hinges[i]);
                this._lower[i] = range.x;
                this._upper[i] = range.y;
            }
            this._points[count] = PrototypeRig.ToRig(rig, this.ClawWorld);

            float previous = PrototypeRig.RigAngle(rig, this.BaseTransform);
            this._chain = 0f;
            for (int i = 0; i < count; i++)
            {
                float angle = PrototypeRig.RigAngle(rig, this.segments[i].transform);
                Vector2 bone = this._points[i + 1] - this._points[i];
                this._lengths[i] = bone.magnitude;
                this._offsets[i] = Mathf.DeltaAngle(angle, Mathf.Atan2(bone.y, bone.x) * Mathf.Rad2Deg);
                this._restRelative[i] = Mathf.DeltaAngle(previous, angle);
                previous = angle;
                this._chain += this._lengths[i];
            }
        }

        protected override float ReachLimit()
        {
            return Mathf.Min(ReachScale * this.RestReach, ChainReachShare * this._chain);
        }

        private void Sweep(Vector2 hip, float baseAngle, Vector2 target, int joints)
        {
            int count = this.segments.Length;
            float wind = this.Wind();
            for (int sweep = 0; sweep < SolverSweeps; sweep++)
            {
                float largest = 0f;
                for (int j = joints - 1; j >= 0; j--)
                {
                    this.Forward(hip, baseAngle);
                    Vector2 toClaw = this._points[count] - this._points[j];
                    Vector2 toTarget = target - this._points[j];
                    if ((toClaw.sqrMagnitude < 1e-6f) || (toTarget.sqrMagnitude < 1e-6f)) continue;

                    float turn = this.BoundedTurn(j, MonsterGeometry.SignedAngle(toClaw, toTarget) * this._bias[j], wind);
                    this._solution[j] += turn;
                    wind += turn;
                    largest = Mathf.Max(largest, Mathf.Abs(turn));
                }

                if (largest < SolveTolerance) return;
            }
        }

        private void AimClaw(Vector2 hip, float baseAngle, float clawAngle)
        {
            int last = this.segments.Length - 1;
            this.Forward(hip, baseAngle);
            float without = this._absolute[last] - this._solution[last];
            float wanted = Mathf.DeltaAngle(without + this._offsets[last], clawAngle);
            this._solution[last] += this.BoundedTurn(last, wanted - this._solution[last], this.Wind());
        }

        // A joint's turn, held within its limits and within what keeps the chain's total wind inside WindLimit.
        private float BoundedTurn(int joint, float turn, float wind)
        {
            float value = this._solution[joint];
            float change = Mathf.Clamp(value + turn, this._lower[joint], this._upper[joint]) - value;
            return Mathf.Clamp(change, -WindLimit - wind, WindLimit - wind);
        }

        private float Wind()
        {
            float wind = 0f;
            foreach (float deflection in this._solution)
            {
                wind += deflection;
            }
            return wind;
        }

        // Forward kinematics of the solution: joint points and each segment's absolute rig angle.
        private void Forward(Vector2 hip, float baseAngle)
        {
            float angle = baseAngle;
            this._points[0] = hip;
            for (int i = 0; i < this.segments.Length; i++)
            {
                angle += this._restRelative[i] + this._solution[i];
                this._absolute[i] = angle;
                this._points[i + 1] = this._points[i] + (PrototypeRig.Direction(angle + this._offsets[i]) * this._lengths[i]);
            }
        }
    }
}
