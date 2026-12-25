using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
#endif

namespace Sandbox.Monster
{
    /// <summary>
    /// Plays a <see cref="HarleySkyStrike"/>'s beam on a fixed loop by itself, for a standalone effect prefab that has
    /// no <c>HarleyElectricFx</c> driver: every <see cref="period"/> seconds the beam comes down on this object's
    /// position from <see cref="height"/> above it, with the storm vortex at its top. The strike is marked and fired in
    /// the same frame, so there is no warning phase.
    /// <para>
    /// It runs in Edit Mode as well (<see cref="ExecuteAlways"/>), so the beam shows in Prefab Mode and the Scene view.
    /// Outside Play Mode it keeps its own clock from the editor's and asks for a player-loop step on every editor tick,
    /// because Edit Mode otherwise only updates when something changes. The strike draws in world space, so every parent of this
    /// object must keep unit scale.
    /// </para>
    /// </summary>
    [ExecuteAlways]
    [DisallowMultipleComponent]
    [RequireComponent(typeof(HarleySkyStrike))]
    public sealed class HarleySkyStrikeLoop : MonoBehaviour
    {
        // HarleySkyStrike's own floor for a warning; the strike is fired straight after marking anyway.
        private const float NoWarningSeconds = 0.05f;
        private const float MaxEditorStepSeconds = 0.05f;

        [Tooltip("Seconds between strikes. Match the effect's other systems so they land together.")]
        [Min(0.1f)] [SerializeField] private float period = 1f;

        [Tooltip("The strike zone's radius, units; the beam is half as wide.")]
        [Min(0.05f)] [SerializeField] private float radius = 1.75f;

        [Tooltip("How far above this object the vortex hangs and the beam starts, units.")]
        [Min(0.5f)] [SerializeField] private float height = 8f;

        private HarleySkyStrike _strike;
        private float _age;
#if UNITY_EDITOR
        private double _lastEditorTime;
#endif

        private void OnEnable()
        {
            this._strike = this.GetComponent<HarleySkyStrike>();
            // Strike on the first update rather than one period later.
            this._age = this.period;
#if UNITY_EDITOR
            this._lastEditorTime = EditorApplication.timeSinceStartup;
            if (!Application.isPlaying)
            {
                EditorApplication.update += this.OnEditorTick;
            }
#endif
        }

        private void OnDisable()
        {
#if UNITY_EDITOR
            EditorApplication.update -= this.OnEditorTick;
#endif
            if (this._strike)
            {
                this._strike.Hide();
            }
        }

        private void Update()
        {
            float deltaTime = this.ReadDeltaTime();
            this._age += deltaTime;
            if (this._age >= this.period)
            {
                this._age = 0f;
                this.StrikeNow();
            }

            this._strike.Tick(deltaTime);
        }

        private void StrikeNow()
        {
            Vector3 foot = this.transform.position;
            this._strike.Mark(foot, this.radius, NoWarningSeconds, foot.y + this.height);
            this._strike.Strike();
        }

        private float ReadDeltaTime()
        {
#if UNITY_EDITOR
            if (!Application.isPlaying)
            {
                double now = EditorApplication.timeSinceStartup;
                float step = Mathf.Min((float)(now - this._lastEditorTime), MaxEditorStepSeconds);
                this._lastEditorTime = now;
                SceneView.RepaintAll();
                return step;
            }
#endif
            return Time.deltaTime;
        }

#if UNITY_EDITOR
        // Edit Mode runs Update only when the scene changes; this asks for a player-loop step on every editor tick.
        private void OnEditorTick()
        {
            EditorApplication.QueuePlayerLoopUpdate();
        }
#endif
    }
}
