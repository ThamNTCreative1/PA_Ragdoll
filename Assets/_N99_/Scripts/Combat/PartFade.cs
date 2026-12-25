using _Project.Scripts.World;
using UnityEngine;

namespace Sandbox.Combat
{
    /// <summary>
    /// Fades a loose piece (a limb that came off) out after a delay and removes it through
    /// <see cref="PlacedObjects.Despawn"/> (which destroys anything that is not a character). Stays draggable
    /// while it waits. Also hosts the alpha helper <see cref="CharacterLife"/> uses for a corpse.
    /// </summary>
    [DisallowMultipleComponent]
    public class PartFade : MonoBehaviour
    {
        private float _delay;
        private float _duration;
        private float _age;
        private SpriteRenderer[] _renderers;
        private float[] _alpha;

        /// <summary>Starts (or restarts) the fade on <paramref name="target"/>.</summary>
        public static PartFade Begin(GameObject target, float delay, float duration)
        {
            if (!target) return null;
            PartFade fade = target.GetComponent<PartFade>();
            if (!fade) fade = target.AddComponent<PartFade>();
            fade._delay = delay;
            fade._duration = Mathf.Max(0.01f, duration);
            fade._age = 0f;
            fade._renderers = null;
            return fade;
        }

        private void Update()
        {
            this._age += Time.deltaTime;
            if (this._age < this._delay) return;

            if (this._renderers == null) Capture(this.transform, out this._renderers, out this._alpha);

            float t = Mathf.Clamp01((this._age - this._delay) / this._duration);
            SetAlpha(this._renderers, this._alpha, 1f - t);
            if (t < 1f) return;
            // Back to full alpha in the same frame it leaves, so nothing it carried comes off invisible.
            SetAlpha(this._renderers, this._alpha, 1f);
            PlacedObjects.Despawn(this.gameObject);
        }

        /// <summary>
        /// The sprites under <paramref name="root"/> that belong to the body itself, with their current alpha.
        /// Skips anything attached that leaves on despawn (under an <see cref="IDespawnHandler"/>: a helmet, a
        /// held weapon) and welded gear, so those never come off half transparent.
        /// </summary>
        public static void Capture(Transform root, out SpriteRenderer[] renderers, out float[] alpha)
        {
            SpriteRenderer[] all = root.GetComponentsInChildren<SpriteRenderer>(true);
            var kept = new System.Collections.Generic.List<SpriteRenderer>(all.Length);
            for (int i = 0; i < all.Length; i++)
            {
                if (BelongsToBody(all[i].transform, root)) kept.Add(all[i]);
            }
            renderers = kept.ToArray();
            alpha = new float[renderers.Length];
            for (int i = 0; i < renderers.Length; i++) alpha[i] = renderers[i].color.a;
        }

        private static bool BelongsToBody(Transform t, Transform root)
        {
            for (Transform cur = t; cur && cur != root; cur = cur.parent)
            {
                if (cur.GetComponent<IDespawnHandler>() != null) return false;
                Sandbox.Ragdoll.RagdollPart part = cur.GetComponent<Sandbox.Ragdoll.RagdollPart>();
                if (part && part.Kind == Sandbox.Ragdoll.PartKind.Gear) return false;
            }
            // The root itself may carry a handler (it releases what the body holds); that does not exclude the body.
            return true;
        }

        /// <summary>Sets each renderer's alpha to its recorded alpha × <paramref name="factor"/>.</summary>
        public static void SetAlpha(SpriteRenderer[] renderers, float[] baseAlpha, float factor)
        {
            if (renderers == null) return;
            for (int i = 0; i < renderers.Length; i++)
            {
                SpriteRenderer sr = renderers[i];
                if (!sr) continue;
                Color c = sr.color;
                c.a = baseAlpha[i] * factor;
                sr.color = c;
            }
        }
    }
}
