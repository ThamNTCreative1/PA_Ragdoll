using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Doctor Harley's Sky Strike as pictures. <see cref="Mark"/> lays the warning zone where the target stood: a lit disc
    /// on the floor, a wall of light that rises from its rim and an inner ring that closes on its centre as the countdown
    /// runs, and a storm vortex (a tilted disc of turning violet arcs) building at the top of the frame. <see cref="Strike"/>
    /// brings the beam down: heavy bolts with side branches inside a volumetric column from the top of the frame to the
    /// zone, a flare at its foot, a big floor ring wave with cracks, and a scorch that stays on the floor for 1.2 s.
    /// <para>
    /// This is a leaf, not the move's driver. <c>HarleyElectricFx</c> calls <see cref="Mark"/> on the <c>ZoneMarked</c> cue
    /// and <see cref="Strike"/> on the <c>Strike</c> cue, <see cref="Tick"/> every frame, and <see cref="Hide"/> to clear it
    /// at once (a <c>Fizzle</c>, a reset). The zone is fixed where it was marked. It draws through one
    /// <see cref="HarleyFloorDisc"/> (two draws) and one analytic column quad: three draws at most. Everything is
    /// world-space, so this must sit under a container at the world origin with unit scale. Updating allocates nothing.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class HarleySkyStrike : MonoBehaviour
    {
        private enum Stage
        {
            Idle,
            Warning,
            Striking,
        }

        private const float FxTimeWrap = 60f;
        private const float EdgeSlack = 0.5f;

        // Warning: how the wall rises, how bright the lit disc gets, when the inner ring appears and where it ends.
        private const float WarningWallFrom = 0.05f;
        private const float WarningWallTo = 0.9f;
        private const float WarningDecalGain = 1.6f;
        private const float WarningLitFrom = 0.25f;
        private const float WarningLitTo = 0.7f;
        private const float WarningIntensityFrom = 0.7f;
        private const float WarningIntensityTo = 1.2f;
        private const float InnerRingStart = 0.15f;
        private const float InnerRingFrom = 0.95f;
        private const float InnerRingTo = 0.1f;
        private const float VortexRiseShare = 0.4f;
        private const float VortexSpinSpeed = 2.2f;
        private const float VortexRadius = 1.3f;
        private const float VortexBelowTop = 1.0f;
        private const float VortexMargin = 0.3f;
        private const float VortexQuadDepth = 0.2f;

        // Strike: the beam, the ring wave and the scorch.
        private const float ColumnShare = 0.5f;
        private const float ColumnDescendSeconds = 0.06f;
        private const float ColumnHoldSeconds = 0.15f;
        private const float ColumnSeconds = 0.45f;
        private const float ColumnFlashSeconds = 0.12f;
        private const float ColumnFlashIntensity = 1.6f;
        private const float ColumnStrands = 4f;
        private const float ColumnBranchGain = 1f;
        private const float ColumnBranchReach = 1.4f;
        private const float ColumnBodyGain = 1.4f;
        private const float ColumnFootDepth = 0.45f;
        private const float WaveSeconds = 0.45f;
        private const float WaveGrowSeconds = 0.4f;
        private const float WaveRadius = 2.6f;
        private const float WaveWallHeight = 0.7f;
        private const float WaveLitGain = 0.9f;
        private const float WaveLitSeconds = 0.3f;
        private const float VortexFadeSeconds = 0.25f;
        private const float ScorchSeconds = 1.2f;
        private const float ScorchRiseSeconds = 0.06f;
        private const float ScorchFadeSeconds = 0.5f;
        private const float FloorSeed = 5.3f;

        private static readonly int s_intensityId = Shader.PropertyToID("_Intensity");
        private static readonly int s_progressId = Shader.PropertyToID("_Progress");
        private static readonly int s_seedId = Shader.PropertyToID("_Seed");
        private static readonly int s_fxTimeId = Shader.PropertyToID("_FxTime");
        private static readonly int s_squashId = Shader.PropertyToID("_Squash");
        private static readonly int s_baseId = Shader.PropertyToID("_Base");
        private static readonly int s_reachId = Shader.PropertyToID("_Reach");
        private static readonly int s_partsId = Shader.PropertyToID("_Parts");
        private static readonly int s_vortexId = Shader.PropertyToID("_Vortex");

        [Tooltip("The warning zone, the ring wave and the scorch on the floor.")]
        [SerializeField] private HarleyFloorDisc floor;

        [Tooltip("The column quad, on the column material: the vortex, then the beam.")]
        [SerializeField] private MeshRenderer column;

        [Tooltip("Any number that differs between Harleys, so two strikes do not flicker in step.")]
        [SerializeField] private float seed;

        private MaterialPropertyBlock _block;
        private Stage _stage;
        private Vector2 _zone;
        private float _radius;
        private float _warningSeconds;
        private float _topY;
        private float _age;
        private float _spin;

        /// <summary>True from <see cref="Mark"/> until the scorch has faded or <see cref="Hide"/>.</summary>
        public bool IsShown => this._stage != Stage.Idle;

        /// <summary>True from <see cref="Strike"/> until everything has played out.</summary>
        public bool IsStriking => this._stage == Stage.Striking;

        private void Awake()
        {
            this._block = new MaterialPropertyBlock();
            this.HideRenderers();
        }

        private void OnDisable()
        {
            this.Hide();
        }

        /// <summary>
        /// Marks the zone: <paramref name="zoneCentre"/> is the floor point where the target stood and
        /// <paramref name="radius"/> the zone's radius (the number the strike's damage uses); the warning runs for
        /// <paramref name="warningSeconds"/>. <paramref name="topY"/> is the world y of the top edge of the screen, where
        /// the vortex hangs and the bolts start.
        /// </summary>
        public void Mark(Vector2 zoneCentre, float radius, float warningSeconds, float topY)
        {
            this._stage = Stage.Warning;
            this._zone = zoneCentre;
            this._radius = radius;
            this._warningSeconds = Mathf.Max(warningSeconds, 0.05f);
            this._topY = topY;
            this._age = 0f;
            this._spin = 0f;
            this.Draw();
        }

        /// <summary>The beam comes down on the marked zone. Without a <see cref="Mark"/> it does nothing.</summary>
        public void Strike()
        {
            if (this._stage != Stage.Warning) return;

            this._stage = Stage.Striking;
            this._age = 0f;
            this.Draw();
        }

        /// <summary>Advances the clock and redraws. Cheap when idle; call it every frame.</summary>
        public void Tick(float dt)
        {
            if (this._stage == Stage.Idle) return;

            this._age += dt;
            this._spin += dt * VortexSpinSpeed;
            if ((this._stage == Stage.Striking) && (this._age >= ScorchSeconds))
            {
                this.Hide();
                return;
            }

            this.Draw();
        }

        /// <summary>Clears everything at once: no zone, no vortex, no beam, no scorch.</summary>
        public void Hide()
        {
            this._stage = Stage.Idle;
            this.HideRenderers();
        }

        // ---- Frame --------------------------------------------------------------------------------------------------

        private void Draw()
        {
            if (this._stage == Stage.Warning)
            {
                float share = Mathf.Clamp01(this._age / this._warningSeconds);
                this.DrawWarningFloor(share);
                this.DrawVortex(share);
            }
            else
            {
                this.DrawStrikeFloor();
                this.DrawBeam();
            }
        }

        private void DrawWarningFloor(float share)
        {
            if (!this.floor) return;

            float innerShare = (share < InnerRingStart)
                ? 0f
                : Mathf.Lerp(InnerRingFrom, InnerRingTo, (share - InnerRingStart) / (1f - InnerRingStart));
            HarleyFloorFrame frame = new HarleyFloorFrame()
            {
                Centre = this._zone,
                Radius = this._radius,
                Life = 0f,
                WallHeight = Mathf.Lerp(WarningWallFrom, WarningWallTo, share * share),
                DecalGain = WarningDecalGain,
                CrackGain = 0f,
                SpotRadius = this._radius,
                SpotLit = Mathf.Lerp(WarningLitFrom, WarningLitTo, share),
                SpotScorch = 0f,
                InnerShare = innerShare,
                Intensity = Mathf.Lerp(WarningIntensityFrom, WarningIntensityTo, share),
            };
            this.floor.Show(frame);
        }

        // The vortex builds up over the first part of the countdown and then turns until the strike.
        private void DrawVortex(float share)
        {
            if (!this.column) return;

            float gain = Mathf.SmoothStep(0f, 1f, Mathf.Clamp01(share / VortexRiseShare));
            this.PlaceVortexQuad();
            this.SetColumnBlock(false, 0f, 0f, gain, 1f);
        }

        private void DrawStrikeFloor()
        {
            if (!this.floor) return;

            float age = this._age;
            float waveLife = Mathf.Clamp01(age / WaveSeconds);
            float grow = Mathf.Clamp01(age / WaveGrowSeconds);
            float lit = Mathf.Clamp01(1f - (age / WaveLitSeconds));
            HarleyFloorFrame frame = new HarleyFloorFrame()
            {
                Centre = this._zone,
                Radius = Mathf.Lerp(this._radius, WaveRadius, EaseOut(grow)),
                Life = waveLife,
                WallHeight = WaveWallHeight,
                DecalGain = 1f,
                CrackGain = 1f,
                SpotRadius = this._radius,
                SpotLit = WaveLitGain * lit,
                SpotScorch = ScorchGain(age),
                InnerShare = 0f,
                Intensity = 1f,
            };
            this.floor.Show(frame);
        }

        private void DrawBeam()
        {
            if (!this.column) return;

            float age = this._age;
            float fade = Mathf.Clamp01((age - ColumnHoldSeconds) / (ColumnSeconds - ColumnHoldSeconds));
            float vortexGain = Mathf.Clamp01(1f - (age / VortexFadeSeconds));
            if ((age >= ColumnSeconds) && (vortexGain <= 0f))
            {
                if (this.column.enabled) this.column.enabled = false;
                return;
            }

            if (age >= ColumnSeconds)
            {
                // Only the vortex is left, fading: shrink the quad back to it.
                this.PlaceVortexQuad();
                this.SetColumnBlock(false, 0f, 0f, vortexGain, 1f);
                return;
            }

            float descend = Mathf.Clamp01(age / ColumnDescendSeconds);
            float flash = 1f + ((ColumnFlashIntensity - 1f) * Mathf.Clamp01(1f - (age / ColumnFlashSeconds)));
            float columnRadius = this._radius * ColumnShare;
            float halfWidth = columnRadius + ColumnBranchReach + 0.3f;
            float bottom = -ColumnFootDepth;
            float top = (this._topY - this._zone.y) + EdgeSlack;
            Transform quad = this.column.transform;
            quad.SetPositionAndRotation(new Vector3(this._zone.x, this._zone.y + ((top + bottom) * 0.5f), 0f), Quaternion.identity);
            quad.localScale = new Vector3(halfWidth * 2f, top - bottom, 1f);
            this.SetColumnBlock(true, descend, fade, vortexGain, flash);
        }

        // The vortex's own small rectangle: during the warning nothing else is drawn, so nothing else is paid for.
        private void PlaceVortexQuad()
        {
            float centreY = this._topY - VortexBelowTop;
            float halfWidth = VortexRadius + VortexMargin;
            float halfHeight = (VortexRadius * 0.5f) + VortexQuadDepth;
            Transform quad = this.column.transform;
            quad.SetPositionAndRotation(new Vector3(this._zone.x, centreY, 0f), Quaternion.identity);
            quad.localScale = new Vector3(halfWidth * 2f, halfHeight * 2f, 1f);
        }

        // One block for every state of the column quad. Without isBeam only the vortex is drawn (the warning, and the
        // strike's last moments).
        private void SetColumnBlock(bool isBeam, float reach, float fade, float vortexGain, float intensity)
        {
            float columnHeight = (this._topY - this._zone.y) + EdgeSlack;
            if (this._block == null) this._block = new MaterialPropertyBlock();
            this._block.SetVector(s_baseId, new Vector4(this._zone.x, this._zone.y, columnHeight, this._radius * ColumnShare));
            this._block.SetVector(s_reachId, new Vector4(reach, -1f, ColumnBodyGain, isBeam ? 1f : 0f));
            this._block.SetVector(s_partsId, new Vector4(isBeam ? ColumnStrands : 0f, isBeam ? ColumnBranchGain : 0f, ColumnBranchReach, 0f));
            this._block.SetVector(s_vortexId, new Vector4(this._topY - VortexBelowTop - this._zone.y, VortexRadius, vortexGain, this._spin + this.seed));
            this._block.SetFloat(s_progressId, fade);
            this._block.SetFloat(s_intensityId, intensity);
            this._block.SetFloat(s_squashId, HarleyPulseShape.FloorSquash);
            this._block.SetFloat(s_seedId, this.seed + FloorSeed);
            this._block.SetFloat(s_fxTimeId, Time.time % FxTimeWrap);
            this.column.SetPropertyBlock(this._block);
            if (!this.column.enabled) this.column.enabled = true;
        }

        private void HideRenderers()
        {
            if (this.floor) this.floor.Hide();
            if (this.column && this.column.enabled) this.column.enabled = false;
        }

        // Quick rise, a long hold, then fade over the last ScorchFadeSeconds, so the scorch is gone at ScorchSeconds.
        private static float ScorchGain(float age)
        {
            float rise = Mathf.Clamp01(age / ScorchRiseSeconds);
            float fade = Mathf.Clamp01((ScorchSeconds - age) / ScorchFadeSeconds);
            return rise * fade;
        }

        private static float EaseOut(float share)
        {
            float rest = 1f - share;
            return 1f - (rest * rest);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(HarleyFloorDisc floorDisc, MeshRenderer columnQuad, float strikeSeed)
        {
            this.floor = floorDisc;
            this.column = columnQuad;
            this.seed = strikeSeed;
        }
#endif
    }
}
