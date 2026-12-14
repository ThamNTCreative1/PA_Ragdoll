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
    public float height = 2.4f;
    public float hp = 180f;
    public float speed = 2.4f;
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
}
