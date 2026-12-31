using UnityEngine;

// After the first drop: a hand on the button of the monster that was not used yet, with the text "TRY ANOTHER".
public class TryTutorial : MonoBehaviour
{
    [SerializeField] private RectTransform hand;
    [SerializeField] private RectTransform text;
    [SerializeField] private Vector2 handOffset;
    [SerializeField] private float handPress = 0.2f;
    [SerializeField] private float textGrow = 0.1f;
    [SerializeField] private float speed = 6f;

    private float time;

    public void Show(RectTransform button)
    {
        hand.SetParent(button, false);
        hand.anchoredPosition = handOffset;
        time = 0f;
        Pulse();
        hand.gameObject.SetActive(true);
        gameObject.SetActive(true);
    }

    public void Hide()
    {
        hand.gameObject.SetActive(false);
        gameObject.SetActive(false);
    }

    private void Update()
    {
        time += Time.deltaTime;
        Pulse();
    }

    private void Pulse()
    {
        float wave = 0.5f - 0.5f * Mathf.Cos(time * speed);
        hand.localScale = Vector3.one * (1f - handPress * wave);
        text.localScale = Vector3.one * (1f + textGrow * wave);
    }
}
