using UnityEngine;

public class MonsterMovement : MonoBehaviour
{
    [SerializeField] private Rigidbody2D body;
    [SerializeField] private Rigidbody2D[] parts;
    [SerializeField] private SpriteRenderer[] sprites;
    [SerializeField] private Rigidbody2D head;
    [SerializeField] private HingeJoint2D neck;
    [SerializeField] private BalanceController balance;
    [SerializeField] private MonsterAttack attack;
    [Header("Limbs (the Near side is the one closer to the camera)")]
    [SerializeField] private MonsterLimb nearArm;
    [SerializeField] private MonsterLimb farArm;
    [SerializeField] private MonsterLimb nearLeg;
    [SerializeField] private MonsterLimb farLeg;
    [Header("Walk")]
    [SerializeField] private float walkSpeed = 0.85f;
    [SerializeField] private float acceleration = 8f;
    [SerializeField] private float stepsPerSecond = 1.2f;
    [SerializeField] private float legSwing = 15f;
    [SerializeField] private float kneeBend = 30f;
    [SerializeField] private float armSwing = 16f;
    [Header("Stand")]
    [SerializeField] private float standSpread = 4f;
    [SerializeField] private float farArmRest = 18f;
    [SerializeField] private float stopDistance = 2.4f;
    [Tooltip("Used by a monster dropped behind the player, where there is no barrier.")]
    [SerializeField] private float stopDistanceBehind = 1.2f;
    [Header("Joint motors")]
    [SerializeField] private float motorGain = 10f;
    [SerializeField] private float motorMaxSpeed = 900f;
    [SerializeField] private float motorTorque = 100f;
    [Tooltip("The body is heavy while it walks, so the limbs do not shake it. It gets this mass back when it dies.")]
    [SerializeField] private float deadBodyMass = 1f;
    [Header("Ground check")]
    [SerializeField] private LayerMask groundMask = 1;
    [SerializeField] private float groundDistance = 1.1f;

    private const float BlockedTime = 0.5f;
    private const float BlockedRest = 0.8f;

    private Transform target;
    private float facing = -1f; // the prefab art looks to the left
    private float phase;
    private float blend;
    private float blockedTimer;
    private float restTimer;
    private bool steppingBack;
    private bool placed;

    public Rigidbody2D Body => body;
    public Rigidbody2D Head => head;
    public HingeJoint2D Neck => neck;
    public MonsterLimb NearArm => nearArm;
    public MonsterLimb FarArm => farArm;
    public MonsterLimb NearLeg => nearLeg;
    public MonsterLimb FarLeg => farLeg;

    public void Init(Transform enemy)
    {
        target = enemy;
        phase = Random.value;
        if (enemy.position.x > transform.position.x) TurnRight();
    }

    // Called right after Instantiate, before the first physics step: mirrors the whole rig.
    private void TurnRight()
    {
        facing = 1f;
        stopDistance = stopDistanceBehind;
        for (int i = 0; i < parts.Length; i++)
        {
            Transform t = parts[i].transform;
            t.localPosition = MirrorX(t.localPosition);
        }
        for (int i = 0; i < sprites.Length; i++)
        {
            sprites[i].flipX = !sprites[i].flipX;
            Transform t = sprites[i].transform;
            if (t.parent != transform) t.localPosition = MirrorX(t.localPosition);
        }
        MonsterLimb.MirrorJoint(neck);
        nearArm.Mirror();
        farArm.Mirror();
        nearLeg.Mirror();
        farLeg.Mirror();
    }

    private static Vector3 MirrorX([Bridge.Ref] Vector3 v)
    {
        return new Vector3(-v.x, v.y, v.z);
    }

    private void FixedUpdate()
    {
        // Before the first physics step the bodies still report the place of the prefab.
        if (!placed)
        {
            placed = true;
            return;
        }

        float dt = Time.fixedDeltaTime;
        if (attack.Playing)
        {
            attack.Step(this, dt);
            if (!attack.Playing) EndAttack();
            return;
        }

        float size = transform.lossyScale.y;
        RaycastHit2D ground = Physics2D.Raycast(body.position, Vector2.down, groundDistance * size, groundMask);
        bool grounded = ground.collider != null;
        bool near = target && Distance() <= stopDistance * size;
        if (steppingBack && (!near || !grounded)) steppingBack = false;
        bool walking = grounded && !steppingBack && WantsToWalk(size, dt);
        if (walking) Drive(walkSpeed * size, acceleration * size * dt);
        else if (steppingBack) Drive(-walkSpeed * size * 0.6f, acceleration * size * dt);
        else if (grounded && blend > 0f) Drive(0f, 0f); // brake
        blend = Mathf.MoveTowards(blend, walking || steppingBack ? 1f : 0f, dt * 4f);
        phase = Mathf.Repeat(phase + stepsPerSecond * dt * (steppingBack ? -1f : 1f), 1f);
        Pose();

        bool ready = attack.Ready(dt);
        if (near && grounded && blend <= 0f && ready) BeginAttack(ground.point.y, size);
    }

    private float Distance()
    {
        return (target.position.x - body.position.x) * facing;
    }

    private void BeginAttack(float groundY, float size)
    {
        SetPoseHold(false);
        attack.Begin(this, groundY, facing, size);
    }

    private void EndAttack()
    {
        for (int i = 0; i < parts.Length; i++)
        {
            parts[i].linearVelocity = Vector2.zero;
            parts[i].angularVelocity = 0f;
            // The arms may have gone round a few times: take the whole turns off, or the joint limits would unwind them.
            parts[i].rotation = Mathf.DeltaAngle(0f, parts[i].rotation);
        }
        SetPoseHold(true);
        steppingBack = true; // the attack ends a step closer than it began
    }

    // The attack bends the joints further than standing or walking may.
    private void SetPoseHold(bool on)
    {
        balance.enabled = on;
        neck.useLimits = on;
        nearArm.UseLimits(on);
        farArm.UseLimits(on);
        nearLeg.UseLimits(on);
        farLeg.UseLimits(on);
        if (on) return;
        nearArm.Release();
        farArm.Release();
        nearLeg.Release();
        farLeg.Release();
    }

    private bool WantsToWalk(float size, float dt)
    {
        if (!target) return false;
        if (Distance() <= stopDistance * size) return false;
        if (restTimer > 0f)
        {
            restTimer -= dt;
            return false;
        }
        // Something is in the way: rest a moment instead of leaning on it.
        blockedTimer = body.linearVelocity.x * facing < walkSpeed * size * 0.15f ? blockedTimer + dt : 0f;
        if (blockedTimer < BlockedTime) return true;
        blockedTimer = 0f;
        restTimer = BlockedRest;
        return false;
    }

    private void Drive(float speed, float maxChange)
    {
        float missing = speed - body.linearVelocity.x * facing;
        float change = missing > 0f ? Mathf.Min(missing, maxChange) : missing * 0.25f; // too fast: slow down gently
        Vector2 push = new Vector2(change * facing, 0f);
        for (int i = 0; i < parts.Length; i++) parts[i].linearVelocity += push;
    }

    private void Pose()
    {
        float angle = phase * 2f * Mathf.PI;
        float swing = Mathf.Sin(angle);
        float speed = Mathf.Cos(angle);
        PoseLeg(nearLeg, swing, speed, -standSpread);
        PoseLeg(farLeg, -swing, -speed, standSpread);
        // Each arm goes with the leg of the other side.
        PoseArm(nearArm, -swing, 0f);
        PoseArm(farArm, swing, farArmRest);
    }

    private void PoseLeg(MonsterLimb leg, float swing, float speed, float stand)
    {
        float lift = Mathf.Clamp01(speed * 1.5f) * blend;
        float upper = Mathf.Lerp(stand, legSwing * swing, blend);
        // The foot stays flat on the ground.
        leg.Drive(body, facing * upper, -facing * kneeBend * lift, true, motorGain, motorMaxSpeed, motorTorque);
    }

    private void PoseArm(MonsterLimb arm, float swing, float rest)
    {
        float upper = Mathf.Lerp(rest, armSwing * swing, blend);
        float elbow = armSwing * (0.45f + 0.55f * swing) * blend;
        arm.Drive(body, facing * upper, facing * elbow, false, motorGain, motorMaxSpeed, motorTorque);
    }

    public void Stop()
    {
        enabled = false;
        attack.End();
        body.mass = deadBodyMass;
        nearArm.Release();
        farArm.Release();
        nearLeg.Release();
        farLeg.Release();
    }
}

[System.Serializable]
public class MonsterLimb
{
    public Rigidbody2D UpperRb;
    public Rigidbody2D LowerRb;
    public Rigidbody2D EndRb;
    public HingeJoint2D Upper;
    public HingeJoint2D Lower;
    public HingeJoint2D End;

    public void Drive(Rigidbody2D body, float upper, float lower, bool flatEnd, float gain, float maxSpeed, float torque)
    {
        Turn(Upper, UpperRb, body, upper, gain, maxSpeed, torque);
        Turn(Lower, LowerRb, UpperRb, lower, gain, maxSpeed, torque);
        float end = flatEnd ? -Mathf.DeltaAngle(0f, LowerRb.rotation) : 0f;
        Turn(End, EndRb, LowerRb, end, gain, maxSpeed, torque);
    }

    private static void Turn(HingeJoint2D joint, Rigidbody2D part, Rigidbody2D parent, float wanted, float gain, float maxSpeed, float torque)
    {
        float error = Mathf.DeltaAngle(part.rotation - parent.rotation, wanted);
        JointMotor2D motor = new JointMotor2D();
        // A positive motor speed turns the part clockwise against its parent.
        motor.motorSpeed = Mathf.Clamp(-error * gain, -maxSpeed, maxSpeed);
        motor.maxMotorTorque = torque;
        joint.motor = motor;
        joint.useMotor = true;
    }

    public void Release()
    {
        Upper.useMotor = false;
        Lower.useMotor = false;
        End.useMotor = false;
    }

    public void UseLimits(bool on)
    {
        Upper.useLimits = on;
        Lower.useLimits = on;
        End.useLimits = on;
    }

    public void Mirror()
    {
        MirrorJoint(Upper);
        MirrorJoint(Lower);
        MirrorJoint(End);
    }

    public static void MirrorJoint(HingeJoint2D joint)
    {
        joint.anchor = new Vector2(-joint.anchor.x, joint.anchor.y);
        joint.connectedAnchor = new Vector2(-joint.connectedAnchor.x, joint.connectedAnchor.y);
        JointAngleLimits2D limits = new JointAngleLimits2D();
        limits.min = -joint.limits.max;
        limits.max = -joint.limits.min;
        joint.limits = limits;
    }
}
