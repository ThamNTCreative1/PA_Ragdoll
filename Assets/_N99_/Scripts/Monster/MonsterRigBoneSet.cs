using System;
using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The rig's motor-driven joints and its legs, collected once from the parts under the root (reference:
    /// HuggyRigBoneSet). Every part with its own lead body is a bone, except the head and the torso. A leg is the
    /// chain thigh - shin - foot found by walking leads up from each foot to the torso.
    /// </summary>
    public sealed class MonsterRigBoneSet
    {
        // Longest lead chain followed from a foot when sorting arms from legs.
        private const int LegChainLimit = 8;

        private readonly Transform _root;
        private readonly Rigidbody2D _torso;
        private readonly Rigidbody2D[] _feet;
        private MonsterPart _headPart;
        private bool _hasHead;
        private int _presentCount;

        public MonsterRigBoneSet(Transform root, Rigidbody2D torso, Rigidbody2D[] feet)
        {
            this._root = root;
            this._torso = torso;
            this._feet = feet;
        }

        public MonsterFollowBone[] Bones { get; private set; } = new MonsterFollowBone[0];

        public MonsterIkLeg[] Legs { get; private set; } = new MonsterIkLeg[0];

        public bool IsHeadLost => this._hasHead && !this._headPart.IsPresent;

        public bool HasPresenceChanged { get; private set; }

        /// <summary>Mass of the torso, the head and every bone still connected.</summary>
        public float PresentMass { get; private set; }

        /// <summary>Every arm segment is still on the rig.</summary>
        public bool HasEveryArm
        {
            get
            {
                foreach (MonsterFollowBone bone in this.Bones)
                {
                    if (bone.IsArm && !bone.IsConnected) return false;
                }
                return true;
            }
        }

        /// <summary>At least one arm still has every segment on the rig, so it can strike.</summary>
        public bool HasWholeArm
        {
            get
            {
                foreach (MonsterFollowBone bone in this.Bones)
                {
                    if (bone.IsArm && (bone.Parent == null) && this.IsArmWhole(bone)) return true;
                }
                return false;
            }
        }

        /// <summary>Every segment of the arm rooted at <paramref name="shoulder"/> is still connected. O(bones).</summary>
        public bool IsArmWhole(MonsterFollowBone shoulder)
        {
            foreach (MonsterFollowBone bone in this.Bones)
            {
                if (!bone.IsArm || bone.IsConnected) continue;

                MonsterFollowBone root = bone;
                while (root.Parent != null)
                {
                    root = root.Parent;
                }
                if (root == shoulder) return false;
            }
            return true;
        }

        public void Collect()
        {
            MonsterPart[] parts = this._root.GetComponentsInChildren<MonsterPart>();
            HashSet<MonsterPart> legParts = this.CollectLegParts();
            List<MonsterFollowBone> result = new List<MonsterFollowBone>();
            foreach (MonsterPart part in parts)
            {
                if (part.IsHead)
                {
                    this._headPart = part;
                    this._hasHead = true;
                    continue;
                }

                Rigidbody2D lead = part.Lead;
                Rigidbody2D body = part.Body;
                if (!lead || !body || (lead == body)) continue;

                result.Add(new MonsterFollowBone
                {
                    Part = part,
                    Body = body,
                    Lead = lead,
                    Hinge = part.Hinge,
                    IsArm = !legParts.Contains(part),
                    FootIndex = Array.IndexOf(this._feet, body),
                });
            }

            this.Bones = result.ToArray();
            foreach (MonsterFollowBone bone in this.Bones)
            {
                bone.Parent = this.Find(bone.Lead);
            }
            this.CollectLegs();
            this.RefreshPresence();
        }

        public void RefreshPresence()
        {
            float mass = this._torso.mass;
            int count = 1;
            if (this._hasHead && this._headPart.IsPresent)
            {
                mass += this._headPart.Body.mass;
                count++;
            }

            foreach (MonsterFollowBone bone in this.Bones)
            {
                if (!bone.IsConnected) continue;
                mass += bone.Body.mass;
                count++;
            }

            this.PresentMass = mass;
            this.HasPresenceChanged = count != this._presentCount;
            this._presentCount = count;
        }

        public MonsterFollowBone Find(Rigidbody2D body)
        {
            if (!body) return null;
            foreach (MonsterFollowBone bone in this.Bones)
            {
                if (bone.Body == body) return bone;
            }
            return null;
        }

        public void ReleaseMotors()
        {
            foreach (MonsterFollowBone bone in this.Bones)
            {
                bone.ReleaseMotor();
            }
        }

        public void CaptureBlendPose()
        {
            foreach (MonsterFollowBone bone in this.Bones)
            {
                if (bone.IsDriveable) bone.CaptureBlendPose();
            }
        }

        /// <summary>Forgets every measured motor sign. A flip mirrors the hinges, which turns each sign over.</summary>
        public void ForgetMotorSigns()
        {
            foreach (MonsterFollowBone bone in this.Bones)
            {
                bone.ForgetMotorSign();
            }
        }

        private HashSet<MonsterPart> CollectLegParts()
        {
            HashSet<MonsterPart> result = new HashSet<MonsterPart>();
            foreach (Rigidbody2D foot in this._feet)
            {
                MonsterPart part = foot ? foot.GetComponent<MonsterPart>() : null;
                for (int depth = 0; part && (depth < LegChainLimit); depth++)
                {
                    Rigidbody2D lead = part.Lead;
                    if (!lead || (lead == part.Body)) break;
                    result.Add(part);
                    if (lead == this._torso) break;
                    part = lead.GetComponent<MonsterPart>();
                }
            }
            return result;
        }

        private void CollectLegs()
        {
            List<MonsterIkLeg> result = new List<MonsterIkLeg>();
            for (int index = 0; index < this._feet.Length; index++)
            {
                MonsterFollowBone foot = this.Find(this._feet[index]);
                if (foot == null) continue;
                MonsterFollowBone knee = this.Find(foot.Lead);
                if (knee == null) continue;
                MonsterFollowBone hip = this.Find(knee.Lead);
                if ((hip == null) || (hip.Lead != this._torso)) continue;

                result.Add(new MonsterIkLeg
                {
                    Hip = hip,
                    Knee = knee,
                    Foot = foot,
                    Chain = new[] { hip, knee, foot },
                    FootIndex = index,
                });
            }
            this.Legs = result.ToArray();
        }
    }
}
