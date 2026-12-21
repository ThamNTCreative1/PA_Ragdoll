using System.Collections;
using UnityEngine;

public class LabFusion : MonoBehaviour
{
    [SerializeField] private SpriteRenderer specimen;
    [SerializeField] private Transform puppet;
    [SerializeField] private LabRagdoll motion;
    [SerializeField] private SpriteRenderer electricity;
    [SerializeField] private AudioSource shockSound;
    [SerializeField] private AudioClip transformationSound;

    [SerializeField] private GameObject choiceTitle;
    [SerializeField] private SpriteRenderer[] vials;
    [SerializeField] private Transform[] pipeMouths;

    private IEnumerator InsertVials(Sprite sprite)
    {
        float[] halfHeights = new float[vials.Length];
        Vector3[] restScales = new Vector3[vials.Length];
        for (int i = 0; i < vials.Length; i++)
        {
            Transform vial = vials[i].transform.parent;
            restScales[i] = vial.localScale;
            Rect bounds = WorldSprite.LocalBounds(vials[i]);
            halfHeights[i] = bounds.height * restScales[i].y * .5f;
            vial.localPosition = pipeMouths[i].localPosition + Vector3.up * (halfHeights[i] + 10f);
            vials[i].sprite = sprite;
            WorldSprite.Fit(vials[i], bounds);
            vial.gameObject.SetActive(true);
        }

        float revealTime = 0f;
        Color flash = new Color(.55f, 1f, 1f, .45f);
        while (revealTime < .25f)
        {
            float t = revealTime / .25f;
            float scale = t < .6f
                ? Mathf.SmoothStep(.72f, 1.16f, t / .6f)
                : Mathf.SmoothStep(1.16f, 1f, (t - .6f) / .4f);
            for (int i = 0; i < vials.Length; i++)
            {
                SpriteRenderer vial = vials[i];
                vial.transform.parent.localScale = restScales[i] * scale;
                vial.color = Color.Lerp(flash, Color.white, t);
            }
            yield return null;
            revealTime += Time.deltaTime;
        }
        for (int i = 0; i < vials.Length; i++)
        {
            vials[i].transform.parent.localScale = restScales[i];
            vials[i].color = Color.white;
        }
        float elapsed = 0f;
        while (elapsed < .7f)
        {
            elapsed += Time.deltaTime;
            float t = Mathf.SmoothStep(0f, 1f, elapsed / .7f);
            for (int i = 0; i < vials.Length; i++)
            {
                Transform vial = vials[i].transform.parent;
                float halfHeight = halfHeights[i];
                float height = Mathf.Lerp(halfHeight + 10f, -halfHeight - 3f, t);
                vial.localPosition = pipeMouths[i].localPosition + Vector3.up * height;
            }
            yield return null;
        }
        foreach (SpriteRenderer vial in vials) vial.transform.parent.gameObject.SetActive(false);
    }

    public IEnumerator Play(ForestVariant result)
    {
        choiceTitle.SetActive(false);
        yield return StartCoroutine(InsertVials(result.dnaIcon.sprite));
        specimen.enabled = false;
        puppet.gameObject.SetActive(true);
        motion.gameObject.SetActive(true);
        for (int pulse = 0; pulse < 3; pulse++)
        {
            electricity.transform.parent.gameObject.SetActive(true);
            shockSound.Play();
            motion.Shock(pulse == 1 ? -1f : 1f);
            yield return new WaitForSeconds(.25f);
            shockSound.Stop();
            electricity.transform.parent.gameObject.SetActive(false);
            if (pulse < 2) yield return new WaitForSeconds(.21f);
        }

        AudioController.Ins.PlaySFX(transformationSound);
        motion.ApplyVariant(result);
        yield return new WaitForSeconds(1.5f);
        motion.gameObject.SetActive(false);
    }
}
