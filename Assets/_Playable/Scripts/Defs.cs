using UnityEngine;

[System.Serializable]
public class UnitDef
{
    public string name;
    public Unit template;   // prefab nhân vật (chỉ editor dùng để nướng pose; runtime KHÔNG đọc - Luna không resolve ref trong prefab asset)
    public UnitPose pose;   // dáng đã nướng từ prefab lúc Build SCP Scene
    public Sprite icon;
    public Sprite head;
    public Sprite extra;
    public Sprite body;
    public Sprite arm;
    public Sprite legNear;
    public Sprite legFar;
    public Sprite full;     // != null: quái nguyên khối (1 sprite), bỏ qua rig từng mảnh
    public PartPose fullPose; // dáng nướng từ prefab nguyên khối (null = tự canh theo height)
    public float fullHpY;
    public float height = 2.4f;
    public float hp = 180f;
    public float speed = 2.4f;
    public AttackStyle style;                 // kiểu đánh khi không cầm vũ khí
    public Color styleColor = Color.white;
}

[System.Serializable]
public class PartPose
{
    public Vector3 pos;
    public Quaternion rot = Quaternion.identity;
    public Vector3 scale = Vector3.one;
    public Sprite sprite;
    public bool flipX;
    public bool flipY;
    public int order;
    public bool active = true;
}

[System.Serializable]
public class UnitPose
{
    public bool valid;
    public float rigScale = 1f;
    public PartPose hipNear, hipFar, shoulderBack, shoulderFront, hand, hpRoot;
    public PartPose head, extra, body, armBack, armFront, legNear, legFar;
    public int weaponOrder;
}

[System.Serializable]
public class WeaponDef
{
    public string name;
    public Sprite sprite;
    public bool ranged = true;
    public float damage = 10f;
    public float cooldown = 0.5f;
    public float range = 6f;
    public float length = 1f;
    public float angle = 0f;
    public float grip = 0f;
    public float muzzleY = 0.32f;   // độ cao đầu nòng so với tâm sprite (tỉ lệ chiều cao sprite)
    public float bulletSpeed = 16f;
    public Color bulletColor = Color.yellow;
    public float bulletSize = 0.12f;
    public bool isNew;
    public AudioClip sfx;
    public Sprite icon;          // ảnh ô chọn (null = dùng sprite)
    public Sprite morphSprite;   // != null: ống tiêm - thả vào người -> biến hình thành quái này, đánh tay không
    public float morphHeight = 3.2f;
    public UnitPose morphRig;    // dáng rig từng mảnh (đầu/thân/tay/chân) nướng từ prefab Morph_*; valid -> dùng thay morphSprite
    public PartPose morphPose;   // dáng nướng từ prefab biến hình (null = tự canh theo morphHeight)
    public float morphHpY;
    public float morphHp = 2f;   // nhân máu tối đa khi biến hình
    public Color morphColor = Color.white;
    public AttackStyle morphStyle;            // kiểu đánh sau khi biến hình
    public Color morphStyleColor = Color.white;
}
