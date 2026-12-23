using UnityEngine;
using UnityEngine.Serialization;
using UnityEngine.UI;

public enum SPSCharacter
{
    Z1, Z2, Z3, Z4, Z5, Z6, Z7, Z8,
    Normal1, Normal2, Normal3, Normal4, Normal5, Normal6, Normal7, Normal8
}

public class LunaController : MonoBehaviour
{
    [FormerlySerializedAs("playerSkin"), LunaPlaygroundField("Player 1", -1, "Character")] public SPSCharacter player1 = SPSCharacter.Z8;
    [FormerlySerializedAs("playerSkin2"), LunaPlaygroundField("Player 2", -1, "Character")] public SPSCharacter player2 = SPSCharacter.Z8;
    [FormerlySerializedAs("playerSkin3"), LunaPlaygroundField("Player 3", -1, "Character")] public SPSCharacter player3 = SPSCharacter.Z8;
    [LunaPlaygroundField("Opponent - Level 1", -1, "Character")] public SPSCharacter opponent1 = SPSCharacter.Z1;
    [LunaPlaygroundField("Opponent - Level 2", -1, "Character")] public SPSCharacter opponent2 = SPSCharacter.Z2;
    [LunaPlaygroundField("Opponent - Level 3", -1, "Character")] public SPSCharacter opponent3 = SPSCharacter.Z4;
    [LunaPlaygroundField("Delay Attack 1"), Min(0f)] public float delayAttack1;
    [LunaPlaygroundField("Delay Attack 2"), Min(0f)] public float delayAttack2;
    [LunaPlaygroundField("Delay Attack 3"), Min(0f)] public float delayAttack3;
    [LunaPlaygroundField("Limit Time Play")] public bool UseTime;
    [LunaPlaygroundField("Time Play"), Min(0f)] public float TimePlay = 60f;
    [LunaPlaygroundField("Limit Click")] public bool LimitClick;
    [LunaPlaygroundField("Max Click"), Min(1)] public int MaxClick = 5;
    [LunaPlaygroundField("App Name")] public string AppName = "SPS\nARENA";
    [LunaPlaygroundAsset("App Image")] public Texture2D AppImage;
    [LunaPlaygroundAsset("BG")] public Texture2D BG;
    [LunaPlaygroundAsset("BGM")] public AudioClip BGM;

    [SerializeField] private RawImage background;
    [FormerlySerializedAs("arenaGrid"), SerializeField] private GameObject valleyBackdrop;
    [SerializeField] private RawImage panorama;
    [SerializeField] private AudioSource musicSource;
    [SerializeField] private TMPro.TextMeshProUGUI appNameLabel;
    [SerializeField] private RawImage appIcon;
    [SerializeField] private GameObject endCard;
    [SerializeField] private GameObject endUI;
    [SerializeField] private RectTransform installSign;
    private Vector3 installBaseScale;
    private float pulseTime;
    [SerializeField] private Button[] ctaButtons;
    private int clickCount;
    private float playSeconds;
    private bool timeExpired;

    public SPSCharacter PlayerSkinForRound(int round)
    {
        return round == 0 ? player1 : round == 1 ? player2 : player3;
    }

    public float AttackDelayForRound(int round)
    {
        return Mathf.Max(0f, round == 0 ? delayAttack1 : round == 1 ? delayAttack2 : delayAttack3);
    }

    private void Awake()
    {
        installBaseScale = installSign.localScale;
        foreach (Button button in ctaButtons)
            button.onClick.AddListener(OpenStore);
    }

    private void Start()
    {
        ApplyBackground();
        if (!string.IsNullOrEmpty(AppName)) appNameLabel.text = AppName.Replace("\\n", "\n");
        if (AppImage) appIcon.texture = AppImage;
        if (BGM)
        {
            musicSource.clip = BGM;
            // Playworks can reset the source volume when assigning a new clip.
            musicSource.volume = .4f;
            musicSource.loop = true;
            musicSource.Play();
        }
    }

    private void ApplyBackground()
    {
        // Match the Valley framing for 3:1 artwork. LayoutController fits other images to the screen.
        // Luna can round 768x256 to 512x171 during texture export.
        bool usePanorama = !BG || Mathf.Abs(BG.width - 3 * BG.height) <= 2;
        if (BG) (usePanorama ? panorama : background).texture = BG;
        valleyBackdrop.SetActive(usePanorama);
        background.gameObject.SetActive(!usePanorama);
    }

    private void Update()
    {
        if (installSign.gameObject.activeInHierarchy)
        {
            pulseTime = Mathf.Repeat(pulseTime + Time.unscaledDeltaTime, 1f);
            float scale = 1f + .05f * (1f - Mathf.Cos(2f * Mathf.PI * pulseTime));
            installSign.localScale = installBaseScale * scale;
        }

        // TimePlay only signals Luna and enables the CTA. Gameplay continues.
        if (timeExpired) return;
        playSeconds += Time.unscaledDeltaTime;
        if (playSeconds < TimePlay) return;
        timeExpired = true;
        Luna.Unity.LifeCycle.GameEnded();
        if (UseTime) ShowEndCard();
    }

    public void OnGestureReleased(bool swiped)
    {
        // The gesture reaching MaxClick only enables the CTA for the next one.
        if (endCard.activeSelf)
        {
            if (swiped) OpenStore();
            return;
        }
        if (!LimitClick) return;
        clickCount++;
        if (clickCount >= Mathf.Max(1, MaxClick)) ShowEndCard();
    }

    public void ShowEndUI()
    {
        ShowEndCard();
        // Some Playworks exports omit the reference to the inactive child.
        if (!endUI) endUI = endCard.transform.Find("EndUI").gameObject;
        endUI.SetActive(true);
    }

    private void ShowEndCard()
    {
        endCard.SetActive(true);
    }

    private void OpenStore()
    {
        Luna.Unity.Playable.InstallFullGame();
    }
}
