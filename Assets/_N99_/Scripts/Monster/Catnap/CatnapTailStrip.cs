using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Draws Catnap's tail as one seamless strip instead of six sprites, as in the accepted mock-up
    /// (Catnap_TailWhipBack_joined, GD 2026-12-02: "đuôi liền mạch, gốc đuôi không hở"): the tail art straightened into a
    /// strip texture along its middle, laid along the tail's bones every frame, with a cap of the same art drawn over the
    /// hindquarters so the root grows out of the fur rather than meeting it at a seam, and the spade as its own sprite on
    /// the last bone.
    /// <list type="bullet">
    /// <item>Each drawn point is bound once, when the prefab is built (<see cref="EditorBind"/>), to the bone it lies on
    /// in the drawn pose, and near a joint to both bones on either side, blended, so the strip bends smoothly where two
    /// bones meet. The bones are <see cref="CatnapTail"/>'s segments, which it still sways and the tail whip still
    /// poses: what hits is still what shows.</item>
    /// <item>Runs after <see cref="CatnapTail"/> has posed the bones (execution order), and copies the hindquarters'
    /// colour, so a tint on the body is on the tail.</item>
    /// </list>
    /// </summary>
    [DefaultExecutionOrder(100)]
    [DisallowMultipleComponent]
    public sealed class CatnapTailStrip : MonoBehaviour
    {
        /// <summary>One drawn point of the strip, bound to the bones it lies on.</summary>
        [Serializable]
        public struct Point
        {
            public int parent;
            public int child;
            public Vector2 parentLocal;
            public Vector2 childLocal;
            [Tooltip("How far the point follows the child bone instead of the parent, 0..1.")]
            public float blend;
            [Tooltip("Half the strip's width here, units.")]
            public float halfWidth;
            [Tooltip("Along the texture, 0 at the root.")]
            public float along;
        }

        [Tooltip("The hindquarters' sprite, whose colour the tail copies.")]
        [SerializeField] private SpriteRenderer body;

        [Tooltip("The hindquarters, then the tail's segments root first.")]
        [SerializeField] private Transform[] bones = new Transform[0];

        [SerializeField] private MeshFilter strip;
        [SerializeField] private MeshFilter cap;
        [SerializeField] private SpriteRenderer spade;
        [SerializeField] private Point[] stripPoints = new Point[0];
        [SerializeField] private Point[] capPoints = new Point[0];

        private Mesh _stripMesh;
        private Mesh _capMesh;
        private Vector3[] _stripVertices = new Vector3[0];
        private Vector3[] _capVertices = new Vector3[0];
        private Color32[] _stripColours = new Color32[0];
        private Color32[] _capColours = new Color32[0];
        private Vector2[] _centres = new Vector2[0];
        private Color32 _colour;

        private void Awake()
        {
            this._stripMesh = Build(this.strip, this.stripPoints, out this._stripVertices, out this._stripColours);
            this._capMesh = Build(this.cap, this.capPoints, out this._capVertices, out this._capColours);
            this._centres = new Vector2[Mathf.Max(this.stripPoints.Length, this.capPoints.Length)];
            this._colour = new Color32(0, 0, 0, 0);
        }

        private void OnDestroy()
        {
            if (this._stripMesh) Destroy(this._stripMesh);
            if (this._capMesh) Destroy(this._capMesh);
        }

        // After the tail's own LateUpdate has posed the bones. O(points).
        private void LateUpdate()
        {
            if (this.bones.Length == 0) return;

            Color32 colour = this.body ? (Color32)this.body.color : new Color32(255, 255, 255, 255);
            bool hasNewColour = !colour.Equals(this._colour);
            this._colour = colour;
            this.Draw(this.strip, this._stripMesh, this.stripPoints, this._stripVertices, this._stripColours, hasNewColour);
            this.Draw(this.cap, this._capMesh, this.capPoints, this._capVertices, this._capColours, hasNewColour);
            if (hasNewColour && this.spade) this.spade.color = this.body ? this.body.color : Color.white;
        }

        private void Draw(MeshFilter filter, Mesh mesh, Point[] points, Vector3[] vertices, Color32[] colours, bool hasNewColour)
        {
            if (!filter || !mesh || (points.Length < 2)) return;

            // In the space of the renderer that draws it, not the rig root's: turning round, the stance moves the root
            // onto the waist and shifts every child of it back, these too, and a mesh built in the root's space was then
            // drawn that far off the body (10 u in Play Mode 2026-12-02, the tail gone from view).
            Transform space = filter.transform;
            for (int i = 0; i < points.Length; i++)
            {
                this._centres[i] = space.InverseTransformPoint(this.Place(points[i]));
            }

            int last = points.Length - 1;
            for (int i = 0; i < points.Length; i++)
            {
                Vector2 tangent = this._centres[Mathf.Min(i + 1, last)] - this._centres[Mathf.Max(i - 1, 0)];
                Vector2 normal = new Vector2(-tangent.y, tangent.x).normalized * points[i].halfWidth;
                vertices[i * 2] = this._centres[i] + normal;
                vertices[(i * 2) + 1] = this._centres[i] - normal;
            }
            mesh.vertices = vertices;
            if (hasNewColour)
            {
                for (int i = 0; i < colours.Length; i++)
                {
                    colours[i] = this._colour;
                }
                mesh.colors32 = colours;
            }
            mesh.RecalculateBounds();
        }

        private Vector2 Place(Point point)
        {
            Vector2 onParent = this.bones[point.parent].TransformPoint(point.parentLocal);
            if (point.blend <= 0f) return onParent;

            Vector2 onChild = this.bones[point.child].TransformPoint(point.childLocal);
            return Vector2.Lerp(onParent, onChild, point.blend);
        }

        // The strip's fixed parts, once: two vertices per point, a quad between each pair, the texture along its length.
        private static Mesh Build(MeshFilter filter, Point[] points, out Vector3[] vertices, out Color32[] colours)
        {
            vertices = new Vector3[points.Length * 2];
            colours = new Color32[vertices.Length];
            if (!filter || (points.Length < 2)) return null;

            Vector2[] uvs = new Vector2[vertices.Length];
            int[] triangles = new int[(points.Length - 1) * 6];
            for (int i = 0; i < points.Length; i++)
            {
                uvs[i * 2] = new Vector2(points[i].along, 1f);
                uvs[(i * 2) + 1] = new Vector2(points[i].along, 0f);
                if (i == points.Length - 1) continue;

                int v = i * 2;
                int t = i * 6;
                triangles[t] = v;
                triangles[t + 1] = v + 2;
                triangles[t + 2] = v + 1;
                triangles[t + 3] = v + 1;
                triangles[t + 4] = v + 2;
                triangles[t + 5] = v + 3;
            }

            Mesh mesh = new Mesh();
            mesh.name = filter.name;
            mesh.MarkDynamic();
            mesh.vertices = vertices;
            mesh.uv = uvs;
            mesh.triangles = triangles;
            filter.sharedMesh = mesh;
            return mesh;
        }

#if UNITY_EDITOR
        // Either side of a joint over which a point blends from one bone to the next, units along the tail.
        private const float JointBlend = 0.12f;

        /// <summary>
        /// Editor-only wiring for the prefab builder, with the rig in its drawn pose: binds the strip's points to the
        /// bones. <paramref name="line"/> is the tail's middle line in the drawn pose, root first, evenly spaced, in the
        /// space the bones' positions are given in; the strip texture spans it whole and the cap texture its first
        /// <paramref name="capSamples"/>, flaring <paramref name="capFlare"/> wider about <paramref name="flareAt"/>
        /// samples in, where the tail leaves the rump.
        /// </summary>
        public void EditorBind(SpriteRenderer hindquarters, Transform[] segments, Vector2[] line, float halfWidth, int sections, MeshFilter stripFilter,
            MeshFilter capFilter, int capSamples, int capSections, float capFlare, float flareAt, SpriteRenderer spadeSprite)
        {
            this.body = hindquarters;
            this.bones = new Transform[segments.Length + 1];
            this.bones[0] = hindquarters.transform;
            Array.Copy(segments, 0, this.bones, 1, segments.Length);
            this.strip = stripFilter;
            this.cap = capFilter;
            this.spade = spadeSprite;

            float length = 0f;
            for (int i = 1; i < line.Length; i++)
            {
                length += (line[i] - line[i - 1]).magnitude;
            }
            float spacing = length / (line.Length - 1);

            // Each bone's joint, as a sample index along the line: the sample nearest its pivot.
            float[] joints = new float[this.bones.Length];
            for (int b = 1; b < this.bones.Length; b++)
            {
                Vector2 pivot = this.bones[b].position;
                int nearest = 0;
                for (int i = 1; i < line.Length; i++)
                {
                    if ((line[i] - pivot).sqrMagnitude < (line[nearest] - pivot).sqrMagnitude) nearest = i;
                }
                joints[b] = nearest;
            }

            float blendSamples = JointBlend / spacing;
            this.stripPoints = new Point[sections + 1];
            for (int i = 0; i <= sections; i++)
            {
                float k = i * (line.Length - 1) / (float)sections;
                this.stripPoints[i] = this.Bind(line, joints, blendSamples, k, halfWidth, k / (line.Length - 1));
            }

            this.capPoints = new Point[capSections + 1];
            for (int i = 0; i <= capSections; i++)
            {
                float k = i * (capSamples - 1) / (float)capSections;
                float flare = 1f + (capFlare * Mathf.Clamp01(1f - (Mathf.Abs(k - flareAt) / 12f)));
                this.capPoints[i] = this.Bind(line, joints, blendSamples, k, halfWidth * flare, k / (capSamples - 1));
            }
        }

        private Point Bind(Vector2[] line, float[] joints, float blendSamples, float k, float halfWidth, float along)
        {
            int k0 = Mathf.Min((int)k, line.Length - 2);
            Vector2 centre = Vector2.Lerp(line[k0], line[k0 + 1], k - k0);

            int owner = 0;
            for (int b = 1; b < joints.Length; b++)
            {
                if (joints[b] <= k) owner = b;
            }

            int parent = owner;
            int child = owner;
            float blend = 0f;
            for (int b = 1; b < joints.Length; b++)
            {
                float from = joints[b] - blendSamples;
                if ((k < from) || (k > joints[b] + blendSamples)) continue;

                parent = b - 1;
                child = b;
                float u = (k - from) / (2f * blendSamples);
                blend = u * u * (3f - (2f * u));
                break;
            }

            return new Point
            {
                parent = parent,
                child = child,
                parentLocal = this.bones[parent].InverseTransformPoint(centre),
                childLocal = this.bones[child].InverseTransformPoint(centre),
                blend = blend,
                halfWidth = halfWidth,
                along = along,
            };
        }
#endif
    }
}
