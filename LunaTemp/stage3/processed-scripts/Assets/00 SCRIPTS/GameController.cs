using System;
using System.Collections;
using UnityEngine;
using UnityEngine.UI;

[Serializable]
public class ForestVariant
{
    public Image dnaIcon;
    public Sprite tail;
    public Vector2[] labPivots;
    public Sprite[] parts;
}

public class GameController : MonoBehaviour
{
    public static GameController Ins;
    public Action OnNextLevel;
    [SerializeField] private GameObject lab, sawStage, sawControls, acidStage, serumStage;
    [SerializeField] private SpriteRenderer sharedGround;
    [SerializeField] private Button[] dna;
    [SerializeField] private ForestVariant[] variants;
    [SerializeField] private AcidSpecimen acidSpecimen;
    [SerializeField] private SpriteRenderer[] serumRagdoll;
    [SerializeField] private Transform[] ragdollRoots;
    [SerializeField] private GameObject labWorld, acidWorld, serumWorld;
    [SerializeField] private AudioClip dnaSelectSound;
    [SerializeField] private AudioSource sawMotor;
    [SerializeField] private JointedSpecimen acidMotion;
    [SerializeField] private LabFusion fusion;
    [SerializeField] private SpriteRenderer[] ragdoll;
    [SerializeField] private Transform victim, surface;
    [SerializeField] private TargetJoint2D saw;
    [SerializeField] private MonsterController hanging;
    [SerializeField] private RectTransform[] tutorialHands;
    [SerializeField] private Transform acidBody;
    [SerializeField] private Button[] serumChoices;
    private float tutorialStartTime;
    private int stage, pointerId;
    private bool dragging, transitioning;
    private bool acidFinished;

    private void Awake()
    {
        Ins = this;
        foreach (Transform root in ragdollRoots)
            foreach (Rigidbody2D body in root.GetComponentsInChildren<Rigidbody2D>(true))
                RagdollGravity.Track(body);
        RagdollGravity.Track(saw.GetComponent<Rigidbody2D>());
    }

    private void Start()
    {
        tutorialStartTime = Time.time;
        for (int i = 0; i < dna.Length; i++)
        {
            int choice = i;
            dna[i].onClick.AddListener(() => Choose(choice));
        }
    }

    private void Choose(int choice)
    {
        if (stage != 0 || transitioning) return;
        tutorialHands[stage].gameObject.SetActive(false);
        transitioning = true;
        ForestVariant variant = variants[choice];
        AudioController.Ins.PlaySFX(dnaSelectSound);
        ApplyVariant(ragdoll, variant);
        ApplyVariant(serumRagdoll, variant);
        acidSpecimen.Select(choice);
        StartCoroutine(Fuse(variant));
    }

    private static void ApplyVariant(SpriteRenderer[] pieces, ForestVariant variant)
    {
        for (int i = 0; i < pieces.Length; i++) pieces[i].sprite = variant.parts[i];
        if (variant.tail)
        {
            SpriteRenderer torso = pieces[1];
            SpriteRenderer tail = new GameObject("Shark tail").AddComponent<SpriteRenderer>();
            tail.transform.SetParent(torso.transform, false);
            tail.sprite = variant.tail;
            tail.sharedMaterial = torso.sharedMaterial;
            tail.sortingLayerID = torso.sortingLayerID;
            int rearOrder = torso.sortingOrder;
            foreach (SpriteRenderer part in pieces) rearOrder = Mathf.Min(rearOrder, part.sortingOrder);
            tail.sortingOrder = rearOrder - 1;
        }
    }

    private IEnumerator Fuse(ForestVariant result)
    {
        foreach (Button b in dna) b.gameObject.SetActive(false);
        yield return StartCoroutine(fusion.Play(result));
        lab.SetActive(false);
        labWorld.SetActive(false);
        stage = 1;
        tutorialStartTime = Time.time;
        sawStage.SetActive(true);
        sharedGround.enabled = false;
        saw.enabled = false;
        sawControls.SetActive(true);
        transitioning = false;
        if (OnNextLevel != null) OnNextLevel();
    }

    public void Press(int id, [Bridge.Ref] Vector2 screen, Camera uiCamera)
    {
        if (dragging || transitioning || (stage != 1 && stage != 2)) return;
        if (stage == 2)
        {
            Transform heldPart = acidSpecimen.PickPart(screen, Camera.main);
            if (!heldPart) return;
            Vector2 grabPoint = heldPart.InverseTransformPoint(WorldSprite.ScreenPoint(Camera.main, screen, heldPart));
            acidMotion.Grab(heldPart, grabPoint);
        }
        else
        {
            sawMotor.Play();
        }
        pointerId = id;
        tutorialHands[stage].gameObject.SetActive(false);
        dragging = true;
        Move(id, screen, Camera.main);
    }

    public void Move(int id, [Bridge.Ref] Vector2 screen, Camera uiCamera)
    {
        if (!dragging || pointerId != id) return;
        if (stage == 1)
        {
            saw.target = Camera.main.ScreenToWorldPoint(screen);
            saw.enabled = true;
        }
        if (stage == 2)
        {
            acidMotion.Drag(WorldSprite.ScreenPoint(Camera.main, screen, victim));
        }
    }

    public void Release(int id)
    {
        if (!dragging || pointerId != id) return;
        dragging = false;
        if (stage == 1)
        {
            saw.enabled = false;
            sawMotor.Stop();
        }
        if (stage == 2) acidMotion.Release();
    }

    public void OnSawPartDetached(Transform part)
    {
        if (part == ragdoll[0].transform) KillMonster();
    }

    public void KillMonster()
    {
        if (stage != 1 || transitioning) return;
        transitioning = true;
        sawMotor.Stop();
        hanging.Dead(false);
        StartCoroutine(FinishSaw());
    }

    private IEnumerator FinishSaw()
    {
        while (dragging) yield return null;
        yield return new WaitForSeconds(1f);
        sawControls.SetActive(false);
        sawStage.SetActive(false);
        VFXController.Ins.ClearBlood();
        sharedGround.enabled = true;
        stage = 2;
        tutorialStartTime = Time.time;
        acidWorld.SetActive(true);
        acidStage.SetActive(true);
        // Let the camera frame the tank before building the screen-edge colliders.
        yield return null;
        acidMotion.Begin(surface, acidSpecimen);
        acidSpecimen.BuildPixels(acidMotion);
        transitioning = false;
        if (OnNextLevel != null) OnNextLevel();
    }

    private void Update()
    {
        if (stage != 2 || transitioning) return;
        acidMotion.SyncPose();
        if (!acidFinished && acidSpecimen.Corrode(Time.deltaTime))
        {
            acidFinished = true;
            StartCoroutine(FinishAcid());
        }
    }

    private void LateUpdate()
    {
        RectTransform hand = tutorialHands[stage];
        if (!hand.gameObject.activeInHierarchy) return;
        RectTransform panel = (RectTransform)hand.parent;
        float elapsed = Time.time - tutorialStartTime;
        if (stage == 0 || stage == 3)
        {
            Button[] choices = stage == 0 ? dna : serumChoices;
            const float tapTime = .85f, moveTime = .35f;
            float cycle = tapTime + moveTime;
            int index = Mathf.FloorToInt(elapsed / cycle) % choices.Length;
            float phase = Mathf.Repeat(elapsed, cycle);
            RectTransform card = (RectTransform)choices[index].transform;
            RectTransform next = (RectTransform)choices[(index + 1) % choices.Length].transform;
            float slide = Mathf.SmoothStep(0f, 1f, Mathf.Clamp01((phase - tapTime) / moveTime));
            float lift = .5f + .5f * Mathf.Cos(Mathf.Clamp01(phase / tapTime) * 2f * Mathf.PI);
            Vector2 touchPoint = new Vector2(.80f, .25f);
            Vector3 start = card.TransformPoint(Rect.NormalizedToPoint(card.rect, touchPoint));
            Vector3 end = next.TransformPoint(Rect.NormalizedToPoint(next.rect, touchPoint));
            float clearance = hand.rect.yMax * hand.localScale.y + 1f + 3f * lift;
            hand.localPosition = panel.InverseTransformPoint(Vector3.Lerp(start, end, slide)) +
                Vector3.down * clearance;
            return;
        }

        float t = Mathf.SmoothStep(0f, 1f, Mathf.Clamp01((Mathf.Repeat(elapsed, 2.4f) - .3f) / 1.65f));
        if (stage == 1)
        {
            // The saw is in the world; its controls and the hand share an overlay canvas.
            Vector3 point = Vector3.Lerp(saw.transform.position, ragdoll[1].bounds.center, t);
            Vector2 local;
            if (RectTransformUtility.ScreenPointToLocalPointInRectangle(panel,
                Camera.main.WorldToScreenPoint(point), null, out local)) hand.localPosition = local;
            return;
        }

        Vector2 body = HandPoint(panel, acidBody.position);
        Vector2 submerged = HandPoint(panel, acidSpecimen.Liquid.position);
        hand.localPosition = Vector2.Lerp(body, submerged, t);
    }

    private static Vector2 HandPoint(RectTransform panel, [Bridge.Ref] Vector3 world)
    {
        Vector2 point;
        RectTransformUtility.ScreenPointToLocalPointInRectangle(panel, Camera.main.WorldToScreenPoint(world), null, out point);
        return point;
    }

    private IEnumerator FinishAcid()
    {
        yield return new WaitForSeconds(.75f);
        dragging = false;
        acidMotion.Release();
        acidStage.SetActive(false);
        acidWorld.SetActive(false);
        stage = 3;
        tutorialStartTime = Time.time;
        serumWorld.SetActive(true);
        serumStage.SetActive(true);
        if (OnNextLevel != null) OnNextLevel();
    }
}
