using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

public class ChristmasGameplay : MonoBehaviour
{
    public enum Step { Icicle, Lava, Hammer, Character, Liquid, Syringe }
    public SPSAppearance[] characters;
    public ChristmasActor attacker,victim;
    public GameObject snow,pit,stand,posts,choices;
    public RectTransform frame,weapon,guide,liquid;
    public RectTransform[] flakes;
    [SerializeField] Camera worldCamera;
    public ChristmasWorldSprite tool,liquidFill;
    public Sprite[] poolFrames;
    public ChristmasWorldSprite[] drops;
    readonly ChristmasPartDamage[] damageSurfaces=new ChristmasPartDamage[6];
    // The fragment pool keeps landed pieces visible across successive hits.
    static readonly string[][] chipMasks={
        new[]{"dd...","rr...","drrdd","..rrd"},
        new[]{"dd..","drrd"},
        new[]{".dd","rrd","rd."},
        new[]{"dd..",".rrd","..dd"},
        new[]{"dr","rd",".d"},
        new[]{"..dd","drrd","dd.."}
    };
    readonly Sprite[] chipSprites=new Sprite[HeadBreakHit*chipMasks.Length];
    static readonly Vector2[] chipVelocity={
        new Vector2(180,195),new Vector2(260,105),new Vector2(85,245),
        new Vector2(205,45),new Vector2(-55,155),new Vector2(130,115)
    };
    Vector2[] dropVelocity;
    float[] mistLife;
    readonly bool[] touchedLiquid=new bool[6];
    float liquidTick,liquidSoundDelay;
    float[] fragmentSpin;
    bool[] bounced;
    int nextFragment;
    int nextDrop;
    public Sprite icicle,hammer;
    public Button[] cards;
    public Image[] cardPictures,cardFaces;
    [SerializeField] Animator handAnimation, choiceAnimation;
    public Sprite[] liquids,syringes;
    public Sprite cardBack;
    public LunaController luna;
    public AudioSource sound;
    public AudioClip hit,burn,pick,splash,acid;
    [SerializeField] AudioClip hammerHit;
    public Step Current {get;private set;}
    int pointer,damage,fluid;
    float wait,idle,clock,cooldown,immersion,fill,accumulator;
    bool handPlaying;
    bool dragging,loose,finishing,pouring;
    Vector2 aim,offset,velocity,grip,lastTip,lastGrip;
    float impactPause;
    bool icicleInContact;
    readonly float[] wear = new float[6];
    static readonly int[] breakOrder={ChristmasActor.LeftLeg,ChristmasActor.RightLeg,ChristmasActor.RightArm};
    const int HeadBreakHit=5;
    const float MinimumWoundImpulse=9f;
    int flashingPart=-1;
    float shakeTime, shakeAngle, slowTime;
    int ParticleCount { get { return drops.Length; } }
    int SprayCount { get { return ParticleCount - chipSprites.Length; } }
    SPSCharacter Card(int i){return i==0?luna.cardOne:i==1?luna.cardTwo:luna.cardThree;}
    SPSAppearance Look(SPSCharacter id){return characters[Mathf.Clamp((int)id,0,characters.Length-1)];}
    void Start(){
        const int bloodSlots=88;
        int extra=Mathf.Max(0,bloodSlots-SprayCount);
        if(extra>0){
            int oldLength=drops.Length;
            System.Array.Resize(ref drops,oldLength+extra);
            for(int i=oldLength;i<drops.Length;i++)
                drops[i]=Instantiate(drops[0],drops[0].transform.parent,false);
        }
        mistLife=new float[SprayCount];
        dropVelocity=new Vector2[drops.Length];
        fragmentSpin=new float[ParticleCount];bounced=new bool[ParticleCount];
        for(int i=0;i<cards.Length;i++){int index=i;cards[i].onClick.AddListener(()=>Choose(index));}
        Enter(Step.Icicle);
    }
    void Enter(Step step){
        handPlaying=false;
        Current=step;dragging=false;loose=step==Step.Syringe;finishing=false;pouring=false;
        for(int i=0;i<drops.Length;i++)drops[i].gameObject.SetActive(false);
        clock=0;idle=5;damage=0;cooldown=0;velocity=Vector2.zero;impactPause=0;
        if(step!=Step.Syringe)immersion=0;
        icicleInContact=false;
        System.Array.Clear(touchedLiquid,0,touchedLiquid.Length);
        liquidTick=liquidSoundDelay=0;
        System.Array.Clear(wear,0,wear.Length);
        flashingPart=-1;
        shakeTime=slowTime=0;
        frame.localRotation=Quaternion.identity;
        if(step!=Step.Syringe)ClearDamage();
        nextFragment=0;
        bool fight=step==Step.Icicle||step==Step.Hammer;
        snow.SetActive(fight);pit.SetActive(!fight);posts.SetActive(fight);stand.SetActive(step==Step.Icicle);
        attacker.gameObject.SetActive(step==Step.Icicle);weapon.gameObject.SetActive(fight);
        choices.SetActive(step>=Step.Character);
        if(step==Step.Icicle)attacker.Pose(Look(luna.attackerSkin),1,new Vector2(-45,-14),false);
        if(fight){
            victim.Pose(Look(step==Step.Icicle?luna.icicleSkin:luna.hammerSkin),step==Step.Icicle?2:1,new Vector2(80,98),true);
            bool ice=step==Step.Icicle;
            tool.sprite=ice?icicle:hammer;
            weapon.pivot=new Vector2(.5f,ice?4f/28f:.12f);
            weapon.sizeDelta=step==Step.Icicle?new Vector2(28,112):new Vector2(72,136);
            grip=step==Step.Icicle?attacker.Hand:new Vector2(-152,-272);
            weapon.localRotation=Quaternion.Euler(0,0,step==Step.Icicle?180:-72);weapon.anchoredPosition=grip;
            lastTip=Tip();lastGrip=grip;
        }
        if(step==Step.Lava){victim.Pose(Look(luna.lavaSkin),2,new Vector2(-235,20),false);fluid=0;}
        if(step==Step.Character)victim.gameObject.SetActive(false);
        if(step==Step.Character||step==Step.Lava){fill=step==Step.Lava?1:0;SetLiquid();}
        liquid.gameObject.SetActive(!fight);
        if(step>=Step.Character)ShowCards();
        if(step==Step.Syringe)luna.ShowEndCard();
    }
    void ShowCards(){
        bool faces=Current==Step.Character;
        choiceAnimation.Play("Show choices",0,0f);
        for(int i=0;i<3;i++){
            bool santa=CardOutfit(i)==1;
            SPSAppearance look=Look(Card(i));
            cardPictures[i].sprite=faces?cardBack:Current==Step.Liquid?liquids[i]:syringes[i];
            cardFaces[i].gameObject.SetActive(faces);
            if(faces)cardFaces[i].sprite=santa?look.santaPortrait:look.elfPortrait;
        }
    }
    static int CardOutfit(int index){return index==1?1:2;}
    void Choose(int i){
        if(finishing||pouring)return;
        if(Current!=Step.Character&&Current!=Step.Liquid)return;
        sound.PlayOneShot(pick);choices.SetActive(false);idle=0;
        if(Current==Step.Character){
            victim.Pose(Look(Card(i)),CardOutfit(i),new Vector2(-235,20),false);
            victim.RaiseForDrop(55f);
            loose=true;
            Finish(.6f);
        }else{fluid=i;pouring=true;clock=0;SetLiquid();}
    }
    void SetLiquid(){
        liquid.sizeDelta=new Vector2(300,264*fill);
        liquidFill.sprite=poolFrames[fluid*3+((int)(clock*5)%3)];
    }
    public void OnPointerDown(PointerEventData e){
        if(dragging||finishing||Current>=Step.Character)return;
        dragging=true;pointer=e.pointerId;aim=Local(e);idle=0;
        if(Current==Step.Lava){offset=victim.Head-aim;loose=true;}else offset=Vector2.zero;
    }
    public void OnDrag(PointerEventData e){if(dragging&&pointer==e.pointerId){aim=Local(e);idle=0;}}
    public void OnPointerUp(PointerEventData e){if(dragging&&pointer==e.pointerId){dragging=false;idle=0;}}
    Vector2 Local(PointerEventData e){Vector3 screen=e.position;
        screen.z=frame.position.z-worldCamera.transform.position.z;
        return frame.InverseTransformPoint(worldCamera.ScreenToWorldPoint(screen));}
    void OnApplicationFocus(bool focus){if(!focus)dragging=false;}
    void Update(){
        float dt=Mathf.Min(Time.deltaTime,.08f);clock+=dt;idle+=dt;cooldown-=dt;
        float motionDt=slowTime>0?dt*.4f:dt;
        slowTime-=dt;
        accumulator+=motionDt;
        if(shakeTime>0){
            shakeTime=Mathf.Max(0,shakeTime-dt);
            frame.localRotation=Quaternion.Euler(0,0,shakeAngle*Mathf.Sin(shakeTime*95)*shakeTime/.16f);
        }
        while(accumulator>=1f/60){Simulate(1f/60);accumulator-=1f/60;}
        if(finishing){wait-=dt;if(wait<=0)Enter((Step)((int)Current+1));}
        if(pit.activeSelf)SetLiquid();
        foreach(var surface in damageSurfaces)if(surface!=null)surface.Advance(motionDt);
        AdvanceDebris(motionDt);
        if(snow.activeSelf)for(int i=0;i<flakes.Length;i++){
            Vector2 p=flakes[i].anchoredPosition;p.y-=(38+i%3*16)*dt;p.x+=Mathf.Sin(clock+i)*9*dt;
            if(p.y< -301)p.y=572;flakes[i].anchoredPosition=p;
        }
        Hint();
    }
    void Simulate(float dt){
        if(Current==Step.Icicle||Current==Step.Hammer){Fight(dt);return;}
        if(!victim.gameObject.activeSelf)return;
        if(pouring){
            fill=Mathf.Min(1,fill+dt/.6f);SetLiquid();
            if(!loose&&clock>=.3f){loose=true;victim.Toss(new Vector2(5,4));}
        }
        if(loose && fill>.02f){
            float surface=liquid.anchoredPosition.y+liquid.rect.yMax;
            float lift=fluid==1?1600f:2400f;
            if(fluid==2)lift*=Mathf.Lerp(.2f,1f,Mathf.InverseLerp(.35f,.7f,immersion));
            victim.Buoyancy(surface,lift,dt,fluid==0?6f:3.5f);
        }
        victim.Step(dt,!loose,true,true,dragging?0:-1,aim+offset);
        if(loose && (Current==Step.Lava||Current==Step.Liquid))UpdateImmersion(dt);
    }
    void UpdateImmersion(float dt)
    {
        if(fill<=.02f)return;
        liquidTick-=dt;
        liquidSoundDelay-=dt;
        if(liquidTick>0)return;
        const float interval=.08f;
        liquidTick+=interval;
        Rect pool=liquid.rect;
        pool.position+=liquid.anchoredPosition;
        bool submerged=false,firstContact=false;
        for(int part=0;part<touchedLiquid.Length;part++){
            RectTransform image=victim.PartImage(part).rectTransform;
            Rect bounds=image.rect;
            Vector2 origin=frame.InverseTransformPoint(image.TransformPoint(bounds.min));
            Vector2 right=(Vector2)frame.InverseTransformPoint(image.TransformPoint(new Vector2(bounds.xMax,bounds.yMin)))-origin;
            Vector2 up=(Vector2)frame.InverseTransformPoint(image.TransformPoint(new Vector2(bounds.xMin,bounds.yMax)))-origin;
            if(origin.y+Mathf.Min(0,right.y)+Mathf.Min(0,up.y)>pool.yMax)continue;
            PrepareDamageSurface(part);
            Rect pixels=damageSurfaces[part].sprite.rect;
            Vector2 dx=right/pixels.width,dy=up/pixels.height;
            float x;
            if(!damageSurfaces[part].TouchLiquid(origin+(dx+dy)*.5f,dx,dy,pool,fluid,out x))continue;
            submerged=true;
            bool first=!touchedLiquid[part];
            if(first || Random.value<.28f)EmitLiquidParticles(new Vector2(x,pool.yMax),first?8:2);
            firstContact|=first;
            touchedLiquid[part]=true;
        }
        if(!submerged||finishing)return;
        if(firstContact){shakeAngle=.6f;shakeTime=.12f;}
        if(liquidSoundDelay<=0 && (fluid!=1||firstContact)){sound.PlayOneShot(fluid==1?splash:fluid==2?acid:burn,.65f);liquidSoundDelay=.6f;}
        immersion+=interval;
        if(immersion>=(Current==Step.Lava?2.2f:fluid==1?1.4f:1f)){
            if(fluid==1)EmitLiquidParticles(victim.Head,12);
            else slowTime=.5f;
            Finish(Current==Step.Lava?2.5f:.7f);
        }
    }
    void EmitLiquidParticles([Bridge.Ref] Vector2 point,int count)
    {
        for(int n=0;n<count;n++){
            int k=nextDrop++%SprayCount;
            bool smoke=fluid==0&&n==0;
            var p=drops[k];
            p.sprite=null;
            p.color=smoke?new Color(.32f,.28f,.26f,.65f):Color.Lerp(Color.yellow,new Color(1,.22f,.025f),Random.value);
            if(fluid==1)p.color=new Color(.78f,.92f,1f,.8f);
            if(fluid==2)p.color=Color.Lerp(new Color(.46f,.78f,.12f),new Color(.75f,1f,.28f),Random.value);
            var rect=p.rectTransform;
            rect.localRotation=Quaternion.identity;
            rect.sizeDelta=Vector2.one*(smoke?10f:Random.Range(2.5f,5f));
            rect.anchoredPosition=point+new Vector2(Random.Range(-6f,6f),3);
            dropVelocity[k]=new Vector2(Random.Range(-58f,58f),smoke?52f:Random.Range(80f,155f));
            if(fluid==1)dropVelocity[k]=new Vector2(Random.Range(-14f,14f),Random.Range(55f,95f));
            mistLife[k]=fluid==1 ? Random.Range(.6f,.95f) : (smoke ? 0.7f : 0.4f);
            p.gameObject.SetActive(true);
        }
    }
    void Fight(float dt){
        bool held=Current==Step.Icicle;
        if(impactPause>0){impactPause-=dt;return;}
        if(held){
            Vector2 desired=dragging?attacker.Chest+Vector2.ClampMagnitude(aim-attacker.Chest,113):attacker.Hand;
            attacker.Step(dt,true,false,true,dragging?ChristmasActor.LeftArm:-1,desired);
            grip=attacker.Hand;
            RotateTool(dragging?attacker.Hand-attacker.Chest:Vector2.down,dt);
        }else{
            if(dragging){velocity+=(aim-grip)*85*dt;velocity*=.81f;}
            else{velocity.y-=900*dt;velocity*=.99f;}
            grip+=velocity*dt;grip.x=Mathf.Clamp(grip.x,-300,300);grip.y=Mathf.Clamp(grip.y,-278,470);
            if(dragging&&velocity.sqrMagnitude>225)RotateTool(velocity,dt);
        }
        weapon.anchoredPosition=grip;Vector2 tip=Tip();
        victim.Step(dt,!finishing,false,!finishing,-1,Vector2.zero);
        bool touching=false;
        if(held&&!finishing){
            touching=ResolveIcicleContact(tip);
            tip=Tip();
        }
        if(!held&&!finishing){
            Vector2 delta=tip-lastTip;
            for(int j=1;j<=4;j++){
                Vector2 sweptTip=lastTip+delta*(j*.25f);
                Vector2 contact=sweptTip;
                float d; Vector2 onBody, bodyMovement;
                int part=victim.Nearest(contact,out d,out onBody,out bodyMovement);
                const float radius=42;
                if(d>radius){
                    // Also test the underside of the hammer head.
                    contact=Vector2.MoveTowards(contact,grip,22);

                    part=victim.Nearest(contact,out d,out onBody,out bodyMovement);
                }
                if(d>radius)continue;
                touching=true;
                Vector2 relative=delta-bodyMovement;
                Vector2 normal=d>.01f?(onBody-contact)/d:relative.normalized;
                float closing=Vector2.Dot(relative,normal);
                if(closing<=0)continue;
                grip-=tip-sweptTip;
                grip-=normal*Mathf.Max(0,radius-d);
                velocity-=normal*(Mathf.Max(0,Vector2.Dot(velocity,normal))+.24f*closing/dt);
                Vector2 impulse=Vector2.ClampMagnitude(normal*closing*2.2f+(relative-normal*closing)*.35f,34);
                weapon.anchoredPosition=grip;
                tip=Tip();
                victim.Impact(part,onBody,impulse);
                if(cooldown>0||Vector2.Dot(impulse,normal)<MinimumWoundImpulse)break;

                RegisterHit(part,onBody,contact,impulse,Mathf.Clamp01(closing/18f),false);
                break;
            }
        }
        if(held&&!touching)icicleInContact=false;
        if(flashingPart>=0&&cooldown<.37f){
            victim.TintPart(flashingPart,Color.white);
            flashingPart=-1;
        }
        lastTip=tip;lastGrip=grip;
    }
    bool ResolveIcicleContact([Bridge.Ref] Vector2 tip)
    {
        Vector2 travel=tip-lastTip,handTravel=grip-lastGrip;
        int steps=Mathf.Max(4,Mathf.CeilToInt(Mathf.Max(travel.magnitude,handTravel.magnitude)/8f));
        bool touching=false;
        for(int step=1;step<=steps;step++){
            float time=step/(float)steps;
            // Sample from the point through the thicker base, including the section behind the hand.
            for(int sample=0;sample<=10;sample++){
                float along=1f-sample*.11f;
                Vector2 now=Vector2.LerpUnclamped(grip,tip,along);
                Vector2 before=Vector2.LerpUnclamped(lastGrip,lastTip,along);
                Vector2 contact=Vector2.Lerp(before,now,time);
                float distance;Vector2 body,movement;
                int part=victim.Nearest(contact,out distance,out body,out movement,time);
                float radius=Mathf.Lerp(26f,21f,Mathf.Clamp01(along));
                if(distance>=radius)continue;
                touching=true;
                Vector2 relative=now-before-movement;
                Vector2 normal=distance>.01f?(body-contact)/distance:relative.normalized;
                float closing=Vector2.Dot(relative,normal);
                if(closing<=0)continue;
                Vector2 correction=contact-now-normal*(radius-distance);
                attacker.DeflectHand(correction);
                Vector2 corrected=now+correction;
                grip=attacker.Hand;
                if(along>.12f && (corrected-grip).sqrMagnitude>1){
                    Vector2 axis=corrected-grip;
                    weapon.localRotation=Quaternion.Euler(0,0,Mathf.Atan2(axis.y,axis.x)*Mathf.Rad2Deg-90f);
                }
                weapon.anchoredPosition=grip;
                Vector2 impulse=Vector2.ClampMagnitude(normal*closing*1.6f+(relative-normal*closing)*.25f,22f);
                victim.Impact(part,body,impulse);
                if(dragging && cooldown<=0 && Vector2.Dot(impulse,normal)>=MinimumWoundImpulse && !icicleInContact){
                    icicleInContact=true;
                    RegisterHit(part,body,contact,impulse,Mathf.Clamp01(closing/13f),true);
                }
                return true;
            }
        }
        return touching;
    }
    void RegisterHit(int part,[Bridge.Ref] Vector2 onBody,[Bridge.Ref] Vector2 contact,[Bridge.Ref] Vector2 impulse,float strength,bool held)
    {
        damage++;
        cooldown=.5f;
        wear[part]+=Mathf.Lerp(.29f,held ? 0.54f : 0.66f,strength);
        flashingPart=part;
        victim.TintPart(part,new Color(1,.56f,.55f));
        sound.PlayOneShot(held?hit:hammerHit,Mathf.Lerp(.65f,1f,strength));
        shakeAngle=Mathf.Lerp(.6f,2.1f,strength);
        shakeTime=.16f;
        impactPause=Mathf.Lerp(.045f,.075f,strength);

        Vector2 direction=impulse.normalized;
        int count=Mathf.RoundToInt((held?18:14)+strength*12);
        float woundScale=Mathf.Lerp(1f,1.8f,(damage-1f)/(HeadBreakHit-1));

        SprayBlood(contact,direction,strength,count,12);
        for(int other=0;other<wear.Length;other++){
            if(other==part||victim.IsDetached(other))continue;
            PrepareDamageSurface(other);
            damageSurfaces[other].Scuff(part==ChristmasActor.Body||other==ChristmasActor.Body?2:1,woundScale);
        }
        bool broken=wear[part]>=1f;
        Vector2 impact=Vector2.Lerp(onBody,contact,.6f);
        CutAt(part,impact,Mathf.Lerp(4.5f,8f,strength)*woundScale,held||wear[part]>.3f);
        for(int i=0;i<chipMasks.Length;i++)EmitChip(impact,direction,i);
        Vector2 kick=impulse*.35f+Vector2.up*3;
        if(broken&&part!=ChristmasActor.Body&&part!=ChristmasActor.HeadPart)BreakPart(part,kick);
        if(damage==3)victim.ReleaseHat(direction);
        int milestone=damage-(held?4:3);
        if(milestone>=0&&milestone<breakOrder.Length)BreakPart(breakOrder[milestone],kick);
        if(damage==HeadBreakHit){
            BreakPart(ChristmasActor.HeadPart,kick);
            slowTime=.52f;
            Finish(held?3:1.8f);
        }
    }
    void SprayBlood([Bridge.Ref] Vector2 contact,[Bridge.Ref] Vector2 direction,float strength,int count,int mistCount)
    {
        float hitAngle=Mathf.Atan2(direction.y,direction.x);
        for(int n=0;n<count+mistCount;n++){
            int k=nextDrop++%SprayCount;
            bool mist=n>=count;
            var drop=drops[k];drop.gameObject.SetActive(true);
            drop.sprite=null;
            drop.rectTransform.localRotation=Quaternion.identity;
            drop.rectTransform.anchoredPosition=contact;
            float size=mist||Random.value<.5f?2.5f:5f;
            drop.rectTransform.sizeDelta=Vector2.one*size;
            drop.color=mist?new Color(.91f,.19f,.16f):Color.Lerp(new Color(.41f,.025f,.05f),new Color(.83f,.055f,.08f),Random.value);
            float angle=mist?Random.Range(-Mathf.PI,Mathf.PI):hitAngle+Random.Range(-1.2f,1.2f);
            float speed=mist?Random.Range(100f,310f):(155f+100f*strength)*Random.Range(.35f,1.35f);
            dropVelocity[k]=new Vector2(Mathf.Cos(angle),Mathf.Sin(angle))*speed+Vector2.up*(mist?80f:52f);
            mistLife[k]=mist?Random.Range(.35f,.6f):0f;
        }
    }
    void BreakPart(int part, [Bridge.Ref] Vector2 kick)
    {
        if(victim.IsDetached(part))return;
        Vector2 socket=victim.AttachmentPoint(part);
        victim.Detach(part,kick);
        CutAt(ChristmasActor.Body,socket,5f,true);
        SprayBlood(socket,kick.normalized,.75f,10,5);
        CutAt(part,socket,4f,false);
    }
    void CutAt(int part,[Bridge.Ref] Vector2 point,float radius,bool removeCore)
    {
        PrepareDamageSurface(part);
        RectTransform image=victim.PartImage(part).rectTransform;
        Vector2 local=image.InverseTransformPoint(frame.TransformPoint(point));
        damageSurfaces[part].Cut(Rect.PointToNormalized(image.rect,local),radius,removeCore);
    }
    void EmitChip([Bridge.Ref] Vector2 point,[Bridge.Ref] Vector2 direction,int variant)
    {
        int slot=nextFragment++%chipSprites.Length;
        string[] mask=chipMasks[variant];
        int w=mask[0].Length,h=mask.Length;
        if(chipSprites[slot]==null){
            var texture=new Texture2D(w,h,TextureFormat.RGBA32,false);
            texture.filterMode=FilterMode.Point;
            texture.wrapMode=TextureWrapMode.Clamp;
            var colors=new Color32[w*h];
            for(int y=0;y<h;y++)for(int x=0;x<w;x++){
                char pixel=mask[y][x];
                if(pixel!='.')colors[y*w+x]=pixel=='r'?new Color32(134,20,24,255):new Color32(75,9,15,255);
            }
            texture.SetPixels32(colors);
            texture.Apply(false);
            chipSprites[slot]=Sprite.Create(texture,new Rect(0,0,w,h),new Vector2(.5f,.5f),100,0,SpriteMeshType.FullRect);
        }
        int k=SprayCount+slot;
        var piece=drops[k];
        piece.sprite=chipSprites[slot];
        piece.color=Color.white;
        piece.gameObject.SetActive(true);
        var rect=piece.rectTransform;
        rect.anchoredPosition=point;
        rect.localRotation=Quaternion.identity;
        rect.sizeDelta=new Vector2(w,h)*2.5f;
        float side=direction.x<0?-1f:1f;
        Vector2 launch=chipVelocity[variant];
        dropVelocity[k]=new Vector2(side*launch.x,launch.y);
        bounced[k]=false;
        fragmentSpin[k]=side*(variant%2==0?270f:-390f);
    }
    void PrepareDamageSurface(int part){
        if(damageSurfaces[part]!=null)return;
        damageSurfaces[part]=new ChristmasPartDamage(victim.PartImage(part).sprite,part==ChristmasActor.Body,part==ChristmasActor.HeadPart?victim.DetailMask:null);
        victim.SetDamagedSprite(part,damageSurfaces[part]);
    }
    void ClearDamage(){
        for(int i=0;i<damageSurfaces.Length;i++){
            if(damageSurfaces[i]==null)continue;
            damageSurfaces[i].Dispose();
            damageSurfaces[i]=null;
        }
    }
    void OnDestroy(){
        ClearDamage();
        foreach(Sprite chip in chipSprites){
            if(!chip)continue;
            Destroy(chip.texture);Destroy(chip);
        }
    }
    void AdvanceDebris(float dt)
    {
        const float floor=-299f;
        for(int i=0;i<ParticleCount;i++){
            var particle=drops[i];
            if(!particle.gameObject.activeSelf)continue;
            RectTransform rect=particle.rectTransform;
            bool fragment=i>=SprayCount;
            if(!fragment && (Current==Step.Lava||Current==Step.Liquid)){
                bool smoke=rect.sizeDelta.x>=10f;
                mistLife[i]-=dt;
                if(mistLife[i]<=0){particle.gameObject.SetActive(false);continue;}
                rect.anchoredPosition+=dropVelocity[i]*dt;
                if(smoke)rect.sizeDelta+=Vector2.one*(18f*dt);
                else if(fluid==0)dropVelocity[i]+=Vector2.down*(360f*dt);
                else dropVelocity[i]*=Mathf.Exp(-1.8f*dt);
                var tint=particle.color;
                tint.a=smoke?mistLife[i]*.9f:Mathf.Clamp01(mistLife[i]*5);
                particle.color=tint;
                continue;
            }
            if(!fragment && mistLife[i]>0f){
                mistLife[i]-=dt;
                if(mistLife[i]<=0f){particle.gameObject.SetActive(false);continue;}
                var color=particle.color;
                color.a=Mathf.Clamp01(mistLife[i]/.32f);
                particle.color=color;
            }
            // Rest the painted piece on the ground, rather than burying its centre in the floor.
            float landingY=fragment?floor+rect.sizeDelta.y*.22f:floor;
            Vector2 p=rect.anchoredPosition;
            if(p.y<=landingY && dropVelocity[i]==Vector2.zero)continue;
            p+=dropVelocity[i]*dt;
            dropVelocity[i]+=Vector2.down*((fragment?800f:980f)*dt);
            if(fragment)rect.Rotate(0,0,fragmentSpin[i]*dt);
            if(p.y<=landingY){
                p.y=landingY;
                if(fragment&&!bounced[i]&&dropVelocity[i].y< -60){
                    dropVelocity[i]=new Vector2(dropVelocity[i].x*.58f,-dropVelocity[i].y*.34f);
                    bounced[i]=true;fragmentSpin[i]*=.48f;
                }else{
                    dropVelocity[i]=Vector2.zero;
                    if(fragment)rect.localRotation=Quaternion.Euler(0,0,90f*Mathf.Round(rect.localEulerAngles.z/90f));
                    else{
                        rect.localRotation=Quaternion.identity;
                        rect.sizeDelta=new Vector2(rect.sizeDelta.x*1.55f,rect.sizeDelta.y*.38f);
                    }
                }
            }
            rect.anchoredPosition=p;
        }
    }
    void RotateTool([Bridge.Ref] Vector2 direction,float dt){
        if(direction.sqrMagnitude<1)return;
        float angle=Mathf.Atan2(direction.y,direction.x)*Mathf.Rad2Deg-90;
        weapon.localRotation=Quaternion.RotateTowards(weapon.localRotation,Quaternion.Euler(0,0,angle),dt*570);
    }
    Vector2 Tip(){return grip+(Vector2)(weapon.localRotation*Vector3.up)*(weapon.sizeDelta.y*(Current==Step.Icicle?23f/28f:.78f));}
    void Finish(float delay){finishing=true;dragging=false;wait=delay;}
    void Hint(){
        bool choosing=Current>=Step.Character;
        bool show=!finishing&&!pouring&&!dragging&&idle>=5&&(!choosing||(choices.activeSelf&&clock>=.44f));
        guide.gameObject.SetActive(show);
        if(show && !handPlaying){
            string state = choosing ? "Select" : Current==Step.Icicle ? "Icicle" : Current==Step.Lava ? "Lava" : "Hammer";
            handAnimation.Play(state,0,0f);
        }
        handPlaying=show;
    }
}
