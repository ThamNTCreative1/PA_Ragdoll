using UnityEngine;

// Nhân vật ghép từ các mảnh sprite. Anim bằng code (không Animator, không joint ragdoll).
public class Unit : MonoBehaviour
{
    public int team; // 0 = Neutral (người), 1 = Hostile (SCP)
    public Transform rig;
    public Transform hipNear, hipFar, shoulderBack, shoulderFront, hand;
    public SpriteRenderer head, extra, body, armBack, armFront, legNear, legFar, weapon;
    public Transform hpRoot;
    public Transform hpFill;
    public SpriteRenderer hpFillRenderer;

    [HideInInspector] public GameFlow flow;
    [HideInInspector] public bool alive;
    [HideInInspector] public float hp;
    [HideInInspector] public float maxHp;
    [HideInInspector] public float dmgMul = 1f;
    [HideInInspector] public WeaponDef weaponDef;
    [HideInInspector] public Vector3 homePos;
    [HideInInspector] public bool stationary; // TOP đứng trên bục, chỉ bắn tại chỗ
    [HideInInspector] public int orderBase;   // cộng vào sortingOrder của prefab mẫu

    Quaternion restHipNear = Quaternion.identity;
    Quaternion restHipFar = Quaternion.identity;
    Quaternion restShBack = Quaternion.identity;
    Quaternion restShFront = Quaternion.identity;

    SpriteRenderer[] parts;
    float facing = 1f;
    float baseScale = 1f;
    float height = 2.4f;
    float speed = 2.4f;
    float t;
    float attackT = 9f;
    float cooldownT;
    float flashT;
    float deathT;
    float dropT = 9f;
    float spawnT = 9f;
    bool walking;
    bool tinted;
    Unit target;
    float myRange = 1.2f;
    float retargetT;
    Vector3 dropFrom;
    Vector3 weaponRestPos;
    Quaternion weaponRestRot = Quaternion.identity;
    float dieDir = 1f;
    float pendingMelee;
    Unit meleeTarget;
    float limbA, limbB, limbC, limbD;
    float knockVel;
    float aimPitch;

    public float Height { get { return height; } }
    public Vector3 Chest { get { return transform.position + new Vector3(0f, height * 0.55f, 0f); } }

    void Awake()
    {
        parts = new SpriteRenderer[] { head, extra, body, armBack, armFront, legNear, legFar, weapon };
    }

    public void Setup(UnitDef d, int teamId, Vector3 pos)
    {
        team = teamId;
        facing = team == 0 ? 1f : -1f;
        speed = d.speed;
        // Runtime chỉ dùng pose đã nướng (dữ liệu thuần trong scene), không đọc prefab asset.
        if (d.pose != null && d.pose.valid) ApplyPose(d.pose);
        else AutoLayout(d);

        maxHp = d.hp;
        dmgMul = 1f;
        hpFillRenderer.color = team == 0 ? new Color(0.3f, 1f, 0.35f) : new Color(1f, 0.3f, 0.25f);
        weaponDef = null;
        weapon.enabled = false;
        myRange = 1.2f;
        transform.position = pos;
        homePos = pos;
        gameObject.SetActive(true);
        Revive();
        spawnT = 0f;
    }

    // Áp dáng (vị trí/xoay/scale từng mảnh, sprite, sorting) đã nướng từ prefab nhân vật.
    void ApplyPose(UnitPose p)
    {
        baseScale = p.rigScale;
        SetT(hipNear, p.hipNear);
        SetT(hipFar, p.hipFar);
        SetT(shoulderBack, p.shoulderBack);
        SetT(shoulderFront, p.shoulderFront);
        SetT(hand, p.hand);
        SetT(hpRoot, p.hpRoot);
        SetSR(head, p.head);
        SetSR(extra, p.extra);
        SetSR(body, p.body);
        SetSR(armBack, p.armBack);
        SetSR(armFront, p.armFront);
        SetSR(legNear, p.legNear);
        SetSR(legFar, p.legFar);
        weapon.sortingOrder = orderBase + p.weaponOrder;
        height = hpRoot.localPosition.y - 0.3f;
        StoreRest();
    }

    void SetT(Transform dst, PartPose p)
    {
        if (p == null) return;
        dst.localPosition = p.pos;
        dst.localRotation = p.rot;
        dst.localScale = p.scale;
    }

    void SetSR(SpriteRenderer dst, PartPose p)
    {
        if (p == null) return;
        SetT(dst.transform, p);
        dst.sprite = p.sprite;
        dst.flipX = p.flipX;
        dst.flipY = p.flipY;
        dst.sortingOrder = orderBase + p.order;
        dst.gameObject.SetActive(p.active);
    }


    void StoreRest()
    {
        restHipNear = hipNear.localRotation;
        restHipFar = hipFar.localRotation;
        restShBack = shoulderBack.localRotation;
        restShFront = shoulderFront.localRotation;
    }

    // Tự ghép từ kích thước sprite (dùng khi chưa có prefab, và để tạo prefab lần đầu).
    public void AutoLayout(UnitDef d)
    {
        height = d.height;
        head.sprite = d.head;
        extra.sprite = d.extra;
        body.sprite = d.body;
        armBack.sprite = d.arm;
        armFront.sprite = d.arm;
        legNear.sprite = d.legNear;
        legFar.sprite = d.legFar != null ? d.legFar : d.legNear;

        Bounds lb = d.legNear.bounds;
        Bounds fb = legFar.sprite.bounds;
        Bounds bb = d.body.bounds;
        Bounds ab = d.arm.bounds;
        Bounds hb = d.head != null ? d.head.bounds : new Bounds(Vector3.zero, Vector3.zero);
        float legH = lb.size.y;
        float bodyH = bb.size.y;
        float armH = ab.size.y;
        float hipY = legH * 0.95f;

        hipNear.localPosition = new Vector3(bb.size.x * 0.1f, hipY, 0f);
        hipFar.localPosition = new Vector3(-bb.size.x * 0.1f, hipY, 0f);
        legNear.transform.localPosition = new Vector3(-lb.center.x, -lb.max.y + legH * 0.05f, 0f);
        legFar.transform.localPosition = new Vector3(-fb.center.x, -fb.max.y + legH * 0.05f, 0f);

        float bodyBottom = hipY - bodyH * 0.12f;
        body.transform.localPosition = new Vector3(-bb.center.x, bodyBottom - bb.min.y, 0f);
        float bodyTop = bodyBottom + bodyH;

        Vector3 sh = new Vector3(0f, bodyTop - bodyH * 0.15f, 0f);
        shoulderBack.localPosition = sh + new Vector3(-bb.size.x * 0.08f, 0f, 0f);
        shoulderFront.localPosition = sh + new Vector3(bb.size.x * 0.08f, 0f, 0f);
        armBack.transform.localPosition = new Vector3(-ab.center.x, -ab.max.y + armH * 0.1f, 0f);
        armFront.transform.localPosition = armBack.transform.localPosition;
        hand.localPosition = new Vector3(0f, -armH * 0.8f, 0f);

        float headBottom = bodyTop - hb.size.y * 0.1f;
        head.transform.localPosition = new Vector3(-hb.center.x, headBottom - hb.min.y, 0f);
        if (d.extra != null)
        {
            Bounds eb = d.extra.bounds;
            extra.transform.localPosition = head.transform.localPosition + new Vector3(hb.center.x - eb.center.x, hb.center.y - eb.center.y, 0f);
        }

        float total = headBottom + hb.size.y;
        baseScale = height / total;
        hpRoot.localPosition = new Vector3(0f, height + 0.3f, 0f);
        hipNear.localRotation = Quaternion.identity;
        hipFar.localRotation = Quaternion.identity;
        shoulderBack.localRotation = Quaternion.identity;
        shoulderFront.localRotation = Quaternion.identity;
        rig.localScale = new Vector3(baseScale, baseScale, 1f);
        StoreRest();
    }

    public void Revive()
    {
        alive = true;
        hp = maxHp;
        target = null;
        meleeTarget = null;
        pendingMelee = 0f;
        knockVel = 0f;
        facing = team == 0 ? 1f : -1f;
        transform.position = homePos;
        rig.localRotation = Quaternion.identity;
        rig.localPosition = Vector3.zero;
        hipNear.localRotation = restHipNear;
        hipFar.localRotation = restHipFar;
        shoulderBack.localRotation = restShBack;
        shoulderFront.localRotation = restShFront;
        hpRoot.gameObject.SetActive(true);
        flashT = 0f;
        SetTint(Color.white);
        RefreshHp();
    }

    public void RefreshHp()
    {
        float f = maxHp > 0f ? Mathf.Clamp01(hp / maxHp) : 0f;
        hpFill.localScale = new Vector3(0.86f * f, 0.08f, 1f);
    }

    public void GiveWeapon(WeaponDef w, bool drop)
    {
        weaponDef = w;
        weapon.sprite = w.sprite;
        weapon.enabled = true;
        Bounds wb = w.sprite.bounds;
        bool wide = wb.size.x >= wb.size.y;
        float len = wide ? wb.size.x : wb.size.y;
        float s = w.length / len / baseScale * (team == 1 ? 1.3f : 1f);
        weapon.transform.localScale = new Vector3(s, s, 1f);
        weaponRestRot = Quaternion.Euler(0f, 0f, -90f + w.angle);
        Vector3 axis = wide ? Vector3.right : Vector3.up;
        Vector3 local = (-wb.center + axis * (len * w.grip)) * s;
        weaponRestPos = weaponRestRot * local;
        weapon.transform.localRotation = weaponRestRot;
        weapon.transform.localPosition = weaponRestPos;
        myRange = w.ranged ? w.range * Random.Range(0.7f, 1.05f) : 1.3f;
        if (drop)
        {
            dropT = 0f;
            dropFrom = hand.position + new Vector3(0f, 8f, 0f);
        }
        else dropT = 9f;
    }

    void Update()
    {
        float dt = Time.deltaTime;
        t += dt;

        float sc = baseScale;
        if (spawnT < 0.3f)
        {
            spawnT += dt;
            float k = Mathf.Clamp01(spawnT / 0.3f);
            sc = baseScale * (k < 0.7f ? k / 0.7f * 1.15f : 1.15f - (k - 0.7f) / 0.3f * 0.15f);
        }
        rig.localScale = new Vector3(sc * facing, sc, 1f);

        if (flashT > 0f)
        {
            flashT -= dt;
            SetTint(Color.Lerp(Color.white, new Color(1f, 0.25f, 0.25f), Mathf.Clamp01(flashT / 0.12f)));
        }
        else if (tinted) SetTint(Color.white);

        if (knockVel != 0f)
        {
            Vector3 kp = transform.position;
            kp.x = Mathf.Clamp(kp.x + knockVel * dt, -8.5f, 8.5f);
            transform.position = kp;
            knockVel = Mathf.MoveTowards(knockVel, 0f, 14f * dt);
        }

        if (!alive)
        {
            UpdateDeath(dt);
            return;
        }

        walking = false;
        if (flow != null && flow.battle) Think(dt);
        Animate(dt);
    }

    void LateUpdate()
    {
        if (dropT < 0.5f)
        {
            dropT += Time.deltaTime;
            float e = Mathf.Clamp01(dropT / 0.5f);
            e = e * e;
            weapon.transform.localPosition = weaponRestPos;
            weapon.transform.localRotation = weaponRestRot * Quaternion.Euler(0f, 0f, (1f - e) * 720f);
            Vector3 rest = weapon.transform.position;
            weapon.transform.position = Vector3.Lerp(dropFrom, rest, e);
            if (dropT >= 0.5f)
            {
                weapon.transform.localPosition = weaponRestPos;
                weapon.transform.localRotation = weaponRestRot;
            }
        }
    }

    void Think(float dt)
    {
        retargetT -= dt;
        if (target == null || !target.alive || retargetT <= 0f)
        {
            target = flow.FindEnemy(this);
            retargetT = 0.5f;
        }
        if (target == null) return;
        float dx = target.transform.position.x - transform.position.x;
        facing = dx >= 0f ? 1f : -1f;
        float dist = Mathf.Abs(dx);
        float range = stationary ? 99f : myRange + (target.team == 1 ? 0.5f : 0.2f);
        cooldownT -= dt;
        if (dist > range)
        {
            walking = true;
            Vector3 p = transform.position;
            p.x = Mathf.Clamp(p.x + facing * speed * dt, -8.5f, 8.5f);
            transform.position = p;
        }
        else if (cooldownT <= 0f)
        {
            Attack();
        }
    }

    void Attack()
    {
        cooldownT = (weaponDef != null ? weaponDef.cooldown : 0.7f) * Random.Range(0.85f, 1.15f);
        attackT = 0f;
        float baseDmg = weaponDef != null ? weaponDef.damage : (team == 1 ? 14f : 7f);
        float dmg = baseDmg * dmgMul * Random.Range(0.7f, 1.3f);
        if (weaponDef != null && weaponDef.ranged)
        {
            Vector3 muzzle = MuzzlePos();
            flow.FireBullet(target, muzzle, dmg, weaponDef);
            flow.PlaySfxGated(weaponDef.sfx);
        }
        else
        {
            pendingMelee = dmg;
            meleeTarget = target;
            flow.PlaySfxGated(weaponDef != null ? weaponDef.sfx : flow.punchClip);
        }
    }

    // Đầu nòng tính trong không gian sprite súng (mép phải, hơi trên giữa = nòng), rồi đổi ra world
    // => bám đúng khi súng xoay theo mục tiêu / nhân vật lật trái. Súng dựng đứng (cung) dùng tâm.
    Vector3 MuzzlePos()
    {
        Bounds lb = weapon.sprite.bounds;
        Vector3 local = lb.size.x >= lb.size.y
            ? new Vector3(lb.max.x, lb.center.y + lb.size.y * weaponDef.muzzleY, 0f)
            : lb.center;
        Vector3 p = weapon.transform.TransformPoint(local);
        p.z = 0f;
        return p;
    }

    void Animate(float dt)
    {
        attackT += dt;
        if (pendingMelee > 0f && attackT >= 0.12f)
        {
            if (meleeTarget != null && meleeTarget.alive && Mathf.Abs(meleeTarget.transform.position.x - transform.position.x) < myRange + 1f)
                meleeTarget.TakeHit(pendingMelee, facing);
            pendingMelee = 0f;
        }

        float bob = walking ? Mathf.Abs(Mathf.Sin(t * 12f)) * 0.08f : Mathf.Sin(t * 3f) * 0.02f;
        rig.localPosition = new Vector3(0f, bob, 0f);
        float sw = walking ? Mathf.Sin(t * 12f) * 28f : 0f;
        // Góc anim cộng thêm vào dáng gốc của prefab.
        hipNear.localRotation = restHipNear * Quaternion.Euler(0f, 0f, sw);
        hipFar.localRotation = restHipFar * Quaternion.Euler(0f, 0f, -sw);
        shoulderBack.localRotation = restShBack * Quaternion.Euler(0f, 0f, walking ? -sw * 0.8f : Mathf.Sin(t * 3f) * 4f);

        float front;
        if (weaponDef != null && weaponDef.ranged)
        {
            // Nghiêng tay theo mục tiêu (TOP đứng trên bục bắn chúc xuống -> tay chĩa xuống theo đạn).
            float want = 0f;
            if (flow != null && flow.battle && target != null && target.alive)
            {
                Vector3 d = target.Chest - shoulderFront.position;
                want = Mathf.Clamp(Mathf.Atan2(d.y, Mathf.Abs(d.x)) * Mathf.Rad2Deg, -60f, 45f);
            }
            aimPitch = Mathf.Lerp(aimPitch, want, Mathf.Clamp01(dt * 10f));
            front = 90f + aimPitch;
            if (attackT < 0.15f) front += 10f * (1f - attackT / 0.15f);
        }
        else if (weaponDef != null)
        {
            front = 40f + Mathf.Sin(t * 3f) * 4f;
            if (attackT < 0.3f) front = Mathf.Lerp(150f, 10f, attackT / 0.3f);
        }
        else
        {
            front = walking ? sw * 0.8f : 10f + Mathf.Sin(t * 3f) * 4f;
            if (attackT < 0.25f) front = 90f * (1f - Mathf.Abs(attackT / 0.125f - 1f));
        }
        shoulderFront.localRotation = restShFront * Quaternion.Euler(0f, 0f, front);
    }

    // Hất văng theo trục x (vụ nổ); giảm dần trong Update.
    public void Push(float vel)
    {
        knockVel = vel;
    }

    public void TakeHit(float dmg, float dirX)
    {
        if (!alive) return;
        hp -= dmg;
        flashT = 0.12f;
        Vector3 p = transform.position;
        p.x = Mathf.Clamp(p.x + dirX * 0.08f, -8.5f, 8.5f);
        transform.position = p;
        RefreshHp();
        flow.PlaySfxGated(flow.hitClip);
        if (hp <= 0f)
        {
            flow.PlaySfx(flow.deathClip);
            Die(dirX);
        }
    }

    void Die(float dirX)
    {
        alive = false;
        deathT = 0f;
        dieDir = dirX;
        hpRoot.gameObject.SetActive(false);
        limbA = Random.Range(-120f, 120f);
        limbB = Random.Range(-120f, 120f);
        limbC = Random.Range(-90f, 90f);
        limbD = Random.Range(-90f, 90f);
    }

    void UpdateDeath(float dt)
    {
        if (deathT > 1f) return;
        deathT += dt;
        float k = Mathf.Clamp01(deathT / 0.45f);
        rig.localRotation = Quaternion.Euler(0f, 0f, -85f * dieDir * k);
        rig.localPosition = new Vector3(dieDir * 0.6f * k, Mathf.Sin(k * Mathf.PI) * 0.6f, 0f);
        shoulderBack.localRotation = restShBack * Quaternion.Euler(0f, 0f, limbA * k);
        shoulderFront.localRotation = restShFront * Quaternion.Euler(0f, 0f, limbB * k);
        hipNear.localRotation = restHipNear * Quaternion.Euler(0f, 0f, limbC * k);
        hipFar.localRotation = restHipFar * Quaternion.Euler(0f, 0f, limbD * k);
    }

    void SetTint(Color c)
    {
        tinted = c != Color.white;
        for (int i = 0; i < parts.Length; i++)
        {
            if (parts[i] != null) parts[i].color = c;
        }
    }
}
