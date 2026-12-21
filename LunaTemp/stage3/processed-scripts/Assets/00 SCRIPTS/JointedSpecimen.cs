using UnityEngine;
using System.Collections.Generic;

// Physics runs in metres. The scene rig draws the simulated pose in art pixels.
public class JointedSpecimen : MonoBehaviour
{
    [System.Serializable]
    private class Joint
    {
        public Transform part;
        public float mass;
        public Vector2 colliderSize;
        public Vector2 colliderCenter;
        public float angleLimit;
        [System.NonSerialized] public Rigidbody2D body;
        [System.NonSerialized] public BoxCollider2D collider;
        [System.NonSerialized] public TargetJoint2D grip;
        [System.NonSerialized] public List<BoxCollider2D> boxes;
        [System.NonSerialized] public Vector2 safePosition;
        [System.NonSerialized] public float safeAngle;
    }

    [SerializeField] private Joint[] joints;
    [SerializeField] private Transform torso;
    [SerializeField] private Transform ropeAnchor;
    [SerializeField] private SpriteRenderer rope;
    [SerializeField] private SpriteRenderer tankArtwork;
    private DistanceJoint2D suspension;
    private float restLength, releaseStretch, returnTime;
    private Vector2 gripStart, attachmentStart;
    private const float Units = 100f;
    private readonly Vector2 origin = new Vector2(100f, 100f);
    private GameObject simulation;
    private TargetJoint2D activeGrip;
    private readonly Dictionary<Transform, Joint> moving = new Dictionary<Transform, Joint>();
    private bool pullingRope;
    private readonly List<BoxCollider2D> extraColliders = new List<BoxCollider2D>();
    private Transform surface;
    private AcidSpecimen bath;
    private Camera view;
    private BoxCollider2D ground, leftWall, rightWall, bottom, leftEdge, rightEdge, ceiling;
    private Vector2 liquidLeft, liquidRight;
    private float outerLeft, outerRight, tankFloor, tankRim;
    private Vector2 dragRequest;
    private Rect lastArea;
    private Vector2 lastSurface, lastGround;

    private Vector2 PhysicsPoint([Bridge.Ref] Vector3 world)
    {
        return origin + (Vector2)transform.InverseTransformPoint(world) / Units;
    }

    public void Begin(Transform water, AcidSpecimen specimen)
    {
        surface = water;
        bath = specimen;
        view = Camera.main;
        simulation = new GameObject("Acid ragdoll physics");
        Rigidbody2D torsoBody = null;
        foreach (Joint joint in joints)
        {
            GameObject piece = new GameObject(joint.part.name);
            piece.transform.SetParent(simulation.transform, false);
            piece.transform.position = PhysicsPoint(joint.part.position);
            joint.body = piece.AddComponent<Rigidbody2D>();
            RagdollGravity.Track(joint.body);
            joint.body.mass = joint.mass;
            joint.body.collisionDetectionMode = CollisionDetectionMode2D.Continuous;
            joint.collider = piece.AddComponent<BoxCollider2D>();
            joint.collider.size = joint.colliderSize / Units;
            joint.collider.offset = joint.colliderCenter / Units;
            joint.boxes = new List<BoxCollider2D> { joint.collider };
            joint.safePosition = joint.body.position;
            joint.safeAngle = joint.body.rotation;
            if (joint.part == torso) torsoBody = joint.body;
            moving.Add(joint.part, joint);
        }
        for (int i = 0; i < joints.Length; i++)
        {
            Joint joint = joints[i];
            for (int j = 0; j < i; j++)
                Physics2D.IgnoreCollision(joint.collider, joints[j].collider);
            if (joint.body == torsoBody) continue;
            HingeJoint2D hinge = joint.body.gameObject.AddComponent<HingeJoint2D>();
            hinge.autoConfigureConnectedAnchor = false;
            hinge.connectedBody = torsoBody;
            hinge.anchor = Vector2.zero;
            hinge.connectedAnchor = joint.body.position - torsoBody.position;
            hinge.limits = new JointAngleLimits2D { min = -joint.angleLimit, max = joint.angleLimit };
            hinge.useLimits = true;
        }
        suspension = torsoBody.gameObject.AddComponent<DistanceJoint2D>();
        suspension.autoConfigureConnectedAnchor = false;
        suspension.autoConfigureDistance = false;
        suspension.anchor = new Vector2(0f, .24f);
        suspension.connectedAnchor = PhysicsPoint(ropeAnchor.position);
        suspension.distance = Vector2.Distance(suspension.connectedAnchor, torsoBody.transform.TransformPoint(suspension.anchor));
        restLength = suspension.distance;
        suspension.maxDistanceOnly = true;
        ground = Boundary("Ground");
        leftWall = Boundary("Left lip");
        rightWall = Boundary("Right lip");
        bottom = Boundary("Tank bottom");
        leftEdge = Boundary("Left screen edge");
        rightEdge = Boundary("Right screen edge");
        ceiling = Boundary("Top screen edge");
        FitBoundaries();
    }

    private BoxCollider2D Boundary(string label)
    {
        GameObject wall = new GameObject(label);
        wall.transform.SetParent(simulation.transform, false);
        return wall.AddComponent<BoxCollider2D>();
    }

    public bool IsTorso(Transform part) { return part == torso; }

    public BoxCollider2D BaseCollider(Transform part)
    {
        return moving[part].collider;
    }

    public bool TryGetGrabPoint(Transform part, out Vector2 local)
    {
        local = Vector2.zero;
        if (!activeGrip || moving[part].grip != activeGrip) return false;
        local = activeGrip.anchor * Units;
        return true;
    }

    public void TransferGrip(Transform fragment, [Bridge.Ref] Vector2 local)
    {
        Vector2 target = dragRequest;
        Release();
        Grab(fragment, local);
        dragRequest = target;
    }

    public Transform DetachFragment(Transform source, [Bridge.Ref] Vector2 center, [Bridge.Ref] Vector2 size)
    {
        Joint parent = moving[source];
        Transform visual = new GameObject("Acid fragment").transform;
        visual.SetParent(transform, false);
        visual.position = source.TransformPoint(center);
        visual.rotation = source.rotation;
        var piece = new GameObject("Detached pixels");
        piece.transform.SetParent(simulation.transform, false);
        var body = piece.AddComponent<Rigidbody2D>();
        RagdollGravity.Track(body);
        body.position = PhysicsPoint(visual.position);
        body.rotation = parent.body.rotation;
        body.mass = Mathf.Max(.015f, size.x * size.y / (Units * Units));
        body.collisionDetectionMode = CollisionDetectionMode2D.Continuous;
        body.angularVelocity = parent.body.angularVelocity;
        body.linearVelocity = parent.body.linearVelocity;
        BoxCollider2D box = AddPartCollider(body, new Rect(-size * .5f, size));
        moving.Add(visual, new Joint { part = visual, body = body, collider = box,
            boxes = new List<BoxCollider2D> { box }, safePosition = body.position, safeAngle = body.rotation });
        return visual;
    }

    public BoxCollider2D AddPartCollider(Rigidbody2D body, [Bridge.Ref] Rect bounds)
    {
        BoxCollider2D box = body.gameObject.AddComponent<BoxCollider2D>();
        box.size = bounds.size / Units;
        box.offset = bounds.center / Units;
        foreach (Joint joint in joints)
        {
            if (joint.body == body) joint.boxes.Add(box);
            else Physics2D.IgnoreCollision(box, joint.collider);
        }
        foreach (BoxCollider2D other in extraColliders)
            if (other.gameObject != body.gameObject) Physics2D.IgnoreCollision(box, other);
        extraColliders.Add(box);
        return box;
    }

    private static void SetBox(BoxCollider2D box, float left, float low, float right, float high)
    {
        box.transform.position = new Vector2((left + right) * .5f, (low + high) * .5f);
        box.size = new Vector2(right - left, high - low);
    }

    private void FitBoundaries()
    {
        Vector2 low = PhysicsPoint(view.ViewportToWorldPoint(Vector3.zero));
        Vector2 high = PhysicsPoint(view.ViewportToWorldPoint(Vector3.one));
        Vector2 water = PhysicsPoint(surface.position);
        Vector2 floor = PhysicsPoint(surface.parent.position);
        Rect bounds = Rect.MinMaxRect(low.x, low.y, high.x, high.y);
        if (bounds == lastArea && water == lastSurface && floor == lastGround) return;
        lastArea = bounds;
        lastSurface = water;
        lastGround = floor;
        Rect liquid = bath.LiquidBounds;
        liquidLeft = PhysicsPoint(bath.Liquid.TransformPoint(new Vector2(liquid.xMin, liquid.yMax)));
        liquidRight = PhysicsPoint(bath.Liquid.TransformPoint(liquid.max));
        SetBox(ground, low.x - 1f, floor.y - 1f, high.x + 1f, floor.y);
        Rect tank = WorldSprite.LocalBounds(tankArtwork);
        Transform frame = tankArtwork.transform.parent;
        outerLeft = PhysicsPoint(frame.TransformPoint(tank.min)).x;
        Vector2 topRight = PhysicsPoint(frame.TransformPoint(tank.max));
        outerRight = topRight.x;
        tankRim = topRight.y;
        tankFloor = PhysicsPoint(bath.Liquid.TransformPoint(liquid.min)).y;
        SetBox(leftWall, outerLeft, floor.y, liquidLeft.x, tankRim);
        SetBox(rightWall, liquidRight.x, floor.y, outerRight, tankRim);
        SetBox(bottom, liquidLeft.x, floor.y, liquidRight.x, tankFloor);
        SetBox(leftEdge, low.x - 1f, floor.y, low.x, high.y + 1f);
        SetBox(rightEdge, high.x, floor.y, high.x + 1f, high.y + 1f);
        SetBox(ceiling, low.x, high.y, high.x, high.y + 1f);
    }

    public void Grab(Transform part, [Bridge.Ref] Vector2 point)
    {
        Joint joint;
        if (!moving.TryGetValue(part, out joint)) return;
        if (!joint.grip)
        {
            joint.grip = joint.body.gameObject.AddComponent<TargetJoint2D>();
            joint.grip.autoConfigureTarget = false;
            joint.grip.frequency = 6f;
            joint.grip.dampingRatio = .85f;
            joint.grip.maxForce = 250f;
        }
        activeGrip = joint.grip;
        activeGrip.anchor = point / Units;
        activeGrip.target = joint.body.transform.TransformPoint(activeGrip.anchor);
        gripStart = activeGrip.target;
        dragRequest = gripStart;
        attachmentStart = suspension.transform.TransformPoint(suspension.anchor);
        pullingRope = IsSuspended(joint.body);
        if (pullingRope) releaseStretch = 0f;
        activeGrip.enabled = true;
        joint.body.WakeUp();
    }

    public void Drag([Bridge.Ref] Vector3 world)
    {
        if (!activeGrip) return;
        dragRequest = PhysicsPoint(world);
    }

    private void UpdateGrip()
    {
        Vector2 from = activeGrip.transform.TransformPoint(activeGrip.anchor);
        Vector2 target = dragRequest;
        float rim = tankRim;
        // At the rim, the grip can enter the opening or pass over either outer edge.
        float belowFromX = from.x;
        float belowToX = target.x;
        if ((from.y < rim) != (target.y < rim))
        {
            float crossing = Mathf.Lerp(from.x, target.x, (rim - from.y) / (target.y - from.y));
            if (from.y >= rim) belowFromX = crossing;
            else belowToX = crossing;
        }
        if (from.y < rim || target.y < rim)
        {
            if (belowFromX <= outerLeft && belowToX > outerLeft) target.x = outerLeft;
            else if (belowFromX >= outerRight && belowToX < outerRight) target.x = outerRight;
            else if (belowFromX >= liquidLeft.x && belowFromX <= liquidRight.x)
            {
                if (belowToX < liquidLeft.x) target.x = liquidLeft.x;
                if (belowToX > liquidRight.x) target.x = liquidRight.x;
                target.y = Mathf.Max(target.y, tankFloor);
            }
            else if (from.y >= rim && ((belowFromX > outerLeft && belowFromX < liquidLeft.x) ||
                (belowFromX > liquidRight.x && belowFromX < outerRight)))
                target.y = rim;
        }
        // Limit spring extension even when a touch jumps across the entire screen.
        target = from + Vector2.ClampMagnitude(target - from, .35f);
        activeGrip.target = target;
        if (!pullingRope) return;
        if (!IsSuspended(activeGrip.attachedRigidbody))
        {
            StartRopeReturn();
            return;
        }
        // Pay out the rope as the player lowers the ragdoll into the tank.
        Vector2 attachment = attachmentStart + (target - gripStart);
        suspension.distance = Mathf.Max(.05f, Vector2.Distance(suspension.connectedAnchor, attachment));
    }

    public void Release()
    {
        if (!activeGrip) return;
        activeGrip.enabled = false;
        activeGrip = null;
        if (pullingRope) StartRopeReturn();
    }

    private bool IsSuspended(Rigidbody2D body)
    {
        if (body == suspension.attachedRigidbody) return true;
        var hinge = body.GetComponent<HingeJoint2D>();
        return hinge && hinge.enabled && hinge.connectedBody == suspension.attachedRigidbody;
    }

    private void StartRopeReturn()
    {
        pullingRope = false;
        releaseStretch = suspension.distance - restLength;
        returnTime = 0f;
        suspension.attachedRigidbody.WakeUp();
    }

    private void FixedUpdate()
    {
        if (simulation)
            foreach (Joint joint in moving.Values) ConstrainToTank(joint);
        if (activeGrip) UpdateGrip();
        if (releaseStretch == 0f) return;
        returnTime += Time.fixedDeltaTime;
        // Damped spring response starting at the released length with zero winding speed.
        float phase = 6f * returnTime;
        float envelope = Mathf.Exp(-4f * returnTime);
        float offset = releaseStretch * envelope * (Mathf.Cos(phase) + (4f / 6f) * Mathf.Sin(phase));
        if (Mathf.Abs(releaseStretch) * envelope < .002f)
        {
            releaseStretch = 0f;
            offset = 0f;
        }
        suspension.distance = Mathf.Max(.05f, restLength + offset);
    }

    public void SyncPose()
    {
        FitBoundaries();
        foreach (Joint joint in moving.Values)
        {
            ConstrainToTank(joint);
            joint.part.localPosition = (joint.body.position - origin) * Units;
            joint.part.localRotation = Quaternion.Euler(0, 0, joint.body.rotation);
        }
        Vector3 end = ropeAnchor.InverseTransformPoint(torso.TransformPoint(suspension.anchor * Units));
        Transform strand = rope.transform;
        strand.localPosition = end * .5f;
        strand.localRotation = Quaternion.Euler(0f, 0f, Mathf.Atan2(end.x, -end.y) * Mathf.Rad2Deg);
        Vector3 scale = strand.localScale;
        scale.y = end.magnitude / rope.sprite.bounds.size.y;
        strand.localScale = scale;
    }

    private bool ClearsTank(Joint joint, [Bridge.Ref] Vector2 position, float angle)
    {
        float radians = angle * Mathf.Deg2Rad;
        float c = Mathf.Cos(radians), s = Mathf.Sin(radians);
        float absCos = Mathf.Abs(c), absSin = Mathf.Abs(s);
        foreach (BoxCollider2D box in joint.boxes)
        {
            if (!box.enabled) continue;
            Vector2 offset = box.offset, half = box.size * .5f;
            float x = position.x + c * offset.x - s * offset.y;
            float y = position.y + s * offset.x + c * offset.y;
            float ex = absCos * half.x + absSin * half.y, ey = absSin * half.x + absCos * half.y;
            if (y - ey >= tankRim || x + ex <= outerLeft || x - ex >= outerRight) continue;
            // A rotated box can clear the corner even when its axis-aligned bounds overlap.
            if (TouchesBox(x, y, c, s, half, ex, ey, outerLeft, liquidLeft.x, tankRim) ||
                TouchesBox(x, y, c, s, half, ex, ey, liquidRight.x, outerRight, tankRim) ||
                TouchesBox(x, y, c, s, half, ex, ey, liquidLeft.x, liquidRight.x, tankFloor))
                return false;
        }
        return true;
    }

    private bool TouchesBox(float x, float y, float c, float s, [Bridge.Ref] Vector2 half, float ex, float ey,
        float left, float right, float top)
    {
        float low = lastGround.y;
        if (x + ex <= left || x - ex >= right || y - ey >= top || y + ey <= low) return false;
        float w = (right - left) * .5f, h = (top - low) * .5f;
        float dx = x - (left + w), dy = y - (low + h);
        return Mathf.Abs(c * dx + s * dy) < half.x + Mathf.Abs(c) * w + Mathf.Abs(s) * h &&
            Mathf.Abs(c * dy - s * dx) < half.y + Mathf.Abs(s) * w + Mathf.Abs(c) * h;
    }

    // Sweep the whole compound body. The grip can be inside while a rotating wing crosses a wall.
    private void ConstrainToTank(Joint joint)
    {
        Vector2 goal = joint.body.position;
        float angle = joint.body.rotation;
        Vector2 delta = goal - joint.safePosition;
        float turn = Mathf.DeltaAngle(joint.safeAngle, angle);
        if (delta.sqrMagnitude < 0.00000001f && Mathf.Abs(turn) < .001f) return;
        int steps = Mathf.Max(1, Mathf.CeilToInt(Mathf.Max(delta.magnitude / .06f, Mathf.Abs(turn) / 3f)));
        Vector2 step = delta / steps;
        float spin = turn / steps;
        Vector2 pos = joint.safePosition;
        float rotation = joint.safeAngle;
        for (int i = 0; i < Mathf.Min(steps, 32); i++)
        {
            if (ClearsTank(joint, pos + step, rotation + spin))
            {
                pos += step;
                rotation += spin;
                continue;
            }
            // Keep the tangential motion when the player pulls along a wall.
            if (ClearsTank(joint, pos, rotation + spin)) rotation += spin;
            Vector2 slide = new Vector2(pos.x + step.x, pos.y);
            if (ClearsTank(joint, slide, rotation)) pos = slide;
            slide = new Vector2(pos.x, pos.y + step.y);
            if (ClearsTank(joint, slide, rotation)) pos = slide;
        }
        if ((pos - goal).sqrMagnitude > 0.00000001f) joint.body.position = pos;
        if (Mathf.Abs(Mathf.DeltaAngle(rotation, angle)) > .001f) joint.body.rotation = rotation;
        joint.safePosition = pos;
        joint.safeAngle = Mathf.Repeat(rotation + 180f, 360f) - 180f;
    }

    private void OnEnable()
    {
        if (simulation) simulation.SetActive(true);
    }

    private void OnDisable()
    {
        Release();
        if (simulation) simulation.SetActive(false);
    }

    private void OnDestroy()
    {
        if (simulation) Destroy(simulation);
    }
}
