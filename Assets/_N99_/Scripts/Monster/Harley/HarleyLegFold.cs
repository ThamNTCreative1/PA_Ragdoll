using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The reference's leg solver for Doctor Harley: a three-bone leg reaches a foot point by folding every joint at
    /// once, each by its fixed share of one fold amount, starting from the authored bends. Bisection on that one
    /// amount finds the fold whose chord matches the hip-to-foot distance; the shape is then turned onto the line.
    /// This keeps the robot leg's drawn zig-zag at every stride instead of the bent-knee look of a two-bone IK.
    /// O(bones × 16) per solve.
    /// </summary>
    internal sealed class HarleyLegFold
    {
        private const float MinAuthoredJointBend = 2f;
        private const float MinFoldShareBias = 0.1f;
        private const float StraightenShare = 0.8f;
        private const int FoldBisectionSteps = 16;
        private const float MonotoneScanStep = 2f;

        private readonly float[] _boneLengths;
        private readonly float[] _restJointTurnDegrees;
        private readonly float[] _signedFoldShare;
        private readonly Vector3[] _probePoints;
        private readonly float _foldMin;
        private readonly float _foldMax;
        private readonly float _minChord;
        private readonly float _maxChord;

        public HarleyLegFold(float[] boneLengths, float[] restJointTurnDegrees, float totalLength, float kneeBias, float maxJointTurn)
        {
            this._boneLengths = boneLengths;
            this._restJointTurnDegrees = restJointTurnDegrees;
            int count = restJointTurnDegrees.Length;
            this._signedFoldShare = new float[count];
            this._probePoints = new Vector3[boneLengths.Length + 1];
            this._minChord = totalLength;
            this._maxChord = totalLength;
            if (count == 0) return;

            float sum = 0f;
            for (int i = 0; i < count; i++)
            {
                float bias = (count == 1) ? 1f : 1f + ((1f - ((2f * i) / (count - 1))) * kneeBias);
                this._signedFoldShare[i] = this.AuthoredBend(i) * Mathf.Max(MinFoldShareBias, bias);
                sum += this._signedFoldShare[i];
            }
            for (int i = 0; i < count; i++)
            {
                this._signedFoldShare[i] = (this._signedFoldShare[i] / sum) * ((restJointTurnDegrees[i] < 0f) ? -1f : 1f);
            }

            float straighten = float.MaxValue;
            float fold = float.MaxValue;
            for (int i = 0; i < count; i++)
            {
                float bend = this.AuthoredBend(i);
                float share = Mathf.Abs(this._signedFoldShare[i]);
                straighten = Mathf.Min(straighten, (bend * StraightenShare) / share);
                fold = Mathf.Min(fold, Mathf.Max(0f, maxJointTurn - bend) / share);
            }
            this._foldMin = this.MonotoneFoldBound(-straighten);
            this._foldMax = this.MonotoneFoldBound(fold);
            this._maxChord = this.FoldChord(this._foldMin);
            this._minChord = this.FoldChord(this._foldMax);
        }

        /// <summary>The shortest hip-to-foot distance the leg folds to; a foot nearer the hip than this is pushed away.</summary>
        public float MinChord => this._minChord;

        /// <summary>Writes the joint points from <paramref name="root"/> toward <paramref name="target"/>, the chord
        /// clamped to what the leg can fold to and to <paramref name="maxReach"/>.</summary>
        public void Solve(Vector3[] points, Vector2 root, Vector2 target, float maxReach)
        {
            float upperReach = Mathf.Min(this._maxChord, maxReach);
            Vector2 delta = target - root;
            float length = Mathf.Clamp(delta.magnitude, Mathf.Min(this._minChord, upperReach), upperReach);
            float lo = this._foldMin;
            float hi = this._foldMax;
            for (int i = 0; i < FoldBisectionSteps; i++)
            {
                float mid = (lo + hi) * 0.5f;
                if (this.FoldChord(mid) > length) lo = mid;
                else hi = mid;
            }

            Vector2 end = this.BuildShape(points, (lo + hi) * 0.5f);
            float angle = Mathf.Atan2(delta.y, delta.x) - Mathf.Atan2(end.y, end.x);
            float c = Mathf.Cos(angle);
            float s = Mathf.Sin(angle);
            for (int i = 0; i < points.Length; i++)
            {
                Vector3 p = points[i];
                points[i] = new Vector3(root.x + (c * p.x) - (s * p.y), root.y + (s * p.x) + (c * p.y), 0f);
            }
        }

        private float AuthoredBend(int joint) => Mathf.Max(MinAuthoredJointBend, Mathf.Abs(this._restJointTurnDegrees[joint]));

        private float MonotoneFoldBound(float rawBound)
        {
            float sign = (rawBound < 0f) ? -1f : 1f;
            float previous = this.FoldChord(0f);
            float last = 0f;
            for (float fold = sign * MonotoneScanStep; Mathf.Abs(fold) <= Mathf.Abs(rawBound); fold += sign * MonotoneScanStep)
            {
                float chord = this.FoldChord(fold);
                if ((sign > 0f) == (chord >= previous)) break;
                previous = chord;
                last = fold;
            }
            return last;
        }

        private float FoldChord(float fold) => this.BuildShape(this._probePoints, fold).magnitude;

        private Vector2 BuildShape(Vector3[] points, float fold)
        {
            points[0] = Vector3.zero;
            float angle = 0f;
            for (int i = 0; i < this._boneLengths.Length; i++)
            {
                if (i > 0) angle += this._restJointTurnDegrees[i - 1] + (this._signedFoldShare[i - 1] * fold);
                float radians = angle * Mathf.Deg2Rad;
                points[i + 1] = points[i] + (new Vector3(Mathf.Cos(radians), Mathf.Sin(radians), 0f) * this._boneLengths[i]);
            }
            return points[this._boneLengths.Length];
        }
    }
}
