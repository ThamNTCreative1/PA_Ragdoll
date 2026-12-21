using UnityEngine;

public class LayoutController : MonoBehaviour
{
    [SerializeField] private Camera mainCamera;
    [SerializeField] private float limitRatio;
    [SerializeField] private Vector3 porPos;
    [SerializeField] private float porSize;
    [SerializeField] private Vector3 landPos;
    [SerializeField] private float landSize;
    private float oldRatio;

    private void Start()
    {
        Fit();
    }


    private void Update()
    {
        Fit();
    }
    private void Fit()
    {
        float ratio = (float)Screen.width / Screen.height;
        if (ratio == oldRatio) return;
        oldRatio = ratio;
        if (ratio < limitRatio)
        {
            mainCamera.orthographicSize = porSize;
            mainCamera.transform.position = porPos;
        }
        else
        {
            mainCamera.orthographicSize = landSize;
            mainCamera.transform.position = landPos;
        }

    }
}
