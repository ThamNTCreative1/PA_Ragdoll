using UnityEngine;
using UnityEngine.EventSystems;

public class ScreenPressListener : MonoBehaviour, IPointerDownHandler
{
    [SerializeField] private LunaController luna;

    public void OnPointerDown(PointerEventData eventData)
    {
        if (eventData.button == PointerEventData.InputButton.Left)
            luna.RegisterScreenPress();
    }
}
