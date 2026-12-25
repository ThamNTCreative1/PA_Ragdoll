using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Doctor Harley's Pulse as pictures: the floor ring and the charge shell around his chest. It owns two quads, the
    /// far half and the near half, that share <c>Shader_HarleyPulse</c> and differ in the <c>_Half</c> value of their
    /// <see cref="MaterialPropertyBlock"/>. The far half sorts behind every character, so behind Harley and his victims;
    /// the near half sorts in front of them. That is why both quads are world effects: a renderer inside Harley's
    /// sorting group could only pass Harley, never the victims standing in the ring.
    /// <para>
    /// This is a leaf renderer, not the move's driver: <c>HarleyElectricFx</c> calls <see cref="Show"/> every
    /// <c>LateUpdate</c> while the Pulse is active, passing the ring's current radius (the same number the damage uses,
    /// so the picture matches the hits), and <see cref="Hide"/> when it ends. It must sit under a container at the
    /// world origin with unit scale, because it places its quads in world coordinates. Showing allocates nothing.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class HarleyPulseShape : MonoBehaviour
    {
        /// <summary>The floor's perspective squash: the ring's height over its width.</summary>
        public const float FloorSquash = 0.24f;

        private const float EdgeMargin = 0.35f;
        private const float WallMargin = 0.3f;
        private const float MinRadius = 0.05f;
        private const float WallHeight = 0.6f;
        private const float BaseIntensity = 1f;
        private const float SpinRadians = 2.5f;
        private const float FxTimeWrap = 60f;

        private static readonly int s_centreId = Shader.PropertyToID("_Centre");
        private static readonly int s_progressId = Shader.PropertyToID("_Progress");
        private static readonly int s_halfId = Shader.PropertyToID("_Half");
        private static readonly int s_intensityId = Shader.PropertyToID("_Intensity");
        private static readonly int s_squashId = Shader.PropertyToID("_Squash");
        private static readonly int s_spinId = Shader.PropertyToID("_Spin");
        private static readonly int s_seedId = Shader.PropertyToID("_Seed");
        private static readonly int s_wallHeightId = Shader.PropertyToID("_WallHeight");
        private static readonly int s_fxTimeId = Shader.PropertyToID("_FxTime");

        [Tooltip("The half behind every character. Sorts below the first character band.")]
        [SerializeField] private MeshRenderer farHalf;

        [Tooltip("The half in front of every character. Sorts above them.")]
        [SerializeField] private MeshRenderer nearHalf;

        [Tooltip("Any number that differs between Harleys, so two cast rings do not crack the same way.")]
        [SerializeField] private float seed;

        private MaterialPropertyBlock _block;

        /// <summary>True while the quads are drawing.</summary>
        public bool IsShown => this.farHalf && this.farHalf.enabled;

        private void Awake()
        {
            this._block = new MaterialPropertyBlock();
            this.SetEnabled(false);
        }

        private void OnDisable()
        {
            this.SetEnabled(false);
        }

        /// <summary>
        /// Draws the ring and the shell for this frame. Call it every frame while the Pulse is active; it is cheap and
        /// repositions the quads each time, so a Harley that moves or is shoved keeps the ring on his feet.
        /// </summary>
        /// <param name="floorPoint">The floor under Harley's chest: his x, and the ground's y there.</param>
        /// <param name="chestHeight">How far above <paramref name="floorPoint"/> the chest is, where the shell is centred.</param>
        /// <param name="radius">The ring's and the shell's current radius in units; 0 up to the hit radius.</param>
        /// <param name="life">Fade clock, 0 at the start and 1 when everything has faded out; it also turns the meridians.</param>
        public void Show(Vector2 floorPoint, float chestHeight, float radius, float life)
        {
            if (!this.farHalf || !this.nearHalf) return;

            if ((radius < MinRadius) || (life >= 1f))
            {
                this.Hide();
                return;
            }

            this.Place(this.farHalf.transform, floorPoint, chestHeight, radius);
            this.Place(this.nearHalf.transform, floorPoint, chestHeight, radius);
            if (this._block == null) this._block = new MaterialPropertyBlock();
            this._block.SetVector(s_centreId, new Vector4(floorPoint.x, floorPoint.y, chestHeight, radius));
            this._block.SetFloat(s_progressId, life);
            this._block.SetFloat(s_intensityId, BaseIntensity);
            this._block.SetFloat(s_squashId, FloorSquash);
            this._block.SetFloat(s_spinId, this.seed + (life * SpinRadians));
            this._block.SetFloat(s_seedId, this.seed);
            this._block.SetFloat(s_wallHeightId, WallHeight);
            this._block.SetFloat(s_fxTimeId, Time.time % FxTimeWrap);
            this.Apply(this.farHalf, 0f);
            this.Apply(this.nearHalf, 1f);
            this.SetEnabled(true);
        }

        /// <summary>Stops drawing; both quads cost nothing while hidden.</summary>
        public void Hide()
        {
            this.SetEnabled(false);
        }

        private void Apply(MeshRenderer target, float half)
        {
            this._block.SetFloat(s_halfId, half);
            target.SetPropertyBlock(this._block);
        }

        private void SetEnabled(bool isOn)
        {
            if (this.farHalf && (this.farHalf.enabled != isOn)) this.farHalf.enabled = isOn;
            if (this.nearHalf && (this.nearHalf.enabled != isOn)) this.nearHalf.enabled = isOn;
        }

        // One rectangle for both halves, so they meet exactly. It holds the ring, its wall and the whole sphere; the
        // sphere reaches below the floor when the radius is bigger than the chest's height.
        private void Place(Transform quad, Vector2 floorPoint, float chestHeight, float radius)
        {
            float bottom = Mathf.Min(-((FloorSquash * radius) + WallMargin), chestHeight - radius - WallMargin);
            float top = Mathf.Max(chestHeight + radius + WallMargin, WallHeight + WallMargin);
            float halfWidth = radius + EdgeMargin;
            Vector2 centre = floorPoint + new Vector2(0f, (top + bottom) * 0.5f);
            quad.SetPositionAndRotation(new Vector3(centre.x, centre.y, 0f), Quaternion.identity);
            quad.localScale = new Vector3(halfWidth * 2f, top - bottom, 1f);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(MeshRenderer far, MeshRenderer near, float pulseSeed)
        {
            this.farHalf = far;
            this.nearHalf = near;
            this.seed = pulseSeed;
        }
#endif
    }
}
