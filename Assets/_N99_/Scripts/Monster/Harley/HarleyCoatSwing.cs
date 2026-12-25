using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The swing of one piece of Doctor Harley's coat: its drawing hangs from the piece's origin as a chain of one
    /// segment, or two for the long pieces drawn in halves, meeting at the drawing's centre.
    /// </summary>
    /// <remarks>
    /// Each segment's end is a damped Verlet point kept at its segment's length from the point above, within an angle
    /// of the direction it was drawn in and above the floor. The result is written back as local rotations of the
    /// drawing alone, never of the piece's own transform, which carries the hit box's body. O(1) per step.
    /// </remarks>
    public sealed class HarleyCoatSwing
    {
        // Degrees a segment must turn before its transform is written again, so a settled coat writes nothing.
        private const float WriteThreshold = 0.05f;
        // A pin that moves farther than this in one step was placed, not walked: the chain restarts at rest.
        private const float TeleportDistance = 1f;
        // How far a segment's previous position is moved up to where the floor put it: the share of its speed lost.
        private const float FloorSpeedLoss = 0.5f;

        private readonly Transform _hang;
        private readonly Transform _upper;
        private readonly Transform _lower;
        private readonly Vector3 _upperRestPosition;
        private readonly Quaternion _upperRestRotation;
        private readonly Quaternion _lowerRestRotation;
        private readonly int _segments;

        private Vector2 _middle;
        private Vector2 _previousMiddle;
        private Vector2 _hem;
        private Vector2 _previousHem;
        private Vector2 _lastPivot;
        private bool _wasMirrored;
        private float _upperAngle;
        private float _lowerAngle;
        private bool _needsReset = true;

        /// <param name="hang">The piece's own transform; its origin is the pin.</param>
        /// <param name="upper">The drawing, centred halfway between the pin and the hem.</param>
        /// <param name="lower">The lower half's drawing, a child of <paramref name="upper"/> at its origin, or null
        /// for a piece that swings whole.</param>
        public HarleyCoatSwing(Transform hang, Transform upper, Transform lower)
        {
            this._hang = hang;
            this._upper = upper;
            this._lower = lower;
            this._upperRestPosition = upper.localPosition;
            this._upperRestRotation = upper.localRotation;
            this._lowerRestRotation = lower ? lower.localRotation : Quaternion.identity;
            this._segments = lower ? 2 : 1;
        }

        private Vector2 RestLocal => (Vector2)this._upperRestPosition * 2f;

        private bool IsMirrored
        {
            get
            {
                Matrix4x4 frame = this._hang.localToWorldMatrix;
                return ((frame.m00 * frame.m11) - (frame.m01 * frame.m10)) < 0f;
            }
        }

        /// <summary>How far the drawing is turned from its drawn pose about the pin, world space; the upper half's
        /// turn on a piece in two halves.</summary>
        public Quaternion WorldTurn => Quaternion.Euler(0f, 0f, this.IsMirrored ? -this._upperAngle : this._upperAngle);

        /// <summary>Puts the drawing on <paramref name="copy"/>, a copy of this piece, back in its drawn pose.</summary>
        public void RestCopy(Transform copy)
        {
            Transform upper = copy.Find(this._upper.name);
            if (!upper) return;

            HarleyRigMath.SetLocalPose(upper, this._upperRestPosition, this._upperRestRotation);
            Transform lower = this._lower ? upper.Find(this._lower.name) : null;
            if (lower) lower.localRotation = this._lowerRestRotation;
        }

        /// <summary>Back to the drawn pose, at rest.</summary>
        public void Reset()
        {
            HarleyRigMath.SetLocalPose(this._upper, this._upperRestPosition, this._upperRestRotation);
            if (this._lower) this._lower.localRotation = this._lowerRestRotation;
            this._upperAngle = 0f;
            this._lowerAngle = 0f;

            Vector2 pivot = this._hang.position;
            Vector2 rest = this._hang.TransformVector(this.RestLocal);
            this._middle = pivot + (rest / this._segments);
            this._hem = pivot + rest;
            this._previousMiddle = this._middle;
            this._previousHem = this._hem;
            this._lastPivot = pivot;
            this._wasMirrored = this.IsMirrored;
            this._needsReset = false;
        }

        public void Step(float dt, HarleyCoatSwingTuning tuning, bool hasFloor, float floorY)
        {
            Vector2 pivot = this._hang.position;
            bool hasJumped = (pivot - this._lastPivot).sqrMagnitude > (TeleportDistance * TeleportDistance);
            if (this._needsReset || hasJumped || (this._wasMirrored != this.IsMirrored))
            {
                this.Reset();
                return;
            }

            this._lastPivot = pivot;
            Vector2 rest = this._hang.TransformVector(this.RestLocal);
            float length = rest.magnitude / this._segments;
            if (length < Mathf.Epsilon) return;

            Vector2 restDirection = rest.normalized;
            Vector2 fall = Physics2D.gravity * (tuning.gravityShare * Mathf.Min(1f, length / tuning.referenceLength) * dt * dt);
            this.Advance(ref this._middle, ref this._previousMiddle, pivot, restDirection, length, fall,
                tuning.upperStiffness, tuning.upperLimit, tuning, hasFloor, floorY);
            if (this._segments == 2)
            {
                this.Advance(ref this._hem, ref this._previousHem, this._middle, (this._middle - pivot).normalized, length, fall,
                    tuning.lowerStiffness, tuning.lowerLimit, tuning, hasFloor, floorY);
            }

            this.Draw(pivot);
        }

        private void Advance(ref Vector2 end, ref Vector2 previous, Vector2 start, Vector2 restDirection, float length, Vector2 fall,
            float stiffness, float limit, HarleyCoatSwingTuning tuning, bool hasFloor, float floorY)
        {
            Vector2 next = end + ((end - previous) * tuning.damping) + fall;
            previous = end;
            next = Vector2.Lerp(next, start + (restDirection * length), stiffness);
            float angle = Mathf.Clamp(Vector2.SignedAngle(restDirection, next - start), -limit, limit);
            next = start + ((Vector2)(Quaternion.Euler(0f, 0f, angle) * restDirection) * length);

            float floor = floorY + tuning.floorMargin;
            if (hasFloor && (next.y < floor))
            {
                float rise = Mathf.Clamp(floor - start.y, -length, length);
                float run = Mathf.Sqrt(Mathf.Max(0f, (length * length) - (rise * rise)));
                next = start + new Vector2((next.x >= start.x) ? run : -run, rise);
                previous = Vector2.Lerp(previous, next, FloorSpeedLoss);
            }

            end = next;
        }

        // In the piece's own frame, so a mirrored robot needs no sign handling.
        private void Draw(Vector2 pivot)
        {
            Vector2 restLocal = this.RestLocal;
            float upperAngle = Vector2.SignedAngle(restLocal, this._hang.InverseTransformVector(this._middle - pivot));
            bool hasUpperTurned = Mathf.Abs(upperAngle - this._upperAngle) > WriteThreshold;
            if (hasUpperTurned)
            {
                this._upperAngle = upperAngle;
                Quaternion turn = Quaternion.Euler(0f, 0f, upperAngle);
                HarleyRigMath.SetLocalPose(this._upper, turn * this._upperRestPosition, turn * this._upperRestRotation);
            }

            if (this._segments != 2) return;

            float lowerAngle = Vector2.SignedAngle(restLocal, this._hang.InverseTransformVector(this._hem - this._middle)) - this._upperAngle;
            if (Mathf.Abs(lowerAngle - this._lowerAngle) <= WriteThreshold) return;

            this._lowerAngle = lowerAngle;
            this._lower.localRotation = Quaternion.Euler(0f, 0f, lowerAngle) * this._lowerRestRotation;
        }
    }
}
