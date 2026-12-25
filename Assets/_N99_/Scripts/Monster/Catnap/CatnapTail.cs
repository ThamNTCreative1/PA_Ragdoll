using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Catnap's tail: a chain of sprite segments on the hindquarters, each a child of the one before, with no body or
    /// collider, so it never touches the physics. Each joint sways about its drawn angle in a wave that runs root to tip,
    /// and trails the hindquarters' turning, the tip lagging most. It eases back to its drawn pose while the rig is down
    /// (playable port: no Ice Gun freeze on monsters). Its sprites take the hindquarters' colour, so a tint on the body (ice, scorch) is on the tail.
    /// While the tail whip runs, the attack's pose (<see cref="CatnapStance.TryGetTailPose"/>) replaces the sway outright,
    /// laid out by <see cref="Chain"/>, the same geometry the whip's hit test reads.
    /// </summary>
    public sealed class CatnapTail : MonoBehaviour
    {
        [Tooltip("The tail's segments, root first; each a child of the one before, the root a child of the hindquarters.")]
        [SerializeField] private Transform[] segments = new Transform[0];

        [Tooltip("The hindquarters' sprite, whose colour the tail copies.")]
        [SerializeField] private SpriteRenderer hindquarters;

        [SerializeField] private CatnapStance stance;

        [Tooltip("The spade's point in the last segment's own space, units: the tail whip's striking point.")]
        [SerializeField] private Vector2 tipLocal;

        [Tooltip("Sway about the drawn pose at the root joint, degrees each way.")]
        [Min(0f)]
        [SerializeField] private float rootSway = 3f;

        [Tooltip("Sway at the other joints, degrees each way; added up along the tail.")]
        [Min(0f)]
        [SerializeField] private float jointSway = 7f;

        [Tooltip("Sway cycles per second.")]
        [Min(0f)]
        [SerializeField] private float swayHertz = 0.7f;

        [Tooltip("How far the sway's wave lags from one joint to the next, radians.")]
        [SerializeField] private float waveLag = 0.7f;

        [Tooltip("How far each joint bends against the hindquarters' turning, degrees per (degree/s).")]
        [Min(0f)]
        [SerializeField] private float trail = 0.04f;

        [Tooltip("The trailing bend's ceiling per joint, degrees.")]
        [Min(0f)]
        [SerializeField] private float maxTrail = 12f;

        [Tooltip("How fast the root joint follows its target, seconds; each joint further out is slower by tipDelay.")]
        [Min(0.01f)]
        [SerializeField] private float rootDelay = 0.06f;

        [Min(0f)]
        [SerializeField] private float tipDelay = 0.04f;

        private Quaternion[] _rest = new Quaternion[0];
        private SpriteRenderer[] _sprites = new SpriteRenderer[0];
        private float[] _angles = new float[0];
        private Rigidbody2D _body;
        private CatnapTailChain _chain;
        private float _clock;

        /// <summary>The tail's geometry in the hindquarters' frame, measured from the segments as drawn. Built on first
        /// use (an editor test steps a rig whose Awake never ran); null with no segments.</summary>
        public CatnapTailChain Chain
        {
            get
            {
                if ((this._chain == null) && this.IsBuildable()) this._chain = this.BuildChain();
                return this._chain;
            }
        }

        private void Awake()
        {
            int count = this.segments.Length;
            this._rest = new Quaternion[count];
            this._sprites = new SpriteRenderer[count];
            this._angles = new float[count];
            for (int i = 0; i < count; i++)
            {
                Transform segment = this.segments[i];
                if (!segment) continue;

                this._rest[i] = segment.localRotation;
                this._sprites[i] = segment.GetComponent<SpriteRenderer>();
            }
            this._body = this.hindquarters ? this.hindquarters.GetComponent<Rigidbody2D>() : null;
            // Measured while the segments still hold their drawn rotations.
            CatnapTailChain chain = this.Chain;
            if (chain == null) Debug.LogWarning("[CatnapTail] no tail chain on '" + this.name + "'.", this);
        }

        private bool IsBuildable()
        {
            if (!this.hindquarters || (this.segments.Length == 0)) return false;

            foreach (Transform segment in this.segments)
            {
                if (!segment) return false;
            }
            return true;
        }

        // O(segments), once.
        private CatnapTailChain BuildChain()
        {
            Transform frame = this.hindquarters.transform;
            Vector2[] joints = new Vector2[this.segments.Length];
            for (int i = 0; i < joints.Length; i++)
            {
                joints[i] = frame.InverseTransformPoint(this.segments[i].position);
            }
            Transform last = this.segments[this.segments.Length - 1];
            Vector2 tip = frame.InverseTransformPoint(last.TransformPoint(this.tipLocal));
            return new CatnapTailChain(joints, tip);
        }

        private void OnDisable()
        {
            for (int i = 0; i < this.segments.Length; i++)
            {
                if (this.segments[i]) this.segments[i].localRotation = this._rest[i];
                this._angles[i] = 0f;
            }
        }

        // After physics and the rig's own updates: the tail is drawn where the hindquarters ended the frame.
        private void LateUpdate()
        {
            this.CopyColour();

            if (this.stance && this.stance.TryGetTailPose(out float a0, out float a5, out float blend) && (this.Chain != null))
            {
                this.PoseWhip(a0, a5, blend);
                return;
            }

            float dt = Time.deltaTime;
            bool isDown = !this.stance || this.stance.IsCollapsed;
            this._clock += dt;
            float turning = this.Turning();
            for (int i = 0; i < this.segments.Length; i++)
            {
                Transform segment = this.segments[i];
                if (!segment) continue;

                float target = isDown ? 0f : this.Target(i, turning);
                float delay = this.rootDelay + (this.tipDelay * i);
                this._angles[i] += (target - this._angles[i]) * (1f - Mathf.Exp(-dt / delay));
                segment.localRotation = this._rest[i] * Quaternion.Euler(0f, 0f, this._angles[i]);
            }
        }

        // Each segment turned so its chord lies on the arc: its own turn less its parent's, which it already carries.
        // The sway's memory is cleared, so the tail eases back from the whip's end pose rather than from before it.
        private void PoseWhip(float a0, float a5, float blend)
        {
            float parentTurn = 0f;
            for (int i = 0; i < this.segments.Length; i++)
            {
                float turn = this._chain.Turn(i, a0, a5, blend);
                this._angles[i] = turn - parentTurn;
                this.segments[i].localRotation = this._rest[i] * Quaternion.Euler(0f, 0f, this._angles[i]);
                parentTurn = turn;
            }
        }

        private float Target(int joint, float turning)
        {
            float sway = (joint == 0) ? this.rootSway : this.jointSway;
            float wave = sway * Mathf.Sin((this._clock * this.swayHertz * 2f * Mathf.PI) - (joint * this.waveLag));
            return wave + Mathf.Clamp(-turning * this.trail, -this.maxTrail, this.maxTrail);
        }

        // The hindquarters' turn rate in the rig's own sense, degrees/s: the root's mirror flips the world's.
        private float Turning()
        {
            if (!this._body) return 0f;

            float facing = (this.stance && (this.stance.FacingSign < 0f)) ? -1f : 1f;
            return this._body.angularVelocity * facing;
        }

        private void CopyColour()
        {
            if (!this.hindquarters) return;

            Color colour = this.hindquarters.color;
            for (int i = 0; i < this._sprites.Length; i++)
            {
                SpriteRenderer sprite = this._sprites[i];
                if (sprite && (sprite.color != colour)) sprite.color = colour;
            }
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(Transform[] tailSegments, SpriteRenderer hindquartersSprite, CatnapStance rigStance, Vector2 spadeTip)
        {
            this.tipLocal = spadeTip;
            this.segments = tailSegments;
            this.hindquarters = hindquartersSprite;
            this.stance = rigStance;
        }
#endif
    }
}
