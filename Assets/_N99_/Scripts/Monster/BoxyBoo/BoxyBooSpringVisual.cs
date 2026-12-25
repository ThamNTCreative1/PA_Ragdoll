using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Draws a limb's spring: a line from the limb's own origin inside the box through the segments, smoothed with
    /// Chaikin's corner cutting (the reference's BoxyBooSpringVisual) and resampled evenly by arc length. The coil itself
    /// is the Sandbox/BoxyBoo/Coil shader, a helix drawn as the GD's art draws it; this sets its turn count, the strip's
    /// length to width and how far the limb is stretched (the wire reddens toward its tear). Once the limb is torn the
    /// line starts at its first segment; it always ends at the tip's anchor. It fades with the tip's sprite as the torn
    /// limb fades away.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class BoxyBooSpringVisual : MonoBehaviour
    {
        private const float MinLength = 0.0001f;

        private static readonly int s_aspectId = Shader.PropertyToID("_Aspect");
        private static readonly int s_coilsId = Shader.PropertyToID("_Coils");
        private static readonly int s_stretchId = Shader.PropertyToID("_Stretch");

        [SerializeField] private BoxyBooLimb limb;
        [SerializeField] private LineRenderer line;

        [Tooltip("Points per segment of the line: more draws a smoother arc.")]
        [Min(1)] [SerializeField] private int lineSmoothing = 6;

        [Tooltip("Chaikin passes: 0 keeps the corners, more rounds them.")]
        [Range(0, 4)] [SerializeField] private int chaikinIterations = 2;

        [Tooltip("Where the drawn spring meets the tip (an ankle, a wrist, the back of the head), the tip's frame.")]
        [SerializeField] private Vector2 tipAnchor;

        [Tooltip("Turns of the coil at rest; a stretch spreads them.")]
        [Min(0.5f)] [SerializeField] private float coils = 12f;

        private readonly List<Vector3> _smoothA = new List<Vector3>();
        private readonly List<Vector3> _smoothB = new List<Vector3>();
        private MaterialPropertyBlock _properties;
        private Vector3[] _controls;
        private Vector3[] _resampled;
        private SpriteRenderer _tipSprite;
        private Color _startColor;
        private Color _endColor;
        private bool _isCaptured;

        private void LateUpdate()
        {
            this.Refresh();
        }

        /// <summary>Redraws the line from the limb's current segments.</summary>
        public void Refresh()
        {
            if (!this.line || !this.limb || !this.limb.Tip) return;

            this.CaptureOnce();
            int count = this.limb.SegmentCount;
            if ((this._controls == null) || (this._controls.Length != count + 1)) this._controls = new Vector3[count + 1];
            for (int i = 0; i < count; i++)
            {
                Rigidbody2D segment = this.limb.Segment(i);
                if (!segment) return;
                this._controls[i + 1] = segment.transform.position;
            }
            this._controls[count] = this.limb.Tip.transform.TransformPoint(this.tipAnchor);
            // The reference draws from the limb's own origin, inside the box, rather than from its attach point.
            this._controls[0] = this.limb.IsTorn ? this._controls[1] : this.transform.position;

            List<Vector3> path = this.SmoothChaikin(this._controls);
            int points = (count * Mathf.Max(1, this.lineSmoothing)) + 1;
            if (this.line.positionCount != points) this.line.positionCount = points;
            if ((this._resampled == null) || (this._resampled.Length != points)) this._resampled = new Vector3[points];
            float length = ResampleByArcLength(this._resampled, path);
            // Luna applies the line transform twice. Keep its visual-only child at the world origin.
            Transform frame = this.line.transform;
            frame.SetPositionAndRotation(Vector3.zero, Quaternion.identity);
            for (int i = 0; i < points; i++)
                this.line.SetPosition(i, frame.InverseTransformPoint(this._resampled[i]));
            this.ApplyProperties(length);
            if (this.limb.IsTorn) this.FadeWithTip();
        }

        private void CaptureOnce()
        {
            if (this._isCaptured) return;
            this._isCaptured = true;
            this.line.useWorldSpace = false;
            this._tipSprite = this.limb.Tip.GetComponent<SpriteRenderer>();
            this._startColor = this.line.startColor;
            this._endColor = this.line.endColor;
        }

        private void ApplyProperties(float length)
        {
            if (this._properties == null) this._properties = new MaterialPropertyBlock();
            this._properties.SetFloat(s_coilsId, this.coils);
            this._properties.SetFloat(s_aspectId, length / Mathf.Max(this.line.startWidth, MinLength));
            this._properties.SetFloat(s_stretchId, Application.isPlaying ? this.limb.Stretch01 : 0f);
            this.line.SetPropertyBlock(this._properties);
        }

        private void FadeWithTip()
        {
            float alpha = this._tipSprite ? this._tipSprite.color.a : 1f;
            Color start = this._startColor;
            Color end = this._endColor;
            start.a *= alpha;
            end.a *= alpha;
            this.line.startColor = start;
            this.line.endColor = end;
        }

        private List<Vector3> SmoothChaikin(Vector3[] controls)
        {
            this._smoothA.Clear();
            this._smoothA.AddRange(controls);
            List<Vector3> source = this._smoothA;
            List<Vector3> destination = this._smoothB;
            for (int iteration = 0; iteration < this.chaikinIterations; iteration++)
            {
                destination.Clear();
                destination.Add(source[0]);
                for (int i = 0; i < source.Count - 1; i++)
                {
                    destination.Add(Vector3.Lerp(source[i], source[i + 1], 0.25f));
                    destination.Add(Vector3.Lerp(source[i], source[i + 1], 0.75f));
                }
                destination.Add(source[source.Count - 1]);
                (source, destination) = (destination, source);
            }
            return source;
        }

        // O(path + points): one walk along the path, placing points at equal arc-length steps.
        private static float ResampleByArcLength(Vector3[] target, List<Vector3> path)
        {
            int pointCount = target.Length;
            float length = 0f;
            for (int i = 0; i < path.Count - 1; i++)
            {
                length += Vector3.Distance(path[i], path[i + 1]);
            }
            if (length <= MinLength)
            {
                for (int i = 0; i < pointCount; i++)
                {
                    target[i] = path[0];
                }
                return length;
            }

            target[0] = path[0];
            int segment = 0;
            float accumulated = 0f;
            float step = length / (pointCount - 1);
            float wanted = step;
            for (int i = 1; i < pointCount - 1; i++, wanted += step)
            {
                while (segment < path.Count - 2)
                {
                    float end = accumulated + Vector3.Distance(path[segment], path[segment + 1]);
                    if (end >= wanted) break;
                    accumulated = end;
                    segment++;
                }

                float distance = Vector3.Distance(path[segment], path[segment + 1]);
                float t = (distance > MinLength) ? Mathf.Clamp01((wanted - accumulated) / distance) : 0f;
                target[i] = Vector3.Lerp(path[segment], path[segment + 1], t);
            }
            target[pointCount - 1] = path[path.Count - 1];
            return length;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(BoxyBooLimb owner, LineRenderer spring, float coils, Vector2 anchor)
        {
            this.tipAnchor = anchor;
            this.limb = owner;
            this.line = spring;
            this.coils = coils;
        }
#endif
    }
}
