using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Whether a hinge's <see cref="HingeJoint2D.jointAngle"/> grows (+1) or shrinks (-1) with the body's angle
    /// relative to its lead, which is also the way a positive motor speed turns that relative angle.
    /// <para>
    /// Luna port: the source read it from <c>HingeJoint2D.referenceAngle</c> (jointAngle = s * relative - reference),
    /// which Luna's HingeJoint2D does not have. Here it is measured from motion instead: two samples whose relative
    /// angle and joint angle both moved give s = sign(d joint / d relative) exactly, since the two angles are the same
    /// rotation read two ways. Until then the caller's fallback is used: -1 for a limb (the source's default; checked in
    /// Play Mode 2026-12-08 against the referenceAngle formula: -1 on all 10 Huggy bones facing either way), -facing for
    /// the neck (the source's neck default). O(1), no allocation.
    /// </para>
    /// </summary>
    public sealed class MonsterJointSign
    {
        // Degrees both readings must move between two samples before their ratio is trusted.
        private const float MinStep = 0.5f;

        private float _sampleRelative;
        private float _sampleJoint;
        private bool _hasSample;

        /// <summary>The measured sign, or 0 while not yet measured.</summary>
        public float Measured { get; private set; }

        /// <summary>Forgets the measurement: a mirror recreates the joint, which may turn the sign over.</summary>
        public void Forget()
        {
            this.Measured = 0f;
            this._hasSample = false;
        }

        /// <summary>The sign for this step: measured once both angles have moved, else <paramref name="fallback"/>.</summary>
        public float Read(float relative, float jointAngle, float fallback)
        {
            if (this.Measured != 0f) return this.Measured;

            if (this._hasSample)
            {
                float dr = Mathf.DeltaAngle(this._sampleRelative, relative);
                float dj = Mathf.DeltaAngle(this._sampleJoint, jointAngle);
                if ((Mathf.Abs(dr) >= MinStep) && (Mathf.Abs(dj) >= MinStep))
                {
                    this.Measured = ((dr * dj) > 0f) ? 1f : -1f;
                    return this.Measured;
                }
                // Keep the older sample until both readings have moved far enough to tell.
                if ((Mathf.Abs(dr) < MinStep) && (Mathf.Abs(dj) < MinStep)) return fallback;
            }

            this._sampleRelative = relative;
            this._sampleJoint = jointAngle;
            this._hasSample = true;
            return fallback;
        }

        /// <summary>The limb fallback (source MonsterFollowBone.MotorSign below its noise angle): -1.</summary>
        public const float LimbFallback = -1f;
    }
}
