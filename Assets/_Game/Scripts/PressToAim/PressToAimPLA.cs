using System.Collections;
using System.Collections.Generic;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

namespace MelonAd
{
    /// <summary>
    /// Press To Aim playable (OBP_V19).
    /// A pumpkin shooter stands behind a weapon locker, a melon with an apple on its head stands by a post.
    /// Press + drag up/down to aim (dashed line), release to fire. Weapons in order: gun x3, axe x1, rocket x1.
    /// Hitting the apple -> it shatters and the melon puts a new one on its head.
    /// Hitting a body part -> that part is stripped down to the bone (skeleton sprite) with gore.
    /// The rocket blows both characters up -> "TAP TO TRY AGAIN" endcard -> CTA.
    /// Hierarchy is built by Game/Press To Aim/Build Scene (PressToAimBuilder). Everything is Screen Space Overlay UI;
    /// characters, props and FX are created at runtime from the sprite references below.
    /// </summary>
    public class PressToAimPLA : MonoBehaviour
    {
        [LunaPlaygroundAsset("BGM", 0, "Press To Aim")] public AudioClip BGM;
        [LunaPlaygroundField("Aim sensitivity (deg per 100 units drag)", 1, "Press To Aim")] public float aimSensitivity = 14f;
        [LunaPlaygroundField("Gun shots", 2, "Press To Aim")] public int gunShots = 3;
        [LunaPlaygroundField("Endcard delay after blast (s)", 3, "Press To Aim")] public float endcardDelay = 1.7f;
        [LunaPlaygroundField("End Time (s, 0 = off)", 4, "Press To Aim")] public float EndTime = 50f;
        [LunaPlaygroundField("Hint text", 5, "Press To Aim")] public string hintString = "PRESS TO AIM,\nRELEASE TO FIRE!";
        [LunaPlaygroundField("Endcard button text", 6, "Press To Aim")] public string endcardString = "TAP TO TRY AGAIN";

        [Header("Refs")]
        public CanvasScaler scaler;
        public RectTransform canvasRect;
        public RectTransform world;
        public RawImage wallTiles;
        public RectTransform topShade;
        public RawImage floorTiles;
        public RectTransform floorEdge;
        public RectTransform decalRoot;
        public RectTransform propRoot;
        public RectTransform charRoot;
        public RectTransform fxRoot;
        public RectTransform uiRoot;
        public TMP_Text hintText;
        public RectTransform hud;
        public RectTransform hand;
        public RectTransform arrowUp;
        public RectTransform arrowDown;
        public Image flash;
        public GameObject endcard;
        public RectTransform endcardButton;
        public TMP_Text endcardLabel;
        public AudioSource bgmSource;
        public List<AudioSource> sfxSources = new List<AudioSource>();

        [Header("Character sprites (0 Head, 1 UpperArm, 2 LowerArm, 3 Chest, 4 Hip, 5 UpperLeg, 6 LowerLeg)")]
        public List<Sprite> melonParts = new List<Sprite>();
        public List<Sprite> pumpkinParts = new List<Sprite>();
        public List<Sprite> boneParts = new List<Sprite>();

        [Header("Prop sprites")]
        public Sprite postSprite;
        public Sprite lockerSprite;
        public Sprite lockerBrokenSprite;
        public Sprite gunSprite;
        public Sprite axeSprite;
        public Sprite rocketSprite;
        public Sprite appleSprite;
        public List<Sprite> appleShards = new List<Sprite>();
        public Sprite bulletSprite;
        public Sprite rocketAmmoSprite;
        public Sprite dashSprite;

        [Header("FX sprites")]
        public Sprite glowSprite;
        public Sprite smokeSprite;
        public Sprite pixelSprite;
        public Sprite muzzleSprite;
        public Sprite circleSprite;

        [Header("Sound")]
        public List<AudioClip> gunShotSfx = new List<AudioClip>();
        public List<AudioClip> appleSmashSfx = new List<AudioClip>();
        public List<AudioClip> goreSfx = new List<AudioClip>();
        public AudioClip whooshSfx;
        public AudioClip axeHitSfx;
        public AudioClip effortSfx;
        public AudioClip explosionSfx;
        public AudioClip gutsSfx;
        public AudioClip joySfx;
        [Range(0f, 1f)] public float bgmVolume = 0.45f;
        [Range(0f, 1f)] public float sfxVolume = 1f;

        [Header("Layout (x as a fraction of the stage width, from the center)")]
        public float pixelScale = 6f;
        public float groundPortrait = 0.38f;
        public float groundLandscape = 0.22f;
        public float maxStageWidthLandscape = 1300f;
        public float postX = -0.40f;
        public float targetX = -0.31f;
        public float lockerX = 0.155f;
        public float shooterX = 0.30f;

        [Header("Aim")]
        public float minAim = -32f;
        public float maxAim = 38f;
        public float aimLineMax = 720f;
        public float gravity = 2600f;

        // ------------------------------------------------------------ constants

        const int PHead = 0, PUpperArm = 1, PLowerArm = 2, PChest = 3, PHip = 4, PUpperLeg = 5, PLowerLeg = 6;
        const int WGun = 0, WAxe = 1, WRocket = 2;
        // rig, in source pixels: hip joint above the feet, segment lengths
        const float HipY = 24.6f, ThighLen = 13f, ShinLen = 11.6f, ShoulderUp = 17.3f, UpperArmLen = 12f, ForeArmLen = 12.5f;

        static readonly Color MelonSkin = new Color32(118, 158, 42, 255);
        static readonly Color MelonBlood = new Color32(150, 205, 40, 255);
        static readonly Color PumpkinSkin = new Color32(206, 120, 32, 255);
        static readonly Color PumpkinBlood = new Color32(236, 150, 30, 255);
        static readonly Color BoneColor = new Color32(196, 190, 176, 255);
        static readonly Color AppleRed = new Color32(214, 28, 36, 255);
        static readonly Color BackTint = new Color(0.72f, 0.72f, 0.72f, 1f);

        // ------------------------------------------------------------ types

        class Part
        {
            public int kind;
            public RectTransform r;
            public Image img;
            public bool bone, back;
            public Body body;
        }

        class Body
        {
            public RectTransform root;
            public RectTransform thighF, thighB, shinF, shinB, torso, headGroup, weaponSlot;
            public RectTransform armFront, armBack, elbowF, elbowB, handPoint;
            public Part head;
            // pose, body space (facing +x), degrees / source pixels from the feet
            public float lean, headTilt, crouch;   // forward lean at the hip, head nod, knee bend
            public bool ikF, ikB;                  // hands solved to handF/handB, else free arm angles
            public Vector2 handF, handB;
            public float armF, armB, elbowFree;    // free arms: 0 = hanging, 90 = pointing forward
            public readonly List<Part> parts = new List<Part>();
            public List<Sprite> skin;
            public Color skinColor, bloodColor;
            public bool faceLeft;
            public float kick, kickVel, idleT;
            public bool dead;
        }

        class Weapon
        {
            public int type;
            public RectTransform r;
            public Image img;
            public Vector2 size, grip, muzzle;
        }

        class Loose
        {
            public RectTransform r;
            public Vector2 vel;
            public float spin, radius, flat;
            public bool resting;
        }

        class Particle
        {
            public RectTransform r;
            public Image img;
            public bool active, floor;
            public Vector2 vel, size;
            public float t, dur, s0, s1, grav, spin, rot0, drag;
            public Color c0, c1;
        }

        enum HitType { None, Apple, Part, Post, Floor }

        struct Hit
        {
            public HitType type;
            public float dist;
            public Vector2 point;
            public Part part;
        }

        class Shot
        {
            public int weapon;
            public RectTransform r;
            public Vector2 pos, dir;
            public float speed, traveled, spin;
            public Hit hit;
            public bool passedApple;
        }

        enum State { Ready, Aiming, Flying, Busy, Blast, End }

        // ------------------------------------------------------------ runtime state

        State state = State.Busy;
        Body target, shooter;
        Weapon held;
        Weapon lockerAxe, lockerRocket;
        RectTransform post;
        Image locker;
        RectTransform apple;
        bool appleOnHead, appleCarried;
        readonly List<Image> dashes = new List<Image>();
        readonly List<Loose> looses = new List<Loose>();
        readonly List<Particle> particles = new List<Particle>();
        readonly List<Image> decals = new List<Image>();
        readonly List<Image> hudIcons = new List<Image>();
        readonly List<Shot> shots = new List<Shot>();
        int nextDecal, nextSfx, ammoIndex, gunLeft;
        float aim = 4f, aimStart, pressY, recoil;
        float lastInputTime = -100f;
        float shake;
        float ground, stageW;
        Vector2 canvasSize, lastScreen;
        bool landscape, layoutDone;
        bool tutorialVisible;
        float tutorialT;
        bool firstAimDone;
        bool switching;
        bool throwing;
        Vector2 heldGrip;   // shooter body space, source pixels
        float heldAngle;    // shooter body space, degrees: 0 = pointing forward, 90 = up

        struct Hold
        {
            public Vector2 grip, handF, handB;
            public float angle;
        }

        // ------------------------------------------------------------ lifecycle

        void Awake()
        {
            if (endcard != null) endcard.SetActive(false);
            if (flash != null) SetAlpha(flash, 0f);
            for (int i = 0; i < 140; i++) particles.Add(NewParticle());
            gunLeft = Mathf.Max(1, gunShots);
        }

        void Start()
        {
            if (hintText != null && !string.IsNullOrEmpty(hintString)) hintText.text = hintString.Replace("\\n", "\n");
            if (endcardLabel != null && !string.IsNullOrEmpty(endcardString)) endcardLabel.text = endcardString;
            if (bgmSource != null)
            {
                if (BGM != null) bgmSource.clip = BGM;
                bgmSource.loop = true;
                bgmSource.volume = bgmVolume;
                if (bgmSource.clip != null) bgmSource.Play();
            }

            BuildScene();
            ApplyLayout(true);
            aim = AimAtApple();
            state = State.Ready;
            lastInputTime = Time.time - 10f;
            if (EndTime > 0f) StartCoroutine(EndTimer());
        }

        IEnumerator EndTimer()
        {
            yield return new WaitForSeconds(EndTime);
            if (state != State.Blast && state != State.End) ShowEndcard();
        }

        void Update()
        {
            if (new Vector2(Screen.width, Screen.height) != lastScreen) ApplyLayout(false);
            float dt = Mathf.Min(Time.deltaTime, 0.05f);

            HandleInput();

            UpdateBodies(dt);
            UpdateShots(dt);
            UpdateLooses(dt);
            UpdateParticles(dt);
            UpdateShake(dt);
            UpdateApple();
            UpdateAimLine();
            UpdateTutorial(dt);

            if (flash != null && flash.color.a > 0f) SetAlpha(flash, Mathf.Max(0f, flash.color.a - dt * 2.2f));
        }

        // ------------------------------------------------------------ input

        float PointerY()
        {
            float k = canvasSize.y / Mathf.Max(1f, Screen.height);
            return Input.mousePosition.y * k;
        }

        void HandleInput()
        {
            if (state == State.End)
            {
                if (Input.GetMouseButtonDown(0)) LunaBridge.InstallFullGame();
                return;
            }
            if (Input.GetMouseButtonDown(0)) lastInputTime = Time.time;

            if (state == State.Ready && Input.GetMouseButtonDown(0))
            {
                state = State.Aiming;
                pressY = PointerY();
                aimStart = aim;
                HideTutorial();
            }
            else if (state == State.Aiming)
            {
                lastInputTime = Time.time;
                aim = Mathf.Clamp(aimStart + (PointerY() - pressY) * aimSensitivity / 100f, minAim, maxAim);
                if (!Input.GetMouseButton(0)) Fire();
            }
        }

        // ------------------------------------------------------------ scene construction

        void BuildScene()
        {
            post = NewRect("Post", propRoot);
            Image postImg = post.gameObject.AddComponent<Image>();
            postImg.sprite = postSprite;
            postImg.raycastTarget = false;
            post.pivot = new Vector2(0.5f, 0f);

            locker = NewRect("Locker", propRoot).gameObject.AddComponent<Image>();
            locker.sprite = lockerSprite;
            locker.raycastTarget = false;

            target = BuildBody("Melon", melonParts, MelonSkin, MelonBlood, false);
            shooter = BuildBody("Pumpkin", pumpkinParts, PumpkinSkin, PumpkinBlood, true);

            lockerAxe = NewWeapon(WAxe, axeSprite, new Vector2(140f, 140f), new Vector2(0.5f, 0.17f), new Vector2(0.5f, 0.75f));
            lockerRocket = NewWeapon(WRocket, rocketSprite, new Vector2(330f, 165f), new Vector2(0.55f, 0.42f), new Vector2(0.15f, 0.61f));
            held = NewWeapon(WGun, gunSprite, new Vector2(150f, 150f), new Vector2(0.72f, 0.42f), new Vector2(0.12f, 0.67f));
            Attach(held);
            // locker in front of the shooter's legs, weapons on its shelves
            locker.transform.SetAsLastSibling();
            lockerAxe.r.SetAsLastSibling();
            lockerRocket.r.SetAsLastSibling();

            apple = NewRect("Apple", propRoot);
            Image appleImg = apple.gameObject.AddComponent<Image>();
            appleImg.sprite = appleSprite;
            appleImg.raycastTarget = false;
            apple.sizeDelta = new Vector2(108f, 108f);
            apple.pivot = new Vector2(0.5f, 0.17f);
            appleOnHead = true;

            for (int i = 0; i < 18; i++)
            {
                Image d = NewRect("Dash", fxRoot).gameObject.AddComponent<Image>();
                d.sprite = dashSprite;
                d.raycastTarget = false;
                d.rectTransform.sizeDelta = new Vector2(15f, 42f);
                d.gameObject.SetActive(false);
                dashes.Add(d);
            }

            BuildHud();
        }

        /// <summary>
        /// Joint hierarchy (draw order back to front): back arm, back leg, torso (hip + chest), front leg, head, weapon, front arm.
        /// Groups are root children positioned every frame by ApplyPose (forward kinematics + 2-bone IK for the arms).
        /// </summary>
        Body BuildBody(string name, List<Sprite> skin, Color skinColor, Color blood, bool faceLeft)
        {
            Body b = new Body();
            b.skin = skin;
            b.skinColor = skinColor;
            b.bloodColor = blood;
            b.faceLeft = faceLeft;
            b.idleT = Random.Range(0f, 3f);
            b.root = NewRect(name, charRoot);
            b.root.localScale = new Vector3(faceLeft ? -1f : 1f, 1f, 1f);

            b.armBack = NewRect("ArmBack", b.root);
            AddPart(b, b.armBack, PUpperArm, 0f, -6.5f, true);
            b.elbowB = NewRect("ElbowBack", b.armBack);
            b.elbowB.localPosition = P(0f, -UpperArmLen);
            AddPart(b, b.elbowB, PLowerArm, 0f, -6f, true);

            b.thighB = NewRect("ThighBack", b.root);
            AddPart(b, b.thighB, PUpperLeg, -1f, -6.5f, true);
            b.shinB = NewRect("ShinBack", b.thighB);
            b.shinB.localPosition = P(0f, -ThighLen);
            AddPart(b, b.shinB, PLowerLeg, -1f, -5.1f, true);

            b.torso = NewRect("Torso", b.root);
            AddPart(b, b.torso, PHip, 0f, 3.8f, false);
            AddPart(b, b.torso, PChest, 0f, 12.3f, false);

            b.thighF = NewRect("ThighFront", b.root);
            AddPart(b, b.thighF, PUpperLeg, 1f, -6.5f, false);
            b.shinF = NewRect("ShinFront", b.thighF);
            b.shinF.localPosition = P(0f, -ThighLen);
            AddPart(b, b.shinF, PLowerLeg, 1f, -5.1f, false);

            b.headGroup = NewRect("Head", b.root);
            b.head = AddPart(b, b.headGroup, PHead, 0f, 4.8f, false);

            b.weaponSlot = NewRect("WeaponSlot", b.root);

            b.armFront = NewRect("ArmFront", b.root);
            AddPart(b, b.armFront, PUpperArm, 0f, -6.5f, false);
            b.elbowF = NewRect("ElbowFront", b.armFront);
            b.elbowF.localPosition = P(0f, -UpperArmLen);
            AddPart(b, b.elbowF, PLowerArm, 0f, -6f, false);
            b.handPoint = NewRect("Hand", b.elbowF);
            b.handPoint.localPosition = P(0f, -ForeArmLen);
            ApplyPose(b);
            return b;
        }

        Part AddPart(Body b, RectTransform parent, int kind, float x, float y, bool back)
        {
            Part p = new Part();
            p.kind = kind;
            p.back = back;
            p.body = b;
            p.r = NewRect("Part" + kind, parent);
            p.img = p.r.gameObject.AddComponent<Image>();
            p.img.raycastTarget = false;
            p.img.sprite = b.skin[kind];
            p.img.color = back ? BackTint : Color.white;
            p.r.sizeDelta = p.img.sprite.rect.size * pixelScale;
            p.r.localPosition = P(x, y);
            b.parts.Add(p);
            return p;
        }

        Weapon NewWeapon(int type, Sprite sp, Vector2 size, Vector2 grip, Vector2 muzzle)
        {
            Weapon w = new Weapon();
            w.type = type;
            w.size = size;
            w.grip = grip;
            w.muzzle = muzzle;
            w.r = NewRect("Weapon" + type, propRoot);
            w.img = w.r.gameObject.AddComponent<Image>();
            w.img.sprite = sp;
            w.img.raycastTarget = false;
            w.r.sizeDelta = size;
            w.r.pivot = grip;
            return w;
        }

        void BuildHud()
        {
            if (hud == null) return;
            float x = 0f;
            List<RectTransform> icons = new List<RectTransform>();
            for (int i = 0; i < gunLeft; i++)
            {
                Image b = NewRect("Bullet" + i, hud).gameObject.AddComponent<Image>();
                b.sprite = bulletSprite;
                b.raycastTarget = false;
                b.rectTransform.sizeDelta = new Vector2(92f, 46f);
                b.rectTransform.localRotation = Quaternion.Euler(0f, 0f, -90f);
                b.rectTransform.localPosition = new Vector3(x, 0f, 0f);
                x += 54f;
                hudIcons.Add(b);
            }
            x += 34f;
            Image a = NewRect("Axe", hud).gameObject.AddComponent<Image>();
            a.sprite = axeSprite;
            a.raycastTarget = false;
            a.rectTransform.sizeDelta = new Vector2(118f, 118f);
            a.rectTransform.localPosition = new Vector3(x, 0f, 0f);
            hudIcons.Add(a);
            x += 120f;
            Image r = NewRect("Rocket", hud).gameObject.AddComponent<Image>();
            r.sprite = rocketAmmoSprite;
            r.raycastTarget = false;
            r.rectTransform.sizeDelta = new Vector2(176f, 44f);
            r.rectTransform.localRotation = Quaternion.Euler(0f, 0f, -90f);
            r.rectTransform.localPosition = new Vector3(x, 0f, 0f);
            hudIcons.Add(r);
            // center the row
            for (int i = 0; i < hudIcons.Count; i++)
                hudIcons[i].rectTransform.localPosition -= new Vector3(x * 0.5f, 0f, 0f);
        }

        // ------------------------------------------------------------ layout

        void ApplyLayout(bool force)
        {
            lastScreen = new Vector2(Screen.width, Screen.height);
            bool land = Screen.width > Screen.height;
            if (!force && land == landscape && layoutDone) return;
            landscape = land;
            layoutDone = true;

            if (scaler != null)
            {
                scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
                scaler.screenMatchMode = CanvasScaler.ScreenMatchMode.Expand;
                scaler.referenceResolution = landscape ? new Vector2(1920f, 1080f) : new Vector2(1080f, 1920f);
                scaler.enabled = false;
                scaler.enabled = true;
            }
            Canvas.ForceUpdateCanvases();
            canvasSize = canvasRect != null ? canvasRect.rect.size : new Vector2(1080f, 1920f);
            ground = Mathf.Round(canvasSize.y * (landscape ? groundLandscape : groundPortrait));
            stageW = landscape ? Mathf.Min(canvasSize.x, maxStageWidthLandscape) : canvasSize.x;

            const float tile = 128f;
            if (wallTiles != null)
            {
                Vector2 s = wallTiles.rectTransform.rect.size;
                wallTiles.uvRect = new Rect(0f, 0f, s.x / tile, s.y / tile);
            }
            if (floorTiles != null)
            {
                RectTransform fr = floorTiles.rectTransform;
                fr.anchorMin = Vector2.zero;
                fr.anchorMax = new Vector2(1f, 0f);
                fr.pivot = new Vector2(0.5f, 0f);
                fr.offsetMin = new Vector2(-100f, -100f);
                fr.offsetMax = new Vector2(100f, ground);
                floorTiles.uvRect = new Rect(0f, 0f, (canvasSize.x + 200f) / tile, (ground + 100f) / tile);
            }
            if (floorEdge != null)
            {
                floorEdge.anchorMin = floorEdge.anchorMax = new Vector2(0.5f, 0f);
                floorEdge.pivot = new Vector2(0.5f, 1f);
                floorEdge.sizeDelta = new Vector2(canvasSize.x + 200f, 8f);
                floorEdge.anchoredPosition = new Vector2(0f, ground);
            }
            if (topShade != null) topShade.sizeDelta = new Vector2(topShade.sizeDelta.x, canvasSize.y * 0.42f);

            post.sizeDelta = new Vector2(26f, 440f);
            post.localPosition = new Vector3(stageW * postX, ground, 0f);

            target.root.localPosition = new Vector3(stageW * targetX, ground, 0f);
            shooter.root.localPosition = new Vector3(stageW * shooterX, ground, 0f);

            if (locker.sprite == lockerSprite)
            {
                locker.rectTransform.sizeDelta = new Vector2(312f, 312f);
                locker.rectTransform.pivot = new Vector2(0.5f, 67f / 512f);
            }
            else
            {
                locker.rectTransform.sizeDelta = new Vector2(330f, 165f);
                locker.rectTransform.pivot = new Vector2(0.5f, 38f / 256f);
            }
            float lx = stageW * lockerX;
            locker.rectTransform.localPosition = new Vector3(lx, ground, 0f);
            if (lockerAxe != null && lockerAxe.r.parent == propRoot)
            {
                lockerAxe.r.localPosition = new Vector3(lx - 20f, ground + 192f, 0f);
                lockerAxe.r.localRotation = Quaternion.identity;
            }
            if (lockerRocket != null && lockerRocket.r.parent == propRoot)
            {
                lockerRocket.r.localPosition = new Vector3(lx + 13f, ground + 78f + 32f, 0f);
                lockerRocket.r.localRotation = Quaternion.identity;
            }

            if (hintText != null)
            {
                RectTransform h = hintText.rectTransform;
                h.anchorMin = h.anchorMax = new Vector2(0.5f, 0f);
                h.anchoredPosition = new Vector2(0f, landscape ? canvasSize.y * 0.70f : ground + canvasSize.y * 0.30f);
                hintText.fontSize = landscape ? 72f : 84f;
            }
            if (hud != null)
            {
                hud.anchorMin = hud.anchorMax = new Vector2(0.5f, 1f);
                hud.anchoredPosition = new Vector2(0f, landscape ? -90f : -200f);
            }
            if (endcardButton != null)
            {
                endcardButton.anchorMin = endcardButton.anchorMax = new Vector2(0.5f, 0f);
                endcardButton.anchoredPosition = new Vector2(0f, landscape ? canvasSize.y * 0.72f : ground + canvasSize.y * 0.29f);
            }
        }

        Vector3 HandBase()
        {
            return new Vector3(stageW * -0.05f, ground + 120f, 0f);
        }

        // ------------------------------------------------------------ bodies

        void UpdateBodies(float dt)
        {
            recoil = Mathf.MoveTowards(recoil, 0f, dt * 60f);
            UpdateBody(target, dt);
            if (!target.dead && !appleCarried)
            {
                target.armF = 2f - target.kick * 0.6f;
                target.armB = 4f - target.kick * 0.4f;
            }
            UpdateBody(shooter, dt);
            if (!switching && !shooter.dead && held != null) SetHold(ReadyHold(held.type, aim));
            if (!target.dead) ApplyPose(target);
            if (!shooter.dead) ApplyPose(shooter);
        }

        void UpdateBody(Body b, float dt)
        {
            if (b.dead) return;
            b.idleT += dt;
            b.kickVel += (-160f * b.kick - 11f * b.kickVel) * dt;
            b.kick += b.kickVel * dt;
            b.root.localRotation = Quaternion.Euler(0f, 0f, Mathf.Sin(b.idleT * 1.6f) * 0.6f);
        }

        // ---- pose solver (body space: +x = facing direction, source pixels from the feet)

        static Vector2 Rot(Vector2 v, float deg)
        {
            float r = deg * Mathf.Deg2Rad, c = Mathf.Cos(r), sn = Mathf.Sin(r);
            return new Vector2(v.x * c - v.y * sn, v.x * sn + v.y * c);
        }

        static Vector2 Dir(float deg)
        {
            return Rot(Vector2.right, deg);
        }

        Vector2 HipJoint(Body b)
        {
            float c = b.crouch * Mathf.Deg2Rad;
            // thigh tilts forward by crouch, shin back by the same amount: feet stay put, hips drop
            return new Vector2(-(ThighLen - ShinLen) * Mathf.Sin(c), (ThighLen + ShinLen) * Mathf.Cos(c));
        }

        Vector2 Shoulder(Body b)
        {
            return HipJoint(b) + Rot(new Vector2(0f, ShoulderUp), b.kick - b.lean);
        }

        /// <summary>Shoulder of an upright body (aim poses are built from it).</summary>
        Vector2 ShoulderUpright()
        {
            return new Vector2(0f, HipY + ShoulderUp);
        }

        void ApplyPose(Body b)
        {
            Vector2 hip = HipJoint(b);
            float torsoZ = b.kick - b.lean;
            SetJoint(b.thighF, hip, b.crouch);
            SetJoint(b.thighB, hip, b.crouch * 0.85f);
            b.shinF.localRotation = Quaternion.Euler(0f, 0f, -2f * b.crouch);
            b.shinB.localRotation = Quaternion.Euler(0f, 0f, -1.7f * b.crouch);
            SetJoint(b.torso, hip, torsoZ);
            Vector2 sh = hip + Rot(new Vector2(0f, ShoulderUp), torsoZ);
            float nod = Mathf.Sin(b.idleT * 1.2f + 0.7f) * 1.5f;
            SetJoint(b.headGroup, sh, torsoZ * 0.8f - b.headTilt + nod - b.kick * 0.3f);

            if (b.ikF) SolveArm(b.armFront, b.elbowF, sh, b.handF);
            else FreeArm(b.armFront, b.elbowF, sh, b.armF, b.elbowFree);
            if (b.ikB) SolveArm(b.armBack, b.elbowB, sh, b.handB);
            else FreeArm(b.armBack, b.elbowB, sh, b.armB, b.elbowFree * 0.7f);

            if (b == shooter && held != null && held.r.parent == b.weaponSlot) PlaceHeld();
        }

        void SetJoint(RectTransform r, Vector2 px, float z)
        {
            r.localPosition = new Vector3(px.x * pixelScale, px.y * pixelScale, 0f);
            r.localRotation = Quaternion.Euler(0f, 0f, z);
        }

        void FreeArm(RectTransform arm, RectTransform elbow, Vector2 sh, float a, float bend)
        {
            SetJoint(arm, sh, a);
            elbow.localRotation = Quaternion.Euler(0f, 0f, bend);
        }

        /// <summary>2-bone IK, elbow bent down/back. Arm groups hang along -y at rotation 0.</summary>
        void SolveArm(RectTransform arm, RectTransform elbow, Vector2 sh, Vector2 hand)
        {
            Vector2 d = hand - sh;
            float dist = Mathf.Clamp(d.magnitude, 0.5f, UpperArmLen + ForeArmLen - 0.05f);
            float baseAng = Mathf.Atan2(d.y, d.x) * Mathf.Rad2Deg;
            float cosA = (UpperArmLen * UpperArmLen + dist * dist - ForeArmLen * ForeArmLen) / (2f * UpperArmLen * dist);
            float a = Mathf.Acos(Mathf.Clamp(cosA, -1f, 1f)) * Mathf.Rad2Deg;
            float up1 = baseAng + a, up2 = baseAng - a;
            Vector2 e1 = sh + Dir(up1) * UpperArmLen, e2 = sh + Dir(up2) * UpperArmLen;
            // elbow below the line shoulder->hand (and behind it when the hand is overhead)
            float s1 = e1.y + e1.x * 0.6f, s2 = e2.y + e2.x * 0.6f;
            float up = s1 <= s2 ? up1 : up2;
            Vector2 e = s1 <= s2 ? e1 : e2;
            Vector2 lowDir = hand - e;
            float low = lowDir.sqrMagnitude > 0.0001f ? Mathf.Atan2(lowDir.y, lowDir.x) * Mathf.Rad2Deg : up;
            SetJoint(arm, sh, up + 90f);
            elbow.localRotation = Quaternion.Euler(0f, 0f, Mathf.DeltaAngle(up, low));
        }

        // ---- held weapon

        /// <summary>Weapon pose for aiming at elevation a (body space). Gun: both arms straight out; rocket: on the
        /// shoulder; axe: raised over the head, ready to throw.</summary>
        Hold ReadyHold(int type, float a)
        {
            Hold h = new Hold();
            Vector2 sh = ShoulderUpright();
            switch (type)
            {
                case WGun:
                    {
                        float g = a + recoil;
                        h.grip = sh + Dir(g) * (23.6f - recoil * 0.1f) + new Vector2(0f, -1f);
                        h.handF = h.grip;
                        h.handB = h.grip + Dir(g) * -0.6f + new Vector2(0f, -0.8f);
                        h.angle = g;
                        break;
                    }
                case WRocket:
                    {
                        float g = a + recoil * 0.5f;
                        h.grip = sh + new Vector2(0f, 1f) + Rot(new Vector2(2f, -9f), g) - Dir(g) * recoil * 0.1f;
                        h.handF = h.grip;
                        h.handB = h.grip + Rot(new Vector2(11f, 3f), g);
                        h.angle = g;
                        break;
                    }
                default:
                    // hands just above the head, arms almost straight, blade up and slightly back
                    h.grip = sh + Rot(new Vector2(1f, 21.5f), a * 0.2f);
                    h.handF = h.grip + new Vector2(0f, 1.2f);
                    h.handB = h.grip + new Vector2(0f, -0.6f);
                    h.angle = 108f + a * 0.3f;
                    break;
            }
            return h;
        }

        void SetHold(Hold h)
        {
            heldGrip = h.grip;
            heldAngle = h.angle;
            shooter.ikF = shooter.ikB = true;
            shooter.handF = h.handF;
            shooter.handB = h.handB;
            shooter.lean = shooter.crouch = shooter.headTilt = 0f;
        }

        static Hold LerpHold(Hold a, Hold b, float k)
        {
            Hold h = new Hold();
            h.grip = Vector2.Lerp(a.grip, b.grip, k);
            h.handF = Vector2.Lerp(a.handF, b.handF, k);
            h.handB = Vector2.Lerp(a.handB, b.handB, k);
            h.angle = Mathf.Lerp(a.angle, b.angle, k);
            return h;
        }

        Hold CurrentHold()
        {
            Hold h = new Hold();
            h.grip = heldGrip;
            h.angle = heldAngle;
            h.handF = shooter.handF;
            h.handB = shooter.handB;
            return h;
        }

        /// <summary>Puts the held weapon's grip on heldGrip, pointing along heldAngle (body space).</summary>
        void PlaceHeld()
        {
            Weapon w = held;
            w.r.localPosition = new Vector3(heldGrip.x * pixelScale, heldGrip.y * pixelScale, 0f);
            if (w.type == WAxe)
            {
                // axe head (sprite top) points along heldAngle
                w.r.localScale = Vector3.one;
                w.r.localRotation = Quaternion.Euler(0f, 0f, heldAngle - 90f);
            }
            else
            {
                // gun / rocket sprites point left: mirror so they point +x in body space
                w.r.localScale = new Vector3(-1f, 1f, 1f);
                w.r.localRotation = Quaternion.Euler(0f, 0f, heldAngle);
            }
        }

        void Attach(Weapon w)
        {
            w.r.SetParent(shooter.weaponSlot, false);
            w.r.pivot = w.grip;
            w.r.sizeDelta = w.size;
            held = w;
            PlaceHeld();
        }

        /// <summary>Held weapon -> free prop in stage space, same look.</summary>
        void DetachWeapon(Weapon w)
        {
            Vector2 pos = ToStage(w.r, Vector3.zero);
            w.r.SetParent(propRoot, false);
            w.r.localScale = Vector3.one;
            w.r.localPosition = pos;
            // body space is mirrored for the shooter (faces left)
            w.r.localRotation = Quaternion.Euler(0f, 0f, w.type == WAxe ? 90f - heldAngle : -heldAngle);
        }

        /// <summary>Stage point -> shooter body space (source pixels).</summary>
        Vector2 ToBody(Body b, Vector2 stage)
        {
            Vector3 p = b.root.InverseTransformPoint(world.TransformPoint(stage));
            return new Vector2(p.x, p.y) / pixelScale;
        }

        // ------------------------------------------------------------ coordinates

        Vector3 P(float px, float py)
        {
            return new Vector3(px * pixelScale, py * pixelScale, 0f);
        }

        /// <summary>Point in a transform's local space -> world (stage) space, origin bottom-center.</summary>
        Vector2 ToStage(Transform t, Vector3 local)
        {
            return world.InverseTransformPoint(t.TransformPoint(local));
        }

        Rect StageRect(RectTransform r, float shrink)
        {
            Vector3[] c = new Vector3[4];
            r.GetWorldCorners(c);
            Vector2 min = new Vector2(float.MaxValue, float.MaxValue), max = new Vector2(float.MinValue, float.MinValue);
            for (int i = 0; i < 4; i++)
            {
                Vector2 p = world.InverseTransformPoint(c[i]);
                min = Vector2.Min(min, p);
                max = Vector2.Max(max, p);
            }
            Rect rc = Rect.MinMaxRect(min.x, min.y, max.x, max.y);
            if (shrink > 0f)
            {
                float sx = Mathf.Min(shrink, rc.width * 0.3f), sy = Mathf.Min(shrink, rc.height * 0.3f);
                rc = Rect.MinMaxRect(rc.xMin + sx, rc.yMin + sy, rc.xMax - sx, rc.yMax - sy);
            }
            return rc;
        }

        Vector2 Muzzle(Weapon w)
        {
            Vector3 local = new Vector3((w.muzzle.x - w.grip.x) * w.size.x, (w.muzzle.y - w.grip.y) * w.size.y, 0f);
            return ToStage(w.r, local);
        }

        Vector2 AimDir()
        {
            float a = aim * Mathf.Deg2Rad;
            return new Vector2(-Mathf.Cos(a), Mathf.Sin(a));
        }

        float AimAtApple()
        {
            // elevation from the gun muzzle to the apple center, ignoring the small muzzle offset change
            SetHold(ReadyHold(held.type, aim));
            ApplyPose(shooter);
            Vector2 m = Muzzle(held);
            Vector2 a = ApplePos() + new Vector2(0f, 40f);
            Vector2 d = a - m;
            return Mathf.Clamp(Mathf.Atan2(d.y, -d.x) * Mathf.Rad2Deg, minAim, maxAim);
        }

        Vector2 HeadTop(Body b)
        {
            return ToStage(b.head.r, new Vector3(0f, b.head.r.sizeDelta.y * 0.5f, 0f));
        }

        Vector2 ApplePos()
        {
            return HeadTop(target);
        }

        // ------------------------------------------------------------ apple

        void UpdateApple()
        {
            if (apple == null || appleCarried || !appleOnHead || target.dead) return;
            apple.localPosition = ApplePos();
            apple.localRotation = Quaternion.Euler(0f, 0f, target.root.localEulerAngles.z);
        }

        void SmashApple(Vector2 at, Vector2 dir)
        {
            appleOnHead = false;
            apple.gameObject.SetActive(false);
            PlayRandom(appleSmashSfx, 1f);
            for (int i = 0; i < appleShards.Count; i++)
            {
                Vector2 v = dir * Random.Range(300f, 700f) + new Vector2(Random.Range(-250f, 250f), Random.Range(350f, 800f));
                Sprite s = appleShards[i];
                Particle p = Spawn(at + Random.insideUnitCircle * 20f, v, Random.Range(1.4f, 2.0f), 0f, 0f, Color.white, Color.white, gravity, Random.Range(-720f, 720f), s);
                p.size = s.rect.size * 0.42f;
                p.floor = true;
            }
            for (int i = 0; i < 16; i++)
            {
                Vector2 v = Random.insideUnitCircle * 520f + dir * 260f + new Vector2(0f, 220f);
                Spawn(at, v, Random.Range(0.4f, 0.8f), Random.Range(10f, 20f), 4f, AppleRed, new Color(0.6f, 0.05f, 0.08f, 0f), gravity * 0.8f, 0f, pixelSprite);
            }
            Spawn(at, Vector2.zero, 0.22f, 40f, 190f, new Color(1f, 0.95f, 0.85f, 0.9f), new Color(1f, 0.5f, 0.4f, 0f), 0f, 0f, glowSprite);
            StartCoroutine(NewApple());
        }

        /// <summary>The melon pulls another apple out and puts it back on its head.</summary>
        IEnumerator NewApple()
        {
            appleCarried = true;
            yield return new WaitForSeconds(0.45f);
            if (target.dead) yield break;
            apple.gameObject.SetActive(true);
            apple.localRotation = Quaternion.identity;
            PlaySfx(effortSfx, 1.15f);
            float t = 0f;
            const float up = 0.55f, down = 0.35f;
            while (t < up)
            {
                if (target.dead) yield break;
                t += Time.deltaTime;
                float k = Mathf.SmoothStep(0f, 1f, Mathf.Clamp01(t / up));
                target.armF = Mathf.Lerp(2f, 168f, k);
                ApplyPose(target);
                apple.localPosition = ToStage(target.handPoint, Vector3.zero) + new Vector2(0f, -12f);
                float s = Mathf.Clamp01(t / 0.15f);
                apple.localScale = new Vector3(s, s, 1f);
                yield return null;
            }
            Vector2 from = apple.localPosition;
            t = 0f;
            while (t < down)
            {
                if (target.dead) yield break;
                t += Time.deltaTime;
                float k = Mathf.SmoothStep(0f, 1f, Mathf.Clamp01(t / down));
                target.armF = Mathf.Lerp(168f, 2f, k);
                apple.localPosition = Vector2.Lerp(from, ApplePos(), Mathf.Clamp01(k * 1.6f));
                yield return null;
            }
            apple.localScale = Vector3.one;
            appleOnHead = true;
            appleCarried = false;
        }

        // ------------------------------------------------------------ aiming / firing

        void UpdateAimLine()
        {
            bool show = (state == State.Ready || state == State.Aiming) && held != null;
            if (!show)
            {
                for (int i = 0; i < dashes.Count; i++) if (dashes[i].gameObject.activeSelf) dashes[i].gameObject.SetActive(false);
                return;
            }
            Vector2 o = Muzzle(held), d = AimDir();
            Hit h = Raycast(o, d, held.type == WAxe);
            float len = Mathf.Min(aimLineMax, h.type == HitType.None ? aimLineMax : h.dist - 20f);
            const float spacing = 62f;
            float offset = (Time.time * 140f) % spacing;
            float rot = 90f - aim;
            float alpha = state == State.Aiming ? 1f : 0.75f;
            for (int i = 0; i < dashes.Count; i++)
            {
                float s = 40f + offset + i * spacing;
                Image img = dashes[i];
                bool on = s < len;
                if (img.gameObject.activeSelf != on) img.gameObject.SetActive(on);
                if (!on) continue;
                img.rectTransform.localPosition = o + d * s;
                img.rectTransform.localRotation = Quaternion.Euler(0f, 0f, rot);
                float fade = Mathf.Clamp01((len - s) / 60f);
                SetAlpha(img, alpha * fade);
            }
        }

        void Fire()
        {
            Weapon w = held;
            if (state != State.Aiming && state != State.Ready) return;
            if (w == null) { state = State.Ready; return; }
            firstAimDone = true;
            Vector2 o = Muzzle(w), d = AimDir();
            Shot s = new Shot();
            s.weapon = w.type;
            s.pos = o;
            s.dir = d;
            s.hit = Raycast(o, d, false);
            Image img;
            switch (w.type)
            {
                case WGun:
                    img = NewRect("Bullet", fxRoot).gameObject.AddComponent<Image>();
                    img.sprite = bulletSprite;
                    img.rectTransform.sizeDelta = new Vector2(46f, 23f);
                    s.speed = 3600f;
                    PlaySfx(gunShotSfx.Count > 0 ? gunShotSfx[(gunShots - gunLeft) % gunShotSfx.Count] : null, Random.Range(0.95f, 1.05f));
                    MuzzleFlash(o, 1f);
                    recoil = 14f;
                    shooter.kickVel -= 40f;
                    gunLeft--;
                    break;
                case WAxe:
                    ammoIndex++;
                    RefreshHud();
                    state = State.Flying;
                    StartCoroutine(ThrowAxe());
                    return;
                default:
                    img = NewRect("Rocket", fxRoot).gameObject.AddComponent<Image>();
                    img.sprite = rocketAmmoSprite;
                    img.rectTransform.sizeDelta = new Vector2(150f, 38f);
                    s.speed = 1700f;
                    PlaySfx(whooshSfx, 0.8f);
                    MuzzleFlash(o, 1.6f);
                    recoil = 18f;
                    shooter.kickVel -= 90f;
                    if (s.hit.type == HitType.None)
                    {
                        // the rocket always ends the game: never let it fly off-screen, blow up above the melon
                        s.hit.type = HitType.Post;
                        s.hit.dist = Mathf.Abs((target.root.localPosition.x - o.x) / Mathf.Min(-0.2f, d.x));
                        s.hit.point = o + d * s.hit.dist;
                    }
                    break;
            }
            img.raycastTarget = false;
            s.r = img.rectTransform;
            s.r.localPosition = s.pos;
            if (w.type != WAxe) s.r.localRotation = Quaternion.Euler(0f, 0f, -aim);
            shots.Add(s);
            ammoIndex++;
            RefreshHud();
            state = State.Flying;
        }

        void MuzzleFlash(Vector2 at, float scale)
        {
            Particle p = Spawn(at + AimDir() * 30f * scale, Vector2.zero, 0.09f, 0f, 0f, new Color(1f, 0.95f, 0.6f, 1f), new Color(1f, 0.7f, 0.2f, 0.4f), 0f, 0f, muzzleSprite);
            p.size = new Vector2(120f, 120f) * scale;
            p.rot0 = -aim;
            Spawn(at, Vector2.zero, 0.12f, 70f * scale, 20f, new Color(1f, 1f, 0.8f, 1f), new Color(1f, 0.6f, 0.1f, 0f), 0f, 0f, glowSprite);
            for (int i = 0; i < 4; i++)
                Spawn(at, AimDir() * Random.Range(60f, 160f) + new Vector2(0f, Random.Range(40f, 120f)), Random.Range(0.5f, 0.9f), Random.Range(26f, 40f) * scale, 70f * scale,
                    new Color(0.8f, 0.8f, 0.8f, 0.55f), new Color(0.6f, 0.6f, 0.6f, 0f), -60f, Random.Range(-90f, 90f), smokeSprite);
        }

        void UpdateShots(float dt)
        {
            for (int i = shots.Count - 1; i >= 0; i--)
            {
                Shot s = shots[i];
                float step = s.speed * dt;
                bool arrive = s.traveled + step >= s.hit.dist && s.hit.type != HitType.None;
                if (arrive) step = s.hit.dist - s.traveled;
                s.traveled += step;
                s.pos += s.dir * step;
                s.r.localPosition = s.pos;
                if (s.spin != 0f) s.r.localRotation = Quaternion.Euler(0f, 0f, s.r.localEulerAngles.z + s.spin * dt);
                if (s.weapon == WRocket && Random.value < 0.8f)
                    Spawn(s.pos - s.dir * 60f, Random.insideUnitCircle * 40f, Random.Range(0.4f, 0.7f), 24f, 64f, new Color(0.85f, 0.85f, 0.85f, 0.7f), new Color(0.5f, 0.5f, 0.5f, 0f), -80f, 0f, smokeSprite);

                if (arrive)
                {
                    shots.RemoveAt(i);
                    Resolve(s);
                }
                else if (s.hit.type == HitType.None && (Mathf.Abs(s.pos.x) > canvasSize.x || s.pos.y > canvasSize.y + 100f || s.pos.y < -100f))
                {
                    shots.RemoveAt(i);
                    Destroy(s.r.gameObject);
                    StartCoroutine(AfterShot(s.weapon));
                }
            }
        }

        void Resolve(Shot s)
        {
            Hit h = s.hit;
            if (s.weapon == WRocket)
            {
                Destroy(s.r.gameObject);
                StartCoroutine(Blast(h.point));
                return;
            }

            if (s.weapon == WAxe)
            {
                if (h.type == HitType.Apple)
                {
                    SmashApple(h.point, s.dir);
                    // the axe keeps going behind the apple
                    Hit next = Raycast(h.point + s.dir * 2f, s.dir, true);
                    if (next.type != HitType.None)
                    {
                        s.hit = next;
                        s.hit.dist += s.traveled + 2f;
                        shots.Add(s);
                        return;
                    }
                    StartCoroutine(AfterShot(WAxe));
                    return;
                }
                StickAxe(s, h);
                StartCoroutine(AfterShot(WAxe));
                return;
            }

            // gun
            Destroy(s.r.gameObject);
            switch (h.type)
            {
                case HitType.Apple:
                    SmashApple(h.point, s.dir);
                    break;
                case HitType.Part:
                    Damage(h.part, h.point, s.dir, false);
                    break;
                default:
                    Sparks(h.point, -s.dir);
                    break;
            }
            StartCoroutine(AfterShot(WGun));
        }

        void StickAxe(Shot s, Hit h)
        {
            RectTransform axe = s.r;
            // blade first: the axe head is at the sprite top, rotate so the head points along the throw direction
            float dirAngle = Mathf.Atan2(s.dir.y, s.dir.x) * Mathf.Rad2Deg;
            axe.localRotation = Quaternion.Euler(0f, 0f, dirAngle - 90f + 25f);
            // the head (75% up the sprite) sits on the hit point
            axe.localPosition = h.point - (Vector2)(axe.localRotation * new Vector3(0f, (0.75f - 0.17f) * 140f, 0f));
            if (h.type == HitType.Part)
            {
                Damage(h.part, h.point, s.dir, true);
                axe.SetParent(h.part.r, true);
                PlayRandom(goreSfx, 0.9f);
            }
            else
            {
                PlaySfx(axeHitSfx, 1f);
                Sparks(h.point, -s.dir);
                shake = Mathf.Max(shake, 0.12f);
            }
        }

        IEnumerator AfterShot(int weapon)
        {
            state = State.Busy;
            yield return new WaitForSeconds(0.45f);
            // Luna's coroutine runner drops the whole chain when a nested IEnumerator and its parent finish on the
            // same step, so never `yield return SomeCoroutine()`: run sub-sequences as separate coroutines + flags.
            if (weapon == WGun && gunLeft <= 0) { switching = true; StartCoroutine(PickAxe(lockerAxe)); }
            else if (weapon == WAxe) { switching = true; StartCoroutine(PickRocket(lockerRocket)); }
            while (switching || appleCarried) yield return null;
            if (state == State.Busy)
            {
                state = State.Ready;
                lastInputTime = Time.time;
            }
        }

        // ---- single-level tween of the shooter pose (BeginMove, then `while (StepMove()) yield return null;`)

        Hold mvFrom, mvTo;
        float mvT, mvDur, mvL0, mvL1, mvC0, mvC1, mvH0, mvH1;

        /// <summary>Start tweening hands/weapon from the current hold to another, plus body lean/crouch/head nod.</summary>
        void BeginMove(float dur, Hold to, float lean, float crouch, float head)
        {
            mvFrom = CurrentHold();
            mvTo = to;
            mvT = 0f;
            mvDur = Mathf.Max(0.001f, dur);
            mvL0 = shooter.lean; mvL1 = lean;
            mvC0 = shooter.crouch; mvC1 = crouch;
            mvH0 = shooter.headTilt; mvH1 = head;
            shooter.ikF = shooter.ikB = true;
        }

        /// <summary>Advance the current move by one frame; false once it reached the end.</summary>
        bool StepMove()
        {
            mvT += Time.deltaTime;
            float k = Mathf.SmoothStep(0f, 1f, Mathf.Clamp01(mvT / mvDur));
            Hold h = LerpHold(mvFrom, mvTo, k);
            heldGrip = h.grip;
            heldAngle = h.angle;
            shooter.handF = h.handF;
            shooter.handB = h.handB;
            shooter.lean = Mathf.Lerp(mvL0, mvL1, k);
            shooter.crouch = Mathf.Lerp(mvC0, mvC1, k);
            shooter.headTilt = Mathf.Lerp(mvH0, mvH1, k);
            return mvT < mvDur;
        }

        /// <summary>Hold whose hands sit on a weapon lying in the locker (body space of its grip).</summary>
        Hold LockerHold(Weapon w, float angle, Vector2 handFOffset, Vector2 handBOffset)
        {
            Hold h = new Hold();
            h.grip = ToBody(shooter, ToStage(w.r, Vector3.zero));
            h.angle = angle;
            h.handF = h.grip + handFOffset;
            h.handB = h.grip + handBOffset;
            return h;
        }

        /// <summary>
        /// Gun -> axe (as in the reference): lower the empty gun and let it drop, lean over the locker and grab the axe
        /// standing on the top shelf, pull it in front of the belly, then raise it over the head ready to throw.
        /// </summary>
        IEnumerator PickAxe(Weapon axe)
        {
            // lower the gun, let go
            Hold down = CurrentHold();
            down.angle = -65f;
            down.grip = ShoulderUpright() + Dir(-70f) * 21f;
            down.handF = down.grip;
            down.handB = down.grip + new Vector2(-0.5f, -0.5f);
            BeginMove(0.22f, down, 0f, 0f, 6f); while (StepMove()) yield return null;
            if (held != null)
            {
                Weapon gun = held;
                DetachWeapon(gun);
                held = null;
                AddLoose(gun.r, new Vector2(Random.Range(-40f, 40f), 120f), Random.Range(-300f, -150f), 34f);
            }
            yield return new WaitForSeconds(0.12f);
            if (shooter.dead) { switching = false; yield break; }

            // lean over the locker, both hands on the axe handle
            Hold reach = LockerHold(axe, 90f, new Vector2(0f, 2.5f), new Vector2(0f, 0.5f));
            BeginMove(0.38f, reach, 30f, 6f, 18f); while (StepMove()) yield return null;
            PlaySfx(effortSfx, 1.05f);
            Attach(axe);
            heldGrip = reach.grip;
            heldAngle = 90f;

            // pull it in front of the belly, blade forward
            Hold belly = new Hold();
            belly.grip = ShoulderUpright() + new Vector2(9f, -13f);
            belly.angle = 10f;
            belly.handF = belly.grip;
            belly.handB = belly.grip + new Vector2(-1.5f, -0.5f);
            BeginMove(0.32f, belly, 8f, 2f, 6f); while (StepMove()) yield return null;

            // raise over the head
            BeginMove(0.36f, ReadyHold(WAxe, aim), -4f, 0f, -4f); while (StepMove()) yield return null;
            BeginMove(0.12f, ReadyHold(WAxe, aim), 0f, 0f, 0f); while (StepMove()) yield return null;
            switching = false;
        }

        /// <summary>
        /// Axe thrown -> rocket: bend down deep (knees and hips) to the middle shelf, pull the launcher out muzzle-down,
        /// stand up while swinging it onto the shoulder.
        /// </summary>
        IEnumerator PickRocket(Weapon rocket)
        {
            while (throwing) yield return null; // shares the pose tween with the throw follow-through
            yield return new WaitForSeconds(0.1f);

            Hold reach = LockerHold(rocket, 0f, Vector2.zero, new Vector2(11f, 3f));
            BeginMove(0.48f, reach, 66f, 26f, 26f); while (StepMove()) yield return null;
            PlaySfx(effortSfx, 0.95f);
            Attach(rocket);
            heldGrip = reach.grip;
            heldAngle = 0f;

            // pull it out, muzzle swinging down
            Hold pull = new Hold();
            pull.grip = reach.grip + new Vector2(-5f, 5f);
            pull.angle = -72f;
            pull.handF = pull.grip;
            pull.handB = pull.grip + Rot(new Vector2(10f, 2f), pull.angle);
            BeginMove(0.36f, pull, 42f, 14f, 14f); while (StepMove()) yield return null;

            // stand up, rocket onto the shoulder
            PlaySfx(joySfx, 1f);
            Hold up = ReadyHold(WRocket, aim);
            BeginMove(0.45f, up, -3f, 0f, -3f); while (StepMove()) yield return null;
            BeginMove(0.12f, ReadyHold(WRocket, aim), 0f, 0f, 0f); while (StepMove()) yield return null;
            switching = false;
        }

        /// <summary>Overhead throw: swing the axe forward, let go along the aim, arms follow through and drop.</summary>
        IEnumerator ThrowAxe()
        {
            Weapon w = held;
            firstAimDone = true;
            throwing = true;
            PlaySfx(effortSfx, 1f);
            // wind up a little further back
            Hold wind = ReadyHold(WAxe, aim);
            wind.grip += new Vector2(-2f, -1f);
            wind.handF += new Vector2(-2f, -1f);
            wind.handB += new Vector2(-2f, -1f);
            wind.angle += 25f;
            BeginMove(0.1f, wind, -8f, 0f, -6f); while (StepMove()) yield return null;
            // swing
            Hold release = new Hold();
            release.grip = ShoulderUpright() + Dir(aim + 10f) * 22f;
            release.angle = aim - 20f;
            release.handF = release.grip;
            release.handB = release.grip + new Vector2(-1f, -1f);
            BeginMove(0.09f, release, 18f, 3f, 8f); while (StepMove()) yield return null;

            PlaySfx(whooshSfx, 1f);
            Vector2 d = AimDir();
            Shot s = new Shot();
            s.weapon = WAxe;
            s.pos = Muzzle(w);
            s.dir = d;
            s.hit = Raycast(s.pos, d, false);
            s.speed = 1900f;
            s.spin = 1080f;
            Vector2 headPos = s.pos;
            w.r.SetParent(fxRoot, false);
            w.r.localScale = Vector3.one;
            // keep the pivot (grip) but launch from the head: move so the head sits on the shot start
            w.r.localRotation = Quaternion.Euler(0f, 0f, 90f - heldAngle);
            w.r.localPosition = headPos - (Vector2)(w.r.localRotation * new Vector3(0f, (w.muzzle.y - w.grip.y) * w.size.y, 0f));
            s.pos = w.r.localPosition;
            s.hit = Raycast(s.pos, d, false);
            held = null;
            s.r = w.r;
            shots.Add(s);

            // follow through, arms drop
            Hold follow = new Hold();
            follow.grip = heldGrip;
            follow.angle = heldAngle;
            follow.handF = ShoulderUpright() + Dir(-55f) * 22f;
            follow.handB = ShoulderUpright() + Dir(-65f) * 21f;
            BeginMove(0.18f, follow, 10f, 2f, 6f); while (StepMove()) yield return null;
            BeginMove(0.3f, follow, 0f, 0f, 0f); while (StepMove()) yield return null;
            throwing = false;
        }

        // ------------------------------------------------------------ raycast

        Hit Raycast(Vector2 o, Vector2 d, bool ignoreApple)
        {
            Hit best = new Hit();
            best.type = HitType.None;
            best.dist = float.MaxValue;
            float t;
            if (!ignoreApple && appleOnHead && !appleCarried && apple.gameObject.activeSelf)
            {
                Vector2 c = ApplePos() + new Vector2(0f, 34f);
                Rect ar = new Rect(c.x - 34f, c.y - 34f, 68f, 70f);
                if (RayBox(o, d, ar, out t) && t < best.dist) { best.type = HitType.Apple; best.dist = t; }
            }
            if (!target.dead)
            {
                for (int i = 0; i < target.parts.Count; i++)
                {
                    Part p = target.parts[i];
                    if (p.back) continue; // hidden behind the body
                    if (RayBox(o, d, StageRect(p.r, 4f), out t) && t < best.dist)
                    {
                        best.type = HitType.Part;
                        best.dist = t;
                        best.part = p;
                    }
                }
            }
            if (RayBox(o, d, StageRect(post, 0f), out t) && t < best.dist) { best.type = HitType.Post; best.dist = t; best.part = null; }
            if (d.y < -0.001f)
            {
                t = (ground - o.y) / d.y;
                if (t > 0f && t < best.dist) { best.type = HitType.Floor; best.dist = t; best.part = null; }
            }
            if (best.type == HitType.None) best.dist = 0f;
            best.point = o + d * best.dist;
            return best;
        }

        static bool RayBox(Vector2 o, Vector2 d, Rect b, out float t)
        {
            float tmin = 0f, tmax = 100000f;
            t = 0f;
            for (int axis = 0; axis < 2; axis++)
            {
                float oo = axis == 0 ? o.x : o.y, dd = axis == 0 ? d.x : d.y;
                float mn = axis == 0 ? b.xMin : b.yMin, mx = axis == 0 ? b.xMax : b.yMax;
                if (Mathf.Abs(dd) < 1e-6f)
                {
                    if (oo < mn || oo > mx) return false;
                    continue;
                }
                float t1 = (mn - oo) / dd, t2 = (mx - oo) / dd;
                if (t1 > t2) { float tmp = t1; t1 = t2; t2 = tmp; }
                tmin = Mathf.Max(tmin, t1);
                tmax = Mathf.Min(tmax, t2);
                if (tmin > tmax) return false;
            }
            t = tmin;
            return true;
        }

        // ------------------------------------------------------------ damage

        /// <summary>Strip the hit part down to the bone + gore. Heavy hits (axe) also hit the neighbour.</summary>
        void Damage(Part p, Vector2 at, Vector2 dir, bool heavy)
        {
            Body b = p.body;
            Color skinCol = p.bone ? BoneColor : b.skinColor;
            if (!p.bone) ToBone(p);
            PlayRandom(goreSfx, Random.Range(0.95f, 1.1f));
            b.kickVel += heavy ? 260f : 150f;
            shake = Mathf.Max(shake, heavy ? 0.16f : 0.08f);

            int chunks = heavy ? 12 : 7;
            for (int i = 0; i < chunks; i++)
            {
                Vector2 v = dir * Random.Range(250f, 650f) + new Vector2(Random.Range(-200f, 200f), Random.Range(200f, 650f));
                Particle q = Spawn(at, v, Random.Range(1.2f, 2.2f), Random.Range(10f, 22f), Random.Range(10f, 22f), skinCol, skinCol, gravity, Random.Range(-500f, 500f), pixelSprite);
                q.floor = true;
            }
            for (int i = 0; i < (heavy ? 26 : 16); i++)
            {
                Vector2 v = dir * Random.Range(200f, 700f) + Random.insideUnitCircle * 380f + new Vector2(0f, 150f);
                Spawn(at, v, Random.Range(0.35f, 0.8f), Random.Range(8f, 18f), 4f, b.bloodColor, new Color(b.bloodColor.r * 0.6f, b.bloodColor.g * 0.6f, b.bloodColor.b * 0.6f, 0f), gravity * 0.7f, 0f, pixelSprite);
            }
            Spawn(at, Vector2.zero, 0.25f, 30f, heavy ? 170f : 120f, new Color(b.bloodColor.r, b.bloodColor.g, b.bloodColor.b, 0.85f), new Color(b.bloodColor.r, b.bloodColor.g, b.bloodColor.b, 0f), 0f, Random.Range(-90f, 90f), smokeSprite);
            for (int i = 0; i < (heavy ? 4 : 2); i++) AddDecal(at + new Vector2(dir.x * Random.Range(20f, 110f), Random.Range(-50f, 50f)), b.bloodColor);
        }

        void ToBone(Part p)
        {
            p.bone = true;
            Sprite s = boneParts[p.kind];
            p.img.sprite = s;
            p.r.sizeDelta = s.rect.size * pixelScale;
        }

        void AddDecal(Vector2 at, Color c)
        {
            Image d;
            if (decals.Count < 26)
            {
                d = NewRect("Decal", decalRoot).gameObject.AddComponent<Image>();
                d.sprite = circleSprite;
                d.raycastTarget = false;
                decals.Add(d);
            }
            else
            {
                d = decals[nextDecal];
                nextDecal = (nextDecal + 1) % decals.Count;
            }
            float s = Random.Range(12f, 30f);
            d.rectTransform.sizeDelta = new Vector2(s, s * Random.Range(0.8f, 1.2f));
            d.rectTransform.localPosition = at;
            d.color = new Color(c.r * 0.7f, c.g * 0.7f, c.b * 0.7f, 0.7f);
        }

        void Sparks(Vector2 at, Vector2 normal)
        {
            for (int i = 0; i < 9; i++)
            {
                Vector2 v = (normal + Random.insideUnitCircle * 0.9f).normalized * Random.Range(250f, 600f);
                Spawn(at, v, Random.Range(0.18f, 0.35f), Random.Range(8f, 14f), 3f, new Color(1f, 0.92f, 0.5f, 1f), new Color(1f, 0.5f, 0.1f, 0f), gravity * 0.5f, 0f, pixelSprite);
            }
            Spawn(at, Vector2.zero, 0.15f, 40f, 90f, new Color(1f, 1f, 0.8f, 0.9f), new Color(1f, 0.6f, 0.2f, 0f), 0f, 0f, glowSprite);
            Spawn(at, new Vector2(0f, 40f), 0.6f, 30f, 80f, new Color(0.75f, 0.75f, 0.75f, 0.6f), new Color(0.6f, 0.6f, 0.6f, 0f), -40f, 0f, smokeSprite);
        }

        // ------------------------------------------------------------ final blast

        IEnumerator Blast(Vector2 at)
        {
            state = State.Blast;
            HideTutorial();
            PlaySfx(explosionSfx, 1f);
            if (flash != null) SetAlpha(flash, 1f);
            shake = 0.75f;

            Vector2 mid = (at + (Vector2)shooter.root.localPosition) * 0.5f + new Vector2(0f, 120f);
            // fireball: a few huge glows over both characters, then embers and smoke
            for (int i = 0; i < 26; i++)
            {
                Vector2 p = Vector2.Lerp(at, mid, Random.value) + Random.insideUnitCircle * 140f;
                Color c0 = Color.Lerp(new Color(1f, 0.95f, 0.55f, 1f), new Color(1f, 0.45f, 0.1f, 1f), Random.value);
                Spawn(p, Random.insideUnitCircle * 300f + new Vector2(0f, 120f), Random.Range(0.55f, 1.1f), Random.Range(120f, 260f), Random.Range(420f, 900f), c0,
                    new Color(0.6f, 0.08f, 0.04f, 0f), -150f, Random.Range(-60f, 60f), glowSprite);
            }
            for (int i = 0; i < 10; i++)
            {
                Vector2 p = Vector2.Lerp(at, mid, Random.value) + Random.insideUnitCircle * 200f;
                Spawn(p, Random.insideUnitCircle * 200f + new Vector2(0f, 180f), Random.Range(1.2f, 2.2f), Random.Range(140f, 220f), Random.Range(380f, 560f),
                    new Color(0.42f, 0.36f, 0.34f, 0.55f), new Color(0.4f, 0.4f, 0.4f, 0f), -60f, Random.Range(-40f, 40f), smokeSprite);
            }
            for (int i = 0; i < 40; i++)
            {
                Vector2 v = Random.insideUnitCircle.normalized * Random.Range(500f, 1500f) + new Vector2(0f, 400f);
                Particle q = Spawn(at, v, Random.Range(1f, 2f), Random.Range(10f, 20f), 8f, new Color(1f, 0.75f, 0.2f, 1f), new Color(0.4f, 0.1f, 0.05f, 0.4f), gravity, 0f, pixelSprite);
                q.floor = true;
            }

            for (int i = 0; i < looses.Count; i++)
            {
                Loose l = looses[i];
                if (l.r == null) continue;
                l.resting = false;
                l.vel = Fling(l.r.localPosition, at, 0.8f);
                l.spin = Random.Range(-700f, 700f);
            }
            Gib(target, at);
            Gib(shooter, at);
            if (appleOnHead || appleCarried)
            {
                appleOnHead = false;
                appleCarried = false;
                apple.gameObject.SetActive(true);
                apple.localScale = Vector3.one;
                AddLoose(apple, Fling(apple.localPosition, at, 1.0f), Random.Range(-600f, 600f), 30f);
            }
            for (int i = 0; i < shots.Count; i++) Destroy(shots[i].r.gameObject);
            shots.Clear();

            locker.sprite = lockerBrokenSprite;
            ApplyLayout(true);

            yield return new WaitForSeconds(0.3f);
            PlaySfx(gutsSfx, 1f);
            yield return new WaitForSeconds(Mathf.Max(0f, endcardDelay - 0.3f));
            ShowEndcard();
        }

        Vector2 Fling(Vector2 pos, Vector2 center, float power)
        {
            Vector2 d = pos - center;
            if (d.sqrMagnitude < 1f) d = Vector2.up;
            d.Normalize();
            return (d * Random.Range(700f, 1300f) + new Vector2(Random.Range(-200f, 200f), Random.Range(500f, 1000f))) * power;
        }

        /// <summary>Blow a body apart: most parts turn to bone, every part becomes a loose piece.</summary>
        void Gib(Body b, Vector2 center)
        {
            b.dead = true;
            List<Part> parts = new List<Part>(b.parts);
            for (int i = 0; i < parts.Count; i++)
            {
                Part p = parts[i];
                if (!p.bone && (Random.value < 0.8f || p.kind == PHead || p.kind == PChest)) ToBone(p);
                Vector2 pos = ToStage(p.r, Vector3.zero);
                float rot = p.r.eulerAngles.z;
                p.r.SetParent(propRoot, true);
                p.r.localPosition = pos;
                p.r.localRotation = Quaternion.Euler(0f, 0f, rot);
                float dist = Vector2.Distance(pos, center);
                float power = Mathf.Lerp(1.2f, 0.65f, Mathf.Clamp01(dist / 900f));
                bool limb = p.kind != PHead && p.kind != PChest && p.kind != PHip;
                AddLoose(p.r, Fling(pos, center, power), Random.Range(-900f, 900f), Mathf.Min(p.r.sizeDelta.x, p.r.sizeDelta.y) * 0.5f, limb ? 90f : 0f);
                for (int k = 0; k < 4; k++)
                {
                    Vector2 v = Random.insideUnitCircle * 600f + new Vector2(0f, 400f);
                    Particle q = Spawn(pos, v, Random.Range(1.5f, 2.5f), Random.Range(10f, 22f), Random.Range(10f, 22f), b.skinColor, b.skinColor, gravity, Random.Range(-500f, 500f), pixelSprite);
                    q.floor = true;
                }
                AddDecal(pos + Random.insideUnitCircle * 60f, b.bloodColor);
            }
            if (b == shooter && held != null)
            {
                DetachWeapon(held);
                AddLoose(held.r, Fling(held.r.localPosition, center, 0.9f), Random.Range(-500f, 500f), 30f);
                held = null;
            }
            b.root.gameObject.SetActive(false);
        }

        // ------------------------------------------------------------ loose pieces (simple 2D physics on the floor)

        void AddLoose(RectTransform r, Vector2 vel, float spin, float radius)
        {
            AddLoose(r, vel, spin, radius, 0f);
        }

        /// <summary>flat: rotation (mod 180) at which the piece lies flat on the floor.</summary>
        void AddLoose(RectTransform r, Vector2 vel, float spin, float radius, float flat)
        {
            Loose l = new Loose();
            l.flat = flat;
            l.r = r;
            l.vel = vel;
            l.spin = spin;
            l.radius = Mathf.Max(6f, radius);
            r.SetAsLastSibling();
            looses.Add(l);
        }

        void UpdateLooses(float dt)
        {
            float half = canvasSize.x * 0.5f - 20f;
            for (int i = 0; i < looses.Count; i++)
            {
                Loose l = looses[i];
                if (l.resting || l.r == null) continue;
                l.vel.y -= gravity * dt;
                Vector2 p = (Vector2)l.r.localPosition + l.vel * dt;
                float rot = l.r.localEulerAngles.z + l.spin * dt;
                if (p.y < ground + l.radius)
                {
                    p.y = ground + l.radius;
                    if (l.vel.y < -120f)
                    {
                        l.vel.y = -l.vel.y * 0.3f;
                        l.vel.x *= 0.6f;
                        l.spin *= 0.5f;
                    }
                    else
                    {
                        l.vel.y = 0f;
                        l.vel.x = Mathf.MoveTowards(l.vel.x, 0f, 2400f * dt);
                        l.spin = 0f;
                        // tip over onto the nearest flat side
                        float rest = l.flat + Mathf.Round((rot - l.flat) / 180f) * 180f;
                        rot = Mathf.MoveTowards(rot, rest, 400f * dt);
                        if (Mathf.Abs(l.vel.x) < 1f && Mathf.Abs(rot - rest) < 0.5f) l.resting = true;
                    }
                }
                if (p.x < -half || p.x > half)
                {
                    p.x = Mathf.Clamp(p.x, -half, half);
                    l.vel.x = -l.vel.x * 0.4f;
                }
                l.r.localPosition = p;
                l.r.localRotation = Quaternion.Euler(0f, 0f, rot);
            }
        }

        // ------------------------------------------------------------ tutorial

        void UpdateTutorial(float dt)
        {
            bool want = state == State.Ready && Time.time - lastInputTime >= (firstAimDone ? 2.2f : 0.4f);
            if (want && !tutorialVisible)
            {
                tutorialVisible = true;
                tutorialT = 0f;
                SetTutorialActive(true);
            }
            else if (!want && tutorialVisible) HideTutorial();
            if (!tutorialVisible) return;

            tutorialT += dt;
            Vector3 b = HandBase();
            // press, drag up, drag down, repeat
            float cycle = tutorialT % 2.4f;
            float y = Mathf.Sin(cycle / 2.4f * Mathf.PI * 2f) * 80f;
            float press = cycle < 0.15f ? Mathf.Lerp(1f, 0.88f, cycle / 0.15f) : 0.88f;
            hand.localPosition = b + new Vector3(0f, y, 0f);
            hand.localScale = new Vector3(press, press, 1f);
            if (arrowUp != null) arrowUp.localPosition = b + new Vector3(-22f, 175f + Mathf.Max(0f, y) * 0.25f, 0f);
            if (arrowDown != null) arrowDown.localPosition = b + new Vector3(-22f, -140f + Mathf.Min(0f, y) * 0.25f, 0f);
            if (hintText != null)
            {
                float s = 1f + 0.035f * Mathf.Sin(Time.time * 5f);
                hintText.rectTransform.localScale = new Vector3(s, s, 1f);
            }
        }

        void SetTutorialActive(bool on)
        {
            if (hand != null) hand.gameObject.SetActive(on);
            if (arrowUp != null) arrowUp.gameObject.SetActive(on);
            if (arrowDown != null) arrowDown.gameObject.SetActive(on);
            if (hintText != null) hintText.gameObject.SetActive(on);
        }

        void HideTutorial()
        {
            tutorialVisible = false;
            SetTutorialActive(false);
        }

        void RefreshHud()
        {
            for (int i = 0; i < hudIcons.Count; i++)
            {
                Image img = hudIcons[i];
                bool used = i < ammoIndex;
                img.color = used ? new Color(0.25f, 0.25f, 0.28f, 0.55f) : Color.white;
                float s = i == ammoIndex ? 1.15f : 1f;
                img.rectTransform.localScale = new Vector3(s, s, 1f);
            }
        }

        // ------------------------------------------------------------ endcard

        void ShowEndcard()
        {
            if (state == State.End) return;
            state = State.End;
            HideTutorial();
            if (hud != null) hud.gameObject.SetActive(false);
            if (endcard != null)
            {
                endcard.SetActive(true);
                endcard.transform.SetAsLastSibling();
                StartCoroutine(PopIn(endcardButton));
            }
            LunaBridge.GameEnded();
        }

        IEnumerator PopIn(RectTransform r)
        {
            if (r == null) yield break;
            PulseScale pulse = r.GetComponent<PulseScale>();
            if (pulse != null) pulse.enabled = false;
            float t = 0f;
            const float dur = 0.35f;
            while (t < dur)
            {
                t += Time.unscaledDeltaTime;
                float k = Mathf.Clamp01(t / dur);
                float s = k < 0.7f ? Mathf.Lerp(0f, 1.12f, k / 0.7f) : Mathf.Lerp(1.12f, 1f, (k - 0.7f) / 0.3f);
                r.localScale = new Vector3(s, s, 1f);
                yield return null;
            }
            r.localScale = Vector3.one;
            if (pulse != null) pulse.enabled = true;
        }

        // ------------------------------------------------------------ particles

        Particle NewParticle()
        {
            Particle p = new Particle();
            var go = new GameObject("fx", typeof(RectTransform), typeof(Image));
            go.layer = 5;
            p.r = (RectTransform)go.transform;
            p.r.SetParent(fxRoot, false);
            p.r.anchorMin = p.r.anchorMax = new Vector2(0.5f, 0f);
            p.img = go.GetComponent<Image>();
            p.img.raycastTarget = false;
            go.SetActive(false);
            return p;
        }

        Particle Spawn(Vector2 pos, Vector2 vel, float dur, float s0, float s1, Color c0, Color c1, float grav, float spin, Sprite sp)
        {
            Particle p = null;
            for (int i = 0; i < particles.Count; i++) if (!particles[i].active) { p = particles[i]; break; }
            if (p == null) { p = NewParticle(); particles.Add(p); }
            p.active = true;
            p.floor = false;
            p.t = 0f;
            p.dur = dur;
            p.vel = vel;
            p.s0 = s0;
            p.s1 = s1;
            p.size = Vector2.zero;
            p.c0 = c0;
            p.c1 = c1;
            p.grav = grav;
            p.spin = spin;
            p.rot0 = Random.Range(0f, 360f);
            p.drag = 1.2f;
            p.img.sprite = sp;
            p.r.localPosition = pos;
            p.r.sizeDelta = new Vector2(s0, s0);
            p.r.localRotation = Quaternion.identity;
            p.img.color = c0;
            p.r.SetAsLastSibling();
            p.r.gameObject.SetActive(true);
            return p;
        }

        void UpdateParticles(float dt)
        {
            for (int i = 0; i < particles.Count; i++)
            {
                Particle p = particles[i];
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
                if (!p.floor) p.vel *= 1f - dt * p.drag;
                Vector2 pos = (Vector2)p.r.localPosition + p.vel * dt;
                if (p.floor && pos.y < ground + 4f)
                {
                    pos.y = ground + 4f;
                    p.vel.y = Mathf.Abs(p.vel.y) > 150f ? -p.vel.y * 0.3f : 0f;
                    p.vel.x *= 0.5f;
                    p.spin *= 0.4f;
                }
                p.r.localPosition = pos;
                if (p.size.x > 0f) p.r.sizeDelta = p.size;
                else
                {
                    float s = Mathf.Lerp(p.s0, p.s1, 1f - (1f - k) * (1f - k));
                    p.r.sizeDelta = new Vector2(s, s);
                }
                p.r.localRotation = Quaternion.Euler(0f, 0f, p.rot0 + p.spin * p.t);
                // floor debris stays solid most of its life, then fades
                p.img.color = p.floor ? new Color(p.c0.r, p.c0.g, p.c0.b, Mathf.Clamp01((1f - k) * 4f)) : Color.Lerp(p.c0, p.c1, k * k);
            }
        }

        void UpdateShake(float dt)
        {
            if (world == null) return;
            if (shake > 0f)
            {
                shake -= dt;
                float a = Mathf.Max(0f, shake) * 70f;
                world.anchoredPosition = new Vector2(Random.Range(-a, a), Random.Range(-a, a));
            }
            else if (world.anchoredPosition != Vector2.zero) world.anchoredPosition = Vector2.zero;
        }

        // ------------------------------------------------------------ helpers

        RectTransform NewRect(string name, Transform parent)
        {
            var go = new GameObject(name, typeof(RectTransform));
            go.layer = 5;
            RectTransform r = (RectTransform)go.transform;
            r.SetParent(parent, false);
            r.anchorMin = r.anchorMax = new Vector2(0.5f, 0f);
            r.sizeDelta = Vector2.zero;
            return r;
        }

        void PlayRandom(List<AudioClip> clips, float pitch)
        {
            if (clips == null || clips.Count == 0) return;
            PlaySfx(clips[Random.Range(0, clips.Count)], pitch);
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
