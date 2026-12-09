using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// One of The Prototype's six legs: five segments from a hip on the core to the claw at the tip of the last (GDD
    /// Mechanic XIX §5.1). Sits on the first segment, so a leg cut at its hip takes this with it. The gait asks every
    /// leg the same things: where its hip and its rest claw are, how far it reaches, how long a stride it allows, and
    /// to put its claw on a target. How a leg does that is its kind's own, as in the reference's
    /// <c>SpiderLegBase</c>: <see cref="PrototypeHingeLeg"/> (the outer legs, five hinges) and
    /// <see cref="PrototypeTelescopeLeg"/> (the middle legs, a tilting, telescoping column).
    /// Everything is measured in the rig frame (<see cref="PrototypeRig"/>), so a mirrored rig behaves the same.
    /// </summary>
    [DisallowMultipleComponent]
    public abstract class PrototypeLeg : MonoBehaviour
    {
        [Tooltip("The leg's segments from the hip to the claw; the first is hinged to its body piece, each other one jointed to the one before.")]
        [SerializeField] protected MonsterPart[] segments;

        [Tooltip("The claw's tip, in the last segment's local space.")]
        [SerializeField] protected Vector2 footTip;

        [Tooltip("0 front, 1 middle, 2 back.")]
        [Range(0, 2)]
        [SerializeField] private int pairIndex;

        [Tooltip("Share of the gait cycle this leg's step is offset by: the two tripods are 0 and 0.5 (reference).")]
        [Range(0f, 1f)]
        [SerializeField] private float phaseOffset;

        [Tooltip("Step height multiplier for this leg (reference: 1, the middle pair 1.1).")]
        [Min(0f)]
        [SerializeField] private float liftScale = 1f;

        private Vector2 _restFootInBase;

        public int PairIndex => this.pairIndex;

        public float PhaseOffset => this.phaseOffset;

        public float LiftScale => this.liftScale;

        /// <summary>Hip to claw in the authored pose, units.</summary>
        public float RestReach { get; protected set; }

        /// <summary>The furthest the claw is asked to reach from the hip, units.</summary>
        public float MaxReach { get; protected set; }

        /// <summary>The reach a grab onto a new surface is planned with (the reference's <c>GateReach</c>): the rest
        /// reach, unless the kind reaches further as a matter of course.</summary>
        public virtual float GateReach => this.RestReach;

        /// <summary>The serialized chain is complete: segments, each jointed to the one before, and a body to hang
        /// from.</summary>
        public abstract bool HasSegments { get; }

        /// <summary>All five segments are still on the rig (GDD §5.1: a leg counts only while whole).</summary>
        public bool IsIntact
        {
            get
            {
                if (!this) return false;
                foreach (MonsterPart segment in this.segments)
                {
                    if (!segment || !segment.IsPresent) return false;
                }
                return true;
            }
        }

        /// <summary>The hip: where the leg hangs from its body, world.</summary>
        public abstract Vector2 HipWorld { get; }

        /// <summary>Where the claw is now, world.</summary>
        public Vector2 ClawWorld => this.segments[this.segments.Length - 1].transform.TransformPoint(this.footTip);

        /// <summary>The authored claw's offset from the hip in the hip body's frame, rig units: x forward, y up.</summary>
        public Vector2 RestOffset => this._restFootInBase;

        /// <summary>Where the claw rests in the authored pose relative to the hip's body as it is now, world.</summary>
        public Vector2 RestClawWorld
        {
            get
            {
                Vector2 hip = PrototypeRig.ToRig(this.Rig, this.HipWorld);
                float baseAngle = PrototypeRig.RigAngle(this.Rig, this.BaseTransform);
                return PrototypeRig.ToWorld(this.Rig, hip + PrototypeRig.Rotate(this._restFootInBase, baseAngle));
            }
        }

        /// <summary>The body the hip hangs from (the core): where the suspension pushes this leg's pair.</summary>
        public Rigidbody2D BaseBody => this.segments[0].Hinge.connectedBody;

        /// <summary>The leg's segment bodies, hip first, for contact checks.</summary>
        public MonsterPart[] Segments => this.segments;

        protected Transform Rig { get; private set; }

        protected Transform BaseTransform { get; private set; }

        public bool Contains(Rigidbody2D body)
        {
            foreach (MonsterPart segment in this.segments)
            {
                if (segment && (segment.Body == body)) return true;
            }
            return false;
        }

        /// <summary>
        /// Reads the authored chain once. Must run while the rig is in its authored pose, which a freshly
        /// instantiated prefab is.
        /// </summary>
        public void Build(Transform rig)
        {
            if (this.Rig) return;

            this.Rig = rig;
            this.BaseTransform = this.segments[0].Hinge.connectedBody.transform;
            this.BuildChain(rig);

            Vector2 reach = PrototypeRig.ToRig(rig, this.ClawWorld) - PrototypeRig.ToRig(rig, this.HipWorld);
            this._restFootInBase = PrototypeRig.Rotate(reach, -PrototypeRig.RigAngle(rig, this.BaseTransform));
            this.RestReach = reach.magnitude;
            this.MaxReach = this.ReachLimit();
        }

        /// <summary>Half the stride the leg allows with its hip <paramref name="hipHeight"/> over the ground, units
        /// (the reference's <c>StrideRange</c>).</summary>
        public abstract float StrideRange(float hipHeight);

        /// <summary>Forgets the solved pose: back to the authored one, no motor feedforward.</summary>
        public abstract void ResetSolution();

        /// <summary>Asks for the claw at <paramref name="targetWorld"/>, pointed along
        /// <paramref name="clawDirectionWorld"/> when that is not zero and the leg can point it. A claw
        /// <paramref name="isPlanted"/> on its surface is pointed last, so it meets the surface square; any other is
        /// placed last.</summary>
        public abstract void Solve(Vector2 targetWorld, Vector2 clawDirectionWorld, bool isPlanted, float dt);

        /// <summary>Asks for the authored pose against the body, where a leg hanging with a held body keeps its claw
        /// (<see cref="PrototypeGait.BodyRestTarget"/>). By default that spot is solved for like any other.</summary>
        public virtual void SolveRest(Vector2 targetWorld, Vector2 clawDirectionWorld, float dt)
        {
            this.Solve(targetWorld, clawDirectionWorld, false, dt);
        }

        /// <summary>Moves the segments toward the solved pose, scaled as the reference's motors are:
        /// <paramref name="boost"/> is the torque scale (an outer leg's acceleration ceiling, its give),
        /// <paramref name="speedBoost"/> the speed scale (the servo's gain, and a middle leg's shift and slide speeds);
        /// <paramref name="pace"/> is the rig's share of normal pace. An outer leg's speed ceiling is never boosted.</summary>
        public abstract void Drive(float dt, PrototypeGaitSettings settings, float boost, float speedBoost, float pace);

        /// <summary>Lets every joint go limp until <see cref="Drive"/> runs again.</summary>
        public abstract void Release();

        /// <summary>The kind's own reading of the authored chain; <see cref="Rig"/> and
        /// <see cref="BaseTransform"/> are set. Must leave <see cref="HipWorld"/> ready.</summary>
        protected abstract void BuildChain(Transform rig);

        /// <summary><see cref="MaxReach"/>, once <see cref="RestReach"/> is known.</summary>
        protected abstract float ReachLimit();

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(MonsterPart[] legSegments, Vector2 clawTip, int pair, float phase, float lift)
        {
            this.segments = legSegments;
            this.footTip = clawTip;
            this.pairIndex = pair;
            this.phaseOffset = phase;
            this.liftScale = lift;
        }
#endif
    }
}
