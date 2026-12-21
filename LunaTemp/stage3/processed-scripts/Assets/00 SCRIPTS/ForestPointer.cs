using UnityEngine;
using UnityEngine.EventSystems;

public class ForestPointer : MonoBehaviour, IPointerDownHandler, IBeginDragHandler,
    IDragHandler, IEndDragHandler, IPointerUpHandler
{
    [SerializeField] private GameController game;
    private bool primaryHeld;
    private int primaryId;
    private Camera eventCamera;

    public void OnPointerDown(PointerEventData e)
    {
        game.Press(e.pointerId, e.position, e.pressEventCamera);
        if (e.pointerId > 0) return;
        primaryId = e.pointerId;
        eventCamera = e.pressEventCamera;
        primaryHeld = true;
    }

    public void OnBeginDrag(PointerEventData e) { OnDrag(e); }

    public void OnDrag(PointerEventData e)
    {
        game.Move(e.pointerId, e.position, e.pressEventCamera);
    }

    private void Update()
    {
        // Playworks can deliver a press and release without intermediate drag events.
        if (primaryHeld && Input.GetMouseButton(0))
            game.Move(primaryId, Input.mousePosition, eventCamera);
    }

    public void OnEndDrag(PointerEventData e) { OnPointerUp(e); }

    public void OnPointerUp(PointerEventData e)
    {
        if (e.pointerId == primaryId) primaryHeld = false;
        game.Release(e.pointerId);
    }

    private void OnDisable()
    {
        if (primaryHeld) game.Release(primaryId);
        primaryHeld = false;
    }
}
