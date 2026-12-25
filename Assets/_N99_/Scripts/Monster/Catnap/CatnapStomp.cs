using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Catnap's main attack (GD 2026-12-01, "chồm dậm"): it rears up about its hind hips, holds at the top, and slams
    /// both fore paws down ahead of it, lunging forward. A paw coming down on a character deals the stomp's damage; the
    /// landing's shockwave knocks every character around it down, unhurt.
    /// <list type="bullet">
    /// <item>The body is carried by the attack itself, not the suspension: the stance turns the hindquarters, chest and
    /// head together toward <see cref="TryGetBodyPose"/>'s pitch about the hind hips, which it holds in place (sunk, and moved
    /// forward by the lunge on the way down). Lifted that far the fore probes find no footing, so the suspension could not
    /// hold it up.</item>
    /// <item>The hind paws stay planted where they stood and the hips sink a little, so the knees fold forward
    /// (<see cref="CatnapAttackSettings.RearDrops"/>); the fore legs tuck under the chest, paws curled, while it
    /// rears, then reach for their landing spot: where they stood plus as far toward the target as
    /// <see cref="CatnapAttackSettings.SlamReach"/> allows, and short of a wall in the way.</item>
    /// <item>The fore legs pass through characters from the start, so a paw lands on a victim instead of standing on it;
    /// hits are read by overlap. Their collisions come back once they are clear (Luna port: <see cref="MonsterGhost"/>'s
    /// layer switch stands in for the source's CatnapGhost / excludeLayers).</item>
    /// </list>
    /// </summary>
    internal sealed class CatnapStomp : CatnapMove
    {
        private static readonly CatnapAttackPhase[] s_phases =
        {
            CatnapAttackPhase.Rear, CatnapAttackPhase.RearTop, CatnapAttackPhase.Slam, CatnapAttackPhase.StompRecover,
        };

        // How far below the hind hips the ground is looked for, units: the legs are about 2.4 u long.
        private const float GroundProbe = 6f;
        // How a paw-struck character is thrown: away and up, at the shockwave's speed.
        private const float HitLift = 1f;
        // A wall ahead is looked for this high over a fore paw's standing spot, and the toes land this far short of it,
        // units.
        private const float WallProbeHeight = 0.3f;
        // 0.1 was enough while the paws slid back on landing; landing where aimed, the impact carried the toes 0.1 u on
        // into a thin wall (headless 2026-12-02).
        private const float WallClearance = 0.2f;
        // Share of the rear's deepest sink the hips keep at the top (the mock-up's 0.4).
        private const float TopDropShare = 0.4f;
        // The body lunges no closer than this to a wall ahead, units: sent into it, the head went 0.11 u in (headless
        // 2026-12-02).
        private const float LungeClearance = 0.05f;
        // Share of the attack leg boost the legs keep once landed.
        private const float RecoverBoostShare = 0.5f;
        // The curled fore paws open flat over 1 / this of the slam.
        private const float PawOpenRate = 2f;
        // Straightest the fore legs are asked to be while they come down, share of their reach.
        private const float SlamExtension = 0.9f;
        // How high the fore paws lift midway as they step back home over the recovery, units (the mock-up's 0.35).
        private const float StepBackLift = 0.35f;

        private readonly CatnapAttackSettings _settings;
        private readonly CatnapLeg[] _legs;
        private readonly Transform _rig;
        private readonly CatnapStrike _strike;
        private readonly MonsterGhost _ghost;
        private readonly Collider2D[] _paws;
        private readonly int _ground;
        private readonly float[] _lengths;
        private readonly Vector2[] _targets;
        private readonly Vector2[] _starts;
        // Where each fore ankle steps back to over the recovery: its standing spot, moved on by the lunge.
        private readonly Vector2[] _homes;
        // Straightest each fore leg is asked to be on the way down, share of its reach.
        private readonly float[] _extensions;
        // Farthest world x along the facing each fore ankle may be tucked to: short of a wall ahead of the chest.
        private readonly float[] _tuckLimits;
        private Vector2 _pivot;
        private Vector2 _impact;
        private float _facing;
        private float _topPitch;
        private float _lunge;

        public CatnapStomp(CatnapAttackSettings settings, CatnapLeg[] legs, Transform rig, CatnapStrike strike, int ground,
            int characterMask)
        {
            this._settings = settings;
            this._legs = legs;
            this._rig = rig;
            this._strike = strike;
            this._ground = ground;
            this._targets = new Vector2[legs.Length];
            this._starts = new Vector2[legs.Length];
            this._homes = new Vector2[legs.Length];
            this._extensions = new float[legs.Length];
            this._tuckLimits = new float[legs.Length];
            this._lengths = new[] { settings.RearSeconds, settings.RearTopSeconds, settings.SlamSeconds, settings.StompRecoverSeconds };

            List<MonsterPart> parts = new List<MonsterPart>();
            List<Collider2D> paws = new List<Collider2D>();
            foreach (CatnapLeg leg in legs)
            {
                if (!leg.IsFront) continue;

                parts.Add(leg.Lower);
                parts.Add(leg.Paw);
                paws.AddRange(leg.Lower.GetComponents<Collider2D>());
                paws.AddRange(leg.Paw.GetComponents<Collider2D>());
            }
            this._ghost = new MonsterGhost(parts, characterMask, MonsterGhost.Mode.Characters);
            this._paws = paws.ToArray();
        }

        public override bool IsDamaging => (this.Phase == CatnapAttackPhase.Slam)
            || ((this.Phase == CatnapAttackPhase.StompRecover) && (this.Clock < this._settings.StompHitLinger));

        public override bool IsStrikingWith(Rigidbody2D body)
        {
            if (!this.IsDamaging || !body) return false;

            foreach (CatnapLeg leg in this._legs)
            {
                if (leg.IsFront && leg.Contains(body)) return true;
            }
            return false;
        }

        /// <summary>
        /// Starts the stomp at the target nearest <paramref name="aim"/>, with the hind hips at <paramref name="hips"/>;
        /// the lunge stops short of a wall <paramref name="roomAhead"/> ahead of the body. False with no fore leg left
        /// (one is enough, GD 2026-12-01) or no ground under the hips.
        /// </summary>
        public bool Begin(Vector2 aim, Vector2 hips, float facing, float roomAhead)
        {
            if (!this.HasForeLeg()) return false;
            if (!CatnapProbe.Cast(hips, Vector2.down, GroundProbe, this._ground, out RaycastHit2D under)) return false;

            this._pivot = hips;
            this._facing = facing;
            this._topPitch = this._settings.RearPitch;
            this._lunge = Mathf.Clamp(roomAhead - LungeClearance, 0f, this._settings.Lunge);
            Vector2 impact = Vector2.zero;
            int landings = 0;
            for (int i = 0; i < this._legs.Length; i++)
            {
                CatnapLeg leg = this._legs[i];
                if (!leg.IsIntact) continue;

                this._starts[i] = leg.AnkleWorld;
                if (!leg.IsFront)
                {
                    this._targets[i] = new Vector2(leg.AnkleWorld.x, under.point.y + leg.AnkleHeight);
                    continue;
                }

                Vector2 rest = this._rig.TransformPoint((Vector2)this._rig.InverseTransformPoint(leg.HipWorld) + leg.RestOffset);
                Vector2 reach = this._settings.SlamReach;
                float ahead = Mathf.Clamp((aim.x - rest.x) * facing, reach.x, reach.y);
                // Short of a wall in the way: a paw sent into it would be thrown back off it, or past it onto a target the
                // wall shields.
                Vector2 probe = rest + new Vector2(0f, WallProbeHeight);
                float room = leg.ToeReach + WallClearance;
                if (CatnapProbe.Cast(probe, new Vector2(facing, 0f), reach.y + room, this._ground, out RaycastHit2D wall))
                {
                    ahead = Mathf.Max(0f, Mathf.Min(ahead, wall.distance - room));
                }
                // The tuck reaches ahead of the chest as it rears: kept as short of a wall there as the landing is.
                float tuckReach = this._settings.ForeTuck.x + room;
                Vector2 hip = leg.HipWorld;
                this._tuckLimits[i] = hip.x + (facing * this._settings.ForeTuck.x);
                if (CatnapProbe.Cast(hip, new Vector2(facing, 0f), tuckReach, this._ground, out RaycastHit2D front))
                {
                    this._tuckLimits[i] = hip.x + (facing * Mathf.Max(0f, front.distance - room));
                }
                this._extensions[i] = (ahead >= reach.x) ? SlamExtension : 1f;
                float x = rest.x + (facing * ahead);
                // Nor past the landing: the knee opening from the tuck swings the paw ahead of the straight line down,
                // and from a tuck ahead of a landing short of a thin wall it went 0.12 u into the wall (headless
                // 2026-12-02).
                if (((this._tuckLimits[i] - x) * facing) > 0f) this._tuckLimits[i] = x;
                float ground = CatnapProbe.Cast(new Vector2(x, hips.y), Vector2.down, GroundProbe, this._ground, out RaycastHit2D hit)
                    ? hit.point.y
                    : under.point.y;
                this._targets[i] = new Vector2(x, ground + leg.AnkleHeight);
                float home = CatnapProbe.Cast(new Vector2(rest.x, hips.y), Vector2.down, GroundProbe, this._ground, out RaycastHit2D floor)
                    ? floor.point.y
                    : under.point.y;
                this._homes[i] = new Vector2(rest.x, home + leg.AnkleHeight);
                impact += new Vector2(x, ground);
                landings++;
            }
            this._impact = impact / Mathf.Max(landings, 1);

            this._ghost.Ghost(Vector2.zero, 0f);
            this.Play(s_phases, this._lengths);
            return true;
        }

        /// <summary>
        /// The body met a wall ahead at <paramref name="pitch"/>: it rears no higher than that and does not lunge on into
        /// the wall. Pressed on into it, the set velocities had the solver fling the rig off it at 14 u/s (headless
        /// 2026-12-01).
        /// </summary>
        public void Blocked(float pitch)
        {
            this._lunge = 0f;
            if (this.Phase == CatnapAttackPhase.Rear) this._topPitch = Mathf.Min(this._topPitch, Mathf.Max(pitch, 0f));
        }

        public override bool TryGetBodyPose(out Vector2 pivot, out float pitch)
        {
            float u = this.Progress;
            float lunge = 0f;
            // The hips sink as the weight comes off the fore paws, settle a little at the top and sink again as the fore
            // paws land, so the hind knees fold forward (the mock-up's profile).
            Vector2 drops = this._settings.RearDrops;
            float topDrop = drops.x * TopDropShare;
            float sink;
            switch (this.Phase)
            {
                case CatnapAttackPhase.Rear:
                    pitch = Mathf.Min(this._settings.RearPitch * Smooth(u), this._topPitch);
                    sink = (drops.x * (1f - TopDropShare) * Mathf.Sin(u * Mathf.PI)) + (topDrop * Smooth(u));
                    break;
                case CatnapAttackPhase.RearTop:
                    pitch = this._topPitch;
                    sink = topDrop;
                    break;
                case CatnapAttackPhase.Slam:
                    // Eased in: it drops slowly off the top and hits hard.
                    float drop = u * u;
                    pitch = Mathf.Lerp(this._topPitch, this._settings.SlamPitch, drop);
                    lunge = this._lunge * drop;
                    sink = Mathf.Lerp(topDrop, drops.y, drop);
                    break;
                case CatnapAttackPhase.StompRecover:
                    pitch = Mathf.Lerp(this._settings.SlamPitch, 0f, Smooth(u));
                    lunge = this._lunge;
                    sink = drops.y * (1f - Smooth(u));
                    break;
                default:
                    pivot = Vector2.zero;
                    pitch = 0f;
                    return false;
            }

            pivot = this._pivot + new Vector2(this._facing * lunge, -sink);
            return true;
        }

        // Landed, the fore legs hold on at a gentler pace: at full boost the servo answered the impact by throwing the
        // paw back up 1.5 u and on into a wall ahead (headless 2026-12-02).
        public override float LegBoostShare => (this.Phase == CatnapAttackPhase.StompRecover) ? RecoverBoostShare : 1f;

        // Landed, the legs brace: the impact put up to 1800 deg/s into a fore knee and the acceleration ceiling took 5-9
        // steps to stop it, so the knee folded 40-70 degrees past its target and threw the paw 1.3-2 u back up (Play
        // Mode 2026-12-02, 4 stomps in 8).
        public override bool BracesLegs => this.Phase == CatnapAttackPhase.StompRecover;

        public override bool PoseLeg(int index)
        {
            if (!this.IsActive) return false;

            CatnapLeg leg = this._legs[index];
            if (!leg.IsFront)
            {
                leg.Solve(this._targets[index], 0f);
                return true;
            }

            // The fore paws are drawn up along a straight line to under the hips and brought down along another: posed by joint
            // angles instead, the straight leg swung forward before its knee folded and the paw swept 2 u ahead, into a
            // wall in front (headless 2026-12-01).
            Vector2 tuck = this._rig.TransformPoint((Vector2)this._rig.InverseTransformPoint(leg.HipWorld) + this._settings.ForeTuck);
            if (((tuck.x - this._tuckLimits[index]) * this._facing) > 0f) tuck.x = this._tuckLimits[index];
            float curl = this._settings.TuckPawAngle;
            switch (this.Phase)
            {
                case CatnapAttackPhase.Rear:
                    float rise = Smooth(this.Progress);
                    leg.Solve(Vector2.Lerp(this._starts[index], tuck, rise), curl * rise);
                    break;
                case CatnapAttackPhase.RearTop:
                    leg.Solve(tuck, curl);
                    break;
                case CatnapAttackPhase.Slam:
                    // Along the line, so the paw arrives as the body does; sent straight to the landing, the leg's own
                    // swing bowed the paw 0.16 u ahead of it, into a wall there (headless 2026-12-01). Eased out while
                    // the body eases in: from the tuck the paw drops about 1.6 u, and arriving at speed (eased in, about
                    // 20 u/s; even, about 11) the velocity drive sank it into the floor, which threw it back up as high
                    // as the hip and on into a wall ahead (headless 2026-12-02).
                    float u = this.Progress;
                    // The paw opens over the first half, high up: opened as it landed, its toes swung ahead 0.2 u into a
                    // wall it was landing short of (headless 2026-12-02).
                    float open = Smooth(Mathf.Clamp01(u * PawOpenRate));
                    // Reaching ahead, never asked straight: the line runs out of reach while the hips are still high,
                    // and a knee swung forward to straight at about 1800 deg/s could not brake in time, bent past it
                    // the wrong way (forward, as a hind knee does) and landed buckled, the paw driven back 2 u under
                    // the chest (headless 2026-12-02). A landing a wall drew back comes straight down instead: capped,
                    // that paw landed under the hips and the leg kicked it 1.2 u up into the wall.
                    leg.Solve(Vector2.Lerp(tuck, this._targets[index], Smooth(u)), curl * (1f - open), this._extensions[index]);
                    break;
                default:
                    // The slam's reach cap is let go over the time the blow still lands: dropped at once, the knee's
                    // target jumped as the paw landed and the braced leg snapped the paw up to 0.6 u on in one step.
                    float release = Smooth(Mathf.Clamp01(this.Clock / Mathf.Max(this._settings.StompHitLinger, 0.01f)));
                    leg.Solve(this.StepBack(index), 0f, Mathf.Lerp(this._extensions[index], 1f, release));
                    break;
            }
            return true;
        }

        // The recovery's fore ankle: held on the landing while the blow can still land, then lifted in an arc back home
        // with the other fore paw, as in the mock-up; left there, every paw was re-stepped one at a time after the
        // attack.
        private Vector2 StepBack(int index)
        {
            float linger = this._settings.StompHitLinger;
            float span = Mathf.Max(this._settings.StompRecoverSeconds - linger, 0.01f);
            float back = Mathf.Clamp01((this.Clock - linger) / span);
            Vector2 ankle = Vector2.Lerp(this._targets[index], this._homes[index], Smooth(back));
            return ankle + new Vector2(0f, StepBackLift * Mathf.Sin(back * Mathf.PI));
        }

        public override void Settle()
        {
            if (!this.IsActive) this._ghost.RestoreWhenClear();
        }

        protected override void OnPhase(CatnapAttackPhase phase)
        {
            if (phase == CatnapAttackPhase.StompRecover)
            {
                this._strike.Shockwave(this._impact, this._settings.ShockwaveRadius, this._settings.ShockwaveSpeed);
                this.MoveHomesByLunge();
            }
        }

        protected override void Run(float dt)
        {
            if (!this.IsDamaging) return;

            Vector2 away = new Vector2(this._facing, HitLift).normalized;
            this._strike.Overlaps(this._paws, this._settings.StompDamage, away, this._settings.ShockwaveSpeed);
        }

        // The body stays lunged through the recovery, so home moves on with it, though never past the landing, which
        // already stops short of a wall ahead. Done on landing: a wall met on the way down cancels the lunge.
        private void MoveHomesByLunge()
        {
            for (int i = 0; i < this._legs.Length; i++)
            {
                if (!this._legs[i].IsFront) continue;

                float x = this._homes[i].x + (this._facing * this._lunge);
                if (((x - this._targets[i].x) * this._facing) > 0f) x = this._targets[i].x;
                this._homes[i].x = x;
            }
        }

        private bool HasForeLeg()
        {
            foreach (CatnapLeg leg in this._legs)
            {
                if (leg.IsFront && leg.IsIntact) return true;
            }
            return false;
        }

        /// <summary>A respawn: collides again at once.</summary>
        public void Restore()
        {
            this._ghost.Restore();
        }
    }
}
