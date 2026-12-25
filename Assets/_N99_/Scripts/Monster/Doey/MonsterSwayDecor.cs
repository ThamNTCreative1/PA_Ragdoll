using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Sways a monster's rigid ornaments (the three arms on Evil Doey's back): each a sprite with no body or collider,
    /// turned a few degrees about its own pivot and its drawn angle, out of step with the others. Frozen, they hold
    /// still; on a dead rig they ease back to the drawn pose. They take the colour of the piece they sit on, so a tint
    /// on the body is on them.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MonsterSwayDecor : MonoBehaviour
    {
        // How fast the sway dies on a dead rig and returns on a live one, per second.
        private const float FadeRate = 2f;

        /// <summary>One ornament.</summary>
        [Serializable]
        public struct Piece
        {
            public Transform transform;
            public SpriteRenderer sprite;

            [Tooltip("Sway about the drawn angle, degrees each way.")]
            public float degrees;

            [Tooltip("Where in the cycle this piece's sway starts, 0..1.")]
            public float lag;
        }

        [SerializeField] private Piece[] pieces = new Piece[0];

        [Tooltip("The sprite of the piece the ornaments sit on, whose colour they copy.")]
        [SerializeField] private SpriteRenderer tint;

        [SerializeField] private CatnapStance stance;

        [Tooltip("Sway cycles per second.")]
        [Min(0f)]
        [SerializeField] private float swayHertz = 0.83f;

        private Quaternion[] _rest = new Quaternion[0];
        private float _clock;
        private float _life = 1f;

        private void Awake()
        {
            this._rest = new Quaternion[this.pieces.Length];
            for (int i = 0; i < this.pieces.Length; i++)
            {
                if (this.pieces[i].transform) this._rest[i] = this.pieces[i].transform.localRotation;
            }
        }

        private void LateUpdate()
        {
            this.CopyColour();

            float dt = Time.deltaTime;
            bool isDown = this.stance && this.stance.IsCollapsed;
            this._life = Mathf.MoveTowards(this._life, isDown ? 0f : 1f, FadeRate * dt);
            this._clock = Mathf.Repeat(this._clock + (this.swayHertz * dt), 1f);
            for (int i = 0; i < this.pieces.Length; i++)
            {
                Piece piece = this.pieces[i];
                if (!piece.transform) continue;

                float angle = piece.degrees * this._life * Mathf.Sin(2f * Mathf.PI * (this._clock - piece.lag));
                piece.transform.localRotation = this._rest[i] * Quaternion.Euler(0f, 0f, angle);
            }
        }

        private void CopyColour()
        {
            if (!this.tint) return;

            Color colour = this.tint.color;
            for (int i = 0; i < this.pieces.Length; i++)
            {
                SpriteRenderer sprite = this.pieces[i].sprite;
                if (sprite && (sprite.color != colour)) sprite.color = colour;
            }
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(Piece[] ornaments, SpriteRenderer bodySprite, CatnapStance body)
        {
            this.pieces = ornaments;
            this.tint = bodySprite;
            this.stance = body;
        }
#endif
    }
}
