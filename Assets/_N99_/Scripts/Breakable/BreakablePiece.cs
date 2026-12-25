using UnityEngine;

namespace _Project.Scripts.Breakable
{
    /// <summary>
    /// One authored shard of a <see cref="BreakableBody"/> (source class name, serialized field and script GUID kept
    /// so the copied prefabs bind). While the prop is intact its physics and sprite are off and it rides the parent.
    /// <see cref="Detach"/> turns it into loose debris: unparented, Debris layer, simulated, visible; it then holds
    /// for 2 s, fades over 0.25 s and destroys itself. Debris is never registered in PlacedObjects.
    /// </summary>
    [RequireComponent(typeof(Rigidbody2D))]
    public class BreakablePiece : MonoBehaviour
    {
        [Tooltip("Which detached copy this piece belongs to (0-based). Only copy 0 detaches in this port.")]
        [SerializeField] private int copyIndex;

        private static int s_liveDebris;

        private Rigidbody2D _body;
        private SpriteRenderer _renderer;
        private bool _initialized;
        private bool _detached;
        private float _age;

        public int CopyIndex => this.copyIndex;
        public bool IsDetached => this._detached;

        /// <summary>Detached shards currently alive (play checks: back to 0 once every shard has faded).</summary>
        public static int LiveDebrisCount => s_liveDebris;

        private void Awake() => this.EnsureInitialized();

        private void EnsureInitialized()
        {
            if (this._initialized) return;
            this._initialized = true;

            this._body = this.GetComponent<Rigidbody2D>();
            this._renderer = this.GetComponent<SpriteRenderer>();
            if (this._detached) return;
            if (this._body) this._body.simulated = false;
            if (this._renderer) this._renderer.enabled = false;
        }

        /// <summary>Leaves the prop as loose debris moving at <paramref name="velocity"/>, drawn at <paramref name="sortingOrder"/>.</summary>
        public void Detach(int debrisLayer, Vector2 velocity, float angularVelocity, int sortingOrder)
        {
            this.EnsureInitialized();
            if (this._detached) return;
            this._detached = true;
            this._age = 0f;
            s_liveDebris++;

            this.transform.SetParent(null, true);
            this.gameObject.layer = debrisLayer;
            if (this._body)
            {
                this._body.simulated = true;
                this._body.linearVelocity = velocity;
                this._body.angularVelocity = angularVelocity;
            }

            if (this._renderer)
            {
                this._renderer.enabled = true;
                this._renderer.sortingOrder = sortingOrder;
            }
        }

        private void Update()
        {
            if (!this._detached) return;

            this._age += Time.deltaTime;
            this.SetAlpha(FadeAlpha(this._age));
            if (this._age >= BreakRules.PieceHoldSeconds + BreakRules.PieceFadeSeconds) Destroy(this.gameObject);
        }

        private void OnDestroy()
        {
            if (this._detached) s_liveDebris = Mathf.Max(0, s_liveDebris - 1);
        }

        /// <summary>Alpha of a shard <paramref name="age"/> seconds after detaching: 1 for the hold, then linear to 0.</summary>
        public static float FadeAlpha(float age)
        {
            if (age <= BreakRules.PieceHoldSeconds) return 1f;
            return Mathf.Clamp01(1f - ((age - BreakRules.PieceHoldSeconds) / BreakRules.PieceFadeSeconds));
        }

        private void SetAlpha(float alpha)
        {
            if (!this._renderer) return;
            Color color = this._renderer.color;
            color.a = alpha;
            this._renderer.color = color;
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => s_liveDebris = 0;
    }
}
