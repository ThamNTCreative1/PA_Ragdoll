using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

namespace MelonAd
{
    // Project the solid model into the overlay canvas and shade its visible faces.
    public class BombModelGraphic : MaskableGraphic
    {
        struct Triangle
        {
            public Vector3 a, b, c;
            public Color tint;
            public float Depth { get { return a.z + b.z + c.z; } }
        }

        readonly List<Triangle> mesh = new List<Triangle>();
        readonly List<Triangle> visible = new List<Triangle>();
        Quaternion rotation;

        public void Bind(BombModel model)
        {
            mesh.Clear();
            foreach (BombModel.Segment s in model.segments)
            {
                Vector3 bottom = s.center - Vector3.up * s.size.y * 0.5f;
                Vector3 top = s.center + Vector3.up * s.size.y * 0.5f;
                for (int i = 0; i < s.sides; i++)
                {
                    Vector3 p = Rim(s, i), q = Rim(s, i + 1);
                    Vector3 a = bottom + p, b = bottom + q;
                    Vector3 c = top + q * s.topRadius, d = top + p * s.topRadius;
                    Add(a, d, c, s.color);
                    Add(a, c, b, s.color);
                    Add(bottom, a, b, s.color);
                    Add(top, c, d, s.color);
                }
            }
            SetTurn(0f);
        }

        static Vector3 Rim(BombModel.Segment s, int index)
        {
            float angle = (index + 0.5f) * Mathf.PI * 2f / s.sides;
            return new Vector3(Mathf.Cos(angle) * s.size.x, 0f, Mathf.Sin(angle) * s.size.z);
        }

        void Add(Vector3 a, Vector3 b, Vector3 c, Color tint)
        {
            mesh.Add(new Triangle { a = a, b = b, c = c, tint = tint });
        }

        public void SetTurn(float t)
        {
            rotation = Quaternion.Euler(18f + 150f * t, 32f + 360f * t, -24f - 270f * t);
            SetVerticesDirty();
        }

        protected override void OnPopulateMesh(VertexHelper vh)
        {
            vh.Clear();
            visible.Clear();
            Vector3 light = new Vector3(-0.4f, 0.65f, -0.65f).normalized;
            foreach (Triangle source in mesh)
            {
                Triangle f = source;
                f.a = rotation * f.a;
                f.b = rotation * f.b;
                f.c = rotation * f.c;
                Vector3 normal = Vector3.Cross(f.b - f.a, f.c - f.a).normalized;
                if (normal.z >= 0f) continue;
                f.tint *= 0.65f + 0.35f * Mathf.Max(0f, Vector3.Dot(normal, light));
                f.tint.a = 1f;
                visible.Add(f);
            }
            visible.Sort((x, y) => y.Depth.CompareTo(x.Depth));
            float scale = rectTransform.rect.width * 0.49f;
            foreach (Triangle f in visible)
            {
                int start = vh.currentVertCount;
                vh.AddVert((Vector2)f.a * scale, f.tint, Vector2.zero);
                vh.AddVert((Vector2)f.b * scale, f.tint, Vector2.zero);
                vh.AddVert((Vector2)f.c * scale, f.tint, Vector2.zero);
                vh.AddTriangle(start, start + 1, start + 2);
            }
        }
    }
}
