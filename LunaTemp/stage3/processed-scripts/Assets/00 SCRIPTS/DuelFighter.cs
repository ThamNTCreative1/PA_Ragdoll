using UnityEngine;
using UnityEngine.UI;

public class DuelFighter : MonoBehaviour
{
    public const int Body = 0, Head = 1, Arm = 2, Leg = 4;
    [SerializeField] private Rigidbody2D[] parts;
    [SerializeField] private RectTransform[] artwork;
    [SerializeField] private RectTransform[] afterimages;
    [SerializeField, Min(.01f)] private float trailInterval = .032f;
    [SerializeField, Min(0)] private float trailMinSpeed = 1.65f;
    private float trailTime;
    private Vector2[] lastPosition;
    private float[] lastAngle;
    [SerializeField] private float facing;
    [SerializeField] private float pullStrength = 180f;
    [SerializeField] private HingeJoint2D[] joints;
    [SerializeField] private BoxCollider2D[] shapes;
    private const float StandingY = -.17f;
    private int grabbed = -1;
    private Vector2 target;
    private Vector2[] pausedVelocity;
    private float[] pausedSpin;
    private bool paused;

    public void ApplySkin(Sprite[] sprites)
    {
        // Body, head, left/right arms, left/right legs, in physics rig order.
        for (int i = 0; i < artwork.Length; i++)
        {
            Sprite sprite = sprites[i];
            artwork[i].GetComponent<Image>().sprite = sprite;
            artwork[i].sizeDelta = sprite.rect.size * 1.2f;
            for (int j = i; j < afterimages.Length; j += artwork.Length)
            {
                afterimages[j].GetComponent<Image>().sprite = sprite;
                afterimages[j].sizeDelta = artwork[i].sizeDelta;
            }
        }
    }

    public Vector2 Position(int index) { return parts[index].position; }
    public Vector2 FocusPosition()
    {
        if (parts[Body].gameObject.activeSelf) return Position(Body);
        Vector2 center = Vector2.zero;
        int count = 0;
        for (int i = Head; i < parts.Length; i++)
        {
            if (!parts[i].gameObject.activeSelf) continue;
            center += Position(i);
            count++;
        }
        return count > 0 ? center / count : (Vector2)parts[Body].transform.position;
    }

    // Every hinge is on a limb or the head, with the torso at its other end.
    public void BreakPart(int index)
    {
        for (int i = index; i < afterimages.Length; i += parts.Length)
            afterimages[i].gameObject.SetActive(false);
        for (int i = 0; i < joints.Length; i++)
            if (index == Body || i + 1 == index) joints[i].enabled = false;
        parts[index].gameObject.SetActive(false);
        artwork[index].gameObject.SetActive(false);
    }

    public RectTransform Artwork(int index) { return artwork[index]; }
    // Luna reports a local sprite rect even for sub-images of the SPS atlas.
    public static Rect AtlasRect(Sprite sprite)
    {
        Rect rect = sprite.rect;
        Vector2[] uv = sprite.uv;
        float left = 1, bottom = 1;
        foreach (Vector2 point in uv)
        {
            left = Mathf.Min(left, point.x);
            bottom = Mathf.Min(bottom, point.y);
        }
        rect.x = Mathf.RoundToInt(left * sprite.texture.width);
        rect.y = Mathf.RoundToInt(bottom * sprite.texture.height);
        return rect;
    }
    public Vector2 ContactPoint { get; private set; }

    public int Contact(int limb, DuelFighter other, int first, int end)
    {
        Vector2 center = Position(limb);
        Vector2 tip = center + Rotate(Vector2.down * (shapes[limb].size.y * .5f), parts[limb].rotation);
        for (int i = first; i < end; i++)
        {
            Rigidbody2D part = other.parts[i];
            Vector2 half = other.shapes[i].size * .5f;
            for (int sample = 0; sample <= 2; sample++)
            {
                Vector2 point = Vector2.Lerp(center, tip, sample * .5f);
                Vector2 local = Rotate(point - part.position, -part.rotation);
                if (Mathf.Abs(local.x) < half.x + .14f && Mathf.Abs(local.y) < half.y + .14f)
                {
                    local.x = Mathf.Clamp(local.x, -half.x, half.x);
                    local.y = Mathf.Clamp(local.y, -half.y, half.y);
                    ContactPoint = part.position + Rotate(local, part.rotation);
                    return i;
                }
            }
        }
        return -1;
    }

    public void ResetRig(bool active)
    {
        foreach (RectTransform ghost in afterimages) ghost.gameObject.SetActive(false);
        trailTime = 0;
        if (lastPosition == null)
        {
            lastPosition = new Vector2[parts.Length];
            lastAngle = new float[parts.Length];
            pausedVelocity = new Vector2[parts.Length];
            pausedSpin = new float[parts.Length];
        }
        parts[0].transform.parent.gameObject.SetActive(active);
        gameObject.SetActive(active);
        grabbed = -1;
        if (!active) return;
        foreach (Rigidbody2D piece in parts) piece.gameObject.SetActive(true);
        Freeze(false);
        SetWideStance(false);
        Vector2 torso = new Vector2(-1.05f * facing, StandingY);
        for (int i = 0; i < parts.Length; i++)
        {
            Rigidbody2D part = parts[i];
            artwork[i].gameObject.SetActive(true);
            part.position = AtJoint(i, torso, 0);
            part.rotation = 0;
            lastPosition[i] = part.position;
            lastAngle[i] = 0;
            part.linearVelocity = Vector2.zero;
            part.angularVelocity = 0;
        }
        foreach (HingeJoint2D joint in joints) joint.enabled = true;
    }

    // SPS places the origin of each limb at its hinge, Unity uses its centre.
    private Vector2 AtJoint(int index, [Bridge.Ref] Vector2 torso, float angle)
    {
        if (index == Body) return torso;
        HingeJoint2D joint = joints[index - 1];
        return torso + joint.connectedAnchor - Rotate(joint.anchor, angle);
    }

    public void SetWideStance(bool wide)
    {
        for (int i = Leg; i < parts.Length; i++)
            joints[i - 1].useLimits = !wide;
    }

    private Vector2 Rotate([Bridge.Ref] Vector2 point, float angle)
    {
        float radians = angle * Mathf.Deg2Rad;
        return new Vector2(point.x * Mathf.Cos(radians) - point.y * Mathf.Sin(radians),
            point.y * Mathf.Cos(radians) + point.x * Mathf.Sin(radians));
    }

    public int Grab([Bridge.Ref] Vector2 point, int first, int end)
    {
        float nearest = first == Leg ? .46f : first == Arm ? .34f : .16f;
        // A swipe in empty space controls the leading part shown by the guide.
        grabbed = first;
        for (int i = first; i < end; i++)
        {
            Vector2 local = Rotate(point - parts[i].position, -parts[i].rotation);
            Vector2 half = shapes[i].size * .5f;
            Vector2 grip = new Vector2(Mathf.Clamp(local.x, -half.x, half.x), Mathf.Clamp(local.y, -half.y, half.y));
            float distance = (local - grip).magnitude + .32f * Mathf.Abs(local.x);
            if (distance >= nearest) continue;
            nearest = distance;
            grabbed = i;
        }
        Freeze(false);
        parts[grabbed].gravityScale = 0;
        target = parts[grabbed].position;
        return grabbed;
    }

    public void Pull([Bridge.Ref] Vector2 point) { target = point; }
    public void Release()
    {
        if (grabbed >= 0) parts[grabbed].gravityScale = 1;
        grabbed = -1;
    }

    public void Freeze(bool frozen)
    {
        if (paused == frozen) return;
        paused = frozen;
        for (int i = 0; i < parts.Length; i++)
        {
            Rigidbody2D part = parts[i];
            if (frozen)
            {
                pausedVelocity[i] = part.linearVelocity;
                pausedSpin[i] = part.angularVelocity;
            }
            part.bodyType = frozen ? RigidbodyType2D.Kinematic : RigidbodyType2D.Dynamic;
            part.gravityScale = 1;
            part.linearVelocity = frozen ? Vector2.zero : pausedVelocity[i];
            part.angularVelocity = frozen ? 0 : pausedSpin[i];
        }
    }

    public void Crouch(float progress)
    {
        // Let both feet swing out before lowering the hips against the floor.
        float front = Mathf.DeltaAngle(0, parts[Leg].rotation) * facing;
        float back = -Mathf.DeltaAngle(0, parts[Leg + 1].rotation) * facing;
        float spread = Mathf.Clamp01(Mathf.Min(front, back) / 72f);
        float depth = Mathf.Min(progress, spread * spread);
        Support(new Vector2(1.05f, StandingY + .06f * progress - .64f * depth), 440, 84);
        Spring(Body, -7 * progress, 135, 16);
        Spring(Head, -5 * progress, 14, 1.8f);
        Spring(Arm, 26 + 47 * progress, 18, 1.65f);
        Spring(Arm + 1, 48 * progress, 9, 1.2f);
        Spring(Leg, 8 + 75 * progress, 34, 2.3f);
        Spring(Leg + 1, -5 - 78 * progress, 34, 2.3f);
    }

    public void ApplyPull()
    {
        if (grabbed < 0) return;
        Rigidbody2D part = parts[grabbed];
        Vector2 force = (target - part.position) * pullStrength - part.linearVelocity * 13f;
        part.AddForce(Vector2.ClampMagnitude(force, 185f));
        for (int i = 0; i < parts.Length; i++)
        {
            if (parts[i].linearVelocity.sqrMagnitude > 225f)
                parts[i].linearVelocity = Vector2.ClampMagnitude(parts[i].linearVelocity, 15f);
        }
    }

    public void Balance(float x, float lift, float armAngle, float legAngle)
    {
        Support(new Vector2(x, StandingY + lift), 185, 39);
        float lean = Mathf.Clamp(parts[Body].linearVelocity.x * facing * -5f, -14, 14);
        Spring(Body, lean + legAngle * .1f - armAngle * .06f, 95, 12);
        Spring(Head, lean * .35f, 14, 1.8f);
        Spring(Arm, armAngle, 17, 1.4f);
        if (lift > 0)
            Spring(Arm + 1, 130 * Mathf.Clamp01(lift / .85f), 22, 1.8f);
        Spring(Leg, legAngle, 19, 1.6f);
        Spring(Leg + 1, -5, 10, 1.1f);
    }

    private void Support([Bridge.Ref] Vector2 goal, float stiffness, float damping)
    {
        Rigidbody2D torso = parts[Body];
        Vector2 force = (goal - torso.position) * stiffness - torso.linearVelocity * damping;
        torso.AddForce(Vector2.ClampMagnitude(force, 240) + Vector2.up * 58f);
    }

    // Keep angular momentum and let impacts deflect the pose. Torque uses radians.
    private void Spring(int index, float angle, float stiffness, float damping)
    {
        Rigidbody2D part = parts[index];
        float error = Mathf.DeltaAngle(part.rotation, angle * facing);
        float torque = (stiffness * error - damping * part.angularVelocity) * Mathf.Deg2Rad;
        part.AddTorque(Mathf.Clamp(torque, -stiffness, stiffness));
    }

    public void KnockBack([Bridge.Ref] Vector2 impulse)
    {
        if (!parts[Body].gameObject.activeSelf)
        {
            // Share the impulse across the loose parts without pulling them together.
            for (int i = Head; i < parts.Length; i++)
                parts[i].AddForce(impulse * (1.55f / (parts.Length - 1)), ForceMode2D.Impulse);
            return;
        }
        parts[Body].AddForce(impulse, ForceMode2D.Impulse);
        if (parts[Head].gameObject.activeSelf) parts[Head].AddForce(impulse * .55f, ForceMode2D.Impulse);
    }

    public Rigidbody2D LivePart(int index) { return parts[index].gameObject.activeSelf ? parts[index] : null; }

    public void FallIntoPit(float side, float edge)
    {
        for (int i = 0; i < parts.Length; i++)
        {
            if (!parts[i].gameObject.activeSelf) continue;
            Rigidbody2D part = parts[i];
            float distance = side * part.position.x - edge;
            float error = side * (edge + .69f) - part.position.x;
            float horizontal = Mathf.Clamp(error * 62f - part.linearVelocity.x * 9f, -32f, 32f);
            part.AddForce(new Vector2(horizontal, distance < .22f ? 12f : -5f));
        }
    }

    private void SampleTrail(float seconds)
    {
        // History is in arena coordinates so camera zoom and panning leave no streaks.
        for (int i = afterimages.Length - 1; i >= parts.Length; i--)
        {
            RectTransform previous = afterimages[i - parts.Length];
            RectTransform ghost = afterimages[i];
            bool visible = previous.gameObject.activeSelf;
            if (ghost.gameObject.activeSelf != visible) ghost.gameObject.SetActive(visible);
            if (!visible) continue;
            ghost.anchoredPosition = previous.anchoredPosition;
            ghost.localRotation = previous.localRotation;
        }
        for (int i = 0; i < parts.Length; i++)
        {
            if (!parts[i].gameObject.activeSelf) continue;
            Vector2 position = parts[i].position;
            float angle = parts[i].rotation;
            float turn = Mathf.Abs(Mathf.DeltaAngle(lastAngle[i], angle)) * Mathf.Deg2Rad;
            float travel = (position - lastPosition[i]).magnitude + turn * shapes[i].size.y * .5f;
            bool moving = travel > trailMinSpeed * seconds;
            RectTransform ghost = afterimages[i];
            if (ghost.gameObject.activeSelf != moving) ghost.gameObject.SetActive(moving);
            if (moving)
            {
                ghost.anchoredPosition = lastPosition[i] * 100;
                ghost.localRotation = Quaternion.Euler(0, 0, lastAngle[i]);
            }
            lastPosition[i] = position;
            lastAngle[i] = angle;
        }
    }

    private void LateUpdate()
    {
        trailTime += Time.unscaledDeltaTime;
        if (trailTime >= trailInterval && afterimages != null && afterimages.Length >= parts.Length)
        {
            SampleTrail(trailTime);
            trailTime = 0;
        }
        for (int i = 0; i < parts.Length; i++)
        {
            if (!parts[i].gameObject.activeSelf) continue;
            artwork[i].anchoredPosition = parts[i].position * 100f;
            artwork[i].localRotation = Quaternion.Euler(0, 0, parts[i].rotation);
        }
    }
}
