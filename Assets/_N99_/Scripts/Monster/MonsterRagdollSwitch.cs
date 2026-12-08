using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Lets the rig fall for real and decides when it is done falling (reference: HuggyRagdollSwitch). When the
    /// pelvis has lost its pin - drifted too far from the set point or leaned too far from the clip's angle - for
    /// long enough, the rig goes limp: clip back to Stand, every part's pose drive off, every motor released, the
    /// pin forgotten. Once the torso has stayed slow for long enough the ragdoll ends and the get-up starts.
    /// </summary>
    public sealed class MonsterRagdollSwitch
    {
        // Radius that turns the settle speed into an angular speed, units.
        private const float RagdollRadius = 0.5f;

        private readonly Transform _root;
        private readonly Rigidbody2D _torso;
        private readonly MonsterClipState _clip;
        private readonly MonsterRigBoneSet _boneSet;
        private readonly MonsterGetUpSequence _getUp;
        private readonly MonsterPelvisPin _pin;
        private readonly MonsterRagdollSettings _settings;
        private MonsterPart[] _parts = new MonsterPart[0];
        private bool[] _partRelax = new bool[0];
        private bool _isLimp;
        private float _driftFor;
        private float _settledFor;

        public MonsterRagdollSwitch(Transform root, Rigidbody2D torso, MonsterClipState clip, MonsterRigBoneSet boneSet,
            MonsterGetUpSequence getUp, MonsterPelvisPin pin, MonsterRagdollSettings settings)
        {
            this._root = root;
            this._torso = torso;
            this._clip = clip;
            this._boneSet = boneSet;
            this._getUp = getUp;
            this._pin = pin;
            this._settings = settings;
        }

        public bool IsActive { get; private set; }

        public float Scale { get; set; } = 1f;

        public void CollectParts()
        {
            this._parts = this._root.GetComponentsInChildren<MonsterPart>(true);
            this._partRelax = new bool[this._parts.Length];
        }

        /// <summary>Counts how long the pin has been lost and goes limp once it has been for long enough.</summary>
        public void UpdateDrift(float dt, bool isLost)
        {
            this._driftFor = isLost ? this._driftFor + dt : 0f;
            if (this._driftFor >= this._settings.DriftSeconds) this.Enter();
        }

        /// <summary>Ends the ragdoll once the torso has been slow for long enough, and stands up if it may.</summary>
        public void UpdateSettle(float dt, bool canStand)
        {
            float speed = this._settings.SettleSpeed * this.Scale;
            float angularSpeed = this._settings.SettleSpeed / RagdollRadius * Mathf.Rad2Deg;
            bool isSettled = (this._torso.linearVelocity.magnitude <= speed) && (Mathf.Abs(this._torso.angularVelocity) <= angularSpeed);
            this._settledFor = isSettled ? this._settledFor + dt : 0f;
            if (this._settledFor < this._settings.SettleSeconds) return;

            this.IsActive = false;
            this._settledFor = 0f;
            if (!canStand) return;
            this.SetLimp(false);
            this._getUp.BeginStanding(true);
        }

        /// <summary>Turns every part's pose drive off, remembering which were already off (the torso).</summary>
        public void SetLimp(bool isLimp)
        {
            if (this._isLimp == isLimp) return;
            this._isLimp = isLimp;
            for (int i = 0; i < this._parts.Length; i++)
            {
                MonsterPart part = this._parts[i];
                if (!part) continue;
                if (isLimp)
                {
                    this._partRelax[i] = part.IsRelaxed;
                    part.IsRelaxed = true;
                }
                else
                {
                    part.IsRelaxed = this._partRelax[i];
                }
            }
        }

        public void Release()
        {
            this.SetLimp(false);
            this.IsActive = false;
            this._driftFor = 0f;
            this._settledFor = 0f;
        }

        /// <summary>Goes limp now: get-up interrupted, clip back to Stand, every part relaxed, pin and motors released.</summary>
        public void Enter()
        {
            this._driftFor = 0f;
            this._settledFor = 0f;
            this.IsActive = true;
            this._getUp.Interrupt();
            this._clip.Enter(MonsterClipState.Stand);
            this.SetLimp(true);
            this._pin.Forget();
            this._boneSet.ReleaseMotors();
        }
    }
}
