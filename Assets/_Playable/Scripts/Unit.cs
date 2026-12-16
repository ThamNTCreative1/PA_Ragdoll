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

    [HideInInspector] public bool morphed;    // đã tiêm serum -> quái, đánh tay không
    SpriteRenderer[] parts;
    SpriteRenderer morph;                     // sprite nguyên khối (quái full / dạng biến hình)
    Quaternion morphRest = Quaternion.identity;
    float morphDmg;
    float morphCd = 0.6f;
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
    [HideInInspector] public AttackStyle style;
    Color styleColor = Color.white;
    float stunT;           // đang bị tóm / quấn tơ: đứng yên, vùng vẫy
    float hover;           // độ cao bay (Noctis)
    const float LungeDur = 0.32f;
    float lungeT = 9f;
    float lungeDmg;
    Vector3 lungeFrom;
    WeaponDef morphDef;   // != null: đang trong hoạt cảnh biến hình
    float morphT;
    float morphDur = 1.2f;

    public bool Morphing { get { return morphDef != null; } }
    public float MorphK { get { return Mathf.Clamp01(morphT / morphDur); } }
    // Nhịp sáng 0..1, đập nhanh dần về cuối.
    public float MorphPulse { get { return 0.5f + 0.5f * Mathf.Sin(morphT * Mathf.Lerp(8f, 30f, MorphK)); } }

    public float Height { get { return height; } }
    public Vector3 Chest { get { return transform.position + new Vector3(0f, height * 0.55f + hover, 0f); } }

    void Awake()
    {
        Init();
    }

    // Gọi được nhiều lần (Setup có thể chạy trước Awake nếu object lưu ở trạng thái tắt).
    void Init()
    {
        if (morph != null) return;
        var mg = new GameObject("Morph");
        mg.transform.SetParent(rig, false);
        morph = mg.AddComponent<SpriteRenderer>();
        morph.enabled = false;
        parts = new SpriteRenderer[] { head, extra, body, armBack, armFront, legNear, legFar, weapon, morph };
    }

    // Hiện 1 sprite nguyên khối cao h (đơn vị world), ẩn các mảnh rig.
    // p != null: dùng dáng nướng từ prefab (vị trí/xoay/scale/lật/sorting), hpY = độ cao thanh máu.
    void ShowFull(Sprite s, float h, PartPose p, float hpY)
    {
        for (int i = 0; i < parts.Length - 1; i++) parts[i].enabled = false;
        morph.enabled = true;
        float inv = 1f / baseScale;
        if (p != null && p.sprite != null)
        {
            morph.sprite = p.sprite;
            morph.flipX = p.flipX;
            morph.flipY = p.flipY;
            morph.sortingOrder = orderBase + p.order;
            morph.transform.localPosition = p.pos * inv;
            morph.transform.localScale = p.scale * inv;
            morphRest = p.rot;
            h = hpY - 0.3f;
        }
        else
        {
            morph.sprite = s;
            morph.flipX = false;
            morph.flipY = false;
            morph.sortingOrder = orderBase + 5;
            Bounds b = s.bounds;
            float k = h / b.size.y * inv;
            morph.transform.localScale = new Vector3(k, k, 1f);
            morph.transform.localPosition = new Vector3(-b.center.x * k, -b.min.y * k, 0f);
            morphRest = Quaternion.identity;
        }
        morph.transform.localRotation = morphRest;
        height = h;
        hpRoot.localPosition = new Vector3(0f, h + 0.3f, 0f);
    }

    void HideFull()
    {
        morphed = false;
        morph.enabled = false;
        for (int i = 0; i < parts.Length - 2; i++) parts[i].enabled = true;
    }

    // Bắt đầu hoạt cảnh biến hình; hết dur giây mới đổi thành quái (gọi Morph) và báo GameFlow.
    public void BeginMorph(WeaponDef w, float dur)
    {
        morphDef = w;
        morphT = 0f;
        morphDur = Mathf.Max(0.05f, dur);
        morphed = true; // chặn tiêm / đưa vũ khí thêm lần nữa trong lúc biến hình
        weaponDef = null;
        weapon.enabled = false;
        dropT = 9f;
        hpRoot.gameObject.SetActive(false);
    }

    // Nhấc khỏi đất, rung mạnh dần, phồng nhẹ và sáng nhấp nháy theo màu serum.
    void TickMorph(float dt)
    {
        morphT += dt;
        float k = MorphK;
        if (k >= 1f)
        {
            WeaponDef w = morphDef;
            morphDef = null;
            rig.localPosition = Vector3.zero;
            SetTint(Color.white);
            hpRoot.gameObject.SetActive(true);
            Morph(w);
            rig.localScale = new Vector3(0f, 0f, 1f); // frame này chưa hiện quái, frame sau nảy lên từ spawnT
            if (flow != null) flow.OnMorphDone(this, w);
            return;
        }
        float rise = Mathf.SmoothStep(0f, 0.5f, Mathf.Clamp01(morphT / (morphDur * 0.4f)));
        Vector2 shake = Random.insideUnitCircle * Mathf.Lerp(0.015f, 0.12f, k * k);
        rig.localPosition += new Vector3(shake.x, rise + shake.y, 0f);
        float swell = 1f + 0.12f * k * k;
        rig.localScale = new Vector3(rig.localScale.x * swell, rig.localScale.y * swell, 1f);
        Color bright = Color.Lerp(morphDef.morphColor, Color.white, 0.3f);
        SetTint(Color.Lerp(Color.white, bright, MorphPulse * Mathf.Lerp(0.35f, 0.85f, k)));
    }

    // Ống tiêm: biến thành quái, bỏ vũ khí, máu tăng, đi sang phe địch đánh tay không.
    public void Morph(WeaponDef w)
    {
        weaponDef = null;
        weapon.enabled = false;
        dropT = 9f;
        if (w.morphRig != null && w.morphRig.valid)
        {
            HideFull();
            ApplyPose(w.morphRig); // thay sprite + dáng toàn bộ rig, tay chân vẫn anim như thường
        }
        else ShowFull(w.morphSprite, w.morphHeight, w.morphPose, w.morphHpY);
        morphed = true;
        morphDmg = w.damage;
        morphCd = w.cooldown;
        maxHp = maxHp * w.morphHp;
        hp = maxHp;
        RefreshHp();
        SetStyle(w.morphStyle, w.morphStyleColor, 1.4f);
        speed = speed * 1.1f;
        spawnT = 0f; // nảy scale như lúc xuất hiện
    }

    void SetStyle(AttackStyle s, Color c, float plainRange)
    {
        style = s;
        styleColor = c;
        myRange = s == AttackStyle.None ? plainRange : PowerFx.Range(s);
    }

    bool UsesStyle { get { return style != AttackStyle.None && weaponDef == null && flow != null && flow.Power != null; } }

    public void Stun(float s)
    {
        if (!stationary) stunT = Mathf.Max(stunT, s);
    }

    // Bị kéo dần về toạ độ x (cánh tay tóm); TOP trên bục không bị kéo.
    public void Pull(float x, float step)
    {
        if (stationary) return;
        Vector3 p = transform.position;
        p.x = Mathf.Clamp(Mathf.MoveTowards(p.x, x, step), -8.5f, 8.5f);
        transform.position = p;
    }

    // Sát thương theo thời gian (lửa, nọc): không giật lùi.
    public void TakeDot(float dmg, float dirX)
    {
        if (!alive) return;
        hp -= dmg;
        flashT = 0.08f;
        RefreshHp();
        if (hp > 0f) return;
        flow.PlaySfx(flow.deathClip);
        Die(dirX);
    }

    public void Setup(UnitDef d, int teamId, Vector3 pos)
    {
        team = teamId;
        facing = team == 0 ? 1f : -1f;
        speed = d.speed;
        morphDef = null;
        Init();
        HideFull();
        // Runtime chỉ dùng pose đã nướng (dữ liệu thuần trong scene), không đọc prefab asset.
        if (d.full != null)
        {
            baseScale = 1f;
            ShowFull(d.full, d.height, d.fullPose, d.fullHpY);
        }
        else if (d.pose != null && d.pose.valid) ApplyPose(d.pose);
        else AutoLayout(d);

        maxHp = d.hp;
        dmgMul = 1f;
        hpFillRenderer.color = team == 0 ? new Color(0.3f, 1f, 0.35f) : new Color(1f, 0.3f, 0.25f);
        weaponDef = null;
        weapon.enabled = false;
        SetStyle(d.style, d.styleColor, 1.2f);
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
        stunT = 0f;
        hover = 0f;
        lungeT = 9f;
        attackT = 9f;
        cooldownT = 0f;
        hpRoot.localPosition = new Vector3(0f, height + 0.3f, 0f);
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
        if (stunT > 0f) stunT -= dt;
        else if (lungeT < LungeDur) TickLunge(dt);
        else if (flow != null && flow.battle) Think(dt);
        Animate(dt);
        if (morphDef != null) TickMorph(dt);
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

    void CastStyle()
    {
        float cd = PowerFx.Cooldown(style);
        cooldownT = cd * Random.Range(0.85f, 1.15f);
        attackT = 0f;
        float dps = morphed ? morphDmg / morphCd : 20f;
        float dmg = dps * cd * dmgMul * Random.Range(0.7f, 1.3f);
        if (style == AttackStyle.Lunge)
        {
            lungeT = 0f;
            lungeFrom = transform.position;
            lungeDmg = dmg;
            meleeTarget = target;
            flow.PlaySfxGated(flow.punchClip);
        }
        else if (style == AttackStyle.Claw || style == AttackStyle.Zombie)
        {
            pendingMelee = dmg;
            meleeTarget = target;
            flow.PlaySfxGated(flow.punchClip);
        }
        else flow.Power.Cast(this, target, style, dmg, styleColor);
    }

    // Nhảy vòng cung tới sát mục tiêu rồi cắn.
    void TickLunge(float dt)
    {
        lungeT += dt;
        if (meleeTarget == null) { lungeT = 9f; return; }
        float tx = meleeTarget.transform.position.x;
        float side = tx >= lungeFrom.x ? 1f : -1f;
        facing = side;
        // Miệng ở xa thân -> dừng cách mục tiêu một đoạn; không bao giờ lùi lại.
        float stop = side > 0f ? Mathf.Max(lungeFrom.x, tx - 1.5f) : Mathf.Min(lungeFrom.x, tx + 1.5f);
        Vector3 p = transform.position;
        p.x = Mathf.Clamp(Mathf.Lerp(lungeFrom.x, stop, Mathf.Clamp01(lungeT / LungeDur)), -8.5f, 8.5f);
        transform.position = p;
        if (lungeT < LungeDur) return;
        lungeT = 9f;
        if (!flow.battle || !meleeTarget.alive) return;
        flow.Power.Bite(this, meleeTarget, styleColor, true);
        meleeTarget.TakeHit(lungeDmg, facing);
    }

    // Góc tay + độ nghiêng thân khi ra chiêu; góc dương = vung về phía trước mặt.
    void StylePose(float sw, out float front, out float back, out float tilt)
    {
        float idle = Mathf.Sin(t * 3f) * 4f;
        // Tay vẩy luân phiên ra ngoài (không chụm vào giữa người).
        front = walking ? (sw > 0f ? sw * 0.8f : sw * 0.15f) : 5f + idle;
        back = walking ? (sw < 0f ? sw * 0.8f : sw * 0.15f) : -5f - idle;
        tilt = 0f;
        if (style == AttackStyle.Lunge)
        {
            // 4 chân: hai "tay" là chân trước, chỉ bước khi đi.
            front = walking ? sw * 0.8f : 0f;
            back = walking ? -sw * 0.8f : 0f;
            if (lungeT < LungeDur) { float k = Mathf.Sin(lungeT / LungeDur * Mathf.PI); front = 50f * k; back = 40f * k; tilt = 14f * k; }
            else if (attackT < 0.5f) tilt = -10f * Mathf.Sin(Mathf.Clamp01((attackT - LungeDur) / 0.18f) * Mathf.PI);
        }
        else if (style == AttackStyle.Claw)
        {
            if (attackT < 0.32f) { front = Mathf.Lerp(150f, -15f, attackT / 0.2f); back = Mathf.Lerp(110f, 0f, attackT / 0.32f); tilt = -8f; }
        }
        else if (style == AttackStyle.Zombie)
        {
            // Zombie giơ hai tay về phía trước khi đuổi, bổ xuống khi đánh.
            if (walking) { front = 80f + sw * 0.3f; back = 72f - sw * 0.3f; tilt = -5f; }
            if (attackT < 0.3f) { front = Mathf.Lerp(130f, 20f, attackT / 0.2f); back = Mathf.Lerp(120f, 15f, attackT / 0.25f); tilt = -12f; }
        }
        else if (style == AttackStyle.Grab || style == AttackStyle.GrabGold)
        {
            if (attackT < 0.7f) { float k = Mathf.Clamp01(attackT / 0.1f) * Mathf.Clamp01((0.7f - attackT) / 0.15f); front = 85f * k; back = 60f * k; tilt = -5f * k; }
        }
        else if (style == AttackStyle.Ignite)
        {
            if (attackT < 0.35f) { float k = Mathf.Sin(attackT / 0.35f * Mathf.PI); front = 95f * k; back = 75f * k; tilt = -10f * k; }
        }
        else if (attackT < 0.4f)
        {
            // Sét / tơ / thét: dang hai tay sang hai bên.
            float k = Mathf.Sin(attackT / 0.4f * Mathf.PI);
            front = 95f * k;
            back = -95f * k;
            tilt = 6f * k;
        }
    }

    void Attack()
    {
        if (UsesStyle)
        {
            CastStyle();
            return;
        }
        cooldownT = (weaponDef != null ? weaponDef.cooldown : morphed ? morphCd : 0.7f) * Random.Range(0.85f, 1.15f);
        attackT = 0f;
        float baseDmg = weaponDef != null ? weaponDef.damage : morphed ? morphDmg : (team == 1 ? 14f : 7f);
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
            {
                if (UsesStyle && style == AttackStyle.Claw) flow.Power.Claw(this, meleeTarget, styleColor);
                else if (UsesStyle && style == AttackStyle.Zombie) flow.Power.Bite(this, meleeTarget, styleColor, false);
                meleeTarget.TakeHit(pendingMelee, facing);
            }
            pendingMelee = 0f;
        }

        float bob = walking ? Mathf.Abs(Mathf.Sin(t * 12f)) * 0.08f : Mathf.Sin(t * 3f) * 0.02f;
        if (morph.enabled)
        {
            // Nguyên khối: lắc khi đi, lao tới khi đánh.
            float lunge = attackT < 0.25f ? Mathf.Sin(attackT / 0.25f * Mathf.PI) : 0f;
            rig.localPosition = new Vector3(lunge * 0.35f * facing, bob, 0f);
            float tilt = (walking ? Mathf.Sin(t * 12f) * 5f : 0f) - lunge * 12f;
            morph.transform.localRotation = morphRest * Quaternion.Euler(0f, 0f, tilt);
            return;
        }
        rig.localPosition = new Vector3(0f, bob, 0f);
        float sw = walking ? Mathf.Sin(t * 12f) * 28f : 0f;
        // Góc anim cộng thêm vào dáng gốc của prefab.
        float legN = sw, legF = -sw;
        if (style != AttackStyle.Lunge && hipNear.localPosition.x - hipFar.localPosition.x > 0.1f)
        {
            // Dáng chính diện, hai hông tách nhau: bước luân phiên từng chân ra ngoài, không bắt chéo.
            legN = sw > 0f ? sw * 0.8f : sw * 0.12f;
            legF = sw < 0f ? sw * 0.8f : sw * 0.12f;
        }
        hipNear.localRotation = restHipNear * Quaternion.Euler(0f, 0f, legN);
        hipFar.localRotation = restHipFar * Quaternion.Euler(0f, 0f, legF);
        shoulderBack.localRotation = restShBack * Quaternion.Euler(0f, 0f, walking ? -sw * 0.8f : Mathf.Sin(t * 3f) * 4f);

        if (UsesStyle)
        {
            float f, b, tilt;
            StylePose(sw, out f, out b, out tilt);
            float lift = 0f;
            if (style == AttackStyle.Screech)
            {
                // Dơi bay: nhấc khỏi đất khi vào trận, chân thõng, tay vỗ nhẹ.
                hover = Mathf.MoveTowards(hover, flow.battle ? 0.6f + Mathf.Sin(t * 4f) * 0.12f : 0f, 2f * dt);
                hpRoot.localPosition = new Vector3(0f, height + 0.3f + hover, 0f);
                if (hover > 0.2f)
                {
                    float dangle = Mathf.Sin(t * 4f) * 7f;
                    hipNear.localRotation = restHipNear * Quaternion.Euler(0f, 0f, dangle);
                    hipFar.localRotation = restHipFar * Quaternion.Euler(0f, 0f, dangle * 0.6f);
                    if (attackT >= 0.4f) { f = 22f + Mathf.Sin(t * 15f) * 14f; b = -f; }
                }
                lift = hover - bob;
            }
            if (lungeT < LungeDur) lift += Mathf.Sin(lungeT / LungeDur * Mathf.PI) * 0.9f;
            Vector2 fight = stunT > 0f ? Random.insideUnitCircle * 0.05f : Vector2.zero;
            rig.localPosition += new Vector3(fight.x, lift + fight.y, 0f);
            rig.localRotation = Quaternion.Euler(0f, 0f, tilt * facing);
            shoulderFront.localRotation = restShFront * Quaternion.Euler(0f, 0f, f);
            shoulderBack.localRotation = restShBack * Quaternion.Euler(0f, 0f, b);
            return;
        }
        rig.localRotation = Quaternion.identity;
        if (stunT > 0f) rig.localPosition += new Vector3(Random.Range(-0.05f, 0.05f), Random.Range(0f, 0.05f), 0f);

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
