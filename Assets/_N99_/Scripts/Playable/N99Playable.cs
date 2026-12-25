using _Project.Scripts.Palette.UI;
using Sandbox.Character;
using Sandbox.Interaction;
using UnityEngine;
using UnityEngine.UI;

namespace N99.Playable
{
    public enum TutorialMonster
    {
        VerityMonster = 0,
        HuggyWuggyMonster = 1,
        Verity = 2,
        HuggyWuggyNightmare = 3,
        ThePrototype = 4,
        MamaLongLegs = 5,
        Catnap = 6,
        BoxyBoo = 7,
        DoctorHarley = 8,
        Doey = 9,
        EvilDoey = 10,
        KissyMissy = 11,
        TheDeer = 12,
        Yarnaby = 13
    }

    /// <summary>
    /// Playable entry point: Luna Playground fields, the store rules and the game's sound cues.
    ///
    /// End Mode 0 = tutorial complete, 1 = click count, 2 = time limit. When the rule fires gameplay freezes and
    /// the player is sent to the store - or, with "Show Endgame" on, the endgame screen is shown first (its PLAY
    /// NOW button, or the optional auto timer, then redirects). Modes 1/2 may fire mid-tutorial; after the
    /// tutorial the player keeps playing freely until they fire. Clicks count every pointer-down on screen,
    /// including taps the tutorial blocker swallows.
    /// </summary>
    public sealed class N99Playable : MonoBehaviour
    {
        [LunaPlaygroundField("End Mode (0=Tutorial done, 1=Clicks, 2=Time)", 0, "Store Rules")]
        [Range(0, 2)] public int EndMode = 0;
        [LunaPlaygroundField("Click Count (mode 1)", 1, "Store Rules")]
        public int ClickCount = 10;
        [LunaPlaygroundField("Time Limit seconds (mode 2)", 2, "Store Rules")]
        public float TimeLimit = 30f;
        [LunaPlaygroundField("Show Endgame before store", 3, "Store Rules")]
        public bool ShowEndgame = false;
        [LunaPlaygroundField("Endgame auto store seconds (0 = only on tap)", 4, "Store Rules")]
        public float EndgameAutoStore = 0f;
        [LunaPlaygroundField("Delay after tutorial done seconds (mode 0)", 5, "Store Rules")]
        public float TutorialEndDelay = 2f;

        [LunaPlaygroundAsset("BGM", 6, "Look & Sound")] public AudioClip BGM;
        [LunaPlaygroundAsset("Background", 7, "Look & Sound")] public Texture2D Background;

        [LunaPlaygroundField("First Monster", 8, "Tutorial")]
        public TutorialMonster FirstMonster = TutorialMonster.VerityMonster;

        [Header("Refs")]
        [SerializeField] private N99TutorialRunner tutorial;
        [SerializeField] private PalettePanelController palette;
        [SerializeField] private CharacterPlacementController placement;
        [SerializeField] private DragController drag;
        [SerializeField] private PointerGestureInput gesture;
        [SerializeField] private N99EndgameView endgame;
        [SerializeField] private SpriteRenderer backgroundRenderer;

        [Header("Audio (game cues)")]
        [SerializeField] private AudioSource sfxSource;
        [SerializeField] private AudioSource musicSource;
        [Tooltip("SO_Audio_Click -> ClickSound2.wav, volume 0.6")]
        [SerializeField] private AudioClip clickSound;
        [SerializeField] private float clickVolume = 0.6f;
        [Tooltip("SO_Audio_BodyImpact -> Kick.wav, volume 1")]
        [SerializeField] private AudioClip impactSound;
        [SerializeField] private float impactVolume = 1f;

        private int _clicks;
        private float _startTime;
        private bool _ended;
        private bool _redirected;
        private float _endAt = -1f;

        public bool HasEnded => this._ended;

        public void Configure(N99TutorialRunner runner, PalettePanelController paletteController, CharacterPlacementController placementController,
            DragController dragController, PointerGestureInput gestureInput, N99EndgameView endgameView, SpriteRenderer bg,
            AudioSource sfx, AudioSource music, AudioClip click, AudioClip impact)
        {
            this.tutorial = runner;
            this.palette = paletteController;
            this.placement = placementController;
            this.drag = dragController;
            this.gesture = gestureInput;
            this.endgame = endgameView;
            this.backgroundRenderer = bg;
            this.sfxSource = sfx;
            this.musicSource = music;
            this.clickSound = click;
            this.impactSound = impact;
        }

        private void OnEnable()
        {
            if (this.tutorial) this.tutorial.Completed += this.OnTutorialCompleted;
            if (this.palette) this.palette.ButtonClicked += this.PlayClick;
            CharacterImpactSensor.HardImpact += this.OnHardImpact;
        }

        private void OnDisable()
        {
            if (this.tutorial) this.tutorial.Completed -= this.OnTutorialCompleted;
            if (this.palette) this.palette.ButtonClicked -= this.PlayClick;
            CharacterImpactSensor.HardImpact -= this.OnHardImpact;
        }

        private void Start()
        {
            this._startTime = Time.unscaledTime;
            // N99TutorialRunner starts later (execution order 1000).
            if (this.tutorial) this.tutorial.SetFirstMonster(this.FirstMonster);

            // the default value is the scene's own TiledBackground: only rebuild the sprite when Luna swapped it
            if (this.Background && this.backgroundRenderer
                && (!this.backgroundRenderer.sprite || this.backgroundRenderer.sprite.texture != this.Background))
            {
                Texture2D tex = this.Background;
                tex.wrapMode = TextureWrapMode.Repeat;
                tex.filterMode = FilterMode.Point;
                Sprite s = Sprite.Create(tex, new Rect(0, 0, tex.width, tex.height), new Vector2(0.5f, 0.5f), 100f, 0, SpriteMeshType.FullRect);
                Vector2 size = this.backgroundRenderer.size;
                this.backgroundRenderer.sprite = s;
                this.backgroundRenderer.size = size;
            }

            if (this.musicSource && this.BGM)
            {
                this.musicSource.clip = this.BGM;
                this.musicSource.loop = true;
                this.musicSource.Play();
            }

            if (this.endgame)
            {
                this.endgame.Hide();
                this.endgame.PlayNowPressed += this.Redirect;
            }
        }

        private void Update()
        {
            if (this._ended) return;

            if (this._endAt >= 0f && Time.unscaledTime >= this._endAt)
            {
                this.EndGame();
                return;
            }

            if (LegacyPointer.AnyPressThisFrame())
            {
                this._clicks++;
                if (this.EndMode == 1 && this._clicks >= Mathf.Max(1, this.ClickCount))
                {
                    this.EndGame();
                    return;
                }
            }

            if (this.EndMode == 2 && Time.unscaledTime - this._startTime >= Mathf.Max(0f, this.TimeLimit))
            {
                this.EndGame();
            }
        }

        private void OnTutorialCompleted()
        {
            if (this.EndMode != 0) return;
            // Let the last step's result play out (the tutorial overlay is already gone) before the store.
            if (this.TutorialEndDelay > 0f) this._endAt = Time.unscaledTime + this.TutorialEndDelay;
            else this.EndGame();
        }

        /// <summary>The store rule fired: freeze gameplay, then endgame screen or straight to the store.</summary>
        public void EndGame()
        {
            if (this._ended) return;
            this._ended = true;

            if (this.tutorial) this.tutorial.Abort();
            if (this.placement) this.placement.InputEnabled = false;
            if (this.drag) this.drag.enabled = false;
            if (this.gesture) this.gesture.enabled = false;

            N99LunaBridge.GameEnded();

            if (this.ShowEndgame && this.endgame)
            {
                this.endgame.Show(this.EndgameAutoStore);
                return;
            }

            this.Redirect();
        }

        private void Redirect()
        {
            this.PlayClick();
            if (!this._ended)
            {
                this._ended = true;
                N99LunaBridge.GameEnded();
            }
            // InstallFullGame may be called again from the endgame button; the store opens each time it is asked.
            this._redirected = true;
            N99LunaBridge.InstallFullGame();
        }

        public bool Redirected => this._redirected;

        private void PlayClick()
        {
            if (this.sfxSource && this.clickSound) this.sfxSource.PlayOneShot(this.clickSound, this.clickVolume);
        }

        private void OnHardImpact(CharacterImpact impact)
        {
            if (this.sfxSource && this.impactSound) this.sfxSource.PlayOneShot(this.impactSound, this.impactVolume);
        }

        /// <summary>For inert UI buttons wired in the scene (tabs, toolbar, top-right buttons).</summary>
        public void OnInertButton() => this.PlayClick();
    }
}
