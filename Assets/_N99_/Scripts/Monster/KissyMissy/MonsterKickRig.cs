using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Carries KissyMissy's trunk, arms and kicking leg through a <see cref="MonsterKickPose"/>. Each step every piece
    /// is given the turn that brings it to its angle, and the velocity its joint needs for that turn, from the trunk
    /// outwards. The pieces so move together: driven by hip torque alone the leg overshot its angles by 30 degrees and
    /// its reaction threw the trunk 40 to 57 degrees over (headless 2026-12-17). Contacts still act inside the physics
    /// step, so a wall holds the foot back. The arms and the kicking leg pass through characters meanwhile: the
    /// hands shoved a human 1.7 to 8.8 u away before the foot arrived, and the foot went on pushing one it had struck,
    /// whatever the throw speed. The kick's own sweep still finds them. The other leg
    /// stands straight on one spot and the pelvis is carried over it: left to the stance, the hip moved with the leaning
    /// trunk, bent that knee and dragged its foot.
    /// </summary>
    public sealed class MonsterKickRig
    {
        // Fastest turn given to a piece, degrees per second.
        private const float MaxTurnRate = 1100f;
        // A piece this far behind its angle, degrees, is held by something: it then only leans on it, at the slow rate.
        // Pushed on at full speed, a foot against a wall 1.5 u ahead threw her down; let go at 25 degrees instead, a kick
        // that met a human dragged the standing foot up to 0.85 u (headless 2026-12-17).
        private const float BlockedError = 60f;
        private const float BlockedTurnRate = 200f;
        // Most of a piece's own spin carried into the kick, degrees per second.
        private const float MaxSettleSpin = 400f;

        // Fastest the pelvis is carried to its place over the standing foot, units per second at rig scale 1.
        private const float MaxCarrySpeed = 2.5f;
        // A torso this much faster than it was told to be was knocked, units per second: the stance takes it from there.
        private const float KnockedSpeed = 12f;
        // How fast what the body was doing as the kick began dies away, per second: nearly gone after 0.4 s. Without it
        // the standing leg snapped straight out of a stride (GD 2026-12-17).
        private const float SettleRate = 10f;
        // Fastest the ground height under the standing foot is followed, units per second at rig scale 1.
        private const float SpotDropRate = 1.5f;
        // A standing foot this far from its spot was moved by something, units at rig scale 1: it stands where it is now.
        private const float LostSpotDistance = 0.15f;

        private readonly MonsterStance _stance;
        private readonly Limb _torso;
        private readonly Limb _head;
        private readonly List<Limb> _upperArms = new List<Limb>();
        private readonly List<Limb> _forearms = new List<Limb>();
        // One per leg, near then far.
        private readonly Limb[] _thighs;
        private readonly Limb[] _shins;
        private readonly Limb[] _feet;
        private readonly LayerMask _victimMask;
        private int _side;
        private bool _isHeld;
        private bool _isStanding;
        private Vector2 _spot;
        private Residual _torsoDrift;
        private Residual _ankleDrift;
        private bool _hasSpot;
        private Vector2 _carry;

        public MonsterKickRig(MonsterStance stance, MonsterPart torsoPart, LayerMask victimMask)
        {
            this._stance = stance;
            this._victimMask = victimMask;
            this._torso = new Limb { Part = torsoPart };
            this._head = new Limb();
            MonsterIkLeg[] legs = stance.Legs;
            this._thighs = System.Array.ConvertAll(legs, leg => Limb.Of(leg.Hip.Part));
            this._shins = System.Array.ConvertAll(legs, leg => Limb.Of(leg.Knee.Part));
            this._feet = System.Array.ConvertAll(legs, leg => Limb.Of(leg.Foot.Part));
            MonsterPart[] parts = stance.GetComponentsInChildren<MonsterPart>(true);
            foreach (MonsterPart part in parts)
            {
                if (part.IsHead) this._head.Part = part;
                else if (TryGetForearm(part, torsoPart, parts, legs, out MonsterPart forearm))
                {
                    this._upperArms.Add(Limb.Of(part));
                    this._forearms.Add(Limb.Of(forearm));
                }
            }
        }

        /// <summary>The second piece of the arm rooted at <paramref name="part"/>; false for anything but an arm's first
        /// piece. O(parts), once per rig.</summary>
        private static bool TryGetForearm(MonsterPart part, MonsterPart torso, MonsterPart[] parts, MonsterIkLeg[] legs, out MonsterPart forearm)
        {
            forearm = null;
            if ((part == torso) || (part.Lead != torso.Body)) return false;
            foreach (MonsterIkLeg leg in legs)
            {
                if (leg.Hip.Part == part) return false;
            }
            foreach (MonsterPart candidate in parts)
            {
                if ((candidate != part) && (candidate.Lead == part.Body)) forearm = candidate;
            }
            return forearm;
        }

        /// <summary>Takes the trunk, the head, the arms and the leg at index <paramref name="side"/>, near then far, which
        /// the arms share.</summary>
        public void Take(int side)
        {
            this._side = side;
            this._isHeld = true;
            int standing = this.StandingSide;
            this._thighs[standing].Take();
            this._shins[standing].Take();
            this._feet[standing].Take();
            this._isStanding = true;
            this._hasSpot = false;
            this._carry = this._torso.Part.Body.linearVelocity;
            this._torso.Take();
            this._head.Take();
            this._thighs[side].TakeClear(this._victimMask);
            this._shins[side].TakeClear(this._victimMask);
            this._feet[side].TakeClear(this._victimMask);
            foreach (Limb arm in this._upperArms) arm.TakeClear(this._victimMask);
            foreach (Limb arm in this._forearms) arm.TakeClear(this._victimMask);
        }

        /// <summary>Hands every piece back to the clip and the stance.</summary>
        public void Release()
        {
            if (!this._isHeld) return;

            this._isHeld = false;
            this.ReleaseStandingLeg();
            this._torso.Release();
            this._head.Release();
            this._thighs[this._side].ReleaseClear(this._victimMask);
            this._shins[this._side].ReleaseClear(this._victimMask);
            this._feet[this._side].ReleaseClear(this._victimMask);
            foreach (Limb arm in this._upperArms) arm.ReleaseClear(this._victimMask);
            foreach (Limb arm in this._forearms) arm.ReleaseClear(this._victimMask);
        }

        /// <summary>The pelvis is being held over the standing foot.</summary>
        public bool IsCarrying => this._isHeld && this._isStanding;

        private int StandingSide => 1 - this._side;

        /// <param name="groundY">The ground under the torso, as the stance last probed it.</param>
        public void Drive(MonsterKickPose pose, float groundY, float dt)
        {
            float facing = this._stance.FacingSign;
            this._torso.Aim(pose.Torso, 0f, 0f);
            this._torso.Settle(null, facing, dt);
            this._torso.Turn(facing, dt);
            this.CarryOverStandingLeg(pose.Torso, groundY, facing, dt);
            // The neck's own spring turns the head; it only needs the angle.
            this._head.Aim(pose.Head, pose.Torso, this._torso.Angle);

            Limb thigh = this._thighs[this._side];
            Limb shin = this._shins[this._side];
            this.DriveChild(thigh, this._torso, pose.Thigh, pose.Torso, facing, dt);
            this.DriveChild(shin, thigh, pose.Shin, pose.Thigh, facing, dt);
            this.DriveChild(this._feet[this._side], shin, pose.Foot, pose.Shin, facing, dt);
            for (int i = 0; i < this._upperArms.Count; i++)
            {
                bool isKickingSide = i == this._side;
                float upper = isKickingSide ? pose.SideArm : pose.OtherArm;
                float fore = isKickingSide ? pose.SideForearm : pose.OtherForearm;
                if (!this._upperArms[i].IsOn) continue;

                this.DriveChild(this._upperArms[i], this._torso, upper, pose.Torso, facing, dt);
                this.DriveChild(this._forearms[i], this._upperArms[i], fore, upper, facing, dt);
            }
        }

        /// <summary>Holds the standing leg at the clip's straight angles and gives the torso the velocity that keeps the
        /// hip on top of it. A knock ends it for the rest of the kick, so a hard hit still throws her.</summary>
        private void CarryOverStandingLeg(float torsoTurn, float groundY, float facing, float dt)
        {
            if (!this._isStanding) return;

            Limb thigh = this._thighs[this.StandingSide];
            Limb shin = this._shins[this.StandingSide];
            Limb foot = this._feet[this.StandingSide];
            Rigidbody2D torso = this._torso.Part.Body;
            if (!foot.IsOn || ((torso.linearVelocity - this._carry).sqrMagnitude > (KnockedSpeed * KnockedSpeed)))
            {
                this.ReleaseStandingLeg();
                return;
            }

            // Where the clip's straight leg puts the hip over the spot, with the trunk at the angle asked for.
            thigh.Aim(0f, torsoTurn, this._torso.Angle);
            shin.Aim(0f, 0f, thigh.Angle);
            foot.Aim(0f, 0f, shin.Angle);
            float scale = Mathf.Abs(this._stance.transform.lossyScale.y);
            this.FollowSpot(foot, groundY, facing, scale, dt);
            Vector2 hipInTorso = this._torso.Span(thigh, facing);
            Vector2 place = this._spot - shin.Span(foot, facing) - thigh.Span(shin, facing) - hipInTorso;
            if (!this._hasSpot)
            {
                this._hasSpot = true;
                this._torsoDrift = new Residual(torso.position - place, torso.linearVelocity);
                this._ankleDrift = new Residual(foot.Pivot - this._spot, Vector2.ClampMagnitude(foot.Part.Body.linearVelocity, MaxCarrySpeed * scale));
            }

            Vector2 next = place + this._torsoDrift.Step(dt);
            this._carry = Vector2.ClampMagnitude((next - torso.position) / dt, MaxCarrySpeed * scale);
            torso.linearVelocity = this._carry;

            // The knee gives as the body glides in over the foot, and straightens as it arrives.
            this.Reach(thigh, shin, foot, next + hipInTorso, this._spot + this._ankleDrift.Step(dt), facing);
            this.Follow(thigh, this._torso, facing, dt);
            this.Follow(shin, thigh, facing, dt);
            foot.Settle(shin, facing, dt);
            this.Follow(foot, shin, facing, dt);
        }

        /// <summary>Keeps the spot the standing ankle belongs at: where the foot was as the kick began, sole flat on the
        /// ground. A foot moved off it by something takes a new one.</summary>
        private void FollowSpot(Limb foot, float groundY, float facing, float scale, float dt)
        {
            Vector2 ankle = foot.Pivot;
            float ground = Sandbox.Ragdoll.LunaPhysicsCompat.IsTouchingLayers(foot.Part.Body, ~this._victimMask) ? foot.Bottom : groundY;
            float height = ground + foot.FlatHeight(facing);
            if (this._hasSpot && (Mathf.Abs(ankle.x - this._spot.x - this._ankleDrift.Value.x) > (LostSpotDistance * scale))) this._hasSpot = false;
            if (!this._hasSpot)
            {
                this._spot = new Vector2(ankle.x, height);
                return;
            }
            this._spot.y = Mathf.MoveTowards(this._spot.y, height, SpotDropRate * scale * dt);
        }

        /// <summary>Two-bone reach from <paramref name="hip"/> to <paramref name="ankle"/>, knee forward; out of reach the
        /// leg is straight.</summary>
        private void Reach(Limb thigh, Limb shin, Limb foot, Vector2 hip, Vector2 ankle, float facing)
        {
            Vector2 upper = thigh.Span(shin, facing);
            Vector2 lower = shin.Span(foot, facing);
            float upperLength = upper.magnitude;
            float lowerLength = lower.magnitude;
            Vector2 line = ankle - hip;
            float length = Mathf.Clamp(line.magnitude, Mathf.Abs(upperLength - lowerLength) + 0.01f, upperLength + lowerLength);
            float heading = Swing(line, facing);
            float thighSwing = heading + Corner(upperLength, length, lowerLength);
            float shinSwing = heading - Corner(lowerLength, length, upperLength);
            float thighAngle = thigh.Angle + thighSwing - Swing(upper, facing);
            float shinAngle = shin.Angle + shinSwing - Swing(lower, facing);
            float footAngle = foot.Angle;
            thigh.AimAt(thighAngle, this._torso.Angle);
            shin.AimAt(shinAngle, thighAngle);
            foot.AimAt(footAngle, shinAngle);
        }

        // Degrees forward of hanging straight down.
        private static float Swing(Vector2 bone, float facing) => Mathf.Atan2(bone.x * facing, -bone.y) * Mathf.Rad2Deg;

        // The angle between two sides of a triangle, degrees, from its three lengths.
        private static float Corner(float side, float otherSide, float opposite)
        {
            float cosine = ((side * side) + (otherSide * otherSide) - (opposite * opposite)) / (2f * side * otherSide);
            return Mathf.Acos(Mathf.Clamp(cosine, -1f, 1f)) * Mathf.Rad2Deg;
        }

        private void ReleaseStandingLeg()
        {
            if (!this._isStanding) return;

            this._isStanding = false;
            this._thighs[this.StandingSide].Release();
            this._shins[this.StandingSide].Release();
            this._feet[this.StandingSide].Release();
        }

        private void Follow(Limb limb, Limb lead, float facing, float dt)
        {
            limb.Turn(facing, dt);
            limb.FollowJoint(lead.Part.Body);
        }

        private void DriveChild(Limb limb, Limb lead, float turn, float leadTurn, float facing, float dt)
        {
            if (!limb.IsOn) return;

            limb.Aim(turn, leadTurn, lead.Angle);
            limb.Settle(lead, facing, dt);
            this.Follow(limb, lead, facing, dt);
        }

        /// <summary>What is left of an offset and its speed as they die away, critically damped: it starts exactly where
        /// and as fast as the body was, so taking over never jumps.</summary>
        private struct Residual
        {
            private readonly Vector2 _offset;
            private readonly Vector2 _drive;
            private float _time;

            public Residual(Vector2 offset, Vector2 velocity)
            {
                this._offset = offset;
                this._drive = velocity + (offset * SettleRate);
                this._time = 0f;
                this.Value = offset;
            }

            public Vector2 Value { get; private set; }

            public Vector2 Step(float dt)
            {
                this._time += dt;
                this.Value = (this._offset + (this._drive * this._time)) * Mathf.Exp(-SettleRate * this._time);
                return this.Value;
            }
        }

        /// <summary>One piece under the kick: its rest angle written over the clip's, its own pose drive off.</summary>
        private sealed class Limb
        {
            public MonsterPart Part;
            public Collider2D[] Colliders;
            private CatnapGhost _ghost;
            private float _clip;
            private float _written;
            private bool _isWritten;
            private bool _isSettling;
            private Residual _turnDrift;

            public static Limb Of(MonsterPart part) => new Limb() { Part = part, Colliders = part.GetComponents<Collider2D>() };

            public bool IsOn => this.Part && this.Part.IsPresent;

            /// <summary>The world angle asked for, facing right.</summary>
            public float Angle { get; private set; }

            /// <summary>Where this piece hangs from its lead.</summary>
            public Vector2 Pivot => this.Part.Body.transform.TransformPoint(this.Part.Hinge.anchor);

            /// <summary>The lowest point of its shapes.</summary>
            public float Bottom
            {
                get
                {
                    float lowest = float.MaxValue;
                    foreach (Collider2D shape in this.Colliders)
                    {
                        if (shape) lowest = Mathf.Min(lowest, shape.bounds.min.y);
                    }
                    return lowest;
                }
            }

            /// <summary>From this piece's own pivot (the torso's: its position) to <paramref name="next"/>'s, once this
            /// piece is at the angle asked for.</summary>
            public Vector2 Span(Limb next, float facing)
            {
                Transform body = this.Part.Body.transform;
                Vector2 from = this.Part.Hinge ? (Vector2)body.TransformPoint(this.Part.Hinge.anchor) : (Vector2)body.position;
                Vector2 to = body.TransformPoint(next.Part.Hinge.connectedAnchor);
                return Quaternion.Euler(0f, 0f, (this.Angle * facing) - this.Part.Body.rotation) * (to - from);
            }

            public void Take()
            {
                this._isWritten = false;
                this._isSettling = false;
            }

            /// <summary><see cref="Take"/>, and passes through <paramref name="mask"/> until released.</summary>
            public void TakeClear(LayerMask mask)
            {
                this.Take();
                if (this._ghost == null) this._ghost = new CatnapGhost(new[] { this.Part }, mask);
                this._ghost.Ghost();
            }

            public void ReleaseClear(LayerMask mask)
            {
                this.Release();
                this._ghost?.Restore();
            }

            /// <summary>Turns by <paramref name="turn"/> from the clip, hanging from a lead turned by
            /// <paramref name="leadTurn"/> and asked for <paramref name="leadAngle"/>.</summary>
            public void Aim(float turn, float leadTurn, float leadAngle)
            {
                if (!this.Part) return;

                // A rest angle that no longer holds the last write is the clip's again.
                float rest = this.Part.RestRotation;
                if (!this._isWritten || (rest != this._written)) this._clip = rest;
                this._written = this._clip + turn - leadTurn;
                this.Part.RestRotation = this._written;
                this._isWritten = true;
                this.Angle = leadAngle + this._written;
            }

            /// <summary>Asks for a world angle outright, hanging from a lead asked for <paramref name="leadAngle"/>. Only
            /// after <see cref="Aim"/> this step, which keeps the clip's angle.</summary>
            public void AimAt(float angle, float leadAngle)
            {
                this._written = angle - leadAngle;
                this.Part.RestRotation = this._written;
                this.Angle = angle;
            }

            /// <summary>Adds what is left of the turn this piece had, against its lead, when the kick took it.</summary>
            public void Settle(Limb lead, float facing, float dt)
            {
                float leadAngle = this.Angle - this._written;
                if (!this._isSettling)
                {
                    this._isSettling = true;
                    Rigidbody2D body = this.Part.Body;
                    float leadSpin = (lead != null) ? lead.Part.Body.angularVelocity : 0f;
                    float spin = Mathf.Clamp((body.angularVelocity - leadSpin) * facing, -MaxSettleSpin, MaxSettleSpin);
                    this._turnDrift = new Residual(new Vector2(Mathf.DeltaAngle(this.Angle, body.rotation * facing), 0f), new Vector2(spin, 0f));
                }
                this.AimAt(this.Angle + this._turnDrift.Step(dt).x, leadAngle);
            }

            /// <summary>How high the pivot sits over the lowest corner of the foot's box at the angle asked for.</summary>
            public float FlatHeight(float facing)
            {
                BoxCollider2D box = (BoxCollider2D)this.Colliders[0];
                Transform body = this.Part.Body.transform;
                Quaternion turn = Quaternion.Euler(0f, 0f, (this.Angle * facing) - this.Part.Body.rotation);
                Vector2 pivot = this.Pivot;
                Vector2 half = box.size * 0.5f;
                float lowest = float.MaxValue;
                for (int i = 0; i < 4; i++)
                {
                    Vector2 corner = box.offset + new Vector2(((i & 1) == 0) ? -half.x : half.x, ((i & 2) == 0) ? -half.y : half.y);
                    Vector2 arm = turn * ((Vector2)body.TransformPoint(corner) - pivot);
                    lowest = Mathf.Min(lowest, arm.y);
                }
                return -lowest;
            }

            public void Turn(float facing, float dt)
            {
                this.Part.DriveRateScale = 0f;
                Rigidbody2D body = this.Part.Body;
                float error = Mathf.DeltaAngle(body.rotation, this.Angle * facing);
                float limit = (Mathf.Abs(error) > BlockedError) ? BlockedTurnRate : MaxTurnRate;
                body.angularVelocity = Mathf.Clamp(error / dt, -limit, limit);
            }

            /// <summary>The velocity that keeps this piece's joint on its lead while both turn.</summary>
            public void FollowJoint(Rigidbody2D lead)
            {
                Rigidbody2D body = this.Part.Body;
                Vector2 pivot = body.transform.TransformPoint(this.Part.Hinge.anchor);
                Vector2 arm = Sandbox.Ragdoll.LunaPhysicsCompat.WorldCenterOfMass(body) - pivot;
                float spin = body.angularVelocity * Mathf.Deg2Rad;
                body.linearVelocity = MonsterGeometry.PointVelocity(lead, pivot) + new Vector2(-arm.y * spin, arm.x * spin);
            }

            public void Release()
            {
                if (!this.Part) return;

                if (this._isWritten) this.Part.RestRotation = this._clip;
                this._isWritten = false;
                this.Part.DriveRateScale = 1f;
            }
        }
    }
}
