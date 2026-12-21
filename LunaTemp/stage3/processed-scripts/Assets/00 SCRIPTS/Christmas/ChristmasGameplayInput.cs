using UnityEngine;
using UnityEngine.EventSystems;

public class ChristmasGameplayInput : MonoBehaviour, IPointerDownHandler, IDragHandler, IPointerUpHandler
{
    [SerializeField] ChristmasGameplay gameplay;
    public void OnPointerDown(PointerEventData e) { gameplay.OnPointerDown(e); }
    public void OnDrag(PointerEventData e) { gameplay.OnDrag(e); }
    public void OnPointerUp(PointerEventData e) { gameplay.OnPointerUp(e); }
}
