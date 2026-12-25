using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Evil Doey's middle legs while its body is down (GD 2026-12-17). <see cref="MonsterFollowLegs"/> hangs them in
    /// their drawn pose then, straight down, which drew them 1.5 u into the tiles under a lying body. This runs after it
    /// and folds a leg whose hand would be under the ground out along the ground instead, blending in with how far under
    /// the hand would be. A leg always folds toward the tail with its knee on the side it was drawn, which takes it from
    /// the drawn pose to the folded one without a jump: the legs are drawn all but vertical, so a side picked from the
    /// pose of the moment changed with a few degrees of the falling body and the legs flipped. Dragged, it goes on folding,
    /// since a body dragged along the floor still lies on it. Only fixed ground under the hip counts: not a tile over the
    /// body, nor a weapon dropped on it. With none in reach the drawn pose stands. O(legs), two rays a leg, only while down.
    /// </summary>
    [DisallowMultipleComponent]
    [DefaultExecutionOrder(100)]
    public sealed class EvilDoeyLyingLegs : MonoBehaviour
    {
        // A folded leg lies out at this share of its reach, so the knee keeps a visible bend.
        private const float FoldedReach = 0.9f;
        // A hand this far under the ground in the drawn pose is folded all the way, units.
        private const float FullFoldDepth = 0.3f;
        // The ground is looked for from the hip's height down to this many leg lengths under it.
        private const float ProbeReach = 1.6f;
        private const float MinSegment = 0.01f;

        [SerializeField] private MonsterFollowLegs.Leg[] legs = new MonsterFollowLegs.Leg[0];
        [SerializeField] private Transform body;
        [SerializeField] private CatnapStance stance;
        [SerializeField] private LayerMask groundMask = ~0;

        private int _filter;

        private void Awake()
        {
            this._filter = this.groundMask.value;
        }

        private void LateUpdate()
        {
            this.Tick();
        }

        /// <summary>Poses the legs for this frame. Public so the editor harness, which gets no LateUpdate, can run it.</summary>
        public void Tick()
        {
            if (!this.body || !this.stance || !this.stance.IsFallen) return;

            this._filter = this.groundMask.value;
            foreach (MonsterFollowLegs.Leg leg in this.legs)
            {
                if (!leg.upper || !leg.lower || !leg.hand) continue;
                if (this.TryFindTarget(leg, out Vector2 wrist)) this.Pose(leg, wrist);
            }
        }

        // Where the wrist goes, world space. False while the drawn pose clears the ground, or none is in reach.
        private bool TryFindTarget(MonsterFollowLegs.Leg leg, out Vector2 wrist)
        {
            Vector2 hip = this.body.TransformPoint(leg.hip);
            Vector2 drawn = this.body.TransformPoint(leg.wrist);
            float reach = Vector2.Distance(leg.hip, leg.knee) + Vector2.Distance(leg.knee, leg.wrist);
            wrist = drawn;
            if (!this.TryFindGround(drawn.x, hip.y, reach, out float ground)) return false;

            float depth = (ground + leg.wristHeight) - drawn.y;
            if (depth <= 0f) return false;

            float length = reach * FoldedReach;
            float rise = Mathf.Clamp((ground + leg.wristHeight) - hip.y, -length, length);
            float outward = -this.stance.FacingSign;
            Vector2 folded = new Vector2(hip.x + (outward * Mathf.Sqrt((length * length) - (rise * rise))), hip.y + rise);
            if (this.TryFindGround(folded.x, hip.y, reach, out float under)) folded.y = under + leg.wristHeight;

            wrist = Vector2.Lerp(drawn, folded, Mathf.Clamp01(depth / FullFoldDepth));
            return true;
        }

        private bool TryFindGround(float x, float hipY, float reach, out float ground)
        {
            float span = reach * ProbeReach;
            ground = 0f;
            if (!CatnapProbe.Cast(new Vector2(x, hipY), Vector2.down, span, this._filter, out RaycastHit2D hit)) return false;
            // A ray that starts inside a tile says nothing about the ground under the leg.
            if (hit.distance <= 0f) return false;

            ground = hit.point.y;
            return true;
        }

        // Two-bone solve in the body piece's space, the knee on the side it was drawn.
        private void Pose(MonsterFollowLegs.Leg leg, Vector2 wristWorld)
        {
            float upperLength = Vector2.Distance(leg.hip, leg.knee);
            float lowerLength = Vector2.Distance(leg.knee, leg.wrist);
            Vector2 toWrist = (Vector2)this.body.InverseTransformPoint(wristWorld) - leg.hip;
            float distance = Mathf.Clamp(toWrist.magnitude, Mathf.Abs(upperLength - lowerLength) + MinSegment, (upperLength + lowerLength) - MinSegment);
            float direction = Mathf.Atan2(toWrist.y, toWrist.x);
            float cosine = ((upperLength * upperLength) + (distance * distance) - (lowerLength * lowerLength)) / (2f * upperLength * distance);
            float bend = Mathf.Acos(Mathf.Clamp(cosine, -1f, 1f));

            float upperAngle = direction + (DrawnBendSign(leg) * bend);
            Vector2 knee = leg.hip + (Direction(upperAngle) * upperLength);

            Vector2 wrist = leg.hip + (Direction(direction) * distance);
            float upperTurn = Turn(leg.knee - leg.hip, Direction(upperAngle));
            float lowerTurn = Turn(leg.wrist - leg.knee, wrist - knee);
            leg.upper.localRotation = Quaternion.Euler(0f, 0f, upperTurn);
            leg.lower.localRotation = Quaternion.Euler(0f, 0f, lowerTurn - upperTurn);
            leg.hand.localRotation = Quaternion.Euler(0f, 0f, -lowerTurn);
        }

        private static float DrawnBendSign(MonsterFollowLegs.Leg leg)
        {
            Vector2 thigh = leg.knee - leg.hip;
            Vector2 whole = leg.wrist - leg.hip;
            return (((whole.x * thigh.y) - (whole.y * thigh.x)) >= 0f) ? 1f : -1f;
        }

        private static Vector2 Direction(float radians) => new Vector2(Mathf.Cos(radians), Mathf.Sin(radians));

        private static float Turn(Vector2 from, Vector2 to) => Vector2.SignedAngle(from, to);

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(MonsterFollowLegs.Leg[] middleLegs, Transform bodyPiece, CatnapStance rigStance, LayerMask ground)
        {
            this.legs = middleLegs;
            this.body = bodyPiece;
            this.stance = rigStance;
            this.groundMask = ground;
        }
#endif
    }
}
