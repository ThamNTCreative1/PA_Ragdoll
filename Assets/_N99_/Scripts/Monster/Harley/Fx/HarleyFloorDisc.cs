using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// A floor effect of Doctor Harley's electric attacks as pictures: a ring spreading over the floor in perspective, with
    /// its wall, its decal and its cracks, plus an independent lit and/or scorched spot. It owns two quads, the far half
    /// and the near half, that share <c>Shader_HarleyPulse</c> (with its shell switched off) and differ in the <c>_Half</c>
    /// value of their <see cref="MaterialPropertyBlock"/>. The far half sorts behind every character, so behind Harley and
    /// his victims; the near half sorts in front of them, which is why both are world effects.
    /// <para>
    /// This is a leaf renderer, not a move's driver: <see cref="HarleySkyStrike"/>
    /// calls <see cref="Show"/> every frame with the numbers their own clocks produce. It places its quads in world
    /// coordinates, so it must sit under a container at the world origin with unit scale. Showing allocates nothing.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class HarleyFloorDisc : MonoBehaviour
    {
        private const float EdgeMargin = 0.35f;
        private const float WallMargin = 0.3f;
        private const float MinRadius = 0.05f;
        private const float ScorchReach = 1.5f;
        private const float FadedGain = 0.002f;
        private const float FxTimeWrap = 60f;

        private static readonly int s_centreId = Shader.PropertyToID("_Centre");
        private static readonly int s_progressId = Shader.PropertyToID("_Progress");
        private static readonly int s_halfId = Shader.PropertyToID("_Half");
        private static readonly int s_intensityId = Shader.PropertyToID("_Intensity");
        private static readonly int s_squashId = Shader.PropertyToID("_Squash");
        private static readonly int s_seedId = Shader.PropertyToID("_Seed");
        private static readonly int s_wallHeightId = Shader.PropertyToID("_WallHeight");
        private static readonly int s_decalGainId = Shader.PropertyToID("_DecalGain");
        private static readonly int s_crackGainId = Shader.PropertyToID("_CrackGain");
        private static readonly int s_spotId = Shader.PropertyToID("_Spot");
        private static readonly int s_fxTimeId = Shader.PropertyToID("_FxTime");

        [Tooltip("The half behind every character. Sorts below the first character band.")]
        [SerializeField] private MeshRenderer farHalf;

        [Tooltip("The half in front of every character. Sorts above them.")]
        [SerializeField] private MeshRenderer nearHalf;

        [Tooltip("Any number that differs between floor effects, so two do not crack the same way.")]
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
        /// Draws the effect for this frame, and repositions the quads to fit it. Call it every frame while the effect
        /// lives. It hides itself when the ring has faded and the spot has no lit or scorch left.
        /// </summary>
        public void Show(HarleyFloorFrame frame)
        {
            if (!this.farHalf || !this.nearHalf) return;

            bool hasRing = (frame.Radius >= MinRadius) && (frame.Life < 1f);
            bool hasSpot = (frame.SpotRadius >= MinRadius) && ((frame.SpotLit > FadedGain) || (frame.SpotScorch > FadedGain));
            if (!hasRing && !hasSpot)
            {
                this.Hide();
                return;
            }

            float ringRadius = hasRing ? frame.Radius : MinRadius;
            float reach = Mathf.Max(ringRadius, hasSpot ? frame.SpotRadius * ScorchReach : 0f);
            this.Place(this.farHalf.transform, frame.Centre, reach, frame.WallHeight);
            this.Place(this.nearHalf.transform, frame.Centre, reach, frame.WallHeight);
            if (this._block == null) this._block = new MaterialPropertyBlock();
            this._block.SetVector(s_centreId, new Vector4(frame.Centre.x, frame.Centre.y, 0f, ringRadius));
            this._block.SetFloat(s_progressId, hasRing ? frame.Life : 1f);
            this._block.SetFloat(s_intensityId, frame.Intensity);
            this._block.SetFloat(s_squashId, HarleyPulseShape.FloorSquash);
            this._block.SetFloat(s_seedId, this.seed);
            this._block.SetFloat(s_wallHeightId, frame.WallHeight);
            this._block.SetFloat(s_decalGainId, frame.DecalGain);
            this._block.SetFloat(s_crackGainId, frame.CrackGain);
            this._block.SetVector(s_spotId, new Vector4(hasSpot ? frame.SpotRadius : 0f, frame.SpotLit, frame.SpotScorch, hasRing ? frame.InnerShare : 0f));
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

        // One rectangle for both halves, so they meet exactly: the whole ellipse and, above its far rim, the wall.
        private void Place(Transform quad, Vector2 floorPoint, float reach, float wallHeight)
        {
            float bottom = -((HarleyPulseShape.FloorSquash * reach) + WallMargin);
            float top = (HarleyPulseShape.FloorSquash * reach) + wallHeight + WallMargin;
            float halfWidth = reach + EdgeMargin;
            Vector2 centre = floorPoint + new Vector2(0f, (top + bottom) * 0.5f);
            quad.SetPositionAndRotation(new Vector3(centre.x, centre.y, 0f), Quaternion.identity);
            quad.localScale = new Vector3(halfWidth * 2f, top - bottom, 1f);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(MeshRenderer far, MeshRenderer near, float floorSeed)
        {
            this.farHalf = far;
            this.nearHalf = near;
            this.seed = floorSeed;
        }
#endif
    }
}
