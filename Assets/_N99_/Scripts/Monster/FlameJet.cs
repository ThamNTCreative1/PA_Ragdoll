using UnityEngine;
using Sandbox.Ragdoll;

namespace Sandbox.Monster
{
    // Yarnaby shares the playable damage system. Keep burst timing and cone dimensions from the source rig.
    public sealed class FlameJet : MonoBehaviour
    {
        [SerializeField] private Transform muzzle;
        [SerializeField] private float reach, coneAngle, muzzleWidth, burstSeconds, restSeconds;
        [SerializeField] private LineRenderer flame;
        private float burst, rest, tick;
        private bool requested;
        public bool IsSpraying => burst > 0;
        public Vector2 MuzzlePosition => muzzle.position;
        public Vector2 MuzzleAxis => ((Vector2)muzzle.TransformVector(Vector3.right)).normalized;
        public float Reach => reach;

        public void RequestSpray() => requested = true;
        public void ResetBurst()
        {
            requested = false;
            burst = rest = tick = 0;
            if (flame) flame.enabled = false;
        }

        private void FixedUpdate()
        {
            float dt = Time.fixedDeltaTime;
            rest -= dt;
            if (requested && rest <= 0 && burst <= 0)
            {
                burst = burstSeconds;
                MonsterAttackEvents.RaiseStarted(this, GetComponentInParent<CatnapStance>(), MuzzlePosition);
            }
            requested = false;
            if (!IsSpraying) return;
            burst -= dt;
            if (burst <= 0) rest = restSeconds;
            tick -= dt;
            if (tick > 0) return;
            tick = 0.15f;
            var hits = Physics2D.OverlapCircleAll(MuzzlePosition, reach, (1 << 8) | (1 << 9));
            for (int i = 0; i < hits.Length; i++)
            {
                var body = hits[i].attachedRigidbody;
                if (!body) continue;
                Vector2 delta = body.position - MuzzlePosition;
                float along = Vector2.Dot(delta, MuzzleAxis);
                if (along < 0 || (delta - along * MuzzleAxis).magnitude > Width(along) * 0.5f) continue;
                MonsterHit.Apply(body.GetComponent<RagdollPart>(), 1f, MuzzlePosition);
            }
        }

        private float Width(float distance) => muzzleWidth + 2 * distance * Mathf.Tan(coneAngle * Mathf.Deg2Rad * 0.5f);

        private void LateUpdate()
        {
            if (!flame) return;
            flame.enabled = IsSpraying;
            if (!IsSpraying) return;
            float length = reach * (0.95f + 0.05f * Mathf.Sin(Time.time * 51));
            flame.startWidth = muzzleWidth;
            flame.endWidth = Width(length);
            flame.useWorldSpace = false;
            flame.SetPosition(0, flame.transform.InverseTransformPoint(MuzzlePosition));
            flame.SetPosition(1, flame.transform.InverseTransformPoint(MuzzlePosition + MuzzleAxis * length));
        }
    }
}
