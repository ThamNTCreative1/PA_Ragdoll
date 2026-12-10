using UnityEngine;

namespace MelonAd
{
    /// <summary>Gentle looping scale pulse (CTA buttons). Unscaled time so it keeps running after GameEnded.</summary>
    public class PulseScale : MonoBehaviour
    {
        public float amount = 0.06f;
        public float speed = 6f;

        void Update()
        {
            float s = 1f + amount * Mathf.Sin(Time.unscaledTime * speed);
            transform.localScale = new Vector3(s, s, 1f);
        }
    }
}
