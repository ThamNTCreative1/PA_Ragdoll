using System;
using _Project.Scripts.Interaction;
using _Project.Scripts.Palette.UI;
using _Project.Scripts.Tutorial;
using _Project.Scripts.Tutorial.Config;
using Sandbox.Character;
using Sandbox.Interaction;
using UnityEngine;

namespace N99.Playable
{
    /// <summary>
    /// Playable replacement for the game's TutorialManager (onboarding only). Starts the onboarding tutorial at
    /// scene start with no delay - like the game, minus the PlayerPrefs "already done" check - and ticks it every
    /// frame after the camera has moved (the game ticked on CinemachineCore.CameraUpdatedEvent).
    /// </summary>
    [DefaultExecutionOrder(1000)]
    public sealed class N99TutorialRunner : MonoBehaviour
    {
        [SerializeField] private TutorialConfig onboardingConfig;
        [SerializeField] private Canvas referenceCanvas;
        [SerializeField] private Camera worldCamera;
        [SerializeField] private PalettePanelController palettePanel;
        [SerializeField] private PaletteItemGridAdapter paletteGrid;
        [SerializeField] private CharacterPlacementController characterPlacement;
        [SerializeField] private PointerGestureInput pointerGesture;
        [SerializeField] private CameraPanController cameraPan;

        private OnboardingTutorialController _controller;

        /// <summary>The onboarding tutorial completed (all three steps).</summary>
        public event Action Completed;

        /// <summary>Index of the step just entered (0..2).</summary>
        public event Action<int> StepEntered;

        public bool IsRunning => this._controller != null && this._controller.IsRunning;

        public void Configure(TutorialConfig config, Canvas canvas, Camera cam, PalettePanelController palette,
            PaletteItemGridAdapter grid, CharacterPlacementController placement, PointerGestureInput gesture, CameraPanController pan)
        {
            this.onboardingConfig = config;
            this.referenceCanvas = canvas;
            this.worldCamera = cam;
            this.palettePanel = palette;
            this.paletteGrid = grid;
            this.characterPlacement = placement;
            this.pointerGesture = gesture;
            this.cameraPan = pan;
        }

        private void Start()
        {
            if (!this.onboardingConfig || !this.referenceCanvas || !this.worldCamera || !this.palettePanel || !this.paletteGrid
                || !this.characterPlacement || !this.pointerGesture || !this.cameraPan)
            {
                Debug.LogError("[N99TutorialRunner] missing references - tutorial will not run.", this);
                return;
            }

            if (!TutorialOverlayHost.TryCreate(this.onboardingConfig, this.referenceCanvas, out TutorialOverlayHost host))
            {
                Debug.LogError("[N99TutorialRunner] could not create the tutorial overlay.", this);
                return;
            }

            ITutorialOcclusionProbe occlusionProbe = new EventSystemOcclusionProbe(host.transform);
            this._controller = new OnboardingTutorialController(this.onboardingConfig, new InMemoryTutorialCheckpointStore(), host,
                this.worldCamera, this.palettePanel, this.paletteGrid, this.characterPlacement, this.pointerGesture, this.cameraPan,
                occlusionProbe);
            this._controller.StepEntered += this.OnStepEntered;
            this._controller.Finished += this.OnFinished;
            this._controller.Begin();
        }

        private void LateUpdate()
        {
            this._controller?.Tick();
        }

        /// <summary>Stops the tutorial without completing it (a store rule fired first).</summary>
        public void Abort()
        {
            if (this._controller == null) return;
            this._controller.StepEntered -= this.OnStepEntered;
            this._controller.Finished -= this.OnFinished;
            this._controller.Abort();
            this._controller = null;
        }

        private void OnDestroy() => this.Abort();

        private void OnStepEntered(int index) => this.StepEntered?.Invoke(index);

        private void OnFinished()
        {
            this._controller.StepEntered -= this.OnStepEntered;
            this._controller.Finished -= this.OnFinished;
            this._controller = null;
            this.Completed?.Invoke();
        }
    }
}
