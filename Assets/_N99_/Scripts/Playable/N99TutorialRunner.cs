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
    /// <summary>Which tutorial the playable runs at scene start.</summary>
    public enum N99TutorialMode
    {
        /// <summary>Choose a character, tap to place it, hold-drag it.</summary>
        Onboarding = 0,
        /// <summary>Open the Monster tab, choose and spawn each monster in <c>spawnMonsters</c>, then drag it.</summary>
        MonsterSpawn = 1,
    }

    /// <summary>
    /// Playable replacement for the game's TutorialManager (onboarding or monster spawn). Starts the onboarding tutorial at
    /// scene start with no delay - like the game, minus the PlayerPrefs "already done" check - and ticks it every
    /// frame after the camera has moved (the game ticked on CinemachineCore.CameraUpdatedEvent).
    /// </summary>
    [DefaultExecutionOrder(1000)]
    public sealed class N99TutorialRunner : MonoBehaviour
    {
        [SerializeField] private N99TutorialMode mode = N99TutorialMode.MonsterSpawn;
        [SerializeField] private TutorialConfig onboardingConfig;
        [SerializeField] private TutorialConfig monsterSpawnConfig;
        [Tooltip("Monster cells (display or prefab name), in tutorial order. The last one is then dragged. The config needs 2 + 2 x this many steps.")]
        [SerializeField] private string[] spawnMonsters = { "VerityMonster" };
        [SerializeField] private Canvas referenceCanvas;
        [SerializeField] private Camera worldCamera;
        [SerializeField] private PalettePanelController palettePanel;
        [SerializeField] private PaletteItemGridAdapter paletteGrid;
        [SerializeField] private CharacterPlacementController characterPlacement;
        [SerializeField] private PointerGestureInput pointerGesture;
        [SerializeField] private CameraPanController cameraPan;

        private TutorialControllerBase _controller;
        private string _firstMonsterLabel;

        public void SetFirstMonster(TutorialMonster monster)
        {
            if (this.mode != N99TutorialMode.MonsterSpawn || this.spawnMonsters == null || this.spawnMonsters.Length == 0) return;

            string name;
            switch (monster)
            {
                case TutorialMonster.HuggyWuggyMonster: name = "HuggyWuggyMonster"; this._firstMonsterLabel = "HUGGY WUGGY MONSTER"; break;
                case TutorialMonster.Verity: name = "Verity"; this._firstMonsterLabel = "VERITY"; break;
                case TutorialMonster.HuggyWuggyNightmare: name = "HuggyWuggyNightmare"; this._firstMonsterLabel = "HUGGY WUGGY NIGHTMARE"; break;
                case TutorialMonster.ThePrototype: name = "ThePrototype"; this._firstMonsterLabel = "THE PROTOTYPE"; break;
                case TutorialMonster.MamaLongLegs: name = "MamaLongLegs"; this._firstMonsterLabel = "MAMA LONG LEGS"; break;
                case TutorialMonster.Catnap: name = "Catnap"; this._firstMonsterLabel = "CATNAP"; break;
                case TutorialMonster.BoxyBoo: name = "BoxyBoo"; this._firstMonsterLabel = "BOXY BOO"; break;
                case TutorialMonster.DoctorHarley: name = "DoctorHarley"; this._firstMonsterLabel = "DOCTOR HARLEY"; break;
                case TutorialMonster.Doey: name = "Doey"; this._firstMonsterLabel = "DOEY"; break;
                case TutorialMonster.EvilDoey: name = "EvilDoey"; this._firstMonsterLabel = "EVIL DOEY"; break;
                case TutorialMonster.KissyMissy: name = "KissyMissy"; this._firstMonsterLabel = "KISSY MISSY"; break;
                case TutorialMonster.TheDeer: name = "TheDeer"; this._firstMonsterLabel = "THE DEER MONSTER"; break;
                case TutorialMonster.Yarnaby: name = "Yarnaby"; this._firstMonsterLabel = "YARNABY"; break;
                default: name = "VerityMonster"; this._firstMonsterLabel = "VERITY MONSTER"; break;
            }
            this.spawnMonsters[0] = name;
        }

        /// <summary>The running tutorial completed (all of its steps).</summary>
        public event Action Completed;

        /// <summary>Index of the step just entered.</summary>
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

        public void ConfigureMonsterSpawn(N99TutorialMode tutorialMode, TutorialConfig config, string[] monsters)
        {
            this.mode = tutorialMode;
            this.monsterSpawnConfig = config;
            if (monsters != null && monsters.Length > 0) this.spawnMonsters = monsters;
        }

        private TutorialConfig ActiveConfig => this.mode == N99TutorialMode.MonsterSpawn ? this.monsterSpawnConfig : this.onboardingConfig;

        private void Start()
        {
            TutorialConfig config = this.ActiveConfig;
            if (!config || !this.referenceCanvas || !this.worldCamera || !this.palettePanel || !this.paletteGrid
                || !this.characterPlacement || !this.pointerGesture || !this.cameraPan)
            {
                Debug.LogError("[N99TutorialRunner] missing references - tutorial will not run.", this);
                return;
            }

            if (!TutorialOverlayHost.TryCreate(config, this.referenceCanvas, out TutorialOverlayHost host))
            {
                Debug.LogError("[N99TutorialRunner] could not create the tutorial overlay.", this);
                return;
            }

            ITutorialOcclusionProbe occlusionProbe = new EventSystemOcclusionProbe(host.transform);
            if (this.mode == N99TutorialMode.MonsterSpawn)
            {
                if (this._firstMonsterLabel != null && config.Steps.Count > 1)
                    host.OverrideInstruction(config.Steps[1], "CHOOSE " + this._firstMonsterLabel + " FROM THE MENU.");

                this._controller = new MonsterSpawnTutorialController(config, new InMemoryTutorialCheckpointStore(), host,
                    this.worldCamera, this.palettePanel, this.paletteGrid, this.characterPlacement, this.pointerGesture,
                    this.cameraPan, occlusionProbe, this.spawnMonsters);
            }
            else
            {
                this._controller = new OnboardingTutorialController(config, new InMemoryTutorialCheckpointStore(), host,
                    this.worldCamera, this.palettePanel, this.paletteGrid, this.characterPlacement, this.pointerGesture, this.cameraPan,
                    occlusionProbe);
            }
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
