using UnityEngine;

public class LabRagdoll : MonoBehaviour
{
    [System.Serializable]
    private struct BodyPart
    {
        public Rigidbody2D body;
        public Transform image;
        public HingeJoint2D hinge;
        public Vector2 hybridAnchor;
    }

    [SerializeField] private Rigidbody2D torso;
    [SerializeField] private BodyPart[] parts;
    [SerializeField] private float pixelsPerUnit = 100f;
    [SerializeField] private Vector2 shockImpulse = new Vector2(2.9f, 2.1f);
    private Vector2 restPosition;
    

    private void Awake()
    {
        restPosition = torso.position;
    }

    public void Shock(float side)
    {
        // An off-centre hit turns the torso. The hinges carry that motion to the limbs.
        Vector2 contact = torso.transform.TransformPoint(new Vector3(-side * .15f, .19f));
        torso.AddForceAtPosition(new Vector2(side * shockImpulse.x, shockImpulse.y),
            contact, ForceMode2D.Impulse);
    }

    public void ApplyVariant(ForestVariant variant)
    {
        for (int i = 0; i < parts.Length; i++)
        {
            BodyPart part = parts[i];
            if (part.hinge)
            {
                Vector2 shift = part.hybridAnchor - part.hinge.connectedAnchor;
                part.body.position += (Vector2)torso.transform.TransformVector(shift);
                part.hinge.connectedAnchor = part.hybridAnchor;
            }
            Transform limb = part.image;
            Sprite sprite = variant.parts[i];
            SpriteRenderer visual = limb.GetComponentInChildren<SpriteRenderer>();
            visual.sprite = sprite;
            Rect bounds = new Rect(-Vector2.Scale(variant.labPivots[i], sprite.rect.size), sprite.rect.size);
            WorldSprite.Fit(visual, bounds);
            if (part.body == torso && variant.tail)
            {
                int behindLimbs = visual.sortingOrder - limb.GetSiblingIndex() - 1;
                WorldSprite.Add(limb, bounds, variant.tail, behindLimbs, "Shark tail");
            }
        }
    }

    private void FixedUpdate()
    {
        // Soft support inside the chamber lets the body settle between shocks.
        torso.AddForce((restPosition - torso.position) * 19f);
    }

    private void LateUpdate()
    {
        foreach (BodyPart part in parts)
        {
            Vector3 position = transform.InverseTransformPoint(part.body.transform.position);
            part.image.localPosition = new Vector2(position.x, position.y) * pixelsPerUnit;
            part.image.localRotation = part.body.transform.localRotation;
        }
    }
}
