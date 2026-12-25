using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The silhouette Doctor Harley's wind-up aura glows around. It reads the live rig, turns every listed sprite
    /// into a capsule (the sprite's long axis, its half-width as radius), hands the capsules to
    /// <c>Shader_HarleyAura</c> through a <see cref="MaterialPropertyBlock"/>, and cuts its own quad down to the rig's
    /// bounds so the shader only runs where there is something to draw.
    /// <para>
    /// This is a leaf renderer, not the effect's driver: <c>HarleyElectricFx</c> decides when the aura is up and calls
    /// <see cref="Refresh"/> from <c>LateUpdate</c> while it is, and <see cref="Hide"/> when it is not. It must sit
    /// directly under the rig's root. A sprite drops out of the silhouette when it is disabled, destroyed, or no
    /// longer under that root (a severed limb is reparented to the scene and flies off). Refreshing allocates nothing.
    /// The quad's own transform is the only transform written, and it belongs to no rigidbody.
    /// </para>
    /// <para>
    /// <see cref="TryGetEdgePoint"/> is independent of the drawing: it reads the rig as it is at the moment of the
    /// call, whether or not the aura is shown or has ever been refreshed.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    [RequireComponent(typeof(MeshRenderer))]
    public sealed class HarleyAuraShape : MonoBehaviour
    {
        /// <summary>The shader's capsule limit.</summary>
        public const int MaxSegments = 32;

        // The shader's noise repeats every 60 s of this clock (every speed in Shader_HarleyAura times 60 is a whole
        // number of noise cells), so wrapping here shows no seam. The driver wraps the bolts' _FxTime the same way.
        private const float FxTimeWrap = 60f;
        private const float MinQuadSize = 0.01f;
        private const float MinScale = 0.0001f;
        // The shader's ragged halo reaches this many times its width (JagMax in Shader_HarleyAura).
        private const float HaloSwingMax = 1.5f;
        private const float DefaultHaloWidth = 0.16f;

        private static readonly int s_segmentEndsId = Shader.PropertyToID("_SegAB");
        private static readonly int s_segmentRadiusId = Shader.PropertyToID("_SegRadius");
        private static readonly int s_segmentCountId = Shader.PropertyToID("_SegCount");
        private static readonly int s_intensityId = Shader.PropertyToID("_Intensity");
        private static readonly int s_progressId = Shader.PropertyToID("_Progress");
        private static readonly int s_seedId = Shader.PropertyToID("_Seed");
        private static readonly int s_fxTimeId = Shader.PropertyToID("_FxTime");
        private static readonly int s_haloWidthId = Shader.PropertyToID("_HaloWidth");

        [Tooltip("The body and coat sprites the aura hugs, up to 32. Wired by the prefab builder.")]
        [SerializeField] private SpriteRenderer[] sources = new SpriteRenderer[0];

        [Tooltip("Any number that differs between Harleys, so two auras do not crawl in step.")]
        [SerializeField] private float seed;

        [Tooltip("Per source, the capsule fitted to its drawn pixels in the sprite's own frame: (start x, start y, end x, end y). Wired by the prefab builder; a source without one uses its sprite's box.")]
        [SerializeField] private Vector4[] capsules = new Vector4[0];

        [Tooltip("Per source, the fitted capsule's radius in the sprite's own frame.")]
        [SerializeField] private float[] capsuleRadii = new float[0];

        [Tooltip("The halo's width against the material's, so a bigger rig glows as wide in proportion (HarleySettings.bodyScale).")]
        [Min(0.01f)] [SerializeField] private float haloScale = 1f;

        private MeshRenderer _renderer;
        private MaterialPropertyBlock _block;
        private Transform _rigRoot;
        private Vector4[] _ends;
        private float[] _radii;
        private Vector3[] _localStart;
        private Vector3[] _localEnd;
        private Vector3[] _localRadiusAxis;
        private float _reach;
        private float _haloWidth;
        private int _sourceCount;
        private int _count;
        private bool _isReady;

        /// <summary>True while the quad is drawing.</summary>
        public bool IsShown => this._renderer && this._renderer.enabled;

        /// <summary>How many capsules the last <see cref="Refresh"/> found alive.</summary>
        public int SegmentCount => this._count;

        private void Awake()
        {
            this.Prepare();
            this._renderer.enabled = false;
        }

        private void OnDisable()
        {
            if (this._isReady) this._renderer.enabled = false;
        }

        /// <summary>
        /// Rebuilds the capsules from the rig's current pose, sizes the quad to them and draws the aura.
        /// </summary>
        /// <param name="intensity">Overall brightness, 0 to 2.</param>
        /// <param name="progress">How far the wind-up has come, 0 to 1.</param>
        public void Refresh(float intensity, float progress)
        {
            this.Prepare();

            Vector2 min = new Vector2(float.MaxValue, float.MaxValue);
            Vector2 max = new Vector2(float.MinValue, float.MinValue);
            int count = 0;
            for (int i = 0; i < this._sourceCount; i++)
            {
                if (!this.TryGetCapsule(i, out Vector2 start, out Vector2 end, out float radius)) continue;

                this._ends[count] = new Vector4(start.x, start.y, end.x, end.y);
                this._radii[count] = radius;
                min = Vector2.Min(min, Vector2.Min(start, end) - new Vector2(radius, radius));
                max = Vector2.Max(max, Vector2.Max(start, end) + new Vector2(radius, radius));
                count++;
            }

            this._count = count;
            if (count == 0)
            {
                this.Hide();
                return;
            }

            this.PlaceQuad(min - new Vector2(this._reach, this._reach), max + new Vector2(this._reach, this._reach));
            this._block.SetVectorArray(s_segmentEndsId, this._ends);
            this._block.SetFloatArray(s_segmentRadiusId, this._radii);
            this._block.SetFloat(s_segmentCountId, count);
            this._block.SetFloat(s_intensityId, intensity);
            this._block.SetFloat(s_progressId, progress);
            this._block.SetFloat(s_seedId, this.seed);
            this._block.SetFloat(s_fxTimeId, Time.time % FxTimeWrap);
            this._block.SetFloat(s_haloWidthId, this._haloWidth);
            this._renderer.SetPropertyBlock(this._block);
            if (!this._renderer.enabled) this._renderer.enabled = true;
        }

        /// <summary>Stops drawing; the quad costs nothing while hidden.</summary>
        public void Hide()
        {
            if (this._isReady && this._renderer.enabled) this._renderer.enabled = false;
        }

        /// <summary>
        /// A point on the silhouette's edge as the rig stands right now, for sparks that start on the frame. It does
        /// not depend on <see cref="Refresh"/> and works while the aura is hidden. Takes three numbers in 0 to 1 from
        /// the caller's seeded random, so the choice stays reproducible. Cost: one pass over at most 32 sources.
        /// </summary>
        /// <param name="pick">Chooses the capsule among those alive.</param>
        /// <param name="along">Where on that capsule's axis.</param>
        /// <param name="side">Below 0.5 the left edge of the capsule, otherwise the right edge.</param>
        /// <param name="point">The world position, when the result is true.</param>
        /// <returns>False when no capsule is alive.</returns>
        public bool TryGetEdgePoint(float pick, float along, float side, out Vector2 point)
        {
            point = default(Vector2);
            this.Prepare();

            int alive = 0;
            for (int i = 0; i < this._sourceCount; i++)
            {
                if (this.IsAlive(i)) alive++;
            }

            if (alive == 0) return false;

            int target = Mathf.Min((int)(Mathf.Clamp01(pick) * alive), alive - 1);
            for (int i = 0; i < this._sourceCount; i++)
            {
                if (!this.IsAlive(i)) continue;

                if (target-- > 0) continue;

                this.TryGetCapsule(i, out Vector2 start, out Vector2 end, out float radius);
                Vector2 axis = end - start;
                Vector2 normal = (axis.sqrMagnitude > MinScale) ? new Vector2(-axis.y, axis.x).normalized : Vector2.up;
                float sign = (side < 0.5f) ? -1f : 1f;
                point = start + (axis * Mathf.Clamp01(along)) + (normal * (radius * sign));
                return true;
            }

            return false;
        }

        private void Prepare()
        {
            if (this._isReady) return;

            this._renderer = this.GetComponent<MeshRenderer>();
            this._rigRoot = this.transform.parent;
            this._block = new MaterialPropertyBlock();
            this._ends = new Vector4[MaxSegments];
            this._radii = new float[MaxSegments];
            this._sourceCount = Mathf.Min(this.sources.Length, MaxSegments);
            this._localStart = new Vector3[this._sourceCount];
            this._localEnd = new Vector3[this._sourceCount];
            this._localRadiusAxis = new Vector3[this._sourceCount];
            for (int i = 0; i < this._sourceCount; i++)
            {
                this.BuildCapsule(i);
            }

            Material material = this._renderer.sharedMaterial;
            float haloWidth = (material && material.HasProperty(s_haloWidthId)) ? material.GetFloat(s_haloWidthId) : DefaultHaloWidth;
            this._haloWidth = haloWidth * this.haloScale;
            this._reach = this._haloWidth * HaloSwingMax;
            this._isReady = true;
        }

        // Still part of the rig and drawing: not destroyed, not hidden, and not reparented away (a severed limb).
        private bool IsAlive(int index)
        {
            SpriteRenderer source = this.sources[index];
            if (!source || !source.enabled || !source.gameObject.activeInHierarchy) return false;

            return !this._rigRoot || source.transform.IsChildOf(this._rigRoot);
        }

        private bool TryGetCapsule(int index, out Vector2 start, out Vector2 end, out float radius)
        {
            start = default(Vector2);
            end = default(Vector2);
            radius = 0f;
            if (!this.IsAlive(index)) return false;

            Transform place = this.sources[index].transform;
            start = place.TransformPoint(this._localStart[index]);
            end = place.TransformPoint(this._localEnd[index]);
            radius = place.TransformVector(this._localRadiusAxis[index]).magnitude;
            return true;
        }

        // The capsule the builder fitted to the sprite's drawn pixels when there is one; else the sprite's long axis
        // through its centre, shortened by the radius at each end so the capsule's caps stay inside the sprite's box.
        // Local to the sprite, so a mirrored or squashed piece still follows its renderer.
        private void BuildCapsule(int index)
        {
            SpriteRenderer source = this.sources[index];
            if (!source || !source.sprite) return;

            if ((index < this.capsules.Length) && (index < this.capsuleRadii.Length) && (this.capsuleRadii[index] > 0f))
            {
                Vector4 fitted = this.capsules[index];
                Vector2 start = new Vector2(fitted.x, fitted.y);
                Vector2 end = new Vector2(fitted.z, fitted.w);
                Vector2 line = end - start;
                Vector2 normal = (line.sqrMagnitude > MinScale) ? new Vector2(-line.y, line.x).normalized : Vector2.right;
                this._localStart[index] = start;
                this._localEnd[index] = end;
                this._localRadiusAxis[index] = normal * this.capsuleRadii[index];
                return;
            }

            Bounds bounds = source.sprite.bounds;
            Vector3 centre = bounds.center;
            Vector3 extents = bounds.extents;
            bool isTall = extents.y >= extents.x;
            float longHalf = isTall ? extents.y : extents.x;
            float shortHalf = isTall ? extents.x : extents.y;
            Vector3 axis = isTall ? Vector3.up : Vector3.right;
            Vector3 across = isTall ? Vector3.right : Vector3.up;
            float reach = Mathf.Max(longHalf - shortHalf, 0f);
            this._localStart[index] = centre - (axis * reach);
            this._localEnd[index] = centre + (axis * reach);
            this._localRadiusAxis[index] = across * shortHalf;
        }

        // The quad is unit-sized, so its lossy scale is its world size; the parent's scale is divided out.
        private void PlaceQuad(Vector2 min, Vector2 max)
        {
            Vector2 size = Vector2.Max(max - min, new Vector2(MinQuadSize, MinQuadSize));
            Vector2 centre = (min + max) * 0.5f;
            Transform quad = this.transform;
            Transform parent = quad.parent;
            Vector3 parentScale = parent ? parent.lossyScale : Vector3.one;
            quad.SetPositionAndRotation(new Vector3(centre.x, centre.y, quad.position.z), Quaternion.identity);
            quad.localScale = new Vector3(
                size.x / Mathf.Max(Mathf.Abs(parentScale.x), MinScale),
                size.y / Mathf.Max(Mathf.Abs(parentScale.y), MinScale),
                1f);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder: the sprites the aura hugs.</summary>
        public void EditorConfigure(SpriteRenderer[] pieces, float auraSeed, Vector4[] fittedCapsules, float[] fittedRadii, float halo)
        {
            this.sources = pieces;
            this.seed = auraSeed;
            this.capsules = fittedCapsules;
            this.capsuleRadii = fittedRadii;
            this.haloScale = halo;
            this._isReady = false;
        }
#endif
    }
}
