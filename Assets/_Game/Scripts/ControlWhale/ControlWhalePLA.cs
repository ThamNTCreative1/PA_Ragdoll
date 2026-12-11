using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

namespace MelonAd
{
    /// <summary>
    /// Control The Whale playable.
    /// Tutorial: a hand circles the joystick ring ("CONTROL THE WHALE") and the whale follows it.
    /// The player drags a floating joystick to steer the whale (head + 6 body segments following its own path).
    /// Melons walk on the seabed, swim, or tread water at the surface; any touch with the whale knocks them
    /// into a ragdoll that falls / sinks dead. Goal hint "CATCH 15 MELONS" (counter counts down).
    /// At the 10th kill the UPGRADE card pops up -> tap anywhere = CTA.
    /// Hierarchy is built by Game/Control Whale/Build Scene (ControlWhaleBuilder). Screen Space Overlay UI only;
    /// whale, characters, fish, weeds and FX are created at runtime from the sprite references below.
    /// World space = canvas units, origin at the seabed (y = 0) in the middle of the level, y up.
    /// </summary>
    public class ControlWhalePLA : MonoBehaviour
    {
        [LunaPlaygroundAsset("BGM", 0, "Control Whale")] public AudioClip BGM;
        [LunaPlaygroundField("Melons in the goal text", 1, "Control Whale")] public int targetCount = 15;
        [LunaPlaygroundField("Show UPGRADE at kill #", 2, "Control Whale")] public int upgradeAt = 10;
        [LunaPlaygroundField("Whale speed", 3, "Control Whale")] public float whaleSpeed = 850f;
        [LunaPlaygroundField("Whale turn speed (deg/s)", 4, "Control Whale")] public float turnSpeed = 240f;
        [LunaPlaygroundField("Whale size", 5, "Control Whale")] public float whaleScale = 0.46f;
        [LunaPlaygroundField("Melon size", 6, "Control Whale")] public float charScale = 0.3f;
        [LunaPlaygroundField("End Time (s, 0 = off)", 7, "Control Whale")] public float EndTime = 45f;

        [Header("Refs")]
        public RectTransform canvasRect;
        public RectTransform world;
        public RectTransform skyStrip;
        public RectTransform waterStrip;
        public RectTransform surfaceLine;
        public RectTransform weedBackRoot;
        public RectTransform fishRoot;
        public RectTransform whaleRoot;
        public RectTransform charRoot;
        public RectTransform fxRoot;
        public RectTransform weedFrontRoot;
        public RectTransform uiRoot;
        public RectTransform hud;
        public Image hudIcon;
        public Image digitTens;
        public Image digitOnes;
        public Image hintControl;
        public Image hintCatch;
        public RectTransform joyBase;
        public RectTransform joyKnob;
        public RectTransform tutRing;
        public RectTransform tutKnob;
        public RectTransform tutHand;
        public GameObject upgradePanel;
        public Image upgradeDim;
        public RectTransform upgradeCard;
        public RectTransform upgradeFinger;
        public AudioSource bgmSource;
        public List<AudioSource> sfxSources = new List<AudioSource>();

        [Header("Characters: 9 sprites + 9 template rects (x, y, w, h; y down) per skin")]
        [Tooltip("Part order: head, body, body_mid, body_down, up_arm, down_arm, up_leg, down_leg, foot")]
        public List<Sprite> skinSprites = new List<Sprite>();
        public List<Vector4> skinRects = new List<Vector4>();
        [Range(0f, 1f)] public float melonSkinChance = 0.55f;

        [Header("Whale: head_up, head_down, b_0..b_5 + template rects")]
        public List<Sprite> whaleSprites = new List<Sprite>();
        public List<Vector4> whaleRects = new List<Vector4>();

        [Header("Sprites")]
        public List<Sprite> digits = new List<Sprite>();
        public Sprite bloodSprite;
        public Sprite bloodChunkSprite;
        public Sprite bubbleSprite;
        public Sprite fishSprite;
        public Sprite weedTall;
        public Sprite weedSmallA;
        public Sprite weedSmallB;

        [Header("Sound")]
        public AudioClip clickSfx;
        public AudioClip hitSfx;
        public AudioClip upgradeSfx;
        public List<AudioClip> deathSfx = new List<AudioClip>();
        [Range(0f, 1f)] public float bgmVolume = 0.5f;
        [Range(0f, 1f)] public float sfxVolume = 1f;

        [Header("Level")]
        public float surfaceY = 1150f;
        public float groundY = 0f;
        public float minWorldHalf = 1750f;
        public int startMelons = 14;
        public int minAlive = 9;

        // ------------------------------------------------------------ constants

        const float K = 1.6875f;               // template (640 x 1136) -> canvas (1080 x 1920)
        const int NP = 11;                     // ragdoll points
        const int PHead = 0, PShoulder = 1, PHip = 2, PElbowF = 3, PHandF = 4, PElbowB = 5, PHandB = 6;
        const int PKneeF = 7, PAnkleF = 8, PKneeB = 9, PAnkleB = 10;
        const int NBones = 10;
        static readonly int[] BoneA = { 2, 1, 1, 3, 1, 5, 2, 7, 2, 9 };
        static readonly int[] BoneB = { 1, 0, 3, 4, 5, 6, 7, 8, 9, 10 };
        // per image (draw order): template part, bone, back limb
        static readonly int[] ImgPart = { 4, 5, 6, 7, 8, 3, 2, 1, 0, 6, 7, 8, 4, 5 };
        static readonly int[] ImgBone = { 4, 5, 8, 9, 9, 0, 0, 0, 1, 6, 7, 7, 2, 3 };
        static readonly bool[] ImgBack = { true, true, true, true, true, false, false, false, false, false, false, false, false, false };

        // whale template: joints on the spine line (head faces -x in the art)
        static readonly float[] SegJointX = { 545f, 838f, 1062f, 1330f, 1624f, 2080f, 2392f };
        const float SpineY = 306f;
        static readonly float[] SegRad = { 205f, 190f, 175f, 150f, 110f, 90f };

        static readonly Color BackTint = new Color(0.68f, 0.68f, 0.68f, 1f);
        static readonly Color BloodColor = new Color32(196, 18, 24, 255);

        // ------------------------------------------------------------ types

        class Skin
        {
            public int index;
            public readonly Vector2[] T = new Vector2[NP];       // template points (y down)
            public readonly Vector2[] rest = new Vector2[NBones];  // y up
            public float stand;                                    // hip -> sole, template px
            public float shoulderH;                                // hip -> shoulder, template px
        }

        class Char
        {
            public Skin skin;
            public RectTransform root;
            public readonly RectTransform[] img = new RectTransform[14];
            public readonly Image[] gfx = new Image[14];
            public readonly Vector2[] p = new Vector2[NP];
            public readonly Vector2[] v = new Vector2[NP];
            public readonly Vector2[] prev = new Vector2[NP];
            public float s, f = 1f;
            public int type;            // 0 walk on the seabed, 1 swim, 2 tread water at the surface
            public Vector2 pos;         // hip, alive
            public float speed, baseY, t, phase, turnT, fearT;
            public bool dead, fading;
            public float deadT, alpha = 1f, bleedT;
        }

        class Fish
        {
            public RectTransform r;
            public Vector2 pos;
            public float vx, baseY, t, size;
        }

        class Weed
        {
            public RectTransform r;
            public float phase, amp;
        }

        class Particle
        {
            public RectTransform r;
            public Image img;
            public bool active;
            public Vector2 vel;
            public float t, dur, s0, s1, grav, drag, spin, rot;
            public Color c0, c1;
        }

        enum State { Tutorial, Play, Upgrade }

        // ------------------------------------------------------------ runtime state

        State state = State.Tutorial;
        readonly List<Skin> skins = new List<Skin>();
        readonly List<Char> chars = new List<Char>();
        readonly List<Fish> fishes = new List<Fish>();
        readonly List<Weed> weeds = new List<Weed>();
        readonly List<Particle> particles = new List<Particle>();
        int nextSfx, nextParticle;

        // whale
        RectTransform whaleHead, whaleJaw;
        readonly RectTransform[] whaleSeg = new RectTransform[6];
        readonly float[] segRoll = new float[7];
        readonly Vector2[] joints = new Vector2[7];
        readonly Vector2[] circC = new Vector2[8];
        readonly float[] circR = new float[8];
        readonly List<Vector2> trail = new List<Vector2>();
        Vector2 whalePos, whaleVel, lastTrail, mouthPos;
        float heading = 180f, spd, jawAngle, jawSnap;
        bool inAir;

        // input / UI
        bool pressing, started;
        Vector2 joyCenter, inDir;
        float inMag, joyRadius = 130f, lastInputTime;
        float tutAngle, tutAlpha, hintCatchT = -1f, hudPop, hudAlpha;
        int kills;
        float upgradeDelay = -1f, upgradeT, timeScale = 1f, targetTimeScale = 1f;
        float elapsed, spawnTimer, shake, bubbleTimer;
        Vector2 cam, canvasSize;
        float worldHalf;
        bool camInit;
        float baseSurfaceY;

        // ------------------------------------------------------------ lifecycle

        void Awake()
        {
            baseSurfaceY = surfaceY;
            if (upgradePanel != null) upgradePanel.SetActive(false);
            for (int i = 0; i < 180; i++) particles.Add(NewParticle());
        }

        void Start()
        {
            if (bgmSource != null)
            {
                if (BGM != null) bgmSource.clip = BGM;
                bgmSource.loop = true;
                bgmSource.volume = bgmVolume;
                if (bgmSource.clip != null) bgmSource.Play();
            }

            canvasSize = canvasRect.rect.size;
            worldHalf = Mathf.Max(minWorldHalf, canvasSize.x * 0.5f + 500f);
            LayoutWater();
            BuildSkins();
            BuildWhale();
            BuildDecor();
            SpawnInitial();

            if (joyBase != null) joyBase.gameObject.SetActive(false);
            if (joyKnob != null) joyKnob.gameObject.SetActive(false);
            SetAlpha(hintCatch, 0f);
            hudAlpha = 0f;
            ApplyHudAlpha();
            RefreshHud();
            tutAlpha = 1f;
        }

        void Update()
        {
            float rdt = Mathf.Min(Time.deltaTime, 1f / 30f);
            Vector2 cs = canvasRect.rect.size;
            if (cs != canvasSize) { canvasSize = cs; LayoutWater(); }
            worldHalf = Mathf.Max(minWorldHalf, canvasSize.x * 0.5f + 500f);
            elapsed += rdt;
            timeScale = Mathf.MoveTowards(timeScale, targetTimeScale, rdt * 2.5f);
            float dt = rdt * timeScale;

            HandleInput();
            UpdateWhale(dt);
            UpdateChars(dt);
            UpdateFish(dt);
            UpdateWeeds();
            UpdateAmbient(dt);
            UpdateParticles(dt);
            UpdateCamera(rdt);
            UpdateTutorial(rdt);
            UpdateHud(rdt);
            UpdateUpgrade(rdt);

            if (upgradeDelay >= 0f)
            {
                upgradeDelay -= rdt;
                if (upgradeDelay < 0f) ShowUpgrade();
            }
            if (EndTime > 0f && elapsed > EndTime && state != State.Upgrade && upgradeDelay < 0f) ShowUpgrade();
        }

        /// <summary>Tall portrait screens: raise the surface so the water fills the view (~560 units of sky stay visible).</summary>
        void LayoutWater()
        {
            surfaceY = Mathf.Max(baseSurfaceY, canvasSize.y - 230f - 560f);
            if (waterStrip != null) waterStrip.sizeDelta = new Vector2(waterStrip.sizeDelta.x, surfaceY - groundY);
            if (skyStrip != null) skyStrip.anchoredPosition = new Vector2(skyStrip.anchoredPosition.x, surfaceY);
            if (surfaceLine != null) surfaceLine.anchoredPosition = new Vector2(surfaceLine.anchoredPosition.x, surfaceY);
        }

        // ------------------------------------------------------------ input

        Vector2 ScreenToUi(Vector3 sp)
        {
            return new Vector2(sp.x / Mathf.Max(1, Screen.width) * canvasSize.x, sp.y / Mathf.Max(1, Screen.height) * canvasSize.y);
        }

        void HandleInput()
        {
            Vector2 mp = ScreenToUi(Input.mousePosition);
            if (state == State.Upgrade)
            {
                pressing = false;
                inMag = 0f;
                if (Input.GetMouseButtonDown(0) && upgradeT > 0.35f)
                {
                    PlaySfx(clickSfx, 1f);
                    LunaBridge.InstallFullGame();
                }
                return;
            }

            if (Input.GetMouseButtonDown(0))
            {
                pressing = true;
                joyCenter = new Vector2(Mathf.Clamp(mp.x, joyRadius, canvasSize.x - joyRadius), Mathf.Clamp(mp.y, joyRadius, canvasSize.y - joyRadius));
                if (!started)
                {
                    started = true;
                    state = State.Play;
                    hintCatchT = 0f;
                    PlaySfx(clickSfx, 1f);
                }
                if (joyBase != null) { joyBase.gameObject.SetActive(true); joyBase.anchoredPosition = joyCenter; }
                if (joyKnob != null) { joyKnob.gameObject.SetActive(true); joyKnob.anchoredPosition = joyCenter; }
            }

            if (pressing && Input.GetMouseButton(0))
            {
                Vector2 d = mp - joyCenter;
                float m = d.magnitude;
                if (m > joyRadius)
                {
                    // floating joystick: the base follows the finger
                    joyCenter += d / m * (m - joyRadius);
                    d = d / m * joyRadius;
                    m = joyRadius;
                    if (joyBase != null) joyBase.anchoredPosition = joyCenter;
                }
                if (m > 0.01f) inDir = d / m;
                inMag = m / joyRadius;
                if (joyKnob != null) joyKnob.anchoredPosition = joyCenter + d;
                lastInputTime = elapsed;
            }
            else if (pressing)
            {
                pressing = false;
                inMag = 0f;
                lastInputTime = elapsed;
                if (joyBase != null) joyBase.gameObject.SetActive(false);
                if (joyKnob != null) joyKnob.gameObject.SetActive(false);
            }
        }

        // ------------------------------------------------------------ whale

        void BuildWhale()
        {
            float ws = whaleScale;
            // body: tail first so the head draws on top
            for (int i = 5; i >= 0; i--)
            {
                Vector4 r = whaleRects[2 + i];
                RectTransform seg = NewImage("Seg" + i, whaleRoot, whaleSprites[2 + i]);
                seg.sizeDelta = new Vector2(r.z, r.w);
                seg.pivot = new Vector2((SegJointX[i] - r.x) / r.z, (r.y + r.w - SpineY) / r.w);
                whaleSeg[i] = seg;
            }
            whaleHead = NewRect("Head", whaleRoot);
            Vector4 jr = whaleRects[1];
            whaleJaw = NewImage("Jaw", whaleHead, whaleSprites[1]);
            whaleJaw.sizeDelta = new Vector2(jr.z, jr.w);
            whaleJaw.pivot = new Vector2((SegJointX[0] - jr.x) / jr.z, (jr.y + jr.w - SpineY) / jr.w);
            Vector4 ur = whaleRects[0];
            RectTransform up = NewImage("Upper", whaleHead, whaleSprites[0]);
            up.sizeDelta = new Vector2(ur.z, ur.w);
            up.pivot = new Vector2((SegJointX[0] - ur.x) / ur.z, (ur.y + ur.w - SpineY) / ur.w);

            whalePos = new Vector2(150f, surfaceY * 0.5f);
            heading = 180f;
            spd = whaleSpeed * 0.45f;
            whaleVel = Dir(heading) * spd;
            trail.Clear();
            float len = (SegJointX[6] - SegJointX[0]) * ws + 200f;
            for (float d = 8f; d < len; d += 8f) trail.Add(whalePos - Dir(heading) * d);
            lastTrail = whalePos;
            for (int i = 0; i < segRoll.Length; i++) segRoll[i] = 1f;
            RenderWhale(0f);
        }

        void UpdateWhale(float dt)
        {
            if (dt <= 0f) { RenderWhale(0f); return; }
            Vector2 steer = Vector2.zero;
            float mag = 0f;
            if (state == State.Play && pressing && inMag > 0.2f) { steer = inDir; mag = inMag; }
            else if (state == State.Tutorial) { steer = new Vector2(Mathf.Cos(tutAngle), Mathf.Sin(tutAngle)); mag = 0.5f; }

            bool water = whalePos.y < surfaceY;
            if (water)
            {
                if (inAir)
                {
                    inAir = false;
                    Splash(new Vector2(whalePos.x, surfaceY), 1.2f);
                    PlaySfx(hitSfx, 0.7f);
                    spd = Mathf.Min(whaleVel.magnitude * 0.8f, whaleSpeed);
                    heading = Mathf.Atan2(whaleVel.y, whaleVel.x) * Mathf.Rad2Deg;
                }
                if (mag > 0f) heading = Mathf.MoveTowardsAngle(heading, Mathf.Atan2(steer.y, steer.x) * Mathf.Rad2Deg, turnSpeed * dt);

                Vector2 hd = Dir(heading);
                Vector2 mouth = whalePos + hd * (520f * whaleScale);
                if (mouth.y < groundY + 140f && hd.y < 0f) heading = Mathf.MoveTowardsAngle(heading, hd.x >= 0f ? 8f : 172f, 420f * dt);
                if (whalePos.x > worldHalf - 380f && hd.x > 0f) heading = Mathf.MoveTowardsAngle(heading, hd.y >= 0f ? 175f : 185f, 300f * dt);
                if (whalePos.x < -worldHalf + 380f && hd.x < 0f) heading = Mathf.MoveTowardsAngle(heading, hd.y >= 0f ? 5f : -5f, 300f * dt);

                float targetSpd = mag > 0f ? whaleSpeed * Mathf.Lerp(0.6f, 1f, mag) : whaleSpeed * 0.42f;
                spd = Mathf.MoveTowards(spd, targetSpd, 1200f * dt);
                whaleVel = Dir(heading) * spd;
            }
            else
            {
                if (!inAir)
                {
                    inAir = true;
                    whaleVel *= 1.2f;
                    Splash(new Vector2(whalePos.x, surfaceY), 1f);
                    PlaySfx(hitSfx, 0.85f);
                }
                whaleVel.y -= 1700f * dt;
                heading = Mathf.Atan2(whaleVel.y, whaleVel.x) * Mathf.Rad2Deg;
            }

            whalePos += whaleVel * dt;
            whalePos.x = Mathf.Clamp(whalePos.x, -worldHalf + 150f, worldHalf - 150f);
            if (whalePos.y < groundY + 140f) whalePos.y = groundY + 140f;

            if ((whalePos - lastTrail).sqrMagnitude > 64f)
            {
                trail.Insert(0, whalePos);
                lastTrail = whalePos;
                if (trail.Count > 600) trail.RemoveAt(trail.Count - 1);
            }

            // bubbles from the blowhole while swimming fast
            bubbleTimer -= dt;
            if (!inAir && bubbleTimer <= 0f)
            {
                bubbleTimer = Random.Range(0.08f, 0.2f);
                Vector2 at = PointAt(Random.Range(0f, 900f) * whaleScale) + Random.insideUnitCircle * 40f;
                Bubble(at, Random.Range(10f, 22f));
            }

            RenderWhale(dt);
        }

        void RenderWhale(float dt)
        {
            float ws = whaleScale;
            for (int i = 0; i < 7; i++) joints[i] = PointAt((SegJointX[i] - SegJointX[0]) * ws);

            // head
            float rollStep = dt * 4.5f;
            segRoll[6] = Roll(segRoll[6], heading, rollStep);
            whaleHead.anchoredPosition = whalePos;
            whaleHead.localRotation = Quaternion.Euler(0f, 0f, heading + 180f);
            whaleHead.localScale = new Vector3(ws, ws * segRoll[6], 1f);

            for (int i = 0; i < 6; i++)
            {
                Vector2 d = joints[i] - joints[i + 1];
                float a = Mathf.Atan2(d.y, d.x) * Mathf.Rad2Deg;
                segRoll[i] = Roll(segRoll[i], a, rollStep);
                whaleSeg[i].anchoredPosition = joints[i];
                whaleSeg[i].localRotation = Quaternion.Euler(0f, 0f, a + 180f);
                whaleSeg[i].localScale = new Vector3(ws, ws * segRoll[i], 1f);
            }

            // collision circles
            Vector2 hd = Dir(heading);
            mouthPos = whalePos + hd * (520f * ws);
            circC[0] = whalePos + hd * (390f * ws); circR[0] = 160f * ws;
            circC[1] = whalePos + hd * (150f * ws); circR[1] = 200f * ws;
            for (int i = 0; i < 6; i++)
            {
                circC[2 + i] = (joints[i] + joints[i + 1]) * 0.5f;
                circR[2 + i] = SegRad[i] * ws;
            }

            // jaw: open towards nearby prey, snap shut after a hit
            float target = 4f + 3f * Mathf.Sin(elapsed * 2f);
            for (int i = 0; i < chars.Count; i++)
            {
                Char c = chars[i];
                if (c.dead) continue;
                if ((c.p[PShoulder] - mouthPos).sqrMagnitude < 420f * 420f) { target = 26f; break; }
            }
            if (jawSnap > 0f) { jawSnap -= dt; target = 0f; }
            jawAngle = Mathf.Lerp(jawAngle, target, 1f - Mathf.Exp(-14f * dt));
            whaleJaw.localRotation = Quaternion.Euler(0f, 0f, jawAngle);
        }

        /// <summary>Art faces left: belly down when heading left (+1), rolled over (-1) when heading right.</summary>
        static float Roll(float cur, float angle, float step)
        {
            float c = Mathf.Cos(angle * Mathf.Deg2Rad);
            float t = cur;
            if (c > 0.12f) t = -1f;
            else if (c < -0.12f) t = 1f;
            else t = cur >= 0f ? 1f : -1f;
            if (step <= 0f) return t;
            return Mathf.MoveTowards(cur, t, step);
        }

        Vector2 PointAt(float dist)
        {
            Vector2 prev = whalePos;
            float acc = 0f;
            for (int i = 0; i < trail.Count; i++)
            {
                Vector2 q = trail[i];
                float seg = (q - prev).magnitude;
                if (seg > 0.0001f && acc + seg >= dist) return Vector2.Lerp(prev, q, (dist - acc) / seg);
                acc += seg;
                prev = q;
            }
            Vector2 dir = trail.Count >= 2 ? (trail[trail.Count - 1] - trail[trail.Count - 2]).normalized : -Dir(heading);
            return prev + dir * (dist - acc);
        }

        // ------------------------------------------------------------ characters

        void BuildSkins()
        {
            int n = Mathf.Min(skinSprites.Count, skinRects.Count) / 9;
            for (int k = 0; k < n; k++)
            {
                var sk = new Skin();
                sk.index = k;
                Vector4 rHead = skinRects[k * 9 + 0];
                Vector4 rUpArm = skinRects[k * 9 + 4];
                Vector4 rDownArm = skinRects[k * 9 + 5];
                Vector4 rUpLeg = skinRects[k * 9 + 6];
                Vector4 rDownLeg = skinRects[k * 9 + 7];
                Vector4 rFoot = skinRects[k * 9 + 8];
                sk.T[PHead] = new Vector2(rHead.x + rHead.z * 0.5f, rHead.y + rHead.w * 0.5f);
                sk.T[PShoulder] = new Vector2(rUpArm.x + rUpArm.z * 0.5f, rDownArm.y - 113f);
                sk.T[PHip] = new Vector2(rUpLeg.x + rUpLeg.z * 0.5f, rDownLeg.y - 114f);
                sk.T[PElbowF] = sk.T[PElbowB] = new Vector2(rDownArm.x + rDownArm.z * 0.5f, rDownArm.y + 12f);
                sk.T[PHandF] = sk.T[PHandB] = new Vector2(rDownArm.x + rDownArm.z * 0.5f, rDownArm.y + rDownArm.w - 16f);
                sk.T[PKneeF] = sk.T[PKneeB] = new Vector2(rDownLeg.x + rDownLeg.z * 0.5f, rDownLeg.y + 12f);
                sk.T[PAnkleF] = sk.T[PAnkleB] = new Vector2(rDownLeg.x + rDownLeg.z * 0.5f, rFoot.y + rFoot.w * 0.5f);
                for (int b = 0; b < NBones; b++)
                {
                    Vector2 a = sk.T[BoneA[b]], e = sk.T[BoneB[b]];
                    sk.rest[b] = new Vector2(e.x - a.x, -(e.y - a.y));
                }
                sk.stand = rFoot.y + rFoot.w - sk.T[PHip].y;
                sk.shoulderH = sk.T[PHip].y - sk.T[PShoulder].y;
                skins.Add(sk);
            }
        }

        Char NewChar(int type, float x, float y)
        {
            if (skins.Count == 0) return null;
            Skin sk = skins[Random.value < melonSkinChance || skins.Count == 1 ? 0 : Random.Range(1, skins.Count)];
            var c = new Char();
            c.skin = sk;
            c.s = charScale * Random.Range(0.92f, 1.08f);
            c.f = Random.value < 0.5f ? -1f : 1f;
            c.type = type;
            c.root = NewRect("Melon", charRoot);
            for (int i = 0; i < 14; i++)
            {
                int part = ImgPart[i];
                Vector4 r = skinRects[sk.index * 9 + part];
                RectTransform im = NewImage(part.ToString(), c.root, skinSprites[sk.index * 9 + part]);
                im.sizeDelta = new Vector2(r.z, r.w);
                Vector2 a = sk.T[BoneA[ImgBone[i]]];
                im.pivot = new Vector2((a.x - r.x) / r.z, (r.y + r.w - a.y) / r.w);
                c.img[i] = im;
                c.gfx[i] = im.GetComponent<Image>();
                if (ImgBack[i]) c.gfx[i].color = BackTint;
            }
            c.t = Random.Range(0f, 10f);
            c.phase = Random.Range(0f, 6.28f);
            c.turnT = Random.Range(2f, 6f);
            if (type == 0) { c.speed = Random.Range(55f, 95f); c.pos = new Vector2(x, groundY + sk.stand * c.s - 4f); }
            else if (type == 1) { c.speed = Random.Range(40f, 80f); c.baseY = y; c.pos = new Vector2(x, y); }
            else { c.speed = Random.Range(15f, 35f); c.pos = new Vector2(x, surfaceY - sk.shoulderH * c.s * 0.8f); }
            chars.Add(c);
            PoseAlive(c, 0f);
            RenderChar(c);
            return c;
        }

        void SpawnInitial()
        {
            float half = worldHalf - 250f;
            for (int i = 0; i < startMelons; i++)
            {
                int type = i % 3 == 0 ? 1 : (i % 5 == 4 ? 2 : 0);
                float x = Mathf.Lerp(-half, half, (i + Random.Range(0.2f, 0.8f)) / startMelons);
                if (Mathf.Abs(x - whalePos.x) < 220f) x += 260f;
                NewChar(type, x, Random.Range(280f, surfaceY - 330f));
            }
        }

        void SpawnOffscreen()
        {
            float side = Random.value < 0.5f ? -1f : 1f;
            float x = cam.x + side * (canvasSize.x * 0.5f + Random.Range(120f, 320f));
            if (Mathf.Abs(x) > worldHalf - 150f) x = cam.x - side * (canvasSize.x * 0.5f + Random.Range(120f, 320f));
            x = Mathf.Clamp(x, -worldHalf + 150f, worldHalf - 150f);
            float r = Random.value;
            int type = r < 0.45f ? 0 : (r < 0.8f ? 1 : 2);
            Char c = NewChar(type, x, Random.Range(280f, surfaceY - 330f));
            if (c != null) c.f = x > cam.x ? -1f : 1f;
        }

        void UpdateChars(float dt)
        {
            if (dt <= 0f) return;
            int alive = 0, deadCount = 0;
            for (int i = chars.Count - 1; i >= 0; i--)
            {
                Char c = chars[i];
                if (c.dead)
                {
                    deadCount++;
                    UpdateDead(c, dt);
                    if (c.fading)
                    {
                        c.alpha -= dt * 1.5f;
                        for (int k = 0; k < 14; k++)
                        {
                            Color col = c.gfx[k].color;
                            col.a = Mathf.Max(0f, c.alpha);
                            c.gfx[k].color = col;
                        }
                        if (c.alpha <= 0f)
                        {
                            Destroy(c.root.gameObject);
                            chars.RemoveAt(i);
                            continue;
                        }
                    }
                }
                else
                {
                    alive++;
                    UpdateAlive(c, dt);
                    if (!c.dead && state == State.Play) TryHit(c);
                }
                RenderChar(c);
            }

            // keep the seabed readable: fade the oldest corpses
            if (deadCount > 12)
            {
                for (int i = 0; i < chars.Count; i++)
                    if (chars[i].dead && !chars[i].fading) { chars[i].fading = true; break; }
            }

            if (state != State.Upgrade)
            {
                spawnTimer -= dt;
                if (alive < minAlive && spawnTimer <= 0f)
                {
                    spawnTimer = 0.6f;
                    SpawnOffscreen();
                }
            }
        }

        void UpdateAlive(Char c, float dt)
        {
            c.t += dt;
            Vector2 toWhale = c.pos - mouthPos;
            bool fear = toWhale.sqrMagnitude < 560f * 560f || (c.pos - whalePos).sqrMagnitude < 420f * 420f;
            if (fear) c.fearT = 0.8f; else c.fearT -= dt;
            bool scared = c.fearT > 0f;
            float edge = worldHalf - 160f;

            if (c.type == 0)
            {
                c.turnT -= dt;
                if (scared) c.f = toWhale.x >= 0f ? 1f : -1f;
                else if (c.turnT <= 0f) { c.turnT = Random.Range(2.5f, 6f); if (Random.value < 0.5f) c.f = -c.f; }
                if (c.pos.x > edge) c.f = -1f;
                if (c.pos.x < -edge) c.f = 1f;
                float v = scared ? 230f : c.speed;
                c.pos.x += c.f * v * dt;
                c.phase += dt * (scared ? 13f : 6.5f);
                c.pos.y = groundY + c.skin.stand * c.s - 4f;
            }
            else if (c.type == 1)
            {
                c.turnT -= dt;
                if (scared) c.f = toWhale.x >= 0f ? 1f : -1f;
                else if (c.turnT <= 0f) { c.turnT = Random.Range(3f, 7f); if (Random.value < 0.4f) c.f = -c.f; }
                if (c.pos.x > edge) c.f = -1f;
                if (c.pos.x < -edge) c.f = 1f;
                c.pos.x += c.f * (scared ? 170f : c.speed) * dt;
                c.pos.y = c.baseY + Mathf.Sin(c.t * 1.6f) * 26f;
                c.phase += dt * (scared ? 9f : 4.5f);
            }
            else
            {
                if (c.pos.x > edge) c.f = -1f;
                if (c.pos.x < -edge) c.f = 1f;
                if (scared) c.f = toWhale.x >= 0f ? 1f : -1f;
                c.pos.x += c.f * (scared ? 90f : c.speed) * dt;
                c.pos.y = surfaceY - c.skin.shoulderH * c.s * 0.8f + Mathf.Sin(c.t * 2.3f) * 9f;
                c.phase += dt * (scared ? 12f : 7f);
            }
            PoseAlive(c, scared ? 1f : 0f);
        }

        void PoseAlive(Char c, float fear)
        {
            float ph = c.phase;
            float sn = Mathf.Sin(ph);
            if (c.type == 0)
            {
                float bob = Mathf.Abs(Mathf.Cos(ph)) * 5f;
                float swing = fear > 0f ? 38f : 26f;
                float armA = fear > 0f ? 150f + 25f * Mathf.Sin(ph * 1.3f) : -22f * sn;
                float armB = fear > 0f ? 140f - 25f * Mathf.Sin(ph * 1.3f + 1f) : 22f * sn;
                Pose(c, c.pos + new Vector2(0f, bob), fear > 0f ? 12f : 4f, 0f,
                    armA, 18f, armB, 18f,
                    swing * sn, Mathf.Max(0f, 45f * Mathf.Sin(ph + 1.2f)),
                    -swing * sn, Mathf.Max(0f, 45f * Mathf.Sin(ph + 1.2f + Mathf.PI)));
            }
            else if (c.type == 1)
            {
                // swimming forwards: body almost horizontal, windmill arms, flutter kick
                float stroke = ph * Mathf.Rad2Deg;
                Pose(c, c.pos, 68f + 4f * sn, -25f,
                    stroke, 10f, stroke + 180f, 10f,
                    -68f + 16f * sn, 10f, -68f - 16f * sn, 10f);
            }
            else
            {
                // treading water / panicking at the surface
                float wave = 30f * sn;
                Pose(c, c.pos, 6f * Mathf.Sin(ph * 0.5f), 0f,
                    140f + wave, 20f, 120f - wave, 20f,
                    18f * sn, 20f, -18f * sn, 20f);
            }
        }

        Vector2 RV(Char c, int bone)
        {
            Vector2 r = c.skin.rest[bone];
            return new Vector2(r.x * c.f * c.s, r.y * c.s);
        }

        void Pose(Char c, Vector2 hip, float lean, float nod,
            float aF1, float aF2, float aB1, float aB2, float lF1, float lF2, float lB1, float lB2)
        {
            float f = c.f;
            Vector2[] p = c.p;
            p[PHip] = hip;
            p[PShoulder] = hip + Rot(RV(c, 0), -f * lean);
            p[PHead] = p[PShoulder] + Rot(RV(c, 1), -f * (lean + nod));
            p[PElbowF] = p[PShoulder] + Rot(RV(c, 2), f * aF1);
            p[PHandF] = p[PElbowF] + Rot(RV(c, 3), f * (aF1 + aF2));
            p[PElbowB] = p[PShoulder] + Rot(RV(c, 4), f * aB1);
            p[PHandB] = p[PElbowB] + Rot(RV(c, 5), f * (aB1 + aB2));
            p[PKneeF] = hip + Rot(RV(c, 6), f * lF1);
            p[PAnkleF] = p[PKneeF] + Rot(RV(c, 7), f * (lF1 - lF2));
            p[PKneeB] = hip + Rot(RV(c, 8), f * lB1);
            p[PAnkleB] = p[PKneeB] + Rot(RV(c, 9), f * (lB1 - lB2));
        }

        void RenderChar(Char c)
        {
            for (int i = 0; i < 14; i++)
            {
                int b = ImgBone[i];
                Vector2 a = c.p[BoneA[b]];
                Vector2 cur = c.p[BoneB[b]] - a;
                Vector2 rest = c.skin.rest[b];
                rest.x *= c.f;
                float ang = (Mathf.Atan2(cur.y, cur.x) - Mathf.Atan2(rest.y, rest.x)) * Mathf.Rad2Deg;
                RectTransform r = c.img[i];
                r.anchoredPosition = a;
                r.localRotation = Quaternion.Euler(0f, 0f, ang);
                r.localScale = new Vector3(c.f * c.s, c.s, 1f);
            }
        }

        void TryHit(Char c)
        {
            for (int k = 0; k < circC.Length; k++)
            {
                float r = circR[k] + 18f;
                float r2 = r * r;
                if ((c.p[PHead] - circC[k]).sqrMagnitude < r2 || (c.p[PShoulder] - circC[k]).sqrMagnitude < r2 ||
                    (c.p[PHip] - circC[k]).sqrMagnitude < r2 || (c.p[PKneeF] - circC[k]).sqrMagnitude < r2 ||
                    (c.p[PAnkleF] - circC[k]).sqrMagnitude < r2)
                {
                    Kill(c, circC[k]);
                    return;
                }
            }
        }

        void Kill(Char c, Vector2 from)
        {
            c.dead = true;
            c.deadT = 0f;
            c.bleedT = 0f;
            Vector2 center = (c.p[PShoulder] + c.p[PHip]) * 0.5f;
            Vector2 away = (center - from);
            away = away.sqrMagnitude > 1f ? away.normalized : Vector2.up;
            Vector2 baseV = whaleVel * 0.75f + away * 520f + new Vector2(0f, 260f);
            float spin = Random.Range(-1f, 1f) * 420f;
            for (int i = 0; i < NP; i++)
            {
                Vector2 rel = c.p[i] - center;
                c.v[i] = baseV + new Vector2(-rel.y, rel.x).normalized * spin * (rel.magnitude / 120f) + Random.insideUnitCircle * 140f;
            }
            Blood(center, 1f);
            PlaySfx(hitSfx, Random.Range(0.9f, 1.1f));
            if (deathSfx.Count > 0) PlaySfx(deathSfx[Random.Range(0, deathSfx.Count)], Random.Range(0.92f, 1.1f));
            jawSnap = 0.18f;
            shake = Mathf.Max(shake, 16f);
            c.root.SetSiblingIndex(0); // corpses behind the living

            kills++;
            hudPop = 1f;
            RefreshHud();
            if (kills == upgradeAt && state != State.Upgrade && upgradeDelay < 0f)
            {
                upgradeDelay = 0.7f;
                targetTimeScale = 0.35f;
            }
        }

        void UpdateDead(Char c, float dt)
        {
            c.deadT += dt;
            const int sub = 2;
            float h = dt / sub;
            Vector2[] p = c.p, v = c.v, prev = c.prev;
            float headR = 60f * c.s, footR = 12f;
            for (int s = 0; s < sub; s++)
            {
                for (int i = 0; i < NP; i++)
                {
                    prev[i] = p[i];
                    bool water = p[i].y < surfaceY;
                    v[i].y -= (water ? 650f : 2300f) * h;
                    float damp = water ? 1f - 1.6f * h : 1f - 0.1f * h;
                    v[i] *= damp;
                    p[i] += v[i] * h;
                }
                for (int it = 0; it < 4; it++)
                {
                    for (int b = 0; b < NBones; b++) Stick(p, BoneA[b], BoneB[b], c.skin.rest[b].magnitude * c.s);
                    Stick(p, PHead, PHip, (c.skin.T[PHip] - c.skin.T[PHead]).magnitude * c.s);
                    for (int i = 0; i < NP; i++)
                    {
                        float r = i == PHead ? headR : footR;
                        if (p[i].y < groundY + r) p[i].y = groundY + r;
                        // shoved by the whale body
                        for (int k = 0; k < circC.Length; k++)
                        {
                            Vector2 d = p[i] - circC[k];
                            float rr = circR[k] * 0.9f;
                            float m2 = d.sqrMagnitude;
                            if (m2 < rr * rr && m2 > 0.01f) p[i] = circC[k] + d / Mathf.Sqrt(m2) * rr;
                        }
                    }
                }
                for (int i = 0; i < NP; i++)
                {
                    v[i] = (p[i] - prev[i]) / h;
                    float r = i == PHead ? headR : footR;
                    if (p[i].y <= groundY + r + 0.5f) v[i].x *= 0.8f;
                    if (v[i].sqrMagnitude > 2600f * 2600f) v[i] = v[i].normalized * 2600f;
                }
            }

            // bleeding clouds for a moment
            if (c.deadT < 2.2f)
            {
                c.bleedT -= dt;
                if (c.bleedT <= 0f)
                {
                    c.bleedT = 0.2f;
                    Vector2 at = c.p[Random.value < 0.5f ? PShoulder : PHead];
                    SpawnParticle(bubbleSprite, at + Random.insideUnitCircle * 10f, Random.insideUnitCircle * 30f + new Vector2(0f, 20f),
                        Random.Range(1.2f, 2f), Random.Range(0.35f, 0.6f), Random.Range(1.3f, 2.1f), 0f, 2f,
                        new Color(BloodColor.r, BloodColor.g, BloodColor.b, 0.6f), new Color(0.45f, 0.02f, 0.04f, 0f), Random.Range(-60f, 60f));
                }
            }
        }

        static void Stick(Vector2[] p, int a, int b, float len)
        {
            Vector2 d = p[b] - p[a];
            float m = d.magnitude;
            if (m < 0.0001f) return;
            Vector2 corr = d * (0.5f * (m - len) / m);
            p[a] += corr;
            p[b] -= corr;
        }

        // ------------------------------------------------------------ decor

        void BuildDecor()
        {
            float half = 2600f;
            for (float x = -half; x < half; x += Random.Range(260f, 420f))
            {
                bool tall = Random.value < 0.45f;
                Sprite sp = tall ? weedTall : (Random.value < 0.5f ? weedSmallA : weedSmallB);
                if (sp == null) continue;
                bool front = !tall && Random.value < 0.35f;
                RectTransform r = NewImage("Weed", front ? weedFrontRoot : weedBackRoot, sp);
                float sc = K * (tall ? Random.Range(0.75f, 1.15f) : Random.Range(0.9f, 1.4f));
                r.sizeDelta = sp.rect.size;
                r.pivot = new Vector2(0.5f, 0.02f);
                r.anchoredPosition = new Vector2(x + Random.Range(-60f, 60f), groundY - 6f);
                r.localScale = new Vector3(Random.value < 0.5f ? -sc : sc, sc, 1f);
                var w = new Weed();
                w.r = r;
                w.phase = Random.Range(0f, 6.28f);
                w.amp = tall ? 4f : 7f;
                weeds.Add(w);
            }

            if (fishSprite != null)
            {
                for (int i = 0; i < 9; i++)
                {
                    var f = new Fish();
                    f.r = NewImage("Fish", fishRoot, fishSprite);
                    f.r.sizeDelta = fishSprite.rect.size;
                    f.size = K * Random.Range(0.9f, 1.4f);
                    f.pos = new Vector2(Random.Range(-half, half), Random.Range(200f, surfaceY - 150f));
                    f.baseY = f.pos.y;
                    f.vx = Random.Range(60f, 120f) * (Random.value < 0.5f ? -1f : 1f);
                    f.t = Random.Range(0f, 10f);
                    fishes.Add(f);
                }
            }
        }

        void UpdateFish(float dt)
        {
            float half = worldHalf + 300f;
            for (int i = 0; i < fishes.Count; i++)
            {
                Fish f = fishes[i];
                f.t += dt;
                Vector2 d = f.pos - whalePos;
                if (d.sqrMagnitude < 420f * 420f) { f.vx = Mathf.Sign(d.x == 0f ? 1f : d.x) * 380f; f.baseY = Mathf.Clamp(f.baseY + Mathf.Sign(d.y) * 120f * dt, 150f, surfaceY - 120f); }
                else f.vx = Mathf.MoveTowards(f.vx, Mathf.Sign(f.vx) * 90f, 200f * dt);
                f.pos.x += f.vx * dt;
                if (f.pos.x > half) f.pos.x = -half;
                if (f.pos.x < -half) f.pos.x = half;
                f.pos.y = f.baseY + Mathf.Sin(f.t * 1.3f) * 18f;
                f.r.anchoredPosition = f.pos;
                // art faces left
                f.r.localScale = new Vector3(f.vx > 0f ? -f.size : f.size, f.size, 1f);
            }
        }

        void UpdateWeeds()
        {
            for (int i = 0; i < weeds.Count; i++)
            {
                Weed w = weeds[i];
                float a = Mathf.Sin(elapsed * 1.3f + w.phase) * w.amp;
                float dx = w.r.anchoredPosition.x - whalePos.x;
                if (Mathf.Abs(dx) < 300f && whalePos.y < 700f) a += Mathf.Sign(dx) * -10f * (1f - Mathf.Abs(dx) / 300f);
                w.r.localRotation = Quaternion.Euler(0f, 0f, a);
            }
        }

        float ambientT;

        void UpdateAmbient(float dt)
        {
            ambientT -= dt;
            if (ambientT > 0f) return;
            ambientT = Random.Range(0.15f, 0.35f);
            Vector2 at = new Vector2(cam.x + Random.Range(-0.5f, 0.5f) * canvasSize.x, groundY + Random.Range(10f, 80f));
            Bubble(at, Random.Range(6f, 14f));
        }

        // ------------------------------------------------------------ camera / tutorial / hud / upgrade

        void UpdateCamera(float dt)
        {
            float H = canvasSize.y, W = canvasSize.x;
            float minY = groundY - 230f + H * 0.5f;
            float maxY = Mathf.Max(minY, surfaceY + 1500f - H * 0.5f);
            float ty = Mathf.Clamp(minY + Mathf.Max(0f, whalePos.y - (surfaceY - 200f)) * 0.9f, minY, maxY);
            float lim = Mathf.Max(0f, worldHalf - W * 0.5f);
            float tx = Mathf.Clamp(whalePos.x + Dir(heading).x * 160f, -lim, lim);
            if (!camInit) { cam = new Vector2(tx, ty); camInit = true; }
            cam.x = Mathf.Lerp(cam.x, tx, 1f - Mathf.Exp(-3f * dt));
            cam.y = Mathf.Lerp(cam.y, ty, 1f - Mathf.Exp(-4f * dt));

            shake = Mathf.MoveTowards(shake, 0f, dt * 60f);
            Vector2 off = shake > 0f ? Random.insideUnitCircle * shake : Vector2.zero;
            world.anchoredPosition = -cam + off;
        }

        void UpdateTutorial(float dt)
        {
            bool show = state == State.Tutorial || (state == State.Play && !pressing && elapsed - lastInputTime > 3.5f);
            tutAlpha = Mathf.MoveTowards(tutAlpha, show ? 1f : 0f, dt * 4f);
            tutAngle += dt * 1.05f;
            Vector2 c = new Vector2(canvasSize.x * 0.5f, 470f);
            Vector2 k = c + new Vector2(Mathf.Cos(tutAngle), Mathf.Sin(tutAngle)) * 95f;
            if (tutRing != null) { tutRing.anchoredPosition = c; SetAlphaTree(tutRing, tutAlpha * 0.9f); }
            if (tutKnob != null) { tutKnob.anchoredPosition = k; SetAlphaTree(tutKnob, tutAlpha); }
            if (tutHand != null) { tutHand.anchoredPosition = k; SetAlphaTree(tutHand, tutAlpha); }

            // hints: CONTROL THE WHALE -> CATCH 15 MELONS
            if (hintControl != null)
            {
                float a = hintControl.color.a;
                a = Mathf.MoveTowards(a, state == State.Tutorial ? 1f : 0f, dt * 3f);
                SetAlpha(hintControl, a);
                hintControl.rectTransform.localScale = Vector3.one * (1f + 0.04f * Mathf.Sin(elapsed * 5f));
            }
            if (hintCatch != null && hintCatchT >= 0f)
            {
                hintCatchT += dt;
                float a = hintCatchT < 0.3f ? hintCatchT / 0.3f : (hintCatchT < 3f ? 1f : Mathf.Max(0f, 1f - (hintCatchT - 3f) / 0.4f));
                if (state == State.Upgrade) a = 0f;
                SetAlpha(hintCatch, a);
                float pop = hintCatchT < 0.3f ? Mathf.Lerp(1.4f, 1f, hintCatchT / 0.3f) : 1f;
                hintCatch.rectTransform.localScale = Vector3.one * pop;
            }
        }

        void RefreshHud()
        {
            if (digits.Count < 10 || digitOnes == null) return;
            int n = Mathf.Max(0, targetCount - kills);
            int tens = n / 10, ones = n % 10;
            digitTens.gameObject.SetActive(tens > 0);
            digitTens.sprite = digits[Mathf.Min(9, tens)];
            digitOnes.sprite = digits[ones];
            Vector2 st = digitTens.sprite.rect.size * K, so = digitOnes.sprite.rect.size * K;
            Vector2 si = hudIcon.sprite != null ? hudIcon.sprite.rect.size * K : new Vector2(90f, 160f);
            digitTens.rectTransform.sizeDelta = st;
            digitOnes.rectTransform.sizeDelta = so;
            hudIcon.rectTransform.sizeDelta = si;
            float gap = 22f;
            float w = si.x + gap + (tens > 0 ? st.x + 6f : 0f) + so.x;
            float x = -w * 0.5f;
            hudIcon.rectTransform.anchoredPosition = new Vector2(x + si.x * 0.5f, 0f);
            x += si.x + gap;
            if (tens > 0) { digitTens.rectTransform.anchoredPosition = new Vector2(x + st.x * 0.5f, -10f); x += st.x + 6f; }
            digitOnes.rectTransform.anchoredPosition = new Vector2(x + so.x * 0.5f, -10f);
        }

        void UpdateHud(float dt)
        {
            hudAlpha = Mathf.MoveTowards(hudAlpha, started && state != State.Upgrade ? 1f : 0f, dt * 4f);
            ApplyHudAlpha();
            hudPop = Mathf.MoveTowards(hudPop, 0f, dt * 4f);
            if (hud != null) hud.localScale = Vector3.one * (1f + 0.35f * hudPop * hudPop);
        }

        void ApplyHudAlpha()
        {
            SetAlpha(hudIcon, hudAlpha);
            SetAlpha(digitTens, hudAlpha);
            SetAlpha(digitOnes, hudAlpha);
        }

        void ShowUpgrade()
        {
            if (state == State.Upgrade) return;
            upgradeDelay = -1f;
            state = State.Upgrade;
            upgradeT = 0f;
            targetTimeScale = 0.25f;
            pressing = false;
            if (joyBase != null) joyBase.gameObject.SetActive(false);
            if (joyKnob != null) joyKnob.gameObject.SetActive(false);
            if (upgradePanel != null) upgradePanel.SetActive(true);
            PlaySfx(upgradeSfx, 1f);
            LunaBridge.GameEnded();
            UpdateUpgrade(0f);
        }

        void UpdateUpgrade(float dt)
        {
            if (state != State.Upgrade) return;
            upgradeT += dt;
            if (upgradeDim != null) SetAlpha(upgradeDim, Mathf.Clamp01(upgradeT / 0.35f) * 0.62f);
            if (upgradeCard != null)
            {
                float t = Mathf.Clamp01(upgradeT / 0.5f);
                float s = BackOut(t);
                s *= 1f + 0.045f * Mathf.Sin(Mathf.Max(0f, upgradeT - 0.5f) * 5.5f);
                upgradeCard.localScale = new Vector3(s, s, 1f);
            }
            if (upgradeFinger != null)
            {
                float a = Mathf.Clamp01((upgradeT - 0.5f) / 0.25f);
                SetAlphaTree(upgradeFinger, a);
                float tap = Mathf.Abs(Mathf.Sin(upgradeT * 4f));
                upgradeFinger.anchoredPosition = new Vector2(150f + tap * 26f, -220f - tap * 30f);
                float fs = 1f - 0.12f * (1f - tap);
                upgradeFinger.localScale = new Vector3(fs, fs, 1f);
            }
        }

        static float BackOut(float t)
        {
            const float c1 = 1.9f, c3 = c1 + 1f;
            float u = t - 1f;
            return 1f + c3 * u * u * u + c1 * u * u;
        }

        // ------------------------------------------------------------ fx

        void Splash(Vector2 at, float power)
        {
            for (int i = 0; i < 22; i++)
            {
                Vector2 v = new Vector2(Random.Range(-420f, 420f), Random.Range(350f, 1100f) * power);
                SpawnParticle(bubbleSprite, at + new Vector2(Random.Range(-90f, 90f), 0f), v,
                    Random.Range(0.6f, 1f), Random.Range(0.35f, 0.7f), Random.Range(0.15f, 0.3f), 2000f, 0.4f,
                    new Color(1f, 1f, 1f, 0.9f), new Color(0.8f, 0.95f, 1f, 0f), 0f);
            }
            for (int i = 0; i < 10; i++)
                Bubble(at + new Vector2(Random.Range(-120f, 120f), Random.Range(-160f, -20f)), Random.Range(10f, 26f));
        }

        void Bubble(Vector2 at, float size)
        {
            float sc = size / 70f;
            SpawnParticle(bubbleSprite, at, new Vector2(Random.Range(-20f, 20f), Random.Range(120f, 220f)),
                Random.Range(1.2f, 2.2f), sc, sc * 1.25f, -60f, 0.5f,
                new Color(0.85f, 1f, 1f, 0.45f), new Color(0.85f, 1f, 1f, 0f), 0f);
        }

        void Blood(Vector2 at, float power)
        {
            for (int i = 0; i < 12; i++)
            {
                Vector2 v = Random.insideUnitCircle * 520f * power;
                SpawnParticle(bubbleSprite, at + Random.insideUnitCircle * 20f, v,
                    Random.Range(0.9f, 1.8f), Random.Range(0.45f, 0.8f), Random.Range(1.6f, 2.8f), 80f, 3f,
                    new Color(BloodColor.r, BloodColor.g, BloodColor.b, 0.75f), new Color(0.4f, 0.02f, 0.03f, 0f), Random.Range(-90f, 90f));
            }
            for (int i = 0; i < 8; i++)
            {
                Vector2 v = Random.insideUnitCircle * 700f + new Vector2(0f, 250f);
                SpawnParticle(i % 2 == 0 && bloodChunkSprite != null ? bloodChunkSprite : bloodSprite, at, v,
                    Random.Range(0.7f, 1.2f), Random.Range(1.2f, 2f), Random.Range(0.6f, 1f), 900f, 1.2f,
                    BloodColor, new Color(BloodColor.r, BloodColor.g, BloodColor.b, 0f), Random.Range(-400f, 400f));
            }
        }

        Particle NewParticle()
        {
            var p = new Particle();
            p.r = NewImage("P", fxRoot, null);
            p.img = p.r.GetComponent<Image>();
            p.r.gameObject.SetActive(false);
            return p;
        }

        void SpawnParticle(Sprite sp, Vector2 at, Vector2 vel, float dur, float s0, float s1, float grav, float drag, Color c0, Color c1, float spin)
        {
            if (sp == null) return;
            Particle p = particles[nextParticle];
            nextParticle = (nextParticle + 1) % particles.Count;
            p.active = true;
            p.img.sprite = sp;
            p.r.sizeDelta = sp.rect.size;
            p.r.anchoredPosition = at;
            p.vel = vel;
            p.t = 0f;
            p.dur = dur;
            p.s0 = s0;
            p.s1 = s1;
            p.grav = grav;
            p.drag = drag;
            p.c0 = c0;
            p.c1 = c1;
            p.spin = spin;
            p.rot = Random.Range(0f, 360f);
            p.r.SetAsLastSibling();
            p.r.gameObject.SetActive(true);
            p.img.color = c0;
            p.r.localScale = new Vector3(s0, s0, 1f);
        }

        void UpdateParticles(float dt)
        {
            for (int i = 0; i < particles.Count; i++)
            {
                Particle p = particles[i];
                if (!p.active) continue;
                p.t += dt;
                float u = p.t / p.dur;
                if (u >= 1f)
                {
                    p.active = false;
                    p.r.gameObject.SetActive(false);
                    continue;
                }
                p.vel.y -= p.grav * dt;
                p.vel *= Mathf.Max(0f, 1f - p.drag * dt);
                Vector2 pos = p.r.anchoredPosition + p.vel * dt;
                if (pos.y < groundY + 4f) { pos.y = groundY + 4f; p.vel = Vector2.zero; }
                p.r.anchoredPosition = pos;
                p.rot += p.spin * dt;
                p.r.localRotation = Quaternion.Euler(0f, 0f, p.rot);
                float s = Mathf.Lerp(p.s0, p.s1, 1f - (1f - u) * (1f - u));
                p.r.localScale = new Vector3(s, s, 1f);
                p.img.color = Color.Lerp(p.c0, p.c1, u * u);
            }
        }

        // ------------------------------------------------------------ audio / helpers

        public void PlaySfx(AudioClip clip, float pitch)
        {
            if (clip == null || sfxSources.Count == 0) return;
            AudioSource s = sfxSources[nextSfx];
            nextSfx = (nextSfx + 1) % sfxSources.Count;
            s.pitch = pitch;
            s.volume = sfxVolume;
            s.clip = clip;
            s.Play();
        }

        static Vector2 Dir(float deg)
        {
            float r = deg * Mathf.Deg2Rad;
            return new Vector2(Mathf.Cos(r), Mathf.Sin(r));
        }

        static Vector2 Rot(Vector2 v, float deg)
        {
            float r = deg * Mathf.Deg2Rad;
            float cs = Mathf.Cos(r), sn = Mathf.Sin(r);
            return new Vector2(v.x * cs - v.y * sn, v.x * sn + v.y * cs);
        }

        static RectTransform NewRect(string name, Transform parent)
        {
            var go = new GameObject(name, typeof(RectTransform));
            go.layer = 5;
            var r = (RectTransform)go.transform;
            r.SetParent(parent, false);
            r.anchorMin = r.anchorMax = new Vector2(0.5f, 0.5f);
            r.sizeDelta = Vector2.zero;
            return r;
        }

        static RectTransform NewImage(string name, Transform parent, Sprite sp)
        {
            RectTransform r = NewRect(name, parent);
            var img = r.gameObject.AddComponent<Image>();
            img.sprite = sp;
            img.raycastTarget = false;
            if (sp != null) r.sizeDelta = sp.rect.size;
            return r;
        }

        static void SetAlpha(Graphic g, float a)
        {
            if (g == null) return;
            Color c = g.color;
            c.a = a;
            g.color = c;
        }

        static void SetAlphaTree(RectTransform r, float a)
        {
            var g = r.GetComponent<Graphic>();
            if (g != null) SetAlpha(g, a);
        }
    }
}
