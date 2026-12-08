using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Ground-reach IK (reference: HuggyLegReach). The clip is drawn for a flat floor at height 0; this re-solves
    /// each intact leg's hip and knee targets so the ankle lands on the surface actually under it. It only edits the
    /// muscles' targets, never the bodies, so a bone still has one owner. The leg's pose is reconstructed from the
    /// pin's set point and the clip's rest angles, the goal is the highest standable surface near that ankle, and
    /// the two-bone solution (hip-knee, knee-ankle) is picked between the two knee directions by staying inside the
    /// knee hinge's limits first and closest to the clip second. The weight ramps in and out, capped by the settings.
    /// </summary>
    public sealed class MonsterLegReach
    {
        // A planted foot is aimed this far above the surface, so it presses without digging in.
        private const float GroundReachOffset = 0.03f;
        private const float MinimumBoneLength = 0.0001f;
        private const float ReachSlack = 0.001f;

        private readonly MonsterRigBoneSet _boneSet;
        private readonly MonsterFootContact _feet;
        private readonly MonsterGroundProbe _probe;
        private readonly MonsterFootSettings _settings;

        public MonsterLegReach(MonsterRigBoneSet boneSet, MonsterFootContact feet, MonsterGroundProbe probe, MonsterFootSettings settings)
        {
            this._boneSet = boneSet;
            this._feet = feet;
            this._probe = probe;
            this._settings = settings;
        }

        public void Solve(float dt, Vector2 pelvisTarget, float pelvisAngle, Vector3 pelvisScale)
        {
            foreach (MonsterIkLeg leg in this._boneSet.Legs)
            {
                if (!this._settings.GroundReach || !leg.IsIntact
                    || !LegPose(leg, pelvisTarget, pelvisAngle, pelvisScale, out Vector2 hip, out Vector2 knee, out Vector2 ankle, out float hipAngle, out float kneeAngle))
                {
                    this.Fade(leg, dt);
                    continue;
                }

                float upper = Vector2.Distance(hip, knee);
                float lower = Vector2.Distance(knee, ankle);
                if ((upper <= MinimumBoneLength) || (lower <= MinimumBoneLength) || !this.TryGoal(leg, hip, ankle, out Vector2 goal)
                    || (Vector2.Distance(hip, goal) > upper + lower - ReachSlack))
                {
                    this.Fade(leg, dt);
                    continue;
                }

                leg.Weight = Mathf.Clamp01(leg.Weight + ((this._settings.RampIn > 0f) ? dt / this._settings.RampIn : 1f));
                float weight = leg.Weight * Mathf.Clamp01(this._settings.ReachWeight);
                SolveLeg(leg, hip, knee, ankle, upper, lower, hipAngle, kneeAngle, goal, weight, pelvisAngle);
            }
        }

        /// <summary>
        /// How far along x the grounded feet stand from where the clip puts them under a pelvis at
        /// <paramref name="pelvis"/> and <paramref name="pelvisAngle"/>: actual ankle minus clip ankle, averaged over
        /// the intact grounded legs. False when no leg qualifies.
        /// </summary>
        public bool TryFootOffset(Vector2 pelvis, float pelvisAngle, Vector3 pelvisScale, out float offset)
        {
            offset = 0f;
            int count = 0;
            foreach (MonsterIkLeg leg in this._boneSet.Legs)
            {
                if (!leg.IsIntact || !this._feet.IsGrounded(leg.FootIndex)) continue;
                if (!LegPose(leg, pelvis, pelvisAngle, pelvisScale, out _, out _, out Vector2 ankle, out _, out _)) continue;

                // The foot's pivot sits on its hinge, the ankle.
                offset += leg.Foot.Body.position.x - ankle.x;
                count++;
            }
            if (count == 0) return false;

            offset /= count;
            return true;
        }

        private void Fade(MonsterIkLeg leg, float dt)
        {
            if (leg.Weight <= 0f)
            {
                leg.Weight = 0f;
                return;
            }
            leg.Weight = Mathf.Clamp01(leg.Weight - ((this._settings.RampOut > 0f) ? dt / this._settings.RampOut : 1f));
        }

        /// <summary>Where hip, knee and ankle would be if every bone sat at its clip angle under a pelvis at the set point.</summary>
        private static bool LegPose(MonsterIkLeg leg, Vector2 pelvisTarget, float pelvisAngle, Vector3 pelvisScale,
            out Vector2 hip, out Vector2 knee, out Vector2 ankle, out float hipAngle, out float kneeAngle)
        {
            hip = knee = ankle = Vector2.zero;
            hipAngle = kneeAngle = 0f;
            Vector2 position = pelvisTarget;
            float angle = pelvisAngle;
            Vector3 scale = pelvisScale;
            for (int i = 0; i < leg.Chain.Length; i++)
            {
                MonsterFollowBone bone = leg.Chain[i];
                if ((bone == null) || !bone.Part || !bone.Hinge) return false;

                Vector3 localScale = bone.Part.transform.lossyScale;
                float childAngle = angle + (bone.Part.RestRotation * ((localScale.x < 0f) ? -1f : 1f));
                Vector2 jointPosition = position + Rotate(ScaleBy(bone.Hinge.connectedAnchor, scale), angle);
                if (i == 0)
                {
                    hip = jointPosition;
                    hipAngle = childAngle;
                }
                else if (i == 1)
                {
                    knee = jointPosition;
                    kneeAngle = childAngle;
                }
                else
                {
                    // The foot's hinge is the ankle.
                    ankle = jointPosition;
                }

                position = jointPosition - Rotate(ScaleBy(bone.Hinge.anchor, localScale), childAngle);
                angle = childAngle;
                scale = localScale;
            }
            return true;
        }

        private bool TryGoal(MonsterIkLeg leg, Vector2 hip, Vector2 ankle, out Vector2 goal)
        {
            goal = ankle;
            float scale = this._probe.Scale;
            if (!this._probe.TryReachSurface(ankle, hip.y, this._settings.ReachUp * scale, this._settings.ReachDown * scale, out float surface))
                return false;

            if (this._feet.IsGrounded(leg.FootIndex))
            {
                goal.y = surface + (GroundReachOffset * scale);
                return true;
            }

            if (surface > ankle.y)
            {
                goal.y = surface;
                return true;
            }
            return false;
        }

        private static void SolveLeg(MonsterIkLeg leg, Vector2 hip, Vector2 knee, Vector2 ankle, float upper, float lower,
            float hipAngle, float kneeAngle, Vector2 goal, float weight, float pelvisAngle)
        {
            float upperAim = Aim(hip, knee);
            float lowerAim = Aim(knee, ankle);
            Vector2 delta = goal - hip;
            float distance = Mathf.Clamp(delta.magnitude, Mathf.Abs(upper - lower) + MinimumBoneLength, upper + lower - MinimumBoneLength);
            Vector2 direction = (delta.sqrMagnitude > 1e-8f) ? delta.normalized : Vector2.down;
            Vector2 end = hip + (direction * distance);
            float along = ((upper * upper) - (lower * lower) + (distance * distance)) / (2f * distance);
            float height = Mathf.Sqrt(Mathf.Max(0f, (upper * upper) - (along * along)));
            Vector2 center = hip + (direction * along);
            Vector2 perpendicular = new Vector2(-direction.y, direction.x);

            float bestHip = hipAngle;
            float bestKnee = kneeAngle;
            float bestScore = float.MaxValue;
            bool isBestValid = false;
            for (int i = 0; i < 2; i++)
            {
                Vector2 candidate = center + (perpendicular * ((i == 0) ? height : -height));
                float candidateHip = hipAngle + Aim(hip, candidate) - upperAim;
                float candidateKnee = kneeAngle + Aim(candidate, end) - lowerAim;
                bool isValid = !leg.Knee.Hinge.useLimits || leg.KneeWithinLimits(candidateHip, candidateKnee);
                float cost = Mathf.Abs(Mathf.DeltaAngle(hipAngle, candidateHip)) + Mathf.Abs(Mathf.DeltaAngle(kneeAngle, candidateKnee));
                bool isBetter = (isValid && !isBestValid) || ((isValid || !isBestValid) && (cost < bestScore));
                if (!isBetter) continue;

                bestHip = candidateHip;
                bestKnee = candidateKnee;
                bestScore = cost;
                isBestValid = isValid;
            }

            float hipBlend = Mathf.LerpAngle(hipAngle, bestHip, weight);
            float kneeBlend = Mathf.LerpAngle(kneeAngle, bestKnee, weight);
            leg.Hip.HasIk = true;
            leg.Hip.IkTarget = Mathf.DeltaAngle(pelvisAngle, hipBlend);
            leg.Knee.HasIk = true;
            leg.Knee.IkTarget = Mathf.DeltaAngle(hipBlend, kneeBlend);
        }

        private static Vector2 Rotate(Vector2 value, float degrees)
        {
            float radians = degrees * Mathf.Deg2Rad;
            float cos = Mathf.Cos(radians);
            float sin = Mathf.Sin(radians);
            return new Vector2((value.x * cos) - (value.y * sin), (value.x * sin) + (value.y * cos));
        }

        private static Vector2 ScaleBy(Vector2 value, Vector3 scale)
        {
            return new Vector2(value.x * scale.x, value.y * scale.y);
        }

        private static float Aim(Vector2 from, Vector2 to)
        {
            return Mathf.Atan2(to.y - from.y, to.x - from.x) * Mathf.Rad2Deg;
        }
    }
}
