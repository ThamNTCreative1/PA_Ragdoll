using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The tail whip (GD 2026-12-01): for a target farther behind than the kick reaches, the legs fold and the body sinks,
    /// level (never tilted), while the tail rises over the back; it quivers at the top, then whips back and down so the
    /// spade lands on the target, the body sinking deepest as it lands, swings back up over the back and settles as the
    /// body stands up. The
    /// spade deals the whip's damage and knocks the character away and down.
    /// <list type="bullet">
    /// <item>The strike's arc is solved once, when the whip starts, against the target where it stands then
    /// (<see cref="CatnapTailChain.Solve"/>); a target the spade cannot reach does not start a whip.</item>
    /// <item>The tail has no collider: the spade's point is swept between steps by a circle cast along the same chain the
    /// tail is drawn with (<see cref="CatnapTail"/>), so what hits is what shows.</item>
    /// </list>
    /// </summary>
    internal sealed class CatnapTailWhip : CatnapMove
    {
        private static readonly CatnapAttackPhase[] s_phases =
        {
            CatnapAttackPhase.WhipWindup, CatnapAttackPhase.WhipTop, CatnapAttackPhase.WhipStrike, CatnapAttackPhase.WhipImpact,
            CatnapAttackPhase.WhipRecover,
        };

        // The quiver at the top: degrees at the tip, and how many times it shakes over the tell.
        private const float Quiver = 3f;
        private const float QuiverBeats = 2f;

        private readonly CatnapAttackSettings _settings;
        private readonly CatnapTailChain _chain;
        private readonly Transform _frame;
        private readonly CatnapStrike _strike;
        private readonly float[] _lengths;
        private float _strikeRoot;
        private float _strikeTip;
        private float _facing;
        private Vector2 _lastTip;
        private bool _hasLastTip;

        /// <param name="frame">The hindquarters' transform, the frame <paramref name="chain"/> is measured in.</param>
        public CatnapTailWhip(CatnapAttackSettings settings, CatnapTailChain chain, Transform frame, CatnapStrike strike)
        {
            this._settings = settings;
            this._chain = chain;
            this._frame = frame;
            this._strike = strike;
            this._lengths = new[]
            {
                settings.WhipWindupSeconds, settings.WhipTopSeconds, settings.WhipStrikeSeconds, settings.WhipImpactSeconds,
                settings.WhipRecoverSeconds,
            };
        }

        public override float Crouch
        {
            get
            {
                Vector2 drops = this._settings.WhipDrops;
                float u = this.Progress;
                switch (this.Phase)
                {
                    case CatnapAttackPhase.WhipWindup: return drops.x * Smooth(u);
                    case CatnapAttackPhase.WhipTop: return drops.x;
                    case CatnapAttackPhase.WhipStrike: return Mathf.Lerp(drops.x, drops.y, u * u);
                    case CatnapAttackPhase.WhipImpact: return drops.y;
                    case CatnapAttackPhase.WhipRecover: return drops.y * (1f - Smooth(u));
                    default: return 0f;
                }
            }
        }

        public override bool IsDamaging => (this.Phase == CatnapAttackPhase.WhipStrike) || (this.Phase == CatnapAttackPhase.WhipImpact);

        /// <summary>
        /// Starts the whip at <paramref name="target"/> (the victim's torso) with the ground at
        /// <paramref name="groundY"/>. False when the spade cannot come down within
        /// <see cref="CatnapAttackSettings.WhipMaxMiss"/> of it.
        /// </summary>
        public bool Begin(Vector2 target, float groundY, float facing)
        {
            // Solved against the body at its impact depth, as the mock-up was: the spade lands on the target once the
            // legs have folded.
            Vector2 lift = new Vector2(0f, this._settings.WhipDrops.y);
            Vector2 local = this._frame.InverseTransformPoint(target + lift);
            float floor = this._frame.InverseTransformPoint(new Vector2(target.x, groundY) + lift).y;
            float miss = this._chain.Solve(local, floor, out this._strikeRoot, out this._strikeTip);
            if (miss > this._settings.WhipMaxMiss) return false;

            this._facing = facing;
            this._hasLastTip = false;
            this.Play(s_phases, this._lengths);
            return true;
        }

        public override bool TryGetTailPose(out float a0, out float a5, out float blend)
        {
            Vector2 windup = this._settings.WhipWindupArc;
            float u = this.Progress;
            blend = 1f;
            switch (this.Phase)
            {
                case CatnapAttackPhase.WhipWindup:
                    a0 = windup.x;
                    a5 = windup.y;
                    blend = Smooth(u);
                    return true;
                case CatnapAttackPhase.WhipTop:
                    a0 = windup.x;
                    a5 = windup.y + (Quiver * Mathf.Sin(u * Mathf.PI * 2f * QuiverBeats));
                    return true;
                case CatnapAttackPhase.WhipStrike:
                    float swing = u * u;
                    a0 = Mathf.Lerp(windup.x, this._strikeRoot, swing);
                    a5 = Mathf.Lerp(windup.y, this._strikeTip, swing);
                    return true;
                case CatnapAttackPhase.WhipImpact:
                    a0 = this._strikeRoot;
                    a5 = this._strikeTip;
                    return true;
                case CatnapAttackPhase.WhipRecover:
                    // As the mock-up: the first half lifts the tail back up over the back to the windup's arc, the
                    // second settles it into its drawn curl.
                    if (u < 0.5f)
                    {
                        float lift = Smooth(u * 2f);
                        a0 = Mathf.Lerp(this._strikeRoot, windup.x, lift);
                        a5 = Mathf.Lerp(this._strikeTip, windup.y, lift);
                        return true;
                    }
                    a0 = windup.x;
                    a5 = windup.y;
                    blend = 1f - Smooth((u - 0.5f) * 2f);
                    return true;
                default:
                    a0 = 0f;
                    a5 = 0f;
                    blend = 0f;
                    return false;
            }
        }

        protected override void Run(float dt)
        {
            if (!this.IsDamaging || !this.TryGetTailPose(out float a0, out float a5, out float blend)) return;

            Vector2 tip = this._frame.TransformPoint(this._chain.Tip(a0, a5, blend));
            Vector2 from = this._hasLastTip ? this._lastTip : tip;
            float radians = this._settings.WhipLaunchAngle * Mathf.Deg2Rad;
            Vector2 back = new Vector2(-this._facing * Mathf.Cos(radians), Mathf.Sin(radians));
            this._strike.Sweep(from, tip, this._settings.SpadeRadius, this._settings.WhipDamage, back, this._settings.WhipLaunchSpeed);
            this._lastTip = tip;
            this._hasLastTip = true;
        }
    }
}
