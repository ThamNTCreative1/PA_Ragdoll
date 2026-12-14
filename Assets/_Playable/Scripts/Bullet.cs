using UnityEngine;

public class Bullet : MonoBehaviour
{
    public SpriteRenderer sr;

    Unit target;
    float dmg;
    float speed;
    float life;
    Vector3 dir;

    public void Fire(Unit tgt, Vector3 from, float d, WeaponDef w)
    {
        target = tgt;
        dmg = d;
        speed = w.bulletSpeed;
        life = 1.5f;
        transform.position = from;
        sr.color = w.bulletColor;
        transform.localScale = new Vector3(w.bulletSize * 2.5f, w.bulletSize, 1f);
        dir = (tgt.Chest - from).normalized;
        gameObject.SetActive(true);
        Orient();
    }

    void Orient()
    {
        transform.rotation = Quaternion.Euler(0f, 0f, Mathf.Atan2(dir.y, dir.x) * Mathf.Rad2Deg);
    }

    void Update()
    {
        float dt = Time.deltaTime;
        life -= dt;
        if (target != null && target.alive)
        {
            Vector3 to = target.Chest - transform.position;
            if (to.magnitude < speed * dt + 0.25f)
            {
                target.TakeHit(dmg, dir.x >= 0f ? 1f : -1f);
                gameObject.SetActive(false);
                return;
            }
            dir = to.normalized;
            Orient();
        }
        transform.position += dir * speed * dt;
        if (life <= 0f) gameObject.SetActive(false);
    }
}
