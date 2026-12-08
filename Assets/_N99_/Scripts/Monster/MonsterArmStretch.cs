using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Telescopes a forearm out along its own axis (Mama Long Legs' sweep, GD 2026-12-01) without touching the joint:
    /// the elbow hinge stays where it is, and only what hangs past it moves. The far segment and the hand slide down by
    /// the stretch, the filler segments hidden under the near segment spread evenly over the gap they leave, and the
    /// collider grows to cover the whole length, so what the stretched arm touches it hits.
    /// <para>
    /// Re-anchoring the hinge instead would make Unity recreate the joint mid-swing and re-base its limits, so the
    /// stretch is visual and collider-only; the forearm's mass stays where it was.
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MonsterArmStretch : MonoBehaviour
    {
        [Tooltip("The far segment and the hand: slid down the forearm's axis by the stretch.")]
        [SerializeField] private Transform[] sliding = new Transform[0];

        [Tooltip("Segments hidden under the near segment at rest, spread over the gap while stretched.")]
        [SerializeField] private Transform[] fillers = new Transform[0];

        [Tooltip("The collider from the elbow to the fingertips; its far end follows the hand.")]
        [SerializeField] private BoxCollider2D reach;

        [Tooltip("Local distance from the elbow to the far segment's top at rest, units: the gap the fillers fill opens below it.")]
        [Min(0f)]
        [SerializeField] private float gapTop;

        private Vector3[] _slidingRest = new Vector3[0];
        private Vector2 _reachSize;
        private Vector2 _reachOffset;
        private bool _hasRest;

        /// <summary>The current stretch, local units along the forearm.</summary>
        public float Stretch { get; private set; }

        /// <summary>Slides the hand out by <paramref name="worldUnits"/> along the forearm (0 = at rest). Cheap when
        /// unchanged, so the attack may call it every step.</summary>
        public void SetStretch(float worldUnits)
        {
            float scale = Mathf.Abs(this.transform.lossyScale.y);
            float stretch = (scale > 0f) ? Mathf.Max(0f, worldUnits / scale) : 0f;
            if (Mathf.Approximately(stretch, this.Stretch)) return;

            this.CaptureRest();
            this.Stretch = stretch;
            for (int i = 0; i < this.sliding.Length; i++)
            {
                if (this.sliding[i]) this.sliding[i].localPosition = this._slidingRest[i] + new Vector3(0f, -stretch, 0f);
            }

            // Filler k of n sits at k/(n+1) of the way from the elbow to the slid far segment: under the near segment
            // at rest, butting end to end at full stretch.
            int count = this.fillers.Length;
            for (int k = 0; k < count; k++)
            {
                if (!this.fillers[k]) continue;
                float share = (k + 1f) / (count + 1f);
                this.fillers[k].localPosition = new Vector3(0f, -(this.gapTop + stretch) * share, 0f);
            }

            if (!this.reach) return;
            this.reach.size = new Vector2(this._reachSize.x, this._reachSize.y + stretch);
            this.reach.offset = new Vector2(this._reachOffset.x, this._reachOffset.y - (stretch * 0.5f));
        }

        private void CaptureRest()
        {
            if (this._hasRest) return;
            this._hasRest = true;
            this._slidingRest = new Vector3[this.sliding.Length];
            for (int i = 0; i < this.sliding.Length; i++)
            {
                if (this.sliding[i]) this._slidingRest[i] = this.sliding[i].localPosition;
            }
            if (!this.reach) return;
            this._reachSize = this.reach.size;
            this._reachOffset = this.reach.offset;
        }

        private void OnDisable()
        {
            // A pooled or severed arm comes back at rest.
            if (this._hasRest) this.SetStretch(0f);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(Transform[] slidingParts, Transform[] fillerParts, BoxCollider2D reachCollider, float restGapTop)
        {
            this.sliding = slidingParts;
            this.fillers = fillerParts;
            this.reach = reachCollider;
            this.gapTop = restGapTop;
        }
#endif
    }
}
