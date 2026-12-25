using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// One of Catnap's four legs: upper, lower and paw, hinged hip, knee and ankle. The leg carries no load (the stance's
    /// suspension holds the body); it only puts its ankle where it is told.
    /// <list type="bullet">
    /// <item><b>Solve</b> is a closed-form two-bone IK for the upper and lower parts, in the rig frame, with the knee on
    /// the side its kind bends: a fore leg's elbow behind the hip-to-ankle line, a hind leg's stifle ahead of it. The
    /// paw is held at the ground's slope. Each target is clamped inside its hinge's limits.</item>
    /// <item><b>Drive</b> turns each part toward its target by velocity, hip to paw, as The Prototype's legs do
    /// (<c>PrototypeHingeLeg.Drive</c> says why hinge motors cannot hold a light chain at 60 Hz): a servo with feedforward
    /// under a speed ceiling, reached no faster than the joint's acceleration ceiling allows, which is its give.</item>
    /// </list>
    /// Everything is measured in the rig root's frame, which the facing flip mirrors, so a pose solved there is the same
    /// pose either way.
    /// </summary>
    [Serializable]
    public sealed class CatnapLeg
    {
        private const int Count = 3;
        // A step closing more than this share of the error overshoots at 60 Hz (The Prototype's StableGainStep).
        private const float StableGainStep = 0.5f;
        // The IK never asks for a straighter leg than this share of its reach: a locked knee has no solution to follow.
        private const float MaxExtension = 0.995f;
        // The IK's bend side for a fore leg in the rig frame: the elbow behind the hip-to-ankle line. A hind leg's
        // stifle bends the other way, ahead of it.
        private const float ForeBendSign = -1f;

        [SerializeField] private MonsterPart upper;
        [SerializeField] private MonsterPart lower;
        [SerializeField] private MonsterPart paw;
        [Tooltip("A fore leg (on the chest) rather than a hind leg (on the hindquarters).")]
        [SerializeField] private bool isFront;
        [Tooltip("Where in the step cycle this leg lifts, 0..1.")]
        [Range(0f, 1f)]
        [SerializeField] private float phase;

        private readonly HingeJoint2D[] _hinges = new HingeJoint2D[Count];
        private readonly MonsterPart[] _segments = new MonsterPart[Count];
        private readonly float[] _rest = new float[Count];
        private readonly float[] _lower = new float[Count];
        private readonly float[] _upper = new float[Count];
        private readonly float[] _target = new float[Count];
        private readonly float[] _command = new float[Count];
        private readonly float[] _commandRate = new float[Count];
        private Transform _rig;
        private float _upperLength;
        private float _lowerLength;
        private float _upperBoneOffset;
        private float _lowerBoneOffset;
        private float _pawRest;
        private float _bendSign;
        private bool _hasCommand;
        // The sole's outline relative to the ankle, rig frame, as built: what a folding paw swings down toward the ground.
        private Vector2[] _sole = new Vector2[0];

        public bool IsFront => this.isFront;

        public float Phase => this.phase;

        public MonsterPart Upper => this.upper;

        public MonsterPart Lower => this.lower;

        public MonsterPart Paw => this.paw;

        /// <summary>The torso piece the hip hangs from.</summary>
        public Rigidbody2D BaseBody => this._hinges[0] ? this._hinges[0].connectedBody : null;

        /// <summary>Every part still on the rig.</summary>
        public bool IsIntact => this.upper && this.upper.IsPresent && this.lower && this.lower.IsPresent && this.paw && this.paw.IsPresent;

        public bool HasParts => this.upper && this.lower && this.paw && this.upper.Hinge && this.lower.Hinge && this.paw.Hinge;

        public Vector2 HipWorld => PrototypeRig.JointPoint(this._hinges[0]);

        public Vector2 AnkleWorld => PrototypeRig.JointPoint(this._hinges[2]);

        /// <summary>Hip to ankle when straight, units.</summary>
        public float Reach => this._upperLength + this._lowerLength;

        /// <summary>The ankle's height over the paw's sole, units: an ankle target is this far over the ground.</summary>
        public float AnkleHeight { get; private set; }

        /// <summary>How far the toes reach ahead of the ankle, rig frame, units, as built.</summary>
        public float ToeReach { get; private set; }

        /// <summary>The authored ankle relative to the hip, rig frame: x is the rest spot's lead, y the authored drop.</summary>
        public Vector2 RestOffset { get; private set; }

        /// <summary>Replaces the drawn rest offset with the one the leg's pair shares, rig units from the hip.</summary>
        public void ShareRest(Vector2 offset)
        {
            this.RestOffset = offset;
        }

        public bool Contains(Rigidbody2D body)
        {
            for (int i = 0; i < Count; i++)
            {
                if (this._segments[i] && (this._segments[i].Body == body)) return true;
            }
            return false;
        }

        public bool IsHeld()
        {
            for (int i = 0; i < Count; i++)
            {
                MonsterPart part = this._segments[i];
                if (part && part.IsPresent && (part.GrabCount > 0)) return true;
            }
            return false;
        }

        /// <summary>
        /// Measures the leg on the rig as authored (facing right or mirrored: the rig frame cancels the flip): bone
        /// lengths, where each bone lies on its part, the knee's side, the ankle's height over the sole and each hinge's
        /// range as a deflection from its authored angle.
        /// </summary>
        public void Build(Transform rig)
        {
            this._rig = rig;
            this._segments[0] = this.upper;
            this._segments[1] = this.lower;
            this._segments[2] = this.paw;
            for (int i = 0; i < Count; i++)
            {
                this._hinges[i] = this._segments[i].Hinge;
            }

            Vector2 hip = this.ToRig(this.HipWorld);
            Vector2 knee = this.ToRig(PrototypeRig.JointPoint(this._hinges[1]));
            Vector2 ankle = this.ToRig(this.AnkleWorld);
            this._upperLength = Vector2.Distance(hip, knee);
            this._lowerLength = Vector2.Distance(knee, ankle);
            this._upperBoneOffset = Angle(knee - hip) - PrototypeRig.RigAngle(rig, this.upper.transform);
            this._lowerBoneOffset = Angle(ankle - knee) - PrototypeRig.RigAngle(rig, this.lower.transform);
            this._pawRest = PrototypeRig.RigAngle(rig, this.paw.transform);
            // Set by the leg's kind, not read from the art: the legs are drawn almost straight, so the knee's side of
            // the hip-to-ankle line is a few pixels either way, and the far hind leg read as a fore leg (bent back, its
            // idle crossing the near one in an X, 2026-11-30).
            this._bendSign = this.isFront ? ForeBendSign : -ForeBendSign;
            this.RestOffset = ankle - hip;
            this.AnkleHeight = ankle.y - this.SoleHeight(rig);
            this._sole = this.SoleOutline(ankle);
            this.ToeReach = 0f;
            foreach (Vector2 point in this._sole)
            {
                this.ToeReach = Mathf.Max(this.ToeReach, point.x);
            }

            for (int i = 0; i < Count; i++)
            {
                HingeJoint2D hinge = this._hinges[i];
                float parentAngle = PrototypeRig.RigAngle(rig, hinge.connectedBody.transform);
                this._rest[i] = Mathf.DeltaAngle(parentAngle, PrototypeRig.RigAngle(rig, hinge.transform));
                Vector2 range = PrototypeRig.DeflectionRange(hinge);
                this._lower[i] = this._rest[i] + range.x;
                this._upper[i] = this._rest[i] + range.y;
            }
            this.ResetSolution();
        }

        /// <summary>Forgets the drive's memory, so the next drive starts without a stale feedforward.</summary>
        public void ResetSolution()
        {
            this._hasCommand = false;
            for (int i = 0; i < Count; i++)
            {
                this._target[i] = this._rest[i];
                this._commandRate[i] = 0f;
            }
        }

        /// <summary>
        /// Aims the ankle at <paramref name="ankleWorld"/> with the paw at <paramref name="groundAngle"/> (rig degrees,
        /// 0 = level). A target out of reach is approached along the same line, the leg no straighter than
        /// <paramref name="extension"/> of its reach. O(1).
        /// </summary>
        public void Solve(Vector2 ankleWorld, float groundAngle, float extension = MaxExtension)
        {
            Vector2 hip = this.ToRig(this.HipWorld);
            Vector2 toTarget = this.ToRig(ankleWorld) - hip;
            float minimum = Mathf.Abs(this._upperLength - this._lowerLength) + 0.01f;
            float distance = Mathf.Clamp(toTarget.magnitude, minimum, this.Reach * Mathf.Min(extension, MaxExtension));
            float direction = Angle(toTarget);
            float cosine = ((this._upperLength * this._upperLength) + (distance * distance) - (this._lowerLength * this._lowerLength))
                / (2f * this._upperLength * distance);
            float spread = Mathf.Acos(Mathf.Clamp(cosine, -1f, 1f)) * Mathf.Rad2Deg;
            float upperAngle = direction + (this._bendSign * spread);
            Vector2 knee = hip + (PrototypeRig.Direction(upperAngle) * this._upperLength);
            Vector2 ankle = hip + (PrototypeRig.Direction(direction) * distance);
            float lowerAngle = Angle(ankle - knee);

            float upperPart = upperAngle - this._upperBoneOffset;
            float lowerPart = lowerAngle - this._lowerBoneOffset;
            float baseAngle = PrototypeRig.RigAngle(this._rig, this.BaseBody.transform);
            this.SetTargets(Mathf.DeltaAngle(baseAngle, upperPart), Mathf.DeltaAngle(upperPart, lowerPart),
                Mathf.DeltaAngle(lowerPart, groundAngle + this._pawRest));
        }

        /// <summary>How far the paw is turned now from standing square on ground at <paramref name="groundAngle"/>, rig
        /// degrees, negative toes-down.</summary>
        public float PawTurn(float groundAngle)
        {
            return Mathf.DeltaAngle(groundAngle + this._pawRest, PrototypeRig.RigAngle(this._rig, this.paw.transform));
        }

        /// <summary>
        /// How much lower the paw's lowest point sits, units, when the paw is turned <paramref name="fold"/> degrees
        /// (rig frame) from its standing angle about the ankle: the extra height a swing must give the ankle so a folded
        /// paw's toes clear the ground they rose from. 0 for a fold that only raises the sole. O(sole points).
        /// </summary>
        public float SoleDrop(float fold)
        {
            if (this._sole.Length == 0) return 0f;

            float standing = float.MaxValue;
            float turned = float.MaxValue;
            foreach (Vector2 point in this._sole)
            {
                standing = Mathf.Min(standing, point.y);
                turned = Mathf.Min(turned, PrototypeRig.Rotate(point, fold).y);
            }
            return Mathf.Max(0f, standing - turned);
        }

        /// <summary>Holds a pose given as each joint's deflection from its authored angle, degrees (hip, knee, ankle):
        /// the attack poses and a hanging leg.</summary>
        public void Pose(float hip, float knee, float ankle)
        {
            this.SetTargets(this._rest[0] + hip, this._rest[1] + knee, this._rest[2] + ankle);
        }

        /// <summary>
        /// Turns each part toward its target, hip to paw, by velocity: each part spins at its parent's spin plus its
        /// joint's rate and moves with its parent's velocity at the joint, so the chain's velocities satisfy every
        /// hinge. The rate is a braking-limited servo plus the target's own rate of change, and moves from the joint's
        /// current rate by at most the acceleration ceiling per step. <paramref name="isBraced"/>: each joint may slow or
        /// stop at once (see <see cref="Brake"/>), so a spin a landing's impact put into it is not carried on. O(1).
        /// </summary>
        public void Drive(CatnapGaitSettings settings, float pace, float dt, bool isBraced = false)
        {
            if (dt <= 0f) return;

            float mirror = PrototypeRig.Mirror(this._rig);
            float maxSpeed = settings.LegMaxSpeed * pace;
            float gain = Mathf.Min(settings.LegGain * pace, StableGainStep / dt);
            float acceleration = settings.LegAcceleration * pace;
            Rigidbody2D parent = this.BaseBody;
            float parentSpin = parent.angularVelocity;
            float parentSolved = parentSpin;
            float previous = PrototypeRig.RigAngle(this._rig, parent.transform);
            for (int i = 0; i < Count; i++)
            {
                float angle = PrototypeRig.RigAngle(this._rig, this._segments[i].transform);
                float measured = Mathf.DeltaAngle(previous, angle);
                previous = angle;

                float target = this._target[i];
                float rate = this._hasCommand ? (Mathf.DeltaAngle(this._command[i], target) / dt) : 0f;
                float feedforward = 0.5f * (rate + this._commandRate[i]);
                this._commandRate[i] = rate;
                this._command[i] = target;

                float error = Mathf.DeltaAngle(measured, target);
                float braking = Mathf.Sqrt(2f * acceleration * Mathf.Abs(error));
                float servo = Mathf.Clamp(PrototypeRig.ServoRate(error, gain, float.MaxValue), -braking, braking);
                float speed = Mathf.Clamp(servo + feedforward, -maxSpeed, maxSpeed);

                HingeJoint2D hinge = this._hinges[i];
                if (hinge.useMotor) hinge.useMotor = false;
                Rigidbody2D body = this._segments[i].Body;
                float solved = body.angularVelocity;
                float turn = isBraced
                    ? Brake(solved - parentSolved, mirror * speed, acceleration * dt)
                    : Mathf.MoveTowards(solved - parentSolved, mirror * speed, acceleration * dt);
                float spin = parentSpin + turn;
                PrototypeRig.SetTurn(parent, body, PrototypeRig.JointPoint(hinge), spin);
                parent = body;
                parentSpin = spin;
                parentSolved = solved;
            }
            this._hasCommand = true;
        }

        // A braced joint's next rate: down to the wanted rate, or to a stop when turning the other way, at once; up toward
        // it only by the usual step. Taking the wanted rate whole also when speeding up made the leg close the lag it
        // carried out of the slam in one step and whip the paw 0.5 u on (Play Mode 2026-12-02).
        private static float Brake(float current, float wanted, float step)
        {
            if ((current * wanted) < 0f) current = 0f;
            return (Mathf.Abs(wanted) < Mathf.Abs(current)) ? wanted : Mathf.MoveTowards(current, wanted, step);
        }

        /// <summary>Lets every joint go: no motor and no drive, the leg swings free on its limits.</summary>
        public void Release()
        {
            this._hasCommand = false;
            for (int i = 0; i < Count; i++)
            {
                PrototypeRig.Release(this._hinges[i]);
            }
        }

        private void SetTargets(float hip, float knee, float ankle)
        {
            this._target[0] = Mathf.Clamp(hip, this._lower[0], this._upper[0]);
            this._target[1] = Mathf.Clamp(knee, this._lower[1], this._upper[1]);
            this._target[2] = Mathf.Clamp(ankle, this._lower[2], this._upper[2]);
        }

        // The lowest point of the paw's colliders, rig frame: the sole.
        private float SoleHeight(Transform rig)
        {
            float lowest = float.MaxValue;
            foreach (Collider2D collider in this.paw.GetComponents<Collider2D>())
            {
                PolygonCollider2D polygon = collider as PolygonCollider2D;
                if (!polygon)
                {
                    lowest = Mathf.Min(lowest, this.ToRig(collider.bounds.min).y);
                    continue;
                }

                Vector2[] points = polygon.GetPath(0);
                foreach (Vector2 point in points)
                {
                    lowest = Mathf.Min(lowest, this.ToRig(this.paw.transform.TransformPoint(point + polygon.offset)).y);
                }
            }
            return (lowest < float.MaxValue) ? lowest : this.ToRig(this.AnkleWorld).y;
        }

        // The paw's polygon outline relative to the ankle, rig frame. Empty for a paw without one (the builder always
        // gives it one): its swing then gets no extra clearance.
        private Vector2[] SoleOutline(Vector2 ankle)
        {
            PolygonCollider2D polygon = this.paw.GetComponent<PolygonCollider2D>();
            if (!polygon) return new Vector2[0];

            Vector2[] points = polygon.GetPath(0);
            for (int i = 0; i < points.Length; i++)
            {
                points[i] = this.ToRig(this.paw.transform.TransformPoint(points[i] + polygon.offset)) - ankle;
            }
            return points;
        }

        private Vector2 ToRig(Vector2 world) => PrototypeRig.ToRig(this._rig, world);

        private static float Angle(Vector2 vector) => Mathf.Atan2(vector.y, vector.x) * Mathf.Rad2Deg;

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(MonsterPart upperPart, MonsterPart lowerPart, MonsterPart pawPart, bool front, float cyclePhase)
        {
            this.upper = upperPart;
            this.lower = lowerPart;
            this.paw = pawPart;
            this.isFront = front;
            this.phase = cyclePhase;
        }
#endif
    }
}
