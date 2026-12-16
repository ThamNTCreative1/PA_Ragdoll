using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

// Luồng: chọn SCP -> spawn (vùng cam) -> chọn vũ khí -> Tap to fight -> battle 1 (ngẫu nhiên)
// -> chọn người -> spawn (vùng xanh) -> chọn vũ khí -> Tap to fight -> CTA. Hết autoStoreTime -> CTA.
public class GameFlow : MonoBehaviour
{
    [Header("Luna Playground (mục mặc định)")]
    [LunaPlaygroundField("Time End", 0)]
    public float autoStoreTime = 60f;
    [LunaPlaygroundAsset("BGM", 1)]
    public AudioClip bgmClip;        // nhạc nền, thay được trên Luna Playground
    [LunaPlaygroundField("CTA To Fight 1", 2)]
    public bool ctaFight1 = false;   // bấm FIGHT lần 1 -> mở store
    [LunaPlaygroundField("CTA End 1", 3)]
    public bool ctaEnd1 = false;     // trận 1 kết thúc (thắng/thua) -> mở store
    [LunaPlaygroundField("CTA To Fight 2", 4)]
    public bool ctaFight2 = true;    // bấm FIGHT lần 2 -> end game + store (tắt = đánh trận 2 rồi mới end)
    [LunaPlaygroundField("CTA Choose Weapon", 5)]
    public bool ctaWeapon = false;   // chọn vũ khí (lượt 1 hoặc 2) -> mở store
    [LunaPlaygroundField("Winner Side (0 Random, 1 Human, 2 Monster)", 6)]
    public int winnerSide = 0;
    [LunaPlaygroundField("Background Index", 7)]
    public int bgIndex = 0;          // chọn trong bgOptions (builder gán)
    public Sprite[] bgOptions;
    public string hostileWinText = "SCP WIN!";
    public string humanWinText = "HUMANS WIN!";
    public AudioClip morphClip;        // nổ + quái gầm, phát khi quái hiện hình
    public AudioClip morphChargeClip;  // kim chạm + xì khói + tia điện, phát khi bắt đầu biến hình
    public float morphTime = 1.2f;     // thời gian hoạt cảnh biến hình (giây), 0 = đổi ngay
    public Sprite fxRing, fxGlow, fxDot;
    public AudioClip[] powerClips;     // tiếng chiêu, thứ tự theo PowerFx.Sfx*

    [Header("Config")]
    public int maxSpawn = 3;
    public float battleTimeout = 15f;
    public float groundY = -3f;
    public int hintWeapon = 2;
    public int hintNeutral = 1; // ô cột phải của panel trái -> mũi tên không che ô khác
    int hintDir;
    // Các bước tutorial; hintDone[bước] = true khi người chơi đã làm bước đó -> không hiện mũi tên lại.
    const int HintHostileBtn = 1, HintZoneH = 2, HintNeutralBtn = 3, HintZoneN = 4, HintWeaponBtn = 5, HintUnit = 6, HintFight = 7;
    readonly bool[] hintDone = new bool[8];
    // Ô mũi tên đang chỉ (lượt 2 đổi sang ô khác lượt 1) + ô người chơi đã chọn ở lượt 1.
    int hintN = -1, hintW = -1;
    int pickedN1 = -1, pickedW1 = -1;
    // Lượt 2: trang bị vũ khí xong -> chờ chút cho thấy hiệu ứng rồi hiện end card (không đánh trận 2).
    public float round2EndDelay = 1.2f;
    float endDelayT = -1f;

    [Header("Data")]
    public UnitDef topDef;
    public UnitDef[] hostileDefs;
    public UnitDef[] neutralDefs;
    public WeaponDef[] weapons;
    public WeaponDef topWeapon;
    public float topX = -3.4f;
    public float ledgeY = 0.6f;

    [Header("Scene")]
    public Camera cam;
    public Transform bg;
    public float bgFloorFromCenter = 4.36f;
    public float bgHeightAboveFloor = 12.46f;
    public float bgHalfWidth = 14.4f;
    public Unit top;
    public Unit[] hostileUnits;
    public Unit[] neutralUnits;
    public Bullet[] bullets;
    public SpriteRenderer zoneNeutral;
    public SpriteRenderer zoneHostile;

    [Header("UI")]
    public RectTransform canvasRect;
    public CanvasGroup neutralPanel;
    public CanvasGroup hostilePanel;
    public RectTransform weaponPanel;
    public Button[] neutralButtons;
    public Button[] hostileButtons;
    public Button[] weaponButtons;
    public GameObject[] neutralSel;
    public GameObject[] hostileSel;
    public GameObject[] weaponSel;
    public RectTransform hand;
    public GameObject tapToFight;
    public Text resultText;
    public GameObject endCard;

    [Header("Audio")]
    public AudioSource sfx;
    public AudioSource bgm;
    public AudioClip clickClip, pickWeaponClip, dropClip, scpSpawnClip, humanSpawnClip;
    public AudioClip hitClip, punchClip, deathClip, fightClip, winClip;

    [Header("Explosive barrel")]
    public SpriteRenderer barrel;
    public SpriteRenderer fxOuter;
    public SpriteRenderer fxInner;
    public AudioClip explodeClip;
    public float barrelTrigger = 0.9f;  // SCP lại gần trong khoảng này thì nổ
    public float barrelRadius = 2.8f;
    public float barrelDamage = 280f;

    [HideInInspector] public bool battle;
    bool barrelExploded;
    float fxT = 9f;
    MorphFx morphFx;
    PowerFx power;

    public List<Unit> Units { get { return all; } }

    // null nếu scene không có sprite hiệu ứng (các biến thể cũ) -> quái đánh thường như trước.
    public PowerFx Power
    {
        get
        {
            if (power == null && fxRing != null && fxGlow != null && fxDot != null)
            {
                if (morphFx == null) morphFx = new MorphFx(fxRing, fxGlow, fxDot, neutralUnits.Length);
                power = new PowerFx(this, morphFx, fxDot);
            }
            return power;
        }
    }

    public void PlayPower(int i)
    {
        if (powerClips != null && i < powerClips.Length) PlaySfxGated(powerClips[i]);
    }
    Color fxCol1 = new Color(1f, 0.45f, 0.1f);
    Color fxCol2 = new Color(1f, 0.95f, 0.5f);
    float playTime;
    bool zoneHostileDone;
    bool zoneNeutralDone;
    float shakeT;
    Vector3 camBase;

    // phase 1: SCP -> người -> vũ khí -> fight. phase 2: người -> vũ khí -> fight = CTA.
    int phase = 1;
    int selSide;      // 1 = Hostile, 2 = Neutral
    int selUnit = -1;
    int spawnedH;
    int spawnedN;
    int weaponIdx = -1;
    bool started;
    bool ended;
    bool resolving;
    float battleT;
    float sfxGate;
    int lastW, lastH;
    Rect zoneN, zoneH;
    readonly List<Unit> all = new List<Unit>();
    WaitForSeconds resultWait;
    CanvasGroup weaponGroup;

    void Start()
    {
        // Ẩn UI kết thúc trước tiên: nếu phần dưới có lỗi thì cũng không hiện end card nhầm.
        if (endCard != null) endCard.SetActive(false);
        if (resultText != null) resultText.gameObject.SetActive(false);
        resultWait = new WaitForSeconds(1.8f);
        weaponGroup = weaponPanel.GetComponent<CanvasGroup>();
        if (bgOptions != null && bgIndex >= 0 && bgIndex < bgOptions.Length && bgOptions[bgIndex] != null)
        {
            SpriteRenderer bsr = bg.GetComponent<SpriteRenderer>();
            if (bsr != null) bsr.sprite = bgOptions[bgIndex];
        }
        if (bgm != null && bgmClip != null)
        {
            bgm.clip = bgmClip;
            bgm.Play();
        }
        all.Add(top);
        for (int i = 0; i < hostileUnits.Length; i++) all.Add(hostileUnits[i]);
        for (int i = 0; i < neutralUnits.Length; i++) all.Add(neutralUnits[i]);
        for (int i = 0; i < all.Count; i++)
        {
            all[i].flow = this;
            all[i].alive = false;
            all[i].gameObject.SetActive(false);
        }
        for (int i = 0; i < bullets.Length; i++) bullets[i].gameObject.SetActive(false);

        top.Setup(topDef, 0, new Vector3(topX, ledgeY, 0f));
        top.stationary = true;
        top.GiveWeapon(topWeapon, false);

        for (int i = 0; i < hostileButtons.Length; i++)
        {
            int k = i;
            hostileButtons[i].onClick.AddListener(() => PickUnit(1, k));
        }
        for (int i = 0; i < neutralButtons.Length; i++)
        {
            int k = i;
            neutralButtons[i].onClick.AddListener(() => PickUnit(2, k));
        }
        for (int i = 0; i < weaponButtons.Length; i++)
        {
            int k = i;
            weaponButtons[i].onClick.AddListener(() => PickWeapon(k));
        }

        zoneN = new Rect(-7.8f, groundY - 0.5f, 5.2f, 3.9f);
        zoneH = new Rect(2.6f, groundY - 0.5f, 5.2f, 3.9f);
        PlaceZone(zoneNeutral, zoneN);
        PlaceZone(zoneHostile, zoneH);

        Button fightBtn = tapToFight.GetComponent<Button>();
        if (fightBtn != null) fightBtn.onClick.AddListener(OnFightButton);
        tapToFight.SetActive(false);
        if (fxOuter != null) fxOuter.enabled = false;
        if (fxInner != null) fxInner.enabled = false;
        resultText.gameObject.SetActive(false);
        endCard.SetActive(false);
        hintN = hintNeutral;
        hintW = hintWeapon;
        RefreshSelection();
        Layout();
    }

    void PlaceZone(SpriteRenderer sr, Rect r)
    {
        sr.transform.position = new Vector3(r.center.x, r.center.y, 0f);
        sr.size = new Vector2(r.width, r.height);
    }

    void Update()
    {
        if (Screen.width != lastW || Screen.height != lastH) Layout();
        // Tự đếm giờ (không dùng Time.timeSinceLevelLoad - trên Luna có thể tính cả thời gian tải trang).
        // Kẹp dt để frame đầu dài do tải không ăn hết thời gian; Time End <= 0 = tắt hẹn giờ.
        playTime += Mathf.Min(Time.unscaledDeltaTime, 0.1f);
        if (!ended && autoStoreTime > 0f && playTime >= autoStoreTime)
        {
            Debug.Log("[Flow] Time End " + autoStoreTime + "s -> EndGame");
            EndGame();
        }
        if (endDelayT > 0f && !ended)
        {
            endDelayT -= Time.deltaTime;
            if (endDelayT <= 0f) EndGame();
        }
        HandleInput();
        if (battle && !ended) TickBattle();
        UpdateHint();
        UpdateFx();
        sfxGate -= Time.deltaTime;
    }

    // ---------- Input ----------
    void HandleInput()
    {
        if (!Input.GetMouseButtonDown(0)) return;
        if (!started)
        {
            started = true;
            LunaBridge.GameStarted();
        }
        if (ended)
        {
            LunaBridge.InstallFullGame();
            return;
        }
        if (battle || resolving || endDelayT > 0f) return;
        if (PointerOverUI()) return;

        Vector3 w = cam.ScreenToWorldPoint(Input.mousePosition);
        // Đang cầm vũ khí: tap vào 1 người để trang bị cho riêng người đó.
        if (weaponIdx >= 0)
        {
            Unit u = NeutralAt(w);
            if (u != null)
            {
                hintDone[HintUnit] = true;
                WeaponDef wd = weapons[weaponIdx];
                if (wd.morphSprite != null)
                {
                    if (u.morphed) return;
                    StartMorph(u, wd);
                }
                else
                {
                    if (u.morphed) return; // đã thành quái thì đánh tay không
                    u.GiveWeapon(wd, true);
                    PlaySfx(pickWeaponClip);
                    PlaySfx(dropClip);
                }
                // Lượt 2: chọn nhân vật -> chọn vũ khí -> end card.
                if (phase == 2) endDelayT = round2EndDelay > 0f ? round2EndDelay : 0.01f;
            }
            return;
        }
        if (selUnit >= 0)
        {
            Rect z = selSide == 1 ? zoneH : zoneN;
            int count = selSide == 1 ? spawnedH : spawnedN;
            if (count < maxSpawn && z.Contains(new Vector2(w.x, w.y)))
            {
                Spawn(Mathf.Clamp(w.x, z.xMin + 0.4f, z.xMax - 0.4f));
                return;
            }
        }
        // Bắt đầu đánh chỉ bằng nút FIGHT (tap màn hình không còn bắt đầu trận).
    }

    void StartMorph(Unit u, WeaponDef wd)
    {
        if (morphTime <= 0f || fxRing == null || fxGlow == null || fxDot == null)
        {
            u.Morph(wd);
            Puff(u.transform.position + new Vector3(0f, wd.morphHeight * 0.5f, 0f), wd.morphColor);
            PlaySfx(morphClip != null ? morphClip : pickWeaponClip);
            return;
        }
        if (morphFx == null) morphFx = new MorphFx(fxRing, fxGlow, fxDot, neutralUnits.Length);
        u.BeginMorph(wd, morphTime);
        morphFx.Begin(u, wd.morphColor);
        PlaySfx(morphChargeClip != null ? morphChargeClip : pickWeaponClip);
    }

    // Unit gọi khi hết hoạt cảnh và đã đổi thành quái.
    public void OnMorphDone(Unit u, WeaponDef wd)
    {
        morphFx.Burst(u, wd.morphColor);
        PlaySfx(morphClip);
    }

    bool AnyMorphing()
    {
        for (int i = 0; i < neutralUnits.Length; i++)
            if (neutralUnits[i].alive && neutralUnits[i].Morphing) return true;
        return false;
    }

    void LateUpdate()
    {
        if (morphFx == null) return;
        if (power != null) power.Tick(Time.deltaTime);
        morphFx.Tick(Time.deltaTime, cam);
        shakeT = Mathf.Max(shakeT, morphFx.ShakeRequest);
        morphFx.ShakeRequest = 0f;
    }

    void OnFightButton()
    {
        if (!started)
        {
            started = true;
            LunaBridge.GameStarted();
        }
        if (ended)
        {
            LunaBridge.InstallFullGame();
            return;
        }
        if (battle || resolving || !ReadyToFight()) return;
        hintDone[HintFight] = true;
        PlaySfx(clickClip);
        if (phase == 1 && ctaFight1) LunaBridge.InstallFullGame();
        StartFight();
    }

    bool PointerOverUI()
    {
        EventSystem es = EventSystem.current;
        if (es == null) return false;
        if (es.IsPointerOverGameObject()) return true;
        if (Input.touchCount > 0 && es.IsPointerOverGameObject(Input.GetTouch(0).fingerId)) return true;
        return false;
    }

    void PickUnit(int side, int i)
    {
        if (ended || battle || resolving || !SideEnabled(side)) return;
        if (!started)
        {
            started = true;
            LunaBridge.GameStarted();
        }
        selSide = side;
        selUnit = i;
        hintDone[side == 1 ? HintHostileBtn : HintNeutralBtn] = true;
        if (side == 2 && phase == 1) pickedN1 = i;
        weaponIdx = -1; // chế độ spawn và chế độ trang bị loại trừ nhau
        PlaySfx(clickClip);
        RefreshSelection();
    }

    // Hostile: chỉ phase 1. Neutral: phase 1 sau khi đã có SCP, hoặc phase 2.
    bool SideEnabled(int side)
    {
        if (side == 1) return phase == 1;
        return phase == 2 || spawnedH > 0;
    }

    bool WeaponEnabled()
    {
        return CountNeutral(false) > 0;
    }

    // Số người (không tính TOP) còn sống; armedOnly = chỉ đếm người đã có vũ khí.
    int CountNeutral(bool armedOnly)
    {
        int c = 0;
        for (int i = 0; i < neutralUnits.Length; i++)
        {
            Unit u = neutralUnits[i];
            if (u.alive && (!armedOnly || u.weaponDef != null || u.morphed)) c++;
        }
        return c;
    }

    Unit FirstUnarmed()
    {
        for (int i = 0; i < neutralUnits.Length; i++)
            if (neutralUnits[i].alive && neutralUnits[i].weaponDef == null) return neutralUnits[i];
        return null;
    }

    Unit NeutralAt(Vector3 w)
    {
        Unit best = null;
        float bd = 1.3f; // nửa bề ngang vùng tap nhận vũ khí (cũ 0.9)
        for (int i = 0; i < neutralUnits.Length; i++)
        {
            Unit u = neutralUnits[i];
            if (!u.alive) continue;
            Vector3 p = u.transform.position;
            if (w.y < p.y - 0.7f || w.y > p.y + u.Height + 0.8f) continue;
            float d = Mathf.Abs(w.x - p.x);
            if (d < bd)
            {
                bd = d;
                best = u;
            }
        }
        return best;
    }

    void PickWeapon(int i)
    {
        if (ended || battle || resolving || !WeaponEnabled()) return;
        if (!started)
        {
            started = true;
            LunaBridge.GameStarted();
        }
        // Chọn vũ khí -> chờ tap vào người để trang bị (TOP giữ SMG, SCP tay không).
        weaponIdx = i;
        selUnit = -1;
        hintDone[HintWeaponBtn] = true;
        if (phase == 1) pickedW1 = i;
        PlaySfx(clickClip);
        RefreshSelection();
        if (ctaWeapon) LunaBridge.InstallFullGame();
    }

    void Spawn(float x)
    {
        bool hostile = selSide == 1;
        Unit[] pool = hostile ? hostileUnits : neutralUnits;
        UnitDef[] defs = hostile ? hostileDefs : neutralDefs;
        for (int i = 0; i < pool.Length; i++)
        {
            if (pool[i].gameObject.activeSelf) continue;
            pool[i].Setup(defs[selUnit], hostile ? 1 : 0, new Vector3(x, groundY, 0f));
            hintDone[hostile ? HintZoneH : HintZoneN] = true;
            if (hostile)
            {
                spawnedH++;
                PlaySfx(scpSpawnClip);
            }
            else
            {
                spawnedN++;
                PlaySfx(humanSpawnClip);
            }
            RefreshSelection();
            return;
        }
    }

    bool ReadyToFight()
    {
        if (phase == 1 && spawnedH == 0) return false;
        if (AnyMorphing()) return false; // chờ biến hình xong mới cho đánh
        return spawnedN > 0 && CountNeutral(true) > 0;
    }

    // ---------- Battle ----------
    void StartFight()
    {
        if (phase == 2 && ctaFight2)
        {
            battle = true;
            EndGame();
            return;
        }
        battle = true;
        battleT = 0f;
        PlaySfx(fightClip);
        // Kết quả ngẫu nhiên: tung đồng xu chọn phe được buff, cân theo số lượng mỗi bên.
        bool favorHumans = winnerSide == 1 ? true : winnerSide == 2 ? false : Random.value < 0.5f;
        float ratio = (float)CountAlive(1) / Mathf.Max(1f, (float)CountAlive(0));
        for (int i = 0; i < all.Count; i++)
        {
            Unit u = all[i];
            if (!u.alive) continue;
            if (u.team == 0) u.dmgMul = (favorHumans ? 1.2f : 0.55f) * Mathf.Max(1f, ratio);
            else u.dmgMul = (favorHumans ? 0.8f : 2.4f) / Mathf.Max(0.5f, ratio);
        }
    }

    void TickBattle()
    {
        battleT += Time.deltaTime;
        if (!barrelExploded && barrel != null)
        {
            float bx = barrel.bounds.center.x;
            for (int i = 0; i < hostileUnits.Length; i++)
            {
                Unit h = hostileUnits[i];
                if (h.alive && Mathf.Abs(h.transform.position.x - bx) < barrelTrigger)
                {
                    ExplodeBarrel();
                    break;
                }
            }
        }
        int a = CountAlive(0);
        int b = CountAlive(1);
        if (a == 0 || b == 0 || battleT > battleTimeout) StartCoroutine(ResolveBattle(a, b));
    }

    IEnumerator ResolveBattle(int a, int b)
    {
        battle = false;
        resolving = true;
        if (power != null) power.Clear();
        bool scpWin = b > 0 && (a == 0 || HpFrac(1) >= HpFrac(0));
        resultText.text = scpWin ? hostileWinText : humanWinText;
        resultText.gameObject.SetActive(true);
        PlaySfx(winClip);
        if (phase == 1 && ctaEnd1) LunaBridge.InstallFullGame();
        yield return resultWait;
        if (phase == 2)
        {
            // Trận 2 chỉ diễn ra khi tắt CTA To Fight 2 -> đánh xong thì end game.
            resolving = false;
            EndGame();
            yield break;
        }
        resultText.gameObject.SetActive(false);
        for (int i = 0; i < bullets.Length; i++) bullets[i].gameObject.SetActive(false);
        for (int i = 0; i < all.Count; i++)
        {
            all[i].dmgMul = 1f;
            if (all[i].gameObject.activeSelf) all[i].Revive();
        }
        // Đặt lại thùng nổ cho lượt 2
        barrelExploded = false;
        if (barrel != null) barrel.enabled = true;
        phase = 2;
        // Lượt 2: hướng dẫn lại từ đầu, chỉ vào nhân vật + vũ khí KHÁC lượt 1.
        for (int i = 0; i < hintDone.Length; i++) hintDone[i] = false;
        // Panel người 2 cột: đi xuống ô cùng cột (step 2) để mũi tên không đè ô bên cạnh.
        hintN = OtherIndex(hintN, pickedN1, neutralButtons.Length, 2);
        hintW = OtherIndex(hintW, pickedW1, weaponButtons.Length, 1);
        selSide = 0;
        selUnit = -1;
        spawnedN = 0;
        weaponIdx = -1;
        resolving = false;
        RefreshSelection();
    }

    // Ô kế tiếp (vòng tròn) khác cả ô đã chỉ lẫn ô người chơi đã chọn ở lượt 1.
    int OtherIndex(int hinted, int picked, int count, int step)
    {
        if (count <= 1) return hinted;
        // Ưu tiên ô cùng cột phía dưới (hinted + step, + 2*step...).
        for (int i = hinted + step; i < count; i += step)
            if (i != picked) return i;
        for (int i = hinted - step; i >= 0; i -= step)
            if (i != picked) return i;
        for (int k = 1; k <= count; k++)
        {
            int i = (hinted + k) % count;
            if (i != hinted && i != picked) return i;
        }
        return hinted;
    }

    // Thùng đỏ nổ: gây sát thương + hất văng mọi nhân vật trong bán kính (trừ TOP trên bục).
    void ExplodeBarrel()
    {
        barrelExploded = true;
        Vector3 c = barrel.bounds.center;
        barrel.enabled = false;
        fxCol1 = new Color(1f, 0.45f, 0.1f);
        fxCol2 = new Color(1f, 0.95f, 0.5f);
        fxOuter.transform.position = c;
        fxInner.transform.position = c;
        fxT = 0f;
        shakeT = 0.35f;
        PlaySfx(explodeClip);
        for (int i = 0; i < all.Count; i++)
        {
            Unit u = all[i];
            if (!u.alive || u.stationary) continue;
            float dx = u.transform.position.x - c.x;
            float d = Mathf.Abs(dx);
            if (d > barrelRadius) continue;
            float dir = dx >= 0f ? 1f : -1f;
            u.Push(dir * (9f - d * 2f));
            u.TakeHit(barrelDamage * (1f - 0.5f * d / barrelRadius), dir);
        }
    }

    // Khói biến hình: dùng lại 2 vòng tròn của vụ nổ, đổi màu theo serum (không gây sát thương).
    void Puff(Vector3 p, Color c)
    {
        if (fxOuter == null || fxInner == null) return;
        fxCol1 = c;
        fxCol2 = Color.Lerp(c, Color.white, 0.6f);
        fxOuter.transform.position = p;
        fxInner.transform.position = p;
        fxT = 0f;
    }

    void UpdateFx()
    {
        float dt = Time.deltaTime;
        if (fxT < 0.45f)
        {
            fxT += dt;
            float k = Mathf.Clamp01(fxT / 0.45f);
            float s1 = 0.5f + k * 4.5f;
            float s2 = 0.3f + k * 3f;
            fxOuter.transform.localScale = new Vector3(s1, s1, 1f);
            fxInner.transform.localScale = new Vector3(s2, s2, 1f);
            fxOuter.color = new Color(fxCol1.r, fxCol1.g, fxCol1.b, 1f - k);
            fxInner.color = new Color(fxCol2.r, fxCol2.g, fxCol2.b, 1f - k * k);
            bool on = fxT < 0.45f;
            fxOuter.enabled = on;
            fxInner.enabled = on;
        }
        if (shakeT > 0f)
        {
            shakeT -= dt;
            float m = shakeT > 0f ? shakeT * 0.6f : 0f;
            cam.transform.position = camBase + new Vector3(Random.Range(-m, m), Random.Range(-m, m), 0f);
        }
    }

    int CountAlive(int team)
    {
        int c = 0;
        for (int i = 0; i < all.Count; i++)
            if (all[i].alive && all[i].team == team) c++;
        return c;
    }

    float HpFrac(int team)
    {
        float h = 0f;
        float m = 0f;
        for (int i = 0; i < all.Count; i++)
        {
            Unit u = all[i];
            if (!u.gameObject.activeSelf || u.team != team) continue;
            m += u.maxHp;
            if (u.alive) h += u.hp;
        }
        return m > 0f ? h / m : 0f;
    }

    public Unit FindEnemy(Unit me)
    {
        Unit best = null;
        float bd = 9999f;
        for (int i = 0; i < all.Count; i++)
        {
            Unit u = all[i];
            if (!u.alive || u.team == me.team) continue;
            float d = Mathf.Abs(u.transform.position.x - me.transform.position.x);
            if (d < bd)
            {
                bd = d;
                best = u;
            }
        }
        return best;
    }

    public void FireBullet(Unit target, Vector3 from, float dmg, WeaponDef w)
    {
        for (int i = 0; i < bullets.Length; i++)
        {
            if (bullets[i].gameObject.activeSelf) continue;
            bullets[i].Fire(target, from, dmg, w);
            return;
        }
    }

    public void PlaySfx(AudioClip c)
    {
        if (c == null || sfx == null) return;
        sfx.PlayOneShot(c, 0.8f);
    }

    // Âm lặp nhiều (bắn, trúng đòn): giới hạn 1 tiếng mỗi 0.07s để không rè.
    public void PlaySfxGated(AudioClip c)
    {
        if (c == null || sfx == null || sfxGate > 0f) return;
        sfxGate = 0.07f;
        sfx.PlayOneShot(c, 0.6f);
    }

    void EndGame()
    {
        if (ended) return;
        ended = true;
        tapToFight.SetActive(false);
        hand.gameObject.SetActive(false);
        endCard.SetActive(true);
        LunaBridge.GameEnded();
        LunaBridge.InstallFullGame();
    }

    // ---------- UI / hint ----------
    void RefreshSelection()
    {
        hostilePanel.alpha = SideEnabled(1) ? 1f : 0.45f;
        neutralPanel.alpha = SideEnabled(2) ? 1f : 0.45f;
        if (weaponGroup != null) weaponGroup.alpha = WeaponEnabled() ? 1f : 0.45f;
        for (int i = 0; i < hostileSel.Length; i++) hostileSel[i].SetActive(selSide == 1 && i == selUnit);
        for (int i = 0; i < neutralSel.Length; i++) neutralSel[i].SetActive(selSide == 2 && i == selUnit);
        for (int i = 0; i < weaponSel.Length; i++) weaponSel[i].SetActive(i == weaponIdx);
    }

    void UpdateHint()
    {
        bool idle = !battle && !resolving && !ended && endDelayT <= 0f;
        bool showFight = idle && phase == 1 && ReadyToFight(); // lượt 2 không có nút FIGHT
        if (tapToFight.activeSelf != showFight) tapToFight.SetActive(showFight);
        if (showFight)
        {
            float s = 1f + 0.08f * Mathf.Sin(Time.time * 6f);
            tapToFight.transform.localScale = new Vector3(s, s, 1f);
        }

        float pulse = 0.55f + 0.45f * Mathf.Abs(Mathf.Sin(Time.time * 3f));
        bool zoneHint = idle && selUnit >= 0;
        // Chọn xong phe quái (chuyển sang phe người / vũ khí / đánh) -> ẩn vòng cam vĩnh viễn.
        // Chọn xong phe người (chọn vũ khí / đánh) -> ẩn vòng xanh vĩnh viễn. Không hiện lại ở lượt sau.
        if (spawnedH > 0 && (selSide == 2 || weaponIdx >= 0 || battle || phase == 2)) zoneHostileDone = true;
        if (spawnedN > 0 && (weaponIdx >= 0 || battle)) zoneNeutralDone = true;
        zoneHostile.enabled = !zoneHostileDone;
        zoneNeutral.enabled = !zoneNeutralDone;
        SetZoneAlpha(zoneHostile, zoneHint && selSide == 1 && spawnedH < maxSpawn ? pulse : 0.3f);
        SetZoneAlpha(zoneNeutral, zoneHint && selSide == 2 && spawnedN < maxSpawn ? pulse : 0.3f);

        bool show = idle;
        Vector2 screen = Vector2.zero;
        bool uiTarget = false;
        int step = 0;
        if (show)
        {
            if (phase == 1 && spawnedH == 0)
            {
                if (selSide == 1 && selUnit >= 0) { step = HintZoneH; screen = ZoneScreen(zoneH); }
                else { step = HintHostileBtn; screen = UIEdge(hostileButtons[0].transform); uiTarget = true; }
            }
            else if (spawnedN == 0)
            {
                if (selSide == 2 && selUnit >= 0) { step = HintZoneN; screen = ZoneScreen(zoneN); }
                else { step = HintNeutralBtn; screen = UIEdge(neutralButtons[hintN].transform); uiTarget = true; }
            }
            else if (FirstUnarmed() != null)
            {
                // Chưa chọn vũ khí -> chỉ ô vũ khí; đã chọn -> chỉ vào người chưa có vũ khí.
                if (weaponIdx < 0) { step = HintWeaponBtn; screen = UIEdge(weaponButtons[hintW].transform); uiTarget = true; }
                else
                {
                    step = HintUnit;
                    Unit u = FirstUnarmed();
                    screen = cam.WorldToScreenPoint(u.transform.position + new Vector3(0f, u.Height + 0.4f, 0f));
                }
            }
            else
            {
                step = HintFight;
                screen = UIEdge(tapToFight.transform);
                uiTarget = true;
            }
            // Bước nào người chơi đã làm xong 1 lần thì không chỉ lại nữa (kể cả lượt 2).
            if (hintDone[step] || (phase == 2 && step == HintFight)) show = false;
        }
        if (hand.gameObject.activeSelf != show) hand.gameObject.SetActive(show);
        if (show)
        {
            Vector2 lp;
            RectTransformUtility.ScreenPointToLocalPointInRectangle(canvasRect, screen, null, out lp);
            // hintDir: 0 = trên (chỉ xuống), 1 = dưới (chỉ lên), 2 = trái (chỉ phải), 3 = phải (chỉ trái).
            if (!uiTarget) hintDir = 0;
            // Mục tiêu UI: screen là mép ô -> mũi tên sát mép (dài 108, tâm cách mép ~66 thì mũi chạm mép).
            float off = (uiTarget ? 66f : 80f) + 20f * Mathf.Abs(Mathf.Sin(Time.time * 5f));
            Vector2 d = hintDir == 0 ? new Vector2(0f, off) : (hintDir == 1 ? new Vector2(0f, -off) : (hintDir == 2 ? new Vector2(-off, 0f) : new Vector2(off, 0f)));
            float rot = hintDir == 0 ? 0f : (hintDir == 1 ? 180f : (hintDir == 2 ? 90f : -90f));
            hand.anchoredPosition = lp + d;
            hand.localEulerAngles = new Vector3(0f, 0f, rot);
        }
    }

    // Điểm giữa mép dưới (ô nằm phía trên màn hình) hoặc mép trên (ô phía dưới) của 1 ô UI.
    // Dùng rect thật, không dùng transform.position vì pivot các ô đặt ở góc.
    // Hướng đặt mũi tên chọn sao cho không che các ô khác: ô ở panel trái -> mũi tên bên phải,
    // panel phải -> bên trái, thanh trên -> bên dưới, còn lại -> bên trên.
    Vector2 UIEdge(Transform t)
    {
        RectTransform r = (RectTransform)t;
        Rect rc = r.rect;
        Vector2 c = RectTransformUtility.WorldToScreenPoint(null, r.TransformPoint(rc.center));
        float x = rc.center.x;
        float y = rc.center.y;
        if (c.x < Screen.width * 0.25f) { hintDir = 3; x = rc.xMax; }
        else if (c.x > Screen.width * 0.75f) { hintDir = 2; x = rc.xMin; }
        else if (c.y > Screen.height * 0.7f) { hintDir = 1; y = rc.yMin; }
        else { hintDir = 0; y = rc.yMax; }
        return RectTransformUtility.WorldToScreenPoint(null, r.TransformPoint(new Vector3(x, y, 0f)));
    }

    Vector2 ZoneScreen(Rect z)
    {
        return cam.WorldToScreenPoint(new Vector3(z.center.x, z.center.y, 0f));
    }

    void SetZoneAlpha(SpriteRenderer sr, float a)
    {
        Color c = sr.color;
        c.a = a;
        sr.color = c;
    }

    void Layout()
    {
        lastW = Screen.width;
        lastH = Screen.height;
        ApplyLayout(lastW, lastH);
    }

    public void ApplyLayout(int sw, int sh)
    {
        float aspect = sh > 0 ? (float)sw / sh : 1f;
        bool portrait = aspect < 1f;
        float halfW = 8.2f;
        float ortho = portrait ? halfW / aspect : Mathf.Max(5f, halfW / aspect);
        cam.orthographicSize = ortho;
        float groundFrac = portrait ? 0.36f : 0.13f;
        float cy = groundY + ortho - groundFrac * 2f * ortho;
        camBase = new Vector3(0f, cy, -10f);
        cam.transform.position = camBase;

        float topY = cy + ortho;
        float halfView = ortho * aspect;
        float s = Mathf.Max(1f, Mathf.Max((topY - groundY) / bgHeightAboveFloor, halfView / bgHalfWidth));
        bg.localScale = new Vector3(s, s, 1f);
        bg.position = new Vector3(0f, groundY + bgFloorFromCenter * s, 0f);

        if (portrait)
        {
            weaponPanel.anchorMin = new Vector2(0.5f, 0f);
            weaponPanel.anchorMax = new Vector2(0.5f, 0f);
            weaponPanel.pivot = new Vector2(0.5f, 0f);
            // Màn dọc: panel nhân vật hạ xuống (tránh tai thỏ), thanh vũ khí + nút FIGHT nâng lên.
            weaponPanel.anchoredPosition = new Vector2(0f, 200f);
            ((RectTransform)tapToFight.transform).anchoredPosition = new Vector2(0f, 380f);
            SetPanels(20f, -140f);
        }
        else
        {
            weaponPanel.anchorMin = new Vector2(0.5f, 1f);
            weaponPanel.anchorMax = new Vector2(0.5f, 1f);
            weaponPanel.pivot = new Vector2(0.5f, 1f);
            weaponPanel.anchoredPosition = new Vector2(0f, -20f);
            ((RectTransform)tapToFight.transform).anchoredPosition = new Vector2(0f, 30f);
            // Máy ngang dài (>= 1.9, có tai thỏ hai bên) -> xịch panel vào trong; iPad/16:9 giữ sát mép.
            SetPanels(aspect >= 1.9f ? 120f : 30f, -20f);
        }
    }

    // inset = khoảng cách panel tới mép trái/phải; y = khoảng cách tới mép trên (âm).
    void SetPanels(float inset, float y)
    {
        RectTransform n = (RectTransform)neutralPanel.transform;
        RectTransform h = (RectTransform)hostilePanel.transform;
        n.anchoredPosition = new Vector2(inset, y);
        h.anchoredPosition = new Vector2(-inset, y);
    }
}
