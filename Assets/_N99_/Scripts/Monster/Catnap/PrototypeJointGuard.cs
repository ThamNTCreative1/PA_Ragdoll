using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Keeps the rig's joints sane however hard the player spins or drags it, the reference's <c>PrototypeJointGuard</c>:
    /// <list type="bullet">
    /// <item>A hinge wound more than half a turn away from the middle of its range (a body spun round its joint) is
    /// turned back by whole turns, and every body hanging from it with it, so the pose is unchanged but the joint's
    /// angle is back in range and its limits and servo see the true angle again.</item>
    /// <item>A slider pulled further past its limits than the slip limit (a telescope leg yanked out, the "rubber
    /// leg") is put back onto the limit, moving the section and everything hanging from it (The Prototype; Catnap has
    /// hinges only).</item>
    /// </list>
    /// The reference's tear of a joint moved while the game is paused is a sandbox pause tool this game does not have.
    /// O(joints²) per step for the hanging-body walk, on the few dozen joints of one rig; no allocation.
    /// </summary>
    internal sealed class PrototypeJointGuard
    {
        private const float FullTurn = 360f;

        private readonly List<AnchoredJoint2D> _joints = new List<AnchoredJoint2D>();
        private readonly List<Rigidbody2D> _piece = new List<Rigidbody2D>();

        public PrototypeJointGuard(Transform rig)
        {
            foreach (AnchoredJoint2D joint in rig.GetComponentsInChildren<AnchoredJoint2D>(true))
            {
                if (joint.connectedBody && ((joint is HingeJoint2D) || (joint is SliderJoint2D))) this._joints.Add(joint);
            }
        }

        public void Tick(float slipLimit)
        {
            foreach (AnchoredJoint2D joint in this._joints)
            {
                if (!IsLive(joint)) continue;

                HingeJoint2D hinge = joint as HingeJoint2D;
                if (hinge)
                {
                    this.Unwind(hinge);
                    continue;
                }
                SliderJoint2D slider = joint as SliderJoint2D;
                if (slider) this.HoldSlide(slider, slipLimit);
            }
        }

        private static bool IsLive(AnchoredJoint2D joint)
        {
            return joint && joint.enabled && joint.connectedBody && joint.attachedRigidbody
                && (joint.attachedRigidbody.bodyType == RigidbodyType2D.Dynamic);
        }

        private void Unwind(HingeJoint2D hinge)
        {
            float center = hinge.useLimits ? ((hinge.limits.min + hinge.limits.max) * 0.5f) : 0f;
            float turns = Mathf.Round((hinge.jointAngle - center) / FullTurn);
            if (turns == 0f) return;

            Rigidbody2D body = hinge.attachedRigidbody;
            float before = Mathf.Abs(hinge.jointAngle - center);
            float delta = -turns * FullTurn;
            body.rotation += delta;
            // The joint angle's sign against the body's rotation depends on which body the joint sits on; take
            // whichever way brings it back toward the middle.
            if (Mathf.Abs(hinge.jointAngle - center) > before)
            {
                body.rotation -= 2f * delta;
                delta = -delta;
            }

            this.CollectHanging(body, hinge.connectedBody);
            for (int i = 1; i < this._piece.Count; i++)
            {
                this._piece[i].rotation += delta;
            }
        }

        // The slider's angle is in its own body's frame, and its translation runs along that axis from its own
        // anchor to the connected body's (see PrototypeTelescopeLeg.ReadSlider), so moving the section by -axis
        // raises the translation.
        private void HoldSlide(SliderJoint2D slider, float slipLimit)
        {
            if (!slider.useLimits) return;

            float translation = slider.jointTranslation;
            float allowed = Mathf.Clamp(translation, slider.limits.min, slider.limits.max);
            if (Mathf.Abs(allowed - translation) <= slipLimit) return;

            Vector2 axis = ((Vector2)slider.transform.TransformVector(PrototypeRig.Direction(slider.angle))).normalized;
            Vector2 shift = -axis * (allowed - translation);
            this.CollectHanging(slider.attachedRigidbody, slider.connectedBody);
            foreach (Rigidbody2D body in this._piece)
            {
                body.position += shift;
            }
        }

        /// <summary>
        /// <paramref name="root"/> and every body hanging from it through the guarded joints, never crossing back to
        /// <paramref name="host"/>. Breadth first, into <see cref="_piece"/>. O(joints × piece).
        /// </summary>
        private void CollectHanging(Rigidbody2D root, Rigidbody2D host)
        {
            this._piece.Clear();
            this._piece.Add(root);
            for (int i = 0; i < this._piece.Count; i++)
            {
                Rigidbody2D current = this._piece[i];
                foreach (AnchoredJoint2D joint in this._joints)
                {
                    if (!IsLive(joint) || (joint.connectedBody != current)) continue;

                    Rigidbody2D child = joint.attachedRigidbody;
                    if ((child != host) && !this._piece.Contains(child)) this._piece.Add(child);
                }
            }
        }
    }
}
