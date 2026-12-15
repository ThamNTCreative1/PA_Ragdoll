using System.Collections;
using UnityEngine;
using UnityEngine.EventSystems;

// Fake PA: tay lướt qua các item đầu rồi lặp; chạm bất kỳ đâu -> CTA.
public class PlayableFlow : MonoBehaviour, IPointerDownHandler
{
    [SerializeField] private RectTransform hand;
    [SerializeField] private RectTransform[] targets;
    [LunaPlaygroundField("Hand move time", 0, "Tutorial")]
    [SerializeField] private float moveTime = 0.4f;
    [LunaPlaygroundField("Hand hold time", 1, "Tutorial")]
    [SerializeField] private float holdTime = 0.5f;


    [SerializeField] private UnityEngine.UI.Text timerText;
    [LunaPlaygroundField("Play time (s)", 2, "Timer")]
    [SerializeField] private float playTime = 32.0f;

    private bool started;
    private bool ended;
    private bool timeUp;
    private Vector3 handBaseScale;
    private float remaining;
    private int shownSec = -1;

    private void Update()
    {
        if (timeUp) return;
        float dt = Time.unscaledDeltaTime;
        if (dt > 0.1f) dt = 0.1f;
        remaining -= dt;
        if (remaining <= 0.0f)
        {
            remaining = 0.0f;
            OnTimeUp();
        }
        int sec = (int)Mathf.Ceil(remaining);
        if (sec != shownSec && timerText != null)
        {
            shownSec = sec;
            int m = sec / 60;
            int s = sec % 60;
            timerText.text = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
        }
    }

    // Hết giờ = end card: kết thúc game, tắt tay hướng dẫn; chạm vẫn ra CTA.
    private void OnTimeUp()
    {
        timeUp = true;
        StopAllCoroutines();
        if (hand != null) hand.gameObject.SetActive(false);
        if (!ended)
        {
            ended = true;
            Luna.Unity.LifeCycle.GameEnded();
        }
    }

    private void Start()
    {
        if (!started)
        {
            started = true;
            Luna.Unity.LifeCycle.GameStarted();
        }
        remaining = playTime > 1.0f ? playTime : 1.0f;
        if (hand != null && targets != null && targets.Length > 0)
        {
            handBaseScale = hand.localScale;
            hand.position = targets[0].position;
            StartCoroutine(HandLoop());
        }
    }

    private IEnumerator HandLoop()
    {
        int i = 0;
        while (true)
        {
            RectTransform t = targets[i];
            Vector3 from = hand.position;
            float dur = moveTime > 0.05f ? moveTime : 0.05f;
            float k = 0.0f;
            while (k < 1.0f)
            {
                k += Time.deltaTime / dur;
                if (k > 1.0f) k = 1.0f;
                float e = k * k * (3.0f - 2.0f * k);
                hand.position = Vector3.Lerp(from, t.position, e);
                yield return null;
            }

            // Nhấn: tay thu nhỏ, ô item nảy nhẹ
            Vector3 itemScale = t.localScale;
            float p = 0.0f;
            while (p < 1.0f)
            {
                p += Time.deltaTime / 0.25f;
                if (p > 1.0f) p = 1.0f;
                float s = Mathf.Sin(p * Mathf.PI);
                hand.localScale = handBaseScale * (1.0f - 0.2f * s);
                t.localScale = itemScale * (1.0f + 0.12f * s);
                yield return null;
            }
            hand.localScale = handBaseScale;
            t.localScale = itemScale;

            float w = 0.0f;
            while (w < holdTime)
            {
                w += Time.deltaTime;
                yield return null;
            }

            i++;
            if (i >= targets.Length) i = 0;
        }
    }

    public void OnPointerDown(PointerEventData eventData)
    {
        GoToStore();
    }

    public void GoToStore()
    {
        if (!ended)
        {
            ended = true;
            Luna.Unity.LifeCycle.GameEnded();
        }
        Debug.Log("[PlayableFlow] CTA -> InstallFullGame");
        Luna.Unity.Playable.InstallFullGame();
    }
}
