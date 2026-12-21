using UnityEngine;
using UnityEngine.UI;

// Draw protruding features above the hat using pixels from the original portrait.
public class ChristmasEars : MaskableGraphic
{
    [SerializeField] Sprite head;
    [SerializeField] Vector4 limits;
    [SerializeField] Vector4[] detailRegions;
    [SerializeField] Vector4 eyes;
    [SerializeField] bool drawEyes;
    Vector4 uv;
    public override Texture mainTexture { get { return head ? head.texture : Texture2D.whiteTexture; } }
    public void SetHead(Sprite sprite){head=sprite;SetAllDirty();}

    public void Fit(Image portrait, SPSAppearance look)
    {
        head = look.head;
        limits = look.earBounds;
        detailRegions = look.detailRegions;
        eyes = look.raisedEyes;
        drawEyes = look.hasRaisedEyes;
        rectTransform.sizeDelta = portrait.rectTransform.rect.size;
        SetAllDirty();
    }

    protected override void OnPopulateMesh(VertexHelper mesh)
    {
        mesh.Clear();
        if (!head) return;
        uv=UnityEngine.Sprites.DataUtility.GetOuterUV(head);
        AddRegion(mesh, 0, limits.x, 0, limits.y);
        AddRegion(mesh, limits.z, head.rect.width, 0, limits.w);
        if (detailRegions != null) {
            foreach (Vector4 region in detailRegions)
                AddRegion(mesh, region.x, region.z, region.y, region.w);
        }
        if (drawEyes) {
            AddEye(mesh, eyes.x, eyes.y);
            AddEye(mesh, eyes.z, eyes.w);
        }
    }

    void AddEye(VertexHelper mesh, float x, float y)
    {
        // Follow the stepped outline of the 16-pixel eye, including its dark rim.
        AddRegion(mesh, x+4, x+12, y, y+2);
        AddRegion(mesh, x+2, x+14, y+2, y+4);
        AddRegion(mesh, x, x+16, y+4, y+12);
        AddRegion(mesh, x+2, x+14, y+12, y+14);
        AddRegion(mesh, x+4, x+12, y+14, y+16);
    }

    void AddRegion(VertexHelper mesh, float left, float right, float top, float bottom)
    {
        if (bottom <= 0 || right <= left) return;
        int start = mesh.currentVertCount;
        Rect src = head.rect;
        Vector2 area = rectTransform.rect.size;
        float scale = Mathf.Min(area.x / src.width, area.y / src.height);
        for (int corner = 0; corner < 4; corner++) {
            float x = corner < 2 ? left : right;
            float y = corner == 0 || corner == 3 ? bottom : top;
            Vector2 pos = new Vector2(x - src.width * .5f, src.height * .5f - y) * scale;
            Vector2 tex = new Vector2(Mathf.Lerp(uv.x, uv.z, x / src.width),
                Mathf.Lerp(uv.w, uv.y, y / src.height));
            mesh.AddVert(pos, color, tex);
        }
        mesh.AddTriangle(start, start+1, start+2);
        mesh.AddTriangle(start, start+2, start+3);
    }
}
