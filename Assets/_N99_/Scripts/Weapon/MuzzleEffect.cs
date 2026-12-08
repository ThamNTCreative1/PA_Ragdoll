using UnityEngine;

namespace _Project.Scripts.Weapon
{
    /// <summary>
    /// A gun's muzzle flash (source class name, script GUID and field): the non-looping PistolMuzzle particle
    /// hierarchy nested under the gun's muzzle point (one prefab shared by every gun). Each shot restarts it and
    /// draws every particle renderer one step above the gun's sprite, keeping the authored offsets between them.
    /// </summary>
    public sealed class MuzzleEffect : MonoBehaviour
    {
        [Tooltip("Root of the muzzle ParticleSystem hierarchy (non-looping, Play On Awake off).")]
        [SerializeField] private ParticleSystem particles;

        private ParticleSystemRenderer[] _renderers;
        private int[] _authoredOrders;

        /// <summary>Plays counted since load (play checks).</summary>
        public static int PlayCount { get; private set; }

        public void Play(SpriteRenderer gunRenderer)
        {
            if (!this.particles) return;
            if (gunRenderer) this.SortAbove(gunRenderer);
            this.particles.Stop(true);
            this.particles.Play(true);
            PlayCount++;
        }

        private void SortAbove(SpriteRenderer gunRenderer)
        {
            if (this._renderers == null)
            {
                this._renderers = this.GetComponentsInChildren<ParticleSystemRenderer>(true);
                this._authoredOrders = new int[this._renderers.Length];
                for (int i = 0; i < this._renderers.Length; i++) this._authoredOrders[i] = this._renderers[i].sortingOrder;
            }

            int baseOrder = gunRenderer.sortingOrder + 1;
            for (int i = 0; i < this._renderers.Length; i++)
            {
                ParticleSystemRenderer r = this._renderers[i];
                if (!r) continue;
                r.sortingLayerID = gunRenderer.sortingLayerID;
                r.sortingOrder = baseOrder + this._authoredOrders[i];
            }
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => PlayCount = 0;
    }
}
