using _Project.Scripts.Combat.Core;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Doctor Harley's tether as pictures: three intertwined, jittering lightning strands from the casting hand to the
    /// victim's torso, a pulsing orb at the hand, a flare where the strands land, a spark that flashes on every damage
    /// tick, and the snap when it breaks (both ends recoil into short broken bolts around a spark star).
    /// <para>
    /// This is a leaf renderer, not the move's driver. <c>HarleyElectricFx</c> calls <see cref="Hold"/> every
    /// <c>LateUpdate</c> while the tether is held, <see cref="Pulse"/> on each damage tick, <see cref="Snap"/> once when
    /// it breaks (it then plays itself out through <see cref="Tick"/>), and <see cref="Hide"/> to clear it at once. The
    /// strands are three <see cref="LineRenderer"/>s of their own, on the shared bolt material, so the pool of four bolts
    /// that the ambient arcs, the chain and the zap draw from is never starved by a held tether. The orb, the flare and
    /// the star are three quads of one dynamic mesh, so they cost one draw. Everything is world-space, so this must sit
    /// under a container at the world origin with unit scale. Updating allocates nothing.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class HarleyTetherBeam : MonoBehaviour
    {
        private enum Mode
        {
            Idle,
            Held,
            Snapping,
        }

        /// <summary>The strands: the main one, drawn thick, and two lighter ones that weave around it.</summary>
        public const int StrandCount = 3;

        private const int MaxPoints = 40;
        private const float PointSpacing = 0.1f;
        private const float JitterRerollSeconds = 0.04f;
        private const float FxTimeWrap = 60f;
        private const float RevealSeconds = 0.12f;
        private const float TaperShare = 0.2f;
        private const float Tau = Mathf.PI * 2f;

        // Per strand: jitter amplitude, weave amplitude, weave cycles along the beam, weave speed in cycles a second,
        // brightness, and how far its two ends wander from the exact anchors (the crackle on the victim).
        private static readonly float[] s_jitter = { 0.05f, 0.07f, 0.09f };
        private static readonly float[] s_weaveAmplitude = { 0.05f, 0.16f, 0.2f };
        private static readonly float[] s_weaveCycles = { 1.0f, 1.5f, 2.0f };
        private static readonly float[] s_weaveSpeed = { 0.7f, -1.1f, 1.6f };
        private static readonly float[] s_brightness = { 2.2f, 1.5f, 1.2f };
        private static readonly float[] s_endWander = { 0f, 0.14f, 0.3f };
        private static readonly float[] s_startWander = { 0f, 0.05f, 0.08f };

        private const float OrbSize = 0.5f;
        private const float FlareSize = 0.9f;
        private const float StarSize = 1.1f;
        private const float OrbPulseRate = 30f;
        private const float OrbBrightness = 1.3f;
        private const float OrbPulseDepth = 0.35f;
        private const float FlareBrightness = 1.0f;
        private const float SpikeSeconds = 0.15f;
        private const float SpikeFlare = 1.6f;
        private const float SpikeStrand = 0.7f;
        private const float SnapSeconds = 0.3f;
        private const float StubLength = 0.9f;
        private const float StarSeconds = 0.2f;
        private const float StarBrightness = 1.5f;
        private const float WanderRerollSeconds = 0.06f;
        private const int QuadCount = 3;
        private const float OrbKind = 0f;
        private const float FlareKind = 1f;
        private const float StarKind = 2f;
        // The mesh's vertices are world positions, so its bounds must reach wherever the level does; they are never
        // recomputed, and a mesh that is always inside the frustum costs nothing to cull.
        private const float WorldBounds = 100000f;

        private static readonly int s_intensityId = Shader.PropertyToID("_Intensity");
        private static readonly int s_progressId = Shader.PropertyToID("_Progress");
        private static readonly int s_seedId = Shader.PropertyToID("_Seed");
        private static readonly int s_fxTimeId = Shader.PropertyToID("_FxTime");

        [Tooltip("The three strand lines, main first. World space, on the bolt material, above every character.")]
        [SerializeField] private LineRenderer[] strands = new LineRenderer[0];

        [Tooltip("Renders the orb, the flare and the star: three quads of one dynamic mesh, on the glow material.")]
        [SerializeField] private MeshRenderer glow;

        [Tooltip("Any number that differs between Harleys, so two tethers do not flicker in step.")]
        [SerializeField] private float seed;

        private readonly MaterialPropertyBlock[] _blocks = new MaterialPropertyBlock[StrandCount];
        private readonly Vector3[][] _points = new Vector3[StrandCount][];
        private readonly float[][] _jitter = new float[StrandCount][];
        private readonly Vector2[] _startOffset = new Vector2[StrandCount];
        private readonly Vector2[] _endOffset = new Vector2[StrandCount];
        private readonly Vector3[] _corners = new Vector3[QuadCount * 4];
        private readonly Vector2[] _uv = new Vector2[QuadCount * 4];
        private readonly Vector2[] _kind = new Vector2[QuadCount * 4];
        private DeterministicRandom _random;
        private UnityEngine.Mesh _mesh;
        private Mode _mode;
        private Vector2 _hand;
        private Vector2 _victim;
        private float _held;
        // The beam's size against the reference rig's (HarleySettings.bodyScale): widths, weave, wander and glow.
        private float _size = 1f;
        private float[] _baseWidths;
        private float _snapAge;
        private float _spike;
        private float _rerollLeft;
        private float _wanderLeft;
        private bool _isReady;
        private bool _isBroken;

        /// <summary>True from the first <see cref="Hold"/> until the snap has played out or <see cref="Hide"/>.</summary>
        public bool IsShown => this._mode != Mode.Idle;

        /// <summary>
        /// Draws the beam <paramref name="size"/> times its authored size: the strands' widths, their jitter, weave and
        /// end wander, the point spacing and the orb, flare, star and snap stub. Set once by the effects driver.
        /// </summary>
        public void SetSize(float size)
        {
            if (this._baseWidths == null)
            {
                this._baseWidths = new float[this.strands.Length];
                for (int i = 0; i < this.strands.Length; i++)
                {
                    if (this.strands[i]) this._baseWidths[i] = this.strands[i].widthMultiplier;
                }
            }

            this._size = size;
            for (int i = 0; i < this.strands.Length; i++)
            {
                if (this.strands[i]) this.strands[i].widthMultiplier = this._baseWidths[i] * size;
            }
        }

        /// <summary>True while a snap is playing out.</summary>
        public bool IsSnapping => this._mode == Mode.Snapping;

        private void Awake()
        {
            if (this.Prepare()) this.SetVisible(false);
        }

        private void OnDisable()
        {
            this.Hide();
        }

        private void OnDestroy()
        {
            if (!this._mesh) return;

            if (Application.isPlaying) Destroy(this._mesh);
            else DestroyImmediate(this._mesh);
        }

        /// <summary>
        /// Draws the held tether for this frame: strands from <paramref name="hand"/> to <paramref name="victim"/>, the
        /// orb and the flare. Call it every frame while held, with both ends in world space.
        /// </summary>
        public void Hold(Vector2 hand, Vector2 victim, float dt)
        {
            if (!this.Prepare()) return;

            if (this._mode != Mode.Held)
            {
                this._mode = Mode.Held;
                this._held = 0f;
                this._rerollLeft = 0f;
                this._wanderLeft = 0f;
            }

            this._hand = hand;
            this._victim = victim;
            this._held += dt;
            this._spike = Mathf.Max(this._spike - (dt / SpikeSeconds), 0f);
            this.Roll(dt);
            this.DrawHeld();
        }

        /// <summary>A damage tick: the flare and the strands flash. The sparks themselves are the driver's impact burst.</summary>
        public void Pulse()
        {
            this._spike = 1f;
        }

        /// <summary>
        /// The tether broke. Each end recoils into a short broken bolt around a spark star at the gap; it plays out over
        /// about 0.3 s through <see cref="Tick"/>. The last <see cref="Hold"/> positions are not needed, so pass the ends
        /// as they are now.
        /// </summary>
        public void Snap(Vector2 hand, Vector2 victim)
        {
            if (!this.Prepare()) return;

            this._hand = hand;
            this._victim = victim;
            this._mode = Mode.Snapping;
            this._snapAge = 0f;
            this._rerollLeft = 0f;
        }

        /// <summary>Advances a snap and a fading flash. Cheap when idle or held; call it every frame.</summary>
        public void Tick(float dt)
        {
            if (this._mode != Mode.Snapping) return;

            this._snapAge += dt;
            if (this._snapAge >= SnapSeconds)
            {
                this.Hide();
                return;
            }

            this.Roll(dt);
            this.DrawSnap();
        }

        /// <summary>Clears everything at once: no strands, no glows, no snap.</summary>
        public void Hide()
        {
            this._mode = Mode.Idle;
            this._spike = 0f;
            if (this._isReady) this.SetVisible(false);
        }

        // ---- Setup --------------------------------------------------------------------------------------------------

        // False after one logged error when the prefab's lines or glow renderer are missing; the tether then draws nothing.
        private bool Prepare()
        {
            if (this._isReady) return true;
            if (this._isBroken) return false;

            if (!this.HasAllParts())
            {
                Debug.LogError("HarleyTetherBeam needs three strand lines and a glow renderer with a mesh filter; the tether is disabled.", this);
                this._isBroken = true;
                return false;
            }

            for (int i = 0; i < StrandCount; i++)
            {
                this._blocks[i] = new MaterialPropertyBlock();
                this._points[i] = new Vector3[MaxPoints];
                this._jitter[i] = new float[MaxPoints];
            }

            this._random = new DeterministicRandom((uint)(7001 + Mathf.FloorToInt(this.seed * 131f)));
            this.BuildMesh();
            this._isReady = true;
            return true;
        }

        // Every strand slot and the glow must be assigned; an unassigned Inspector slot is a routine null.
        private bool HasAllParts()
        {
            if ((this.strands == null) || (this.strands.Length != StrandCount)) return false;

            for (int i = 0; i < StrandCount; i++)
            {
                if (!this.strands[i]) return false;
            }

            return this.glow && this.glow.GetComponent<MeshFilter>();
        }

        // Three quads of four vertices. The first UV set runs -1..1 across each quad and the second carries its kind;
        // the vertices themselves are rewritten in world space every frame.
        private void BuildMesh()
        {
            this._mesh = new UnityEngine.Mesh { name = "HarleyTetherGlow" };
            this._mesh.MarkDynamic();
            int[] triangles = new int[QuadCount * 6];
            for (int quad = 0; quad < QuadCount; quad++)
            {
                int vertex = quad * 4;
                this._uv[vertex] = new Vector2(-1f, -1f);
                this._uv[vertex + 1] = new Vector2(1f, -1f);
                this._uv[vertex + 2] = new Vector2(1f, 1f);
                this._uv[vertex + 3] = new Vector2(-1f, 1f);
                int index = quad * 6;
                triangles[index] = vertex;
                triangles[index + 1] = vertex + 2;
                triangles[index + 2] = vertex + 1;
                triangles[index + 3] = vertex;
                triangles[index + 4] = vertex + 3;
                triangles[index + 5] = vertex + 2;
            }

            this._mesh.vertices = this._corners;
            this._mesh.uv = this._uv;
            this._mesh.triangles = triangles;
            this._mesh.bounds = new Bounds(Vector3.zero, new Vector3(WorldBounds, WorldBounds, 1f));
            this.glow.transform.SetPositionAndRotation(Vector3.zero, Quaternion.identity);
            this.glow.transform.localScale = Vector3.one;
            this.glow.GetComponent<MeshFilter>().sharedMesh = this._mesh;
        }

        // ---- Frame --------------------------------------------------------------------------------------------------

        // The strands' jitter and the wandering ends are re-rolled on a short timer, not every frame, so the beam
        // crackles rather than shimmers.
        private void Roll(float dt)
        {
            this._rerollLeft -= dt;
            if (this._rerollLeft <= 0f)
            {
                this._rerollLeft = JitterRerollSeconds;
                for (int strand = 0; strand < StrandCount; strand++)
                {
                    for (int i = 0; i < MaxPoints; i++)
                    {
                        this._jitter[strand][i] = this._random.NextRange(-1f, 1f) * s_jitter[strand] * this._size;
                    }
                }
            }

            this._wanderLeft -= dt;
            if (this._wanderLeft <= 0f)
            {
                this._wanderLeft = WanderRerollSeconds;
                for (int strand = 0; strand < StrandCount; strand++)
                {
                    this._startOffset[strand] = this.RandomDisc(s_startWander[strand] * this._size);
                    this._endOffset[strand] = this.RandomDisc(s_endWander[strand] * this._size);
                }
            }
        }

        private Vector2 RandomDisc(float radius)
        {
            if (radius <= 0f) return Vector2.zero;

            float angle = this._random.NextRange(0f, Tau);
            return new Vector2(Mathf.Cos(angle), Mathf.Sin(angle)) * (radius * this._random.NextUnit());
        }

        private void DrawHeld()
        {
            float reveal = Mathf.Clamp01(this._held / RevealSeconds);
            float flash = this._spike * SpikeStrand;
            for (int strand = 0; strand < StrandCount; strand++)
            {
                Vector2 from = this._hand + this._startOffset[strand];
                Vector2 to = this._victim + this._endOffset[strand];
                int count = this.BuildStrand(strand, from, to);
                this.ApplyStrand(strand, count, (s_brightness[strand] + flash) * reveal, reveal);
            }

            float pulse = 1f + (OrbPulseDepth * Mathf.Sin(Time.time * OrbPulseRate));
            this.SetQuad(0, this._hand, OrbSize * this._size, OrbKind, OrbBrightness * pulse * reveal);
            this.SetQuad(1, this._victim, FlareSize * this._size, FlareKind, (FlareBrightness + (this._spike * SpikeFlare)) * reveal);
            this.HideQuad(2);
            this.EndQuads();
        }

        // Each end recoils: the hand's stub and the victim's stub shrink back toward their own ends, thinning as they
        // go, and a spark star flashes in the gap between them.
        private void DrawSnap()
        {
            float age = this._snapAge / SnapSeconds;
            float stub = StubLength * this._size * (1f - age) * (1f - age);
            float fade = 1f - age;
            Vector2 along = this._victim - this._hand;
            float length = along.magnitude;
            Vector2 direction = (length > 0.0001f) ? (along / length) : Vector2.right;
            stub = Mathf.Min(stub, length * 0.45f);
            Vector2 handEnd = this._hand + (direction * stub);
            Vector2 victimEnd = this._victim - (direction * stub);

            int handCount = this.BuildStrand(0, this._hand, handEnd);
            this.ApplyStrand(0, handCount, s_brightness[0] * fade, 1f);
            int victimCount = this.BuildStrand(1, this._victim, victimEnd);
            this.ApplyStrand(1, victimCount, s_brightness[0] * fade, 1f);
            this.HideStrand(2);

            float starAge = this._snapAge / StarSeconds;
            Vector2 gap = (handEnd + victimEnd) * 0.5f;
            this.HideQuad(0);
            this.SetQuad(1, this._victim, FlareSize * this._size, FlareKind, FlareBrightness * fade);
            if (starAge < 1f) this.SetQuad(2, gap, StarSize * this._size, StarKind, StarBrightness * (1f - starAge));
            else this.HideQuad(2);
            this.EndQuads();
        }

        // One point per PointSpacing between the ends, pushed sideways by the weave and the jitter and tapered to
        // nothing at both ends, so a strand always meets what it joins. O(points).
        private int BuildStrand(int strand, Vector2 from, Vector2 to)
        {
            Vector2 along = to - from;
            float length = along.magnitude;
            Vector2 normal = (length > 0.0001f) ? new Vector2(-along.y, along.x) / length : Vector2.up;
            float spacing = Mathf.Max(PointSpacing * this._size, length / (MaxPoints - 1));
            int count = Mathf.Clamp(Mathf.CeilToInt(length / spacing) + 1, 2, MaxPoints);
            float weavePhase = (this.seed * 0.37f) + (strand * 0.31f) + (Time.time * s_weaveSpeed[strand]);
            for (int i = 0; i < count; i++)
            {
                float share = (float)i / (count - 1);
                float taper = Mathf.Clamp01(Mathf.Min(share, 1f - share) / TaperShare);
                float weave = Mathf.Sin(((share * s_weaveCycles[strand]) + weavePhase) * Tau) * s_weaveAmplitude[strand] * this._size;
                Vector2 point = Vector2.Lerp(from, to, share) + (normal * ((weave + this._jitter[strand][i]) * taper));
                this._points[strand][i] = new Vector3(point.x, point.y, 0f);
            }

            return count;
        }

        private void ApplyStrand(int strand, int count, float intensity, float progress)
        {
            LineRenderer line = this.strands[strand];
            line.positionCount = count;
            line.SetPositions(this._points[strand]);
            MaterialPropertyBlock block = this._blocks[strand];
            block.SetFloat(s_intensityId, intensity);
            block.SetFloat(s_progressId, progress);
            block.SetFloat(s_seedId, (this.seed * 13f) + (strand * 29f));
            block.SetFloat(s_fxTimeId, Time.time % FxTimeWrap);
            line.SetPropertyBlock(block);
            if (!line.enabled) line.enabled = true;
        }

        private void HideStrand(int strand)
        {
            if (this.strands[strand].enabled) this.strands[strand].enabled = false;
        }

        private void SetVisible(bool isVisible)
        {
            if (this.strands != null)
            {
                for (int i = 0; i < this.strands.Length; i++)
                {
                    if (this.strands[i] && (this.strands[i].enabled != isVisible)) this.strands[i].enabled = isVisible;
                }
            }

            if (this.glow && (this.glow.enabled != isVisible)) this.glow.enabled = isVisible;
        }

        // ---- The glow mesh ------------------------------------------------------------------------------------------

        private void SetQuad(int quad, Vector2 centre, float size, float kind, float brightness)
        {
            int vertex = quad * 4;
            float half = size * 0.5f;
            this._corners[vertex] = new Vector3(centre.x - half, centre.y - half, 0f);
            this._corners[vertex + 1] = new Vector3(centre.x + half, centre.y - half, 0f);
            this._corners[vertex + 2] = new Vector3(centre.x + half, centre.y + half, 0f);
            this._corners[vertex + 3] = new Vector3(centre.x - half, centre.y + half, 0f);
            Vector2 info = new Vector2(kind, brightness);
            for (int i = 0; i < 4; i++)
            {
                this._kind[vertex + i] = info;
            }
        }

        // A quad with no brightness draws nothing; collapse it so it also costs no fill.
        private void HideQuad(int quad)
        {
            int vertex = quad * 4;
            for (int i = 0; i < 4; i++)
            {
                this._corners[vertex + i] = Vector3.zero;
                this._kind[vertex + i] = Vector2.zero;
            }
        }

        private void EndQuads()
        {
            this._mesh.vertices = this._corners;
            this._mesh.SetUVs(1, this._kind);
            if (!this.glow.enabled) this.glow.enabled = true;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(LineRenderer[] strandLines, MeshRenderer glowQuads, float tetherSeed)
        {
            this.strands = strandLines;
            this.glow = glowQuads;
            this.seed = tetherSeed;
        }
#endif
    }
}
