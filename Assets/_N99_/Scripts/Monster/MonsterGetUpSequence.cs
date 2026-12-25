using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Standing back up (reference: HuggyGetUpSequence). A fallen rig plays GetUpFromBack or GetUpFromBelly,
    /// picked by which way the torso faces the ground, holding the clip on its first frame while the muscles blend
    /// from the lying pose into it, with a raised torque ceiling for the whole clip. A rig that rises without a
    /// clip (it never fell far enough to count as fallen) ramps the stance's strength in over the same blend time.
    /// It also watches a rig lying still past the fallen tilt and starts the get-up on its own.
    /// </summary>
    public sealed class MonsterGetUpSequence
    {
        private readonly Rigidbody2D _torso;
        private readonly Func<float> _facingSign;
        private readonly MonsterClipState _clip;
        private readonly MonsterGetUpSettings _settings;
        private readonly MonsterRigBoneSet _boneSet;
        private readonly MonsterPelvisPin _pin;
        private int _state;
        private bool _isHolding;
        private float _heldFor;
        private float _fallenFor;
        private float _gettingUpFor;
        private bool _isRampingUp;
        private bool _wasRelaxed;

        public MonsterGetUpSequence(Rigidbody2D torso, Func<float> facingSign, MonsterClipState clip, MonsterGetUpSettings settings,
            MonsterRigBoneSet boneSet, MonsterPelvisPin pin)
        {
            this._torso = torso;
            this._facingSign = facingSign;
            this._clip = clip;
            this._settings = settings;
            this._boneSet = boneSet;
            this._pin = pin;
        }

        public bool IsGettingUp { get; private set; }

        public bool HasFallenOnBelly { get; private set; }

        /// <summary>How far the muscles have blended from the lying pose into the get-up clip, 0..1.</summary>
        public float Blend
        {
            get
            {
                if (!this._isHolding || (this._settings.BlendSeconds <= 0f)) return 1f;
                return Mathf.Clamp01(this._heldFor / Mathf.Max(this._settings.BlendSeconds, Time.fixedDeltaTime));
            }
        }

        public float TorqueScale => this.IsGettingUp ? Mathf.Max(1f, this._settings.TorqueScale) : 1f;

        /// <summary>
        /// The share of the stance's strength to apply this step: 0 while relaxed, ramping to 1 after rising
        /// without a clip, 1 otherwise. Also notices a rig that has lain past the fallen tilt long enough.
        /// </summary>
        public float UpdateHoldWeight(bool isRelaxed, bool isRagdoll, float tilt)
        {
            if (isRelaxed)
            {
                this.IsGettingUp = false;
                this._isRampingUp = false;
                this._wasRelaxed = true;
                this._state = 0;
                this._isHolding = false;
                this._fallenFor = 0f;
                return 0f;
            }

            if (this._wasRelaxed)
            {
                this._wasRelaxed = false;
                this.BeginStanding(this._settings.AfterFall && (tilt > this._settings.FallenTiltAngle));
            }
            else if (this._settings.AfterFall && !isRagdoll && !this._isRampingUp && !this.IsGettingUp)
            {
                if (tilt > this._settings.FallenTiltAngle)
                {
                    this._fallenFor += Time.fixedDeltaTime;
                    if (this._fallenFor >= this._settings.FallenSettleSeconds) this.BeginStanding(true);
                }
                else
                {
                    this._fallenFor = 0f;
                }
            }

            if (this._isRampingUp)
            {
                this._gettingUpFor += Time.fixedDeltaTime;
                float duration = Mathf.Max(this._settings.BlendSeconds, Time.fixedDeltaTime);
                if (this._gettingUpFor < duration) return this._gettingUpFor / duration;
                this._isRampingUp = false;
                this._fallenFor = 0f;
                return 1f;
            }

            this.UpdateState();
            return 1f;
        }

        /// <summary>Keeps the get-up clip on its first frame until the blend has run.</summary>
        public void UpdateHold(float dt)
        {
            if (!this._isHolding) return;
            if (!this.IsGettingUp || (this._state == 0) || !this._clip.HasAnimator)
            {
                this._isHolding = false;
                return;
            }

            this._heldFor += dt;
            if (this._heldFor < this._settings.BlendSeconds) this._clip.Rewind(this._state);
            else this._isHolding = false;
        }

        /// <summary>Starts rising: through a get-up clip when <paramref name="hasFallen"/>, through the strength
        /// ramp otherwise.</summary>
        public void BeginStanding(bool hasFallen)
        {
            this._fallenFor = 0f;
            this._gettingUpFor = 0f;
            this.IsGettingUp = hasFallen;
            this._isRampingUp = !hasFallen;
            this._state = 0;
            if (!hasFallen) return;

            this.HasFallenOnBelly = this._torso.transform.up.x * this._facingSign() > 0f;
            this._state = this.HasFallenOnBelly ? MonsterClipState.GetUpFromBelly : MonsterClipState.GetUpFromBack;
            if (!this._clip.HasAnimator) return;

            this._clip.Enter(this._state);
            this._pin.Forget();
            this._heldFor = 0f;
            this._isHolding = this._settings.BlendSeconds > 0f;
            this._boneSet.CaptureBlendPose();
        }

        public void Abort()
        {
            this._isRampingUp = false;
            this.IsGettingUp = false;
            this._state = 0;
            this._isHolding = false;
        }

        public void Interrupt()
        {
            this.Abort();
            this._fallenFor = 0f;
        }

        // The get-up ends the moment the Animator leaves its clip, which it does by itself near the clip's end.
        private void UpdateState()
        {
            if (!this.IsGettingUp) return;
            if ((this._state == 0) || !this._clip.HasAnimator)
            {
                this.IsGettingUp = false;
                return;
            }

            if ((this._clip.Current != this._state) || this._clip.InTransition)
            {
                this.IsGettingUp = false;
                this._state = 0;
                this._isHolding = false;
            }
        }
    }
}
