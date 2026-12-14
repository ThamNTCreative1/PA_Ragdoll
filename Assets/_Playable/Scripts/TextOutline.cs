using UnityEngine;
using UnityEngine.UI;

// Viền chữ cho Luna (không dùng UI.Outline - ISS-011): các bản sao Text tối màu lệch 8 hướng,
// đặt làm sibling phía trước source. Đồng bộ chữ và bật/tắt theo source.
public class TextOutline : MonoBehaviour
{
    public Text source;
    public Text[] copies;

    void OnEnable() { Show(true); }
    void OnDisable() { Show(false); }

    void Show(bool on)
    {
        if (copies == null) return;
        for (int i = 0; i < copies.Length; i++)
            if (copies[i] != null) copies[i].gameObject.SetActive(on);
    }

    void LateUpdate()
    {
        if (copies == null || copies.Length == 0 || copies[0].text == source.text) return;
        for (int i = 0; i < copies.Length; i++) copies[i].text = source.text;
    }
}
