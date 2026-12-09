using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Verity's expression by the share of HP left (source VerityFace, GDD Mechanic XIX §2, Config → Monster Face 2/3/4
    /// HP Threshold): above the first threshold the first face, then one face per band below it, the last one down to
    /// 0 HP. With the 75 / 50 / 25 % thresholds the face changes at three quarters, half and a quarter of the sphere's
    /// HP. The face is a child of the sphere, so it turns with the body. A dead Verity keeps the last one.
    /// </summary>
    /// <remarks>
    /// Listens to its own <see cref="MonsterHealth.Damaged"/>, and sets the sprite only when the band changes.
    /// Playable port: a monster is instantiated on placement, so the first face is shown from Start instead of the
    /// source's spawn reset.
    /// </remarks>
    [DisallowMultipleComponent]
    [RequireComponent(typeof(MonsterHealth))]
    public sealed class VerityFace : MonoBehaviour
    {
        [Tooltip("The face drawn on the sphere. Its sprite is swapped; its place on the sphere is the prefab's.")]
        [SerializeField] private SpriteRenderer face;

        [Tooltip("One face per HP band, from full health down. GD 2026-11-20: 03 excited, 02 tired, 04 uncanny, 05 anxious.")]
        [SerializeField] private Sprite[] faces = new Sprite[4];

        [Tooltip("HP shares (%) at or below which the next face shows, highest first. GDD Config -> Monster: 75, 50, 25.")]
        [SerializeField] private float[] thresholdPercents = { 75f, 50f, 25f };

        private MonsterHealth _health;
        private MonsterPartHealth _piece;
        private bool _isSubscribed;
        private int _band = -1;

        /// <summary>The band shown: 0 at full health, one more for each threshold the HP has fallen to.</summary>
        public int Band
        {
            get { return this._band; }
        }

        /// <summary>
        /// The band of <paramref name="healthShare"/> (0 to 1): how many of <paramref name="thresholdPercents"/>, highest
        /// first, it has fallen to or below. A share exactly on a threshold is already in the band below it.
        /// </summary>
        public static int BandOf(float healthShare, float[] thresholdPercents)
        {
            float percent = healthShare * 100f;
            int band = 0;
            while ((band < thresholdPercents.Length) && (percent <= thresholdPercents[band]))
            {
                band++;
            }

            return band;
        }

        /// <summary>A fresh placement: full HP, so the first face. Also subscribes, since editor tests build Verity with
        /// Instantiate, which runs no OnEnable.</summary>
        public void Initialize()
        {
            this.Subscribe();
            this.Show(0);
        }

        private void OnEnable()
        {
            this.Subscribe();
        }

        private void Start()
        {
            if (this._band < 0) this.Show(0);
        }

        private void OnDisable()
        {
            if (!this._isSubscribed) return;

            if (this._health) this._health.Damaged -= this.OnDamaged;
            this._isSubscribed = false;
        }

        private void Subscribe()
        {
            if (this._isSubscribed) return;

            this._health = this.GetComponent<MonsterHealth>();
            this._piece = this.face ? this.face.GetComponentInParent<MonsterPartHealth>() : null;
            if (!this._health) return;
            this._health.Damaged += this.OnDamaged;
            this._isSubscribed = true;
        }

        private void OnDamaged()
        {
            if (!this._piece || (this._piece.MaxHealth <= 0f)) return;

            this.Show(BandOf(this._piece.Health / this._piece.MaxHealth, this.thresholdPercents));
        }

        private void Show(int band)
        {
            if (band == this._band) return;

            this._band = band;
            if (this.face && (band < this.faces.Length) && this.faces[band]) this.face.sprite = this.faces[band];
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(SpriteRenderer faceRenderer, Sprite[] bandFaces)
        {
            this.face = faceRenderer;
            this.faces = bandFaces;
        }
#endif
    }
}
