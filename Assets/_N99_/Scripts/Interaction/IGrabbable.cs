using UnityEngine;

namespace Sandbox.Interaction
{
    /// <summary>
    /// An object that <see cref="DragController"/> can grab with the pointer and that wants to KNOW it is
    /// being grabbed. The grab mechanism is a proxy welded to the rigidbody (see <see cref="DragHandle"/>)
    /// that leaves no joint on the grabbed object itself, so the object can't infer it on its own — the
    /// controller reports it through these two calls. A body part (RagdollPart) uses it to turn off its
    /// upright-righting torque while held; a weapon (WeaponBody) uses it to know the player is holding it
    /// so it can fire via the trigger finger — matching the reference build's <c>ReferenceWeapon.Grabbed</c>.
    /// </summary>
    public interface IGrabbable
    {
        /// <summary>
        /// The rigidbody the drag proxy should actually weld to. Usually the grabbed object's own body
        /// (<see cref="RagdollPart.Rigidbody"/>), but a weapon currently held in a hand redirects to that
        /// hand instead — matching the reference build's own <c>ReferenceWeapon.BeginGrab</c>: <c>var target
        /// = AttachedHand ? AttachedHand : Body;</c>. Welding the proxy straight to a held weapon's own body
        /// (a few grams while gripped) would fight the FixedJoint2D holding it to the hand instead of
        /// dragging the arm.
        /// </summary>
        Rigidbody2D DragTarget { get; }

        /// <summary>
        /// Multiplier on DragController's proxy mass for this body. The proxy mass is tuned against a
        /// character, whose parts carry ReferenceScale.MassRatio times the reference's mass; a body that
        /// keeps the reference's own mass (a weapon) returns 1 / MassRatio so the weld splits the pull the
        /// same way it does in the reference — a proxy sized for a 7 kg character yanks a 0.3 kg weapon
        /// twice as hard per step as the reference's does.
        /// </summary>
        float DragProxyMassScale { get; }

        void BeginGrab();
        void EndGrab();
    }
}
