using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The arms of Doey's belly bump (GD 2026-12-17): held out in front through the windup, pulled behind the back as
    /// the belly is thrown, let down over the recovery. It writes the arms' rest angles and raises their pose drive; the
    /// attack (<see cref="MonsterBellyBumpAttack"/>) owns the clock.
    /// <para>
    /// Angles are measured facing right, as the clips' are: a shoulder at 0 hangs straight down and positive swings
    /// forward, a positive elbow folds the forearm up. The shoulder's are against the world, not the trunk, so the bow
    /// and the arch under them do not move the hands. The arms nearly reach the floor, so the pull is a row: the
    /// forearms fold up while the upper arms pass the body.
    /// </para>
    /// <para>
    /// From the start of the attack until they are clear again the arms pass through the settings' ghost layers: held
    /// out they reach past the attack's range, and would shove the target away before the belly met it. A piece cut off
    /// gives its arm's collisions back at once, so it never falls through the floor.
    /// </para>
    /// </summary>
    internal sealed class MonsterBellyBumpArms
    {
        // Share of the windup that takes the arms up; they are held out for the rest of it.
        private const float RaiseShare = 0.75f;

        private readonly MonsterBellyBump _bump;
        private readonly MonsterAttackSettings _settings;
        private readonly Rigidbody2D _torso;
        private readonly Arm[] _arms;
        private bool _isPosed;

        public MonsterBellyBumpArms(MonsterBellyBump bump, MonsterAttackSettings settings, Rigidbody2D torso)
        {
            this._bump = bump;
            this._settings = settings;
            this._torso = torso;
            this._arms = new Arm[bump.Arms.Count];
            for (int i = 0; i < this._arms.Length; i++)
            {
                this._arms[i] = new Arm(bump.Arms[i], bump.ArmGhostLayers);
            }
        }

        public void Begin()
        {
            float facing = Mathf.Sign(this._torso.transform.lossyScale.x);
            foreach (Arm arm in this._arms)
            {
                arm.Begin(facing);
            }
            this._isPosed = true;
        }

        /// <param name="clock">Seconds since the windup began.</param>
        /// <param name="trunkAngle">The trunk's rest angle this step, facing right.</param>
        public void Pose(float clock, float trunkAngle)
        {
            foreach (Arm arm in this._arms)
            {
                Vector2 angles = this.AnglesAt(Mathf.Max(0f, clock - arm.LagSeconds), arm.StartAngles);
                arm.Write(angles.x - trunkAngle, angles.y, this._bump.ArmDrive);
            }
        }

        /// <summary>Marks where the arms are as the attack ends; <see cref="Recover"/> lets them down from there.</summary>
        public void Finish()
        {
            foreach (Arm arm in this._arms)
            {
                arm.MarkEnd();
            }
        }

        /// <param name="left">Share of the recovery still to go, 1 to 0.</param>
        public void Recover(float left)
        {
            float held = Mathf.SmoothStep(0f, 1f, left);
            foreach (Arm arm in this._arms)
            {
                arm.Recover(held, Mathf.Lerp(1f, this._bump.ArmDrive, held));
            }
        }

        /// <summary>Hands the arms back to the clip.</summary>
        public void Release()
        {
            if (!this._isPosed) return;

            this._isPosed = false;
            foreach (Arm arm in this._arms)
            {
                arm.Release();
            }
        }

        /// <summary>Gives the arms their collisions back at once, overlapping or not: the rig fell, was grabbed or is
        /// being spawned.</summary>
        public void RestoreCollisions()
        {
            foreach (Arm arm in this._arms)
            {
                arm.Ghost.Restore();
            }
        }

        /// <summary>Once per step: gives an arm its collisions back when it is handed back and clear, or has lost a
        /// piece. Costs nothing while no arm is ghosted.</summary>
        public void UpdateCollisions()
        {
            foreach (Arm arm in this._arms)
            {
                if (!arm.Ghost.IsGhosted) continue;

                if (!arm.IsWhole) arm.Ghost.Restore();
                else if (!this._isPosed) arm.Ghost.RestoreWhenClear();
            }
        }

        // Shoulder (against the world) and elbow.
        private Vector2 AnglesAt(float clock, Vector2 start)
        {
            float pullClock = clock - this._settings.WindupSeconds;
            if (pullClock < 0f)
            {
                return Vector2.Lerp(start, this._bump.ArmFront, Mathf.SmoothStep(0f, 1f, clock / (this._settings.WindupSeconds * RaiseShare)));
            }

            float pulled = Mathf.Clamp01(pullClock / (this._settings.StrikeSeconds * this._bump.ArmPullShare));
            Vector2 angles = Vector2.Lerp(this._bump.ArmFront, this._bump.ArmBack, Mathf.SmoothStep(0f, 1f, pulled));
            angles.y += this._bump.ArmPullFold * Mathf.Sin(pulled * Mathf.PI);
            return angles;
        }

        private sealed class Arm
        {
            private readonly Segment _upper;
            private readonly Segment _lower;

            public Arm(MonsterBellyBumpArm arm, LayerMask ghostLayers)
            {
                this._upper = new Segment(arm.upper);
                this._lower = new Segment(arm.lower);
                this.LagSeconds = arm.lagSeconds;
                this.Ghost = new CatnapGhost(new[] { arm.upper, arm.lower }, ghostLayers);
            }

            public float LagSeconds { get; }

            public CatnapGhost Ghost { get; }

            /// <summary>Where the arm was as the attack began: the shoulder against the world, and the elbow.</summary>
            public Vector2 StartAngles { get; private set; }

            public bool IsWhole => this._upper.IsPresent && this._lower.IsPresent;

            public void Begin(float facing)
            {
                this.StartAngles = Vector2.zero;
                if (!this.IsWhole) return;

                // Loose, the arms swing on their own between attacks: from the clip's angle instead they would snap there.
                float shoulder = Mathf.DeltaAngle(0f, this._upper.Rotation) * facing;
                float elbow = Mathf.DeltaAngle(this._upper.Rotation, this._lower.Rotation) * facing;
                this.StartAngles = new Vector2(shoulder, elbow);
                this.Ghost.Ghost();
            }

            public void Write(float shoulder, float elbow, float drive)
            {
                this._upper.Write(shoulder, drive);
                this._lower.Write(elbow, drive);
            }

            public void MarkEnd()
            {
                this._upper.MarkEnd();
                this._lower.MarkEnd();
            }

            public void Recover(float held, float drive)
            {
                this._upper.Recover(held, drive);
                this._lower.Recover(held, drive);
            }

            public void Release()
            {
                this._upper.Release();
                this._lower.Release();
            }
        }

        private sealed class Segment
        {
            private readonly MonsterPart _part;
            private float _clipAngle;
            private float _writtenAngle;
            private float _endAngle;
            private bool _isWritten;

            public Segment(MonsterPart part)
            {
                this._part = part;
            }

            public bool IsPresent => this._part && this._part.IsPresent;

            public float Rotation => this._part.Body.rotation;

            public void Write(float angle, float drive)
            {
                if (!this.IsPresent) return;

                this.ReadClip();
                this._part.RestRotation = angle;
                this._part.DriveRateScale = drive;
                this._writtenAngle = angle;
                this._isWritten = true;
            }

            public void MarkEnd()
            {
                this._endAngle = this._writtenAngle;
            }

            public void Recover(float held, float drive)
            {
                if (!this._isWritten || !this.IsPresent) return;

                this.ReadClip();
                this.Write(Mathf.Lerp(this._clipAngle, this._endAngle, held), drive);
            }

            public void Release()
            {
                if (this._isWritten && this._part)
                {
                    this._part.RestRotation = this._clipAngle;
                    this._part.DriveRateScale = 1f;
                }
                this._isWritten = false;
            }

            // The Animator writes once a frame and physics may step several times between: a rest angle that still holds
            // the last write is not the clip's.
            private void ReadClip()
            {
                float rest = this._part.RestRotation;
                if (!this._isWritten || (rest != this._writtenAngle)) this._clipAngle = rest;
            }
        }
    }
}
