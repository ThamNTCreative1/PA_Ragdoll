using UnityEngine;

public class RagdollGravity : MonoBehaviour
{
    private Rigidbody2D body;
    private float activeScale;

    public static void Track(Rigidbody2D target)
    {
        var gravity = target.gameObject.AddComponent<RagdollGravity>();
        gravity.body = target;
        gravity.activeScale = target.gravityScale;
        if (!target.gameObject.activeInHierarchy) target.gravityScale = 0f;
    }

    private void OnEnable()
    {
        if (body) body.gravityScale = activeScale;
    }

    private void OnDisable()
    {
        if (!body) return;
        activeScale = body.gravityScale;
        body.gravityScale = 0f;
    }
}
