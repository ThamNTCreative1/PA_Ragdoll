using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// One instance of an authored particle prefab, played as a shot where it is needed, or held on in place, and
    /// stopped. Each particle system is started on its own rather than with its children, so a nested one never starts
    /// twice; systems on inactive objects stay off. Nothing allocates after construction.
    /// </summary>
    public sealed class HarleyVfxShot
    {
        // Strength is applied in steps this size, so a slowly changing value does not rewrite the systems every frame.
        private const float StrengthStep = 0.02f;

        private readonly Transform _root;
        private readonly ParticleSystem[] _systems;
        private readonly float[] _authoredRates;
        private readonly Color[] _authoredColors;
        private readonly bool[] _hasSingleColor;
        private float _strength = 1f;

        public HarleyVfxShot(GameObject instance)
        {
            this._root = instance.transform;
            this._systems = instance.GetComponentsInChildren<ParticleSystem>(true);
            this._authoredRates = new float[this._systems.Length];
            this._authoredColors = new Color[this._systems.Length];
            this._hasSingleColor = new bool[this._systems.Length];
            for (int i = 0; i < this._systems.Length; i++)
            {
                ParticleSystem.MinMaxGradient startColor = this._systems[i].main.startColor;
                this._authoredRates[i] = this._systems[i].emission.rateOverTimeMultiplier;
                this._hasSingleColor[i] = startColor.mode == ParticleSystemGradientMode.Color;
                this._authoredColors[i] = startColor.color;
            }

            this.Stop(true);
        }

        /// <summary>True while any particle of the shot is still on screen or still to be emitted.</summary>
        public bool IsAlive
        {
            get
            {
                for (int i = 0; i < this._systems.Length; i++)
                {
                    if (this._systems[i].IsAlive(false)) return true;
                }

                return false;
            }
        }

        /// <summary>Restarts the shot at <paramref name="position"/>, drawn <paramref name="scale"/> times its authored size.</summary>
        public void Play(Vector2 position, float scale)
        {
            this._root.position = new Vector3(position.x, position.y, this._root.position.z);
            this._root.localScale = new Vector3(scale, scale, scale);
            this.Restart();
        }

        /// <summary>Restarts the shot where it already is.</summary>
        public void Restart()
        {
            for (int i = 0; i < this._systems.Length; i++)
            {
                this._systems[i].Stop(false, ParticleSystemStopBehavior.StopEmittingAndClear);
                this._systems[i].Play(false);
            }
        }

        /// <summary>Stops emitting; <paramref name="clear"/> also removes what is on screen instead of letting it play out.</summary>
        public void Stop(bool clear)
        {
            ParticleSystemStopBehavior behavior = clear ? ParticleSystemStopBehavior.StopEmittingAndClear : ParticleSystemStopBehavior.StopEmitting;
            for (int i = 0; i < this._systems.Length; i++)
            {
                // A scene teardown can destroy the shot's container before its owner's OnDisable stops it.
                if (!this._systems[i]) continue;

                this._systems[i].Stop(false, behavior);
            }
        }

        /// <summary>
        /// Draws the shot at <paramref name="strength"/> (0..1) of its authored look: each system emits that share of its
        /// authored rate, and a system with a single start colour starts its particles that much dimmer, alpha included,
        /// since additive shaders read brightness from the colour. Particles already on screen keep their colour.
        /// </summary>
        public void SetStrength(float strength)
        {
            float stepped = Mathf.Round(Mathf.Clamp01(strength) / StrengthStep) * StrengthStep;
            if (Mathf.Approximately(stepped, this._strength)) return;

            this._strength = stepped;
            for (int i = 0; i < this._systems.Length; i++)
            {
                ParticleSystem.EmissionModule emission = this._systems[i].emission;
                emission.rateOverTimeMultiplier = this._authoredRates[i] * stepped;
                if (!this._hasSingleColor[i]) continue;

                ParticleSystem.MainModule main = this._systems[i].main;
                main.startColor = this._authoredColors[i] * stepped;
            }
        }

        /// <summary>
        /// Shows the shot as it looks <paramref name="seconds"/> after it started. For editor previews, where nothing
        /// advances particle systems on its own.
        /// </summary>
        public void ShowAt(float seconds)
        {
            for (int i = 0; i < this._systems.Length; i++)
            {
                this._systems[i].Simulate(seconds, false, true, true);
            }
        }
    }
}
