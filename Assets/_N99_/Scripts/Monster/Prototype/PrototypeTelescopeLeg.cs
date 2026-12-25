using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// A middle leg, built as the reference's <c>SpiderTelescopeLeg</c>: a column hanging straight down from a hip on
    /// the core, made of a pivot (hinge to the core), sliding sections (SliderJoint2D) and rockers (hinges), with the
    /// claw at the bottom.
    /// <para>
    /// It does not swing like the outer legs. A claw target is split into four motions, each one bounded:
    /// <list type="bullet">
    /// <item><b>Tilt</b>: the pivot leans the whole column, taking <see cref="tiltShare"/> of the sideways reach, at
    /// most <see cref="tiltLimit"/>.</item>
    /// <item><b>Foot shift</b>: of what is left, the rockers take <see cref="footShiftShare"/>. The first rocker turns
    /// and the next turns back <see cref="rockerCounterShare"/> times as far, so the claw moves sideways and stays
    /// upright.</item>
    /// <item><b>Hip shift</b>: the rest moves the hip itself along the body, by moving the pivot's anchor on the
    /// core, at most <see cref="hipShiftRange"/>.</item>
    /// <item><b>Length</b>: the sliding sections share whatever change of length is left, within their limits.</item>
    /// </list>
    /// The shifts move at a bounded speed toward their share; the joints are then driven by velocity, hip to claw, as
    /// <see cref="PrototypeHingeLeg"/>'s are (no motor reaction on the body).
    /// </para>
    /// Cost: O(segments) per step, a few trig calls; no allocation.
    /// </summary>
    public sealed class PrototypeTelescopeLeg : PrototypeLeg
    {
        private const float StableGainStep = 0.6f;
        private const float MinReachFloor = 0.05f;
        // A rocker with no limits is credited this much turn when its sideways reach is measured.
        private const float UnlimitedRockerAngle = 45f;

        [Header("Step decomposition (reference values)")]
        [Tooltip("Largest lean of the whole column at the pivot, degrees.")]
        [Range(0f, 45f)]
        [SerializeField] private float tiltLimit = 24f;

        [Tooltip("How far the hip may slide along the body either way, units.")]
        [Min(0f)]
        [SerializeField] private float hipShiftRange = 0.3f;

        [Tooltip("How far the claw may be moved sideways by the rockers either way, units; capped by what the rockers reach at their limits.")]
        [Min(0f)]
        [SerializeField] private float footShiftRange = 0.6f;

        [Tooltip("Share of the sideways reach taken by the lean.")]
        [Range(0f, 1f)]
        [SerializeField] private float tiltShare = 0.35f;

        [Tooltip("Share of what the lean leaves that the rockers take; the hip shift takes the rest.")]
        [Range(0f, 1f)]
        [SerializeField] private float footShiftShare = 0.7f;

        [Tooltip("Hip shift speed, units/s.")]
        [Min(0f)]
        [SerializeField] private float hipShiftSpeed = 4f;

        [Tooltip("Foot shift speed, units/s.")]
        [Min(0f)]
        [SerializeField] private float footShiftSpeed = 6f;

        [Tooltip("How fast the hip's share follows the target, 1/s: the share comes from the body's live pose, so unfiltered its shake would feed back into the leg. 0 turns the filter off.")]
        [Min(0f)]
        [SerializeField] private float hipShiftFollow = 8f;

        [Tooltip("How far the second rocker turns back per degree of the first, so the claw stays upright.")]
        [Min(0f)]
        [SerializeField] private float rockerCounterShare = 1.3f;

        [Header("Drive (reference values)")]
        [SerializeField] private float pivotGain = 20f;
        [SerializeField] private float maxPivotSpeed = 360f;
        [SerializeField] private float rockerGain = 12f;
        [SerializeField] private float maxRockerSpeed = 400f;
        [SerializeField] private float slideGain = 30f;
        [SerializeField] private float maxSlideSpeed = 5f;
        [SerializeField] private float slideDeadzone = 0.004f;

        private HingeJoint2D _pivot;
        private Vector2 _restAnchor;
        private bool[] _isSlider;
        private HingeJoint2D[] _hinges;
        private SliderJoint2D[] _sliders;
        private Vector2[] _slideAxis;
        private float[] _restExtension;
        private float[] _maxRetract;
        private float[] _maxExtend;
        private float[] _restRelative;
        private float[] _lower;
        private float[] _upper;
        private float[] _targets;
        private float[] _command;
        private float[] _commandRate;
        private int _slideCount;
        private int _firstRocker = -1;
        private int _secondRocker = -1;
        private float _rockerReach;
        private float _lateralRange;
        private float _restHeading;
        private float _minReach;
        private Vector2 _target;
        private bool _hasTarget;
        private float _hipShift;
        private float _hipGoal;
        private float _footShift;

        public override bool HasSegments
        {
            get
            {
                if ((this.segments == null) || (this.segments.Length < 2)) return false;
                if (!this.segments[0] || !this.segments[0].Hinge || !this.segments[0].Hinge.connectedBody) return false;
                for (int i = 1; i < this.segments.Length; i++)
                {
                    MonsterPart segment = this.segments[i];
                    if (!segment) return false;

                    bool isHinged = segment.Hinge && segment.Hinge.connectedBody;
                    bool isSliding = segment.Slider && segment.Slider.connectedBody;
                    if (!isHinged && !isSliding) return false;
                }
                return true;
            }
        }

        public override Vector2 HipWorld => this.BaseTransform.TransformPoint(this._restAnchor);

        // A telescope reaches its full length as a matter of course (the reference's).
        public override float GateReach => this.MaxReach;

        public override float StrideRange(float hipHeight)
        {
            return this.hipShiftRange + this._lateralRange;
        }

        public override void ResetSolution()
        {
            for (int i = 0; i < this._targets.Length; i++)
            {
                this._targets[i] = 0f;
                this._command[i] = 0f;
                this._commandRate[i] = 0f;
            }
            this._hipShift = 0f;
            this._hipGoal = 0f;
            this._footShift = 0f;
            this._hasTarget = false;
            if (this._pivot) this._pivot.connectedAnchor = this._restAnchor;
        }

        public override void Solve(Vector2 targetWorld, Vector2 clawDirectionWorld, bool isPlanted, float dt)
        {
            this._target = targetWorld;
            this._hasTarget = true;
        }

        /// <summary>
        /// Splits the target into the four motions (see the class summary), moves the hip's anchor, then drives each
        /// joint by velocity toward its share, hip to claw. As the reference's speed scale does, <paramref name="speedBoost"/>
        /// scales the servo gains, the shifts' speeds and the slide's and rockers' speed ceilings, all with
        /// <paramref name="pace"/>. <paramref name="boost"/>, the torque scale, has nothing to act on in a velocity
        /// drive and is not read.
        /// </summary>
        public override void Drive(float dt, PrototypeGaitSettings settings, float boost, float speedBoost, float pace)
        {
            if ((dt <= 0f) || !this._hasTarget) return;

            float motion = speedBoost * pace;
            float bodyAngle = PrototypeRig.RigAngle(this.Rig, this.BaseTransform);
            Vector2 right = PrototypeRig.Direction(bodyAngle);
            Vector2 up = PrototypeRig.Direction(bodyAngle + 90f);
            Vector2 hip = PrototypeRig.ToRig(this.Rig, this.HipWorld);
            Vector2 target = PrototypeRig.ToRig(this.Rig, this._target);
            float hipRate = this.Shift(target - hip, right, up, motion, dt);

            this._pivot.connectedAnchor = this._restAnchor + (Vector2.right * (this._hipShift / Mathf.Max(Mathf.Abs(this.BaseTransform.lossyScale.x), 1e-4f)));
            Vector2 offset = target - (right * this._footShift) - (hip + (right * this._hipShift));
            if (offset.sqrMagnitude < 1e-8f) return;

            this.PlaceTargets(offset, bodyAngle);
            this.DriveJoints(hipRate, motion, pace, dt);
        }

        public override void Release()
        {
            if (this._pivot) PrototypeRig.Release(this._pivot);
            if (this._hinges == null) return;

            for (int i = 1; i < this.segments.Length; i++)
            {
                if (this._hinges[i]) PrototypeRig.Release(this._hinges[i]);
                if (this._sliders[i] && this._sliders[i].useMotor) this._sliders[i].useMotor = false;
            }
        }

        /// <summary>
        /// Reads each joint's kind, rest pose and range: a slider's travel as retraction and extension along the
        /// column (out toward the claw), a hinge's as a deflection range. Measures how far sideways the rockers carry
        /// the claw at their limit, which caps the foot shift.
        /// </summary>
        protected override void BuildChain(Transform rig)
        {
            int count = this.segments.Length;
            this._pivot = this.segments[0].Hinge;
            this._pivot.autoConfigureConnectedAnchor = false;
            this._restAnchor = this._pivot.connectedAnchor;
            this._isSlider = new bool[count];
            this._hinges = new HingeJoint2D[count];
            this._sliders = new SliderJoint2D[count];
            this._slideAxis = new Vector2[count];
            this._restExtension = new float[count];
            this._maxRetract = new float[count];
            this._maxExtend = new float[count];
            this._restRelative = new float[count];
            this._lower = new float[count];
            this._upper = new float[count];
            this._targets = new float[count];
            this._command = new float[count];
            this._commandRate = new float[count];

            Vector2 claw = this.ClawWorld;
            float previous = PrototypeRig.RigAngle(rig, this.BaseTransform);
            this._slideCount = 0;
            this._firstRocker = -1;
            this._secondRocker = -1;
            for (int i = 0; i < count; i++)
            {
                Transform segment = this.segments[i].transform;
                float angle = PrototypeRig.RigAngle(rig, segment);
                this._restRelative[i] = Mathf.DeltaAngle(previous, angle);
                previous = angle;

                SliderJoint2D slider = (i > 0) ? this.segments[i].Slider : null;
                if (slider)
                {
                    this._isSlider[i] = true;
                    this._sliders[i] = slider;
                    this.ReadSlider(i, slider, claw);
                    this._slideCount++;
                    continue;
                }

                HingeJoint2D hinge = this.segments[i].Hinge;
                this._hinges[i] = hinge;
                Vector2 range = PrototypeRig.DeflectionRange(hinge);
                this._lower[i] = range.x;
                this._upper[i] = range.y;
                if (i == 0) continue;
                if (this._firstRocker < 0) this._firstRocker = i;
                else if (this._secondRocker < 0) this._secondRocker = i;
            }

            Vector2 reach = PrototypeRig.ToRig(rig, claw) - PrototypeRig.ToRig(rig, this.HipWorld);
            this._restHeading = Mathf.DeltaAngle(PrototypeRig.RigAngle(rig, this.BaseTransform), Mathf.Atan2(reach.y, reach.x) * Mathf.Rad2Deg);
            this.MeasureRockers(rig, claw);
        }

        protected override float ReachLimit()
        {
            float retract = 0f;
            float extend = 0f;
            for (int i = 0; i < this.segments.Length; i++)
            {
                retract += this._maxRetract[i];
                extend += this._maxExtend[i];
            }
            this._minReach = Mathf.Max(this.RestReach - retract, MinReachFloor);
            return this.RestReach + extend;
        }

        // The slider's own axis does not say which way is out; the claw does. Its angle is in the slider's own body's
        // frame, and its limits are in jointTranslation, which runs along that axis from this body's anchor to the
        // connected body's (measured 2026-11-25), so a slider authored against the outward direction extends as its
        // translation rises.
        private void ReadSlider(int i, SliderJoint2D slider, Vector2 claw)
        {
            Transform parent = slider.connectedBody.transform;
            slider.autoConfigureConnectedAnchor = false;
            Vector2 anchor = slider.transform.TransformPoint(slider.anchor);
            Vector2 outward = (claw - anchor).normalized;
            this._slideAxis[i] = ((Vector2)parent.InverseTransformVector(outward)).normalized;
            this._restExtension[i] = this.Extension(i);

            Vector2 axis = ((Vector2)slider.transform.TransformVector(PrototypeRig.Direction(slider.angle))).normalized;
            float sign = (Vector2.Dot(axis, outward) < 0f) ? 1f : -1f;
            if (!slider.useLimits) return;

            JointTranslationLimits2D limits = slider.limits;
            float rest = slider.jointTranslation;
            float lowest = sign * (limits.min - rest);
            float highest = sign * (limits.max - rest);
            this._maxExtend[i] = Mathf.Max(0f, Mathf.Max(lowest, highest));
            this._maxRetract[i] = Mathf.Max(0f, -Mathf.Min(lowest, highest));
        }

        // How far a slider's body has moved out along the column from its connected body, units.
        private float Extension(int i)
        {
            SliderJoint2D slider = this._sliders[i];
            Transform parent = slider.connectedBody.transform;
            Vector2 own = slider.transform.TransformPoint(slider.anchor);
            Vector2 other = parent.TransformPoint(slider.connectedAnchor);
            Vector2 axis = ((Vector2)parent.TransformVector(this._slideAxis[i])).normalized;
            return Vector2.Dot(own - other, axis);
        }

        /// <summary>The claw's sideways travel per unit sine of the first rocker's turn, measured at its limit, and the
        /// foot shift range that leaves.</summary>
        private void MeasureRockers(Transform rig, Vector2 claw)
        {
            this._rockerReach = 0f;
            this._lateralRange = 0f;
            if (this._firstRocker < 0) return;

            HingeJoint2D first = this._hinges[this._firstRocker];
            float limit = first.useLimits ? Mathf.Min(Mathf.Abs(this._lower[this._firstRocker]), Mathf.Abs(this._upper[this._firstRocker])) : UnlimitedRockerAngle;
            float lateral = this.LateralAt(rig, limit, claw);
            this._rockerReach = lateral / Mathf.Max(Mathf.Sin(limit * Mathf.Deg2Rad), 1e-3f);
            this._lateralRange = Mathf.Min(this.footShiftRange, Mathf.Abs(lateral));
        }

        // Where the claw goes sideways along the body when the first rocker turns degrees (rig frame) and the next
        // one turns back by the counter share.
        private float LateralAt(Transform rig, float degrees, Vector2 claw)
        {
            Vector2 start = PrototypeRig.ToRig(rig, PrototypeRig.JointPoint(this._hinges[this._firstRocker]));
            Vector2 foot = PrototypeRig.ToRig(rig, claw);
            Vector2 moved;
            if (this._secondRocker >= 0)
            {
                Vector2 middle = PrototypeRig.ToRig(rig, PrototypeRig.JointPoint(this._hinges[this._secondRocker]));
                moved = start + PrototypeRig.Rotate(middle - start, degrees) + PrototypeRig.Rotate(foot - middle, degrees * (1f - this.rockerCounterShare));
            }
            else
            {
                moved = start + PrototypeRig.Rotate(foot - start, degrees);
            }
            Vector2 right = PrototypeRig.Direction(PrototypeRig.RigAngle(rig, this.BaseTransform));
            return Vector2.Dot(moved - foot, right);
        }

        /// <summary>Splits the sideways reach of <paramref name="fromHip"/> into the lean, the foot shift and the hip
        /// shift, and moves both shifts toward their share. Returns the hip shift's rate, units/s along the body.</summary>
        private float Shift(Vector2 fromHip, Vector2 right, Vector2 up, float motion, float dt)
        {
            float lateral = Vector2.Dot(fromHip, right);
            float height = Mathf.Abs(Vector2.Dot(fromHip, up));
            float tiltRange = Mathf.Tan(this.tiltLimit * Mathf.Deg2Rad) * height;
            float rest = lateral - Mathf.Clamp(lateral * this.tiltShare, -tiltRange, tiltRange);
            float wantedFoot = Mathf.Clamp(rest * this.footShiftShare, -this._lateralRange, this._lateralRange);
            float wantedHip = Mathf.Clamp(rest - wantedFoot, -this.hipShiftRange, this.hipShiftRange);

            this._hipGoal = (this.hipShiftFollow > 0f) ? Mathf.Lerp(this._hipGoal, wantedHip, Mathf.Clamp01(dt * this.hipShiftFollow)) : wantedHip;
            float before = this._hipShift;
            this._hipShift = Mathf.MoveTowards(this._hipShift, this._hipGoal, this.hipShiftSpeed * motion * dt);
            this._footShift = Mathf.MoveTowards(this._footShift, wantedFoot, this.footShiftSpeed * motion * dt);
            return (this._hipShift - before) / dt;
        }

        // Each joint's share: the pivot's lean toward the offset, the slides' share of the length change, the
        // rockers' turn for the foot shift.
        private void PlaceTargets(Vector2 offset, float bodyAngle)
        {
            float heading = Mathf.DeltaAngle(bodyAngle, Mathf.Atan2(offset.y, offset.x) * Mathf.Rad2Deg);
            float tilt = Mathf.Clamp(Mathf.DeltaAngle(this._restHeading, heading), -this.tiltLimit, this.tiltLimit);
            this._targets[0] = Mathf.Clamp(tilt, this._lower[0], this._upper[0]);

            this.ShareSlides(Mathf.Clamp(offset.magnitude, this._minReach, this.MaxReach) - this.RestReach);

            if (this._firstRocker < 0) return;
            float rock = (Mathf.Abs(this._rockerReach) > 1e-3f) ? Mathf.Asin(Mathf.Clamp(this._footShift / this._rockerReach, -1f, 1f)) * Mathf.Rad2Deg : 0f;
            this._targets[this._firstRocker] = Mathf.Clamp(rock, this._lower[this._firstRocker], this._upper[this._firstRocker]);
            if (this._secondRocker >= 0)
            {
                this._targets[this._secondRocker] = Mathf.Clamp(-rock * this.rockerCounterShare, this._lower[this._secondRocker], this._upper[this._secondRocker]);
            }
        }

        // An even share of the extension per slider within its travel; what one cannot take goes to the next.
        private void ShareSlides(float extension)
        {
            if (this._slideCount == 0) return;

            float share = extension / this._slideCount;
            float left = 0f;
            for (int i = 0; i < this.segments.Length; i++)
            {
                if (!this._isSlider[i]) continue;
                this._targets[i] = Mathf.Clamp(share, -this._maxRetract[i], this._maxExtend[i]);
                left += share - this._targets[i];
            }
            for (int i = 0; (i < this.segments.Length) && (Mathf.Abs(left) > 1e-4f); i++)
            {
                if (!this._isSlider[i]) continue;
                float before = this._targets[i];
                this._targets[i] = Mathf.Clamp(before + left, -this._maxRetract[i], this._maxExtend[i]);
                left -= this._targets[i] - before;
            }
        }

        /// <summary>Velocity drive, hip to claw: each hinge turns its body at the parent's spin plus its servo rate
        /// about the joint (the pivot also carried along the body by the hip shift); each slider moves its body with
        /// the parent plus its servo rate along the column.</summary>
        private void DriveJoints(float hipRate, float motion, float pace, float dt)
        {
            float mirror = PrototypeRig.Mirror(this.Rig);
            float gainCap = StableGainStep / dt;
            Rigidbody2D parent = this._pivot.connectedBody;
            float previous = PrototypeRig.RigAngle(this.Rig, this.BaseTransform);
            for (int i = 0; i < this.segments.Length; i++)
            {
                Rigidbody2D body = this.segments[i].Body;
                float angle = PrototypeRig.RigAngle(this.Rig, this.segments[i].transform);
                float relative = Mathf.DeltaAngle(previous, angle);
                previous = angle;

                float target = this._targets[i];
                float rate = (target - this._command[i]) / dt;
                float feedforward = 0.5f * (rate + this._commandRate[i]);
                this._commandRate[i] = rate;
                this._command[i] = target;

                if (this._isSlider[i])
                {
                    SliderJoint2D slider = this._sliders[i];
                    if (slider.useMotor) slider.useMotor = false;
                    float error = target - (this.Extension(i) - this._restExtension[i]);
                    if (Mathf.Abs(error) < this.slideDeadzone) error = 0f;
                    float ceiling = this.maxSlideSpeed * motion;
                    float slide = Mathf.Clamp((error * Mathf.Min(this.slideGain * motion, gainCap)) + feedforward, -ceiling, ceiling);
                    Vector2 axis = ((Vector2)parent.transform.TransformVector(this._slideAxis[i])).normalized;
                    PrototypeRig.SetSlide(parent, body, axis, slide);
                    parent = body;
                    continue;
                }

                // The reference's: the pivot keeps its ceiling and follows the tilt's rate; the rockers' ceiling rises
                // with the boost, and they are held to their angle with no rate fed forward.
                bool isPivot = i == 0;
                float measured = Mathf.DeltaAngle(this._restRelative[i], relative);
                float gain = Mathf.Min((isPivot ? this.pivotGain : this.rockerGain) * motion, gainCap);
                float maxSpeed = isPivot ? (this.maxPivotSpeed * pace) : (this.maxRockerSpeed * motion);
                float lead = isPivot ? feedforward : 0f;
                float speed = Mathf.Clamp(PrototypeRig.ServoRate(target - measured, gain, float.MaxValue) + lead, -maxSpeed, maxSpeed);
                HingeJoint2D hinge = this._hinges[i];
                if (hinge.useMotor) hinge.useMotor = false;
                PrototypeRig.SetTurn(parent, body, PrototypeRig.JointPoint(hinge), parent.angularVelocity + (mirror * speed));
                if (isPivot) body.linearVelocity += ((Vector2)this.BaseTransform.TransformVector(Vector3.right)).normalized * hipRate;
                parent = body;
            }
        }
    }
}
