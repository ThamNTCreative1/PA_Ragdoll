using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The shape of KissyMissy's kick over time, as approved by the GD on 2026-12-17: how far each piece turns from its
    /// clip angle, world degrees, facing right. Forward (and up) is positive. One clock runs through the whole kick:
    /// 0 to 1 the windup, 1 to 2 the kick, 2 to 3 the way back, whatever each lasts in seconds.
    /// </summary>
    public struct MonsterKickPose
    {
        // Pairs of clock and degrees, joined by a monotone cubic: no key is ever overshot.
        private static readonly float[] s_torso = { 0f, 0f, 0.76f, -9f, 1.04f, -10f, 1.55f, 12f, 1.82f, 10f, 3f, 0f };
        private static readonly float[] s_head = { 0f, 0f, 0.76f, -4f, 1.04f, -5f, 1.55f, 4f, 1.82f, 3f, 3f, 0f };
        private static readonly float[] s_thigh = { 0f, 0f, 0.73f, -40f, 1.02f, -44f, 1.24f, 2f, 1.35f, 32f, 1.55f, 78f, 1.82f, 74f, 2.9f, 0f };
        private static readonly float[] s_knee = { 0f, 0f, 0.73f, 46f, 1.09f, 50f, 1.24f, 42f, 1.35f, 9f, 1.55f, 3f, 1.82f, 8f, 2.3f, 30f, 2.9f, 0f };
        private static readonly float[] s_ankle = { 0f, 0f, 0.73f, -28f, 1.09f, -24f, 1.24f, 0f, 1.35f, -8f, 1.55f, -14f, 1.82f, -8f, 2.9f, 0f };
        // The arm on the kicking leg's side swings against the leg. Its elbow folds early and stays folded until the arm
        // is behind her, so the hand passes over a human's head.
        private static readonly float[] s_sideArm = { 0f, 0f, 0.76f, 36f, 1.04f, 39f, 1.58f, -42f, 1.85f, -38f, 3f, 0f };
        private static readonly float[] s_sideElbow = { 0f, 0f, 0.35f, 48f, 0.76f, 52f, 1.27f, 60f, 1.62f, 14f, 1.85f, 14f, 3f, 0f };
        private static readonly float[] s_otherArm = { 0f, 0f, 0.76f, -36f, 1.04f, -39f, 1.58f, 40f, 1.85f, 36f, 3f, 0f };
        private static readonly float[] s_otherElbow = { 0f, 0f, 0.76f, 14f, 1.04f, 14f, 1.27f, 48f, 1.58f, 52f, 1.85f, 50f, 2.6f, 40f, 3f, 0f };

        public readonly float Torso;
        public readonly float Head;
        public readonly float Thigh;
        public readonly float Shin;
        public readonly float Foot;
        public readonly float SideArm;
        public readonly float SideForearm;
        public readonly float OtherArm;
        public readonly float OtherForearm;

        public MonsterKickPose(float clock)
        {
            this.Torso = Sample(s_torso, clock);
            this.Head = Sample(s_head, clock);
            this.Thigh = Sample(s_thigh, clock);
            this.Shin = this.Thigh - Sample(s_knee, clock);
            this.Foot = this.Shin + Sample(s_ankle, clock);
            this.SideArm = Sample(s_sideArm, clock);
            this.SideForearm = this.SideArm + Sample(s_sideElbow, clock);
            this.OtherArm = Sample(s_otherArm, clock);
            this.OtherForearm = this.OtherArm + Sample(s_otherElbow, clock);
        }

        // O(keys), at most nine.
        private static float Sample(float[] keys, float clock)
        {
            int last = (keys.Length / 2) - 1;
            if (clock <= keys[0]) return keys[1];
            if (clock >= keys[2 * last]) return keys[(2 * last) + 1];

            int index = 0;
            while (clock > keys[2 * (index + 1)]) index++;

            float length = keys[2 * (index + 1)] - keys[2 * index];
            float share = (clock - keys[2 * index]) / length;
            float square = share * share;
            float cube = square * share;
            return (((2f * cube) - (3f * square) + 1f) * keys[(2 * index) + 1])
                   + ((cube - (2f * square) + share) * length * Tangent(keys, index, last))
                   + (((3f * square) - (2f * cube)) * keys[(2 * index) + 3])
                   + ((cube - square) * length * Tangent(keys, index + 1, last));
        }

        // The harmonic mean of the slopes either side, and flat at the ends and at every turn.
        private static float Tangent(float[] keys, int index, int last)
        {
            if ((index == 0) || (index == last)) return 0f;

            float before = Slope(keys, index - 1);
            float after = Slope(keys, index);
            return ((before * after) <= 0f) ? 0f : (2f * before * after) / (before + after);
        }

        private static float Slope(float[] keys, int index)
        {
            return (keys[(2 * index) + 3] - keys[(2 * index) + 1]) / (keys[2 * (index + 1)] - keys[2 * index]);
        }
    }
}
