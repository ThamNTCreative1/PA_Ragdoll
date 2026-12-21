using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public enum SPSCharacter
{
    Z1, Z2, Z3, Z4, Z5, Z6, Z7, Z8,
    Normal1, Normal2, Normal3, Normal4, Normal5, Normal6, Normal7, Normal8
}

public class LunaController : MonoBehaviour
{
    [LunaPlaygroundField("Santa attacker")] public SPSCharacter attackerSkin=SPSCharacter.Z1;
    [LunaPlaygroundField("Elf - icicle")] public SPSCharacter icicleSkin=SPSCharacter.Z2;
    [LunaPlaygroundField("Elf - lava")] public SPSCharacter lavaSkin=SPSCharacter.Z5;
    [LunaPlaygroundField("Santa - hammer")] public SPSCharacter hammerSkin=SPSCharacter.Z3;
    [LunaPlaygroundField("Card 1 - elf")] public SPSCharacter cardOne=SPSCharacter.Z6;
    [LunaPlaygroundField("Card 2 - Santa")] public SPSCharacter cardTwo=SPSCharacter.Z7;
    [LunaPlaygroundField("Card 3 - elf")] public SPSCharacter cardThree=SPSCharacter.Z8;
    [LunaPlaygroundAsset("BGM")] public AudioClip BGM;
    [LunaPlaygroundField("Limit Time Play?")] public bool UseTime;
    [LunaPlaygroundField("Time Play")] public float TimePlay;
    [LunaPlaygroundField("Limit Click")] public bool LimitClick;
    [LunaPlaygroundField("Max Click"), Min(1)] public int MaxClick = 5;

    [SerializeField] private AudioSource musicSource;
    [SerializeField] private List<Button> CTA;
    [SerializeField] private GameObject endCard;
    private int clickCount;

    public void RegisterScreenPress()
    {
        if (!LimitClick || endCard.activeSelf) return;
        clickCount++;
        if (clickCount >= Mathf.Max(1, MaxClick)) ShowEndCard();
    }

    private void Start()
    {
        if (musicSource)
        {
            musicSource.clip = BGM;
            if (BGM && !musicSource.isPlaying) musicSource.Play();
        }
        CTA.ForEach(b => b.onClick.AddListener(ClickCTA));
        StartCoroutine(EndGame());
    }
    public void ShowEndCard()
    {
        endCard.SetActive(true);
    }
    private void ClickCTA()
    {
        Luna.Unity.Playable.InstallFullGame();
    }
    private IEnumerator EndGame()
    {
        yield return new WaitForSeconds(TimePlay);
        Luna.Unity.LifeCycle.GameEnded();
        if (UseTime) ShowEndCard();
    }
}
