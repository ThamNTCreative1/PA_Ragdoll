using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>Pose maths shared by Doctor Harley's rig helpers, ported from the reference's HarleyRigMath.</summary>
    internal static class HarleyRigMath
    {
        // A pose closer than this to the bone's current one is not written (units, and quaternion components, about
        // 0.001°). Physics2D writes each awake body's pose back into its transform after a step, a few float ulps off
        // what the stance wrote, so rewriting the same pose every step flipped the bones between the two values and
        // made Unity re-sync all 80 transforms under the head each step of a robot standing still.
        private const float PoseWriteTolerance = 1e-5f;

        /// <summary>Writes a local pose unless it already sits within <see cref="PoseWriteTolerance"/> of it.</summary>
        public static void SetLocalPose(Transform bone, Vector3 position, Quaternion rotation)
        {
            Vector3 current = bone.localPosition;
            Quaternion currentRotation = bone.localRotation;
            if (IsSamePoint(current, position) && IsSameTurn(currentRotation, rotation)) return;
            bone.localPosition = position;
            bone.localRotation = rotation;
        }

        // Float spacing grows with the coordinate (one step is ~1.5e-5 at 128 u): the tolerance widens by a few steps of
        // the larger coordinate, so a robot far from the origin still recognises its own pose.
        private const float FloatStepShare = 4e-7f;

        public static bool IsSamePoint(Vector3 a, Vector3 b)
        {
            float tolerance = PoseWriteTolerance + (FloatStepShare * Mathf.Max(Mathf.Abs(b.x), Mathf.Max(Mathf.Abs(b.y), Mathf.Abs(b.z))));
            return (Mathf.Abs(a.x - b.x) <= tolerance) && (Mathf.Abs(a.y - b.y) <= tolerance) && (Mathf.Abs(a.z - b.z) <= tolerance);
        }

        public static bool IsSameTurn(Quaternion a, Quaternion b)
        {
            // q and -q are the same turn.
            float sign = (Quaternion.Dot(a, b) < 0f) ? -1f : 1f;
            return (Mathf.Abs(a.x - (sign * b.x)) <= PoseWriteTolerance) && (Mathf.Abs(a.y - (sign * b.y)) <= PoseWriteTolerance)
                && (Mathf.Abs(a.z - (sign * b.z)) <= PoseWriteTolerance) && (Mathf.Abs(a.w - (sign * b.w)) <= PoseWriteTolerance);
        }

        public static float SmoothStep01(float u)
        {
            u = Mathf.Clamp01(u);
            return u * u * (3f - (2f * u));
        }

        /// <summary>Turns <paramref name="bone"/> by <paramref name="angle"/> about one of its own points.</summary>
        // The write is skipped within PoseWriteTolerance, so a turn smaller than ~0.001° is dropped: call it only on a
        // bone just set to an absolute pose (HarleyFootPose turns toes right after the rest pose is restored), never to
        // add up small turns step by step.
        public static void RotateBoneAroundOwnPoint(Transform bone, Vector3 ownPoint, Vector3 boneScale, float angle)
        {
            Vector3 position = bone.localPosition;
            Quaternion rotation = bone.localRotation;
            Vector3 pivot = PointToParent(position, rotation, boneScale, ownPoint);
            RotatePoseAround(ref position, ref rotation, pivot, angle);
            SetLocalPose(bone, position, rotation);
        }

        public static void RotatePoseAround(ref Vector3 localPosition, ref Quaternion localRotation, Vector3 pivot, float angle)
        {
            Quaternion turn = Quaternion.Euler(0f, 0f, angle);
            localPosition = pivot + (turn * (localPosition - pivot));
            localRotation = turn * localRotation;
        }

        /// <summary>A point of a bone, given in the bone's own frame, its parent's frame.</summary>
        public static Vector3 PointToParent(Vector3 localPosition, Quaternion localRotation, Vector3 localScale, Vector3 point)
        {
            return localPosition + (localRotation * Vector3.Scale(localScale, point));
        }

        /// <summary>
        /// The lowest world y of the solid colliders under <paramref name="root"/>, from each shape and its transform as
        /// they are now. <c>Collider2D.bounds</c> is not used: it is the physics side's copy, refreshed only by a
        /// simulation step or a transform sync, so right after the rig is snapped back to its rest pose it still
        /// describes the foot where the last step left it (lifted or tilted mid-stride), which measured a sole offset
        /// that varied from turn to turn and left the robot standing above the floor. Boxes and polygons are exact;
        /// any other shape falls back to its bounds. O(collider points).
        /// </summary>
        public static bool TryFindLowestColliderPointY(Transform root, out float lowestY)
        {
            lowestY = float.PositiveInfinity;
            foreach (Collider2D collider in root.GetComponentsInChildren<Collider2D>(true))
            {
                if (!collider.isTrigger) lowestY = Mathf.Min(lowestY, LowestShapePointY(collider));
            }
            return !float.IsPositiveInfinity(lowestY);
        }

        private static readonly List<Vector2> s_pathPoints = new List<Vector2>();

        private static float LowestShapePointY(Collider2D collider)
        {
            Transform bone = collider.transform;
            switch (collider)
            {
                case BoxCollider2D box:
                {
                    Vector2 half = box.size * 0.5f;
                    float lowest = float.PositiveInfinity;
                    for (int corner = 0; corner < 4; corner++)
                    {
                        Vector2 local = box.offset + new Vector2(((corner & 1) == 0) ? -half.x : half.x, ((corner & 2) == 0) ? -half.y : half.y);
                        lowest = Mathf.Min(lowest, bone.TransformPoint(local).y);
                    }
                    return lowest;
                }
                case PolygonCollider2D polygon:
                {
                    float lowest = float.PositiveInfinity;
                    for (int path = 0; path < polygon.pathCount; path++)
                    {
                        s_pathPoints.Clear();
                        s_pathPoints.AddRange(polygon.GetPath(path));
                        for (int i = 0; i < s_pathPoints.Count; i++)
                        {
                            lowest = Mathf.Min(lowest, bone.TransformPoint(polygon.offset + s_pathPoints[i]).y);
                        }
                    }
                    return lowest;
                }
                default:
                    return collider.bounds.min.y;
            }
        }

        public static Transform FindBone(Transform root, string name)
        {
            if (root.name == name) return root;
            foreach (Transform child in root)
            {
                Transform found = FindBone(child, name);
                if (found) return found;
            }
            return null;
        }

        public static Vector2 JointAnchor(Transform bone)
        {
            return bone.TryGetComponent(out HingeJoint2D hinge) ? hinge.anchor : Vector2.zero;
        }
    }
}
