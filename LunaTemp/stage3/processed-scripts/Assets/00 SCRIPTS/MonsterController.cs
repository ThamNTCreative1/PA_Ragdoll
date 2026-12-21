using System.Collections.Generic;
using UnityEngine;

public class MonsterController : MonoBehaviour
{
    [SerializeField] private List<BodySprite> body;
    [SerializeField] private TargetJoint2D joint;
    [SerializeField] private DistanceJoint2D[] handSupports;
    [SerializeField] private Transform[] ropeStrands;
    [SerializeField] private Rigidbody2D rb;
    [SerializeField] private AudioClip deadSFX;
    [SerializeField] private Vector2 force = new Vector2(1000, 1000);

    private HangingRope[] ropes;

    private void Start()
    {
        if (handSupports == null || handSupports.Length == 0) return;
        ropes = new HangingRope[handSupports.Length];
        for (int i = 0; i < handSupports.Length; i++)
            ropes[i] = new HangingRope(handSupports[i], ropeStrands[i]);

        // A small sideways release sets the suspended body swinging under its own weight.
        rb.AddForce(Vector2.right * (.65f * rb.mass), ForceMode2D.Impulse);
    }

    private void FixedUpdate()
    {
        if (ropes == null) return;
        foreach (HangingRope rope in ropes) rope.Step(Time.fixedDeltaTime);
    }

    private void LateUpdate()
    {
        if (ropes == null) return;
        foreach (HangingRope rope in ropes) rope.Draw();
    }

    private sealed class HangingRope
    {
        private const int Sections = 8;
        private readonly DistanceJoint2D support;
        private readonly Transform[] pieces = new Transform[Sections];
        private readonly Vector2[] points = new Vector2[Sections + 1];
        private readonly Vector2[] previous = new Vector2[Sections + 1];
        private readonly float length;

        private Vector2 Top
        {
            get
            {
                if (support.connectedBody)
                    return support.connectedBody.transform.TransformPoint(support.connectedAnchor);
                return support.connectedAnchor;
            }
        }

        public HangingRope(DistanceJoint2D joint, Transform strand)
        {
            support = joint;
            length = joint.distance / Sections;
            pieces[0] = strand;
            for (int i = 1; i < Sections; i++)
                pieces[i] = Object.Instantiate(strand, strand.parent);

            Vector2 wrist = joint.transform.TransformPoint(joint.anchor);
            for (int i = 0; i <= Sections; i++)
                previous[i] = points[i] = Vector2.Lerp(Top, wrist, (float)i / Sections);
            Draw();
        }

        public void Step(float dt)
        {
            points[0] = Top;
            if (support.enabled)
            {
                Vector2 wrist = support.transform.TransformPoint(support.anchor);
                for (int i = 1; i <= Sections; i++)
                {
                    previous[i] = points[i];
                    points[i] = Vector2.Lerp(points[0], wrist, (float)i / Sections);
                }
                return;
            }

            Vector2 gravity = Physics2D.gravity * (dt * dt);
            for (int i = 1; i <= Sections; i++)
            {
                Vector2 position = points[i];
                points[i] += (position - previous[i]) * .99f + gravity;
                previous[i] = position;
            }

            for (int pass = 0; pass < 10; pass++)
            {
                for (int i = 0; i < Sections; i++)
                {
                    Vector2 delta = points[i + 1] - points[i];
                    float distance = delta.magnitude;
                    if (distance < .0001f) continue;
                    Vector2 correction = delta * (1f - length / distance);
                    if (i == 0) points[i + 1] -= correction;
                    else
                    {
                        points[i] += correction * .5f;
                        points[i + 1] -= correction * .5f;
                    }
                }
            }
        }

        public void Draw()
        {
            Vector2 start = points[0];
            Vector2 wrist = support.enabled ? (Vector2)support.transform.TransformPoint(support.anchor) : points[Sections];
            for (int i = 0; i < Sections; i++)
            {
                Vector2 end = support.enabled
                    ? Vector2.Lerp(points[0], wrist, (i + 1f) / Sections)
                    : points[i + 1];
                Vector2 span = end - start;
                Transform piece = pieces[i];
                piece.position = (start + end) * .5f;
                piece.rotation = Quaternion.Euler(0f, 0f, Mathf.Atan2(span.x, -span.y) * Mathf.Rad2Deg);
                piece.localScale = new Vector3(1f, span.magnitude + .012f, 1f);
                start = end;
            }
        }
    }

    public void Dead(bool changeSkin = true)
    {
        AudioController.Ins.PlaySFX(deadSFX);
        if (changeSkin) body.ForEach(b => b.Renderer.sprite = b.ZombieSprite);
        if (joint) joint.enabled = false;
        if (handSupports != null)
            foreach (DistanceJoint2D support in handSupports) support.enabled = false;
        rb.AddForce(force);
    }
}
[System.Serializable]
public struct BodySprite
{
    public SpriteRenderer Renderer;
    public Sprite ZombieSprite;
}
