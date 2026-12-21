using UnityEngine;


// The outer sprite and the exposed tissue share the same pixel grid.
public sealed class ChristmasPartDamage
{
    public readonly Sprite sprite;
    readonly Texture2D surface;
    readonly Color[] pixels;
    readonly Color[] tissue;
    readonly bool[] stained;
    readonly System.Collections.Generic.List<int> acidCuts=new System.Collections.Generic.List<int>();
    readonly int width, height;
    readonly bool torso;
    readonly int firstSideRow,lastSideRow;
    int lastScuff=-1;
    struct WoundPixel
    {
        public int index;
        public float due;
        public Color color;
        public bool stainOnly;
    }
    readonly System.Collections.Generic.List<WoundPixel> pending=new System.Collections.Generic.List<WoundPixel>();
    float elapsed;
    public readonly Sprite foreground;
    readonly Texture2D detailTexture;
    readonly Color[] mask, detailPixels;
    public ChristmasPartDamage(Sprite source,bool torso=false,Sprite detailMask=null)
    {
        this.torso=torso;
        Texture2D texture=source.texture;
        width=texture.width;
        height=texture.height;
        pixels=texture.GetPixels(0,0,width,height);
        tissue=new Color[pixels.Length];
        stained=new bool[pixels.Length];
        int bottom=height,top=-1;
        for(int y=0;y<height;y++)for(int x=0;x<width;x++){
            int k=y*width+x;
            Color skin=pixels[k];
            if(skin.a<=0)continue;
            bottom=Mathf.Min(bottom,y);top=Mathf.Max(top,y);
            // Short, staggered fibres with the shading of the SPS body part.
            int grain=((x/2)*37+(y/2)*19+(x/4)*(y/3)*11)%29;
            float light=Mathf.Clamp01(.18f+skin.grayscale*.36f+grain/68f);
            Color inner=Color.Lerp(new Color(.22f,.035f,.06f),new Color(.65f,.13f,.12f),light);
            if((x/2+(y/2)*2+(y/6))%9==0)inner=Color.Lerp(inner,new Color(.78f,.36f,.31f),.35f);
            inner.a=skin.a;
            tissue[k]=inner;
        }
        if (detailMask) {
            mask=detailMask.texture.GetPixels();
            detailPixels=new Color[mask.Length];
            detailTexture=new Texture2D(width,height,TextureFormat.RGBA32,false);
            detailTexture.filterMode=FilterMode.Point;
            foreground=Sprite.Create(detailTexture,new Rect(0,0,width,height),new Vector2(.5f,.5f),source.pixelsPerUnit,0,SpriteMeshType.FullRect);
            UpdateDetails();
        }
        int margin=Mathf.Max(1,(top-bottom+1)/6);
        firstSideRow=bottom+margin;lastSideRow=top-margin;
        surface=new Texture2D(width,height,TextureFormat.RGBA32,false);
        surface.filterMode=FilterMode.Point;
        surface.wrapMode=TextureWrapMode.Clamp;
        surface.SetPixels(pixels);
        surface.Apply(false);
        sprite=Sprite.Create(surface,new Rect(0,0,width,height),new Vector2(.5f,.5f),
            source.pixelsPerUnit,0,SpriteMeshType.FullRect);
    }
    public void Cut([Bridge.Ref] Vector2 uv,float radius,bool chipEdge)
    {
        int cx=Mathf.Clamp(Mathf.FloorToInt(uv.x*width),0,width-1);
        int cy=Mathf.Clamp(Mathf.FloorToInt(uv.y*height),0,height-1);
        StartEdgeWound(cx,cy,radius,chipEdge);
        Advance(0);
    }

    void StartEdgeWound(int cx,int cy,float radius,bool chipEdge)
    {
        if(torso){
            CutTorsoSide(cx,cy,radius,chipEdge);
            return;
        }
        int best=int.MaxValue, side=-1, edgeX=0, edgeY=0;
        for(int direction=0;direction<4;direction++){
            bool horizontal=direction<2;
            int lanes=horizontal?height:width, depth=horizontal?width:height;
            for(int lane=0;lane<lanes;lane++){
                for(int step=0;step<depth;step++){
                    int along=direction%2==0?step:depth-1-step;
                    int x=horizontal?along:lane,y=horizontal?lane:along;
                    if(pixels[y*width+x].a<=0)continue;
                    int dx=x-cx,dy=y-cy,distance=dx*dx+dy*dy;
                    if(distance<best){best=distance;side=direction;edgeX=x;edgeY=y;}
                    break;
                }
            }
        }
        if(side<0)return;
        bool across=side<2;
        int inward=side%2==0?1:-1;
        int halfSpan=Mathf.Max(2,Mathf.RoundToInt(radius*.85f));
        for(int offset=-halfSpan;offset<=halfSpan;offset++){
            int lane=(across?edgeY:edgeX)+offset;
            if(lane<0||lane>=(across?height:width))continue;
            int depth=across?width:height;
            int bite=offset < -halfSpan/2?2:offset>halfSpan/2?halfSpan:halfSpan+2;
            int pos=inward>0?0:depth-1;
            int stride=across?inward:inward*width;
            int index=across?lane*width+pos:pos*width+lane;
            while(pos>=0 && pos<depth && pixels[index].a<=0){pos+=inward;index+=stride;}
            if(Mathf.Abs(pos-(across?edgeX:edgeY))>halfSpan)continue;
            for(int layer=0;layer<bite+2*halfSpan+2 && pos>=0 && pos<depth;layer++,pos+=inward,index+=stride){
                if(pixels[index].a<=0)break;
                Color color=tissue[index];
                if(chipEdge && layer<bite-1)color=Color.clear;
                QueueWoundPixel(index,color,layer,bite);
            }
        }
    }

    void CutTorsoSide(int hitColumn,int hitRow,float radius,bool chipEdge)
    {
        if(firstSideRow>lastSideRow)return;
        int span=Mathf.Max(1,Mathf.RoundToInt(radius*.68f));
        int anchor=Mathf.Clamp(hitRow,firstSideRow,lastSideRow);
        bool fromLeft=hitColumn==width/2?Random.value<.5f:hitColumn<width/2;
        int halfSpan=Mathf.Min(span,(lastSideRow-firstSideRow)/2);
        int low=firstSideRow+halfSpan,high=lastSideRow-halfSpan;
        int centre=Random.Range(Mathf.Clamp(anchor-span*2,low,high),Mathf.Clamp(anchor+span*2,low,high)+1);
        int bite=span;
        SpreadShirtBlood(centre,span,fromLeft);
        int nextStep=centre-halfSpan+Random.Range(1,4);
        for(int y=centre-halfSpan;y<=centre+halfSpan;y++){
            if(y==nextStep){
                bite=Mathf.Clamp(bite+Random.Range(-2,3),Mathf.Max(1,span-2),span+2);
                nextStep+=Random.Range(1,4);
            }
            int row=y*width,left=0,right=width-1;
            while(left<=right && tissue[row+left].a<=0)left++;
            while(right>=left && tissue[row+right].a<=0)right--;
            int inset=(right-left+1)/3;
            int direction=fromLeft?1:-1;
            int start=fromLeft?left:right;
            int depth=0;
            while(depth<inset && pixels[row+start+direction*depth].a<=0)depth++;
            int layers=Mathf.Min(inset-depth,bite+span+2);
            for(int layer=0;layer<layers;layer++){
                int index=row+start+direction*(depth+layer);
                if(pixels[index].a<=0)break;
                Color color=chipEdge && layer<bite?Color.clear:tissue[index];
                QueueWoundPixel(index,color,layer,bite);
            }
        }
    }

    void SpreadShirtBlood(int centre,int span,bool fromLeft)
    {
        // Two-texel dabs stay legible at gameplay scale. Roll once per dab so
        // neighbouring pixels share a stain and some of the fabric shows through.
        int reach=Mathf.Min(width/2+1,4*span+6);
        int centreY=centre+Random.Range(-span,span+1);
        int slant=Random.value<.5f?-1:1;
        for(int depth=0;depth<reach;depth+=2){
            int mid=centreY+slant*(depth/4);
            int spread=2*span+5-depth/5;
            for(int y=mid-spread;y<=mid+spread;y+=2){
                float chance=.78f-.26f*depth/reach-.25f*Mathf.Abs(y-mid)/spread;
                if(Random.value>chance)continue;
                for(int row=Mathf.Max(firstSideRow,y);row<=Mathf.Min(lastSideRow,y+1);row++){
                    int direction=fromLeft?1:-1;
                    int x=fromLeft?0:width-1;
                    while(x>=0 && x<width && tissue[row*width+x].a<=0)x+=direction;
                    x+=depth*direction;
                    for(int col=0;col<2;col++,x+=direction){
                        if(x<0||x>=width||(fromLeft?x>=width/2:x<width/2))break;
                        int index=row*width+x;
                        if(pixels[index].a>0&&!stained[index])
                            pending.Add(new WoundPixel{index=index,stainOnly=true,due=elapsed+.028f*(depth+col)});
                    }
                }
            }
        }
    }

    void QueueWoundPixel(int index,[Bridge.Ref] Color color,int layer,int bite)
    {
        float due=elapsed+.028f*layer;
        if(layer<=bite)
            pending.Add(new WoundPixel{index=index,color=color,due=due});
        if(color.a>0 && !stained[index] && Random.value<(layer<=bite ? 0.7f : 0.45f))
            pending.Add(new WoundPixel{index=index,stainOnly=true,due=due});
    }

    public void Advance(float dt)
    {
        if(pending.Count==0)return;
        elapsed+=dt;
        int keep=0;
        bool changed=false;
        for(int i=0;i<pending.Count;i++){
            WoundPixel p=pending[i];
            if(p.due>elapsed){pending[keep++]=p;continue;}
            if(pixels[p.index].a<=0)continue;
            Color baseColor=p.color;
            if(p.stainOnly){
                if(stained[p.index])continue;
                stained[p.index]=true;
                baseColor=pixels[p.index];
            }
            if(stained[p.index] && baseColor.a>0)
                baseColor=Color.Lerp(baseColor,new Color(.59f,.065f,.07f,baseColor.a),.55f);
            pixels[p.index]=baseColor;
            changed=true;
        }
        pending.RemoveRange(keep,pending.Count-keep);
        if(changed){surface.SetPixels(pixels);surface.Apply(false);UpdateDetails();}
        if(keep==0)elapsed=0;
    }
    // origin and axes locate texel centres in the gameplay frame, including limb rotation.
    public bool TouchLiquid([Bridge.Ref] Vector2 origin,[Bridge.Ref] Vector2 axisX,[Bridge.Ref] Vector2 axisY,Rect pool,int fluid,out float contactX)
    {
        int submerged=0;
        float sumX=0;
        bool changed=false;
        for(int y=0;y<height;y++){
            Vector2 point=origin+y*axisY;
            for(int x=0;x<width;x++,point+=axisX){
                int index=y*width+x;
                if(pixels[index].a<=0||!pool.Contains(point))continue;
                submerged++;
                sumX+=point.x;
                if(fluid==2){
                    bool edge=x==0||x==width-1||y==0||y==height-1||
                        pixels[index-1].a==0||pixels[index+1].a==0||
                        pixels[index-width].a==0||pixels[index+width].a==0;
                    if(edge && Random.value<.18f){
                        int left=x-x%2,bottom=y-y%2;
                        for(int row=bottom;row<Mathf.Min(bottom+2,height);row++){
                            for(int col=left;col<Mathf.Min(left+2,width);col++){
                                int cut=row*width+col;
                                if(pixels[cut].a>0 && pool.Contains(point+(col-x)*axisX+(row-y)*axisY))
                                    acidCuts.Add(cut);
                            }
                        }
                    }
                    continue;
                }
                if(fluid==1||Random.value>.24f)continue;
                Color c=pixels[index];
                float shade=.12f+tissue[index].r*.38f;
                Color target=new Color(shade,shade*.43f,shade*.22f,c.a);
                pixels[index]=Color.Lerp(c,target,.78f);
                changed=true;
            }
        }
        if(acidCuts.Count>0){
            foreach(int cut in acidCuts)pixels[cut]=Color.clear;
            acidCuts.Clear();
            changed=true;
        }
        if(changed){surface.SetPixels(pixels);surface.Apply(false);UpdateDetails();}
        contactX=submerged==0?0:sumX/submerged;
        return submerged>0;
    }

    void UpdateDetails() {
        if (!detailTexture) return;
        for(int i=0;i<mask.Length;i++) detailPixels[i]=mask[i].a>0 ? pixels[i] : Color.clear;
        detailTexture.SetPixels(detailPixels);
        detailTexture.Apply(false);
    }
    public void Dispose(){Object.Destroy(sprite);Object.Destroy(surface);if(foreground)Object.Destroy(foreground);if(detailTexture)Object.Destroy(detailTexture);}
    public void Scuff(int count,float woundScale=1f)
    {
        for(int n=0;n<count;n++){
            int seed=Random.Range(0,pixels.Length);
            int extent=Mathf.RoundToInt((count==2?5:4)*woundScale);
            if(lastScuff>=0 && Random.value<.7f){
                int x=Mathf.Clamp(lastScuff%width+Random.Range(-extent,extent+1),0,width-1);
                int y=Mathf.Clamp(lastScuff/width+Random.Range(-extent,extent+1),0,height-1);
                if(pixels[y*width+x].a>0)seed=y*width+x;
            }
            int scanned=0;
            while(pixels[seed].a<=0 && scanned++<pixels.Length)seed=(seed+1)%pixels.Length;
            if(pixels[seed].a<=0)break;
            StartEdgeWound(seed%width,seed/width,extent,false);
            lastScuff=seed;
            if(torso)break;
        }
        Advance(0);
    }
}

[System.Serializable]
public class SPSAppearance
{
    public Sprite foreground;
    public Sprite elfPortrait, santaPortrait;
    public Sprite head, body, leftArm, rightArm, leftLeg, rightLeg;
    [Tooltip("Move the portrait toward the neck, in head sprite pixels.")]
    public float headInset;
    [Tooltip("Santa suit fitted to this character: body, right arm, left arm, right leg, left leg.")]
    public Sprite[] santaClothing;
    [Tooltip("Elf uniform fitted to this character: body, right arm, left arm, right leg, left leg.")]
    public Sprite[] elfClothing;
    [Tooltip("Beard centre X and top Y, in pixels from the head sprite's top left.")]
    public Vector2 beardAnchor;
    [Tooltip("Beard width and height in head sprite pixels.")]
    public Vector2 beardSize;
    [Tooltip("Centre of the hat brim in head sprite pixels, measured from the top left.")]
    public Vector2 brimAnchor;
    [Tooltip("Horizontal adjustment of the elf hat in head sprite pixels.")]
    public float elfBrimOffsetX;
    [Tooltip("Additional downward offset of the Santa brim in head sprite pixels.")]
    public float santaBrimDrop;
    public const float YellowHatPixelWidth = 55f;
    [Tooltip("Ear regions in head pixels: left ear right edge and depth, right ear left edge and depth.")]
    public Vector4 earBounds;
    [Tooltip("Additional foreground details in head pixels: left, top, right, bottom.")]
    public Vector4[] detailRegions;
    [Tooltip("Top-left pixels of the raised eyes (left X/Y, right X/Y).")]
    public Vector4 raisedEyes;
    public bool hasRaisedEyes;

    public void FitHat(RectTransform portrait, RectTransform hat, bool santa)
    {
        Vector2 pixels = head.rect.size;
        Vector2 area = portrait.rect.size;
        float portraitScale = Mathf.Min(area.x / pixels.x, area.y / pixels.y);
        float scale = portraitScale / hat.parent.localScale.y;
        // Exclude the transparent margins and compensate for the accessory group's scale.
        float paintedColumns = santa ? 14f : 15f;
        float texel = YellowHatPixelWidth * portraitScale * (head.pixelsPerUnit / 100f)
            / (paintedColumns * hat.parent.localScale.x);
        Vector2 hatPixels = santa ? new Vector2(17, 13) : new Vector2(17, 14);
        Vector2 brimBottom = santa ? new Vector2(9, 12) : new Vector2(11, 9);
        hat.sizeDelta = hatPixels * texel;
        Vector2 centre = (brimAnchor - pixels * .5f) * scale - (brimBottom - hatPixels * .5f) * texel;
        if (santa) centre.y += santaBrimDrop * scale;
        else centre.x += elfBrimOffsetX * scale;
        hat.anchoredPosition = new Vector2(centre.x, -centre.y);
    }

    public void FitBeard(RectTransform portrait, RectTransform beard)
    {
        Vector2 pixels = head.rect.size;
        Vector2 area = portrait.rect.size;
        float scale = Mathf.Min(area.x / pixels.x, area.y / pixels.y) / beard.parent.localScale.y;
        beard.sizeDelta = beardSize * scale;
        beard.anchoredPosition = new Vector2(beardAnchor.x - pixels.x * .5f,
            pixels.y * .5f - beardAnchor.y - beardSize.y * .5f) * scale;
    }
}

public class ChristmasActor : MonoBehaviour
{
    public const int HeadPart = 0, Body = 1, RightArm = 2, LeftArm = 3, RightLeg = 4, LeftLeg = 5;
    const int PartCount = 6;
    const float Units = 175f;
    public ChristmasWorldSprite head, torso;
    public ChristmasWorldSprite[] arms, legs;
    public RectTransform face, chest;
    public RectTransform[] limb;
    public GameObject santaHead, elfHead;
    [SerializeField] RectTransform santaHat, elfHat;
    [SerializeField] ChristmasWorldSprite ears;
    public RectTransform beard;
    public ChristmasWorldSprite[] skin;
    [SerializeField] RectTransform rightWristRope, leftWristRope;
    readonly Vector2[] ropeAnchor = new Vector2[2];
    readonly float[] ropeLength = new float[2];

    // Each pair is a rigid axis. Its endpoints never act as separate limb segments.
    readonly Vector2[] position = new Vector2[PartCount * 2];
    readonly Vector2[] previous = new Vector2[PartCount * 2];
    readonly Vector2[] pose = new Vector2[PartCount * 2];
    readonly bool[] detached = new bool[PartCount];
    static readonly float[] length = { .6f, .55f, .6f, .6f, .5f, .5f };
    bool hanging;
    float headInset;
    RectTransform wornHat;
    bool hatLoose;
    Vector2 hatPosition,hatVelocity;
    float hatAngle,hatSpin;
    public Vector2 Head { get { return Center(HeadPart); } }
    public Vector2 Chest { get { return position[Body * 2]; } }
    public Vector2 Hand { get { return position[LeftArm * 2 + 1]; } }

    public void DeflectHand([Bridge.Ref] Vector2 offset)
    {
        int wrist = LeftArm * 2 + 1;
        Vector2 shoulder = position[wrist - 1];
        Vector2 direction = Hand + offset - shoulder;
        if (direction.sqrMagnitude < .001f) return;
        position[wrist] = shoulder + direction.normalized * (length[LeftArm] * Units);
        previous[wrist] = position[wrist];
        Draw();
    }

    Vector2 Center(int part)
    {
        float fraction = part == Body ? .30f / .55f : .5f;
        Vector2 centre=Vector2.Lerp(position[part*2], position[part*2+1], fraction);
        if(part==HeadPart && headInset!=0)
            centre+=(position[1]-position[0]).normalized*headInset;
        return centre;
    }
    // HingeJoint2D.connectedAnchor from the SPS MZ prefabs, expressed on the torso axis.
    Vector2 Socket(int part)
    {
        Vector2 top = Chest;
        Vector2 down = (position[Body*2+1] - top).normalized;
        if (part == HeadPart) return top;
        if (part == RightArm || part == LeftArm) return top + down * (.05f * Units);
        Vector2 right = new Vector2(-down.y, down.x);
        return position[Body*2+1] + right * ((part == RightLeg ? .07f : -.07f) * Units);
    }
    public static Vector2 SpriteSize(Sprite sprite) { return sprite.rect.size * (Units / sprite.pixelsPerUnit); }
    static void SetSprite(ChristmasWorldSprite image, Sprite sprite)
    {
        image.sprite = sprite;
        image.rectTransform.sizeDelta = SpriteSize(sprite);
    }
    public void Pose(SPSAppearance look, int outfit, [Bridge.Ref] Vector2 anchor, bool suspended)
    {
        gameObject.SetActive(true);
        hanging = suspended;
        hatLoose=false;
        wornHat=outfit==1?santaHat:outfit==2?elfHat:null;
        if(wornHat)wornHat.localRotation=Quaternion.identity;
        Sprite[] clothes = outfit == 1 ? look.santaClothing : outfit == 2 ? look.elfClothing : null;
        SetSprite(head, look.head);
        headInset=look.headInset*Units/look.head.pixelsPerUnit;
        SetSprite(torso, clothes == null ? look.body : clothes[0]);
        SetSprite(arms[0], clothes == null ? look.rightArm : clothes[1]);
        SetSprite(arms[1], clothes == null ? look.leftArm : clothes[2]);
        SetSprite(legs[0], clothes == null ? look.rightLeg : clothes[3]);
        SetSprite(legs[1], clothes == null ? look.leftLeg : clothes[4]);
        santaHead.SetActive(outfit==1); elfHead.SetActive(outfit==2);
        santaHat.gameObject.SetActive(outfit==1);
        float hatScale=head.rectTransform.sizeDelta.y/64f;
        santaHead.transform.localScale=elfHead.transform.localScale=Vector3.one*hatScale;
        if(outfit==1 || outfit==2)look.FitHat(head.rectTransform,outfit==1?santaHat:elfHat,outfit==1);
        ears.gameObject.SetActive(outfit != 0);
        DetailMask = outfit != 0 ? look.foreground : null;
        if (DetailMask) {
            ears.sprite = DetailMask;
            ears.rectTransform.sizeDelta = head.rectTransform.rect.size;
            ears.rectTransform.anchoredPosition = head.rectTransform.anchoredPosition;
        }
        if(outfit==1)look.FitBeard(head.rectTransform,beard);
        position[2]=anchor;
        position[3]=anchor+Vector2.down*(length[Body]*Units);
        for(int part=0;part<PartCount;part++){
            detached[part]=false;
            if(part==Body)continue;
            Vector2 socket=Socket(part);
            if(part==HeadPart){
                position[0]=socket+Vector2.up*(length[part]*Units);
                position[1]=socket;
            }else{
                Vector2 direction=Vector2.down;
                if(suspended && part<=LeftArm)
                    direction=new Vector2(part==RightArm?-58:58,73).normalized;
                position[part*2]=socket;
                position[part*2+1]=socket+direction*(length[part]*Units);
            }
        }
        for(int i=0;i<position.Length;i++)pose[i]=previous[i]=position[i];
        if(hanging){
            SetUpRope(rightWristRope, RightArm);
            SetUpRope(leftWristRope, LeftArm);
        }
        Tint(Color.white);Draw();
    }
    public void Tint([Bridge.Ref] Color color){foreach(var image in skin)image.color=color;ears.color=color;}
    public Sprite DetailMask { get; private set; }
    public void SetDamagedSprite(int part,ChristmasPartDamage damage){
        PartImage(part).sprite=damage.sprite;
        if(part==HeadPart && DetailMask)ears.sprite=damage.foreground;
    }
    public ChristmasWorldSprite PartImage(int part)
    {
        if(part==HeadPart)return head;
        if(part==Body)return torso;
        return part<=LeftArm?arms[part-RightArm]:legs[part-RightLeg];
    }
    public void TintPart(int part, [Bridge.Ref] Color color)
    {
        PartImage(part).color=color;
        if(part==HeadPart)ears.color=color;
    }
    public int Nearest([Bridge.Ref] Vector2 point,out float distance,out Vector2 onBody,out Vector2 movement,float time=1f)
    {
        onBody=point;movement=Vector2.zero;
        distance=float.MaxValue;int closest=Body;
        for(int part=0;part<PartCount;part++){
            if(detached[part])continue;
            int a=part*2,b=a+1;
            Vector2 from=Vector2.Lerp(previous[a],position[a],time);
            Vector2 axis=Vector2.Lerp(previous[b],position[b],time)-from;
            float fraction=Mathf.Clamp01(Vector2.Dot(point-from,axis)/Mathf.Max(1,axis.sqrMagnitude));
            float d=(point-from-axis*fraction).magnitude;
            if(d<distance){
                closest=part;distance=d;
                onBody=from+axis*fraction;
                movement=Vector2.Lerp(position[a]-previous[a],position[b]-previous[b],fraction);
            }
        }
        return closest;
    }
    public void Impact(int part, [Bridge.Ref] Vector2 contact, [Bridge.Ref] Vector2 impulse)
    {
        int a = part * 2;
        Vector2 axis = position[a + 1] - position[a];
        float t = Mathf.Clamp01(Vector2.Dot(contact - position[a], axis) / Mathf.Max(1, axis.sqrMagnitude));
        previous[a] -= impulse * (1 - t);
        previous[a + 1] -= impulse * t;
    }
    public void Detach(int part, [Bridge.Ref] Vector2 kick)
    {
        if(detached[part])return;
        detached[part] = true;
        previous[part * 2] -= kick;
        previous[part * 2 + 1] -= kick * .7f;
    }
    public bool IsDetached(int part){return detached[part];}
    public Vector2 AttachmentPoint(int part){return Socket(part);}
    public void ReleaseHat([Bridge.Ref] Vector2 direction)
    {
        if(!wornHat||hatLoose)return;
        hatLoose=true;
        hatPosition=face.parent.InverseTransformPoint(wornHat.position);
        hatAngle=wornHat.eulerAngles.z-face.parent.eulerAngles.z;
        hatVelocity=direction.normalized*130+Vector2.up*175;
        hatSpin=direction.x<0?210:-210;
    }
    void SetUpRope(RectTransform rope, int arm)
    {
        int index = arm - RightArm;
        ropeAnchor[index] = chest.parent.InverseTransformPoint(rope.position);
        ropeLength[index] = Vector2.Distance(ropeAnchor[index], pose[arm*2+1]) + 3;
    }
    void LimitRope(int arm)
    {
        int index = arm - RightArm, hand = arm*2+1;
        Vector2 anchor = ropeAnchor[index];
        position[hand] = anchor + Vector2.ClampMagnitude(position[hand] - anchor, ropeLength[index]);
    }
    void DrawRope(RectTransform rope, int arm)
    {
        if (!rope) return;
        rope.gameObject.SetActive(hanging);
        if (!hanging) return;
        int index = arm - RightArm;
        Vector2 delta = position[arm*2+1] - ropeAnchor[index];
        rope.sizeDelta = new Vector2(delta.magnitude, rope.sizeDelta.y);
        rope.localRotation = Quaternion.Euler(0, 0, Mathf.Atan2(delta.y, delta.x)*Mathf.Rad2Deg);
    }
    public void RaiseForDrop(float height)
    {
        for(int i=0;i<position.Length;i++){
            position[i].y+=height;
            previous[i].y+=height;
        }
        Draw();
    }
    public void Toss([Bridge.Ref] Vector2 impulse){for(int i=0;i<position.Length;i++)previous[i]=position[i]-impulse;}
    public void Buoyancy(float surface,float lift,float dt,float entryDrag){
        for(int i=0;i<position.Length;i++){
            if(Mathf.Abs(position[i].x)>150)continue;
            float depth=Mathf.Clamp01(.5f+(surface-position[i].y)/34f);
            if(depth<=0)continue;
            Vector2 movement=position[i]-previous[i];
            float drag=movement.y<0?entryDrag:6f;
            movement=(movement+Vector2.up*(lift*depth*dt*dt))/(1f+drag*depth*dt);
            previous[i]=position[i]-movement;
        }
    }
    public void Step(float dt,bool holdPose,bool pit,bool alive,int grip,Vector2 target)
    {
        for(int i=0;i<position.Length;i++){
            Vector2 v=(position[i]-previous[i])*.98f;
            previous[i]=position[i];position[i]+=v+Vector2.down*(1000*dt*dt);
            if(holdPose&&!hanging&&!detached[i/2])position[i]=Vector2.Lerp(position[i],pose[i],.12f);
        }
        if(holdPose && hanging && alive && !detached[HeadPart]){
            // Recover the head angle around the neck while the torso swings freely.
            Vector2 upright = position[1] + (position[2]-position[3]).normalized * (length[HeadPart]*Units);
            position[0] = Vector2.Lerp(position[0], upright, .025f);
        }
        for(int iteration=0;iteration<8;iteration++){
            for(int part=0;part<PartCount;part++){
                int a=part*2,b=a+1;
                Vector2 axis=position[b]-position[a];
                float d=axis.magnitude;
                if(d>.001f){
                    Vector2 correction=axis*(.5f*(d-length[part]*Units)/d);
                    position[a]+=correction;position[b]-=correction;
                }
                if(part==Body||detached[part])continue;
                int pin=part==HeadPart?b:a;
                Vector2 offset=(Socket(part)-position[pin])*.7f;
                position[pin]+=offset;
                int bodyPin=part>=RightLeg?3:2;
                position[bodyPin]-=offset*.42f;
            }
            if(hanging){
                LimitRope(RightArm);
                LimitRope(LeftArm);
            }else if(holdPose){
                position[3]=pose[3];position[9]=pose[9];position[11]=pose[11];
            }
            if(grip==HeadPart){
                Vector2 offset=Vector2.ClampMagnitude((target-Head)*.18f, 3f);
                position[0]+=offset;position[1]+=offset;
            }else if(grip==LeftArm)position[7]=Vector2.Lerp(position[7],target,.72f);
            for(int i=0;i<position.Length;i++){
                // A point approaching the bank from below hits its vertical face.
                if(pit && previous[i].y < -167f && Mathf.Abs(previous[i].x)<150f &&
                    position[i].y < -167f && Mathf.Abs(position[i].x)>=150f){
                    position[i].x=Mathf.Sign(position[i].x)*149.99f;
                    previous[i].x=position[i].x;
                }
                float ground=pit?(Mathf.Abs(position[i].x)<150?-552:-172):-302;
                position[i].y=Mathf.Max(ground+5,position[i].y);
                position[i].x=Mathf.Clamp(position[i].x,-315,315);
            }
        }
        for(int i=0;i<position.Length;i++){
            float ground=pit?(Mathf.Abs(position[i].x)<150?-552:-172):-302;
            if(position[i].y <= ground+5.01f){
                previous[i].x = Mathf.Lerp(previous[i].x, position[i].x, .4f);
                previous[i].y = position[i].y;
            }
        }
        Draw();
        if(hatLoose){
            if(hatPosition.y> -288f){
                hatVelocity.y-=800*dt;
                hatPosition+=hatVelocity*dt;
                hatPosition.y=Mathf.Max(-288f,hatPosition.y);
                hatAngle+=hatSpin*dt;
            }
            wornHat.position=face.parent.TransformPoint(hatPosition);
            wornHat.rotation=face.parent.rotation*Quaternion.Euler(0,0,hatAngle);
        }
    }
    void Draw(){
        DrawRope(rightWristRope, RightArm);
        DrawRope(leftWristRope, LeftArm);
        for(int part=0;part<PartCount;part++){
            RectTransform rect=part==HeadPart?face:part==Body?chest:limb[part-2];
            Vector2 axis=position[part*2]-position[part*2+1];
            rect.anchoredPosition=Center(part);
            rect.localRotation=Quaternion.Euler(0,0,Mathf.Atan2(axis.y,axis.x)*Mathf.Rad2Deg-90);
        }
    }
}
