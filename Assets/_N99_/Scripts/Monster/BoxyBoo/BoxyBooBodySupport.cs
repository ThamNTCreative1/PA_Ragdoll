using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Holds the box up on its legs (the reference's BoxyBooBodySupport). Each step it looks for the ground under the
    /// hips and under each foot. While a foot and the hips both find it, a spring-damper lifts the box toward its
    /// standing height: its gravity carried, its force shared between the hips by how well each leg sits under its hip
    /// and how far it is stretched, and the same force pressed down through the feet. The legs' gait reads the
    /// ground through it too.
    /// </summary>
    public sealed class BoxyBooBodySupport
    {
        private const float MinUprightFactor = 0.25f;
        private const float WeightSupportHeadroom = 1.25f;
        private const float FootGroundRay = 0.45f;
        private const float MaxSlopeAngle = 60f;
        private const float AlignTolerance = 0.5f;
        private const float AlignFalloff = 1f;
        private const float ExtensionFalloff = 0.6f;
        private const float ReachMargin = 0.4f;
        private const float MinHitDistance = 0.001f;
        private const float MinGroundNormalY = 0.5f;
        private const int MaxHits = 64;

        private static readonly RaycastHit2D[] s_hits = new RaycastHit2D[MaxHits];

        private readonly Rigidbody2D _body;
        private readonly HashSet<Collider2D> _ownColliders;
        private readonly BoxyBooLimb[] _legs;
        private readonly float[] _legFactors;
        private readonly bool[] _footGrounded;
        private readonly float _standHeight;
        private readonly float _maxReach;
        private readonly float _legRestLength;
        private readonly float _scale;
        private readonly int _groundMask;
        private readonly float _stiffnessPerLeg;
        private readonly float _dampingPerLeg;
        private readonly float _gravityCompensation;
        private readonly float _forcePerLeg;
        private float _standHeightOffset;
        private float _forceFactor = 1f;

        public BoxyBooBodySupport(Rigidbody2D body, HashSet<Collider2D> ownColliders, float standHeight, BoxyBooSpringSettings legSpring, BoxyBooLimb[] legs, float legRestLength, float scale, int groundMask)
        {
            this._body = body;
            this._ownColliders = ownColliders;
            this._standHeight = standHeight;
            this._scale = scale;
            this._maxReach = standHeight + (ReachMargin * scale);
            this._legs = legs;
            this._legRestLength = legRestLength;
            this._groundMask = groundMask;
            this._stiffnessPerLeg = legSpring.stiffness;
            this._dampingPerLeg = legSpring.damping;
            this._gravityCompensation = legSpring.gravityCompensation;
            this._forcePerLeg = legSpring.forcePerSegment;
            this._legFactors = new float[legs.Length];
            this._footGrounded = new bool[legs.Length];
        }

        public bool IsGrounded { get; private set; }

        public bool AnyFootGrounded { get; private set; }

        public float RestStandHeight => this._standHeight;

        public void SetForceFactor(float factor)
        {
            this._forceFactor = Mathf.Clamp01(factor);
        }

        public void SetStandHeightOffset(float offset)
        {
            this._standHeightOffset = offset;
        }

        public void ResetForSpawn()
        {
            this._standHeightOffset = 0f;
            this._forceFactor = 1f;
            this.IsGrounded = false;
            this.AnyFootGrounded = false;
        }

        public bool IsFootGrounded(BoxyBooLimb leg)
        {
            for (int i = 0; i < this._legs.Length; i++)
            {
                if (this._legs[i] == leg) return this._footGrounded[i];
            }
            return false;
        }

        /// <summary>Finds the ground under the hips and feet and, when <paramref name="isLifting"/>, holds the box up.</summary>
        public void Tick(bool isLifting)
        {
            bool hipsSeeGround = this.TryFindGround(out float groundY);
            this.ComputeLegFactors(out bool anyFoot);
            this.AnyFootGrounded = anyFoot;
            this.IsGrounded = hipsSeeGround || anyFoot;
            if (!isLifting || !anyFoot || !hipsSeeGround) return;

            int count = this.UsableLegCount();
            if (count == 0) return;

            float error = groundY + this._standHeight + this._standHeightOffset - this._body.position.y;
            if (error <= 0f) return;

            float upright = Mathf.Max(MinUprightFactor, Mathf.Cos(Mathf.Abs(Mathf.DeltaAngle(0f, this._body.rotation)) * Mathf.Deg2Rad));
            float weight = -Physics2D.gravity.y * this._body.mass * this._body.gravityScale * this._gravityCompensation;
            float limit = Mathf.Max(this._forcePerLeg * count, weight * WeightSupportHeadroom);
            float spring = (error * this._stiffnessPerLeg * count) - (this._body.linearVelocity.y * this._dampingPerLeg * count) + weight;
            float force = Mathf.Clamp(spring, 0f, limit) * upright * this._forceFactor;
            this.ApplySupportAtHips(force);
            this.ApplyReactionToFeet(force);
        }

        public bool TrySampleGround(Vector2 origin, float maxDistance, out float groundY, out Vector2 groundNormal)
        {
            groundY = 0f;
            groundNormal = Vector2.up;
            int count = Physics2D.RaycastNonAlloc(origin, Vector2.down, s_hits, maxDistance, this._groundMask);
            float nearest = float.PositiveInfinity;
            for (int i = 0; i < count; i++)
            {
                if (!this.IsGroundHit(s_hits[i]) || (s_hits[i].distance >= nearest)) continue;

                nearest = s_hits[i].distance;
                groundNormal = s_hits[i].normal;
            }
            if (float.IsPositiveInfinity(nearest)) return false;

            groundY = origin.y - nearest;
            return true;
        }

        public static float SlopeAngle(Vector2 groundNormal)
        {
            return Mathf.Clamp(Vector2.SignedAngle(Vector2.up, groundNormal), -MaxSlopeAngle, MaxSlopeAngle);
        }

        private bool IsGroundHit(RaycastHit2D hit)
        {
            return hit.collider && !hit.collider.isTrigger && !this._ownColliders.Contains(hit.collider) && (hit.distance > MinHitDistance) && (hit.normal.y > MinGroundNormalY);
        }

        private int UsableLegCount()
        {
            int count = 0;
            foreach (BoxyBooLimb leg in this._legs)
            {
                if (leg && !leg.IsTorn && !leg.IsDisabled) count++;
            }
            return count;
        }

        private void ApplySupportAtHips(float force)
        {
            float sum = 0f;
            foreach (float factor in this._legFactors)
            {
                sum += factor;
            }
            if (sum <= 0f)
            {
                this._body.AddForce(Vector2.up * force);
                return;
            }

            for (int i = 0; i < this._legFactors.Length; i++)
            {
                if (this._legFactors[i] > 0f) this._body.AddForceAtPosition(Vector2.up * (force * this._legFactors[i] / sum), this._body.position);
            }
        }

        // How much each leg carries: whether its foot is on the ground, how close it is under its hip and how far
        // past its rest length it is stretched.
        private void ComputeLegFactors(out bool anyFootOnGround)
        {
            anyFootOnGround = false;
            for (int i = 0; i < this._legs.Length; i++)
            {
                this._legFactors[i] = 0f;
                this._footGrounded[i] = false;
                BoxyBooLimb leg = this._legs[i];
                if (!leg || leg.IsTorn || leg.IsDisabled || !leg.Tip) continue;

                Rigidbody2D foot = leg.Tip;
                if (!this.FootTouchesGround(foot.position)) continue;

                this._footGrounded[i] = true;
                anyFootOnGround = true;
                // The reference's hips both sit on the box's centre line (its HipOffsetX is 0).
                float hipX = this._body.position.x;
                float align = Mathf.Clamp01(1f - ((Mathf.Abs(foot.position.x - hipX) - (AlignTolerance * this._scale)) / (AlignFalloff * this._scale)));
                float distance = Vector2.Distance(new Vector2(hipX, this._body.position.y), foot.position);
                float extension = Mathf.Clamp01(1f - ((distance - this._legRestLength) / (ExtensionFalloff * this._scale)));
                this._legFactors[i] = align * extension;
            }
        }

        private bool FootTouchesGround(Vector2 foot)
        {
            int count = Physics2D.RaycastNonAlloc(foot, Vector2.down, s_hits, FootGroundRay * this._scale, this._groundMask);
            for (int i = 0; i < count; i++)
            {
                if (this.IsGroundHit(s_hits[i])) return true;
            }
            return false;
        }

        private void ApplyReactionToFeet(float supportForce)
        {
            float sum = 0f;
            foreach (float factor in this._legFactors)
            {
                sum += factor;
            }
            if (sum <= 0f) return;

            for (int i = 0; i < this._legs.Length; i++)
            {
                if ((this._legFactors[i] > 0f) && this._legs[i] && this._legs[i].Tip) this._legs[i].Tip.AddForce(Vector2.down * (supportForce * this._legFactors[i] / sum));
            }
        }

        private bool TryFindGround(out float groundY)
        {
            int count = Physics2D.RaycastNonAlloc(this._body.position, Vector2.down, s_hits, this._maxReach, this._groundMask);
            float nearest = float.PositiveInfinity;
            for (int i = 0; i < count; i++)
            {
                if (this.IsGroundHit(s_hits[i]) && (s_hits[i].distance < nearest)) nearest = s_hits[i].distance;
            }

            groundY = this._body.position.y - nearest;
            return !float.IsPositiveInfinity(nearest);
        }
    }
}
