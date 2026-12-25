using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Draws a monster's soft limbs (Evil Doey's tail and mouth tentacles and its two mouth arms, GD 2026-12-07: "phải
    /// làm mềm và có thể kéo dài được"): each one sprite's art laid as a strip of quads along its own middle line, so
    /// it can bend and stretch where a sprite could only turn.
    /// <list type="bullet">
    /// <item><b>Rest.</b> The middle line is measured from the art once, when the prefab is built
    /// (Tools~/evildoey_cut_art.py), the space of the piece the limb grows from; in the drawn pose the strip lays
    /// the art exactly where the sprite had it.</item>
    /// <item><b>Sway.</b> Every frame each segment turns a little about its drawn angle in a wave running root to tip,
    /// the tip swaying most. Frozen, the limbs hold still; on a dead rig the sway dies away.</item>
    /// <item><b>Reach.</b> An attack blends a limb toward a line from its root to a point in the world
    /// (<see cref="AddReach"/>), bowed by a sag and stretched to cover the distance, the strip thinning as it
    /// stretches. Up to two reaches stack, the second from the first's result (a wind-up, then the blow).</item>
    /// <item><b>Hand.</b> A limb ending in a hand draws it as one rigid quad on the last point, turned with the last
    /// segment: bent with the strip, the fingers tore apart (mock-up 2026-12-07). The reach stops the wrist short so
    /// the hand, not the wrist, lands on the point.</item>
    /// </list>
    /// The limbs are drawn only: no body, no collider. Runs after the rig's own late updates. O(points) per frame, no
    /// allocation.
    /// </summary>
    [DefaultExecutionOrder(100)]
    [DisallowMultipleComponent]
    public sealed class MonsterSoftLimbs : MonoBehaviour
    {
        private const int MaxReaches = 2;
        private const int HandCorners = 4;
        // The wave lags this many cycles from root to tip.
        private const float TipLag = 0.7f;
        // A reach never squeezes a limb shorter than this share of its drawn length.
        private const float MinStretch = 0.35f;
        // A stretched strip thins by the square root of its stretch, never under this share of its width.
        private const float MinWidthShare = 0.6f;
        // How fast the sway dies on a dead rig and returns on a live one, per second.
        private const float SwayFadeRate = 2f;

        /// <summary>One soft limb, as the builder measured it.</summary>
        [Serializable]
        public sealed class Limb
        {
            public string name;

            [Tooltip("The piece the limb grows from; the line and the mesh are in its space.")]
            public Transform anchor;
            public MeshFilter filter;
            public MeshRenderer renderer;

            [Tooltip("The anchor's sprite, whose colour the limb copies (ice, scorch).")]
            public SpriteRenderer tint;

            [Tooltip("The middle line in the drawn pose, root first, anchor space, units.")]
            public Vector2[] line = new Vector2[0];

            [Tooltip("Half the strip's width at each point of the line, units.")]
            public float[] halfWidths = new float[0];

            [Tooltip("The texture coordinates: two per point of the line (left, right), then the hand's four.")]
            public Vector2[] uvs = new Vector2[0];

            [Tooltip("The hand's four corners in the drawn pose, anchor space; empty for a limb without one.")]
            public Vector2[] hand = new Vector2[0];

            [Tooltip("How far past the last point the hand's grip lies, units: a reach stops the wrist this short.")]
            public float handReach;

            [Tooltip("The tip's sway about the drawn pose, degrees each way.")]
            public float swayDegrees;

            [Tooltip("Where in the cycle this limb's wave starts, 0..1, so the limbs do not sway in step.")]
            public float swayLag;
        }

        // What one limb needs every frame, measured once from its drawn line.
        private sealed class State
        {
            public Mesh Mesh;
            public Vector3[] Vertices;
            public Color32[] Colours;
            public Vector2[] Points;
            public float[] Lengths;
            public float[] Angles;
            public float[] Along;
            public float Length;
            public float HandAngle;
            public int Order;
            public Vector2 Shift;
            public int ReachCount;
            public readonly Vector2[] Targets = new Vector2[MaxReaches];
            public readonly float[] Weights = new float[MaxReaches];
            public readonly float[] Sags = new float[MaxReaches];
            public Color32 Colour;
        }

        [SerializeField] private Limb[] limbs = new Limb[0];

        [Tooltip("The body: frozen, the limbs hold still; collapsed, the sway dies away.")]
        [SerializeField] private CatnapStance stance;

        [Tooltip("Sway cycles per second.")]
        [Min(0f)]
        [SerializeField] private float swayHertz = 0.83f;

        private State[] _states = new State[0];
        private float _clock;
        private float _life = 1f;

        /// <summary>The sway's size as a share of each limb's own: an attack flares the limbs with it.</summary>
        public float SwayGain { get; set; } = 1f;

        public int Count => this.limbs.Length;

        /// <summary>The limb called <paramref name="limbName"/>, or -1.</summary>
        public int IndexOf(string limbName)
        {
            for (int i = 0; i < this.limbs.Length; i++)
            {
                if (this.limbs[i].name == limbName) return i;
            }
            return -1;
        }

        /// <summary>Where the limb grows from, world space.</summary>
        public Vector2 RootWorld(int limb)
        {
            Limb data = this.limbs[limb];
            return data.anchor.TransformPoint(data.line[0]);
        }

        /// <summary>The limb's drawn length from its root to its grip, units.</summary>
        public float RestLength(int limb)
        {
            this.EnsureBuilt();
            return this._states[limb].Length + this.limbs[limb].handReach;
        }

        /// <summary>Where the limb's last point was drawn last frame, world space. Diagnostics and tests.</summary>
        public Vector2 TipWorld(int limb)
        {
            this.EnsureBuilt();
            State state = this._states[limb];
            return this.limbs[limb].anchor.TransformPoint(state.Points[state.Points.Length - 1]);
        }

        /// <summary>A point of the limb as last drawn, world space: <paramref name="share"/> 0 at its root, 1 at its
        /// last point.</summary>
        public Vector2 PointWorld(int limb, float share)
        {
            this.EnsureBuilt();
            Vector2[] points = this._states[limb].Points;
            int index = Mathf.Clamp(Mathf.RoundToInt(share * (points.Length - 1)), 0, points.Length - 1);
            return this.limbs[limb].anchor.TransformPoint(points[index]);
        }

        /// <summary>Back to swaying where it was drawn: no reach, no shift, its own draw order.</summary>
        public void ClearPose(int limb)
        {
            this.EnsureBuilt();
            State state = this._states[limb];
            state.ReachCount = 0;
            state.Shift = Vector2.zero;
            Limb data = this.limbs[limb];
            if (data.renderer && (data.renderer.sortingOrder != state.Order)) data.renderer.sortingOrder = state.Order;
        }

        /// <summary>
        /// Blends the limb <paramref name="weight"/> (0..1) of the way onto a line from its root to
        /// <paramref name="worldTarget"/>, bowed <paramref name="sag"/> units at its middle (positive bows it down for
        /// a limb reaching ahead). Call after <see cref="ClearPose"/> each step; the second call of a step starts from
        /// the first's result, a third is ignored.
        /// </summary>
        public void AddReach(int limb, Vector2 worldTarget, float weight, float sag)
        {
            this.EnsureBuilt();
            State state = this._states[limb];
            if ((state.ReachCount >= MaxReaches) || (weight <= 0f)) return;

            int slot = state.ReachCount++;
            state.Targets[slot] = this.limbs[limb].anchor.InverseTransformPoint(worldTarget);
            state.Weights[slot] = Mathf.Clamp01(weight);
            state.Sags[slot] = sag;
        }

        /// <summary>Moves the limb's root by <paramref name="localShift"/> in its anchor's space, units.</summary>
        public void ShiftRoot(int limb, Vector2 localShift)
        {
            this.EnsureBuilt();
            this._states[limb].Shift = localShift;
        }

        /// <summary>Draws the limb at <paramref name="order"/> in the rig's sorting group until the pose is cleared.</summary>
        public void SetOrder(int limb, int order)
        {
            Limb data = this.limbs[limb];
            if (data.renderer && (data.renderer.sortingOrder != order)) data.renderer.sortingOrder = order;
        }

        private void Awake()
        {
            this.EnsureBuilt();
        }

        private void OnDestroy()
        {
            foreach (State state in this._states)
            {
                if (state.Mesh) Destroy(state.Mesh);
            }
        }

        private void LateUpdate()
        {

            float dt = Time.deltaTime;
            bool isDown = this.stance && this.stance.IsCollapsed;
            this._life = Mathf.MoveTowards(this._life, isDown ? 0f : 1f, SwayFadeRate * dt);
            this._clock = Mathf.Repeat(this._clock + (this.swayHertz * dt), 1f);
            this.Redraw();
        }

        /// <summary>Lays every limb out and rewrites its mesh. Public so the editor harness can draw outside Play Mode.</summary>
        public void Redraw()
        {
            this.EnsureBuilt();
            for (int i = 0; i < this.limbs.Length; i++)
            {
                Limb limb = this.limbs[i];
                State state = this._states[i];
                if (!limb.anchor || !state.Mesh) continue;

                this.Shape(limb, state);
                Draw(limb, state);
            }
        }

        // The swaying line, then each reach in turn. O(points).
        private void Shape(Limb limb, State state)
        {
            Vector2[] points = state.Points;
            float wave = this._clock * 2f * Mathf.PI;
            float sway = limb.swayDegrees * this.SwayGain * this._life * Mathf.Deg2Rad;
            points[0] = limb.line[0] + state.Shift;
            for (int k = 0; k < state.Lengths.Length; k++)
            {
                float along = state.Along[k];
                float angle = state.Angles[k] + (sway * along * Mathf.Sin(wave - (2f * Mathf.PI * (limb.swayLag + (TipLag * along)))));
                points[k + 1] = points[k] + (new Vector2(Mathf.Cos(angle), Mathf.Sin(angle)) * state.Lengths[k]);
            }

            for (int r = 0; r < state.ReachCount; r++)
            {
                Reach(limb, state, state.Targets[r], state.Weights[r], state.Sags[r]);
            }
        }

        // The line from the root toward the target, the same share of it between each two points as in the drawn pose,
        // bowed by the sag; the points blend onto it.
        private static void Reach(Limb limb, State state, Vector2 target, float weight, float sag)
        {
            Vector2[] points = state.Points;
            Vector2 root = points[0];
            Vector2 toTarget = target - root;
            float distance = toTarget.magnitude;
            if (distance < 0.001f) return;

            Vector2 direction = toTarget / distance;
            Vector2 bow = new Vector2(direction.y, -direction.x);
            float span = Mathf.Max(distance - limb.handReach, state.Length * MinStretch);
            float travelled = 0f;
            for (int k = 1; k < points.Length; k++)
            {
                travelled += state.Lengths[k - 1];
                float share = travelled / state.Length;
                Vector2 onLine = root + (direction * (span * share)) + (bow * (sag * Mathf.Sin(Mathf.PI * share)));
                points[k] = Vector2.LerpUnclamped(points[k], onLine, weight);
            }
        }

        private static void Draw(Limb limb, State state)
        {
            Vector2[] points = state.Points;
            Vector3[] vertices = state.Vertices;
            int last = points.Length - 1;
            for (int k = 0; k <= last; k++)
            {
                int before = Mathf.Max(k - 1, 0);
                int after = Mathf.Min(k + 1, last);
                Vector2 tangent = points[after] - points[before];
                float drawn = 0f;
                for (int s = before; s < after; s++)
                {
                    drawn += state.Lengths[s];
                }

                float stretch = (drawn > 0f) ? (tangent.magnitude / drawn) : 1f;
                float width = (stretch > 1f) ? Mathf.Max(MinWidthShare, 1f / Mathf.Sqrt(stretch)) : 1f;
                Vector2 side = new Vector2(-tangent.y, tangent.x).normalized * (limb.halfWidths[k] * width);
                vertices[k * 2] = points[k] + side;
                vertices[(k * 2) + 1] = points[k] - side;
            }

            if (limb.hand.Length == HandCorners)
            {
                Vector2 wrist = points[last];
                Vector2 segment = points[last] - points[last - 1];
                float turn = (Mathf.Atan2(segment.y, segment.x) - state.HandAngle) * Mathf.Rad2Deg;
                int start = points.Length * 2;
                for (int c = 0; c < HandCorners; c++)
                {
                    vertices[start + c] = wrist + PrototypeRig.Rotate(limb.hand[c] - limb.line[last], turn);
                }
            }

            state.Mesh.vertices = vertices;
            Color32 colour = limb.tint ? (Color32)limb.tint.color : new Color32(255, 255, 255, 255);
            if (!colour.Equals(state.Colour))
            {
                state.Colour = colour;
                for (int i = 0; i < state.Colours.Length; i++)
                {
                    state.Colours[i] = colour;
                }
                state.Mesh.colors32 = state.Colours;
            }
            state.Mesh.RecalculateBounds();
        }

        // Builds each limb's mesh and measures its drawn line once. An editor test steps a rig whose Awake never ran.
        private void EnsureBuilt()
        {
            if (this._states.Length == this.limbs.Length) return;

            this._states = new State[this.limbs.Length];
            for (int i = 0; i < this.limbs.Length; i++)
            {
                this._states[i] = Build(this.limbs[i]);
            }
        }

        private static State Build(Limb limb)
        {
            int count = limb.line.Length;
            State state = new State()
            {
                Points = new Vector2[count],
                Lengths = new float[Mathf.Max(count - 1, 0)],
                Angles = new float[Mathf.Max(count - 1, 0)],
                Along = new float[Mathf.Max(count - 1, 0)],
                Order = limb.renderer ? limb.renderer.sortingOrder : 0,
                Colour = new Color32(0, 0, 0, 0),
            };
            bool hasHand = limb.hand.Length == HandCorners;
            int vertexCount = (count * 2) + (hasHand ? HandCorners : 0);
            state.Vertices = new Vector3[vertexCount];
            state.Colours = new Color32[vertexCount];
            if ((count < 2) || !limb.filter || (limb.halfWidths.Length != count) || (limb.uvs.Length != vertexCount)) return state;

            for (int k = 0; k < count - 1; k++)
            {
                Vector2 segment = limb.line[k + 1] - limb.line[k];
                state.Lengths[k] = segment.magnitude;
                state.Angles[k] = Mathf.Atan2(segment.y, segment.x);
                state.Length += state.Lengths[k];
            }

            float travelled = 0f;
            for (int k = 0; k < count - 1; k++)
            {
                state.Along[k] = (travelled + (0.5f * state.Lengths[k])) / state.Length;
                travelled += state.Lengths[k];
            }
            state.HandAngle = state.Angles[count - 2];

            int[] triangles = new int[((count - 1) * 6) + (hasHand ? 6 : 0)];
            for (int k = 0; k < count - 1; k++)
            {
                int v = k * 2;
                int t = k * 6;
                triangles[t] = v;
                triangles[t + 1] = v + 2;
                triangles[t + 2] = v + 1;
                triangles[t + 3] = v + 1;
                triangles[t + 4] = v + 2;
                triangles[t + 5] = v + 3;
            }
            if (hasHand)
            {
                int v = count * 2;
                int t = (count - 1) * 6;
                triangles[t] = v;
                triangles[t + 1] = v + 1;
                triangles[t + 2] = v + 2;
                triangles[t + 3] = v;
                triangles[t + 4] = v + 2;
                triangles[t + 5] = v + 3;
            }

            Mesh mesh = new Mesh() { name = limb.name };
            mesh.MarkDynamic();
            mesh.vertices = state.Vertices;
            mesh.uv = limb.uvs;
            mesh.triangles = triangles;
            limb.filter.sharedMesh = mesh;
            state.Mesh = mesh;
            return state;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(Limb[] softLimbs, CatnapStance body)
        {
            this.limbs = softLimbs;
            this.stance = body;
        }
#endif
    }
}
