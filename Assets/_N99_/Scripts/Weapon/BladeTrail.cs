using System.Collections.Generic;
using UnityEngine;

namespace _Project.Scripts.Weapon
{
    /// <summary>
    /// The streak a swung blade leaves behind: a ribbon whose every cross-section is the blade itself, hilt end to
    /// tip, as it stood at one past moment. The blade is this transform's local +Y, <see cref="Length"/> long and
    /// centred on it; the owner moves the transform and sets the length.
    ///
    /// A TrailRenderer cannot draw this. It lays its band across the path of ONE point, so with the hand travelling
    /// as it turns the band led the blade by 0.3 u at the tip and lagged it by as much at the hilt, and when a stroke
    /// ended at its turn-around the band's last edge swung round into a fan (Play Mode, 2026-11-23).
    ///
    /// One stroke, driven by <see cref="IsEmitting"/>:
    /// <list type="bullet">
    /// <item>It turns on: the ribbon starts from the blade's pose of the frame before, so it is on the blade from
    /// its first drawn frame, and the texture is squeezed into what has been swept so far, so the streak grows out
    /// of the blade as a whole brush stroke rather than as a wedge cut off square.</item>
    /// <item>It stays on: every frame adds the blade's new pose. The texture trails the blade by
    /// <c>textureLength</c> of the path of the blade's middle.</item>
    /// <item>It turns off, or the blade stops: nothing is added, and the texture's tail runs up to where the blade
    /// stopped over <c>closeSeconds</c>.</item>
    /// </list>
    /// Through all of it each section fades with its own age and is dropped after <c>lifetime</c>, and nothing is
    /// drawn further back than one length of the texture.
    ///
    /// Texture: u is 0 at the blade and grows back along the stroke, v is 0 at the hilt end and 1 at the tip. That
    /// is what the TrailRenderer drew for a holder facing right; it turned the texture over for one facing left.
    /// </summary>
    [DefaultExecutionOrder(BladeTrail.ExecutionOrder)]
    [RequireComponent(typeof(MeshFilter), typeof(MeshRenderer))]
    public sealed class BladeTrail : MonoBehaviour
    {
        // After WeaponPickup.LateUpdate (default order) has put a held weapon on the hand as it is drawn this frame.
        // Read any earlier, the ribbon's front edge would sit one frame behind the blade.
        private const int ExecutionOrder = 100;

        // 0.25 s of a 1100 deg/s slash is 275 degrees, 46 sections at MaxTurnPerSection.
        private const int MaxSections = 64;

        // One frame's turn is laid in sections no wider than this (degrees), so the arc stays round at 30 fps, where
        // a slash turns the blade over 30 degrees a frame.
        private const float MaxTurnPerSection = 6f;
        private const int MaxSectionsPerFrame = 8;

        // A blade that has turned and travelled less than this (degrees, u) since the newest section adds none, so a
        // blade at rest does not pile sections on one spot.
        private const float MinTurn = 0.5f;
        private const float MinTravel = 0.01f;

        // Shortest stroke (u) the texture is squeezed into; keeps the first frame's division finite.
        private const float MinSpan = 0.01f;

        private static readonly int[] s_triangles = BuildTriangles();

        [Tooltip("Seconds a swept section takes to fade out completely.")]
        [SerializeField, Min(0.01f)] private float lifetime = 0.25f;

        [Tooltip("Path (u) of the blade's middle that one length of the material's texture covers, from the blade back.")]
        [SerializeField, Min(0.01f)] private float textureLength = 1f;

        [Tooltip("Seconds the texture's tail takes to run up to the blade once the blade stops sweeping.")]
        [SerializeField, Min(0.01f)] private float closeSeconds = 0.1f;

        [Tooltip("The blade is carried round by an arm (The Deer's claws): between two frames its root follows the arc of the turn instead of a straight line, which drew a kink per frame on a wide stroke.")]
        [SerializeField] private bool arcsRoot;

        private readonly List<Section> _sections = new List<Section>(MaxSections);
        private readonly Vector3[] _vertices = new Vector3[MaxSections * 2];
        private readonly Vector2[] _uvs = new Vector2[MaxSections * 2];
        private readonly Color32[] _colors = new Color32[MaxSections * 2];

        private Mesh _mesh;
        private Color _vertexColor = Color.white;

        // The blade's pose at the last LateUpdate, emitting or not: where the next stroke starts.
        private Section _previous;
        private bool _hasPrevious;
        private bool _wasEmitting;
        private bool _isDrawn;

        /// <summary>Length (u) of the blade, centred on this transform along its local +Y.</summary>
        public float Length { get; set; }

        /// <summary>Whether the blade is laying the streak: a stroke starts when this turns on.</summary>
        public bool IsEmitting { get; set; }

        private void Awake()
        {
            this._mesh = new Mesh { name = nameof(BladeTrail) };
            this._mesh.MarkDynamic();
            this.GetComponent<MeshFilter>().sharedMesh = this._mesh;
        }

        // A pooled or switched-off weapon must not come back with the streak of its last swing.
        private void OnDisable() => this.Clear();

        private void OnDestroy()
        {
            if (this._mesh) Destroy(this._mesh);
        }

        private void LateUpdate()
        {
            float now = Time.time;
            this.ReadBlade(out Vector2 root, out Vector2 tip);

            if (this.IsEmitting)
            {
                if (!this._wasEmitting) this.BeginStroke();
                this.SweepTo(root, tip, now);
            }

            this._wasEmitting = this.IsEmitting;
            this._previous = new Section(root, tip, now, 0f);
            this._hasPrevious = true;

            this.DropExpired(now);
            this.Rebuild(now);
        }

        /// <summary>Colour of the streak where it meets the blade, alpha included.</summary>
        public void SetColor(Color color)
        {
            // Vertex colours reach the shader as written; a sprite's or a TrailRenderer's are converted first in a
            // Linear project, and the streak must match the blade's glow drawn that way.
            this._vertexColor = QualitySettings.activeColorSpace == ColorSpace.Linear ? color.linear : color;
        }

        /// <summary>Drops the whole streak at once and forgets where the blade was (a pooled or teleported weapon).</summary>
        public void Clear()
        {
            this._sections.Clear();
            this._hasPrevious = false;
            this._wasEmitting = false;
            this.Hide();
        }

        private static int[] BuildTriangles()
        {
            int[] triangles = new int[(MaxSections - 1) * 6];
            for (int i = 0; i < MaxSections - 1; i++)
            {
                int vertex = i * 2;
                int index = i * 6;
                triangles[index] = vertex;
                triangles[index + 1] = vertex + 1;
                triangles[index + 2] = vertex + 2;
                triangles[index + 3] = vertex + 2;
                triangles[index + 4] = vertex + 1;
                triangles[index + 5] = vertex + 3;
            }

            return triangles;
        }

        // The path from the newest section back to this one, texture lengths, plus how far the tail has closed.
        private static float TextureU(Section section, Section newest, float span, float closed)
        {
            return ((newest.Path - section.Path) / span) + closed;
        }

        private static Vector2 Rotate(Vector2 vector, float degrees)
        {
            float radians = degrees * Mathf.Deg2Rad;
            float sin = Mathf.Sin(radians);
            float cos = Mathf.Cos(radians);
            return new Vector2((vector.x * cos) - (vector.y * sin), (vector.x * sin) + (vector.y * cos));
        }

        /// <summary>The point <paramref name="share"/> of the way along the circular arc from <paramref name="from"/> to
        /// <paramref name="to"/> that turns by <paramref name="turn"/> degrees: a rigid move with a turn in it is a rotation
        /// about one fixed point. The turn must not be 0.</summary>
        private static Vector2 ArcPoint(Vector2 from, Vector2 to, float turn, float share)
        {
            Vector2 chord = to - from;
            Vector2 toCentre = new Vector2(-chord.y, chord.x) * (0.5f / Mathf.Tan(turn * 0.5f * Mathf.Deg2Rad));
            Vector2 centre = from + (chord * 0.5f) + toCentre;
            return centre + Rotate(from - centre, turn * share);
        }

        private void ReadBlade(out Vector2 root, out Vector2 tip)
        {
            float half = this.Length * 0.5f;
            Transform self = this.transform;
            root = self.TransformPoint(0f, -half, 0f);
            tip = self.TransformPoint(0f, half, 0f);
        }

        // Strokes are a swing apart, far longer than a section lives, so the last one has faded by now and the two
        // never need to be drawn as separate strips.
        private void BeginStroke()
        {
            this._sections.Clear();
            if (this._hasPrevious) this._sections.Add(this._previous);
        }

        /// <summary>
        /// Lays the ribbon from its newest section up to the blade's pose now. The move is split into equal turns of
        /// at most <see cref="MaxTurnPerSection"/> about the blade's own root, the root itself going straight from
        /// the old pose to the new one (or round the turn's arc, <c>arcsRoot</c>), and each section is stamped with the moment the blade would have been there,
        /// so the fade runs evenly along the arc. The last section is the blade exactly.
        /// </summary>
        private void SweepTo(Vector2 root, Vector2 tip, float now)
        {
            if (this._sections.Count == 0)
            {
                this._sections.Add(new Section(root, tip, now, 0f));
                return;
            }

            Section from = this._sections[this._sections.Count - 1];
            Vector2 fromBlade = from.Tip - from.Root;
            Vector2 toBlade = tip - root;
            Vector2 middle = (from.Root + from.Tip) * 0.5f;
            float turn = Vector2.SignedAngle(fromBlade, toBlade);
            float travel = (((root + tip) * 0.5f) - middle).magnitude;
            if ((Mathf.Abs(turn) < MinTurn) && (travel < MinTravel)) return;

            int steps = Mathf.Clamp(Mathf.CeilToInt(Mathf.Abs(turn) / MaxTurnPerSection), 1, MaxSectionsPerFrame);
            float fromLength = fromBlade.magnitude;
            float toLength = toBlade.magnitude;
            float path = from.Path;
            for (int i = 1; i <= steps; i++)
            {
                float share = (float)i / steps;
                Vector2 sectionRoot = root;
                Vector2 sectionTip = tip;
                if (i < steps)
                {
                    // More than one step means a turn was measured, so the old blade has a direction to divide by.
                    sectionRoot = this.arcsRoot ? ArcPoint(from.Root, root, turn, share) : Vector2.Lerp(from.Root, root, share);
                    Vector2 direction = Rotate(fromBlade / fromLength, turn * share);
                    sectionTip = sectionRoot + (direction * Mathf.Lerp(fromLength, toLength, share));
                }

                Vector2 sectionMiddle = (sectionRoot + sectionTip) * 0.5f;
                path += (sectionMiddle - middle).magnitude;
                middle = sectionMiddle;

                if (this._sections.Count == MaxSections) this._sections.RemoveAt(0);
                this._sections.Add(new Section(sectionRoot, sectionTip, Mathf.Lerp(from.Time, now, share), path));
            }
        }

        private void DropExpired(float now)
        {
            int expired = 0;
            while ((expired < this._sections.Count) && ((now - this._sections[expired].Time) >= this.lifetime))
            {
                expired++;
            }

            if (expired > 0) this._sections.RemoveRange(0, expired);
        }

        /// <summary>
        /// Rewrites the mesh from the live sections, two vertices each (root, tip): the renderer rides the blade, the
        /// sections stay where they were swept.
        ///
        /// u is the path from the newest section back to this one, texture lengths. While the stroke is shorter
        /// than one texture length the whole texture is squeezed into it. Once the newest section stops being this
        /// frame's, u also grows with the time since, which is what runs the tail up to the blade.
        ///
        /// The strip is cut where u reaches 1, between the two sections either side of it. Past that a clamped
        /// texture repeats its last column, and the brush texture's is opaque at the tip: it drew a hairline along
        /// the tip's arc for as long as the sections lived (Play Mode, 2026-11-23).
        /// </summary>
        private void Rebuild(float now)
        {
            int count = this._sections.Count;
            if (count < 2)
            {
                this.Hide();
                return;
            }

            Section newest = this._sections[count - 1];
            float span = Mathf.Clamp(newest.Path, MinSpan, this.textureLength);
            float closed = (now - newest.Time) / this.closeSeconds;

            // Sections run oldest first, so u falls along the list.
            int first = 0;
            while ((first < count) && (TextureU(this._sections[first], newest, span, closed) > 1f))
            {
                first++;
            }

            // The tail has run all the way up to the blade.
            if (first == count)
            {
                this.Hide();
                return;
            }

            int written = 0;
            if (first > 0)
            {
                Section outside = this._sections[first - 1];
                Section inside = this._sections[first];
                float outsideU = TextureU(outside, newest, span, closed);
                float share = (outsideU - 1f) / (outsideU - TextureU(inside, newest, span, closed));
                Vector2 root = Vector2.Lerp(outside.Root, inside.Root, share);
                Vector2 tip = Vector2.Lerp(outside.Tip, inside.Tip, share);
                this.WriteSection(written, root, tip, 1f, now - Mathf.Lerp(outside.Time, inside.Time, share));
                written++;
            }

            for (int i = first; i < count; i++)
            {
                Section section = this._sections[i];
                float u = TextureU(section, newest, span, closed);
                this.WriteSection(written, section.Root, section.Tip, u, now - section.Time);
                written++;
            }

            this.UploadSections(written);
        }

        // Positions are written in world space; UploadSections moves them into this transform's space in one pass.
        private void WriteSection(int slot, Vector2 root, Vector2 tip, float u, float age)
        {
            // Squared: a section loses most of its strength early and lingers faintly, which reads as an after-image
            // instead of a slab that dims at one rate.
            float strength = Mathf.Clamp01(1f - (age / this.lifetime));
            Color32 color = this._vertexColor;
            color.a = (byte)(this._vertexColor.a * 255f * strength * strength);

            int vertex = slot * 2;
            this._vertices[vertex] = root;
            this._vertices[vertex + 1] = tip;
            this._uvs[vertex] = new Vector2(u, 0f);
            this._uvs[vertex + 1] = new Vector2(u, 1f);
            this._colors[vertex] = color;
            this._colors[vertex + 1] = color;
        }

        private void UploadSections(int sections)
        {
            int vertexCount = sections * 2;
            Transform self = this.transform;
            Matrix4x4 toLocal = self.worldToLocalMatrix;
            float depth = self.position.z;
            for (int i = 0; i < vertexCount; i++)
            {
                Vector3 world = this._vertices[i];
                world.z = depth;
                this._vertices[i] = toLocal.MultiplyPoint3x4(world);
            }

            // Cleared first: with fewer vertices than last frame the old triangles would point past the end.
            this._mesh.Clear();
            this._mesh.vertices = this._vertices;
            this._mesh.uv = this._uvs;
            this._mesh.colors32 = this._colors;
            this._mesh.SetTriangles(s_triangles, 0, (sections - 1) * 6, 0, false);
            this._mesh.RecalculateBounds();
            this._isDrawn = true;
        }

        private void Hide()
        {
            if (!this._isDrawn) return;

            this._mesh.Clear();
            this._isDrawn = false;
        }

        // The blade at one moment of a stroke.
        private struct Section
        {
            public readonly Vector2 Root;
            public readonly Vector2 Tip;
            public readonly float Time;

            // Distance (u) the blade's middle had travelled since the stroke began.
            public readonly float Path;

            public Section(Vector2 root, Vector2 tip, float time, float path)
            {
                this.Root = root;
                this.Tip = tip;
                this.Time = time;
                this.Path = path;
            }
        }
    }
}
