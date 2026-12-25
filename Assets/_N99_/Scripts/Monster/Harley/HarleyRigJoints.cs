using System;
using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Doctor Harley's hinges as the pose drive and the ragdoll need them, after the reference's HarleyRigJoints.
    /// A hinge between two posed bones has no limits (the pose sets its angle); a hinge that physics moves keeps the
    /// authored limits.
    /// <para>
    /// Posing writes each bone's Transform, and a Transform write on a jointed Rigidbody2D re-bases the hinge (its
    /// reference angle becomes the current one; measured 2026-12-08). So the authored limits, which are relative to
    /// the prefab's rest pose, are put back from the bone's real deflection when the hinge turns physical:
    /// <c>jointAngle = s × deflection + base</c>, where the deflection is the bone's local turn away from its rest
    /// and <c>s</c> is -1 on an unmirrored rig and +1 on a mirrored one (Box2D: the connected body's angle minus
    /// the joint's own, less the reference). The same re-seat handles a facing flip.
    /// </para>
    /// </summary>
    internal sealed class HarleyRigJoints
    {
        private sealed class RigHinge
        {
            public HingeJoint2D Joint;
            public Transform Bone;
            public float RestLocalAngle;
            public JointAngleLimits2D Authored;
            public bool UsesLimits;
            public bool IsPhysical;
            public bool IsLocked;
            public Rigidbody2D Attached;
            public Rigidbody2D Connected;
            public int AttachedIndex = -1;
            public int ConnectedIndex = -1;
        }

        private readonly Transform _root;
        private readonly RigHinge[] _hinges;
        private readonly Dictionary<HingeJoint2D, RigHinge> _byJoint = new Dictionary<HingeJoint2D, RigHinge>();

        /// <summary>Captures every hinge under <paramref name="root"/>, which must be in its authored rest pose.</summary>
        public HarleyRigJoints(Transform root)
        {
            this._root = root;
            HingeJoint2D[] joints = root.GetComponentsInChildren<HingeJoint2D>(true);
            this._hinges = new RigHinge[joints.Length];
            for (int i = 0; i < joints.Length; i++)
            {
                HingeJoint2D joint = joints[i];
                RigHinge hinge = new RigHinge()
                {
                    Joint = joint,
                    Bone = joint.transform,
                    RestLocalAngle = joint.transform.localEulerAngles.z,
                    Authored = joint.limits,
                    UsesLimits = joint.useLimits,
                    IsPhysical = true,
                };
                this._hinges[i] = hinge;
                this._byJoint[joint] = hinge;
            }
        }

        /// <summary>
        /// Resolves each hinge's two bodies to rig bone indices once. A hinge's bodies are fixed at spawn (its own body
        /// and the one it was authored against; only the joint itself is ever destroyed, on a sever), so
        /// <see cref="Refresh"/> need not ask the engine for them every step. A body that is destroyed later still
        /// reads as gone through its cached reference. O(hinges).
        /// </summary>
        public void BindBodies(Dictionary<Rigidbody2D, int> boneIndexByBody)
        {
            foreach (RigHinge hinge in this._hinges)
            {
                hinge.Attached = hinge.Joint.attachedRigidbody;
                hinge.Connected = hinge.Joint.connectedBody;
                hinge.AttachedIndex = IndexOf(boneIndexByBody, hinge.Attached);
                hinge.ConnectedIndex = IndexOf(boneIndexByBody, hinge.Connected);
            }
        }

        private static int IndexOf(Dictionary<Rigidbody2D, int> boneIndexByBody, Rigidbody2D body)
        {
            return (body && boneIndexByBody.TryGetValue(body, out int index)) ? index : -1;
        }

        /// <summary>The prefab's limits for <paramref name="joint"/>, relative to the rest pose.</summary>
        public bool TryGetAuthoredLimits(HingeJoint2D joint, out JointAngleLimits2D limits, out bool usesLimits)
        {
            if (joint && this._byJoint.TryGetValue(joint, out RigHinge hinge))
            {
                limits = hinge.Authored;
                usesLimits = hinge.UsesLimits;
                return true;
            }
            limits = default(JointAngleLimits2D);
            usesLimits = false;
            return false;
        }

        /// <summary>Puts every hinge back as authored (a fresh spawn): limits on, nothing locked.</summary>
        public void Reset()
        {
            foreach (RigHinge hinge in this._hinges)
            {
                if (!hinge.Joint) continue;
                hinge.Joint.limits = hinge.Authored;
                hinge.Joint.useLimits = hinge.UsesLimits;
                hinge.IsPhysical = true;
                hinge.IsLocked = false;
            }
        }

        /// <summary>
        /// Turns each hinge physical or posed: posed when <paramref name="isPosed"/> says so for it. A hinge that
        /// turns physical gets its limits re-seated around the pose it is in now. O(hinges). A hinge is posed only when
        /// both of its bodies are rig bones that <paramref name="isBonePosed"/> says are posed.
        /// </summary>
        public void Refresh(Func<int, bool> isBonePosed)
        {
            bool isSynced = false;
            foreach (RigHinge hinge in this._hinges)
            {
                if (!hinge.Joint || hinge.IsLocked) continue;

                bool isPosed = hinge.Attached && (hinge.AttachedIndex >= 0) && isBonePosed(hinge.AttachedIndex)
                    && hinge.Connected && (hinge.ConnectedIndex >= 0) && isBonePosed(hinge.ConnectedIndex);
                bool isPhysical = !isPosed;
                if (isPhysical == hinge.IsPhysical) continue;

                hinge.IsPhysical = isPhysical;
                if (!isPhysical)
                {
                    hinge.Joint.useLimits = false;
                    continue;
                }

                if (!isSynced)
                {
                    isSynced = true;
                }
                this.Reseat(hinge);
            }
        }

        /// <summary>Holds every physical hinge at its current angle (frozen solid), or lets them go again.</summary>
        public void SetLocked(bool isLocked)
        {
            foreach (RigHinge hinge in this._hinges)
            {
                if (!hinge.Joint || (hinge.IsLocked == isLocked)) continue;

                hinge.IsLocked = isLocked;
                if (isLocked)
                {
                    float angle = hinge.Joint.jointAngle;
                    hinge.Joint.limits = new JointAngleLimits2D { min = angle, max = angle };
                    hinge.Joint.useLimits = true;
                }
                else if (hinge.IsPhysical)
                {
                    this.Reseat(hinge);
                }
                else
                {
                    hinge.Joint.useLimits = false;
                }
            }
        }

        private void Reseat(RigHinge hinge)
        {
            HingeJoint2D joint = hinge.Joint;
            float deflection = Mathf.DeltaAngle(hinge.RestLocalAngle, hinge.Bone.localEulerAngles.z);
            float sign = (this._root.lossyScale.x < 0f) ? 1f : -1f;
            float baseAngle = joint.jointAngle - (sign * deflection);
            JointAngleLimits2D authored = hinge.Authored;
            joint.limits = (sign < 0f)
                ? new JointAngleLimits2D { min = baseAngle + authored.min, max = baseAngle + authored.max }
                : new JointAngleLimits2D { min = baseAngle - authored.max, max = baseAngle - authored.min };
            joint.useLimits = hinge.UsesLimits;
        }
    }
}
