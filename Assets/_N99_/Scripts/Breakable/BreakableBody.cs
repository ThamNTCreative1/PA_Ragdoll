using _Project.Scripts.World;
using Sandbox.Combat;
using Sandbox.Interaction;
using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Breakable
{
    /// <summary>
    /// The parent of one draggable, breakable furniture prop (source class name and script GUID kept so the copied
    /// prefabs bind; the source's BreakableDefinition/BreakableSystem are not ported — their per-prop values live in
    /// <see cref="immunity"/> and <see cref="breakSound"/>, written by the editor setup step).
    /// A new contact after which the prop's own (post-solve) speed still beats <see cref="BreakRules.BreakSpeed"/> while not held breaks it; bombs
    /// call <see cref="Break"/> with <see cref="DamageKind.Blast"/>. Breaking is instant: every copy-0
    /// <see cref="BreakablePiece"/> detaches as debris with the prop's velocity plus a small outward kick, the break
    /// sound plays, and the prop is unregistered from <see cref="PlacedObjects"/> and destroyed.
    /// </summary>
    [RequireComponent(typeof(Rigidbody2D))]
    public class BreakableBody : MonoBehaviour, IGrabbable
    {
        [Tooltip("Causes this prop never breaks for: one bit per DamageKind (BreakRules.MaskOf).")]
        [SerializeField] private int immunity;

        [Tooltip("Played once when the prop breaks (source SO_Audio_BoxDestroy).")]
        [SerializeField] private AudioClip breakSound;

        [Tooltip("Break sound volume (source SO_Audio_BoxDestroy volume 0.32).")]
        [SerializeField] private float breakVolume = 0.32f;

        private const int FallbackDebrisLayer = 10;

        private static AudioSource s_audio;

        private Rigidbody2D _body;
        private SpriteRenderer _renderer;
        private BreakablePiece[] _pieces;
        private bool _initialized;
        private bool _broken;
        private int _grabCount;

        public bool IsBroken => this._broken;
        public bool IsHeld => this._grabCount > 0;
        public int Immunity => this.immunity;

        private void Awake() => this.EnsureInitialized();

        private void EnsureInitialized()
        {
            if (this._initialized) return;
            this._initialized = true;

            this._body = this.GetComponent<Rigidbody2D>();
            this._renderer = this.GetComponent<SpriteRenderer>();
            this._pieces = this.GetComponentsInChildren<BreakablePiece>(true);
        }

        /// <summary>IGrabbable: the prop is its own drag target; null once broken so a live drag lets go.</summary>
        public Rigidbody2D DragTarget
        {
            get
            {
                this.EnsureInitialized();
                return this._broken ? null : this._body;
            }
        }

        /// <summary>Auto-mass prop, like a weapon: shed the character mass ratio (source BreakableBody).</summary>
        public float DragProxyMassScale => 1f / ReferenceScale.MassRatio;

        public void BeginGrab() => this._grabCount++;

        public void EndGrab() => this._grabCount = Mathf.Max(0, this._grabCount - 1);

        private void OnCollisionEnter2D(Collision2D collision)
        {
            if (this._broken) return;
            Collider2D other = collision.collider;
            if (!other) return;

            // Intact prop against intact prop never breaks (source PropImpactSurfaces: an intact prop is None).
            Rigidbody2D otherBody = other.attachedRigidbody;
            if (otherBody && otherBody.GetComponent<BreakableBody>()) return;

            // Source rule (BreakableBody.OnCollisionEnter2D → BreakRules.EvaluateContact): the prop's own velocity
            // read here, i.e. AFTER the solver resolved this contact. A plain landing is mostly absorbed (Prop
            // material bounciness 0.2), so placing a prop from a height does not break it; a fast throw that keeps
            // its speed along the surface, or a very hard slam, does.
            float speedSq = this._body ? this._body.linearVelocity.sqrMagnitude : 0f;
            if (!BreakRules.ShouldBreak(speedSq, this.IsHeld, this.immunity, BreakRules.ImpactCause)) return;

            this.Break(Vector2.zero, BreakRules.ImpactCause);
        }

        /// <summary>
        /// Breaks the prop now for <paramref name="cause"/> unless it is already broken or immune to that cause.
        /// <paramref name="impulse"/> is an extra velocity (u/s) added to every shard (a blast's push).
        /// True only if this call broke it.
        /// </summary>
        public bool Break(Vector2 impulse, DamageKind cause)
        {
            this.EnsureInitialized();
            if (this._broken) return false;
            if (BreakRules.IsImmune(this.immunity, cause)) return false;
            this._broken = true;

            Vector2 velocity = this._body ? this._body.linearVelocity : Vector2.zero;
            float angular = this._body ? this._body.angularVelocity : 0f;
            int debrisLayer = LayerMask.NameToLayer("Debris");
            if (debrisLayer < 0) debrisLayer = FallbackDebrisLayer;
            int order = this._renderer ? this._renderer.sortingOrder + 1 : 1;
            Vector2 centre = this.transform.position;

            for (int i = 0; i < this._pieces.Length; i++)
            {
                BreakablePiece piece = this._pieces[i];
                if (!piece || piece.CopyIndex != 0) continue;

                Vector2 outward = (Vector2)piece.transform.position - centre;
                outward = outward.sqrMagnitude > 1e-6f ? outward.normalized : Vector2.up;
                piece.Detach(debrisLayer, velocity + impulse + (outward * BreakRules.ScatterSpeed), angular, order);
            }

            this.PlayBreakSound();
            PlacedObjects.Unregister(this.gameObject);
            this.gameObject.SetActive(false);
            if (Application.isPlaying) Destroy(this.gameObject);
            return true;
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => s_audio = null;

        private void PlayBreakSound()
        {
            if (!this.breakSound || !Application.isPlaying) return;
            if (!s_audio)
            {
                var go = new GameObject("BreakableAudio");
                s_audio = go.AddComponent<AudioSource>();
                s_audio.playOnAwake = false;
                s_audio.spatialBlend = 0f;
            }

            s_audio.PlayOneShot(this.breakSound, this.breakVolume);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only: the setup step and tests write the per-prop values.</summary>
        public void EditorConfigure(int immunityMask, AudioClip sound)
        {
            this.immunity = immunityMask;
            this.breakSound = sound;
        }
#endif
    }
}
