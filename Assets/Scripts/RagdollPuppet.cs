using UnityEngine;

// Nhân vật ghép từ bộ phận (sprite gốc của game): đi qua lại, vung tay chân, đầu lắc, thỉnh thoảng nhảy.
public class RagdollPuppet : MonoBehaviour
{
    [SerializeField] private Transform pelvis;
    [SerializeField] private Transform neck;
    [SerializeField] private Transform shoulderF;
    [SerializeField] private Transform shoulderB;
    [SerializeField] private Transform elbowF;
    [SerializeField] private Transform elbowB;
    [SerializeField] private Transform hipF;
    [SerializeField] private Transform hipB;
    [SerializeField] private Transform kneeF;
    [SerializeField] private Transform kneeB;
    [SerializeField] private SpriteRenderer hat;
    [SerializeField] private float headTop = 0.12f;
    [SerializeField] private float scale = 4.0f;
    [SerializeField] private float wanderRange = 0.6f;
    [SerializeField] private float walkSpeed = 0.8f;
    [SerializeField] private float hopHeight = 0.4f;

    private Transform tr;
    private Vector3 home;
    private Vector3 pelvisHome;
    private float phase;
    private float walkPhase;
    private float targetX;
    private float waitTimer;
    private float hopTimer;
    private float hopT = -1.0f;
    private float walkBlend;
    private float facing = 1.0f;
    private float hatPop = -1.0f;

    private void Start()
    {
        tr = transform;
        home = tr.localPosition;
        if (pelvis != null) pelvisHome = pelvis.localPosition;
        phase = Random.Range(0.0f, 6.28f);
        targetX = home.x;
        waitTimer = Random.Range(0.3f, 1.5f);
        hopTimer = Random.Range(2.0f, 5.0f);
    }

    public void Equip(Sprite s)
    {
        if (hat == null || s == null) return;
        hat.sprite = s;
        hat.enabled = true;
        // Đặt đáy mũ thấp hơn đỉnh đầu một chút để "đội" vào
        float h = s.bounds.size.y;
        float bottom = headTop - h * 0.55f;
        hat.transform.localPosition = new Vector3(0.0f, bottom - s.bounds.min.y, 0.0f);
        hatPop = 0.0f;
        hopT = 0.0f;
    }

    private void Update()
    {
        float dt = Time.deltaTime;
        if (dt > 0.05f) dt = 0.05f;
        float t = Time.time + phase;
        // Đứng yên tại chỗ, chỉ lung lay (không đi, không nhảy)
        walkBlend = 0.0f;
        float hop = 0.0f;
        tr.localPosition = home;
        tr.localScale = new Vector3(scale * facing, scale, 1.0f);

        float s = Mathf.Sin(walkPhase);
        float idle = Mathf.Sin(t * 2.0f);

        if (pelvis != null)
        {
            float bob = Mathf.Abs(Mathf.Cos(walkPhase)) * 0.012f * walkBlend + idle * 0.004f;
            pelvis.localPosition = pelvisHome + new Vector3(0.0f, bob, 0.0f);
            pelvis.localRotation = Quaternion.Euler(0.0f, 0.0f, -6.0f * walkBlend + Mathf.Sin(t * 1.3f) * 3.0f);
        }
        if (neck != null)
            neck.localRotation = Quaternion.Euler(0.0f, 0.0f, Mathf.Sin(t * 2.6f) * 7.0f + s * 4.0f * walkBlend);

        // Tay: vung khi đi, giơ lên khi nhảy (kiểu ragdoll)
        float armSwing = 35.0f * walkBlend + 6.0f;
        float armUp = hop * 110.0f;
        SetZ(shoulderF, s * armSwing + idle * 4.0f + armUp);
        SetZ(shoulderB, -s * armSwing - idle * 4.0f + armUp * 0.8f);
        SetZ(elbowF, 15.0f + 15.0f * walkBlend + hop * 30.0f);
        SetZ(elbowB, 15.0f + 15.0f * walkBlend + hop * 30.0f);

        // Chân: bước đi, co khi nhảy
        float legSwing = 28.0f * walkBlend;
        // Bù góc nghiêng hông để chân đứng thẳng, bàn chân không trượt
        float pelvisRot = Mathf.Sin(t * 1.3f) * 3.0f;
        SetZ(hipF, -s * legSwing + hop * 25.0f - pelvisRot);
        SetZ(hipB, s * legSwing - hop * 10.0f - pelvisRot);
        float kf = Mathf.Sin(walkPhase + 1.2f);
        float kb = Mathf.Sin(walkPhase + 1.2f + Mathf.PI);
        SetZ(kneeF, -(kf > 0.0f ? kf : 0.0f) * 35.0f * walkBlend - hop * 40.0f);
        SetZ(kneeB, -(kb > 0.0f ? kb : 0.0f) * 35.0f * walkBlend - hop * 30.0f);

        // Mũ nảy khi vừa đội
        if (hat != null && hatPop >= 0.0f)
        {
            hatPop += dt / 0.3f;
            float k = hatPop >= 1.0f ? 1.0f : hatPop;
            if (hatPop >= 1.0f) hatPop = -1.0f;
            float sc = 1.0f + Mathf.Sin(k * Mathf.PI) * 0.4f;
            hat.transform.localScale = new Vector3(sc, sc, 1.0f);
        }
    }

    private static void SetZ(Transform x, float z)
    {
        if (x != null) x.localRotation = Quaternion.Euler(0.0f, 0.0f, z);
    }
}
