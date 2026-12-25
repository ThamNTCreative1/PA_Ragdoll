using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// One frame of a floor effect, as <see cref="HarleyFloorDisc.Show"/> draws it: a ring spreading over the floor, and
    /// an independent spot (a lit fill and/or a dark scorch) on the same centre. Every field maps to one value of
    /// <c>Shader_HarleyPulse</c>; see that shader's header for what each looks like.
    /// </summary>
    public struct HarleyFloorFrame
    {
        /// <summary>The floor point the effect is centred on.</summary>
        public Vector2 Centre;

        /// <summary>The ring's radius in units. Zero draws no ring.</summary>
        public float Radius;

        /// <summary>The ring's life, 0 fresh to 1 faded out; it also thins the cracks it leaves.</summary>
        public float Life;

        /// <summary>How high the ring's wall rises, units.</summary>
        public float WallHeight;

        /// <summary>Scales the soft glow just inside the ring's rim; 1 is the Pulse's.</summary>
        public float DecalGain;

        /// <summary>Scales the bright cracks the ring leaves as it spreads; 0 draws none.</summary>
        public float CrackGain;

        /// <summary>The spot's radius in units. Zero draws no spot.</summary>
        public float SpotRadius;

        /// <summary>The spot's lit fill, 0..1.</summary>
        public float SpotLit;

        /// <summary>The spot's scorch (dark ellipse and black cracks), 0..1.</summary>
        public float SpotScorch;

        /// <summary>A second, thin ring at this share of <see cref="Radius"/>; 0 draws none.</summary>
        public float InnerShare;

        /// <summary>Overall brightness, 1 normal.</summary>
        public float Intensity;
    }
}
