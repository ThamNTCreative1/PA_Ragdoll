using UnityEngine;
using UnityEngine.UI;

// Dark cover on a monster button that sweeps away like a clock hand until the monster can be dropped again.
public class DropCooldown : MonoBehaviour
{
    [SerializeField] private Image cover;

    private float duration;
    private float left;

    public bool Ready => left <= 0f;

    public void Begin(float seconds)
    {
        duration = seconds;
        left = seconds;
        Show();
    }

    private void Update()
    {
        if (Ready) return;
        left -= Time.deltaTime;
        Show();
    }

    private void Show()
    {
        cover.enabled = !Ready;
        if (!Ready) cover.fillAmount = left / duration;
    }
}
