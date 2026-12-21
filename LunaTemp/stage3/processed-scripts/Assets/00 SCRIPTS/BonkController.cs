using UnityEngine;

public class BonkController : MonoBehaviour
{
    [SerializeField] private string target;
    [SerializeField] private int maxBonk;
    [SerializeField] private AudioClip hitSound;
    [SerializeField] private BoxCollider2D sawBlade;
    private int count;
    void OnCollisionEnter2D(Collision2D collision)
    {
        if (!isActiveAndEnabled || !collision.gameObject.CompareTag(target)) return;
        if (sawBlade && collision.rigidbody)
        {
            Vector2 blade = sawBlade.transform.TransformPoint(sawBlade.offset);
            Vector2 away = (Vector2)collision.transform.position - blade;
            Vector2 impulse = (away.normalized + Vector2.up * .3f) * Mathf.Clamp(collision.relativeVelocity.magnitude * .18f, .55f, 3f);
            collision.rigidbody.AddForceAtPosition(impulse, blade, ForceMode2D.Impulse);
        }
        AudioController.Ins.PlaySFX(hitSound);
        count++;
        if (count == maxBonk)
        {
            GameController.Ins.KillMonster();
        }
        VFXController.Ins.SpawnVFX(collision.transform.position);
    }

}
