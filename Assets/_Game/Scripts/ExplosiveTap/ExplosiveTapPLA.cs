using System.Collections;
using System.Collections.Generic;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

namespace MelonAd
{
    /// <summary>
    /// Explosive tap playable.
    /// 1. Tutorial: the hand visits each explosive slot in turn ("Tap to Choose").
    /// 2. Wave 1: every tap on a slot throws that explosive at the next monster -> explosion; 3 taps clear the wave.
    /// 3. A new wave drops in, the tutorial resumes.
    /// 4. Wave 2: the first tap explodes the wave, then the store opens.
    /// Hierarchy is built by Game/Explosive Tap/Build Scene (ExplosiveTapBuilder). Everything is Screen Space Overlay UI.
    /// </summary>
    public class ExplosiveTapPLA : MonoBehaviour
    {
        [LunaPlaygroundAsset("Background", 0, "Explosive Tap")] public Texture2D BGTexture;
        [LunaPlaygroundAsset("BGM", 1, "Explosive Tap")] public AudioClip BGM;
        [LunaPlaygroundField("End Time (s, 0 = off)", 2, "Explosive Tap")] public float EndTime = 40f;
        [LunaPlaygroundField("Taps to clear wave 1", 3, "Explosive Tap")] public int tapsWave1 = 3;
        [LunaPlaygroundField("CTA delay after wave 2 tap (s)", 4, "Explosive Tap")] public float ctaDelay = 1.1f;

        [Tooltip("0 = Explosive Tap (bomb inventory, 2 waves). 1 = Hammer (one guy + hammer, any tap opens the store).")]
        [LunaPlaygroundField("Mode (0 = Explosive Tap, 1 = Hammer)", 0, "Mode")] [Range(0, 1)] public int Mode = 0;
        [LunaPlaygroundField("Hammer: caption", 1, "Mode")] public string hammerCaption = "USE THE HAMMER\nTO TAKE HIM DOWN";
        [LunaPlaygroundField("Hammer: character (0 = Melon, 1 = Pumpkin)", 2, "Mode")] [Range(0, 1)] public int hammerSkin = 0;

        [Header("Refs")]
        public CanvasScaler scaler;
        public RawImage background;
        public RectTransform canvasRect;
        public RectTransform stage;
        public RectTransform floor;
        public RectTransform decalRoot;
        public RectTransform monsterRoot;
        public RectTransform fxRoot;
        public RectTransform safeRoot;
        public RectTransform panel;
        public List<RectTransform> slots = new List<RectTransform>();
        static readonly string[] ModelNames = { "Grenade", "StickyBomb", "TNT", "Landmine", "ClusterBomb", "Nuke" };
        public List<BombModel> bombModels = new List<BombModel>();
        public List<Image> slotIcons = new List<Image>();
        public Image selectFrame;
        public RectTransform hintPill;
        public TMP_Text hintLabel;
        public RectTransform hand;
        public Image handImage;
        public Image flash;
        public TMP_Text waveText;
        public GameObject endcard;
        public Button playButton;
        public Button endcardButton;
        public AudioSource bgmSource;

        [Header("Ragdolls (segmented, extracted from CharactersSSP prefabs by the builder)")]
        public List<RigPart> rigParts = new List<RigPart>();
        public List<RigSkin> rigSkins = new List<RigSkin>();
        [Tooltip("Skin index per monster: wave 1 first, then wave 2.")]
        public List<int> waveSkins = new List<int>();
        public int monstersPerWave = 4;
        [Tooltip("Lane x (0..1 of the screen width) per monster, portrait. 3 grouped left + 1 alone right.")]
        public List<float> laneX = new List<float> { 0.2f, 0.33f, 0.46f, 0.8f };
        [Tooltip("Same, landscape (monsters stand right of the inventory).")]
        public List<float> laneXLandscape = new List<float> { 0.44f, 0.53f, 0.62f, 0.86f };
        [Tooltip("Monster height as a fraction of the canvas height.")]
        public float heightPortrait = 0.33f;
        public float heightLandscape = 0.5f;

        [Tooltip("Idle balance wobble in degrees (ragdolls stand stiff).")]
        public float idleWobble = 0.8f;

        [Header("FX sprites")]
        public Sprite circle;
        public Sprite square;

        [Header("Sound")]
        public List<AudioSource> sfxSources = new List<AudioSource>();
        public AudioClip selectSfx;
        public AudioClip clickSfx;
        public AudioClip boomSfx;
        public AudioClip hurtSfx;
        [Range(0f, 1f)] public float bgmVolume = 0.5f;
        [Range(0f, 1f)] public float sfxVolume = 1f;

        [Header("Tutorial")]
        public float hintDelay = 0.6f;
        public float idleRepeat = 2.5f;
        public float handStepTime = 0.75f;

        [Header("Physics (canvas units)")]
        public float gravity = 4200f;
        public float selectFrameOutset = 8f;
        public float nameHeight = 40f;

        enum Phase { Wave1, Transition, Wave2, FinalBlast, Hammer, Done }

        public const int GLegL = 0, GBody = 1, GLegR = 2, GArmR = 3, GArmL = 4, GHead = 5, GroupCount = 6;

        /// <summary>One sprite of a segmented ragdoll, in prefab units relative to the feet (bottom center).</summary>
        [System.Serializable]
        public class RigPart
        {
            public int skin;
            public int group;
            public Sprite sprite;
            public Vector2 pos;
            public Vector2 size;
            public bool flip;
            public int order;
        }

        /// <summary>Joint heights of a ragdoll in prefab units above the feet.</summary>
        [System.Serializable]
        public class RigSkin
        {
            public float hipY, neckY, shoulderY, top, width;
        }

        class Monster
        {
            public RectTransform root;
            public RectTransform[] groups = new RectTransform[GroupCount];
            public Vector2[] fragmentVelocity;
            public float[] fragmentSpin;
            public List<RigPart> parts = new List<RigPart>();
            public List<Image> partImgs = new List<Image>();
            public int skin;
            public float slotX;          // 0..1 position across the monster lane
            public bool dying, gone, entering;
            public Vector2 vel;
            public float deadTime, idlePhase, size;
        }

        class Particle
        {
            public RectTransform r;
            public Image img;
            public bool active;
            public Vector2 vel;
            public float t, dur, s0, s1, grav, spin;
            public Color c0, c1;
        }

        Phase phase = Phase.Wave1;
        readonly List<Monster> monsters = new List<Monster>();
        readonly List<Particle> particles = new List<Particle>();
        readonly List<Image> decals = new List<Image>();
        int taps;
        int pendingBombs;
        int nextSfx;
        bool landscape;
        Vector2 lastScreen;
        float lastTouchTime = -100f;
        bool handActive;
        float shake;
        Coroutine handRoutine;

        // ---------------------------------------------------------------- lifecycle

        void Awake()
        {
            // slot buttons are NOT wired to OnSlot: the bomb gameplay is not playable, every tap opens the store
            // through a full-screen invisible button (BuildTapCatcher), same path as CtaOverlay / the endcard.
            if (selectFrame != null) selectFrame.gameObject.SetActive(false);
            if (hand != null) hand.gameObject.SetActive(false);
            if (waveText != null) waveText.gameObject.SetActive(false);
            if (endcard != null) endcard.SetActive(false);
            if (flash != null) SetAlpha(flash, 0f);
            for (int i = 0; i < 80; i++) particles.Add(NewParticle());
        }

        void Start()
        {
            if (background != null && BGTexture != null) background.texture = BGTexture;
            if (bgmSource != null)
            {
                if (BGM != null) bgmSource.clip = BGM;
                bgmSource.loop = true;
                bgmSource.volume = bgmVolume;
                if (bgmSource.clip != null) bgmSource.Play();
            }
            ApplyLayout(true);
            BuildTapCatcher();
            if (Mode == 1)
            {
                StartHammerMode();
                return; // no end timer: the scene waits for a tap, every tap opens the store
            }
            SpawnWave(0, false);
            handRoutine = StartCoroutine(HandTutorial());
            if (EndTime > 0f) StartCoroutine(EndTimer());
        }

        IEnumerator EndTimer()
        {
            yield return new WaitForSeconds(EndTime);
            if (phase != Phase.FinalBlast) FinishGame();
        }

        void Update()
        {
            if (new Vector2(Screen.width, Screen.height) != lastScreen) ApplyLayout(false);
            if (Input.GetMouseButtonDown(0))
            {
                lastTouchTime = Time.time;
                HideHand();
            }
            if (Mode == 1)
            {
                UpdateHammerMode();
                return;
            }
            if (phase == Phase.Done) return;

            float dt = Mathf.Min(Time.deltaTime, 0.05f);
            UpdateMonsters(dt);
            UpdateParticles(dt);
            UpdateShake(dt);

            if (flash != null && flash.color.a > 0f) SetAlpha(flash, Mathf.Max(0f, flash.color.a - dt * 3f));

            bool waiting = CanTap() && pendingBombs == 0;
            if (hintPill != null)
            {
                if (hintPill.gameObject.activeSelf != waiting) hintPill.gameObject.SetActive(waiting);
                float p = 1f + 0.05f * Mathf.Sin(Time.time * 6f);
                hintPill.localScale = new Vector3(p, p, 1f);
            }
            if (selectFrame != null && selectFrame.gameObject.activeSelf)
            {
                Color fc = selectFrame.color;
                fc.a = 0.65f + 0.35f * Mathf.Sin(Time.time * 10f);
                selectFrame.color = fc;
            }
        }

        bool CanTap()
        {
            return phase == Phase.Wave1 || phase == Phase.Wave2;
        }

        // ---------------------------------------------------------------- input

        /// <summary>
        /// Invisible full-screen button on top of everything (both modes). The store is opened from a UI click
        /// (pointer up), like CtaOverlay. Calling it from Input.GetMouseButtonDown did not redirect in the Luna build (mode 0).
        /// </summary>
        void BuildTapCatcher()
        {
            if (canvasRect == null) return;
            var go = new GameObject("TapToStore", typeof(RectTransform), typeof(Image), typeof(Button));
            go.layer = 5;
            RectTransform r = (RectTransform)go.transform;
            r.SetParent(canvasRect, false);
            r.anchorMin = Vector2.zero;
            r.anchorMax = Vector2.one;
            r.offsetMin = r.offsetMax = Vector2.zero;
            r.SetAsLastSibling();
            Image img = go.GetComponent<Image>();
            img.color = new Color(0f, 0f, 0f, 0f);
            img.raycastTarget = true;
            Button b = go.GetComponent<Button>();
            b.transition = Selectable.Transition.None;
            b.navigation = new Navigation { mode = Navigation.Mode.None };
            b.onClick.AddListener(TapToStore);
        }

        /// <summary>Every tap opens the store; the first one also ends the playable (GameEnded is only sent once).</summary>
        void TapToStore()
        {
            lastTouchTime = Time.time;
            HideHand();
            if (!tappedToStore)
            {
                tappedToStore = true;
                LunaBridge.GameEnded();
            }
            LunaBridge.InstallFullGame();
        }

        bool tappedToStore;

        void OnSlot(int index)
        {
            if (!CanTap()) return;
            lastTouchTime = Time.time;
            HideHand();
            PlaySfx(selectSfx != null ? selectSfx : clickSfx, 1f);
            RectTransform slot = slots[index];
            Select(slot);
            StartCoroutine(Pop(slot));

            BombModel model = index < bombModels.Count ? bombModels[index] : null;
            if (model == null && index < ModelNames.Length)
                model = Resources.Load<BombModel>("BombModels/" + ModelNames[index]);
            if (model == null)
            {
                Debug.LogError("Missing bomb model for slot " + index, this);
                return;
            }

            if (phase == Phase.Wave1)
            {
                taps++;
                List<Monster> targets = new List<Monster>();
                List<Monster> alive = AliveTargets();
                if (alive.Count == 0) return;
                if (taps >= tapsWave1) targets.AddRange(alive);   // last tap clears whatever is left
                else targets.Add(alive[0]);
                StartCoroutine(ThrowBomb(slot, model, targets));
                if (taps >= tapsWave1) phase = Phase.Transition;
            }
            else if (phase == Phase.Wave2)
            {
                phase = Phase.FinalBlast;
                List<Monster> alive = AliveTargets();
                StartCoroutine(ThrowBomb(slot, model, alive));
                StartCoroutine(CtaAfter(ctaDelay));
            }
        }

        readonly List<Monster> reserved = new List<Monster>();

        List<Monster> AliveTargets()
        {
            List<Monster> list = new List<Monster>();
            foreach (Monster m in monsters)
                if (!m.dying && !m.gone && !reserved.Contains(m)) list.Add(m);
            return list;
        }

        IEnumerator CtaAfter(float delay)
        {
            yield return new WaitForSeconds(Mathf.Max(0f, delay));
            while (pendingBombs > 0 || monsters.Exists(m => !m.gone))
                yield return null;
            FinishGame();
        }

        // ---------------------------------------------------------------- bombs & explosions

        IEnumerator ThrowBomb(RectTransform slot, BombModel model, List<Monster> targets)
        {
            pendingBombs++;
            foreach (Monster m in targets) reserved.Add(m);

            // aim at the middle of the targets' feet
            Vector2 aim = Vector2.zero;
            foreach (Monster m in targets) aim += m.root.anchoredPosition;
            if (targets.Count > 0) aim /= targets.Count;

            var go = new GameObject(model.name, typeof(RectTransform), typeof(CanvasRenderer), typeof(BombModelGraphic));
            go.layer = 5;
            RectTransform r = (RectTransform)go.transform;
            r.SetParent(fxRoot, false);
            r.anchorMin = r.anchorMax = Vector2.zero;
            r.pivot = new Vector2(0.5f, 0.5f);
            float size = landscape ? 120f : 150f;
            r.sizeDelta = new Vector2(size, size);
            BombModelGraphic graphic = go.GetComponent<BombModelGraphic>();
            graphic.raycastTarget = false;
            graphic.Bind(model);

            r.position = slot.position;
            Vector2 from = r.anchoredPosition;
            Vector2 to = aim + new Vector2(0f, size * 0.4f);
            float peak = Mathf.Max(from.y, to.y) + 260f;
            const float dur = 0.5f;
            float t = 0f;
            while (t < dur)
            {
                t += Time.deltaTime;
                float k = Mathf.Clamp01(t / dur);
                float x = Mathf.Lerp(from.x, to.x, k);
                // quadratic arc through the peak
                float a = Mathf.Lerp(from.y, peak, k), b = Mathf.Lerp(peak, to.y, k);
                float y = Mathf.Lerp(a, b, k);
                r.anchoredPosition = new Vector2(x, y);
                graphic.SetTurn(k);
                float s = 1f + 0.2f * Mathf.Sin(k * Mathf.PI);
                r.localScale = new Vector3(s, s, 1f);
                yield return null;
            }
            Destroy(go);

            Explode(aim + new Vector2(0f, 40f), targets);
            foreach (Monster m in targets) reserved.Remove(m);
            pendingBombs--;

            if (phase == Phase.Transition && pendingBombs == 0) StartCoroutine(NextWave());
        }

        void Explode(Vector2 at, List<Monster> targets)
        {
            PlaySfx(boomSfx, Random.Range(0.9f, 1.1f));
            if (hurtSfx != null) PlaySfx(hurtSfx, Random.Range(0.95f, 1.15f));
            shake = 0.45f;
            if (flash != null) SetAlpha(flash, 0.55f);

            float unit = landscape ? 0.8f : 1f;
            // fireball core
            Spawn(at, Vector2.zero, 0.35f, 60f * unit, 520f * unit, new Color(1f, 1f, 0.85f, 1f), new Color(1f, 0.85f, 0.2f, 0f), 0f, 0f, circle);
            for (int i = 0; i < 7; i++)
            {
                Vector2 off = Random.insideUnitCircle * 90f * unit;
                Vector2 v = off.normalized * Random.Range(120f, 320f) * unit + new Vector2(0f, 120f);
                Spawn(at + off, v, Random.Range(0.45f, 0.7f), 80f * unit, Random.Range(260f, 380f) * unit,
                    new Color(1f, Random.Range(0.45f, 0.7f), 0.1f, 1f), new Color(0.6f, 0.1f, 0.05f, 0f), -200f, 0f, circle);
            }
            // smoke
            for (int i = 0; i < 6; i++)
            {
                Vector2 off = Random.insideUnitCircle * 120f * unit;
                Spawn(at + off, new Vector2(Random.Range(-80f, 80f), Random.Range(160f, 320f)), Random.Range(0.9f, 1.3f),
                    120f * unit, Random.Range(300f, 420f) * unit, new Color(0.3f, 0.3f, 0.32f, 0.75f), new Color(0.2f, 0.2f, 0.22f, 0f), -150f, 0f, circle);
            }
            // sparks / debris
            for (int i = 0; i < 16; i++)
            {
                float ang = Random.Range(10f, 170f) * Mathf.Deg2Rad;
                Vector2 v = new Vector2(Mathf.Cos(ang), Mathf.Sin(ang)) * Random.Range(700f, 1500f) * unit;
                Spawn(at, v, Random.Range(0.6f, 1f), 26f * unit, 14f * unit, new Color(1f, 0.9f, 0.4f, 1f), new Color(1f, 0.3f, 0.1f, 0f), gravity * 0.6f, Random.Range(-720f, 720f), square);
            }

            foreach (Monster m in targets) Kill(m, at);
            // neighbours wobble
            foreach (Monster m in monsters)
                if (!m.dying && !m.gone && !targets.Contains(m))
                    m.idlePhase += 2f;
        }

        void Kill(Monster m, Vector2 from)
        {
            if (m.dying) return;
            m.dying = true;
            m.entering = false;
            Vector2 p = m.root.anchoredPosition;
            Vector2 center = p + Vector2.up * (m.size * 0.5f);
            m.fragmentVelocity = new Vector2[m.parts.Count];
            m.fragmentSpin = new float[m.parts.Count];
            for (int i = 0; i < m.parts.Count; i++)
            {
                RectTransform part = m.partImgs[i].rectTransform;
                Vector2 origin = (Vector2)fxRoot.InverseTransformPoint(part.position) - fxRoot.rect.min;
                Vector2 outward = (origin - center).normalized;
                Vector2 impulse = outward * Random.Range(0.9f, 1.7f) + Random.insideUnitCircle * 0.65f;
                impulse.x += Mathf.Clamp((center.x - from.x) / m.size, -0.6f, 0.6f);
                m.fragmentVelocity[i] = (impulse + Vector2.up * 1.6f) * m.size;
                m.fragmentSpin[i] = Random.Range(-540f, 540f);
                for (int drop = 0; drop < 3; drop++)
                {
                    Vector2 spray = m.fragmentVelocity[i] + Random.insideUnitCircle * m.size * 1.6f;
                    Spawn(origin, spray, Random.Range(0.45f, 0.85f), Random.Range(0.018f, 0.043f) * m.size,
                        4f, new Color(0.82f, 0.035f, 0.065f), new Color(0.44f, 0.01f, 0.02f, 0f),
                        gravity * 0.65f, Random.Range(-320f, 320f), square);
                }
            }
            AddDecal(p.x);
        }

        void AddDecal(float x)
        {
            if (decalRoot == null) return;
            var go = new GameObject("Blood", typeof(RectTransform), typeof(Image));
            go.layer = 5;
            RectTransform r = (RectTransform)go.transform;
            r.SetParent(decalRoot, false);
            r.anchorMin = r.anchorMax = Vector2.zero;
            r.pivot = new Vector2(0.5f, 1f);
            r.sizeDelta = new Vector2(Random.Range(160f, 260f), 18f);
            r.anchoredPosition = new Vector2(x + Random.Range(-40f, 40f), FloorTop() + 6f);
            Image img = go.GetComponent<Image>();
            img.sprite = square;
            img.color = new Color(0.45f, 0.03f, 0.03f, 0.85f);
            img.raycastTarget = false;
            decals.Add(img);
        }

        IEnumerator NextWave()
        {
            // wait until the flung bodies are gone
            float wait = 0f;
            while (wait < 4f)
            {
                bool any = false;
                foreach (Monster m in monsters) if (!m.gone) any = true;
                if (!any) break;
                wait += Time.deltaTime;
                yield return null;
            }
            yield return new WaitForSeconds(0.2f);

            // "NEW WAVE!" banner
            if (waveText != null)
            {
                waveText.gameObject.SetActive(true);
                RectTransform w = waveText.rectTransform;
                float t = 0f;
                while (t < 1.1f)
                {
                    t += Time.deltaTime;
                    float k = Mathf.Clamp01(t / 0.25f);
                    float s = t < 0.25f ? Mathf.Lerp(2.2f, 1f, k * k) : 1f + 0.04f * Mathf.Sin(t * 14f);
                    w.localScale = new Vector3(s, s, 1f);
                    waveText.alpha = t > 0.85f ? Mathf.Clamp01(1f - (t - 0.85f) / 0.25f) : 1f;
                    yield return null;
                }
                waveText.gameObject.SetActive(false);
            }

            foreach (Image d in decals) if (d != null) Destroy(d.gameObject);
            decals.Clear();
            SpawnWave(1, true);
            bool landing = true;
            while (landing)
            {
                landing = false;
                foreach (Monster m in monsters) if (m.entering) landing = true;
                yield return null;
            }
            yield return new WaitForSeconds(0.3f);
            phase = Phase.Wave2;
            lastTouchTime = Time.time - idleRepeat + 0.2f; // hand comes back almost at once
        }

        // ---------------------------------------------------------------- monsters

        void SpawnWave(int wave, bool dropIn)
        {
            foreach (Monster m in monsters) if (m.root != null) Destroy(m.root.gameObject);
            monsters.Clear();
            for (int i = 0; i < monstersPerWave; i++)
            {
                int k = wave * monstersPerWave + i;
                int skin = waveSkins.Count > 0 ? waveSkins[k % waveSkins.Count] : 0;
                Monster m = CreateMonster(skin);
                m.slotX = i;
                m.idlePhase = Random.Range(0f, 6f);
                monsters.Add(m);
                PlaceMonster(m);
                if (dropIn)
                {
                    m.entering = true;
                    Vector2 p = m.root.anchoredPosition;
                    m.root.anchoredPosition = new Vector2(p.x, p.y + CanvasSize().y * 0.6f + i * 180f);
                    m.vel = Vector2.zero;
                }
            }
            // kill order: the lone one on the right first, then right to left through the group
            monsters.Reverse();
        }

        /// <summary>Builds the UI rig: one container per body group (pivot = joint), parts sorted like the prefab.</summary>
        Monster CreateMonster(int skin)
        {
            Monster m = new Monster();
            m.skin = skin;
            var go = new GameObject("Ragdoll_" + skin, typeof(RectTransform));
            go.layer = 5;
            m.root = (RectTransform)go.transform;
            m.root.SetParent(monsterRoot, false);
            m.root.anchorMin = m.root.anchorMax = Vector2.zero;
            m.root.pivot = new Vector2(0.5f, 0f);

            List<RigPart> parts = new List<RigPart>();
            foreach (RigPart p in rigParts) if (p.skin == skin) parts.Add(p);
            parts.Sort((a, b) => a.order.CompareTo(b.order));

            // group draw order = lowest part order inside it
            int[] minOrder = new int[GroupCount];
            for (int g = 0; g < GroupCount; g++) minOrder[g] = int.MaxValue;
            foreach (RigPart p in parts) minOrder[p.group] = Mathf.Min(minOrder[p.group], p.order);
            List<int> groupOrder = new List<int>();
            for (int g = 0; g < GroupCount; g++) groupOrder.Add(g);
            groupOrder.Sort((a, b) => minOrder[a].CompareTo(minOrder[b]));
            foreach (int g in groupOrder)
            {
                var gg = new GameObject("G" + g, typeof(RectTransform));
                gg.layer = 5;
                RectTransform r = (RectTransform)gg.transform;
                r.SetParent(m.root, false);
                r.anchorMin = r.anchorMax = new Vector2(0.5f, 0f);
                r.sizeDelta = Vector2.zero;
                m.groups[g] = r;
            }
            foreach (RigPart p in parts)
            {
                var pg = new GameObject(p.sprite != null ? p.sprite.name : "part", typeof(RectTransform), typeof(Image));
                pg.layer = 5;
                RectTransform r = (RectTransform)pg.transform;
                r.SetParent(m.groups[p.group], false);
                r.anchorMin = r.anchorMax = new Vector2(0.5f, 0.5f);
                Image img = pg.GetComponent<Image>();
                img.sprite = p.sprite;
                img.raycastTarget = false;
                img.preserveAspect = true;
                m.parts.Add(p);
                m.partImgs.Add(img);
            }
            return m;
        }

        /// <summary>Sizes the rig for the current layout and puts it on its lane spot.</summary>
        void PlaceMonster(Monster m)
        {
            RigSkin k = m.skin < rigSkins.Count ? rigSkins[m.skin] : null;
            if (k == null) return;
            Vector2 c = CanvasSize();
            float targetH = (landscape ? heightLandscape : heightPortrait) * c.y;
            float scale = targetH / Mathf.Max(0.01f, k.top);
            m.size = targetH;
            m.root.sizeDelta = new Vector2(k.width * scale, targetH);

            // joint (pivot) of every group, in stretched units
            Vector2[] pivot = new Vector2[GroupCount];
            float[] armX = new float[GroupCount];
            int[] armN = new int[GroupCount];
            for (int i = 0; i < m.parts.Count; i++) { RigPart p = m.parts[i]; armX[p.group] += p.pos.x; armN[p.group]++; }
            for (int g = 0; g < GroupCount; g++)
            {
                float x = armN[g] > 0 ? armX[g] / armN[g] : 0f;
                float y = 0f;
                if (g == GLegL || g == GLegR) y = k.hipY;
                else if (g == GArmL || g == GArmR) y = k.shoulderY;
                else if (g == GHead) { y = k.neckY; x = 0f; }
                else x = 0f;
                pivot[g] = new Vector2(-x, y);
                if (m.groups[g] != null) m.groups[g].anchoredPosition = pivot[g] * scale;
            }

            for (int i = 0; i < m.parts.Count; i++)
            {
                RigPart p = m.parts[i];
                RectTransform r = m.partImgs[i].rectTransform;
                Vector2 pos = new Vector2(-p.pos.x, p.pos.y) - pivot[p.group];
                r.anchoredPosition = pos * scale;
                r.sizeDelta = p.size * scale;
                r.localScale = new Vector3(p.flip ? 1f : -1f, 1f, 1f);
            }

            if (!m.dying && !m.entering) m.root.anchoredPosition = new Vector2(LaneX((int)m.slotX), FloorTop());
        }

        float LaneX(int i)
        {
            List<float> lanes = landscape ? laneXLandscape : laneX;
            float k = lanes.Count > 0 ? lanes[Mathf.Clamp(i, 0, lanes.Count - 1)] : 0.5f;
            return k * CanvasSize().x;
        }

        void SetGroupRot(Monster m, int g, float z)
        {
            if (m.groups[g] != null) m.groups[g].localRotation = Quaternion.Euler(0f, 0f, z);
        }

        float FloorTop()
        {
            return floor != null ? floor.rect.height : CanvasSize().y * 0.2f;
        }

        void UpdateMonsters(float dt)
        {
            float ground = FloorTop();
            foreach (Monster m in monsters)
            {
                if (m.gone) continue;
                if (m.entering)
                {
                    m.vel.y -= gravity * dt;
                    Vector2 p = m.root.anchoredPosition + m.vel * dt;
                    if (p.y <= ground)
                    {
                        p.y = ground;
                        m.entering = false;
                        m.idlePhase = 0f;
                        PlaySfx(hurtSfx, 0.7f);
                    }
                    m.root.anchoredPosition = p;
                    continue;
                }
                if (!m.dying)
                {
                    // stiff ragdoll stance: upright, arms straight down, only a tiny balance wobble
                    m.idlePhase += dt;
                    m.root.localRotation = Quaternion.Euler(0f, 0f, Mathf.Sin(m.idlePhase * 1.7f) * idleWobble);
                    SetGroupRot(m, GHead, Mathf.Sin(m.idlePhase * 1.3f + 0.5f) * idleWobble * 1.5f);
                    SetGroupRot(m, GArmL, 0f);
                    SetGroupRot(m, GArmR, 0f);
                    SetGroupRot(m, GLegL, 0f);
                    SetGroupRot(m, GLegR, 0f);
                    continue;
                }

                m.deadTime += dt;
                float alpha = Mathf.Clamp01((1.45f - m.deadTime) / 0.45f);
                for (int i = 0; i < m.partImgs.Count; i++)
                {
                    Image img = m.partImgs[i];
                    m.fragmentVelocity[i].y -= gravity * 0.65f * dt;
                    img.rectTransform.anchoredPosition += m.fragmentVelocity[i] * dt;
                    img.rectTransform.Rotate(0f, 0f, m.fragmentSpin[i] * dt);
                    SetAlpha(img, alpha);
                }
                if (alpha <= 0f)
                {
                    m.gone = true;
                    m.root.gameObject.SetActive(false);
                }
            }
        }

        // ---------------------------------------------------------------- particles

        Particle NewParticle()
        {
            Particle p = new Particle();
            var go = new GameObject("fx", typeof(RectTransform), typeof(Image));
            go.layer = 5;
            p.r = (RectTransform)go.transform;
            p.r.SetParent(fxRoot, false);
            p.r.anchorMin = p.r.anchorMax = Vector2.zero;
            p.r.pivot = new Vector2(0.5f, 0.5f);
            p.img = go.GetComponent<Image>();
            p.img.raycastTarget = false;
            go.SetActive(false);
            return p;
        }

        void Spawn(Vector2 pos, Vector2 vel, float dur, float s0, float s1, Color c0, Color c1, float grav, float spin, Sprite sp)
        {
            Particle p = null;
            foreach (Particle q in particles) if (!q.active) { p = q; break; }
            if (p == null) { p = NewParticle(); particles.Add(p); }
            p.active = true;
            p.t = 0f;
            p.dur = dur;
            p.vel = vel;
            p.s0 = s0;
            p.s1 = s1;
            p.c0 = c0;
            p.c1 = c1;
            p.grav = grav;
            p.spin = spin;
            p.img.sprite = sp;
            p.r.anchoredPosition = pos;
            p.r.sizeDelta = new Vector2(s0, s0);
            p.r.localRotation = Quaternion.identity;
            p.img.color = c0;
            p.r.SetAsLastSibling();
            p.r.gameObject.SetActive(true);
        }

        void UpdateParticles(float dt)
        {
            foreach (Particle p in particles)
            {
                if (!p.active) continue;
                p.t += dt;
                float k = p.t / p.dur;
                if (k >= 1f)
                {
                    p.active = false;
                    p.r.gameObject.SetActive(false);
                    continue;
                }
                p.vel.y -= p.grav * dt;
                p.vel *= 1f - dt * 1.5f;
                p.r.anchoredPosition += p.vel * dt;
                float s = Mathf.Lerp(p.s0, p.s1, 1f - (1f - k) * (1f - k));
                p.r.sizeDelta = new Vector2(s, s);
                p.r.localRotation = Quaternion.Euler(0f, 0f, p.spin * p.t);
                p.img.color = Color.Lerp(p.c0, p.c1, k * k);
            }
        }

        void UpdateShake(float dt)
        {
            if (stage == null) return;
            if (shake > 0f)
            {
                shake -= dt;
                float a = Mathf.Max(0f, shake) * 60f;
                stage.anchoredPosition = new Vector2(Random.Range(-a, a), Random.Range(-a, a));
            }
            else if (stage.anchoredPosition != Vector2.zero) stage.anchoredPosition = Vector2.zero;
        }

        // ---------------------------------------------------------------- tutorial hand

        /// <summary>
        /// While the player is idle and a tap is expected, the hand visits each explosive slot in turn:
        /// moves on, presses (slot pops + white frame), moves to the next one.
        /// </summary>
        IEnumerator HandTutorial()
        {
            lastTouchTime = Time.time - idleRepeat + hintDelay;
            int index = 0;
            while (true)
            {
                while (!(CanTap() && pendingBombs == 0 && Time.time - lastTouchTime >= idleRepeat)) yield return null;
                if (hand == null || slots.Count == 0) yield break;

                RectTransform slot = slots[index % slots.Count];
                float startTouch = lastTouchTime;
                if (!handActive)
                {
                    handActive = true;
                    hand.gameObject.SetActive(true);
                    hand.SetAsLastSibling();
                    hand.position = SlotPoint(slot);
                    SetHandAlpha(0f);
                    yield return HandAnim(0.2f, startTouch, k => SetHandAlpha(k));
                }
                else
                {
                    Vector3 from = hand.position, to = SlotPoint(slot);
                    yield return HandAnim(0.35f, startTouch, k => hand.position = Vector3.Lerp(from, to, Mathf.SmoothStep(0f, 1f, k)));
                }
                if (lastTouchTime != startTouch) continue;
                // press
                yield return HandAnim(0.12f, startTouch, k => SetHandScale(Mathf.Lerp(1f, 0.85f, k)));
                if (lastTouchTime != startTouch) continue;
                Select(slot);
                StartCoroutine(Pop(slot));
                yield return HandAnim(0.12f, startTouch, k => SetHandScale(Mathf.Lerp(0.85f, 1f, k)));
                if (lastTouchTime != startTouch) continue;
                yield return HandAnim(Mathf.Max(0f, handStepTime - 0.6f), startTouch, k => { });
                index++;
            }
        }

        Vector3 SlotPoint(RectTransform slot)
        {
            // fingertip on the icon center (the name label sits below)
            Vector3[] corners = new Vector3[4];
            slot.GetWorldCorners(corners);
            float h = corners[1].y - corners[0].y;
            Vector3 c = (corners[0] + corners[2]) * 0.5f;
            return c + new Vector3(h * 0.08f, h * 0.05f, 0f);
        }

        IEnumerator HandAnim(float dur, float startTouch, System.Action<float> step)
        {
            float t = 0f;
            while (t < dur)
            {
                if (lastTouchTime != startTouch || !CanTap()) yield break;
                t += Time.deltaTime;
                step(Mathf.Clamp01(t / dur));
                yield return null;
            }
        }

        void HideHand()
        {
            handActive = false;
            if (hand != null) hand.gameObject.SetActive(false);
        }

        void SetHandScale(float s)
        {
            hand.localScale = new Vector3(s, s, 1f);
        }

        void SetHandAlpha(float a)
        {
            if (handImage != null) SetAlpha(handImage, a);
        }

        // ---------------------------------------------------------------- slots

        void Select(RectTransform r)
        {
            if (selectFrame == null || r == null) return;
            RectTransform f = selectFrame.rectTransform;
            f.SetParent(r, false);
            f.SetAsLastSibling();
            f.anchorMin = Vector2.zero;
            f.anchorMax = Vector2.one;
            f.offsetMin = new Vector2(-selectFrameOutset, nameHeight - selectFrameOutset);
            f.offsetMax = new Vector2(selectFrameOutset, selectFrameOutset);
            f.localScale = Vector3.one;
            selectFrame.gameObject.SetActive(true);
        }

        IEnumerator Pop(RectTransform r)
        {
            const float dur = 0.28f;
            float t = 0f;
            while (t < dur)
            {
                t += Time.deltaTime;
                float k = Mathf.Clamp01(t / dur);
                float s = 1f + 0.16f * Mathf.Sin(k * Mathf.PI) * (1f - k * 0.5f);
                r.localScale = new Vector3(s, s, 1f);
                yield return null;
            }
            r.localScale = Vector3.one;
        }

        // ---------------------------------------------------------------- layout

        Vector2 CanvasSize()
        {
            return canvasRect != null ? canvasRect.rect.size : new Vector2(1080f, 1920f);
        }

        void ApplyLayout(bool force)
        {
            lastScreen = new Vector2(Screen.width, Screen.height);
            bool land = Screen.width > Screen.height;
            if (!force && land == landscape) { FitBackground(); ApplySafeArea(); if (Mode == 1) LayoutHammerMode(); return; }
            landscape = land;

            if (scaler != null)
            {
                scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
                scaler.screenMatchMode = CanvasScaler.ScreenMatchMode.Expand;
                scaler.referenceResolution = landscape ? new Vector2(1920f, 1080f) : new Vector2(1080f, 1920f);
                scaler.enabled = false;
                scaler.enabled = true;
            }
            Canvas.ForceUpdateCanvases();
            Vector2 c = CanvasSize();

            if (floor != null)
            {
                floor.anchorMin = Vector2.zero;
                floor.anchorMax = new Vector2(1f, 0f);
                floor.pivot = new Vector2(0.5f, 0f);
                // 80 units wider than the screen on each side so the explosion shake never shows an edge
                floor.sizeDelta = new Vector2(160f, c.y * (landscape ? 0.14f : 0.16f));
                floor.anchoredPosition = Vector2.zero;
            }

            if (panel != null)
            {
                panel.anchorMin = panel.anchorMax = new Vector2(0f, 1f);
                panel.pivot = new Vector2(0f, 1f);
                panel.anchoredPosition = landscape ? new Vector2(10f, -10f) : new Vector2(0f, -10f);
                float s = landscape ? Mathf.Min(1f, (c.y - 140f) / panel.sizeDelta.y) : 1f;
                panel.localScale = new Vector3(s, s, 1f);
            }

            if (hintPill != null)
            {
                hintPill.anchorMin = hintPill.anchorMax = landscape ? new Vector2(0.69f, 0.88f) : new Vector2(0.5f, 0.56f);
                hintPill.anchoredPosition = Vector2.zero;
            }

            ApplySafeArea();
            FitBackground();
            foreach (Monster m in monsters) if (!m.dying) PlaceMonster(m);
            if (Mode == 1) LayoutHammerMode();
        }

        void ApplySafeArea()
        {
            if (safeRoot == null) return;
            Canvas canvas = safeRoot.GetComponentInParent<Canvas>();
            float scale = canvas != null && canvas.scaleFactor > 0f ? canvas.scaleFactor : 1f;
            Rect sa = Screen.safeArea;
            float left = sa.xMin / scale, right = (Screen.width - sa.xMax) / scale;
            float bottom = sa.yMin / scale, top = (Screen.height - sa.yMax) / scale;
            if (landscape)
            {
                left = Mathf.Max(left, 60f);
                right = Mathf.Max(right, 60f);
                top = Mathf.Max(top, 20f);
            }
            else
            {
                top = Mathf.Max(top, 120f);
                left = Mathf.Max(left, 24f);
                right = Mathf.Max(right, 24f);
            }
            bottom = Mathf.Max(bottom, 20f);
            safeRoot.anchorMin = Vector2.zero;
            safeRoot.anchorMax = Vector2.one;
            safeRoot.offsetMin = new Vector2(left, bottom);
            safeRoot.offsetMax = new Vector2(-right, -top);
        }

        void FitBackground()
        {
            if (background == null || background.texture == null) return;
            RectTransform r = background.rectTransform;
            r.anchorMin = Vector2.zero;
            r.anchorMax = Vector2.one;
            r.sizeDelta = Vector2.zero;
            r.anchoredPosition = Vector2.zero;
            float screenAspect = (float)Screen.width / Mathf.Max(1, Screen.height);
            float texAspect = (float)background.texture.width / Mathf.Max(1, background.texture.height);
            if (screenAspect > texAspect)
            {
                float h = texAspect / screenAspect;
                background.uvRect = new Rect(0f, (1f - h) * 0.5f, 1f, h);
            }
            else
            {
                float w = screenAspect / texAspect;
                background.uvRect = new Rect((1f - w) * 0.5f, 0f, w, 1f);
            }
        }

        // ---------------------------------------------------------------- hammer mode (Mode = 1)

        static readonly Color HatColor = new Color32(242, 140, 24, 255);
        static readonly Color HatShade = new Color32(196, 96, 10, 255);
        static readonly Color HatBand = new Color32(120, 58, 8, 255);

        RectTransform hammerRoot;
        TMP_Text captionText;
        Monster hammerTarget;

        /// <summary>
        /// Static scene: one ragdoll with a hard hat on the right, a hammer floating on the left, caption on the floor,
        /// the hand tapping on the ragdoll. Any tap anywhere opens the store.
        /// </summary>
        void StartHammerMode()
        {
            phase = Phase.Hammer;
            if (panel != null) panel.gameObject.SetActive(false);
            if (hintPill != null) hintPill.gameObject.SetActive(false);

            int skin = Mathf.Clamp(hammerSkin, 0, Mathf.Max(0, rigSkins.Count - 1));
            hammerTarget = CreateMonster(skin);
            hammerTarget.slotX = 0;
            monsters.Add(hammerTarget);
            Image head = HeadImage(hammerTarget);
            if (head != null) AddHardHat(head.rectTransform);

            hammerRoot = BuildHammer(stage != null ? stage : canvasRect);
            captionText = BuildCaption();
            LayoutHammerMode();

            if (hand != null) hand.localScale = Vector3.one; // shown by the drag tutorial (UpdateHammerMode)
        }

        const float DragCycle = 2.6f;
        float dragStart;
        bool dragShowing;

        void UpdateHammerMode()
        {
            float dt = Mathf.Min(Time.deltaTime, 0.05f);
            UpdateMonsters(dt);
            if (hammerRoot == null) return;

            // drag tutorial while idle; a tap stops it, it comes back after idleRepeat seconds without touch
            bool idle = hand != null && hammerTarget != null && Time.time - lastTouchTime >= idleRepeat;
            if (!idle)
            {
                if (dragShowing) { dragShowing = false; HideHand(); }
                FloatHammer();
                return;
            }
            if (!dragShowing)
            {
                dragShowing = true;
                dragStart = Time.time;
                hand.gameObject.SetActive(true);
                hand.SetAsLastSibling();
            }
            DragTutorial(Mathf.Repeat(Time.time - dragStart, DragCycle));
        }

        void FloatHammer()
        {
            float t = Time.time;
            hammerRoot.localRotation = Quaternion.Euler(0f, 0f, 4f + Mathf.Sin(t * 1.6f) * 2.5f);
            hammerRoot.anchoredPosition = HammerPos() + new Vector2(0f, Mathf.Sin(t * 2f) * 8f);
        }

        /// <summary>
        /// One loop of the hand dragging the hammer to the guy:
        /// hand appears on the grip -> press -> drags the hammer up next to him (head up) -> smashes down on his head
        /// -> release, hand fades, hammer flies back to its spot.
        /// </summary>
        void DragTutorial(float t)
        {
            Vector2 home = HammerPos();
            Vector2 target = hammerTarget.root.anchoredPosition + new Vector2(-hammerTarget.size * 0.3f, hammerTarget.size * 0.82f);
            const float rotHome = 4f, rotRaised = -80f, rotSmash = -170f;

            Vector2 pos = home;
            float rot = rotHome, handA = 1f, press = 0f;
            if (t < 0.25f)                       // fade in on the grip
            {
                handA = t / 0.25f;
            }
            else if (t < 0.4f)                   // press
            {
                press = (t - 0.25f) / 0.15f;
            }
            else if (t < 1.3f)                   // drag to the guy, raising the hammer
            {
                press = 1f;
                float k = Mathf.SmoothStep(0f, 1f, (t - 0.4f) / 0.9f);
                pos = Vector2.Lerp(home, target, k);
                rot = Mathf.Lerp(rotHome, rotRaised, k);
            }
            else if (t < 1.5f)                   // smash
            {
                press = 1f;
                float k = (t - 1.3f) / 0.2f;
                pos = target;
                rot = Mathf.Lerp(rotRaised, rotSmash, k * k);
            }
            else if (t < 1.8f)                   // hold on the hit, release
            {
                pos = target;
                rot = rotSmash;
                press = 1f - Mathf.Clamp01((t - 1.65f) / 0.15f);
            }
            else if (t < 2.1f)                   // hand fades out
            {
                pos = target;
                rot = rotSmash;
                handA = 1f - (t - 1.8f) / 0.3f;
            }
            else                                 // hammer flies back home, hand hidden
            {
                float k = Mathf.SmoothStep(0f, 1f, (t - 2.1f) / 0.4f);
                pos = Vector2.Lerp(target, home, k);
                rot = Mathf.Lerp(rotSmash, rotHome, k);
                handA = 0f;
            }

            hammerRoot.anchoredPosition = pos;
            hammerRoot.localRotation = Quaternion.Euler(0f, 0f, rot);
            if (t >= 1.5f && t < 1.5f + Time.deltaTime * 1.5f) hammerTarget.idlePhase += 2f; // little knock on hit

            // fingertip on the handle end (the hammer rect pivot is its center, handle points to +x)
            hand.position = hammerRoot.TransformPoint(new Vector3(hammerRoot.rect.width * 0.4f, 0f, 0f));
            SetHandAlpha(Mathf.Clamp01(handA));
            SetHandScale(Mathf.Lerp(1f, 0.85f, press));
        }

        void LayoutHammerMode()
        {
            if (hammerTarget != null)
            {
                PlaceMonster(hammerTarget);
                Vector2 c = CanvasSize();
                hammerTarget.root.anchoredPosition = new Vector2((landscape ? 0.68f : 0.78f) * c.x, FloorTop());
            }
            if (hammerRoot != null)
            {
                float s = landscape ? 0.8f : 1f;
                hammerRoot.localScale = new Vector3(s, s, 1f);
                hammerRoot.anchoredPosition = HammerPos();
            }
            if (captionText != null)
            {
                RectTransform r = captionText.rectTransform;
                r.anchorMin = r.anchorMax = new Vector2(0.5f, 0f);
                r.pivot = new Vector2(0.5f, 0.5f);
                r.anchoredPosition = new Vector2(0f, FloorTop() * 0.5f);
                r.sizeDelta = new Vector2(CanvasSize().x - 80f, FloorTop() * 0.9f);
            }
        }

        Vector2 HammerPos()
        {
            Vector2 c = CanvasSize();
            return new Vector2((landscape ? 0.3f : 0.2f) * c.x, landscape ? c.y * 0.52f : c.y * 0.53f);
        }

        Image HeadImage(Monster m)
        {
            for (int i = 0; i < m.parts.Count; i++)
                if (m.parts[i].group == GHead) return m.partImgs[i];
            return null;
        }

        /// <summary>Orange construction hard hat, made of plain rects so it scales with the head.</summary>
        static void AddHardHat(RectTransform head)
        {
            UIRect("HatDome", head, new Vector2(0.02f, 0.62f), new Vector2(0.98f, 1.2f), HatColor);
            UIRect("HatTop", head, new Vector2(0.16f, 1.2f), new Vector2(0.84f, 1.32f), HatColor);
            UIRect("HatRidge", head, new Vector2(0.42f, 0.7f), new Vector2(0.58f, 1.32f), HatShade);
            UIRect("HatBand", head, new Vector2(0.02f, 0.62f), new Vector2(0.98f, 0.7f), HatBand);
            UIRect("HatBrim", head, new Vector2(-0.18f, 0.54f), new Vector2(1.18f, 0.64f), HatShade);
        }

        static Image UIRect(string name, RectTransform parent, Vector2 min, Vector2 max, Color color)
        {
            var go = new GameObject(name, typeof(RectTransform), typeof(Image));
            go.layer = 5;
            RectTransform r = (RectTransform)go.transform;
            r.SetParent(parent, false);
            r.anchorMin = min;
            r.anchorMax = max;
            r.offsetMin = r.offsetMax = Vector2.zero;
            Image img = go.GetComponent<Image>();
            img.color = color;
            img.raycastTarget = false;
            return img;
        }

        /// <summary>Sledgehammer: dark steel head on the left, thin black handle to the right. Pivot = center.</summary>
        static RectTransform BuildHammer(RectTransform parent)
        {
            var go = new GameObject("Hammer", typeof(RectTransform));
            go.layer = 5;
            RectTransform root = (RectTransform)go.transform;
            root.SetParent(parent, false);
            root.anchorMin = root.anchorMax = Vector2.zero;
            root.pivot = new Vector2(0.5f, 0.5f);
            root.sizeDelta = new Vector2(300f, 84f);

            // handle
            UIRect("Handle", root, new Vector2(0.14f, 0.44f), new Vector2(1f, 0.56f), new Color32(20, 20, 24, 255));
            UIRect("Grip", root, new Vector2(0.86f, 0.42f), new Vector2(1f, 0.58f), new Color32(45, 45, 52, 255));
            // head
            UIRect("Head", root, new Vector2(0f, 0.12f), new Vector2(0.2f, 0.88f), new Color32(52, 54, 60, 255));
            UIRect("HeadLight", root, new Vector2(0.02f, 0.66f), new Vector2(0.18f, 0.84f), new Color32(92, 96, 106, 255));
            UIRect("HeadFace", root, new Vector2(0f, 0.12f), new Vector2(0.04f, 0.88f), new Color32(34, 35, 40, 255));
            return root;
        }

        TMP_Text BuildCaption()
        {
            TMP_Text source = waveText != null ? waveText : hintLabel;
            if (source == null) return null;
            GameObject go = Instantiate(source.gameObject, canvasRect != null ? (Transform)canvasRect : source.transform.parent, false);
            go.name = "HammerCaption";
            go.SetActive(true);
            TMP_Text t = go.GetComponent<TMP_Text>();
            t.text = string.IsNullOrEmpty(hammerCaption) ? "" : hammerCaption.Replace("\\n", "\n");
            t.color = Color.white;
            t.alpha = 1f;
            t.fontSize = landscape ? 64f : 78f;
            t.alignment = TextAlignmentOptions.Center;
            t.rectTransform.localScale = Vector3.one;
            return t;
        }

        // ---------------------------------------------------------------- end

        bool finished;

        void FinishGame()
        {
            if (finished) return;
            finished = true;
            phase = Phase.Done;
            HideHand();
            if (hintPill != null) hintPill.gameObject.SetActive(false);
            LunaBridge.GameEnded();
            LunaBridge.InstallFullGame();
        }

        public void PlaySfx(AudioClip clip, float pitch)
        {
            if (clip == null || sfxSources.Count == 0) return;
            AudioSource s = sfxSources[nextSfx];
            nextSfx = (nextSfx + 1) % sfxSources.Count;
            s.Stop();
            s.clip = clip;
            s.pitch = pitch;
            s.volume = sfxVolume;
            s.Play();
        }

        static void SetAlpha(Graphic g, float a)
        {
            Color c = g.color;
            c.a = a;
            g.color = c;
        }
    }
}
