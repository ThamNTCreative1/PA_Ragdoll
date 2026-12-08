using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The geometry of Catnap's tail in the hindquarters' own frame, shared by the drawing (<see cref="CatnapTail"/>) and
    /// the tail whip's hit test, so the spade hits where it is drawn. The tail is a chain of segments, each a chord from
    /// its joint to the next (the last to the spade's tip). A pose is a constant-curvature arc: chord angles running
    /// evenly from <c>a0</c> at the root to <c>a5</c> at the tip, blended with the drawn angles by <c>blend</c>
    /// (0 drawn, 1 the arc). The frame is the hindquarters' local space, so the facing flip above it needs no handling.
    /// </summary>
    public sealed class CatnapTailChain
    {
        // The whip's arc search, degrees: root and tip angle ranges and step. The ranges keep the tail swinging up over
        // the back and down behind it, as in the accepted mock-up (root 110..220, tip 160..320).
        private const float RootMin = 110f;
        private const float RootMax = 220f;
        private const float TipMin = 160f;
        private const float TipMax = 320f;
        private const float SearchStep = 4f;
        // A joint below the floor plus this costs the search this much, units: the tail stays off the ground.
        private const float FloorClearance = 0.3f;
        private const float FloorPenalty = 0.5f;
        // Favours the spade coming down onto the target over sweeping into it sideways.
        private const float DownwardWeight = 0.1f;

        private readonly Vector2 _root;
        private readonly float[] _lengths;
        private readonly float[] _rest;

        /// <param name="joints">Each segment's joint, root first, in the hindquarters' frame.</param>
        /// <param name="tip">The spade's point, in the hindquarters' frame.</param>
        public CatnapTailChain(Vector2[] joints, Vector2 tip)
        {
            int count = joints.Length;
            this._root = joints[0];
            this._lengths = new float[count];
            this._rest = new float[count];
            for (int i = 0; i < count; i++)
            {
                Vector2 to = ((i + 1) < count) ? joints[i + 1] : tip;
                Vector2 chord = to - joints[i];
                this._lengths[i] = chord.magnitude;
                this._rest[i] = Mathf.Atan2(chord.y, chord.x) * Mathf.Rad2Deg;
            }

            // Unwound so blends turn the short way: the root points back (about 210), each further chord within half a
            // turn of the one before.
            if (this._rest[0] < 0f) this._rest[0] += 360f;
            for (int i = 1; i < count; i++)
            {
                while (this._rest[i] > this._rest[i - 1] + 180f) this._rest[i] -= 360f;
                while (this._rest[i] < this._rest[i - 1] - 180f) this._rest[i] += 360f;
            }
        }

        public int Count => this._lengths.Length;

        /// <summary>Segment <paramref name="segment"/>'s chord angle in pose (a0, a5, blend), degrees.</summary>
        public float Angle(int segment, float a0, float a5, float blend)
        {
            float along = (this.Count > 1) ? segment / (float)(this.Count - 1) : 0f;
            return Mathf.Lerp(this._rest[segment], Mathf.Lerp(a0, a5, along), blend);
        }

        /// <summary>How far segment <paramref name="segment"/> is turned from its drawn angle, degrees.</summary>
        public float Turn(int segment, float a0, float a5, float blend)
        {
            return this.Angle(segment, a0, a5, blend) - this._rest[segment];
        }

        /// <summary>The spade's point in pose (a0, a5, blend), hindquarters' frame. O(segments).</summary>
        public Vector2 Tip(float a0, float a5, float blend)
        {
            Vector2 point = this._root;
            for (int i = 0; i < this.Count; i++)
            {
                point += Direction(this.Angle(i, a0, a5, blend)) * this._lengths[i];
            }
            return point;
        }

        /// <summary>
        /// The arc (blend 1) whose spade comes down nearest <paramref name="target"/>, every joint kept over
        /// <paramref name="floorY"/>, all in the hindquarters' frame (its y up). A grid search, run once when a whip
        /// starts: O(28 × 41 × segments).
        /// </summary>
        /// <returns>How far the spade lands from the target, units.</returns>
        public float Solve(Vector2 target, float floorY, out float a0, out float a5)
        {
            a0 = RootMin;
            a5 = TipMin;
            float best = float.MaxValue;
            float bestMiss = float.MaxValue;
            for (float root = RootMin; root <= RootMax; root += SearchStep)
            {
                for (float tip = TipMin; tip <= TipMax; tip += SearchStep)
                {
                    float cost = this.Cost(root, tip, target, floorY, out float miss);
                    if (cost >= best) continue;

                    best = cost;
                    bestMiss = miss;
                    a0 = root;
                    a5 = tip;
                }
            }
            return bestMiss;
        }

        private float Cost(float a0, float a5, Vector2 target, float floorY, out float miss)
        {
            Vector2 point = this._root;
            Vector2 last = Vector2.zero;
            float cost = 0f;
            for (int i = 0; i < this.Count; i++)
            {
                last = Direction(this.Angle(i, a0, a5, 1f)) * this._lengths[i];
                point += last;
                if ((i + 1) < this.Count && (point.y < (floorY + FloorClearance))) cost += FloorPenalty;
            }
            miss = (point - target).magnitude;
            float downward = (last.sqrMagnitude > 0f) ? last.normalized.y : 0f;
            return cost + miss + (DownwardWeight * Mathf.Max(0f, downward + 0.3f));
        }

        private static Vector2 Direction(float degrees)
        {
            float radians = degrees * Mathf.Deg2Rad;
            return new Vector2(Mathf.Cos(radians), Mathf.Sin(radians));
        }
    }
}
