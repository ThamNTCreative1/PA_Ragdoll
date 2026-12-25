using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Closes the hands into fists from the start of an attack's windup until it ends, by swapping each forearm's
    /// sprite (Huggy Wuggy Monster's uppercut, user 2026-11-30). Sprites only: the colliders and joints are the
    /// forearm's own and do not change.
    /// </summary>
    [RequireComponent(typeof(MonsterStance))]
    public sealed class MonsterFistSprites : MonoBehaviour
    {
        [Tooltip("Forearm renderers, each drawn with its open hand outside an attack.")]
        [SerializeField] private SpriteRenderer[] forearms = new SpriteRenderer[0];

        [Tooltip("The closed-fist sprite for each forearm, in the same order, drawn on the same canvas and pivot.")]
        [SerializeField] private Sprite[] fists = new Sprite[0];

        private MonsterStance _stance;
        private Sprite[] _openHands;
        private bool _isClosed;

        private void Awake()
        {
            this._stance = this.GetComponent<MonsterStance>();
            this._openHands = new Sprite[this.forearms.Length];
            for (int i = 0; i < this.forearms.Length; i++)
            {
                if (this.forearms[i])
                {
                    this._openHands[i] = this.forearms[i].sprite;
                }
            }
        }

        private void OnDisable()
        {
            this.Show(false);
        }

        private void LateUpdate()
        {
            bool isClosed = this._stance.IsAttacking;
            if (isClosed != this._isClosed)
            {
                this.Show(isClosed);
            }
        }

        private void Show(bool isClosed)
        {
            this._isClosed = isClosed;
            int count = Mathf.Min(this.forearms.Length, this.fists.Length);
            for (int i = 0; i < count; i++)
            {
                SpriteRenderer forearm = this.forearms[i];
                Sprite sprite = isClosed ? this.fists[i] : this._openHands[i];
                if (forearm && sprite)
                {
                    forearm.sprite = sprite;
                }
            }
        }

#if UNITY_EDITOR
        /// <summary>Editor builder hook: the forearms and their fists, in matching order.</summary>
        public void EditorConfigure(SpriteRenderer[] forearmRenderers, Sprite[] fistSprites)
        {
            this.forearms = forearmRenderers;
            this.fists = fistSprites;
        }
#endif
    }
}
