using UnityEngine;

// SCP-049's coat: the two pieces below the belt lag behind the body and swing with the legs.
public class CoatSway : MonoBehaviour
{
    [SerializeField] private MonsterMovement monster;
    [SerializeField] private Rigidbody2D body;
    [SerializeField] private Rigidbody2D nearThigh;
    [SerializeField] private Rigidbody2D farThigh;
    [SerializeField] private SpriteRenderer art;
    [SerializeField] private Transform skirt;
    [SerializeField] private Transform hem;
    [SerializeField] private float maxSkirt = 30f;
    [SerializeField] private float maxHem = 20f;

    private float hang;
    private float hangSpeed;
    private float sweep;
    private float sweepSpeed;

    private void LateUpdate()
    {
        float side = art.flipX ? -1f : 1f;
        float lean = Mathf.DeltaAngle(0f, body.rotation) * side;
        float legs = 0.5f * (Mathf.DeltaAngle(0f, nearThigh.rotation) + Mathf.DeltaAngle(0f, farThigh.rotation)) * side;
        float drift = Mathf.Clamp(body.linearVelocity.x * side, -6f, 6f);
        float wantHang = 0.2f * lean + 0.35f * Mathf.Clamp(legs, -60f, 60f) - 1.6f * drift;
        float wantSweep = 0.25f * Mathf.Clamp(legs, -50f, 50f) - 0.12f * lean - 1.2f * drift;
        if (!monster.enabled) // dead: the coat just lies along the body
        {
            wantHang = 0.85f * lean;
            wantSweep = 0f;
        }
        wantHang = hang + Mathf.DeltaAngle(hang, wantHang);
        float dt = Mathf.Min(Time.deltaTime, 0.1f);
        Spring(dt, ref hang, ref hangSpeed, wantHang, 15f, 0.5f);
        Spring(dt, ref sweep, ref sweepSpeed, wantSweep - 0.25f * Mathf.Clamp(hang - wantHang, -40f, 40f), 12f, 0.42f);
        float skirtAngle = Mathf.Clamp(Mathf.DeltaAngle(lean, hang), -maxSkirt, maxSkirt);
        float hemAngle = Mathf.Clamp(sweep, -maxHem, maxHem);
        skirt.localRotation = Quaternion.Euler(0f, 0f, skirtAngle * side);
        hem.localRotation = Quaternion.Euler(0f, 0f, hemAngle * side);
    }

    private static void Spring(float dt, ref float value, ref float speed, float goal, float rate, float damping)
    {
        int steps = Mathf.Max(1, Mathf.CeilToInt(dt / 0.01f));
        float step = dt / steps;
        for (int i = 0; i < steps; i++)
        {
            speed += ((goal - value) * rate * rate - 2f * damping * rate * speed) * step;
            value += speed * step;
        }
    }
}
