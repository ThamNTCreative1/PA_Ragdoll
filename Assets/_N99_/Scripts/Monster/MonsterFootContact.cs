using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The feet's grip (reference: HuggyFootContact). The clip's per-foot tracks say which foot supports the body:
    /// a supporting foot gets a high-friction material and blends toward lying along the ground under it, a
    /// swinging foot gets a frictionless one so it catches on nothing. A ragdoll gets each foot's own material back.
    /// <para>
    /// Playable port: the source worked on its own copy of each authored material and folded friction changes made
    /// by slippery-surface effects into a factor; there are no such effects here, so the authored material is
    /// handed back untouched, and the grip / slip materials are created once per monster.
    /// </para>
    /// </summary>
    public sealed class MonsterFootContact
    {
        private const string NearSuffix = "NF";
        private const string FarSuffix = "FF";

        private readonly Rigidbody2D[] _feet;
        private readonly MonsterPart[] _parts;
        private readonly Collider2D[] _colliders;
        private readonly float[] _weights;
        private readonly Vector2[] _normals;
        private readonly PhysicsMaterial2D[] _materials;
        private readonly int _nearIndex = -1;
        private readonly int _farIndex = -1;
        private PhysicsMaterial2D _slipMaterial;
        private PhysicsMaterial2D _gripMaterial;

        public MonsterFootContact(Rigidbody2D[] feet)
        {
            this._feet = feet;
            int count = feet.Length;
            this._parts = new MonsterPart[count];
            this._colliders = new Collider2D[count];
            this._weights = new float[count];
            this._normals = new Vector2[count];
            this._materials = new PhysicsMaterial2D[count];

            for (int i = 0; i < count; i++)
            {
                Rigidbody2D foot = feet[i];
                this._parts[i] = foot ? foot.GetComponent<MonsterPart>() : null;
                this._colliders[i] = foot ? foot.GetComponent<Collider2D>() : null;
                this._weights[i] = 1f;
                this._normals[i] = Vector2.up;
                this._materials[i] = (this._colliders[i] != null) ? this._colliders[i].sharedMaterial : null;

                string name = foot ? foot.name : string.Empty;
                if (name.EndsWith(NearSuffix, System.StringComparison.Ordinal)) this._nearIndex = i;
                else if (name.EndsWith(FarSuffix, System.StringComparison.Ordinal)) this._farIndex = i;
            }

            if ((this._nearIndex < 0) && (count > 0)) this._nearIndex = 0;
            if ((this._farIndex < 0) && (count > 1)) this._farIndex = 1;
        }

        /// <summary>How far a foot has blended into lying along the ground, 0..1.</summary>
        public float Weight(int footIndex)
        {
            return (footIndex < 0) ? 0f : this._weights[footIndex];
        }

        public Vector2 Normal(int footIndex)
        {
            return this._normals[footIndex];
        }

        public bool IsGrounded(int footIndex)
        {
            return (footIndex >= 0) && (this._weights[footIndex] > 0.5f);
        }

        public void Update(float dt, bool isRagdoll, MonsterFootTracks tracks, MonsterFootSettings settings, MonsterGroundProbe probe, int liftedFoot = -1)
        {
            float step = dt / Mathf.Max(settings.GroundBlend, dt);
            for (int i = 0; i < this._feet.Length; i++)
            {
                if (!this.IsPresent(i))
                {
                    this._weights[i] = 0f;
                    if (!this.IsDetached(i)) this.Assign(i, this._materials[i]);
                    continue;
                }

                bool isGrounded = i != liftedFoot && this.IsGroundedByTrack(i, tracks);
                float target = (!isRagdoll && isGrounded) ? 1f : 0f;
                this._weights[i] = Mathf.MoveTowards(this._weights[i], target, step);
                Vector2 normal;
                float surfaceY;
                if ((this._weights[i] > 0f) && probe.TrySurfaceHeight(this._feet[i].position, out surfaceY, out normal))
                    this._normals[i] = normal;

                if (isRagdoll) this.Assign(i, this._materials[i]);
                else this.Assign(i, isGrounded ? this.GripMaterial(settings.GroundedFriction) : this.SlipMaterial());
            }
        }

        /// <summary>Gives every foot still on the body its own material back.</summary>
        public void Restore()
        {
            for (int i = 0; i < this._colliders.Length; i++)
            {
                if (this.IsDetached(i)) continue;
                this.Assign(i, this._materials[i]);
            }
        }

        public void Dispose()
        {
#if UNITY_EDITOR && !UNITY_LUNA
            // Editor-only cleanup (the test harness builds rigs repeatedly). Luna's PhysicsMaterial2D is not a
            // UnityEngine.Object, so it is never destroyed at runtime; the references are just dropped.
            DestroyMaterialInEditor(this._slipMaterial);
            DestroyMaterialInEditor(this._gripMaterial);
#endif
            this._slipMaterial = null;
            this._gripMaterial = null;
        }

        private bool IsPresent(int footIndex)
        {
            return this._feet[footIndex] && this._parts[footIndex] && this._parts[footIndex].IsPresent;
        }

        private bool IsDetached(int footIndex)
        {
            return this._parts[footIndex] && this._parts[footIndex].IsDetached;
        }

        private void Assign(int footIndex, PhysicsMaterial2D material)
        {
            Collider2D collider = this._colliders[footIndex];
            if (collider && (collider.sharedMaterial != material)) collider.sharedMaterial = material;
        }

        private bool IsGroundedByTrack(int footIndex, MonsterFootTracks tracks)
        {
            if (footIndex == this._nearIndex) return tracks.IsNearGrounded;
            return (footIndex != this._farIndex) || tracks.IsFarGrounded;
        }

        // Luna: PhysicsMaterial2D is not a UnityEngine.Object there (no implicit bool, no name, no Destroy), so only
        // == null checks are used. Materials are never edited once assigned: every friction change is a reference
        // swap, so Luna pushes the new values to the physics shape when sharedMaterial is set.
        private PhysicsMaterial2D SlipMaterial()
        {
            if (this._slipMaterial == null)
            {
                this._slipMaterial = new PhysicsMaterial2D();
                this._slipMaterial.friction = 0f;
                this._slipMaterial.bounciness = 0f;
            }
            return this._slipMaterial;
        }

        private PhysicsMaterial2D GripMaterial(float friction)
        {
            if ((this._gripMaterial == null) || !Mathf.Approximately(this._gripMaterial.friction, friction))
            {
                // A friction change gets a fresh material (the old one may still be on a foot until reassigned).
                PhysicsMaterial2D grip = new PhysicsMaterial2D();
                grip.friction = friction;
                grip.bounciness = 0f;
                this._gripMaterial = grip;
            }
            return this._gripMaterial;
        }

#if UNITY_EDITOR && !UNITY_LUNA
        // The editor test harness builds rigs outside play mode, where Destroy is refused.
        private static void DestroyMaterialInEditor(PhysicsMaterial2D material)
        {
            if (material == null) return;
            if (Application.isPlaying) Object.Destroy(material);
            else Object.DestroyImmediate(material);
        }
#endif
    }
}
