using UnityEngine;

// Plays the attack of the source game: joint angles sampled 50 times per second, looking to the right.
// The parts stay dynamic (they are steered by velocity), so bullets still hit them.
public class MonsterAttack : MonoBehaviour
{
    [SerializeField] private float cooldown = 0.7f;
    [SerializeField] private float blendIn = 0.12f;
    [SerializeField] private float framesPerSecond = 50f;
    [HideInInspector, SerializeField] private float[] frames;
    [Header("Art that only turns")]
    [SerializeField] private Transform nearFingers;
    [SerializeField] private Transform farFingers;
    [SerializeField] private Transform jaw;
    [SerializeField] private float jawDrop;
    [SerializeField] private float jawTurn;

    // Body x, body y, body, head, jaw, near arm (upper, lower, hand, fingers), far arm, near leg (upper, lower, foot), far leg.
    private const int Channels = 19;

    private float time;
    private float waiting;
    private float facing;
    private float size;
    private float strength;
    private float frame;
    private Vector2 origin;
    private Vector3 jawRest;

    public bool Playing { get; private set; }

    public bool Ready(float dt)
    {
        waiting -= dt;
        return waiting <= 0f;
    }

    public void Begin(MonsterMovement monster, float groundY, float side, float scale)
    {
        Playing = true;
        time = 0f;
        facing = side;
        size = scale;
        origin = new Vector2(monster.Body.position.x - frames[0] * side * scale, groundY);
        if (jaw) jawRest = jaw.localPosition;
    }

    public void Step(MonsterMovement monster, float dt)
    {
        time += dt;
        int count = frames.Length / Channels;
        frame = Mathf.Min(time * framesPerSecond, count - 1);
        strength = Mathf.Clamp01(time / blendIn);

        Vector2 bodyAt = origin + new Vector2(Value(0) * facing, Value(1)) * size;
        float bodyAngle = Value(2) * facing;
        Move(monster.Body, bodyAt, bodyAngle, dt);
        Vector2 at;
        Follow(monster.Head, monster.Neck, bodyAt, bodyAngle, Value(3) * facing, dt, out at);
        Limb(monster.NearArm, 5, bodyAt, bodyAngle, dt);
        Limb(monster.FarArm, 9, bodyAt, bodyAngle, dt);
        Limb(monster.NearLeg, 13, bodyAt, bodyAngle, dt);
        Limb(monster.FarLeg, 16, bodyAt, bodyAngle, dt);

        Turn(nearFingers, Value(8) - Value(7));
        Turn(farFingers, Value(12) - Value(11));
        PoseJaw(Value(4));
        if (frame >= count - 1) End();
    }

    public void End()
    {
        if (!Playing) return;
        Playing = false;
        waiting = cooldown;
        Turn(nearFingers, 0f);
        Turn(farFingers, 0f);
        PoseJaw(0f);
    }

    private void Limb(MonsterLimb limb, int channel, [Bridge.Ref] Vector2 bodyAt, float bodyAngle, float dt)
    {
        float upper = Value(channel) * facing;
        float lower = Value(channel + 1) * facing;
        float end = Value(channel + 2) * facing;
        Vector2 at;
        Follow(limb.UpperRb, limb.Upper, bodyAt, bodyAngle, upper, dt, out at);
        Follow(limb.LowerRb, limb.Lower, at, upper, lower, dt, out at);
        Follow(limb.EndRb, limb.End, at, lower, end, dt, out at);
    }

    private void Follow(Rigidbody2D part, HingeJoint2D joint, [Bridge.Ref] Vector2 parentAt, float parentAngle, float angle, float dt, out Vector2 at)
    {
        at = parentAt + Rotate(joint.connectedAnchor * size, parentAngle) - Rotate(joint.anchor * size, angle);
        Move(part, at, angle, dt);
    }

    private void Move(Rigidbody2D part, [Bridge.Ref] Vector2 at, float angle, float dt)
    {
        part.linearVelocity = (at - part.position) * (strength / dt);
        part.angularVelocity = Mathf.DeltaAngle(part.rotation, angle) * strength / dt;
    }

    private float Value(int channel)
    {
        int index = (int)frame;
        int next = Mathf.Min(index + 1, frames.Length / Channels - 1);
        return Mathf.Lerp(frames[index * Channels + channel], frames[next * Channels + channel], frame - index);
    }

    private void Turn(Transform art, float angle)
    {
        if (art) art.localRotation = Quaternion.Euler(0f, 0f, angle * facing);
    }

    private void PoseJaw(float open)
    {
        if (!jaw) return;
        jaw.localPosition = jawRest + new Vector3(0f, -jawDrop * open, 0f);
        jaw.localRotation = Quaternion.Euler(0f, 0f, -jawTurn * open * facing);
    }

    private static Vector2 Rotate([Bridge.Ref] Vector2 v, float degrees)
    {
        float cos = Mathf.Cos(degrees * Mathf.Deg2Rad);
        float sin = Mathf.Sin(degrees * Mathf.Deg2Rad);
        return new Vector2(v.x * cos - v.y * sin, v.x * sin + v.y * cos);
    }
}
