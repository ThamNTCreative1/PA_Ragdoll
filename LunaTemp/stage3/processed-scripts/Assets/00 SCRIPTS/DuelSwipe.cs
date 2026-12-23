using UnityEngine;
using UnityEngine.EventSystems;

public class DuelSwipe : MonoBehaviour, IPointerDownHandler, IDragHandler, IPointerUpHandler
{
    [SerializeField] private GameController game;
    private int pointer;
    private bool tracking;
    private bool pulling;
    private bool swiped;

    private Vector2 ArenaPoint(PointerEventData data)
    {
        RectTransform surface = (RectTransform)transform;
        Vector2 size = surface.rect.size;
        return game.ToWorld(new Vector2((data.position.x / Screen.width - .5f) * size.x,
            (data.position.y / Screen.height - .5f) * size.y));
    }

    public void OnPointerDown(PointerEventData data)
    {
        if (data.button != PointerEventData.InputButton.Left || tracking) return;
        pointer = data.pointerId;
        tracking = true;
        swiped = false;
        pulling = game.BeginPull(ArenaPoint(data));
    }

    public void OnDrag(PointerEventData data)
    {
        if (!tracking || pointer != data.pointerId) return;
        // Handle the swipe once on release, leaving taps to the CTA button.
        swiped = true;
        data.eligibleForClick = false;
        if (pulling) game.Drag(ArenaPoint(data));
    }

    public void OnPointerUp(PointerEventData data)
    {
        if (!tracking || pointer != data.pointerId) return;
        tracking = false;
        if (pulling) game.EndPull(ArenaPoint(data));
        game.OnGestureReleased(swiped);
    }

    private void OnDisable()
    {
        if (tracking && pulling) game.CancelPull();
        tracking = false;
    }
}
