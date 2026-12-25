using Sandbox.Interaction;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// One body of a monster rig: the reference's HumanPart, cut down to what the Huggy rig used. It carries the
    /// rest angle the animation clips write (relative to its lead body) and the part's own pose drive, which turns
    /// the body a fixed share of the way toward that angle every physics step until the rig is relaxed. It also
    /// counts the drags holding it, which is how <see cref="MonsterStance"/> knows the monster is being carried.
    /// </summary>
    [DisallowMultipleComponent]
    [RequireComponent(typeof(Rigidbody2D))]
    public sealed class MonsterPart : MonoBehaviour, IGrabbable, IPosedBody
    {
        // Reference HumanPart.AddSelfRotationFixedUpdate: share of the angle error closed per second, while
        // walking (or always, for a part that is not loose) and otherwise.
        private const float FirmDriveRate = 10f;
        private const float LooseDriveRate = 1f;

        [Tooltip("Rest angle relative to the lead body, degrees, written by the animation clips. The field name is the clips' binding.")]
        [SerializeField] private float restRotation;

        [Tooltip("The head: the rig's hierarchy root, never motor driven, still turned by its own pose drive.")]
        [SerializeField] private bool isHead;

        [Tooltip("Held loosely outside the walk, as the reference holds the arms (its rememberPos).")]
        [SerializeField] private bool isLoose;

        [Tooltip("The body this part's angle is measured against: the torso for the head and each limb's first segment, the segment above for the rest. The torso leads itself.")]
        [SerializeField] private Rigidbody2D lead;

        [Tooltip("A body piece whose HP running out kills the monster, besides the head and the core body (The Prototype's second body piece, GDD Mechanic XIX §5.3).")]
        [SerializeField] private bool isVital;

        [Tooltip("Too high for a zombie to reach while the monster stands, so a zombie never aims for it; it still takes a touch that lands (The Prototype's claw arms and rider arms, GD 2026-11-27).")]
        [SerializeField] private bool isOutOfReach;

        private Rigidbody2D _body;
        private HingeJoint2D _hinge;
        private SliderJoint2D _slider;

        public float RestRotation
        {
            get { return this.restRotation; }
            set { this.restRotation = value; }
        }

        public bool IsPosedKinematic { get; set; }
        public bool IsHead => this.isHead;

        /// <summary>Marked vital on top of the head and the core body: its HP running out kills the monster.</summary>
        public bool IsVital => this.isVital;

        /// <summary>Never a zombie's aim point while the monster stands (<see cref="MonsterBrain.TryGetAimPoint"/>).</summary>
        public bool IsOutOfReach => this.isOutOfReach;

        public Rigidbody2D Lead => this.lead;

        public Rigidbody2D Body => this._body ? this._body : this._body = this.GetComponent<Rigidbody2D>();

        public HingeJoint2D Hinge => this._hinge ? this._hinge : this._hinge = this.GetComponent<HingeJoint2D>();

        /// <summary>The joint holding a part that slides on its lead instead of turning (The Prototype's claw arms and
        /// its middle legs' telescope sections, source); null on a hinged part.</summary>
        public SliderJoint2D Slider => this._slider ? this._slider : this._slider = this.GetComponent<SliderJoint2D>();

        /// <summary>The pose drive is off (the reference's isForceRelax): the torso always, every part while limp.</summary>
        public bool IsRelaxed { get; set; }

        /// <summary>Still part of a live rig: not cut off by <see cref="MonsterHealth"/>, destroyed or switched off.</summary>
        public bool IsPresent => this && !this.IsDetached && this.gameObject.activeInHierarchy;

        /// <summary>Cut off the body, with its own HP or a piece nearer the body run out.</summary>
        public bool IsDetached { get; private set; }

        /// <summary>Drags currently holding this part.</summary>
        public int GrabCount { get; private set; }

        public Rigidbody2D DragTarget => this.Body;

        // The rig keeps the reference's masses, which is close to the scaled human the proxy was tuned for.
        public float DragProxyMassScale => 1f;

        public void BeginGrab()
        {
            this.GrabCount++;
        }

        public void EndGrab()
        {
            if (this.GrabCount > 0) this.GrabCount--;
        }

        /// <summary>Takes the part off the rig for good: the stance stops posing and driving it. A body with a
        /// detached part is never pooled again, so nothing puts it back.</summary>
        public void MarkDetached()
        {
            this.IsDetached = true;
            this.IsRelaxed = true;
        }

        /// <summary>Forgets drags left raised on a body that was let go of mid-drag and is being spawned again.</summary>
        public void ClearGrabs()
        {
            this.GrabCount = 0;
        }

        /// <summary>Multiplies how fast <see cref="DrivePose"/> closes the error: 1 normally; an attack raises it on the
        /// limb it swings hard (Verity Monster's ground pound) and sets it back to 1.</summary>
        public float DriveRateScale { get; set; } = 1f;

        /// <summary>
        /// The reference's AddSelfRotationFixedUpdate: rotate toward the lead's angle plus the rest angle (mirrored
        /// with the rig), closing a fixed share of the error per second. A loose part only closes it slowly unless
        /// the rig holds it firm (walking or slamming).
        /// </summary>
        public void DrivePose(bool isFirm, float dt)
        {
            Rigidbody2D body = this.Body;
            if (this.IsRelaxed || !this.lead || (this.lead == body)) return;

            float rate = ((isFirm || !this.isLoose) ? FirmDriveRate : LooseDriveRate) * this.DriveRateScale;
            // Never past the target in one step.
            rate = Mathf.Min(rate, 1f / dt);
            float offset = (this.transform.lossyScale.x < 0f) ? -this.restRotation : this.restRotation;
            float rotation = body.rotation;
            float error = Mathf.DeltaAngle(rotation, this.lead.rotation + offset);
            body.MoveRotation(rotation + (rate * dt * error));
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(Rigidbody2D leadBody, bool head, bool loose)
        {
            this.lead = leadBody;
            this.isHead = head;
            this.isLoose = loose;
        }

        /// <summary>Editor-only wiring for the prefab builder: marks a body piece vital.</summary>
        public void EditorConfigureVital(bool vital)
        {
            this.isVital = vital;
        }

        /// <summary>Editor-only wiring for the prefab builder: marks a piece out of a zombie's reach.</summary>
        public void EditorConfigureOutOfReach(bool outOfReach)
        {
            this.isOutOfReach = outOfReach;
        }
#endif
    }
}
