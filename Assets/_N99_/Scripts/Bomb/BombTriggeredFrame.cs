using UnityEngine;

namespace _Project.Scripts.Bomb
{
    /// <summary>
    /// The mine's pressed frame (source class name, script GUID and fields kept so the copied prefab binds): shows
    /// <see cref="triggeredFrame"/> from the moment the fuse starts until the blast. Called by <see cref="BombBody"/>.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class BombTriggeredFrame : MonoBehaviour
    {
        [Tooltip("The renderer whose sprite is swapped - the bomb's visible graphic.")]
        [SerializeField] private SpriteRenderer target;

        [Tooltip("Shown from the moment the fuse starts until the blast - the reference's pressed mine.")]
        [SerializeField] private Sprite triggeredFrame;

        public Sprite TriggeredFrame => this.triggeredFrame;

        public void OnBombTriggered()
        {
            if (this.target && this.triggeredFrame) this.target.sprite = this.triggeredFrame;
        }
    }
}
