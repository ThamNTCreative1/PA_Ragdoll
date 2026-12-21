if ( TRACE ) { TRACE( JSON.parse( '["AudioController#CreateIns","AudioController#Awake","AudioController#BootstrapPool","AudioController#PlaySFX","AudioController#GetFreeSource","AudioController#CreateNewSource","AudioController#ReturnToPool","BalanceController#Start","BalanceController#Update","BlockType#getDefaultValue","BlockType#init","BlockType#ctor","BlockType#getHashCode","BlockType#equals","BlockType#$clone","BulletController#Start","BulletController#OnEnable","BulletController#Update","BulletController#Move","BulletController#OnCollisionEnter2D","BulletController#LifeTime","BulletController#ReturnToPool","CheckGround#OnGround#get","CheckGround#init","CheckGround#Update","CheckGround#Check","CheckGround#OnDrawGizmos","ChristmasActor#init","ChristmasActor#SpriteSize","ChristmasActor#SetSprite","ChristmasActor#Head#get","ChristmasActor#Chest#get","ChristmasActor#Hand#get","ChristmasActor#init","ChristmasActor#DeflectHand","ChristmasActor#Center","ChristmasActor#Socket","ChristmasActor#Pose","ChristmasActor#Tint","ChristmasActor#SetDamagedSprite","ChristmasActor#PartImage","ChristmasActor#TintPart","ChristmasActor#Nearest","ChristmasActor#Impact","ChristmasActor#Detach","ChristmasActor#IsDetached","ChristmasActor#AttachmentPoint","ChristmasActor#ReleaseHat","ChristmasActor#SetUpRope","ChristmasActor#LimitRope","ChristmasActor#DrawRope","ChristmasActor#RaiseForDrop","ChristmasActor#Toss","ChristmasActor#Buoyancy","ChristmasActor#Step","ChristmasActor#Draw","ChristmasEars#mainTexture#get","ChristmasEars#init","ChristmasEars#SetHead","ChristmasEars#Fit","ChristmasEars#OnPopulateMesh","ChristmasEars#AddEye","ChristmasEars#AddRegion","ChristmasGameplay#init","ChristmasGameplay#CardOutfit","ChristmasGameplay#ParticleCount#get","ChristmasGameplay#SprayCount#get","ChristmasGameplay#init","ChristmasGameplay#Card","ChristmasGameplay#Look","ChristmasGameplay#Start","ChristmasGameplay#Enter","ChristmasGameplay#ShowCards","ChristmasGameplay#Choose","ChristmasGameplay#SetLiquid","ChristmasGameplay#OnPointerDown","ChristmasGameplay#OnDrag","ChristmasGameplay#OnPointerUp","ChristmasGameplay#Local","ChristmasGameplay#OnApplicationFocus","ChristmasGameplay#Update","ChristmasGameplay#Simulate","ChristmasGameplay#UpdateImmersion","ChristmasGameplay#EmitLiquidParticles","ChristmasGameplay#Fight","ChristmasGameplay#ResolveIcicleContact","ChristmasGameplay#RegisterHit","ChristmasGameplay#SprayBlood","ChristmasGameplay#BreakPart","ChristmasGameplay#CutAt","ChristmasGameplay#EmitChip","ChristmasGameplay#PrepareDamageSurface","ChristmasGameplay#ClearDamage","ChristmasGameplay#OnDestroy","ChristmasGameplay#AdvanceDebris","ChristmasGameplay#RotateTool","ChristmasGameplay#Tip","ChristmasGameplay#Finish","ChristmasGameplay#Hint","ChristmasGameplayInput#OnPointerDown","ChristmasGameplayInput#OnDrag","ChristmasGameplayInput#OnPointerUp","ChristmasPartDamage#init","ChristmasPartDamage#ctor","ChristmasPartDamage#Cut","ChristmasPartDamage#StartEdgeWound","ChristmasPartDamage#CutTorsoSide","ChristmasPartDamage#SpreadShirtBlood","ChristmasPartDamage#QueueWoundPixel","ChristmasPartDamage#Advance","ChristmasPartDamage#TouchLiquid","ChristmasPartDamage#UpdateDetails","ChristmasPartDamage#Dispose","ChristmasPartDamage#Scuff","ChristmasPartDamage.WoundPixel#getDefaultValue","ChristmasPartDamage.WoundPixel#init","ChristmasPartDamage.WoundPixel#ctor","ChristmasPartDamage.WoundPixel#getHashCode","ChristmasPartDamage.WoundPixel#equals","ChristmasPartDamage.WoundPixel#$clone","ChristmasWorldSprite#rectTransform#get","ChristmasWorldSprite#color#get","ChristmasWorldSprite#color#set","ChristmasWorldSprite#sprite#get","ChristmasWorldSprite#sprite#set","ChristmasWorldSprite#init","ChristmasWorldSprite#LateUpdate","DefenseController#init","DefenseController#Awake","DefenseController#ChangeBlockType","DefenseController#Update","DefenseController#CheckInput","DefenseController#Action","DefenseController#Spawn","DefenseController#WorldToCell","DefenseController#CellToWorld","DG.Tweening.DOTweenAnimation#Dispatch_OnReset","DG.Tweening.DOTweenAnimation#TypeToDOTargetType","DG.Tweening.DOTweenAnimation#init","DG.Tweening.DOTweenAnimation#Awake","DG.Tweening.DOTweenAnimation#Start","DG.Tweening.DOTweenAnimation#Reset","DG.Tweening.DOTweenAnimation#OnDestroy","DG.Tweening.DOTweenAnimation#RewindThenRecreateTween","DG.Tweening.DOTweenAnimation#RewindThenRecreateTweenAndPlay","DG.Tweening.DOTweenAnimation#RecreateTween","DG.Tweening.DOTweenAnimation#RecreateTweenAndPlay","DG.Tweening.DOTweenAnimation#CreateTween","DG.Tweening.DOTweenAnimation#GetTweens","DG.Tweening.DOTweenAnimation#SetAnimationTarget","DG.Tweening.DOTweenAnimation#DOPlay","DG.Tweening.DOTweenAnimation#DOPlayBackwards","DG.Tweening.DOTweenAnimation#DOPlayForward","DG.Tweening.DOTweenAnimation#DOPause","DG.Tweening.DOTweenAnimation#DOTogglePause","DG.Tweening.DOTweenAnimation#DORewind","DG.Tweening.DOTweenAnimation#DORestart","DG.Tweening.DOTweenAnimation#DORestart$1","DG.Tweening.DOTweenAnimation#DOComplete","DG.Tweening.DOTweenAnimation#DOKill","DG.Tweening.DOTweenAnimation#DOPlayById","DG.Tweening.DOTweenAnimation#DOPlayAllById","DG.Tweening.DOTweenAnimation#DOPauseAllById","DG.Tweening.DOTweenAnimation#DOPlayBackwardsById","DG.Tweening.DOTweenAnimation#DOPlayBackwardsAllById","DG.Tweening.DOTweenAnimation#DOPlayForwardById","DG.Tweening.DOTweenAnimation#DOPlayForwardAllById","DG.Tweening.DOTweenAnimation#DOPlayNext","DG.Tweening.DOTweenAnimation#DORewindAndPlayNext","DG.Tweening.DOTweenAnimation#DORewindAllById","DG.Tweening.DOTweenAnimation#DORestartById","DG.Tweening.DOTweenAnimation#DORestartAllById","DG.Tweening.DOTweenAnimation#DOKillById","DG.Tweening.DOTweenAnimation#DOKillAllById","DG.Tweening.DOTweenAnimation#CreateEditorPreview","DG.Tweening.DOTweenAnimation#GetTweenGO","DG.Tweening.DOTweenAnimation#GetTweenTarget","DG.Tweening.DOTweenAnimation#ReEvaluateRelativeTween","DG.Tweening.DOTweenAnimationExtensions#IsSameOrSubclassOf","DG.Tweening.DOTweenCYInstruction.WaitForCompletion#keepWaiting#get","DG.Tweening.DOTweenCYInstruction.WaitForCompletion#ctor","DG.Tweening.DOTweenCYInstruction.WaitForElapsedLoops#keepWaiting#get","DG.Tweening.DOTweenCYInstruction.WaitForElapsedLoops#ctor","DG.Tweening.DOTweenCYInstruction.WaitForKill#keepWaiting#get","DG.Tweening.DOTweenCYInstruction.WaitForKill#ctor","DG.Tweening.DOTweenCYInstruction.WaitForPosition#keepWaiting#get","DG.Tweening.DOTweenCYInstruction.WaitForPosition#ctor","DG.Tweening.DOTweenCYInstruction.WaitForRewind#keepWaiting#get","DG.Tweening.DOTweenCYInstruction.WaitForRewind#ctor","DG.Tweening.DOTweenCYInstruction.WaitForStart#keepWaiting#get","DG.Tweening.DOTweenCYInstruction.WaitForStart#ctor","DG.Tweening.DOTweenModuleSprite#DOColor","DG.Tweening.DOTweenModuleSprite#DOFade","DG.Tweening.DOTweenModuleSprite#DOGradientColor","DG.Tweening.DOTweenModuleSprite#DOBlendableColor","DG.Tweening.DOTweenModuleUI#DOFade","DG.Tweening.DOTweenModuleUI#DOFade$1","DG.Tweening.DOTweenModuleUI#DOFade$2","DG.Tweening.DOTweenModuleUI#DOFade$3","DG.Tweening.DOTweenModuleUI#DOFade$4","DG.Tweening.DOTweenModuleUI#DOColor","DG.Tweening.DOTweenModuleUI#DOColor$1","DG.Tweening.DOTweenModuleUI#DOColor$2","DG.Tweening.DOTweenModuleUI#DOColor$3","DG.Tweening.DOTweenModuleUI#DOFillAmount","DG.Tweening.DOTweenModuleUI#DOGradientColor","DG.Tweening.DOTweenModuleUI#DOFlexibleSize","DG.Tweening.DOTweenModuleUI#DOMinSize","DG.Tweening.DOTweenModuleUI#DOPreferredSize","DG.Tweening.DOTweenModuleUI#DOScale","DG.Tweening.DOTweenModuleUI#DOAnchorPos","DG.Tweening.DOTweenModuleUI#DOAnchorPosX","DG.Tweening.DOTweenModuleUI#DOAnchorPosY","DG.Tweening.DOTweenModuleUI#DOAnchorPos3D","DG.Tweening.DOTweenModuleUI#DOAnchorPos3DX","DG.Tweening.DOTweenModuleUI#DOAnchorPos3DY","DG.Tweening.DOTweenModuleUI#DOAnchorPos3DZ","DG.Tweening.DOTweenModuleUI#DOAnchorMax","DG.Tweening.DOTweenModuleUI#DOAnchorMin","DG.Tweening.DOTweenModuleUI#DOPivot","DG.Tweening.DOTweenModuleUI#DOPivotX","DG.Tweening.DOTweenModuleUI#DOPivotY","DG.Tweening.DOTweenModuleUI#DOSizeDelta","DG.Tweening.DOTweenModuleUI#DOPunchAnchorPos","DG.Tweening.DOTweenModuleUI#DOShakeAnchorPos","DG.Tweening.DOTweenModuleUI#DOShakeAnchorPos$1","DG.Tweening.DOTweenModuleUI#DOJumpAnchorPos","DG.Tweening.DOTweenModuleUI#DONormalizedPos","DG.Tweening.DOTweenModuleUI#DOHorizontalNormalizedPos","DG.Tweening.DOTweenModuleUI#DOVerticalNormalizedPos","DG.Tweening.DOTweenModuleUI#DOValue","DG.Tweening.DOTweenModuleUI#DOCounter","DG.Tweening.DOTweenModuleUI#DOText","DG.Tweening.DOTweenModuleUI#DOBlendableColor","DG.Tweening.DOTweenModuleUI#DOBlendableColor$1","DG.Tweening.DOTweenModuleUI#DOBlendableColor$2","DG.Tweening.DOTweenModuleUI#DOShapeCircle","DG.Tweening.DOTweenModuleUI.Utils#SwitchToRectTransform","DG.Tweening.DOTweenModuleUnityVersion#DOGradientColor","DG.Tweening.DOTweenModuleUnityVersion#DOGradientColor$1","DG.Tweening.DOTweenModuleUnityVersion#WaitForCompletion","DG.Tweening.DOTweenModuleUnityVersion#WaitForRewind","DG.Tweening.DOTweenModuleUnityVersion#WaitForKill","DG.Tweening.DOTweenModuleUnityVersion#WaitForElapsedLoops","DG.Tweening.DOTweenModuleUnityVersion#WaitForPosition","DG.Tweening.DOTweenModuleUnityVersion#WaitForStart","DG.Tweening.DOTweenModuleUnityVersion#DOOffset","DG.Tweening.DOTweenModuleUnityVersion#DOTiling","DG.Tweening.DOTweenModuleUtils#Init","DG.Tweening.DOTweenModuleUtils#Preserver","DG.Tweening.DOTweenModuleUtils.Physics#SetOrientationOnPath","DG.Tweening.DOTweenModuleUtils.Physics#HasRigidbody2D","DG.Tweening.DOTweenModuleUtils.Physics#HasRigidbody","DG.Tweening.DOTweenModuleUtils.Physics#CreateDOTweenPathTween","DG.Tweening.DOTweenProShortcuts#ctor","DG.Tweening.DOTweenProShortcuts#DOSpiral","FightController#Pool#get","FightController#Awake","FightController#Action","FightController#Spawn","FightController#GetFreeSpawn","FightController#CreateNewSpawn","GameController#P#get","GameController#CreateIns","GameController#Awake","GameController#StartGame","GameController#GameOver","GameController#Click","GameController#KillMonster","LayoutController#init","LayoutController#Start","LayoutController#LateUpdate","LayoutController#Fit","LunaController#init","LunaController#RegisterScreenPress","LunaController#Start","LunaController#ShowEndCard","LunaController#ClickCTA","LunaController#EndGame","Piece#getDefaultValue","Piece#ctor","Piece#getHashCode","Piece#equals","Piece#$clone","ResetPointEffect#OnEnable","ScreenPressListener#OnPointerDown","SpawnMonster#Start","SpawnMonster#SetMinMax","SpawnMonster#ControlSpawn","SpawnMonster#SpawnLoop","SpawnMonster#Spawn","SPSAppearance#init","SPSAppearance#init","SPSAppearance#FitHat","SPSAppearance#FitBeard","VFXController#CreateIns","VFXController#Awake","VFXController#CreateNewVFX","VFXController#GetFreeVFX","VFXController#SpawnVFX","VFXController#ReturnToPool","BlockController#Start","BlockController#TakeDamage","BlockController#TakeDMGPerSec","BlockController#Break","BlockController#OnCollisionEnter2D","BlockController#OnCollisionExit2D","DropController#Update","DropController#CheckInput","MonsterController#IsDead#get","MonsterController#init","MonsterController#Start","MonsterController#FixedUpdate","MonsterController#TakeDamage","MonsterController#Dead","MonsterController#Destroy$1","MonsterController#Move","MonsterController#Animation","PlayerController#Fight#get","PlayerController#init","PlayerController#TakeDamage","PlayerController#Dead","PlayerController#OnTriggerEnter2D","ShootController#OnEnable","ShootController#OnDisable","ShootController#WaitForCD","ShootController#Action","ShootController#Spawn","ShootController#Animation","ShootController#Update","ShootController#CheckInput"]' ) ); }
/**
 * @version 1.0.9848.29100
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*AudioController start.*/
    Bridge.define("AudioController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Ins: null
            }
        },
        fields: {
            pool: null,
            SFXPool: null
        },
        methods: {
            /*AudioController.CreateIns start.*/
            CreateIns: function () {
if ( TRACE ) { TRACE( "AudioController#CreateIns", this ); }

                if (UnityEngine.Object.op_Implicit(AudioController.Ins) && UnityEngine.MonoBehaviour.op_Inequality(AudioController.Ins, this)) {
                    UnityEngine.MonoBehaviour.Destroy(this.gameObject);
                    return;
                }
                AudioController.Ins = this;
                UnityEngine.Object.DontDestroyOnLoad(this.gameObject);
            },
            /*AudioController.CreateIns end.*/

            /*AudioController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "AudioController#Awake", this ); }

                this.CreateIns();
                this.BootstrapPool();
            },
            /*AudioController.Awake end.*/

            /*AudioController.BootstrapPool start.*/
            BootstrapPool: function () {
if ( TRACE ) { TRACE( "AudioController#BootstrapPool", this ); }

                this.SFXPool = new (System.Collections.Generic.Queue$1(UnityEngine.AudioSource)).ctor();
                this.SFXPool.Enqueue(this.CreateNewSource());
                this.SFXPool.Enqueue(this.CreateNewSource());
                this.SFXPool.Enqueue(this.CreateNewSource());
                this.SFXPool.Enqueue(this.CreateNewSource());
                this.SFXPool.Enqueue(this.CreateNewSource());
            },
            /*AudioController.BootstrapPool end.*/

            /*AudioController.PlaySFX start.*/
            PlaySFX: function (clip) {
if ( TRACE ) { TRACE( "AudioController#PlaySFX", this ); }

                if (!UnityEngine.Object.op_Implicit(clip)) {
                    return;
                }
                var s = this.GetFreeSource();
                s.PlayOneShot(clip);
                this.StartCoroutine$1(this.ReturnToPool(s));
            },
            /*AudioController.PlaySFX end.*/

            /*AudioController.GetFreeSource start.*/
            GetFreeSource: function () {
if ( TRACE ) { TRACE( "AudioController#GetFreeSource", this ); }

                if (this.SFXPool.Count > 0) {
                    return this.SFXPool.Dequeue();
                }
                return this.CreateNewSource();
            },
            /*AudioController.GetFreeSource end.*/

            /*AudioController.CreateNewSource start.*/
            CreateNewSource: function () {
if ( TRACE ) { TRACE( "AudioController#CreateNewSource", this ); }

                var s = new UnityEngine.GameObject.$ctor2("SFX").AddComponent(UnityEngine.AudioSource);
                s.transform.SetParent(this.pool);
                return s;
            },
            /*AudioController.CreateNewSource end.*/

            /*AudioController.ReturnToPool start.*/
            ReturnToPool: function (s) {
if ( TRACE ) { TRACE( "AudioController#ReturnToPool", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitUntil(function () {
                                            return !s.isPlaying;
                                        });
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.SFXPool.Enqueue(s);

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*AudioController.ReturnToPool end.*/


        }
    });
    /*AudioController end.*/

    /*BalanceController start.*/
    Bridge.define("BalanceController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            targetRotation: 0,
            rb: null,
            force: 0
        },
        methods: {
            /*BalanceController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "BalanceController#Start", this ); }

                this.rb = this.gameObject.GetComponent(UnityEngine.Rigidbody2D);
            },
            /*BalanceController.Start end.*/

            /*BalanceController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "BalanceController#Update", this ); }

                this.rb.MoveRotation(UnityEngine.Mathf.LerpAngle(this.rb.rotation, this.targetRotation, this.force * UnityEngine.Time.deltaTime));
            },
            /*BalanceController.Update end.*/


        }
    });
    /*BalanceController end.*/

    /*IDamageable start.*/
    Bridge.define("IDamageable", {
        $kind: 3
    });
    /*IDamageable end.*/

    /*BlockType start.*/
    Bridge.define("BlockType", {
        $kind: 4,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "BlockType#getDefaultValue", this ); }
 return new BlockType(); }
            }
        },
        fields: {
            Button: null,
            Selected: null,
            Prefab: null,
            blockSize: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "BlockType#init", this ); }

                this.blockSize = new UnityEngine.Vector2();
            },
            ctor: function () {
if ( TRACE ) { TRACE( "BlockType#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "BlockType#getHashCode", this ); }

                var h = Bridge.addHash([3555246354, this.Button, this.Selected, this.Prefab, this.blockSize]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "BlockType#equals", this ); }

                if (!Bridge.is(o, BlockType)) {
                    return false;
                }
                return Bridge.equals(this.Button, o.Button) && Bridge.equals(this.Selected, o.Selected) && Bridge.equals(this.Prefab, o.Prefab) && Bridge.equals(this.blockSize, o.blockSize);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "BlockType#$clone", this ); }

                var s = to || new BlockType();
                s.Button = this.Button;
                s.Selected = this.Selected;
                s.Prefab = this.Prefab;
                s.blockSize = this.blockSize.$clone();
                return s;
            }
        }
    });
    /*BlockType end.*/

    /*BulletController start.*/
    Bridge.define("BulletController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            speed: 0,
            damage: 0,
            hitMonsterSound: null,
            hitSound: null,
            lifeTime: 0,
            hit: false,
            bloodPrefab: null,
            pool: null,
            controller: null
        },
        methods: {
            /*BulletController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "BulletController#Start", this ); }

                this.controller = Bridge.as(GameController.Ins.P.Fight, ShootController);
                this.pool = this.controller.Pool;
            },
            /*BulletController.Start end.*/

            /*BulletController.OnEnable start.*/
            OnEnable: function () {
if ( TRACE ) { TRACE( "BulletController#OnEnable", this ); }

                this.StartCoroutine$1(this.LifeTime());
            },
            /*BulletController.OnEnable end.*/

            /*BulletController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "BulletController#Update", this ); }

                if (this.hit) {
                    return;
                }
                this.Move();
            },
            /*BulletController.Update end.*/

            /*BulletController.Move start.*/
            Move: function () {
if ( TRACE ) { TRACE( "BulletController#Move", this ); }

                this.transform.position = this.transform.position.$clone().add( this.transform.right.clone().scale( this.speed * UnityEngine.Time.deltaTime ) );
            },
            /*BulletController.Move end.*/

            /*BulletController.OnCollisionEnter2D start.*/
            OnCollisionEnter2D: function (collision) {
if ( TRACE ) { TRACE( "BulletController#OnCollisionEnter2D", this ); }

                this.hit = true;

                if (collision.gameObject.CompareTag("Monster")) {
                    AudioController.Ins.PlaySFX(this.hitMonsterSound);
                    if (!UnityEngine.Object.op_Implicit(this.controller.currentMonster) || UnityEngine.GameObject.op_Inequality(collision.transform.parent.gameObject, this.controller.currentMonster.gameObject)) {
                        this.controller.currentMonster = collision.transform.parent.gameObject.GetComponent(MonsterController);
                    }
                    this.controller.currentMonster.TakeDamage(this.damage);
                    VFXController.Ins.SpawnVFX(UnityEngine.Vector2.FromVector3(this.transform.position), this.bloodPrefab);
                } else {
                    AudioController.Ins.PlaySFX(this.hitSound);
                }
                this.ReturnToPool();
            },
            /*BulletController.OnCollisionEnter2D end.*/

            /*BulletController.LifeTime start.*/
            LifeTime: function () {
if ( TRACE ) { TRACE( "BulletController#LifeTime", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(this.lifeTime);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.ReturnToPool();

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*BulletController.LifeTime end.*/

            /*BulletController.ReturnToPool start.*/
            ReturnToPool: function () {
if ( TRACE ) { TRACE( "BulletController#ReturnToPool", this ); }

                this.pool.Enqueue(this.gameObject);
                this.gameObject.SetActive(false);
                this.hit = false;
            },
            /*BulletController.ReturnToPool end.*/


        }
    });
    /*BulletController end.*/

    /*CheckGround start.*/
    Bridge.define("CheckGround", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            onGround: false,
            layerMask: null,
            distance: 0
        },
        props: {
            OnGround: {
                get: function () {
if ( TRACE ) { TRACE( "CheckGround#OnGround#get", this ); }

                    return this.onGround;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CheckGround#init", this ); }

                this.layerMask = new UnityEngine.LayerMask();
            }
        },
        methods: {
            /*CheckGround.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "CheckGround#Update", this ); }

                this.Check();
            },
            /*CheckGround.Update end.*/

            /*CheckGround.Check start.*/
            Check: function () {
if ( TRACE ) { TRACE( "CheckGround#Check", this ); }

                var hit = UnityEngine.Physics2D.Raycast$2(UnityEngine.Vector2.FromVector3(this.transform.position), new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y ), this.distance, UnityEngine.LayerMask.op_Implicit(this.layerMask.$clone()));
                this.onGround = UnityEngine.Object.op_Implicit(hit.collider);
            },
            /*CheckGround.Check end.*/

            /*CheckGround.OnDrawGizmos start.*/
            OnDrawGizmos: function () {
if ( TRACE ) { TRACE( "CheckGround#OnDrawGizmos", this ); }

                pc.generateStubProxy( 'UnityEngine.Gizmos', true ).color = new pc.Color( 1, 0, 0, 1 );
                pc.stubProxy.reportMethod( 'UnityEngine.Gizmos.DrawLine', null );
            },
            /*CheckGround.OnDrawGizmos end.*/


        }
    });
    /*CheckGround end.*/

    /*ChristmasActor start.*/
    Bridge.define("ChristmasActor", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                HeadPart: 0,
                Body: 0,
                RightArm: 0,
                LeftArm: 0,
                RightLeg: 0,
                LeftLeg: 0,
                PartCount: 0,
                Units: 0,
                $length: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "ChristmasActor#init", this ); }

                    this.HeadPart = 0;
                    this.Body = 1;
                    this.RightArm = 2;
                    this.LeftArm = 3;
                    this.RightLeg = 4;
                    this.LeftLeg = 5;
                    this.PartCount = 6;
                    this.Units = 175.0;
                    this.$length = System.Array.init([
                        0.6, 
                        0.55, 
                        0.6, 
                        0.6, 
                        0.5, 
                        0.5
                    ], System.Single);
                }
            },
            methods: {
                /*ChristmasActor.SpriteSize:static start.*/
                SpriteSize: function (sprite) {
if ( TRACE ) { TRACE( "ChristmasActor#SpriteSize", this ); }

                    return sprite.rect.size.$clone().scale( (ChristmasActor.Units / sprite.pixelsPerUnit) );
                },
                /*ChristmasActor.SpriteSize:static end.*/

                /*ChristmasActor.SetSprite:static start.*/
                SetSprite: function (image, sprite) {
if ( TRACE ) { TRACE( "ChristmasActor#SetSprite", this ); }

                    image.sprite = sprite;
                    image.rectTransform.sizeDelta = ChristmasActor.SpriteSize(sprite);
                },
                /*ChristmasActor.SetSprite:static end.*/


            }
        },
        fields: {
            head: null,
            torso: null,
            arms: null,
            legs: null,
            face: null,
            chest: null,
            limb: null,
            santaHead: null,
            elfHead: null,
            santaHat: null,
            elfHat: null,
            ears: null,
            beard: null,
            skin: null,
            rightWristRope: null,
            leftWristRope: null,
            ropeAnchor: null,
            ropeLength: null,
            position: null,
            previous: null,
            pose: null,
            detached: null,
            hanging: false,
            headInset: 0,
            wornHat: null,
            hatLoose: false,
            hatPosition: null,
            hatVelocity: null,
            hatAngle: 0,
            hatSpin: 0,
            DetailMask: null
        },
        props: {
            Head: {
                get: function () {
if ( TRACE ) { TRACE( "ChristmasActor#Head#get", this ); }

                    return this.Center(ChristmasActor.HeadPart);
                }
            },
            Chest: {
                get: function () {
if ( TRACE ) { TRACE( "ChristmasActor#Chest#get", this ); }

                    return this.position[2].$clone();
                }
            },
            Hand: {
                get: function () {
if ( TRACE ) { TRACE( "ChristmasActor#Hand#get", this ); }

                    return this.position[7].$clone();
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ChristmasActor#init", this ); }

                this.hatPosition = new UnityEngine.Vector2();
                this.hatVelocity = new UnityEngine.Vector2();
                this.ropeAnchor = System.Array.init(2, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.ropeLength = System.Array.init(2, 0, System.Single);
                this.position = System.Array.init(12, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.previous = System.Array.init(12, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.pose = System.Array.init(12, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.detached = System.Array.init(ChristmasActor.PartCount, false, System.Boolean);
            }
        },
        methods: {
            /*ChristmasActor.DeflectHand start.*/
            DeflectHand: function (offset) {
if ( TRACE ) { TRACE( "ChristmasActor#DeflectHand", this ); }

                var wrist = 7;
                var shoulder = this.position[((wrist - 1) | 0)].$clone();
                var direction = this.Hand.$clone().add( offset ).sub( shoulder );
                if (direction.lengthSq() < 0.001) {
                    return;
                }
                this.position[wrist] = shoulder.$clone().add( direction.clone().normalize().$clone().scale( (ChristmasActor.$length[ChristmasActor.LeftArm] * ChristmasActor.Units) ) );
                this.previous[wrist] = this.position[wrist].$clone();
                this.Draw();
            },
            /*ChristmasActor.DeflectHand end.*/

            /*ChristmasActor.Center start.*/
            Center: function (part) {
if ( TRACE ) { TRACE( "ChristmasActor#Center", this ); }

                var fraction = part === ChristmasActor.Body ? 0.545454562 : 0.5;
                var centre = new pc.Vec2().lerp( this.position[Bridge.Int.mul(part, 2)], this.position[((Bridge.Int.mul(part, 2) + 1) | 0)], fraction );
                if (part === ChristmasActor.HeadPart && this.headInset !== 0) {
                    centre = centre.$clone().add( (this.position[1].$clone().sub( this.position[0] )).clone().normalize().$clone().scale( this.headInset ) );
                }
                return centre.$clone();
            },
            /*ChristmasActor.Center end.*/

            /*ChristmasActor.Socket start.*/
            Socket: function (part) {
if ( TRACE ) { TRACE( "ChristmasActor#Socket", this ); }

                var top = this.Chest.$clone();
                var down = (this.position[3].$clone().sub( top )).clone().normalize().$clone();
                if (part === ChristmasActor.HeadPart) {
                    return top.$clone();
                }
                if (part === ChristmasActor.RightArm || part === ChristmasActor.LeftArm) {
                    return top.$clone().add( down.$clone().scale( (8.75) ) );
                }
                var right = new pc.Vec2( -down.y, down.x );
                return this.position[3].$clone().add( right.$clone().scale( ((part === ChristmasActor.RightLeg ? 0.07 : -0.07) * ChristmasActor.Units) ) );
            },
            /*ChristmasActor.Socket end.*/

            /*ChristmasActor.Pose start.*/
            Pose: function (look, outfit, anchor, suspended) {
if ( TRACE ) { TRACE( "ChristmasActor#Pose", this ); }

                var $t, $t1;
                this.gameObject.SetActive(true);
                this.hanging = suspended;
                this.hatLoose = false;
                this.wornHat = outfit === 1 ? this.santaHat : outfit === 2 ? this.elfHat : null;
                if (UnityEngine.Object.op_Implicit(this.wornHat)) {
                    this.wornHat.localRotation = pc.Quat.IDENTITY.clone();
                }
                var clothes = outfit === 1 ? look.santaClothing : outfit === 2 ? look.elfClothing : null;
                ChristmasActor.SetSprite(this.head, look.head);
                this.headInset = look.headInset * ChristmasActor.Units / look.head.pixelsPerUnit;
                ChristmasActor.SetSprite(this.torso, clothes == null ? look.body : clothes[0]);
                ChristmasActor.SetSprite(this.arms[0], clothes == null ? look.rightArm : clothes[1]);
                ChristmasActor.SetSprite(this.arms[1], clothes == null ? look.leftArm : clothes[2]);
                ChristmasActor.SetSprite(this.legs[0], clothes == null ? look.rightLeg : clothes[3]);
                ChristmasActor.SetSprite(this.legs[1], clothes == null ? look.leftLeg : clothes[4]);
                this.santaHead.SetActive(outfit === 1);
                this.elfHead.SetActive(outfit === 2);
                this.santaHat.gameObject.SetActive(outfit === 1);
                var hatScale = this.head.rectTransform.sizeDelta.y / 64.0;
                this.santaHead.transform.localScale = ($t = new pc.Vec3( 1, 1, 1 ).clone().scale( hatScale ), this.elfHead.transform.localScale = $t.$clone(), $t);
                if (outfit === 1 || outfit === 2) {
                    look.FitHat(this.head.rectTransform, outfit === 1 ? this.santaHat : this.elfHat, outfit === 1);
                }
                this.ears.gameObject.SetActive(outfit !== 0);
                this.DetailMask = outfit !== 0 ? look.foreground : null;
                if (UnityEngine.Object.op_Implicit(this.DetailMask)) {
                    this.ears.sprite = this.DetailMask;
                    this.ears.rectTransform.sizeDelta = this.head.rectTransform.rect.size.$clone();
                    this.ears.rectTransform.anchoredPosition = this.head.rectTransform.anchoredPosition.$clone();
                }
                if (outfit === 1) {
                    look.FitBeard(this.head.rectTransform, this.beard);
                }
                this.position[2] = anchor.$clone();
                this.position[3] = anchor.$clone().add( new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y ).scale( (ChristmasActor.$length[ChristmasActor.Body] * ChristmasActor.Units) ) );
                for (var part = 0; part < ChristmasActor.PartCount; part = (part + 1) | 0) {
                    this.detached[part] = false;
                    if (part === ChristmasActor.Body) {
                        continue;
                    }
                    var socket = this.Socket(part);
                    if (part === ChristmasActor.HeadPart) {
                        this.position[0] = socket.$clone().add( pc.Vec2.UP.clone().scale( (ChristmasActor.$length[part] * ChristmasActor.Units) ) );
                        this.position[1] = socket.$clone();
                    } else {
                        var direction = new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y );
                        if (suspended && part <= ChristmasActor.LeftArm) {
                            direction = new pc.Vec2( part === ChristmasActor.RightArm ? -58 : 58, 73 ).clone().normalize().$clone();
                        }
                        this.position[Bridge.Int.mul(part, 2)] = socket.$clone();
                        this.position[((Bridge.Int.mul(part, 2) + 1) | 0)] = socket.$clone().add( direction.$clone().scale( (ChristmasActor.$length[part] * ChristmasActor.Units) ) );
                    }
                }
                for (var i = 0; i < this.position.length; i = (i + 1) | 0) {
                    this.pose[i] = ($t1 = this.position[i].$clone(), this.previous[i] = $t1.$clone(), $t1);
                }
                if (this.hanging) {
                    this.SetUpRope(this.rightWristRope, ChristmasActor.RightArm);
                    this.SetUpRope(this.leftWristRope, ChristmasActor.LeftArm);
                }
                this.Tint(new pc.Color( 1, 1, 1, 1 ));
                this.Draw();
            },
            /*ChristmasActor.Pose end.*/

            /*ChristmasActor.Tint start.*/
            Tint: function (color) {
if ( TRACE ) { TRACE( "ChristmasActor#Tint", this ); }

                var $t;
                $t = Bridge.getEnumerator(this.skin);
                try {
                    while ($t.moveNext()) {
                        var image = $t.Current;
                        image.color = color.$clone();
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.ears.color = color.$clone();
            },
            /*ChristmasActor.Tint end.*/

            /*ChristmasActor.SetDamagedSprite start.*/
            SetDamagedSprite: function (part, damage) {
if ( TRACE ) { TRACE( "ChristmasActor#SetDamagedSprite", this ); }

                this.PartImage(part).sprite = damage.sprite;
                if (part === ChristmasActor.HeadPart && UnityEngine.Object.op_Implicit(this.DetailMask)) {
                    this.ears.sprite = damage.foreground;
                }
            },
            /*ChristmasActor.SetDamagedSprite end.*/

            /*ChristmasActor.PartImage start.*/
            PartImage: function (part) {
if ( TRACE ) { TRACE( "ChristmasActor#PartImage", this ); }

                if (part === ChristmasActor.HeadPart) {
                    return this.head;
                }
                if (part === ChristmasActor.Body) {
                    return this.torso;
                }
                return part <= ChristmasActor.LeftArm ? this.arms[((part - ChristmasActor.RightArm) | 0)] : this.legs[((part - ChristmasActor.RightLeg) | 0)];
            },
            /*ChristmasActor.PartImage end.*/

            /*ChristmasActor.TintPart start.*/
            TintPart: function (part, color) {
if ( TRACE ) { TRACE( "ChristmasActor#TintPart", this ); }

                this.PartImage(part).color = color.$clone();
                if (part === ChristmasActor.HeadPart) {
                    this.ears.color = color.$clone();
                }
            },
            /*ChristmasActor.TintPart end.*/

            /*ChristmasActor.Nearest start.*/
            Nearest: function (point, distance, onBody, movement, time) {
if ( TRACE ) { TRACE( "ChristmasActor#Nearest", this ); }

                if (time === void 0) { time = 1.0; }
                onBody.v = point.$clone();
                movement.v = pc.Vec2.ZERO.clone();
                distance.v = 3.40282347E+38;
                var closest = ChristmasActor.Body;
                for (var part = 0; part < ChristmasActor.PartCount; part = (part + 1) | 0) {
                    if (this.detached[part]) {
                        continue;
                    }
                    var a = Bridge.Int.mul(part, 2), b = (a + 1) | 0;
                    var from = new pc.Vec2().lerp( this.previous[a], this.position[a], time );
                    var axis = new pc.Vec2().lerp( this.previous[b], this.position[b], time ).sub( from );
                    var fraction = Math.max(0, Math.min(1, point.$clone().sub( from ).dot( axis ) / UnityEngine.Mathf.Max(1, axis.lengthSq())));
                    var d = (point.$clone().sub( from ).sub( axis.$clone().scale( fraction ) )).length();
                    if (d < distance.v) {
                        closest = part;
                        distance.v = d;
                        onBody.v = from.$clone().add( axis.$clone().scale( fraction ) );
                        movement.v = new pc.Vec2().lerp( this.position[a].$clone().sub( this.previous[a] ), this.position[b].$clone().sub( this.previous[b] ), fraction );
                    }
                }
                return closest;
            },
            /*ChristmasActor.Nearest end.*/

            /*ChristmasActor.Impact start.*/
            Impact: function (part, contact, impulse) {
if ( TRACE ) { TRACE( "ChristmasActor#Impact", this ); }

                var a = Bridge.Int.mul(part, 2);
                var axis = this.position[((a + 1) | 0)].$clone().sub( this.position[a] );
                var t = Math.max(0, Math.min(1, contact.$clone().sub( this.position[a] ).dot( axis ) / UnityEngine.Mathf.Max(1, axis.lengthSq())));
                this.previous[a] = this.previous[a].$clone().sub( impulse.$clone().scale( (1 - t) ) );
                this.previous[((a + 1) | 0)] = this.previous[((a + 1) | 0)].$clone().sub( impulse.$clone().scale( t ) );
            },
            /*ChristmasActor.Impact end.*/

            /*ChristmasActor.Detach start.*/
            Detach: function (part, kick) {
if ( TRACE ) { TRACE( "ChristmasActor#Detach", this ); }

                if (this.detached[part]) {
                    return;
                }
                this.detached[part] = true;
                this.previous[Bridge.Int.mul(part, 2)] = this.previous[Bridge.Int.mul(part, 2)].$clone().sub( kick.$clone() );
                this.previous[((Bridge.Int.mul(part, 2) + 1) | 0)] = this.previous[((Bridge.Int.mul(part, 2) + 1) | 0)].$clone().sub( kick.$clone().scale( 0.7 ) );
            },
            /*ChristmasActor.Detach end.*/

            /*ChristmasActor.IsDetached start.*/
            IsDetached: function (part) {
if ( TRACE ) { TRACE( "ChristmasActor#IsDetached", this ); }

                return this.detached[part];
            },
            /*ChristmasActor.IsDetached end.*/

            /*ChristmasActor.AttachmentPoint start.*/
            AttachmentPoint: function (part) {
if ( TRACE ) { TRACE( "ChristmasActor#AttachmentPoint", this ); }

                return this.Socket(part);
            },
            /*ChristmasActor.AttachmentPoint end.*/

            /*ChristmasActor.ReleaseHat start.*/
            ReleaseHat: function (direction) {
if ( TRACE ) { TRACE( "ChristmasActor#ReleaseHat", this ); }

                if (!UnityEngine.Object.op_Implicit(this.wornHat) || this.hatLoose) {
                    return;
                }
                this.hatLoose = true;
                this.hatPosition = UnityEngine.Vector2.FromVector3(this.face.parent.InverseTransformPoint(this.wornHat.position));
                this.hatAngle = this.wornHat.eulerAngles.z - this.face.parent.eulerAngles.z;
                this.hatVelocity = direction.clone().normalize().$clone().scale( 130 ).add( pc.Vec2.UP.clone().scale( 175 ) );
                this.hatSpin = direction.x < 0 ? 210 : -210;
            },
            /*ChristmasActor.ReleaseHat end.*/

            /*ChristmasActor.SetUpRope start.*/
            SetUpRope: function (rope, arm) {
if ( TRACE ) { TRACE( "ChristmasActor#SetUpRope", this ); }

                var index = (arm - ChristmasActor.RightArm) | 0;
                this.ropeAnchor[index] = UnityEngine.Vector2.FromVector3(this.chest.parent.InverseTransformPoint(rope.position));
                this.ropeLength[index] = this.ropeAnchor[index].$clone().sub( this.pose[((Bridge.Int.mul(arm, 2) + 1) | 0)] ).length() + 3;
            },
            /*ChristmasActor.SetUpRope end.*/

            /*ChristmasActor.LimitRope start.*/
            LimitRope: function (arm) {
if ( TRACE ) { TRACE( "ChristmasActor#LimitRope", this ); }

                var index = (arm - ChristmasActor.RightArm) | 0, hand = (Bridge.Int.mul(arm, 2) + 1) | 0;
                var anchor = this.ropeAnchor[index].$clone();
                this.position[hand] = anchor.$clone().add( pc.Vec2.lengthClamp( this.position[hand].$clone().sub( anchor ), this.ropeLength[index] ) );
            },
            /*ChristmasActor.LimitRope end.*/

            /*ChristmasActor.DrawRope start.*/
            DrawRope: function (rope, arm) {
if ( TRACE ) { TRACE( "ChristmasActor#DrawRope", this ); }

                if (!UnityEngine.Object.op_Implicit(rope)) {
                    return;
                }
                rope.gameObject.SetActive(this.hanging);
                if (!this.hanging) {
                    return;
                }
                var index = (arm - ChristmasActor.RightArm) | 0;
                var delta = this.position[((Bridge.Int.mul(arm, 2) + 1) | 0)].$clone().sub( this.ropeAnchor[index] );
                rope.sizeDelta = new pc.Vec2( delta.length(), rope.sizeDelta.y );
                rope.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, Math.atan2(delta.y, delta.x) * UnityEngine.Mathf.Rad2Deg );
            },
            /*ChristmasActor.DrawRope end.*/

            /*ChristmasActor.RaiseForDrop start.*/
            RaiseForDrop: function (height) {
if ( TRACE ) { TRACE( "ChristmasActor#RaiseForDrop", this ); }

                for (var i = 0; i < this.position.length; i = (i + 1) | 0) {
                    this.position[i].y += height;
                    this.previous[i].y += height;
                }
                this.Draw();
            },
            /*ChristmasActor.RaiseForDrop end.*/

            /*ChristmasActor.Toss start.*/
            Toss: function (impulse) {
if ( TRACE ) { TRACE( "ChristmasActor#Toss", this ); }

                for (var i = 0; i < this.position.length; i = (i + 1) | 0) {
                    this.previous[i] = this.position[i].$clone().sub( impulse );
                }
            },
            /*ChristmasActor.Toss end.*/

            /*ChristmasActor.Buoyancy start.*/
            Buoyancy: function (surface, lift, dt, entryDrag) {
if ( TRACE ) { TRACE( "ChristmasActor#Buoyancy", this ); }

                for (var i = 0; i < this.position.length; i = (i + 1) | 0) {
                    if (Math.abs(this.position[i].x) > 150) {
                        continue;
                    }
                    var depth = Math.max(0, Math.min(1, 0.5 + (surface - this.position[i].y) / 34.0));
                    if (depth <= 0) {
                        continue;
                    }
                    var movement = this.position[i].$clone().sub( this.previous[i] );
                    var drag = movement.y < 0 ? entryDrag : 6.0;
                    movement = (movement.$clone().add( pc.Vec2.UP.clone().scale( (lift * depth * dt * dt) ) )).scale( 1.0 / ( (1.0 + drag * depth * dt) ) );
                    this.previous[i] = this.position[i].$clone().sub( movement );
                }
            },
            /*ChristmasActor.Buoyancy end.*/

            /*ChristmasActor.Step start.*/
            Step: function (dt, holdPose, pit, alive, grip, target) {
if ( TRACE ) { TRACE( "ChristmasActor#Step", this ); }

                var $t;
                for (var i = 0; i < this.position.length; i = (i + 1) | 0) {
                    var v = (this.position[i].$clone().sub( this.previous[i] )).scale( 0.98 );
                    this.previous[i] = this.position[i].$clone();
                    this.position[i] = this.position[i].$clone().add( v.$clone().add( new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y ).scale( (1000 * dt * dt) ) ) );
                    if (holdPose && !this.hanging && !this.detached[((Bridge.Int.div(i, 2)) | 0)]) {
                        this.position[i] = new pc.Vec2().lerp( this.position[i], this.pose[i], 0.12 );
                    }
                }
                if (holdPose && this.hanging && alive && !this.detached[ChristmasActor.HeadPart]) {
                    // Recover the head angle around the neck while the torso swings freely.
                    var upright = this.position[1].$clone().add( (this.position[2].$clone().sub( this.position[3] )).clone().normalize().$clone().scale( (ChristmasActor.$length[ChristmasActor.HeadPart] * ChristmasActor.Units) ) );
                    this.position[0] = new pc.Vec2().lerp( this.position[0], upright, 0.025 );
                }
                for (var iteration = 0; iteration < 8; iteration = (iteration + 1) | 0) {
                    for (var part = 0; part < ChristmasActor.PartCount; part = (part + 1) | 0) {
                        var a = Bridge.Int.mul(part, 2), b = (a + 1) | 0;
                        var axis = this.position[b].$clone().sub( this.position[a] );
                        var d = axis.length();
                        if (d > 0.001) {
                            var correction = axis.$clone().scale( (0.5 * (d - ChristmasActor.$length[part] * ChristmasActor.Units) / d) );
                            this.position[a] = this.position[a].$clone().add( correction.$clone() );
                            this.position[b] = this.position[b].$clone().sub( correction.$clone() );
                        }
                        if (part === ChristmasActor.Body || this.detached[part]) {
                            continue;
                        }
                        var pin = part === ChristmasActor.HeadPart ? b : a;
                        var offset = (this.Socket(part).sub( this.position[pin] )).scale( 0.7 );
                        this.position[pin] = this.position[pin].$clone().add( offset.$clone() );
                        var bodyPin = part >= ChristmasActor.RightLeg ? 3 : 2;
                        this.position[bodyPin] = this.position[bodyPin].$clone().sub( offset.$clone().scale( 0.42 ) );
                    }
                    if (this.hanging) {
                        this.LimitRope(ChristmasActor.RightArm);
                        this.LimitRope(ChristmasActor.LeftArm);
                    } else if (holdPose) {
                        this.position[3] = this.pose[3].$clone();
                        this.position[9] = this.pose[9].$clone();
                        this.position[11] = this.pose[11].$clone();
                    }
                    if (grip === ChristmasActor.HeadPart) {
                        var offset1 = pc.Vec2.lengthClamp( (target.$clone().sub( this.Head )).scale( 0.18 ), 3.0 );
                        this.position[0] = this.position[0].$clone().add( offset1.$clone() );
                        this.position[1] = this.position[1].$clone().add( offset1.$clone() );
                    } else if (grip === ChristmasActor.LeftArm) {
                        this.position[7] = new pc.Vec2().lerp( this.position[7], target, 0.72 );
                    }
                    for (var i1 = 0; i1 < this.position.length; i1 = (i1 + 1) | 0) {
                        // A point approaching the bank from below hits its vertical face.
                        if (pit && this.previous[i1].y < -167.0 && Math.abs(this.previous[i1].x) < 150.0 && this.position[i1].y < -167.0 && Math.abs(this.position[i1].x) >= 150.0) {
                            this.position[i1].x = ($t = this.position[i1].x, ($t === 0 ? 1 : Math.sign($t))) * 149.99;
                            this.previous[i1].x = this.position[i1].x;
                        }
                        var ground = pit ? (Math.abs(this.position[i1].x) < 150 ? -552 : -172) : -302;
                        this.position[i1].y = UnityEngine.Mathf.Max(ground + 5, this.position[i1].y);
                        this.position[i1].x = Math.max(-315, Math.min(this.position[i1].x, 315));
                    }
                }
                for (var i2 = 0; i2 < this.position.length; i2 = (i2 + 1) | 0) {
                    var ground1 = pit ? (Math.abs(this.position[i2].x) < 150 ? -552 : -172) : -302;
                    if (this.position[i2].y <= ground1 + 5.01) {
                        this.previous[i2].x = pc.math.lerp(this.previous[i2].x, this.position[i2].x, 0.4);
                        this.previous[i2].y = this.position[i2].y;
                    }
                }
                this.Draw();
                if (this.hatLoose) {
                    if (this.hatPosition.y > -288.0) {
                        this.hatVelocity.y -= 800 * dt;
                        this.hatPosition = this.hatPosition.$clone().add( this.hatVelocity.$clone().scale( dt ) );
                        this.hatPosition.y = UnityEngine.Mathf.Max(-288.0, this.hatPosition.y);
                        this.hatAngle += this.hatSpin * dt;
                    }
                    this.wornHat.position = this.face.parent.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.hatPosition));
                    this.wornHat.rotation = this.face.parent.rotation.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0, 0, this.hatAngle ) );
                }
            },
            /*ChristmasActor.Step end.*/

            /*ChristmasActor.Draw start.*/
            Draw: function () {
if ( TRACE ) { TRACE( "ChristmasActor#Draw", this ); }

                this.DrawRope(this.rightWristRope, ChristmasActor.RightArm);
                this.DrawRope(this.leftWristRope, ChristmasActor.LeftArm);
                for (var part = 0; part < ChristmasActor.PartCount; part = (part + 1) | 0) {
                    var rect = part === ChristmasActor.HeadPart ? this.face : part === ChristmasActor.Body ? this.chest : this.limb[((part - 2) | 0)];
                    var axis = this.position[Bridge.Int.mul(part, 2)].$clone().sub( this.position[((Bridge.Int.mul(part, 2) + 1) | 0)] );
                    rect.anchoredPosition = this.Center(part);
                    rect.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, Math.atan2(axis.y, axis.x) * UnityEngine.Mathf.Rad2Deg - 90 );
                }
            },
            /*ChristmasActor.Draw end.*/


        }
    });
    /*ChristmasActor end.*/

    /*ChristmasEars start.*/
    Bridge.define("ChristmasEars", {
        inherits: [UnityEngine.UI.MaskableGraphic],
        fields: {
            head: null,
            limits: null,
            detailRegions: null,
            eyes: null,
            drawEyes: false,
            uv: null
        },
        props: {
            mainTexture: {
                get: function () {
if ( TRACE ) { TRACE( "ChristmasEars#mainTexture#get", this ); }

                    return UnityEngine.Object.op_Implicit(this.head) ? this.head.texture : UnityEngine.Texture2D.whiteTexture;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ChristmasEars#init", this ); }

                this.limits = new UnityEngine.Vector4();
                this.eyes = new UnityEngine.Vector4();
                this.uv = new UnityEngine.Vector4();
            }
        },
        methods: {
            /*ChristmasEars.SetHead start.*/
            SetHead: function (sprite) {
if ( TRACE ) { TRACE( "ChristmasEars#SetHead", this ); }

                this.head = sprite;
                this.SetAllDirty();
            },
            /*ChristmasEars.SetHead end.*/

            /*ChristmasEars.Fit start.*/
            Fit: function (portrait, look) {
if ( TRACE ) { TRACE( "ChristmasEars#Fit", this ); }

                this.head = look.head;
                this.limits = look.earBounds.$clone();
                this.detailRegions = look.detailRegions;
                this.eyes = look.raisedEyes.$clone();
                this.drawEyes = look.hasRaisedEyes;
                this.rectTransform.sizeDelta = portrait.rectTransform.rect.size.$clone();
                this.SetAllDirty();
            },
            /*ChristmasEars.Fit end.*/

            /*ChristmasEars.OnPopulateMesh start.*/
            OnPopulateMesh: function (mesh) {
if ( TRACE ) { TRACE( "ChristmasEars#OnPopulateMesh", this ); }

                var $t;
                mesh.Clear();
                if (!UnityEngine.Object.op_Implicit(this.head)) {
                    return;
                }
                this.uv = UnityEngine.Sprites.DataUtility.GetOuterUV(this.head);
                this.AddRegion(mesh, 0, this.limits.x, 0, this.limits.y);
                this.AddRegion(mesh, this.limits.z, this.head.rect.width, 0, this.limits.w);
                if (this.detailRegions != null) {
                    $t = Bridge.getEnumerator(this.detailRegions);
                    try {
                        while ($t.moveNext()) {
                            var region = $t.Current.$clone();
                            this.AddRegion(mesh, region.x, region.z, region.y, region.w);
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                }
                if (this.drawEyes) {
                    this.AddEye(mesh, this.eyes.x, this.eyes.y);
                    this.AddEye(mesh, this.eyes.z, this.eyes.w);
                }
            },
            /*ChristmasEars.OnPopulateMesh end.*/

            /*ChristmasEars.AddEye start.*/
            AddEye: function (mesh, x, y) {
if ( TRACE ) { TRACE( "ChristmasEars#AddEye", this ); }

                // Follow the stepped outline of the 16-pixel eye, including its dark rim.
                this.AddRegion(mesh, x + 4, x + 12, y, y + 2);
                this.AddRegion(mesh, x + 2, x + 14, y + 2, y + 4);
                this.AddRegion(mesh, x, x + 16, y + 4, y + 12);
                this.AddRegion(mesh, x + 2, x + 14, y + 12, y + 14);
                this.AddRegion(mesh, x + 4, x + 12, y + 14, y + 16);
            },
            /*ChristmasEars.AddEye end.*/

            /*ChristmasEars.AddRegion start.*/
            AddRegion: function (mesh, left, right, top, bottom) {
if ( TRACE ) { TRACE( "ChristmasEars#AddRegion", this ); }

                if (bottom <= 0 || right <= left) {
                    return;
                }
                var start = mesh.currentVertCount;
                var src = this.head.rect.$clone();
                var area = this.rectTransform.rect.size.$clone();
                var scale = UnityEngine.Mathf.Min(area.x / src.width, area.y / src.height);
                for (var corner = 0; corner < 4; corner = (corner + 1) | 0) {
                    var x = corner < 2 ? left : right;
                    var y = corner === 0 || corner === 3 ? bottom : top;
                    var pos = new pc.Vec2( x - src.width * 0.5, src.height * 0.5 - y ).scale( scale );
                    var tex = new pc.Vec2( pc.math.lerp(this.uv.x, this.uv.z, x / src.width), pc.math.lerp(this.uv.w, this.uv.y, y / src.height) );
                    mesh.AddVert$1(UnityEngine.Vector3.FromVector2(pos), UnityEngine.Color32.op_Implicit$1(this.color), tex);
                }
                mesh.AddTriangle(start, ((start + 1) | 0), ((start + 2) | 0));
                mesh.AddTriangle(start, ((start + 2) | 0), ((start + 3) | 0));
            },
            /*ChristmasEars.AddRegion end.*/


        }
    });
    /*ChristmasEars end.*/

    /*ChristmasGameplay start.*/
    Bridge.define("ChristmasGameplay", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                HeadBreakHit: 0,
                MinimumWoundImpulse: 0,
                chipMasks: null,
                chipVelocity: null,
                breakOrder: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "ChristmasGameplay#init", this ); }

                    this.HeadBreakHit = 5;
                    this.MinimumWoundImpulse = 9.0;
                    this.chipMasks = System.Array.init([
                        System.Array.init(["dd...", "rr...", "drrdd", "..rrd"], System.String), 
                        System.Array.init(["dd..", "drrd"], System.String), 
                        System.Array.init([".dd", "rrd", "rd."], System.String), 
                        System.Array.init(["dd..", ".rrd", "..dd"], System.String), 
                        System.Array.init(["dr", "rd", ".d"], System.String), 
                        System.Array.init(["..dd", "drrd", "dd.."], System.String)
                    ], System.Array.type(System.String));
                    this.chipVelocity = System.Array.init([
                        new pc.Vec2( 180, 195 ), 
                        new pc.Vec2( 260, 105 ), 
                        new pc.Vec2( 85, 245 ), 
                        new pc.Vec2( 205, 45 ), 
                        new pc.Vec2( -55, 155 ), 
                        new pc.Vec2( 130, 115 )
                    ], UnityEngine.Vector2);
                    this.breakOrder = System.Array.init([
                        ChristmasActor.LeftLeg, 
                        ChristmasActor.RightLeg, 
                        ChristmasActor.RightArm
                    ], System.Int32);
                }
            },
            methods: {
                /*ChristmasGameplay.CardOutfit:static start.*/
                CardOutfit: function (index) {
if ( TRACE ) { TRACE( "ChristmasGameplay#CardOutfit", this ); }

                    return index === 1 ? 1 : 2;
                },
                /*ChristmasGameplay.CardOutfit:static end.*/


            }
        },
        fields: {
            characters: null,
            attacker: null,
            victim: null,
            snow: null,
            pit: null,
            stand: null,
            posts: null,
            choices: null,
            frame: null,
            weapon: null,
            guide: null,
            liquid: null,
            flakes: null,
            worldCamera: null,
            tool: null,
            liquidFill: null,
            poolFrames: null,
            drops: null,
            damageSurfaces: null,
            chipSprites: null,
            dropVelocity: null,
            mistLife: null,
            touchedLiquid: null,
            liquidTick: 0,
            liquidSoundDelay: 0,
            fragmentSpin: null,
            bounced: null,
            nextFragment: 0,
            nextDrop: 0,
            icicle: null,
            hammer: null,
            cards: null,
            cardPictures: null,
            cardFaces: null,
            handAnimation: null,
            choiceAnimation: null,
            liquids: null,
            syringes: null,
            cardBack: null,
            luna: null,
            sound: null,
            hit: null,
            burn: null,
            pick: null,
            splash: null,
            acid: null,
            hammerHit: null,
            Current: 0,
            pointer: 0,
            damage: 0,
            fluid: 0,
            wait: 0,
            idle: 0,
            clock: 0,
            cooldown: 0,
            immersion: 0,
            fill: 0,
            accumulator: 0,
            handPlaying: false,
            dragging: false,
            loose: false,
            finishing: false,
            pouring: false,
            aim: null,
            offset: null,
            velocity: null,
            grip: null,
            lastTip: null,
            lastGrip: null,
            impactPause: 0,
            icicleInContact: false,
            wear: null,
            flashingPart: 0,
            shakeTime: 0,
            shakeAngle: 0,
            slowTime: 0
        },
        props: {
            ParticleCount: {
                get: function () {
if ( TRACE ) { TRACE( "ChristmasGameplay#ParticleCount#get", this ); }

                    return this.drops.length;
                }
            },
            SprayCount: {
                get: function () {
if ( TRACE ) { TRACE( "ChristmasGameplay#SprayCount#get", this ); }

                    return ((this.ParticleCount - this.chipSprites.length) | 0);
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ChristmasGameplay#init", this ); }

                this.aim = new UnityEngine.Vector2();
                this.offset = new UnityEngine.Vector2();
                this.velocity = new UnityEngine.Vector2();
                this.grip = new UnityEngine.Vector2();
                this.lastTip = new UnityEngine.Vector2();
                this.lastGrip = new UnityEngine.Vector2();
                this.damageSurfaces = System.Array.init(6, null, ChristmasPartDamage);
                this.chipSprites = System.Array.init(Bridge.Int.mul(ChristmasGameplay.HeadBreakHit, ChristmasGameplay.chipMasks.length), null, UnityEngine.Sprite);
                this.touchedLiquid = System.Array.init(6, false, System.Boolean);
                this.wear = System.Array.init(6, 0, System.Single);
                this.flashingPart = -1;
            }
        },
        methods: {
            /*ChristmasGameplay.Card start.*/
            Card: function (i) {
if ( TRACE ) { TRACE( "ChristmasGameplay#Card", this ); }

                return i === 0 ? this.luna.cardOne : i === 1 ? this.luna.cardTwo : this.luna.cardThree;
            },
            /*ChristmasGameplay.Card end.*/

            /*ChristmasGameplay.Look start.*/
            Look: function (id) {
if ( TRACE ) { TRACE( "ChristmasGameplay#Look", this ); }

                return this.characters[Math.max(0, Math.min(id, ((this.characters.length - 1) | 0)))];
            },
            /*ChristmasGameplay.Look end.*/

            /*ChristmasGameplay.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "ChristmasGameplay#Start", this ); }

                var bloodSlots = 88;
                var extra = UnityEngine.Mathf.Max(0, ((bloodSlots - this.SprayCount) | 0));
                if (extra > 0) {
                    var oldLength = this.drops.length;
                    System.Array.resize(Bridge.ref(this, "drops"), ((oldLength + extra) | 0), null, ChristmasWorldSprite);
                    for (var i = oldLength; i < this.drops.length; i = (i + 1) | 0) {
                        this.drops[i] = UnityEngine.Object.Instantiate$1(ChristmasWorldSprite, this.drops[0], this.drops[0].transform.parent, false);
                    }
                }
                this.mistLife = System.Array.init(this.SprayCount, 0, System.Single);
                this.dropVelocity = System.Array.init(this.drops.length, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.fragmentSpin = System.Array.init(this.ParticleCount, 0, System.Single);
                this.bounced = System.Array.init(this.ParticleCount, false, System.Boolean);
                for (var i1 = 0; i1 < this.cards.length; i1 = (i1 + 1) | 0) {
                    var index = { v : i1 };
                    this.cards[i1].onClick.AddListener((function ($me, index) {
                        return Bridge.fn.bind($me, function () {
                            this.Choose(index.v);
                        });
                    })(this, index));
                }
                this.Enter(ChristmasGameplay.Step.Icicle);
            },
            /*ChristmasGameplay.Start end.*/

            /*ChristmasGameplay.Enter start.*/
            Enter: function (step) {
if ( TRACE ) { TRACE( "ChristmasGameplay#Enter", this ); }

                this.handPlaying = false;
                this.Current = step;
                this.dragging = false;
                this.loose = step === ChristmasGameplay.Step.Syringe;
                this.finishing = false;
                this.pouring = false;
                for (var i = 0; i < this.drops.length; i = (i + 1) | 0) {
                    this.drops[i].gameObject.SetActive(false);
                }
                this.clock = 0;
                this.idle = 5;
                this.damage = 0;
                this.cooldown = 0;
                this.velocity = pc.Vec2.ZERO.clone();
                this.impactPause = 0;
                if (step !== ChristmasGameplay.Step.Syringe) {
                    this.immersion = 0;
                }
                this.icicleInContact = false;
                System.Array.fill(this.touchedLiquid, false, 0, this.touchedLiquid.length);
                this.liquidTick = (this.liquidSoundDelay = 0);
                System.Array.fill(this.wear, 0, 0, this.wear.length);
                this.flashingPart = -1;
                this.shakeTime = (this.slowTime = 0);
                this.frame.localRotation = pc.Quat.IDENTITY.clone();
                if (step !== ChristmasGameplay.Step.Syringe) {
                    this.ClearDamage();
                }
                this.nextFragment = 0;
                var fight = step === ChristmasGameplay.Step.Icicle || step === ChristmasGameplay.Step.Hammer;
                this.snow.SetActive(fight);
                this.pit.SetActive(!fight);
                this.posts.SetActive(fight);
                this.stand.SetActive(step === ChristmasGameplay.Step.Icicle);
                this.attacker.gameObject.SetActive(step === ChristmasGameplay.Step.Icicle);
                this.weapon.gameObject.SetActive(fight);
                this.choices.SetActive(step >= ChristmasGameplay.Step.Character);
                if (step === ChristmasGameplay.Step.Icicle) {
                    this.attacker.Pose(this.Look(this.luna.attackerSkin), 1, new pc.Vec2( -45, -14 ), false);
                }
                if (fight) {
                    this.victim.Pose(this.Look(step === ChristmasGameplay.Step.Icicle ? this.luna.icicleSkin : this.luna.hammerSkin), step === ChristmasGameplay.Step.Icicle ? 2 : 1, new pc.Vec2( 80, 98 ), true);
                    var ice = step === ChristmasGameplay.Step.Icicle;
                    this.tool.sprite = ice ? this.icicle : this.hammer;
                    this.weapon.pivot = new pc.Vec2( 0.5, ice ? 0.142857149 : 0.12 );
                    this.weapon.sizeDelta = step === ChristmasGameplay.Step.Icicle ? new pc.Vec2( 28, 112 ) : new pc.Vec2( 72, 136 );
                    this.grip = step === ChristmasGameplay.Step.Icicle ? this.attacker.Hand.$clone() : new pc.Vec2( -152, -272 );
                    this.weapon.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, step === ChristmasGameplay.Step.Icicle ? 180 : -72 );
                    this.weapon.anchoredPosition = this.grip.$clone();
                    this.lastTip = this.Tip();
                    this.lastGrip = this.grip.$clone();
                }
                if (step === ChristmasGameplay.Step.Lava) {
                    this.victim.Pose(this.Look(this.luna.lavaSkin), 2, new pc.Vec2( -235, 20 ), false);
                    this.fluid = 0;
                }
                if (step === ChristmasGameplay.Step.Character) {
                    this.victim.gameObject.SetActive(false);
                }
                if (step === ChristmasGameplay.Step.Character || step === ChristmasGameplay.Step.Lava) {
                    this.fill = step === ChristmasGameplay.Step.Lava ? 1 : 0;
                    this.SetLiquid();
                }
                this.liquid.gameObject.SetActive(!fight);
                if (step >= ChristmasGameplay.Step.Character) {
                    this.ShowCards();
                }
                if (step === ChristmasGameplay.Step.Syringe) {
                    this.luna.ShowEndCard();
                }
            },
            /*ChristmasGameplay.Enter end.*/

            /*ChristmasGameplay.ShowCards start.*/
            ShowCards: function () {
if ( TRACE ) { TRACE( "ChristmasGameplay#ShowCards", this ); }

                var faces = this.Current === ChristmasGameplay.Step.Character;
                this.choiceAnimation.Play$4("Show choices", 0, 0.0);
                for (var i = 0; i < 3; i = (i + 1) | 0) {
                    var santa = ChristmasGameplay.CardOutfit(i) === 1;
                    var look = this.Look(this.Card(i));
                    this.cardPictures[i].sprite = faces ? this.cardBack : this.Current === ChristmasGameplay.Step.Liquid ? this.liquids[i] : this.syringes[i];
                    this.cardFaces[i].gameObject.SetActive(faces);
                    if (faces) {
                        this.cardFaces[i].sprite = santa ? look.santaPortrait : look.elfPortrait;
                    }
                }
            },
            /*ChristmasGameplay.ShowCards end.*/

            /*ChristmasGameplay.Choose start.*/
            Choose: function (i) {
if ( TRACE ) { TRACE( "ChristmasGameplay#Choose", this ); }

                if (this.finishing || this.pouring) {
                    return;
                }
                if (this.Current !== ChristmasGameplay.Step.Character && this.Current !== ChristmasGameplay.Step.Liquid) {
                    return;
                }
                this.sound.PlayOneShot(this.pick);
                this.choices.SetActive(false);
                this.idle = 0;
                if (this.Current === ChristmasGameplay.Step.Character) {
                    this.victim.Pose(this.Look(this.Card(i)), ChristmasGameplay.CardOutfit(i), new pc.Vec2( -235, 20 ), false);
                    this.victim.RaiseForDrop(55.0);
                    this.loose = true;
                    this.Finish(0.6);
                } else {
                    this.fluid = i;
                    this.pouring = true;
                    this.clock = 0;
                    this.SetLiquid();
                }
            },
            /*ChristmasGameplay.Choose end.*/

            /*ChristmasGameplay.SetLiquid start.*/
            SetLiquid: function () {
if ( TRACE ) { TRACE( "ChristmasGameplay#SetLiquid", this ); }

                this.liquid.sizeDelta = new pc.Vec2( 300, 264 * this.fill );
                this.liquidFill.sprite = this.poolFrames[((Bridge.Int.mul(this.fluid, 3) + (Bridge.Int.clip32((this.clock * 5)) % 3)) | 0)];
            },
            /*ChristmasGameplay.SetLiquid end.*/

            /*ChristmasGameplay.OnPointerDown start.*/
            OnPointerDown: function (e) {
if ( TRACE ) { TRACE( "ChristmasGameplay#OnPointerDown", this ); }

                if (this.dragging || this.finishing || this.Current >= ChristmasGameplay.Step.Character) {
                    return;
                }
                this.dragging = true;
                this.pointer = e.pointerId;
                this.aim = this.Local(e);
                this.idle = 0;
                if (this.Current === ChristmasGameplay.Step.Lava) {
                    this.offset = this.victim.Head.$clone().sub( this.aim );
                    this.loose = true;
                } else {
                    this.offset = pc.Vec2.ZERO.clone();
                }
            },
            /*ChristmasGameplay.OnPointerDown end.*/

            /*ChristmasGameplay.OnDrag start.*/
            OnDrag: function (e) {
if ( TRACE ) { TRACE( "ChristmasGameplay#OnDrag", this ); }

                if (this.dragging && this.pointer === e.pointerId) {
                    this.aim = this.Local(e);
                    this.idle = 0;
                }
            },
            /*ChristmasGameplay.OnDrag end.*/

            /*ChristmasGameplay.OnPointerUp start.*/
            OnPointerUp: function (e) {
if ( TRACE ) { TRACE( "ChristmasGameplay#OnPointerUp", this ); }

                if (this.dragging && this.pointer === e.pointerId) {
                    this.dragging = false;
                    this.idle = 0;
                }
            },
            /*ChristmasGameplay.OnPointerUp end.*/

            /*ChristmasGameplay.Local start.*/
            Local: function (e) {
if ( TRACE ) { TRACE( "ChristmasGameplay#Local", this ); }

                var screen = UnityEngine.Vector3.FromVector2(e.position.$clone());
                screen.z = this.frame.position.z - this.worldCamera.transform.position.z;
                return UnityEngine.Vector2.FromVector3(this.frame.InverseTransformPoint(this.worldCamera.ScreenToWorldPoint(screen)));
            },
            /*ChristmasGameplay.Local end.*/

            /*ChristmasGameplay.OnApplicationFocus start.*/
            OnApplicationFocus: function (focus) {
if ( TRACE ) { TRACE( "ChristmasGameplay#OnApplicationFocus", this ); }

                if (!focus) {
                    this.dragging = false;
                }
            },
            /*ChristmasGameplay.OnApplicationFocus end.*/

            /*ChristmasGameplay.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "ChristmasGameplay#Update", this ); }

                var $t;
                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.08);
                this.clock += dt;
                this.idle += dt;
                this.cooldown -= dt;
                var motionDt = this.slowTime > 0 ? dt * 0.4 : dt;
                this.slowTime -= dt;
                this.accumulator += motionDt;
                if (this.shakeTime > 0) {
                    this.shakeTime = UnityEngine.Mathf.Max(0, this.shakeTime - dt);
                    this.frame.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, this.shakeAngle * Math.sin(this.shakeTime * 95) * this.shakeTime / 0.16 );
                }
                while (this.accumulator >= 0.0166666675) {
                    this.Simulate(0.0166666675);
                    this.accumulator -= 0.0166666675;
                }
                if (this.finishing) {
                    this.wait -= dt;
                    if (this.wait <= 0) {
                        this.Enter(((this.Current + 1) | 0));
                    }
                }
                if (this.pit.activeSelf) {
                    this.SetLiquid();
                }
                $t = Bridge.getEnumerator(this.damageSurfaces);
                try {
                    while ($t.moveNext()) {
                        var surface = $t.Current;
                        if (surface != null) {
                            surface.Advance(motionDt);
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.AdvanceDebris(motionDt);
                if (this.snow.activeSelf) {
                    for (var i = 0; i < this.flakes.length; i = (i + 1) | 0) {
                        var p = this.flakes[i].anchoredPosition.$clone();
                        p.y -= (((38 + Bridge.Int.mul(i % 3, 16)) | 0)) * dt;
                        p.x += Math.sin(this.clock + i) * 9 * dt;
                        if (p.y < -301) {
                            p.y = 572;
                        }
                        this.flakes[i].anchoredPosition = p.$clone();
                    }
                }
                this.Hint();
            },
            /*ChristmasGameplay.Update end.*/

            /*ChristmasGameplay.Simulate start.*/
            Simulate: function (dt) {
if ( TRACE ) { TRACE( "ChristmasGameplay#Simulate", this ); }

                if (this.Current === ChristmasGameplay.Step.Icicle || this.Current === ChristmasGameplay.Step.Hammer) {
                    this.Fight(dt);
                    return;
                }
                if (!this.victim.gameObject.activeSelf) {
                    return;
                }
                if (this.pouring) {
                    this.fill = UnityEngine.Mathf.Min(1, this.fill + dt / 0.6);
                    this.SetLiquid();
                    if (!this.loose && this.clock >= 0.3) {
                        this.loose = true;
                        this.victim.Toss(new pc.Vec2( 5, 4 ));
                    }
                }
                if (this.loose && this.fill > 0.02) {
                    var surface = this.liquid.anchoredPosition.y + this.liquid.rect.yMax;
                    var lift = this.fluid === 1 ? 1600.0 : 2400.0;
                    if (this.fluid === 2) {
                        lift *= pc.math.lerp(0.2, 1.0, pc.math.inverseLerp(0.35, 0.7, this.immersion));
                    }
                    this.victim.Buoyancy(surface, lift, dt, this.fluid === 0 ? 6.0 : 3.5);
                }
                this.victim.Step(dt, !this.loose, true, true, this.dragging ? 0 : -1, this.aim.$clone().add( this.offset ));
                if (this.loose && (this.Current === ChristmasGameplay.Step.Lava || this.Current === ChristmasGameplay.Step.Liquid)) {
                    this.UpdateImmersion(dt);
                }
            },
            /*ChristmasGameplay.Simulate end.*/

            /*ChristmasGameplay.UpdateImmersion start.*/
            UpdateImmersion: function (dt) {
if ( TRACE ) { TRACE( "ChristmasGameplay#UpdateImmersion", this ); }

                if (this.fill <= 0.02) {
                    return;
                }
                this.liquidTick -= dt;
                this.liquidSoundDelay -= dt;
                if (this.liquidTick > 0) {
                    return;
                }
                var interval = 0.08;
                this.liquidTick += interval;
                var pool = this.liquid.rect.$clone();
                pool.position = pool.position.$clone().add( this.liquid.anchoredPosition.$clone() );
                var submerged = false, firstContact = false;
                for (var part = 0; part < this.touchedLiquid.length; part = (part + 1) | 0) {
                    var image = this.victim.PartImage(part).rectTransform;
                    var bounds = image.rect.$clone();
                    var origin = UnityEngine.Vector2.FromVector3(this.frame.InverseTransformPoint(image.TransformPoint$1(UnityEngine.Vector3.FromVector2(bounds.min))));
                    var right = UnityEngine.Vector2.FromVector3(this.frame.InverseTransformPoint(image.TransformPoint$1(UnityEngine.Vector3.FromVector2(new pc.Vec2( bounds.xMax, bounds.yMin ))))).sub( origin );
                    var up = UnityEngine.Vector2.FromVector3(this.frame.InverseTransformPoint(image.TransformPoint$1(UnityEngine.Vector3.FromVector2(new pc.Vec2( bounds.xMin, bounds.yMax ))))).sub( origin );
                    if (origin.y + UnityEngine.Mathf.Min(0, right.y) + UnityEngine.Mathf.Min(0, up.y) > pool.yMax) {
                        continue;
                    }
                    this.PrepareDamageSurface(part);
                    var pixels = this.damageSurfaces[part].sprite.rect.$clone();
                    var dx = right.$clone().scale( 1.0 / ( pixels.width ) ), dy = up.$clone().scale( 1.0 / ( pixels.height ) );
                    var x = { };
                    if (!this.damageSurfaces[part].TouchLiquid(origin.$clone().add( (dx.$clone().add( dy )).scale( 0.5 ) ), dx, dy, pool.$clone(), this.fluid, x)) {
                        continue;
                    }
                    submerged = true;
                    var first = !this.touchedLiquid[part];
                    if (first || UnityEngine.Random.value < 0.28) {
                        this.EmitLiquidParticles(new pc.Vec2( x.v, pool.yMax ), first ? 8 : 2);
                    }
                    firstContact = !!(firstContact | first);
                    this.touchedLiquid[part] = true;
                }
                if (!submerged || this.finishing) {
                    return;
                }
                if (firstContact) {
                    this.shakeAngle = 0.6;
                    this.shakeTime = 0.12;
                }
                if (this.liquidSoundDelay <= 0 && (this.fluid !== 1 || firstContact)) {
                    this.sound.PlayOneShot$1(this.fluid === 1 ? this.splash : this.fluid === 2 ? this.acid : this.burn, 0.65);
                    this.liquidSoundDelay = 0.6;
                }
                this.immersion += interval;
                if (this.immersion >= (this.Current === ChristmasGameplay.Step.Lava ? 2.2 : this.fluid === 1 ? 1.4 : 1.0)) {
                    if (this.fluid === 1) {
                        this.EmitLiquidParticles(this.victim.Head, 12);
                    } else {
                        this.slowTime = 0.5;
                    }
                    this.Finish(this.Current === ChristmasGameplay.Step.Lava ? 2.5 : 0.7);
                }
            },
            /*ChristmasGameplay.UpdateImmersion end.*/

            /*ChristmasGameplay.EmitLiquidParticles start.*/
            EmitLiquidParticles: function (point, count) {
if ( TRACE ) { TRACE( "ChristmasGameplay#EmitLiquidParticles", this ); }

                for (var n = 0; n < count; n = (n + 1) | 0) {
                    var k = Bridge.identity(this.nextDrop, ((this.nextDrop = (this.nextDrop + 1) | 0))) % this.SprayCount;
                    var smoke = this.fluid === 0 && n === 0;
                    var p = this.drops[k];
                    p.sprite = null;
                    p.color = smoke ? new pc.Color( 0.32, 0.28, 0.26, 0.65 ) : pc.Color.lerp( new pc.Color( 1, 1, 0, 1 ), new pc.Color( 1, 0.22, 0.025, 1 ), UnityEngine.Random.value );
                    if (this.fluid === 1) {
                        p.color = new pc.Color( 0.78, 0.92, 1.0, 0.8 );
                    }
                    if (this.fluid === 2) {
                        p.color = pc.Color.lerp( new pc.Color( 0.46, 0.78, 0.12, 1 ), new pc.Color( 0.75, 1.0, 0.28, 1 ), UnityEngine.Random.value );
                    }
                    var rect = p.rectTransform;
                    rect.localRotation = pc.Quat.IDENTITY.clone();
                    rect.sizeDelta = pc.Vec2.ONE.clone().scale( (smoke ? 10.0 : UnityEngine.Random.Range$1(2.5, 5.0)) );
                    rect.anchoredPosition = point.$clone().add( new pc.Vec2( UnityEngine.Random.Range$1(-6.0, 6.0), 3 ) );
                    this.dropVelocity[k] = new pc.Vec2( UnityEngine.Random.Range$1(-58.0, 58.0), smoke ? 52.0 : UnityEngine.Random.Range$1(80.0, 155.0) );
                    if (this.fluid === 1) {
                        this.dropVelocity[k] = new pc.Vec2( UnityEngine.Random.Range$1(-14.0, 14.0), UnityEngine.Random.Range$1(55.0, 95.0) );
                    }
                    this.mistLife[k] = this.fluid === 1 ? UnityEngine.Random.Range$1(0.6, 0.95) : (smoke ? 0.7 : 0.4);
                    p.gameObject.SetActive(true);
                }
            },
            /*ChristmasGameplay.EmitLiquidParticles end.*/

            /*ChristmasGameplay.Fight start.*/
            Fight: function (dt) {
if ( TRACE ) { TRACE( "ChristmasGameplay#Fight", this ); }

                var held = this.Current === ChristmasGameplay.Step.Icicle;
                if (this.impactPause > 0) {
                    this.impactPause -= dt;
                    return;
                }
                if (held) {
                    var desired = this.dragging ? this.attacker.Chest.$clone().add( pc.Vec2.lengthClamp( this.aim.$clone().sub( this.attacker.Chest ), 113 ) ) : this.attacker.Hand.$clone();
                    this.attacker.Step(dt, true, false, true, this.dragging ? ChristmasActor.LeftArm : -1, desired.$clone());
                    this.grip = this.attacker.Hand.$clone();
                    this.RotateTool(this.dragging ? this.attacker.Hand.$clone().sub( this.attacker.Chest ) : new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y ), dt);
                } else {
                    if (this.dragging) {
                        this.velocity = this.velocity.$clone().add( (this.aim.$clone().sub( this.grip )).scale( 85 ).scale( dt ) );
                        this.velocity = this.velocity.$clone().scale( 0.81 );
                    } else {
                        this.velocity.y -= 900 * dt;
                        this.velocity = this.velocity.$clone().scale( 0.99 );
                    }
                    this.grip = this.grip.$clone().add( this.velocity.$clone().scale( dt ) );
                    this.grip.x = Math.max(-300, Math.min(this.grip.x, 300));
                    this.grip.y = Math.max(-278, Math.min(this.grip.y, 470));
                    if (this.dragging && this.velocity.lengthSq() > 225) {
                        this.RotateTool(this.velocity, dt);
                    }
                }
                this.weapon.anchoredPosition = this.grip.$clone();
                var tip = this.Tip();
                this.victim.Step(dt, !this.finishing, false, !this.finishing, -1, pc.Vec2.ZERO.clone());
                var touching = false;
                if (held && !this.finishing) {
                    touching = this.ResolveIcicleContact(tip);
                    tip = this.Tip();
                }
                if (!held && !this.finishing) {
                    var delta = tip.$clone().sub( this.lastTip );
                    for (var j = 1; j <= 4; j = (j + 1) | 0) {
                        var sweptTip = this.lastTip.$clone().add( delta.$clone().scale( (j * 0.25) ) );
                        var contact = sweptTip.$clone();
                        var d = { };
                        var onBody = { v : new UnityEngine.Vector2() }, bodyMovement = { v : new UnityEngine.Vector2() };
                        var part = this.victim.Nearest(contact, d, onBody, bodyMovement);
                        var radius = 42;
                        if (d.v > radius) {
                            // Also test the underside of the hammer head.
                            contact = pc.Vec2.moveTowards( contact, this.grip, 22 );

                            part = this.victim.Nearest(contact, d, onBody, bodyMovement);
                        }
                        if (d.v > radius) {
                            continue;
                        }
                        touching = true;
                        var relative = delta.$clone().sub( bodyMovement.v );
                        var normal = d.v > 0.01 ? (onBody.v.$clone().sub( contact )).scale( 1.0 / ( d.v ) ) : relative.clone().normalize().$clone();
                        var closing = relative.dot( normal );
                        if (closing <= 0) {
                            continue;
                        }
                        this.grip = this.grip.$clone().sub( tip.$clone().sub( sweptTip ) );
                        this.grip = this.grip.$clone().sub( normal.$clone().scale( UnityEngine.Mathf.Max(0, radius - d.v) ) );
                        this.velocity = this.velocity.$clone().sub( normal.$clone().scale( (UnityEngine.Mathf.Max(0, this.velocity.dot( normal )) + 0.24 * closing / dt) ) );
                        var impulse = pc.Vec2.lengthClamp( normal.$clone().scale( closing ).scale( 2.2 ).add( (relative.$clone().sub( normal.$clone().scale( closing ) )).scale( 0.35 ) ), 34 );
                        this.weapon.anchoredPosition = this.grip.$clone();
                        tip = this.Tip();
                        this.victim.Impact(part, onBody.v, impulse);
                        if (this.cooldown > 0 || impulse.dot( normal ) < ChristmasGameplay.MinimumWoundImpulse) {
                            break;
                        }

                        this.RegisterHit(part, onBody.v, contact, impulse, Math.max(0, Math.min(1, closing / 18.0)), false);
                        break;
                    }
                }
                if (held && !touching) {
                    this.icicleInContact = false;
                }
                if (this.flashingPart >= 0 && this.cooldown < 0.37) {
                    this.victim.TintPart(this.flashingPart, new pc.Color( 1, 1, 1, 1 ));
                    this.flashingPart = -1;
                }
                this.lastTip = tip.$clone();
                this.lastGrip = this.grip.$clone();
            },
            /*ChristmasGameplay.Fight end.*/

            /*ChristmasGameplay.ResolveIcicleContact start.*/
            ResolveIcicleContact: function (tip) {
if ( TRACE ) { TRACE( "ChristmasGameplay#ResolveIcicleContact", this ); }

                var travel = tip.$clone().sub( this.lastTip ), handTravel = this.grip.$clone().sub( this.lastGrip );
                var steps = UnityEngine.Mathf.Max(4, Math.ceil(UnityEngine.Mathf.Max(travel.length(), handTravel.length()) / 8.0));
                var touching = false;
                for (var step = 1; step <= steps; step = (step + 1) | 0) {
                    var time = step / steps;
                    // Sample from the point through the thicker base, including the section behind the hand.
                    for (var sample = 0; sample <= 10; sample = (sample + 1) | 0) {
                        var along = 1.0 - sample * 0.11;
                        var now = new pc.Vec2().lerpUnclamped( this.grip, tip, along );
                        var before = new pc.Vec2().lerpUnclamped( this.lastGrip, this.lastTip, along );
                        var contact = new pc.Vec2().lerp( before, now, time );
                        var distance = { };
                        var body = { v : new UnityEngine.Vector2() }, movement = { v : new UnityEngine.Vector2() };
                        var part = this.victim.Nearest(contact, distance, body, movement, time);
                        var radius = pc.math.lerp(26.0, 21.0, Math.max(0, Math.min(1, along)));
                        if (distance.v >= radius) {
                            continue;
                        }
                        touching = true;
                        var relative = now.$clone().sub( before ).sub( movement.v );
                        var normal = distance.v > 0.01 ? (body.v.$clone().sub( contact )).scale( 1.0 / ( distance.v ) ) : relative.clone().normalize().$clone();
                        var closing = relative.dot( normal );
                        if (closing <= 0) {
                            continue;
                        }
                        var correction = contact.$clone().sub( now ).sub( normal.$clone().scale( (radius - distance.v) ) );
                        this.attacker.DeflectHand(correction);
                        var corrected = now.$clone().add( correction );
                        this.grip = this.attacker.Hand.$clone();
                        if (along > 0.12 && (corrected.$clone().sub( this.grip )).lengthSq() > 1) {
                            var axis = corrected.$clone().sub( this.grip );
                            this.weapon.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, Math.atan2(axis.y, axis.x) * UnityEngine.Mathf.Rad2Deg - 90.0 );
                        }
                        this.weapon.anchoredPosition = this.grip.$clone();
                        var impulse = pc.Vec2.lengthClamp( normal.$clone().scale( closing ).scale( 1.6 ).add( (relative.$clone().sub( normal.$clone().scale( closing ) )).scale( 0.25 ) ), 22.0 );
                        this.victim.Impact(part, body.v, impulse);
                        if (this.dragging && this.cooldown <= 0 && impulse.dot( normal ) >= ChristmasGameplay.MinimumWoundImpulse && !this.icicleInContact) {
                            this.icicleInContact = true;
                            this.RegisterHit(part, body.v, contact, impulse, Math.max(0, Math.min(1, closing / 13.0)), true);
                        }
                        return true;
                    }
                }
                return touching;
            },
            /*ChristmasGameplay.ResolveIcicleContact end.*/

            /*ChristmasGameplay.RegisterHit start.*/
            RegisterHit: function (part, onBody, contact, impulse, strength, held) {
if ( TRACE ) { TRACE( "ChristmasGameplay#RegisterHit", this ); }

                this.damage = (this.damage + 1) | 0;
                this.cooldown = 0.5;
                this.wear[part] += pc.math.lerp(0.29, held ? 0.54 : 0.66, strength);
                this.flashingPart = part;
                this.victim.TintPart(part, new pc.Color( 1, 0.56, 0.55, 1 ));
                this.sound.PlayOneShot$1(held ? this.hit : this.hammerHit, pc.math.lerp(0.65, 1.0, strength));
                this.shakeAngle = pc.math.lerp(0.6, 2.1, strength);
                this.shakeTime = 0.16;
                this.impactPause = pc.math.lerp(0.045, 0.075, strength);

                var direction = impulse.clone().normalize().$clone();
                var count = Math.round((held ? 18 : 14) + strength * 12);
                var woundScale = pc.math.lerp(1.0, 1.8, (this.damage - 1.0) / (4));

                this.SprayBlood(contact, direction, strength, count, 12);
                for (var other = 0; other < this.wear.length; other = (other + 1) | 0) {
                    if (other === part || this.victim.IsDetached(other)) {
                        continue;
                    }
                    this.PrepareDamageSurface(other);
                    this.damageSurfaces[other].Scuff(part === ChristmasActor.Body || other === ChristmasActor.Body ? 2 : 1, woundScale);
                }
                var broken = this.wear[part] >= 1.0;
                var impact = new pc.Vec2().lerp( onBody, contact, 0.6 );
                this.CutAt(part, impact, pc.math.lerp(4.5, 8.0, strength) * woundScale, held || this.wear[part] > 0.3);
                for (var i = 0; i < ChristmasGameplay.chipMasks.length; i = (i + 1) | 0) {
                    this.EmitChip(impact, direction, i);
                }
                var kick = impulse.$clone().scale( 0.35 ).add( pc.Vec2.UP.clone().scale( 3 ) );
                if (broken && part !== ChristmasActor.Body && part !== ChristmasActor.HeadPart) {
                    this.BreakPart(part, kick);
                }
                if (this.damage === 3) {
                    this.victim.ReleaseHat(direction);
                }
                var milestone = (this.damage - (held ? 4 : 3)) | 0;
                if (milestone >= 0 && milestone < ChristmasGameplay.breakOrder.length) {
                    this.BreakPart(ChristmasGameplay.breakOrder[milestone], kick);
                }
                if (this.damage === ChristmasGameplay.HeadBreakHit) {
                    this.BreakPart(ChristmasActor.HeadPart, kick);
                    this.slowTime = 0.52;
                    this.Finish(held ? 3 : 1.8);
                }
            },
            /*ChristmasGameplay.RegisterHit end.*/

            /*ChristmasGameplay.SprayBlood start.*/
            SprayBlood: function (contact, direction, strength, count, mistCount) {
if ( TRACE ) { TRACE( "ChristmasGameplay#SprayBlood", this ); }

                var hitAngle = Math.atan2(direction.y, direction.x);
                for (var n = 0; n < ((count + mistCount) | 0); n = (n + 1) | 0) {
                    var k = Bridge.identity(this.nextDrop, ((this.nextDrop = (this.nextDrop + 1) | 0))) % this.SprayCount;
                    var mist = n >= count;
                    var drop = this.drops[k];
                    drop.gameObject.SetActive(true);
                    drop.sprite = null;
                    drop.rectTransform.localRotation = pc.Quat.IDENTITY.clone();
                    drop.rectTransform.anchoredPosition = contact.$clone();
                    var size = mist || UnityEngine.Random.value < 0.5 ? 2.5 : 5.0;
                    drop.rectTransform.sizeDelta = pc.Vec2.ONE.clone().scale( size );
                    drop.color = mist ? new pc.Color( 0.91, 0.19, 0.16, 1 ) : pc.Color.lerp( new pc.Color( 0.41, 0.025, 0.05, 1 ), new pc.Color( 0.83, 0.055, 0.08, 1 ), UnityEngine.Random.value );
                    var angle = mist ? UnityEngine.Random.Range$1(-3.14159274, UnityEngine.Mathf.PI) : hitAngle + UnityEngine.Random.Range$1(-1.2, 1.2);
                    var speed = mist ? UnityEngine.Random.Range$1(100.0, 310.0) : (155.0 + 100.0 * strength) * UnityEngine.Random.Range$1(0.35, 1.35);
                    this.dropVelocity[k] = new pc.Vec2( Math.cos(angle), Math.sin(angle) ).scale( speed ).add( pc.Vec2.UP.clone().scale( (mist ? 80.0 : 52.0) ) );
                    this.mistLife[k] = mist ? UnityEngine.Random.Range$1(0.35, 0.6) : 0.0;
                }
            },
            /*ChristmasGameplay.SprayBlood end.*/

            /*ChristmasGameplay.BreakPart start.*/
            BreakPart: function (part, kick) {
if ( TRACE ) { TRACE( "ChristmasGameplay#BreakPart", this ); }

                if (this.victim.IsDetached(part)) {
                    return;
                }
                var socket = this.victim.AttachmentPoint(part);
                this.victim.Detach(part, kick);
                this.CutAt(ChristmasActor.Body, socket, 5.0, true);
                this.SprayBlood(socket, kick.clone().normalize(), 0.75, 10, 5);
                this.CutAt(part, socket, 4.0, false);
            },
            /*ChristmasGameplay.BreakPart end.*/

            /*ChristmasGameplay.CutAt start.*/
            CutAt: function (part, point, radius, removeCore) {
if ( TRACE ) { TRACE( "ChristmasGameplay#CutAt", this ); }

                this.PrepareDamageSurface(part);
                var image = this.victim.PartImage(part).rectTransform;
                var local = UnityEngine.Vector2.FromVector3(image.InverseTransformPoint(this.frame.TransformPoint$1(UnityEngine.Vector3.FromVector2(point))));
                this.damageSurfaces[part].Cut(UnityEngine.Rect.PointToNormalized(image.rect, local), radius, removeCore);
            },
            /*ChristmasGameplay.CutAt end.*/

            /*ChristmasGameplay.EmitChip start.*/
            EmitChip: function (point, direction, variant) {
if ( TRACE ) { TRACE( "ChristmasGameplay#EmitChip", this ); }

                var slot = Bridge.identity(this.nextFragment, ((this.nextFragment = (this.nextFragment + 1) | 0))) % this.chipSprites.length;
                var mask = ChristmasGameplay.chipMasks[variant];
                var w = mask[0].length, h = mask.length;
                if (this.chipSprites[slot] == null) {
                    var texture = new UnityEngine.Texture2D.$ctor11(w, h, UnityEngine.TextureFormat.RGBA32, false);
                    texture.filterMode = UnityEngine.FilterMode.Point;
                    texture.wrapMode = UnityEngine.TextureWrapMode.Clamp;
                    var colors = System.Array.init(Bridge.Int.mul(w, h), function (){
                        return new UnityEngine.Color32();
                    }, UnityEngine.Color32);
                    for (var y = 0; y < h; y = (y + 1) | 0) {
                        for (var x = 0; x < w; x = (x + 1) | 0) {
                            var pixel = mask[y].charCodeAt(x);
                            if (pixel !== 46) {
                                colors[((Bridge.Int.mul(y, w) + x) | 0)] = pixel === 114 ? new UnityEngine.Color32.$ctor1(134, 20, 24, 255) : new UnityEngine.Color32.$ctor1(75, 9, 15, 255);
                            }
                        }
                    }
                    texture.SetPixels32$1(colors);
                    texture.Apply$1(false);
                    this.chipSprites[slot] = UnityEngine.Sprite.Create$3(texture, new UnityEngine.Rect.$ctor1(0, 0, w, h), new pc.Vec2( 0.5, 0.5 ), 100, 0, UnityEngine.SpriteMeshType.FullRect);
                }
                var k = (this.SprayCount + slot) | 0;
                var piece = this.drops[k];
                piece.sprite = this.chipSprites[slot];
                piece.color = new pc.Color( 1, 1, 1, 1 );
                piece.gameObject.SetActive(true);
                var rect = piece.rectTransform;
                rect.anchoredPosition = point.$clone();
                rect.localRotation = pc.Quat.IDENTITY.clone();
                rect.sizeDelta = new pc.Vec2( w, h ).scale( 2.5 );
                var side = direction.x < 0 ? -1.0 : 1.0;
                var launch = ChristmasGameplay.chipVelocity[variant].$clone();
                this.dropVelocity[k] = new pc.Vec2( side * launch.x, launch.y );
                this.bounced[k] = false;
                this.fragmentSpin[k] = side * (variant % 2 === 0 ? 270.0 : -390.0);
            },
            /*ChristmasGameplay.EmitChip end.*/

            /*ChristmasGameplay.PrepareDamageSurface start.*/
            PrepareDamageSurface: function (part) {
if ( TRACE ) { TRACE( "ChristmasGameplay#PrepareDamageSurface", this ); }

                if (this.damageSurfaces[part] != null) {
                    return;
                }
                this.damageSurfaces[part] = new ChristmasPartDamage(this.victim.PartImage(part).sprite, part === ChristmasActor.Body, part === ChristmasActor.HeadPart ? this.victim.DetailMask : null);
                this.victim.SetDamagedSprite(part, this.damageSurfaces[part]);
            },
            /*ChristmasGameplay.PrepareDamageSurface end.*/

            /*ChristmasGameplay.ClearDamage start.*/
            ClearDamage: function () {
if ( TRACE ) { TRACE( "ChristmasGameplay#ClearDamage", this ); }

                for (var i = 0; i < this.damageSurfaces.length; i = (i + 1) | 0) {
                    if (this.damageSurfaces[i] == null) {
                        continue;
                    }
                    this.damageSurfaces[i].Dispose();
                    this.damageSurfaces[i] = null;
                }
            },
            /*ChristmasGameplay.ClearDamage end.*/

            /*ChristmasGameplay.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "ChristmasGameplay#OnDestroy", this ); }

                var $t;
                this.ClearDamage();
                $t = Bridge.getEnumerator(this.chipSprites);
                try {
                    while ($t.moveNext()) {
                        var chip = $t.Current;
                        if (!UnityEngine.Object.op_Implicit(chip)) {
                            continue;
                        }
                        UnityEngine.Object.Destroy(chip.texture);
                        UnityEngine.Object.Destroy(chip);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*ChristmasGameplay.OnDestroy end.*/

            /*ChristmasGameplay.AdvanceDebris start.*/
            AdvanceDebris: function (dt) {
if ( TRACE ) { TRACE( "ChristmasGameplay#AdvanceDebris", this ); }

                var floor = -299.0;
                for (var i = 0; i < this.ParticleCount; i = (i + 1) | 0) {
                    var particle = this.drops[i];
                    if (!particle.gameObject.activeSelf) {
                        continue;
                    }
                    var rect = particle.rectTransform;
                    var fragment = i >= this.SprayCount;
                    if (!fragment && (this.Current === ChristmasGameplay.Step.Lava || this.Current === ChristmasGameplay.Step.Liquid)) {
                        var smoke = rect.sizeDelta.x >= 10.0;
                        this.mistLife[i] -= dt;
                        if (this.mistLife[i] <= 0) {
                            particle.gameObject.SetActive(false);
                            continue;
                        }
                        rect.anchoredPosition = rect.anchoredPosition.$clone().add( this.dropVelocity[i].$clone().scale( dt ) );
                        if (smoke) {
                            rect.sizeDelta = rect.sizeDelta.$clone().add( pc.Vec2.ONE.clone().scale( (18.0 * dt) ) );
                        } else {
                            if (this.fluid === 0) {
                                this.dropVelocity[i] = this.dropVelocity[i].$clone().add( new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y ).scale( (360.0 * dt) ) );
                            } else {
                                this.dropVelocity[i] = this.dropVelocity[i].$clone().scale( UnityEngine.Mathf.Exp(-1.8 * dt) );
                            }
                        }
                        var tint = particle.color.$clone();
                        tint.a = smoke ? this.mistLife[i] * 0.9 : Math.max(0, Math.min(1, this.mistLife[i] * 5));
                        particle.color = tint.$clone();
                        continue;
                    }
                    if (!fragment && this.mistLife[i] > 0.0) {
                        this.mistLife[i] -= dt;
                        if (this.mistLife[i] <= 0.0) {
                            particle.gameObject.SetActive(false);
                            continue;
                        }
                        var color = particle.color.$clone();
                        color.a = Math.max(0, Math.min(1, this.mistLife[i] / 0.32));
                        particle.color = color.$clone();
                    }
                    // Rest the painted piece on the ground, rather than burying its centre in the floor.
                    var landingY = fragment ? floor + rect.sizeDelta.y * 0.22 : floor;
                    var p = rect.anchoredPosition.$clone();
                    if (p.y <= landingY && pc.Vec2.equals( this.dropVelocity[i], pc.Vec2.ZERO.clone() )) {
                        continue;
                    }
                    p = p.$clone().add( this.dropVelocity[i].$clone().scale( dt ) );
                    this.dropVelocity[i] = this.dropVelocity[i].$clone().add( new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y ).scale( ((fragment ? 800.0 : 980.0) * dt) ) );
                    if (fragment) {
                        rect.Rotate(0, 0, this.fragmentSpin[i] * dt);
                    }
                    if (p.y <= landingY) {
                        p.y = landingY;
                        if (fragment && !this.bounced[i] && this.dropVelocity[i].y < -60) {
                            this.dropVelocity[i] = new pc.Vec2( this.dropVelocity[i].x * 0.58, -this.dropVelocity[i].y * 0.34 );
                            this.bounced[i] = true;
                            this.fragmentSpin[i] *= 0.48;
                        } else {
                            this.dropVelocity[i] = pc.Vec2.ZERO.clone();
                            if (fragment) {
                                rect.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, 90.0 * Math.round(rect.localEulerAngles.z / 90.0) );
                            } else {
                                rect.localRotation = pc.Quat.IDENTITY.clone();
                                rect.sizeDelta = new pc.Vec2( rect.sizeDelta.x * 1.55, rect.sizeDelta.y * 0.38 );
                            }
                        }
                    }
                    rect.anchoredPosition = p.$clone();
                }
            },
            /*ChristmasGameplay.AdvanceDebris end.*/

            /*ChristmasGameplay.RotateTool start.*/
            RotateTool: function (direction, dt) {
if ( TRACE ) { TRACE( "ChristmasGameplay#RotateTool", this ); }

                if (direction.lengthSq() < 1) {
                    return;
                }
                var angle = Math.atan2(direction.y, direction.x) * UnityEngine.Mathf.Rad2Deg - 90;
                this.weapon.localRotation = pc.Quat.rotateTowards( this.weapon.localRotation.$clone(), new pc.Quat().setFromEulerAngles_Unity( 0, 0, angle ), dt * 570 );
            },
            /*ChristmasGameplay.RotateTool end.*/

            /*ChristmasGameplay.Tip start.*/
            Tip: function () {
if ( TRACE ) { TRACE( "ChristmasGameplay#Tip", this ); }

                return this.grip.$clone().add( UnityEngine.Vector2.FromVector3((this.weapon.localRotation.transformVector( pc.Vec3.UP.clone() ))).scale( (this.weapon.sizeDelta.y * (this.Current === ChristmasGameplay.Step.Icicle ? 0.8214286 : 0.78)) ) );
            },
            /*ChristmasGameplay.Tip end.*/

            /*ChristmasGameplay.Finish start.*/
            Finish: function (delay) {
if ( TRACE ) { TRACE( "ChristmasGameplay#Finish", this ); }

                this.finishing = true;
                this.dragging = false;
                this.wait = delay;
            },
            /*ChristmasGameplay.Finish end.*/

            /*ChristmasGameplay.Hint start.*/
            Hint: function () {
if ( TRACE ) { TRACE( "ChristmasGameplay#Hint", this ); }

                var choosing = this.Current >= ChristmasGameplay.Step.Character;
                var show = !this.finishing && !this.pouring && !this.dragging && this.idle >= 5 && (!choosing || (this.choices.activeSelf && this.clock >= 0.44));
                this.guide.gameObject.SetActive(show);
                if (show && !this.handPlaying) {
                    var state = choosing ? "Select" : this.Current === ChristmasGameplay.Step.Icicle ? "Icicle" : this.Current === ChristmasGameplay.Step.Lava ? "Lava" : "Hammer";
                    this.handAnimation.Play$4(state, 0, 0.0);
                }
                this.handPlaying = show;
            },
            /*ChristmasGameplay.Hint end.*/


        }
    });
    /*ChristmasGameplay end.*/

    /*ChristmasGameplay+Step start.*/
    Bridge.define("ChristmasGameplay.Step", {
        $kind: 1006,
        statics: {
            fields: {
                Icicle: 0,
                Lava: 1,
                Hammer: 2,
                Character: 3,
                Liquid: 4,
                Syringe: 5
            }
        }
    });
    /*ChristmasGameplay+Step end.*/

    /*ChristmasGameplayInput start.*/
    Bridge.define("ChristmasGameplayInput", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler,UnityEngine.EventSystems.IDragHandler,UnityEngine.EventSystems.IPointerUpHandler],
        fields: {
            gameplay: null
        },
        alias: [
            "OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown",
            "OnDrag", "UnityEngine$EventSystems$IDragHandler$OnDrag",
            "OnPointerUp", "UnityEngine$EventSystems$IPointerUpHandler$OnPointerUp"
        ],
        methods: {
            /*ChristmasGameplayInput.OnPointerDown start.*/
            OnPointerDown: function (e) {
if ( TRACE ) { TRACE( "ChristmasGameplayInput#OnPointerDown", this ); }

                this.gameplay.OnPointerDown(e);
            },
            /*ChristmasGameplayInput.OnPointerDown end.*/

            /*ChristmasGameplayInput.OnDrag start.*/
            OnDrag: function (e) {
if ( TRACE ) { TRACE( "ChristmasGameplayInput#OnDrag", this ); }

                this.gameplay.OnDrag(e);
            },
            /*ChristmasGameplayInput.OnDrag end.*/

            /*ChristmasGameplayInput.OnPointerUp start.*/
            OnPointerUp: function (e) {
if ( TRACE ) { TRACE( "ChristmasGameplayInput#OnPointerUp", this ); }

                this.gameplay.OnPointerUp(e);
            },
            /*ChristmasGameplayInput.OnPointerUp end.*/


        }
    });
    /*ChristmasGameplayInput end.*/

    /*ChristmasPartDamage start.*/
    Bridge.define("ChristmasPartDamage", {
        fields: {
            sprite: null,
            surface: null,
            pixels: null,
            tissue: null,
            stained: null,
            acidCuts: null,
            width: 0,
            height: 0,
            torso: false,
            firstSideRow: 0,
            lastSideRow: 0,
            lastScuff: 0,
            pending: null,
            elapsed: 0,
            foreground: null,
            detailTexture: null,
            mask: null,
            detailPixels: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ChristmasPartDamage#init", this ); }

                this.acidCuts = new (System.Collections.Generic.List$1(System.Int32)).ctor();
                this.lastScuff = -1;
                this.pending = new (System.Collections.Generic.List$1(ChristmasPartDamage.WoundPixel)).ctor();
            },
            ctor: function (source, torso, detailMask) {
if ( TRACE ) { TRACE( "ChristmasPartDamage#ctor", this ); }

                if (torso === void 0) { torso = false; }
                if (detailMask === void 0) { detailMask = null; }

                this.$initialize();
                this.torso = torso;
                var texture = source.texture;
                this.width = texture.width;
                this.height = texture.height;
                this.pixels = texture.GetPixels$2(0, 0, this.width, this.height);
                this.tissue = System.Array.init(this.pixels.length, function (){
                    return new UnityEngine.Color();
                }, UnityEngine.Color);
                this.stained = System.Array.init(this.pixels.length, false, System.Boolean);
                var bottom = this.height, top = -1;
                for (var y = 0; y < this.height; y = (y + 1) | 0) {
                    for (var x = 0; x < this.width; x = (x + 1) | 0) {
                        var k = (Bridge.Int.mul(y, this.width) + x) | 0;
                        var skin = this.pixels[k].$clone();
                        if (skin.a <= 0) {
                            continue;
                        }
                        bottom = UnityEngine.Mathf.Min(bottom, y);
                        top = UnityEngine.Mathf.Max(top, y);
                        // Short, staggered fibres with the shading of the SPS body part.
                        var grain = (((((Bridge.Int.mul((((Bridge.Int.div(x, 2)) | 0)), 37) + Bridge.Int.mul((((Bridge.Int.div(y, 2)) | 0)), 19)) | 0) + Bridge.Int.mul(Bridge.Int.mul((((Bridge.Int.div(x, 4)) | 0)), (((Bridge.Int.div(y, 3)) | 0))), 11)) | 0)) % 29;
                        var light = Math.max(0, Math.min(1, 0.18 + skin.grayscale() * 0.36 + grain / 68.0));
                        var inner = pc.Color.lerp( new pc.Color( 0.22, 0.035, 0.06, 1 ), new pc.Color( 0.65, 0.13, 0.12, 1 ), light );
                        if ((((((((Bridge.Int.div(x, 2)) | 0) + Bridge.Int.mul((((Bridge.Int.div(y, 2)) | 0)), 2)) | 0) + (((Bridge.Int.div(y, 6)) | 0))) | 0)) % 9 === 0) {
                            inner = pc.Color.lerp( inner, new pc.Color( 0.78, 0.36, 0.31, 1 ), 0.35 );
                        }
                        inner.a = skin.a;
                        this.tissue[k] = inner.$clone();
                    }
                }
                if (UnityEngine.Object.op_Implicit(detailMask)) {
                    this.mask = detailMask.texture.GetPixels();
                    this.detailPixels = System.Array.init(this.mask.length, function (){
                        return new UnityEngine.Color();
                    }, UnityEngine.Color);
                    this.detailTexture = new UnityEngine.Texture2D.$ctor11(this.width, this.height, UnityEngine.TextureFormat.RGBA32, false);
                    this.detailTexture.filterMode = UnityEngine.FilterMode.Point;
                    this.foreground = UnityEngine.Sprite.Create$3(this.detailTexture, new UnityEngine.Rect.$ctor1(0, 0, this.width, this.height), new pc.Vec2( 0.5, 0.5 ), source.pixelsPerUnit, 0, UnityEngine.SpriteMeshType.FullRect);
                    this.UpdateDetails();
                }
                var margin = UnityEngine.Mathf.Max(1, ((Bridge.Int.div((((((top - bottom) | 0) + 1) | 0)), 6)) | 0));
                this.firstSideRow = (bottom + margin) | 0;
                this.lastSideRow = (top - margin) | 0;
                this.surface = new UnityEngine.Texture2D.$ctor11(this.width, this.height, UnityEngine.TextureFormat.RGBA32, false);
                this.surface.filterMode = UnityEngine.FilterMode.Point;
                this.surface.wrapMode = UnityEngine.TextureWrapMode.Clamp;
                this.surface.SetPixels$1(this.pixels);
                this.surface.Apply$1(false);
                this.sprite = UnityEngine.Sprite.Create$3(this.surface, new UnityEngine.Rect.$ctor1(0, 0, this.width, this.height), new pc.Vec2( 0.5, 0.5 ), source.pixelsPerUnit, 0, UnityEngine.SpriteMeshType.FullRect);
            }
        },
        methods: {
            /*ChristmasPartDamage.Cut start.*/
            Cut: function (uv, radius, chipEdge) {
if ( TRACE ) { TRACE( "ChristmasPartDamage#Cut", this ); }

                var cx = Math.max(0, Math.min(Math.floor(uv.x * this.width), ((this.width - 1) | 0)));
                var cy = Math.max(0, Math.min(Math.floor(uv.y * this.height), ((this.height - 1) | 0)));
                this.StartEdgeWound(cx, cy, radius, chipEdge);
                this.Advance(0);
            },
            /*ChristmasPartDamage.Cut end.*/

            /*ChristmasPartDamage.StartEdgeWound start.*/
            StartEdgeWound: function (cx, cy, radius, chipEdge) {
if ( TRACE ) { TRACE( "ChristmasPartDamage#StartEdgeWound", this ); }

                if (this.torso) {
                    this.CutTorsoSide(cx, cy, radius, chipEdge);
                    return;
                }
                var best = 2147483647, side = -1, edgeX = 0, edgeY = 0;
                for (var direction = 0; direction < 4; direction = (direction + 1) | 0) {
                    var horizontal = direction < 2;
                    var lanes = horizontal ? this.height : this.width, depth = horizontal ? this.width : this.height;
                    for (var lane = 0; lane < lanes; lane = (lane + 1) | 0) {
                        for (var step = 0; step < depth; step = (step + 1) | 0) {
                            var along = direction % 2 === 0 ? step : ((((depth - 1) | 0) - step) | 0);
                            var x = horizontal ? along : lane, y = horizontal ? lane : along;
                            if (this.pixels[((Bridge.Int.mul(y, this.width) + x) | 0)].a <= 0) {
                                continue;
                            }
                            var dx = (x - cx) | 0, dy = (y - cy) | 0, distance = (Bridge.Int.mul(dx, dx) + Bridge.Int.mul(dy, dy)) | 0;
                            if (distance < best) {
                                best = distance;
                                side = direction;
                                edgeX = x;
                                edgeY = y;
                            }
                            break;
                        }
                    }
                }
                if (side < 0) {
                    return;
                }
                var across = side < 2;
                var inward = side % 2 === 0 ? 1 : -1;
                var halfSpan = UnityEngine.Mathf.Max(2, Math.round(radius * 0.85));
                for (var offset = (-halfSpan) | 0; offset <= halfSpan; offset = (offset + 1) | 0) {
                    var lane1 = ((across ? edgeY : edgeX) + offset) | 0;
                    if (lane1 < 0 || lane1 >= (across ? this.height : this.width)) {
                        continue;
                    }
                    var depth1 = across ? this.width : this.height;
                    var bite = offset < ((Bridge.Int.div(((-halfSpan) | 0), 2)) | 0) ? 2 : offset > ((Bridge.Int.div(halfSpan, 2)) | 0) ? halfSpan : ((halfSpan + 2) | 0);
                    var pos = inward > 0 ? 0 : ((depth1 - 1) | 0);
                    var stride = across ? inward : Bridge.Int.mul(inward, this.width);
                    var index = across ? ((Bridge.Int.mul(lane1, this.width) + pos) | 0) : ((Bridge.Int.mul(pos, this.width) + lane1) | 0);
                    while (pos >= 0 && pos < depth1 && this.pixels[index].a <= 0) {
                        pos = (pos + inward) | 0;
                        index = (index + stride) | 0;
                    }
                    if (Math.abs(((pos - (across ? edgeX : edgeY)) | 0)) > halfSpan) {
                        continue;
                    }
                    for (var layer = 0; layer < ((((bite + Bridge.Int.mul(2, halfSpan)) | 0) + 2) | 0) && pos >= 0 && pos < depth1; layer = (layer + 1) | 0, pos = (pos + inward) | 0, index = (index + stride) | 0) {
                        if (this.pixels[index].a <= 0) {
                            break;
                        }
                        var color = this.tissue[index].$clone();
                        if (chipEdge && layer < ((bite - 1) | 0)) {
                            color = new pc.Color( 0, 0, 0, 0 );
                        }
                        this.QueueWoundPixel(index, color, layer, bite);
                    }
                }
            },
            /*ChristmasPartDamage.StartEdgeWound end.*/

            /*ChristmasPartDamage.CutTorsoSide start.*/
            CutTorsoSide: function (hitColumn, hitRow, radius, chipEdge) {
if ( TRACE ) { TRACE( "ChristmasPartDamage#CutTorsoSide", this ); }

                if (this.firstSideRow > this.lastSideRow) {
                    return;
                }
                var span = UnityEngine.Mathf.Max(1, Math.round(radius * 0.68));
                var anchor = Math.max(this.firstSideRow, Math.min(hitRow, this.lastSideRow));
                var fromLeft = hitColumn === ((Bridge.Int.div(this.width, 2)) | 0) ? UnityEngine.Random.value < 0.5 : hitColumn < ((Bridge.Int.div(this.width, 2)) | 0);
                var halfSpan = UnityEngine.Mathf.Min(span, ((Bridge.Int.div((((this.lastSideRow - this.firstSideRow) | 0)), 2)) | 0));
                var low = (this.firstSideRow + halfSpan) | 0, high = (this.lastSideRow - halfSpan) | 0;
                var centre = UnityEngine.Random.Range(Math.max(low, Math.min(((anchor - Bridge.Int.mul(span, 2)) | 0), high)), ((Math.max(low, Math.min(((anchor + Bridge.Int.mul(span, 2)) | 0), high)) + 1) | 0));
                var bite = span;
                this.SpreadShirtBlood(centre, span, fromLeft);
                var nextStep = (((centre - halfSpan) | 0) + UnityEngine.Random.Range(1, 4)) | 0;
                for (var y = (centre - halfSpan) | 0; y <= ((centre + halfSpan) | 0); y = (y + 1) | 0) {
                    if (y === nextStep) {
                        bite = Math.max(UnityEngine.Mathf.Max(1, ((span - 2) | 0)), Math.min(((bite + UnityEngine.Random.Range(-2, 3)) | 0), ((span + 2) | 0)));
                        nextStep = (nextStep + (UnityEngine.Random.Range(1, 4))) | 0;
                    }
                    var row = Bridge.Int.mul(y, this.width), left = 0, right = (this.width - 1) | 0;
                    while (left <= right && this.tissue[((row + left) | 0)].a <= 0) {
                        left = (left + 1) | 0;
                    }
                    while (right >= left && this.tissue[((row + right) | 0)].a <= 0) {
                        right = (right - 1) | 0;
                    }
                    var inset = (Bridge.Int.div((((((right - left) | 0) + 1) | 0)), 3)) | 0;
                    var direction = fromLeft ? 1 : -1;
                    var start = fromLeft ? left : right;
                    var depth = 0;
                    while (depth < inset && this.pixels[((((row + start) | 0) + Bridge.Int.mul(direction, depth)) | 0)].a <= 0) {
                        depth = (depth + 1) | 0;
                    }
                    var layers = UnityEngine.Mathf.Min(((inset - depth) | 0), ((((bite + span) | 0) + 2) | 0));
                    for (var layer = 0; layer < layers; layer = (layer + 1) | 0) {
                        var index = (((row + start) | 0) + Bridge.Int.mul(direction, (((depth + layer) | 0)))) | 0;
                        if (this.pixels[index].a <= 0) {
                            break;
                        }
                        var color = chipEdge && layer < bite ? new pc.Color( 0, 0, 0, 0 ) : this.tissue[index].$clone();
                        this.QueueWoundPixel(index, color, layer, bite);
                    }
                }
            },
            /*ChristmasPartDamage.CutTorsoSide end.*/

            /*ChristmasPartDamage.SpreadShirtBlood start.*/
            SpreadShirtBlood: function (centre, span, fromLeft) {
if ( TRACE ) { TRACE( "ChristmasPartDamage#SpreadShirtBlood", this ); }

                var $t;
                // Two-texel dabs stay legible at gameplay scale. Roll once per dab so
                // neighbouring pixels share a stain and some of the fabric shows through.
                var reach = UnityEngine.Mathf.Min(((((Bridge.Int.div(this.width, 2)) | 0) + 1) | 0), ((Bridge.Int.mul(4, span) + 6) | 0));
                var centreY = (centre + UnityEngine.Random.Range(((-span) | 0), ((span + 1) | 0))) | 0;
                var slant = UnityEngine.Random.value < 0.5 ? -1 : 1;
                for (var depth = 0; depth < reach; depth = (depth + 2) | 0) {
                    var mid = (centreY + Bridge.Int.mul(slant, (((Bridge.Int.div(depth, 4)) | 0)))) | 0;
                    var spread = (((Bridge.Int.mul(2, span) + 5) | 0) - ((Bridge.Int.div(depth, 5)) | 0)) | 0;
                    for (var y = (mid - spread) | 0; y <= ((mid + spread) | 0); y = (y + 2) | 0) {
                        var chance = 0.78 - 0.26 * depth / reach - 0.25 * Math.abs(((y - mid) | 0)) / spread;
                        if (UnityEngine.Random.value > chance) {
                            continue;
                        }
                        for (var row = UnityEngine.Mathf.Max(this.firstSideRow, y); row <= UnityEngine.Mathf.Min(this.lastSideRow, ((y + 1) | 0)); row = (row + 1) | 0) {
                            var direction = fromLeft ? 1 : -1;
                            var x = fromLeft ? 0 : ((this.width - 1) | 0);
                            while (x >= 0 && x < this.width && this.tissue[((Bridge.Int.mul(row, this.width) + x) | 0)].a <= 0) {
                                x = (x + direction) | 0;
                            }
                            x = (x + (Bridge.Int.mul(depth, direction))) | 0;
                            for (var col = 0; col < 2; col = (col + 1) | 0, x = (x + direction) | 0) {
                                if (x < 0 || x >= this.width || (fromLeft ? x >= ((Bridge.Int.div(this.width, 2)) | 0) : x < ((Bridge.Int.div(this.width, 2)) | 0))) {
                                    break;
                                }
                                var index = (Bridge.Int.mul(row, this.width) + x) | 0;
                                if (this.pixels[index].a > 0 && !this.stained[index]) {
                                    this.pending.add(($t = new ChristmasPartDamage.WoundPixel(), $t.index = index, $t.stainOnly = true, $t.due = this.elapsed + 0.028 * (((depth + col) | 0)), $t));
                                }
                            }
                        }
                    }
                }
            },
            /*ChristmasPartDamage.SpreadShirtBlood end.*/

            /*ChristmasPartDamage.QueueWoundPixel start.*/
            QueueWoundPixel: function (index, color, layer, bite) {
if ( TRACE ) { TRACE( "ChristmasPartDamage#QueueWoundPixel", this ); }

                var $t;
                var due = this.elapsed + 0.028 * layer;
                if (layer <= bite) {
                    this.pending.add(($t = new ChristmasPartDamage.WoundPixel(), $t.index = index, $t.color = color.$clone(), $t.due = due, $t));
                }
                if (color.a > 0 && !this.stained[index] && UnityEngine.Random.value < (layer <= bite ? 0.7 : 0.45)) {
                    this.pending.add(($t = new ChristmasPartDamage.WoundPixel(), $t.index = index, $t.stainOnly = true, $t.due = due, $t));
                }
            },
            /*ChristmasPartDamage.QueueWoundPixel end.*/

            /*ChristmasPartDamage.Advance start.*/
            Advance: function (dt) {
if ( TRACE ) { TRACE( "ChristmasPartDamage#Advance", this ); }

                if (this.pending.Count === 0) {
                    return;
                }
                this.elapsed += dt;
                var keep = 0;
                var changed = false;
                for (var i = 0; i < this.pending.Count; i = (i + 1) | 0) {
                    var p = this.pending.getItem(i).$clone();
                    if (p.due > this.elapsed) {
                        this.pending.setItem(Bridge.identity(keep, ((keep = (keep + 1) | 0))), p.$clone());
                        continue;
                    }
                    if (this.pixels[p.index].a <= 0) {
                        continue;
                    }
                    var baseColor = p.color.$clone();
                    if (p.stainOnly) {
                        if (this.stained[p.index]) {
                            continue;
                        }
                        this.stained[p.index] = true;
                        baseColor = this.pixels[p.index].$clone();
                    }
                    if (this.stained[p.index] && baseColor.a > 0) {
                        baseColor = pc.Color.lerp( baseColor, new pc.Color( 0.59, 0.065, 0.07, baseColor.a ), 0.55 );
                    }
                    this.pixels[p.index] = baseColor.$clone();
                    changed = true;
                }
                this.pending.RemoveRange(keep, ((this.pending.Count - keep) | 0));
                if (changed) {
                    this.surface.SetPixels$1(this.pixels);
                    this.surface.Apply$1(false);
                    this.UpdateDetails();
                }
                if (keep === 0) {
                    this.elapsed = 0;
                }
            },
            /*ChristmasPartDamage.Advance end.*/

            /*ChristmasPartDamage.TouchLiquid start.*/
            TouchLiquid: function (origin, axisX, axisY, pool, fluid, contactX) {
if ( TRACE ) { TRACE( "ChristmasPartDamage#TouchLiquid", this ); }

                var $t;
                var submerged = 0;
                var sumX = 0;
                var changed = false;
                for (var y = 0; y < this.height; y = (y + 1) | 0) {
                    var point = origin.$clone().add( axisY.$clone().scale( y ) );
                    for (var x = 0; x < this.width; x = (x + 1) | 0, point = point.$clone().add( axisX.$clone() )) {
                        var index = (Bridge.Int.mul(y, this.width) + x) | 0;
                        if (this.pixels[index].a <= 0 || !pool.Contains(point)) {
                            continue;
                        }
                        submerged = (submerged + 1) | 0;
                        sumX += point.x;
                        if (fluid === 2) {
                            var edge = x === 0 || x === ((this.width - 1) | 0) || y === 0 || y === ((this.height - 1) | 0) || this.pixels[((index - 1) | 0)].a === 0 || this.pixels[((index + 1) | 0)].a === 0 || this.pixels[((index - this.width) | 0)].a === 0 || this.pixels[((index + this.width) | 0)].a === 0;
                            if (edge && UnityEngine.Random.value < 0.18) {
                                var left = (x - x % 2) | 0, bottom = (y - y % 2) | 0;
                                for (var row = bottom; row < UnityEngine.Mathf.Min(((bottom + 2) | 0), this.height); row = (row + 1) | 0) {
                                    for (var col = left; col < UnityEngine.Mathf.Min(((left + 2) | 0), this.width); col = (col + 1) | 0) {
                                        var cut = (Bridge.Int.mul(row, this.width) + col) | 0;
                                        if (this.pixels[cut].a > 0 && pool.Contains(point.$clone().add( axisX.$clone().scale( (((col - x) | 0)) ) ).add( axisY.$clone().scale( (((row - y) | 0)) ) ))) {
                                            this.acidCuts.add(cut);
                                        }
                                    }
                                }
                            }
                            continue;
                        }
                        if (fluid === 1 || UnityEngine.Random.value > 0.24) {
                            continue;
                        }
                        var c = this.pixels[index].$clone();
                        var shade = 0.12 + this.tissue[index].r * 0.38;
                        var target = new pc.Color( shade, shade * 0.43, shade * 0.22, c.a );
                        this.pixels[index] = pc.Color.lerp( c, target, 0.78 );
                        changed = true;
                    }
                }
                if (this.acidCuts.Count > 0) {
                    $t = Bridge.getEnumerator(this.acidCuts);
                    try {
                        while ($t.moveNext()) {
                            var cut1 = $t.Current;
                            this.pixels[cut1] = new pc.Color( 0, 0, 0, 0 );
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    this.acidCuts.clear();
                    changed = true;
                }
                if (changed) {
                    this.surface.SetPixels$1(this.pixels);
                    this.surface.Apply$1(false);
                    this.UpdateDetails();
                }
                contactX.v = submerged === 0 ? 0 : sumX / submerged;
                return submerged > 0;
            },
            /*ChristmasPartDamage.TouchLiquid end.*/

            /*ChristmasPartDamage.UpdateDetails start.*/
            UpdateDetails: function () {
if ( TRACE ) { TRACE( "ChristmasPartDamage#UpdateDetails", this ); }

                if (!UnityEngine.Object.op_Implicit(this.detailTexture)) {
                    return;
                }
                for (var i = 0; i < this.mask.length; i = (i + 1) | 0) {
                    this.detailPixels[i] = this.mask[i].a > 0 ? this.pixels[i].$clone() : new pc.Color( 0, 0, 0, 0 );
                }
                this.detailTexture.SetPixels$1(this.detailPixels);
                this.detailTexture.Apply$1(false);
            },
            /*ChristmasPartDamage.UpdateDetails end.*/

            /*ChristmasPartDamage.Dispose start.*/
            Dispose: function () {
if ( TRACE ) { TRACE( "ChristmasPartDamage#Dispose", this ); }

                UnityEngine.Object.Destroy(this.sprite);
                UnityEngine.Object.Destroy(this.surface);
                if (UnityEngine.Object.op_Implicit(this.foreground)) {
                    UnityEngine.Object.Destroy(this.foreground);
                }
                if (UnityEngine.Object.op_Implicit(this.detailTexture)) {
                    UnityEngine.Object.Destroy(this.detailTexture);
                }
            },
            /*ChristmasPartDamage.Dispose end.*/

            /*ChristmasPartDamage.Scuff start.*/
            Scuff: function (count, woundScale) {
if ( TRACE ) { TRACE( "ChristmasPartDamage#Scuff", this ); }

                if (woundScale === void 0) { woundScale = 1.0; }
                for (var n = 0; n < count; n = (n + 1) | 0) {
                    var seed = UnityEngine.Random.Range(0, this.pixels.length);
                    var extent = Math.round((count === 2 ? 5 : 4) * woundScale);
                    if (this.lastScuff >= 0 && UnityEngine.Random.value < 0.7) {
                        var x = Math.max(0, Math.min(((this.lastScuff % this.width + UnityEngine.Random.Range(((-extent) | 0), ((extent + 1) | 0))) | 0), ((this.width - 1) | 0)));
                        var y = Math.max(0, Math.min(((((Bridge.Int.div(this.lastScuff, this.width)) | 0) + UnityEngine.Random.Range(((-extent) | 0), ((extent + 1) | 0))) | 0), ((this.height - 1) | 0)));
                        if (this.pixels[((Bridge.Int.mul(y, this.width) + x) | 0)].a > 0) {
                            seed = (Bridge.Int.mul(y, this.width) + x) | 0;
                        }
                    }
                    var scanned = 0;
                    while (this.pixels[seed].a <= 0 && Bridge.identity(scanned, ((scanned = (scanned + 1) | 0))) < this.pixels.length) {
                        seed = (((seed + 1) | 0)) % this.pixels.length;
                    }
                    if (this.pixels[seed].a <= 0) {
                        break;
                    }
                    this.StartEdgeWound(seed % this.width, ((Bridge.Int.div(seed, this.width)) | 0), extent, false);
                    this.lastScuff = seed;
                    if (this.torso) {
                        break;
                    }
                }
                this.Advance(0);
            },
            /*ChristmasPartDamage.Scuff end.*/


        }
    });
    /*ChristmasPartDamage end.*/

    /*ChristmasPartDamage+WoundPixel start.*/
    Bridge.define("ChristmasPartDamage.WoundPixel", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "ChristmasPartDamage.WoundPixel#getDefaultValue", this ); }
 return new ChristmasPartDamage.WoundPixel(); }
            }
        },
        fields: {
            index: 0,
            due: 0,
            color: null,
            stainOnly: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ChristmasPartDamage.WoundPixel#init", this ); }

                this.color = new UnityEngine.Color();
            },
            ctor: function () {
if ( TRACE ) { TRACE( "ChristmasPartDamage.WoundPixel#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "ChristmasPartDamage.WoundPixel#getHashCode", this ); }

                var h = Bridge.addHash([3873385504, this.index, this.due, this.color, this.stainOnly]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "ChristmasPartDamage.WoundPixel#equals", this ); }

                if (!Bridge.is(o, ChristmasPartDamage.WoundPixel)) {
                    return false;
                }
                return Bridge.equals(this.index, o.index) && Bridge.equals(this.due, o.due) && Bridge.equals(this.color, o.color) && Bridge.equals(this.stainOnly, o.stainOnly);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "ChristmasPartDamage.WoundPixel#$clone", this ); }

                var s = to || new ChristmasPartDamage.WoundPixel();
                s.index = this.index;
                s.due = this.due;
                s.color = this.color.$clone();
                s.stainOnly = this.stainOnly;
                return s;
            }
        }
    });
    /*ChristmasPartDamage+WoundPixel end.*/

    /*ChristmasWorldSprite start.*/
    Bridge.define("ChristmasWorldSprite", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            visual: null,
            solid: null,
            preserveAspect: false,
            previousRect: null,
            previousSprite: null
        },
        props: {
            rectTransform: {
                get: function () {
if ( TRACE ) { TRACE( "ChristmasWorldSprite#rectTransform#get", this ); }

                    return Bridge.cast(this.transform, UnityEngine.RectTransform);
                }
            },
            color: {
                get: function () {
if ( TRACE ) { TRACE( "ChristmasWorldSprite#color#get", this ); }

                    return this.visual.color.$clone();
                },
                set: function (value) {
if ( TRACE ) { TRACE( "ChristmasWorldSprite#color#set", this ); }

                    this.visual.color = value.$clone();
                }
            },
            sprite: {
                get: function () {
if ( TRACE ) { TRACE( "ChristmasWorldSprite#sprite#get", this ); }

                    return this.visual.sprite;
                },
                set: function (value) {
if ( TRACE ) { TRACE( "ChristmasWorldSprite#sprite#set", this ); }

                    this.visual.sprite = UnityEngine.Object.op_Implicit(value) ? value : this.solid;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ChristmasWorldSprite#init", this ); }

                this.previousRect = new UnityEngine.Rect();
            }
        },
        methods: {
            /*ChristmasWorldSprite.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "ChristmasWorldSprite#LateUpdate", this ); }

                var $t;
                var current = this.visual.sprite;
                var area = this.rectTransform.rect.$clone();
                if (!UnityEngine.Object.op_Implicit(current) || (Bridge.referenceEquals(current, this.previousSprite) && UnityEngine.Rect.op_Equality(area.$clone(), this.previousRect.$clone()))) {
                    return;
                }
                this.previousSprite = current;
                this.previousRect = area.$clone();
                var pixels = current.rect.size.$clone();
                var scale = new pc.Vec2( area.width / pixels.x, area.height / pixels.y );
                if (this.preserveAspect) {
                    scale = pc.Vec2.ONE.clone().scale( UnityEngine.Mathf.Min(scale.x, scale.y) );
                }
                this.visual.transform.localPosition = UnityEngine.Vector3.FromVector2(area.center.$clone().add( ($t = current.pivot.$clone().sub( pixels.$clone().scale( 0.5 ) ), new pc.Vec2( $t.x * scale.x, $t.y * scale.y )) ));
                this.visual.transform.localScale = new pc.Vec3( scale.x * current.pixelsPerUnit, scale.y * current.pixelsPerUnit, 1 );
            },
            /*ChristmasWorldSprite.LateUpdate end.*/


        }
    });
    /*ChristmasWorldSprite end.*/

    /*DefenseController start.*/
    Bridge.define("DefenseController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            world: null,
            offset: null,
            cellSize: 0,
            putSound: null,
            clickSound: null,
            blockTypes: null,
            optionTut: null,
            buildTut: null,
            currentType: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "DefenseController#init", this ); }

                this.offset = new UnityEngine.Vector2();
                this.currentType = new BlockType();
            }
        },
        methods: {
            /*DefenseController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "DefenseController#Awake", this ); }

                this.blockTypes.ForEach(Bridge.fn.bind(this, function (b) {
                    b.Button.onClick.AddListener(Bridge.fn.bind(this, function () {
                        this.ChangeBlockType(b);
                    }));
                }));
            },
            /*DefenseController.Awake end.*/

            /*DefenseController.ChangeBlockType start.*/
            ChangeBlockType: function (type) {
if ( TRACE ) { TRACE( "DefenseController#ChangeBlockType", this ); }

                if (UnityEngine.Object.op_Implicit(this.optionTut)) {
                    UnityEngine.MonoBehaviour.Destroy(this.optionTut);
                    this.buildTut.SetActive(true);
                }
                if (UnityEngine.Object.op_Implicit(this.currentType.Prefab)) {
                    this.currentType.Selected.enabled = false;
                }
                AudioController.Ins.PlaySFX(this.clickSound);
                this.currentType = type.$clone();
                this.currentType.Selected.enabled = true;
            },
            /*DefenseController.ChangeBlockType end.*/

            /*DefenseController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "DefenseController#Update", this ); }

                this.CheckInput();
            },
            /*DefenseController.Update end.*/

            /*DefenseController.CheckInput start.*/
            CheckInput: function () {
if ( TRACE ) { TRACE( "DefenseController#CheckInput", this ); }

                if (UnityEngine.Input.touchCount > 0 && UnityEngine.Input.GetTouch(0).phase === UnityEngine.TouchPhase.Began) {
                    if (UnityEngine.EventSystems.EventSystem.current.IsPointerOverGameObject$1(UnityEngine.Input.GetTouch(0).fingerId)) {
                        return;
                    }
                    var worldPos = UnityEngine.Camera.main.ScreenToWorldPoint(UnityEngine.Vector3.FromVector2(UnityEngine.Input.GetTouch(0).position));
                    this.Action(UnityEngine.Vector2.FromVector3(worldPos));
                    return;
                }
                if (UnityEngine.Input.GetMouseButtonDown(0)) {
                    if (UnityEngine.EventSystems.EventSystem.current.IsPointerOverGameObject()) {
                        return;
                    }
                    var worldPos1 = UnityEngine.Camera.main.ScreenToWorldPoint(UnityEngine.Input.mousePosition);
                    this.Action(UnityEngine.Vector2.FromVector3(worldPos1));
                }
            },
            /*DefenseController.CheckInput end.*/

            /*DefenseController.Action start.*/
            Action: function (position) {
if ( TRACE ) { TRACE( "DefenseController#Action", this ); }

                if (!UnityEngine.Object.op_Implicit(this.currentType.Prefab)) {
                    return;
                }
                this.Spawn(position);
            },
            /*DefenseController.Action end.*/

            /*DefenseController.Spawn start.*/
            Spawn: function (position) {
if ( TRACE ) { TRACE( "DefenseController#Spawn", this ); }

                var hit = UnityEngine.Physics2D.Raycast$2(position, pc.Vec2.ZERO.clone());
                if (UnityEngine.Object.op_Implicit(hit.collider)) {
                    return;
                }

                position = UnityEngine.Vector2.FromVector3(this.world.InverseTransformPoint(UnityEngine.Vector3.FromVector2(position)));
                var cell = this.WorldToCell(position);
                var pos = UnityEngine.Vector2.FromVector3(this.CellToWorld(cell));

                var b = UnityEngine.Object.Instantiate(UnityEngine.GameObject, this.currentType.Prefab, this.world);
                b.transform.localPosition = UnityEngine.Vector3.FromVector2(pos.$clone());
                b.SetActive(true);

                AudioController.Ins.PlaySFX(this.putSound);
                GameController.Ins.Click();
            },
            /*DefenseController.Spawn end.*/

            /*DefenseController.WorldToCell start.*/
            WorldToCell: function (world) {
if ( TRACE ) { TRACE( "DefenseController#WorldToCell", this ); }

                return new UnityEngine.Vector2Int.$ctor1(Math.round((world.x - this.offset.x) / this.cellSize), Math.round((world.y - this.offset.y) / this.cellSize));
            },
            /*DefenseController.WorldToCell end.*/

            /*DefenseController.CellToWorld start.*/
            CellToWorld: function (cell) {
if ( TRACE ) { TRACE( "DefenseController#CellToWorld", this ); }

                return new pc.Vec3( this.offset.x + cell.x * this.cellSize, this.offset.y + cell.y * this.cellSize, 0 );
            },
            /*DefenseController.CellToWorld end.*/


        }
    });
    /*DefenseController end.*/
    /** @namespace System */

    /**
     * @memberof System
     * @callback System.Action
     * @param   {DG.Tweening.DOTweenAnimation}    arg
     * @return  {void}
     */


    /*DG.Tweening.DOTweenAnimation start.*/
    /** @namespace DG.Tweening */

    /**
     * Attach this to a GameObject to create a tween
     *
     * @public
     * @class DG.Tweening.DOTweenAnimation
     * @augments DG.Tweening.Core.ABSAnimationComponent
     */
    Bridge.define("DG.Tweening.DOTweenAnimation", {
        inherits: [DG.Tweening.Core.ABSAnimationComponent],
        statics: {
            events: {
                /**
                 * Used internally by the editor
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenAnimation
                 * @memberof DG.Tweening.DOTweenAnimation
                 * @function addOnReset
                 * @param   {System.Action}    value
                 * @return  {void}
                 */
                /**
                 * Used internally by the editor
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenAnimation
                 * @memberof DG.Tweening.DOTweenAnimation
                 * @function removeOnReset
                 * @param   {System.Action}    value
                 * @return  {void}
                 */
                OnReset: null
            },
            methods: {
                /*DG.Tweening.DOTweenAnimation.Dispatch_OnReset:static start.*/
                Dispatch_OnReset: function (anim) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#Dispatch_OnReset", this ); }

                    if (!Bridge.staticEquals(DG.Tweening.DOTweenAnimation.OnReset, null)) {
                        DG.Tweening.DOTweenAnimation.OnReset(anim);
                    }
                },
                /*DG.Tweening.DOTweenAnimation.Dispatch_OnReset:static end.*/

                /*DG.Tweening.DOTweenAnimation.TypeToDOTargetType:static start.*/
                TypeToDOTargetType: function (t) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#TypeToDOTargetType", this ); }

                    var str = Bridge.getTypeName(t);
                    var dotIndex = str.lastIndexOf(".");
                    if (dotIndex !== -1) {
                        str = str.substr(((dotIndex + 1) | 0));
                    }
                    if (System.String.indexOf(str, "Renderer") !== -1 && (!Bridge.referenceEquals(str, "SpriteRenderer"))) {
                        str = "Renderer";
                    }
                    //#if true // PHYSICS_MARKER
                    //            if (str == "Rigidbody") str = "Transform";
                    //#endif
                    //#if true // PHYSICS2D_MARKER
                    //            if (str == "Rigidbody2D") str = "Transform";
                    //#endif
                    //            if (str == "RectTransform") str = "Transform";
                    if (Bridge.referenceEquals(str, "RawImage") || Bridge.referenceEquals(str, "Graphic")) {
                        str = "Image";
                    } // RawImages/Graphics are managed like Images for DOTweenAnimation (color and fade use Graphic target anyway)
                    return System.Nullable.getValue(Bridge.cast(Bridge.unbox(System.Enum.parse(DG.Tweening.DOTweenAnimation.TargetType, str), DG.Tweening.DOTweenAnimation.TargetType), System.Int32));
                },
                /*DG.Tweening.DOTweenAnimation.TypeToDOTargetType:static end.*/


            }
        },
        fields: {
            targetIsSelf: false,
            targetGO: null,
            tweenTargetIsTargetGO: false,
            delay: 0,
            duration: 0,
            easeType: 0,
            easeCurve: null,
            loopType: 0,
            loops: 0,
            id: null,
            isRelative: false,
            isFrom: false,
            isIndependentUpdate: false,
            autoKill: false,
            autoGenerate: false,
            isActive: false,
            isValid: false,
            target: null,
            animationType: 0,
            targetType: 0,
            forcedTargetType: 0,
            autoPlay: false,
            useTargetAsV3: false,
            endValueFloat: 0,
            endValueV3: null,
            endValueV2: null,
            endValueColor: null,
            endValueString: null,
            endValueRect: null,
            endValueTransform: null,
            optionalBool0: false,
            optionalBool1: false,
            optionalFloat0: 0,
            optionalInt0: 0,
            optionalRotationMode: 0,
            optionalScrambleMode: 0,
            optionalShakeRandomnessMode: 0,
            optionalString: null,
            _tweenAutoGenerationCalled: false,
            _playCount: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#init", this ); }

                this.endValueV3 = new UnityEngine.Vector3();
                this.endValueV2 = new UnityEngine.Vector2();
                this.endValueColor = new UnityEngine.Color();
                this.endValueRect = new UnityEngine.Rect();
                this.targetIsSelf = true;
                this.tweenTargetIsTargetGO = true;
                this.duration = 1;
                this.easeType = DG.Tweening.Ease.OutQuad;
                this.easeCurve = new pc.AnimationCurve({keyframes: [ new pc.Keyframe(0, 0, 0, 0), new pc.Keyframe(1, 1, 0, 0) ]});
                this.loopType = DG.Tweening.LoopType.Restart;
                this.loops = 1;
                this.id = "";
                this.isIndependentUpdate = false;
                this.autoKill = true;
                this.autoGenerate = true;
                this.isActive = true;
                this.autoPlay = true;
                this.endValueColor = new pc.Color( 1, 1, 1, 1 );
                this.endValueString = "";
                this.endValueRect = new UnityEngine.Rect.$ctor1(0, 0, 0, 0);
                this.optionalRotationMode = DG.Tweening.RotateMode.Fast;
                this.optionalScrambleMode = DG.Tweening.ScrambleMode.None;
                this.optionalShakeRandomnessMode = DG.Tweening.ShakeRandomnessMode.Full;
                this._playCount = -1;
            }
        },
        methods: {
            /*DG.Tweening.DOTweenAnimation.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#Awake", this ); }

                if (!this.isActive || !this.autoGenerate) {
                    return;
                }

                if (this.animationType !== DG.Tweening.DOTweenAnimation.AnimationType.Move || !this.useTargetAsV3) {
                    // Don't create tweens if we're using a RectTransform as a Move target,
                    // because that will work only inside Start
                    this.CreateTween(false, this.autoPlay);
                    this._tweenAutoGenerationCalled = true;
                }
            },
            /*DG.Tweening.DOTweenAnimation.Awake end.*/

            /*DG.Tweening.DOTweenAnimation.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#Start", this ); }

                if (this._tweenAutoGenerationCalled || !this.isActive || !this.autoGenerate) {
                    return;
                }

                this.CreateTween(false, this.autoPlay);
                this._tweenAutoGenerationCalled = true;
            },
            /*DG.Tweening.DOTweenAnimation.Start end.*/

            /*DG.Tweening.DOTweenAnimation.Reset start.*/
            Reset: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#Reset", this ); }

                DG.Tweening.DOTweenAnimation.Dispatch_OnReset(this);
            },
            /*DG.Tweening.DOTweenAnimation.Reset end.*/

            /*DG.Tweening.DOTweenAnimation.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#OnDestroy", this ); }

                if (this.tween != null && this.tween.active) {
                    DG.Tweening.TweenExtensions.Kill(this.tween);
                }
                this.tween = null;
            },
            /*DG.Tweening.DOTweenAnimation.OnDestroy end.*/

            /*DG.Tweening.DOTweenAnimation.RewindThenRecreateTween start.*/
            /**
             * Creates/recreates the tween without playing it, but first rewinding and killing the existing one if present.
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            RewindThenRecreateTween: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#RewindThenRecreateTween", this ); }

                if (this.tween != null && this.tween.active) {
                    DG.Tweening.TweenExtensions.Rewind(this.tween);
                }
                this.CreateTween(true, false);
            },
            /*DG.Tweening.DOTweenAnimation.RewindThenRecreateTween end.*/

            /*DG.Tweening.DOTweenAnimation.RewindThenRecreateTweenAndPlay start.*/
            /**
             * Creates/recreates the tween and plays it, first rewinding and killing the existing one if present.
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            RewindThenRecreateTweenAndPlay: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#RewindThenRecreateTweenAndPlay", this ); }

                if (this.tween != null && this.tween.active) {
                    DG.Tweening.TweenExtensions.Rewind(this.tween);
                }
                this.CreateTween(true, true);
            },
            /*DG.Tweening.DOTweenAnimation.RewindThenRecreateTweenAndPlay end.*/

            /*DG.Tweening.DOTweenAnimation.RecreateTween start.*/
            /**
             * Creates/recreates the tween from its target's current value without playing it, but first killing the existing one if present.
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            RecreateTween: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#RecreateTween", this ); }

                this.CreateTween(true, false);
            },
            /*DG.Tweening.DOTweenAnimation.RecreateTween end.*/

            /*DG.Tweening.DOTweenAnimation.RecreateTweenAndPlay start.*/
            /**
             * Creates/recreates the tween from its target's current value and plays it, first killing the existing one if present.
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            RecreateTweenAndPlay: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#RecreateTweenAndPlay", this ); }

                this.CreateTween(true, true);
            },
            /*DG.Tweening.DOTweenAnimation.RecreateTweenAndPlay end.*/

            /*DG.Tweening.DOTweenAnimation.CreateTween start.*/
            /**
             * Creates the tween manually (called automatically if AutoGenerate is set in the Inspector)
             from its target's current value.
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {boolean}    regenerateIfExists    If TRUE and an existing tween was already created (and not killed), kills it and recreates it with the current
             parameters. Otherwise, if a tween already exists, does nothing.
             * @param   {boolean}    andPlay               If TRUE also plays the tween, otherwise only creates it
             * @return  {void}
             */
            CreateTween: function (regenerateIfExists, andPlay) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#CreateTween", this ); }

                if (regenerateIfExists === void 0) { regenerateIfExists = false; }
                if (andPlay === void 0) { andPlay = true; }
                if (!this.isValid) {
                    if (regenerateIfExists) { // Called manually: warn users
                        UnityEngine.Debug.LogWarning$1(System.String.format("{0} :: This DOTweenAnimation isn't valid and its tween won't be created", [this.gameObject.name]), this.gameObject);
                    }
                    return;
                }
                if (this.tween != null) {
                    if (this.tween.active) {
                        if (regenerateIfExists) {
                            DG.Tweening.TweenExtensions.Kill(this.tween);
                        } else {
                            return;
                        }
                    }
                    this.tween = null;
                }

                //            if (target == null) {
                //                Debug.LogWarning(string.Format("{0} :: This DOTweenAnimation's target is NULL, because the animation was created with a DOTween Pro version older than 0.9.255. To fix this, exit Play mode then simply select this object, and it will update automatically", this.gameObject.name), this.gameObject);
                //                return;
                //            }

                var tweenGO = this.GetTweenGO();
                if (UnityEngine.Component.op_Equality(this.target, null) || UnityEngine.GameObject.op_Equality(tweenGO, null)) {
                    if (this.targetIsSelf && UnityEngine.Component.op_Equality(this.target, null)) {
                        // Old error caused during upgrade from DOTween Pro 0.9.255
                        UnityEngine.Debug.LogWarning$1(System.String.format("{0} :: This DOTweenAnimation's target is NULL, because the animation was created with a DOTween Pro version older than 0.9.255. To fix this, exit Play mode then simply select this object, and it will update automatically", [this.gameObject.name]), this.gameObject);
                    } else {
                        // Missing non-self target
                        UnityEngine.Debug.LogWarning$1(System.String.format("{0} :: This DOTweenAnimation's target/GameObject is unset: the tween will not be created.", [this.gameObject.name]), this.gameObject);
                    }
                    return;
                }

                if (this.forcedTargetType !== DG.Tweening.DOTweenAnimation.TargetType.Unset) {
                    this.targetType = this.forcedTargetType;
                }
                if (this.targetType === DG.Tweening.DOTweenAnimation.TargetType.Unset) {
                    // Legacy DOTweenAnimation (made with a version older than 0.9.450) without stored targetType > assign it now
                    this.targetType = DG.Tweening.DOTweenAnimation.TypeToDOTargetType(Bridge.getType(this.target));
                }

                switch (this.animationType) {
                    case DG.Tweening.DOTweenAnimation.AnimationType.None: 
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.Move: 
                        if (this.useTargetAsV3) {
                            this.isRelative = false;
                            if (UnityEngine.Component.op_Equality(this.endValueTransform, null)) {
                                UnityEngine.Debug.LogWarning$1(System.String.format("{0} :: This tween's TO target is NULL, a Vector3 of (0,0,0) will be used instead", [this.gameObject.name]), this.gameObject);
                                this.endValueV3 = pc.Vec3.ZERO.clone();
                            } else {
                                if (this.targetType === DG.Tweening.DOTweenAnimation.TargetType.RectTransform) {
                                    var endValueT = Bridge.as(this.endValueTransform, UnityEngine.RectTransform);
                                    if (UnityEngine.Component.op_Equality(endValueT, null)) {
                                        UnityEngine.Debug.LogWarning$1(System.String.format("{0} :: This tween's TO target should be a RectTransform, a Vector3 of (0,0,0) will be used instead", [this.gameObject.name]), this.gameObject);
                                        this.endValueV3 = pc.Vec3.ZERO.clone();
                                    } else {
                                        var rTarget = Bridge.as(this.target, UnityEngine.RectTransform);
                                        if (UnityEngine.Component.op_Equality(rTarget, null)) {
                                            UnityEngine.Debug.LogWarning$1(System.String.format("{0} :: This tween's target and TO target are not of the same type. Please reassign the values", [this.gameObject.name]), this.gameObject);
                                        } else {
                                            // Problem: doesn't work inside Awake (ararargh!)
                                            this.endValueV3 = UnityEngine.Vector3.FromVector2(DG.Tweening.DOTweenModuleUI.Utils.SwitchToRectTransform(endValueT, rTarget));
                                        }
                                    }
                                } else {
                                    this.endValueV3 = this.endValueTransform.position.$clone();
                                }
                            }
                        }
                        switch (this.targetType) {
                            case DG.Tweening.DOTweenAnimation.TargetType.Transform: 
                                this.tween = DG.Tweening.ShortcutExtensions.DOMove(Bridge.cast(this.target, UnityEngine.Transform), this.endValueV3.$clone(), this.duration, this.optionalBool0);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.RectTransform: 
                                this.tween = DG.Tweening.DOTweenModuleUI.DOAnchorPos3D(Bridge.cast(this.target, UnityEngine.RectTransform), this.endValueV3.$clone(), this.duration, this.optionalBool0);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.Rigidbody: 
                                this.tween = DG.Tweening.ShortcutExtensions.DOMove(Bridge.cast(this.target, UnityEngine.Transform), this.endValueV3.$clone(), this.duration, this.optionalBool0);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.Rigidbody2D: 
                                this.tween = DG.Tweening.ShortcutExtensions.DOMove(Bridge.cast(this.target, UnityEngine.Transform), this.endValueV3.$clone(), this.duration, this.optionalBool0);
                                break;
                        }
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.LocalMove: 
                        this.tween = DG.Tweening.ShortcutExtensions.DOLocalMove(tweenGO.transform, this.endValueV3.$clone(), this.duration, this.optionalBool0);
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.Rotate: 
                        switch (this.targetType) {
                            case DG.Tweening.DOTweenAnimation.TargetType.Transform: 
                                this.tween = DG.Tweening.ShortcutExtensions.DORotate(Bridge.cast(this.target, UnityEngine.Transform), this.endValueV3.$clone(), this.duration, this.optionalRotationMode);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.Rigidbody: 
                                this.tween = DG.Tweening.ShortcutExtensions.DORotate(Bridge.cast(this.target, UnityEngine.Transform), this.endValueV3.$clone(), this.duration, this.optionalRotationMode);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.Rigidbody2D: 
                                this.tween = DG.Tweening.ShortcutExtensions.DORotate(Bridge.cast(this.target, UnityEngine.Transform), this.endValueV3.$clone(), this.duration, this.optionalRotationMode);
                                break;
                        }
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.LocalRotate: 
                        this.tween = DG.Tweening.ShortcutExtensions.DOLocalRotate(tweenGO.transform, this.endValueV3.$clone(), this.duration, this.optionalRotationMode);
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.Scale: 
                        switch (this.targetType) {
                            default: 
                                this.tween = DG.Tweening.ShortcutExtensions.DOScale$1(tweenGO.transform, this.optionalBool0 ? new pc.Vec3( this.endValueFloat, this.endValueFloat, this.endValueFloat ) : this.endValueV3.$clone(), this.duration);
                                break;
                        }
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.UIWidthHeight: 
                        this.tween = DG.Tweening.DOTweenModuleUI.DOSizeDelta(Bridge.cast(this.target, UnityEngine.RectTransform), this.optionalBool0 ? new pc.Vec2( this.endValueFloat, this.endValueFloat ) : this.endValueV2.$clone(), this.duration);
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.Color: 
                        this.isRelative = false;
                        switch (this.targetType) {
                            case DG.Tweening.DOTweenAnimation.TargetType.Renderer: 
                                this.tween = DG.Tweening.ShortcutExtensions.DOColor$3(Bridge.cast(this.target, UnityEngine.Renderer).material, this.endValueColor.$clone(), this.duration);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.Light: 
                                this.tween = DG.Tweening.ShortcutExtensions.DOColor$1(Bridge.cast(this.target, UnityEngine.Light), this.endValueColor.$clone(), this.duration);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.SpriteRenderer: 
                                this.tween = DG.Tweening.DOTweenModuleSprite.DOColor(Bridge.cast(this.target, UnityEngine.SpriteRenderer), this.endValueColor.$clone(), this.duration);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.Image: 
                                this.tween = DG.Tweening.DOTweenModuleUI.DOColor(Bridge.cast(this.target, UnityEngine.UI.Graphic), this.endValueColor.$clone(), this.duration);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.Text: 
                                this.tween = DG.Tweening.DOTweenModuleUI.DOColor$3(Bridge.cast(this.target, UnityEngine.UI.Text), this.endValueColor.$clone(), this.duration);
                                break;
                        }
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.Fade: 
                        this.isRelative = false;
                        switch (this.targetType) {
                            case DG.Tweening.DOTweenAnimation.TargetType.Renderer: 
                                this.tween = DG.Tweening.ShortcutExtensions.DOFade$1(Bridge.cast(this.target, UnityEngine.Renderer).material, this.endValueFloat, this.duration);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.Light: 
                                this.tween = DG.Tweening.ShortcutExtensions.DOIntensity(Bridge.cast(this.target, UnityEngine.Light), this.endValueFloat, this.duration);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.SpriteRenderer: 
                                this.tween = DG.Tweening.DOTweenModuleSprite.DOFade(Bridge.cast(this.target, UnityEngine.SpriteRenderer), this.endValueFloat, this.duration);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.Image: 
                                this.tween = DG.Tweening.DOTweenModuleUI.DOFade$1(Bridge.cast(this.target, UnityEngine.UI.Graphic), this.endValueFloat, this.duration);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.Text: 
                                this.tween = DG.Tweening.DOTweenModuleUI.DOFade$4(Bridge.cast(this.target, UnityEngine.UI.Text), this.endValueFloat, this.duration);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.CanvasGroup: 
                                this.tween = DG.Tweening.DOTweenModuleUI.DOFade(Bridge.cast(this.target, UnityEngine.CanvasGroup), this.endValueFloat, this.duration);
                                break;
                        }
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.Text: 
                        switch (this.targetType) {
                            case DG.Tweening.DOTweenAnimation.TargetType.Text: 
                                this.tween = DG.Tweening.DOTweenModuleUI.DOText(Bridge.cast(this.target, UnityEngine.UI.Text), this.endValueString, this.duration, this.optionalBool0, this.optionalScrambleMode, this.optionalString);
                                break;
                        }
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.PunchPosition: 
                        switch (this.targetType) {
                            case DG.Tweening.DOTweenAnimation.TargetType.Transform: 
                                this.tween = DG.Tweening.ShortcutExtensions.DOPunchPosition(Bridge.cast(this.target, UnityEngine.Transform), this.endValueV3.$clone(), this.duration, this.optionalInt0, this.optionalFloat0, this.optionalBool0);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.RectTransform: 
                                this.tween = DG.Tweening.DOTweenModuleUI.DOPunchAnchorPos(Bridge.cast(this.target, UnityEngine.RectTransform), UnityEngine.Vector2.FromVector3(this.endValueV3.$clone()), this.duration, this.optionalInt0, this.optionalFloat0, this.optionalBool0);
                                break;
                        }
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.PunchScale: 
                        this.tween = DG.Tweening.ShortcutExtensions.DOPunchScale(tweenGO.transform, this.endValueV3.$clone(), this.duration, this.optionalInt0, this.optionalFloat0);
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.PunchRotation: 
                        this.tween = DG.Tweening.ShortcutExtensions.DOPunchRotation(tweenGO.transform, this.endValueV3.$clone(), this.duration, this.optionalInt0, this.optionalFloat0);
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.ShakePosition: 
                        switch (this.targetType) {
                            case DG.Tweening.DOTweenAnimation.TargetType.Transform: 
                                this.tween = DG.Tweening.ShortcutExtensions.DOShakePosition$3(Bridge.cast(this.target, UnityEngine.Transform), this.duration, this.endValueV3.$clone(), this.optionalInt0, this.optionalFloat0, this.optionalBool0, this.optionalBool1, this.optionalShakeRandomnessMode);
                                break;
                            case DG.Tweening.DOTweenAnimation.TargetType.RectTransform: 
                                this.tween = DG.Tweening.DOTweenModuleUI.DOShakeAnchorPos$1(Bridge.cast(this.target, UnityEngine.RectTransform), this.duration, UnityEngine.Vector2.FromVector3(this.endValueV3.$clone()), this.optionalInt0, this.optionalFloat0, this.optionalBool0, this.optionalBool1, this.optionalShakeRandomnessMode);
                                break;
                        }
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.ShakeScale: 
                        this.tween = DG.Tweening.ShortcutExtensions.DOShakeScale$1(tweenGO.transform, this.duration, this.endValueV3.$clone(), this.optionalInt0, this.optionalFloat0, this.optionalBool1, this.optionalShakeRandomnessMode);
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.ShakeRotation: 
                        this.tween = DG.Tweening.ShortcutExtensions.DOShakeRotation$3(tweenGO.transform, this.duration, this.endValueV3.$clone(), this.optionalInt0, this.optionalFloat0, this.optionalBool1, this.optionalShakeRandomnessMode);
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.CameraAspect: 
                        this.tween = DG.Tweening.ShortcutExtensions.DOAspect(Bridge.cast(this.target, UnityEngine.Camera), this.endValueFloat, this.duration);
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.CameraBackgroundColor: 
                        this.tween = DG.Tweening.ShortcutExtensions.DOColor(Bridge.cast(this.target, UnityEngine.Camera), this.endValueColor.$clone(), this.duration);
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.CameraFieldOfView: 
                        this.tween = DG.Tweening.ShortcutExtensions.DOFieldOfView(Bridge.cast(this.target, UnityEngine.Camera), this.endValueFloat, this.duration);
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.CameraOrthoSize: 
                        this.tween = DG.Tweening.ShortcutExtensions.DOOrthoSize(Bridge.cast(this.target, UnityEngine.Camera), this.endValueFloat, this.duration);
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.CameraPixelRect: 
                        this.tween = DG.Tweening.ShortcutExtensions.DOPixelRect(Bridge.cast(this.target, UnityEngine.Camera), this.endValueRect.$clone(), this.duration);
                        break;
                    case DG.Tweening.DOTweenAnimation.AnimationType.CameraRect: 
                        this.tween = DG.Tweening.ShortcutExtensions.DORect(Bridge.cast(this.target, UnityEngine.Camera), this.endValueRect.$clone(), this.duration);
                        break;
                }

                if (this.tween == null) {
                    return;
                }

                // Created

                if (this.isFrom) {
                    DG.Tweening.TweenSettingsExtensions.From$1(DG.Tweening.Tweener, Bridge.cast(this.tween, DG.Tweening.Tweener), this.isRelative);
                } else {
                    DG.Tweening.TweenSettingsExtensions.SetRelative$1(DG.Tweening.Tween, this.tween, this.isRelative);
                }
                var setTarget = this.GetTweenTarget();
                DG.Tweening.TweenSettingsExtensions.OnKill(DG.Tweening.Tween, DG.Tweening.TweenSettingsExtensions.SetAutoKill$1(DG.Tweening.Tween, DG.Tweening.TweenSettingsExtensions.SetLoops$1(DG.Tweening.Tween, DG.Tweening.TweenSettingsExtensions.SetDelay(DG.Tweening.Tween, DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tween, this.tween, setTarget), this.delay), this.loops, this.loopType), this.autoKill), Bridge.fn.bind(this, function () {
                    this.tween = null;
                }));
                if (this.isSpeedBased) {
                    DG.Tweening.TweenSettingsExtensions.SetSpeedBased(DG.Tweening.Tween, this.tween);
                }
                if (this.easeType === DG.Tweening.Ease.INTERNAL_Custom) {
                    DG.Tweening.TweenSettingsExtensions.SetEase(DG.Tweening.Tween, this.tween, this.easeCurve);
                } else {
                    DG.Tweening.TweenSettingsExtensions.SetEase$2(DG.Tweening.Tween, this.tween, this.easeType);
                }
                if (!System.String.isNullOrEmpty(this.id)) {
                    DG.Tweening.TweenSettingsExtensions.SetId$2(DG.Tweening.Tween, this.tween, this.id);
                }
                DG.Tweening.TweenSettingsExtensions.SetUpdate(DG.Tweening.Tween, this.tween, this.isIndependentUpdate);

                if (this.hasOnStart) {
                    if (this.onStart != null) {
                        DG.Tweening.TweenSettingsExtensions.OnStart(DG.Tweening.Tween, this.tween, Bridge.fn.cacheBind(this.onStart, this.onStart.Invoke));
                    }
                } else {
                    this.onStart = null;
                }
                if (this.hasOnPlay) {
                    if (this.onPlay != null) {
                        DG.Tweening.TweenSettingsExtensions.OnPlay(DG.Tweening.Tween, this.tween, Bridge.fn.cacheBind(this.onPlay, this.onPlay.Invoke));
                    }
                } else {
                    this.onPlay = null;
                }
                if (this.hasOnUpdate) {
                    if (this.onUpdate != null) {
                        DG.Tweening.TweenSettingsExtensions.OnUpdate(DG.Tweening.Tween, this.tween, Bridge.fn.cacheBind(this.onUpdate, this.onUpdate.Invoke));
                    }
                } else {
                    this.onUpdate = null;
                }
                if (this.hasOnStepComplete) {
                    if (this.onStepComplete != null) {
                        DG.Tweening.TweenSettingsExtensions.OnStepComplete(DG.Tweening.Tween, this.tween, Bridge.fn.cacheBind(this.onStepComplete, this.onStepComplete.Invoke));
                    }
                } else {
                    this.onStepComplete = null;
                }
                if (this.hasOnComplete) {
                    if (this.onComplete != null) {
                        DG.Tweening.TweenSettingsExtensions.OnComplete(DG.Tweening.Tween, this.tween, Bridge.fn.cacheBind(this.onComplete, this.onComplete.Invoke));
                    }
                } else {
                    this.onComplete = null;
                }
                if (this.hasOnRewind) {
                    if (this.onRewind != null) {
                        DG.Tweening.TweenSettingsExtensions.OnRewind(DG.Tweening.Tween, this.tween, Bridge.fn.cacheBind(this.onRewind, this.onRewind.Invoke));
                    }
                } else {
                    this.onRewind = null;
                }

                if (andPlay) {
                    DG.Tweening.TweenExtensions.Play(DG.Tweening.Tween, this.tween);
                } else {
                    DG.Tweening.TweenExtensions.Pause(DG.Tweening.Tween, this.tween);
                }

                if (this.hasOnTweenCreated && this.onTweenCreated != null) {
                    this.onTweenCreated.Invoke();
                }
            },
            /*DG.Tweening.DOTweenAnimation.CreateTween end.*/

            /*DG.Tweening.DOTweenAnimation.GetTweens start.*/
            /**
             * Returns the tweens (if generated and not killed) created by all DOTweenAnimations on this gameObject,
             in the same order as they appear in the Inspector (top to bottom).<p />
             Note that a tween is generated inside the Awake call (except RectTransform tweens which are generated inside Start),
             so this method won't return them before that
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {System.Collections.Generic.List$1}
             */
            GetTweens: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#GetTweens", this ); }

                var $t;
                var result = new (System.Collections.Generic.List$1(DG.Tweening.Tween)).ctor();
                var anims = this.GetComponents(DG.Tweening.DOTweenAnimation);
                $t = Bridge.getEnumerator(anims);
                try {
                    while ($t.moveNext()) {
                        var anim = $t.Current;
                        if (anim.tween != null && anim.tween.active) {
                            result.add(anim.tween);
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                return result;
            },
            /*DG.Tweening.DOTweenAnimation.GetTweens end.*/

            /*DG.Tweening.DOTweenAnimation.SetAnimationTarget start.*/
            /**
             * Sets the animation target (which must be of the same type of the one set in the Inspector).
             This is useful if you want to change it BEFORE this {@link }
             creates a tween, while after that it won't have any effect.<p />
             Consider that a {@link } creates its tween inside its Awake (except for special tweens),
             so you will need to sure your code runs before this object's Awake (via ScriptExecutionOrder or enabling/disabling methods)
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {UnityEngine.Component}    tweenTarget                                   New target for the animation (must be of the same type of the previous one)
             * @param   {boolean}                  useTweenTargetGameObjectForGroupOperations    If TRUE also uses tweenTarget's gameObject when settings the target-ID of the tween
             (which is used with DOPlay/DORestart/etc to apply the same operation on all tweens that have the same target-id).<p />
             You should usually leave this to TRUE if you change the target.
             * @return  {void}
             */
            SetAnimationTarget: function (tweenTarget, useTweenTargetGameObjectForGroupOperations) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#SetAnimationTarget", this ); }

                if (useTweenTargetGameObjectForGroupOperations === void 0) { useTweenTargetGameObjectForGroupOperations = true; }
                var newTargetType = DG.Tweening.DOTweenAnimation.TypeToDOTargetType(Bridge.getType(this.target));
                if (newTargetType !== this.targetType) {
                    UnityEngine.Debug.LogError$2("DOTweenAnimation \u25ba SetAnimationTarget: the new target is of a different type from the one set in the Inspector");
                    return;
                }
                this.target = tweenTarget;
                this.targetGO = this.target.gameObject;
                this.tweenTargetIsTargetGO = useTweenTargetGameObjectForGroupOperations;
            },
            /*DG.Tweening.DOTweenAnimation.SetAnimationTarget end.*/

            /*DG.Tweening.DOTweenAnimation.DOPlay start.*/
            /**
             * Plays all tweens whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @override
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            DOPlay: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOPlay", this ); }

                DG.Tweening.DOTween.Play(this.GetTweenTarget());
            },
            /*DG.Tweening.DOTweenAnimation.DOPlay end.*/

            /*DG.Tweening.DOTweenAnimation.DOPlayBackwards start.*/
            /**
             * Plays backwards all tweens whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @override
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            DOPlayBackwards: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOPlayBackwards", this ); }

                DG.Tweening.DOTween.PlayBackwards(this.GetTweenTarget());
            },
            /*DG.Tweening.DOTweenAnimation.DOPlayBackwards end.*/

            /*DG.Tweening.DOTweenAnimation.DOPlayForward start.*/
            /**
             * Plays foward all tweens whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @override
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            DOPlayForward: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOPlayForward", this ); }

                DG.Tweening.DOTween.PlayForward(this.GetTweenTarget());
            },
            /*DG.Tweening.DOTweenAnimation.DOPlayForward end.*/

            /*DG.Tweening.DOTweenAnimation.DOPause start.*/
            /**
             * Pauses all tweens whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @override
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            DOPause: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOPause", this ); }

                DG.Tweening.DOTween.Pause(this.GetTweenTarget());
            },
            /*DG.Tweening.DOTweenAnimation.DOPause end.*/

            /*DG.Tweening.DOTweenAnimation.DOTogglePause start.*/
            /**
             * Pauses/unpauses (depending on the current state) all tweens whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @override
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            DOTogglePause: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOTogglePause", this ); }

                DG.Tweening.DOTween.TogglePause(this.GetTweenTarget());
            },
            /*DG.Tweening.DOTweenAnimation.DOTogglePause end.*/

            /*DG.Tweening.DOTweenAnimation.DORewind start.*/
            /**
             * Rewinds all tweens created by this animation in the correct order
             *
             * @instance
             * @public
             * @override
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            DORewind: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DORewind", this ); }

                this._playCount = -1;
                // Rewind using Components order (in case there are multiple animations on the same property)
                var anims = this.gameObject.GetComponents(DG.Tweening.DOTweenAnimation);
                for (var i = (anims.length - 1) | 0; i > -1; i = (i - 1) | 0) {
                    var t = anims[i].tween;
                    if (t != null && DG.Tweening.TweenExtensions.IsInitialized(t)) {
                        DG.Tweening.TweenExtensions.Rewind(anims[i].tween);
                    }
                }
                // DOTween.Rewind(GetTweenTarget());
            },
            /*DG.Tweening.DOTweenAnimation.DORewind end.*/

            /*DG.Tweening.DOTweenAnimation.DORestart start.*/
            /**
             * Restarts all tweens whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @override
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            DORestart: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DORestart", this ); }

                this.DORestart$1(false);
            },
            /*DG.Tweening.DOTweenAnimation.DORestart end.*/

            /*DG.Tweening.DOTweenAnimation.DORestart$1 start.*/
            /**
             * Restarts all tweens whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @override
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {boolean}    fromHere    If TRUE, re-evaluates the tween's start and end values from its current position.
             Set it to TRUE when spawning the same DOTweenAnimation in different positions (like when using a pooling system)
             * @return  {void}
             */
            DORestart$1: function (fromHere) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DORestart$1", this ); }

                this._playCount = -1;
                if (this.tween == null) {
                    if (DG.Tweening.Core.Debugger.logPriority > 1) {
                        DG.Tweening.Core.Debugger.LogNullTween(this.tween);
                    }
                    return;
                }
                if (fromHere && this.isRelative) {
                    this.ReEvaluateRelativeTween();
                }
                DG.Tweening.DOTween.Restart(this.GetTweenTarget());
            },
            /*DG.Tweening.DOTweenAnimation.DORestart$1 end.*/

            /*DG.Tweening.DOTweenAnimation.DOComplete start.*/
            /**
             * Completes all tweens whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @override
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            DOComplete: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOComplete", this ); }

                DG.Tweening.DOTween.Complete(this.GetTweenTarget());
            },
            /*DG.Tweening.DOTweenAnimation.DOComplete end.*/

            /*DG.Tweening.DOTweenAnimation.DOKill start.*/
            /**
             * Kills all tweens whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @override
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            DOKill: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOKill", this ); }

                DG.Tweening.DOTween.Kill(this.GetTweenTarget());
                this.tween = null;
            },
            /*DG.Tweening.DOTweenAnimation.DOKill end.*/

            /*DG.Tweening.DOTweenAnimation.DOPlayById start.*/
            /**
             * Plays all tweens with the given ID and whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {string}    id
             * @return  {void}
             */
            DOPlayById: function (id) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOPlayById", this ); }

                DG.Tweening.DOTween.Play$1(this.GetTweenTarget(), id);
            },
            /*DG.Tweening.DOTweenAnimation.DOPlayById end.*/

            /*DG.Tweening.DOTweenAnimation.DOPlayAllById start.*/
            /**
             * Plays all tweens with the given ID (regardless of their target gameObject)
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {string}    id
             * @return  {void}
             */
            DOPlayAllById: function (id) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOPlayAllById", this ); }

                DG.Tweening.DOTween.Play(id);
            },
            /*DG.Tweening.DOTweenAnimation.DOPlayAllById end.*/

            /*DG.Tweening.DOTweenAnimation.DOPauseAllById start.*/
            /**
             * Pauses all tweens that with the given ID (regardless of their target gameObject)
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {string}    id
             * @return  {void}
             */
            DOPauseAllById: function (id) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOPauseAllById", this ); }

                DG.Tweening.DOTween.Pause(id);
            },
            /*DG.Tweening.DOTweenAnimation.DOPauseAllById end.*/

            /*DG.Tweening.DOTweenAnimation.DOPlayBackwardsById start.*/
            /**
             * Plays backwards all tweens with the given ID and whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {string}    id
             * @return  {void}
             */
            DOPlayBackwardsById: function (id) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOPlayBackwardsById", this ); }

                DG.Tweening.DOTween.PlayBackwards$1(this.GetTweenTarget(), id);
            },
            /*DG.Tweening.DOTweenAnimation.DOPlayBackwardsById end.*/

            /*DG.Tweening.DOTweenAnimation.DOPlayBackwardsAllById start.*/
            /**
             * Plays backwards all tweens with the given ID (regardless of their target gameObject)
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {string}    id
             * @return  {void}
             */
            DOPlayBackwardsAllById: function (id) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOPlayBackwardsAllById", this ); }

                DG.Tweening.DOTween.PlayBackwards(id);
            },
            /*DG.Tweening.DOTweenAnimation.DOPlayBackwardsAllById end.*/

            /*DG.Tweening.DOTweenAnimation.DOPlayForwardById start.*/
            /**
             * Plays forward all tweens with the given ID and whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {string}    id
             * @return  {void}
             */
            DOPlayForwardById: function (id) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOPlayForwardById", this ); }

                DG.Tweening.DOTween.PlayForward$1(this.GetTweenTarget(), id);
            },
            /*DG.Tweening.DOTweenAnimation.DOPlayForwardById end.*/

            /*DG.Tweening.DOTweenAnimation.DOPlayForwardAllById start.*/
            /**
             * Plays forward all tweens with the given ID (regardless of their target gameObject)
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {string}    id
             * @return  {void}
             */
            DOPlayForwardAllById: function (id) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOPlayForwardAllById", this ); }

                DG.Tweening.DOTween.PlayForward(id);
            },
            /*DG.Tweening.DOTweenAnimation.DOPlayForwardAllById end.*/

            /*DG.Tweening.DOTweenAnimation.DOPlayNext start.*/
            /**
             * Plays the next animation on this animation's gameObject (if any)
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            DOPlayNext: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOPlayNext", this ); }

                var anims = this.GetComponents(DG.Tweening.DOTweenAnimation);
                while (this._playCount < ((anims.length - 1) | 0)) {
                    this._playCount = (this._playCount + 1) | 0;
                    var anim = anims[this._playCount];
                    if (UnityEngine.MonoBehaviour.op_Inequality(anim, null) && anim.tween != null && anim.tween.active && !DG.Tweening.TweenExtensions.IsPlaying(anim.tween) && !DG.Tweening.TweenExtensions.IsComplete(anim.tween)) {
                        DG.Tweening.TweenExtensions.Play(DG.Tweening.Tween, anim.tween);
                        break;
                    }
                }
            },
            /*DG.Tweening.DOTweenAnimation.DOPlayNext end.*/

            /*DG.Tweening.DOTweenAnimation.DORewindAndPlayNext start.*/
            /**
             * Rewinds all tweens with the given ID and whose target-id is the same as the one set by this animation,
             then plays the next animation on this animation's gameObject (if any)
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {void}
             */
            DORewindAndPlayNext: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DORewindAndPlayNext", this ); }

                this._playCount = -1;
                DG.Tweening.DOTween.Rewind(this.GetTweenTarget());
                this.DOPlayNext();
            },
            /*DG.Tweening.DOTweenAnimation.DORewindAndPlayNext end.*/

            /*DG.Tweening.DOTweenAnimation.DORewindAllById start.*/
            /**
             * Rewinds all tweens with the given ID (regardless of their target gameObject)
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {string}    id
             * @return  {void}
             */
            DORewindAllById: function (id) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DORewindAllById", this ); }

                this._playCount = -1;
                DG.Tweening.DOTween.Rewind(id);
            },
            /*DG.Tweening.DOTweenAnimation.DORewindAllById end.*/

            /*DG.Tweening.DOTweenAnimation.DORestartById start.*/
            /**
             * Restarts all tweens with the given ID and whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {string}    id
             * @return  {void}
             */
            DORestartById: function (id) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DORestartById", this ); }

                this._playCount = -1;
                DG.Tweening.DOTween.Restart$1(this.GetTweenTarget(), id);
            },
            /*DG.Tweening.DOTweenAnimation.DORestartById end.*/

            /*DG.Tweening.DOTweenAnimation.DORestartAllById start.*/
            /**
             * Restarts all tweens with the given ID (regardless of their target gameObject)
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {string}    id
             * @return  {void}
             */
            DORestartAllById: function (id) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DORestartAllById", this ); }

                this._playCount = -1;
                DG.Tweening.DOTween.Restart(id);
            },
            /*DG.Tweening.DOTweenAnimation.DORestartAllById end.*/

            /*DG.Tweening.DOTweenAnimation.DOKillById start.*/
            /**
             * Kills all tweens with the given ID and whose target-id is the same as the one set by this animation
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {string}    id
             * @return  {void}
             */
            DOKillById: function (id) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOKillById", this ); }

                DG.Tweening.DOTween.Kill$1(this.GetTweenTarget(), id);
            },
            /*DG.Tweening.DOTweenAnimation.DOKillById end.*/

            /*DG.Tweening.DOTweenAnimation.DOKillAllById start.*/
            /**
             * Kills all tweens with the given ID (regardless of their target gameObject)
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @param   {string}    id
             * @return  {void}
             */
            DOKillAllById: function (id) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#DOKillAllById", this ); }

                DG.Tweening.DOTween.Kill(id);
            },
            /*DG.Tweening.DOTweenAnimation.DOKillAllById end.*/

            /*DG.Tweening.DOTweenAnimation.CreateEditorPreview start.*/
            /**
             * Previews the tween in the editor. Only for DOTween internal usage: don't use otherwise.
             *
             * @instance
             * @public
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {DG.Tweening.Tween}
             */
            CreateEditorPreview: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#CreateEditorPreview", this ); }

                if (UnityEngine.Application.isPlaying) {
                    return null;
                }

                // CHANGE: first param switched to TRUE otherwise changing an animation and replaying in editor would still play old one
                this.CreateTween(true, this.autoPlay);
                return this.tween;
            },
            /*DG.Tweening.DOTweenAnimation.CreateEditorPreview end.*/

            /*DG.Tweening.DOTweenAnimation.GetTweenGO start.*/
            /**
             * Returns the gameObject whose target component should be animated
             *
             * @instance
             * @private
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {UnityEngine.GameObject}
             */
            GetTweenGO: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#GetTweenGO", this ); }

                return this.targetIsSelf ? this.gameObject : this.targetGO;
            },
            /*DG.Tweening.DOTweenAnimation.GetTweenGO end.*/

            /*DG.Tweening.DOTweenAnimation.GetTweenTarget start.*/
            /**
             * Returns the GameObject which should be used/retrieved for SetTarget
             *
             * @instance
             * @private
             * @this DG.Tweening.DOTweenAnimation
             * @memberof DG.Tweening.DOTweenAnimation
             * @return  {UnityEngine.GameObject}
             */
            GetTweenTarget: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#GetTweenTarget", this ); }

                return this.targetIsSelf || !this.tweenTargetIsTargetGO ? this.gameObject : this.targetGO;
            },
            /*DG.Tweening.DOTweenAnimation.GetTweenTarget end.*/

            /*DG.Tweening.DOTweenAnimation.ReEvaluateRelativeTween start.*/
            ReEvaluateRelativeTween: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimation#ReEvaluateRelativeTween", this ); }

                var tweenGO = this.GetTweenGO();
                if (UnityEngine.GameObject.op_Equality(tweenGO, null)) {
                    UnityEngine.Debug.LogWarning$1(System.String.format("{0} :: This DOTweenAnimation's target/GameObject is unset: the tween will not be created.", [this.gameObject.name]), this.gameObject);
                    return;
                }
                if (this.animationType === DG.Tweening.DOTweenAnimation.AnimationType.Move) {
                    Bridge.cast(this.tween, DG.Tweening.Tweener).ChangeEndValue(tweenGO.transform.position.$clone().add( this.endValueV3 ).$clone(), true);
                } else if (this.animationType === DG.Tweening.DOTweenAnimation.AnimationType.LocalMove) {
                    Bridge.cast(this.tween, DG.Tweening.Tweener).ChangeEndValue(tweenGO.transform.localPosition.$clone().add( this.endValueV3 ).$clone(), true);
                }
            },
            /*DG.Tweening.DOTweenAnimation.ReEvaluateRelativeTween end.*/


        },
        overloads: {
            "DORestart(bool)": "DORestart$1"
        }
    });
    /*DG.Tweening.DOTweenAnimation end.*/

    /*DG.Tweening.DOTweenAnimation+AnimationType start.*/
    Bridge.define("DG.Tweening.DOTweenAnimation.AnimationType", {
        $kind: 1006,
        statics: {
            fields: {
                None: 0,
                Move: 1,
                LocalMove: 2,
                Rotate: 3,
                LocalRotate: 4,
                Scale: 5,
                Color: 6,
                Fade: 7,
                Text: 8,
                PunchPosition: 9,
                PunchRotation: 10,
                PunchScale: 11,
                ShakePosition: 12,
                ShakeRotation: 13,
                ShakeScale: 14,
                CameraAspect: 15,
                CameraBackgroundColor: 16,
                CameraFieldOfView: 17,
                CameraOrthoSize: 18,
                CameraPixelRect: 19,
                CameraRect: 20,
                UIWidthHeight: 21
            }
        }
    });
    /*DG.Tweening.DOTweenAnimation+AnimationType end.*/

    /*DG.Tweening.DOTweenAnimation+TargetType start.*/
    Bridge.define("DG.Tweening.DOTweenAnimation.TargetType", {
        $kind: 1006,
        statics: {
            fields: {
                Unset: 0,
                Camera: 1,
                CanvasGroup: 2,
                Image: 3,
                Light: 4,
                RectTransform: 5,
                Renderer: 6,
                SpriteRenderer: 7,
                Rigidbody: 8,
                Rigidbody2D: 9,
                Text: 10,
                Transform: 11,
                tk2dBaseSprite: 12,
                tk2dTextMesh: 13,
                TextMeshPro: 14,
                TextMeshProUGUI: 15
            }
        }
    });
    /*DG.Tweening.DOTweenAnimation+TargetType end.*/

    /*DG.Tweening.DOTweenAnimationExtensions start.*/
    Bridge.define("DG.Tweening.DOTweenAnimationExtensions", {
        statics: {
            methods: {
                /*DG.Tweening.DOTweenAnimationExtensions.IsSameOrSubclassOf:static start.*/
                IsSameOrSubclassOf: function (T, t) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenAnimationExtensions#IsSameOrSubclassOf", this ); }

                    return Bridge.is(t, T);
                },
                /*DG.Tweening.DOTweenAnimationExtensions.IsSameOrSubclassOf:static end.*/


            }
        }
    });
    /*DG.Tweening.DOTweenAnimationExtensions end.*/

    /*DG.Tweening.DOTweenCYInstruction start.*/
    Bridge.define("DG.Tweening.DOTweenCYInstruction");
    /*DG.Tweening.DOTweenCYInstruction end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForCompletion start.*/
    Bridge.define("DG.Tweening.DOTweenCYInstruction.WaitForCompletion", {
        inherits: [UnityEngine.CustomYieldInstruction],
        $kind: 1002,
        fields: {
            t: null
        },
        props: {
            keepWaiting: {
                get: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenCYInstruction.WaitForCompletion#keepWaiting#get", this ); }

                    return this.t.active && !DG.Tweening.TweenExtensions.IsComplete(this.t);
                }
            }
        },
        ctors: {
            ctor: function (tween) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenCYInstruction.WaitForCompletion#ctor", this ); }

                this.$initialize();
                UnityEngine.CustomYieldInstruction.ctor.call(this);
                this.t = tween;
            }
        }
    });
    /*DG.Tweening.DOTweenCYInstruction+WaitForCompletion end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForElapsedLoops start.*/
    Bridge.define("DG.Tweening.DOTweenCYInstruction.WaitForElapsedLoops", {
        inherits: [UnityEngine.CustomYieldInstruction],
        $kind: 1002,
        fields: {
            t: null,
            elapsedLoops: 0
        },
        props: {
            keepWaiting: {
                get: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenCYInstruction.WaitForElapsedLoops#keepWaiting#get", this ); }

                    return this.t.active && DG.Tweening.TweenExtensions.CompletedLoops(this.t) < this.elapsedLoops;
                }
            }
        },
        ctors: {
            ctor: function (tween, elapsedLoops) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenCYInstruction.WaitForElapsedLoops#ctor", this ); }

                this.$initialize();
                UnityEngine.CustomYieldInstruction.ctor.call(this);
                this.t = tween;
                this.elapsedLoops = elapsedLoops;
            }
        }
    });
    /*DG.Tweening.DOTweenCYInstruction+WaitForElapsedLoops end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForKill start.*/
    Bridge.define("DG.Tweening.DOTweenCYInstruction.WaitForKill", {
        inherits: [UnityEngine.CustomYieldInstruction],
        $kind: 1002,
        fields: {
            t: null
        },
        props: {
            keepWaiting: {
                get: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenCYInstruction.WaitForKill#keepWaiting#get", this ); }

                    return this.t.active;
                }
            }
        },
        ctors: {
            ctor: function (tween) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenCYInstruction.WaitForKill#ctor", this ); }

                this.$initialize();
                UnityEngine.CustomYieldInstruction.ctor.call(this);
                this.t = tween;
            }
        }
    });
    /*DG.Tweening.DOTweenCYInstruction+WaitForKill end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForPosition start.*/
    Bridge.define("DG.Tweening.DOTweenCYInstruction.WaitForPosition", {
        inherits: [UnityEngine.CustomYieldInstruction],
        $kind: 1002,
        fields: {
            t: null,
            position: 0
        },
        props: {
            keepWaiting: {
                get: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenCYInstruction.WaitForPosition#keepWaiting#get", this ); }

                    return this.t.active && this.t.position * (((DG.Tweening.TweenExtensions.CompletedLoops(this.t) + 1) | 0)) < this.position;
                }
            }
        },
        ctors: {
            ctor: function (tween, position) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenCYInstruction.WaitForPosition#ctor", this ); }

                this.$initialize();
                UnityEngine.CustomYieldInstruction.ctor.call(this);
                this.t = tween;
                this.position = position;
            }
        }
    });
    /*DG.Tweening.DOTweenCYInstruction+WaitForPosition end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForRewind start.*/
    Bridge.define("DG.Tweening.DOTweenCYInstruction.WaitForRewind", {
        inherits: [UnityEngine.CustomYieldInstruction],
        $kind: 1002,
        fields: {
            t: null
        },
        props: {
            keepWaiting: {
                get: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenCYInstruction.WaitForRewind#keepWaiting#get", this ); }

                    return this.t.active && (!this.t.playedOnce || this.t.position * (((DG.Tweening.TweenExtensions.CompletedLoops(this.t) + 1) | 0)) > 0);
                }
            }
        },
        ctors: {
            ctor: function (tween) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenCYInstruction.WaitForRewind#ctor", this ); }

                this.$initialize();
                UnityEngine.CustomYieldInstruction.ctor.call(this);
                this.t = tween;
            }
        }
    });
    /*DG.Tweening.DOTweenCYInstruction+WaitForRewind end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForStart start.*/
    Bridge.define("DG.Tweening.DOTweenCYInstruction.WaitForStart", {
        inherits: [UnityEngine.CustomYieldInstruction],
        $kind: 1002,
        fields: {
            t: null
        },
        props: {
            keepWaiting: {
                get: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenCYInstruction.WaitForStart#keepWaiting#get", this ); }

                    return this.t.active && !this.t.playedOnce;
                }
            }
        },
        ctors: {
            ctor: function (tween) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenCYInstruction.WaitForStart#ctor", this ); }

                this.$initialize();
                UnityEngine.CustomYieldInstruction.ctor.call(this);
                this.t = tween;
            }
        }
    });
    /*DG.Tweening.DOTweenCYInstruction+WaitForStart end.*/

    /*DG.Tweening.DOTweenModuleSprite start.*/
    Bridge.define("DG.Tweening.DOTweenModuleSprite", {
        statics: {
            methods: {
                /*DG.Tweening.DOTweenModuleSprite.DOColor:static start.*/
                /**
                 * Tweens a SpriteRenderer's color to the given value.
                 Also stores the spriteRenderer as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleSprite
                 * @memberof DG.Tweening.DOTweenModuleSprite
                 * @param   {UnityEngine.SpriteRenderer}        target      
                 * @param   {UnityEngine.Color}                 endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOColor: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleSprite#DOColor", this ); }

                    var t = DG.Tweening.DOTween.To$8(function () {
                        return target.color;
                    }, function (x) {
                        target.color = x.$clone();
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleSprite.DOColor:static end.*/

                /*DG.Tweening.DOTweenModuleSprite.DOFade:static start.*/
                /**
                 * Tweens a Material's alpha color to the given value.
                 Also stores the spriteRenderer as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleSprite
                 * @memberof DG.Tweening.DOTweenModuleSprite
                 * @param   {UnityEngine.SpriteRenderer}        target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOFade: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleSprite#DOFade", this ); }

                    var t = DG.Tweening.DOTween.ToAlpha(function () {
                        return target.color;
                    }, function (x) {
                        target.color = x.$clone();
                    }, endValue, duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleSprite.DOFade:static end.*/

                /*DG.Tweening.DOTweenModuleSprite.DOGradientColor:static start.*/
                /**
                 * Tweens a SpriteRenderer's color using the given gradient
                 (NOTE 1: only uses the colors of the gradient, not the alphas - NOTE 2: creates a Sequence, not a Tweener).
                 Also stores the image as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleSprite
                 * @memberof DG.Tweening.DOTweenModuleSprite
                 * @param   {UnityEngine.SpriteRenderer}    target      
                 * @param   {pc.ColorGradient}              gradient    The gradient to use
                 * @param   {number}                        duration    The duration of the tween
                 * @return  {DG.Tweening.Sequence}
                 */
                DOGradientColor: function (target, gradient, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleSprite#DOGradientColor", this ); }

                    var s = DG.Tweening.DOTween.Sequence();
                    var colors = gradient.colorKeys;
                    var len = colors.length;
                    for (var i = 0; i < len; i = (i + 1) | 0) {
                        var c = colors[i];
                        if (i === 0 && c.time <= 0) {
                            target.color = c.color.$clone();
                            continue;
                        }
                        var colorDuration = i === ((len - 1) | 0) ? duration - DG.Tweening.TweenExtensions.Duration(s, false) : duration * (i === 0 ? c.time : c.time - colors[((i - 1) | 0)].time);
                        DG.Tweening.TweenSettingsExtensions.Append(s, DG.Tweening.TweenSettingsExtensions.SetEase$2(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), DG.Tweening.DOTweenModuleSprite.DOColor(target, c.color.$clone(), colorDuration), DG.Tweening.Ease.Linear));
                    }
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Sequence, s, target);
                    return s;
                },
                /*DG.Tweening.DOTweenModuleSprite.DOGradientColor:static end.*/

                /*DG.Tweening.DOTweenModuleSprite.DOBlendableColor:static start.*/
                /**
                 * Tweens a SpriteRenderer's color to the given value,
                 in a way that allows other DOBlendableColor tweens to work together on the same target,
                 instead than fight each other as multiple DOColor would do.
                 Also stores the SpriteRenderer as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleSprite
                 * @memberof DG.Tweening.DOTweenModuleSprite
                 * @param   {UnityEngine.SpriteRenderer}    target      
                 * @param   {UnityEngine.Color}             endValue    The value to tween to
                 * @param   {number}                        duration    The duration of the tween
                 * @return  {DG.Tweening.Tweener}
                 */
                DOBlendableColor: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleSprite#DOBlendableColor", this ); }

                    var $t;
                    endValue = ($t = target.color, new pc.Color( endValue.r - $t.r, endValue.g - $t.g, endValue.b - $t.b, endValue.a - $t.a ));
                    var to = new pc.Color( 0, 0, 0, 0 );
                    return DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), DG.Tweening.Core.Extensions.Blendable(UnityEngine.Color, UnityEngine.Color, DG.Tweening.Plugins.Options.ColorOptions, DG.Tweening.DOTween.To$8(function () {
                        return to;
                    }, function (x) {
                        var $t1;
                        var diff = new pc.Color( x.r - to.r, x.g - to.g, x.b - to.b, x.a - to.a );
                        to = x.$clone();
                        target.color = ($t1 = target.color.$clone(), new pc.Color( $t1.r + diff.$clone().r, $t1.g + diff.$clone().g, $t1.b + diff.$clone().b, $t1.a + diff.$clone().a ));
                    }, endValue.$clone(), duration)), target);
                },
                /*DG.Tweening.DOTweenModuleSprite.DOBlendableColor:static end.*/


            }
        }
    });
    /*DG.Tweening.DOTweenModuleSprite end.*/

    /*DG.Tweening.DOTweenModuleUI start.*/
    Bridge.define("DG.Tweening.DOTweenModuleUI", {
        statics: {
            methods: {
                /*DG.Tweening.DOTweenModuleUI.DOFade:static start.*/
                /**
                 * Tweens a CanvasGroup's alpha color to the given value.
                 Also stores the canvasGroup as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.CanvasGroup}           target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOFade: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOFade", this ); }

                    var t = DG.Tweening.DOTween.To$4(function () {
                        return target.alpha;
                    }, function (x) {
                        target.alpha = x;
                    }, endValue, duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(System.Single,System.Single,DG.Tweening.Plugins.Options.FloatOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOFade:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOFade$1:static start.*/
                /**
                 * Tweens an Graphic's alpha color to the given value.
                 Also stores the image as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Graphic}            target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOFade$1: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOFade$1", this ); }

                    var t = DG.Tweening.DOTween.ToAlpha(function () {
                        return target.color;
                    }, function (x) {
                        target.color = x.$clone();
                    }, endValue, duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOFade$1:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOFade$2:static start.*/
                /**
                 * Tweens an Image's alpha color to the given value.
                 Also stores the image as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Image}              target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOFade$2: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOFade$2", this ); }

                    var t = DG.Tweening.DOTween.ToAlpha(function () {
                        return target.color;
                    }, function (x) {
                        target.color = x.$clone();
                    }, endValue, duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOFade$2:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOFade$3:static start.*/
                /**
                 * Tweens a Outline's effectColor alpha to the given value.
                 Also stores the Outline as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Outline}            target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOFade$3: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOFade$3", this ); }

                    var t = DG.Tweening.DOTween.ToAlpha(function () {
                        return target.effectColor;
                    }, function (x) {
                        target.effectColor = x.$clone();
                    }, endValue, duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOFade$3:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOFade$4:static start.*/
                /**
                 * Tweens a Text's alpha color to the given value.
                 Also stores the Text as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Text}               target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOFade$4: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOFade$4", this ); }

                    var t = DG.Tweening.DOTween.ToAlpha(function () {
                        return target.color;
                    }, function (x) {
                        target.color = x.$clone();
                    }, endValue, duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOFade$4:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOColor:static start.*/
                /**
                 * Tweens an Graphic's color to the given value.
                 Also stores the image as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Graphic}            target      
                 * @param   {UnityEngine.Color}                 endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOColor: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOColor", this ); }

                    var t = DG.Tweening.DOTween.To$8(function () {
                        return target.color;
                    }, function (x) {
                        target.color = x.$clone();
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOColor:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOColor$1:static start.*/
                /**
                 * Tweens an Image's color to the given value.
                 Also stores the image as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Image}              target      
                 * @param   {UnityEngine.Color}                 endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOColor$1: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOColor$1", this ); }

                    var t = DG.Tweening.DOTween.To$8(function () {
                        return target.color;
                    }, function (x) {
                        target.color = x.$clone();
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOColor$1:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOColor$2:static start.*/
                /**
                 * Tweens a Outline's effectColor to the given value.
                 Also stores the Outline as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Outline}            target      
                 * @param   {UnityEngine.Color}                 endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOColor$2: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOColor$2", this ); }

                    var t = DG.Tweening.DOTween.To$8(function () {
                        return target.effectColor;
                    }, function (x) {
                        target.effectColor = x.$clone();
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOColor$2:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOColor$3:static start.*/
                /**
                 * Tweens a Text's color to the given value.
                 Also stores the Text as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Text}               target      
                 * @param   {UnityEngine.Color}                 endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOColor$3: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOColor$3", this ); }

                    var t = DG.Tweening.DOTween.To$8(function () {
                        return target.color;
                    }, function (x) {
                        target.color = x.$clone();
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOColor$3:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOFillAmount:static start.*/
                /**
                 * Tweens an Image's fillAmount to the given value.
                 Also stores the image as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Image}              target      
                 * @param   {number}                            endValue    The end value to reach (0 to 1)
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOFillAmount: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOFillAmount", this ); }

                    if (endValue > 1) {
                        endValue = 1;
                    } else {
                        if (endValue < 0) {
                            endValue = 0;
                        }
                    }
                    var t = DG.Tweening.DOTween.To$4(function () {
                        return target.fillAmount;
                    }, function (x) {
                        target.fillAmount = x;
                    }, endValue, duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(System.Single,System.Single,DG.Tweening.Plugins.Options.FloatOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOFillAmount:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOGradientColor:static start.*/
                /**
                 * Tweens an Image's colors using the given gradient
                 (NOTE 1: only uses the colors of the gradient, not the alphas - NOTE 2: creates a Sequence, not a Tweener).
                 Also stores the image as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Image}    target      
                 * @param   {pc.ColorGradient}        gradient    The gradient to use
                 * @param   {number}                  duration    The duration of the tween
                 * @return  {DG.Tweening.Sequence}
                 */
                DOGradientColor: function (target, gradient, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOGradientColor", this ); }

                    var s = DG.Tweening.DOTween.Sequence();
                    var colors = gradient.colorKeys;
                    var len = colors.length;
                    for (var i = 0; i < len; i = (i + 1) | 0) {
                        var c = colors[i];
                        if (i === 0 && c.time <= 0) {
                            target.color = c.color.$clone();
                            continue;
                        }
                        var colorDuration = i === ((len - 1) | 0) ? duration - DG.Tweening.TweenExtensions.Duration(s, false) : duration * (i === 0 ? c.time : c.time - colors[((i - 1) | 0)].time);
                        DG.Tweening.TweenSettingsExtensions.Append(s, DG.Tweening.TweenSettingsExtensions.SetEase$2(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), DG.Tweening.DOTweenModuleUI.DOColor$1(target, c.color.$clone(), colorDuration), DG.Tweening.Ease.Linear));
                    }
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Sequence, s, target);
                    return s;
                },
                /*DG.Tweening.DOTweenModuleUI.DOGradientColor:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOFlexibleSize:static start.*/
                /**
                 * Tweens an LayoutElement's flexibleWidth/Height to the given value.
                 Also stores the LayoutElement as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.LayoutElement}      target      
                 * @param   {UnityEngine.Vector2}               endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOFlexibleSize: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOFlexibleSize", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return new pc.Vec2( target.flexibleWidth, target.flexibleHeight );
                    }, function (x) {
                        target.flexibleWidth = x.x;
                        target.flexibleHeight = x.y;
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$9(t, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOFlexibleSize:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOMinSize:static start.*/
                /**
                 * Tweens an LayoutElement's minWidth/Height to the given value.
                 Also stores the LayoutElement as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.LayoutElement}      target      
                 * @param   {UnityEngine.Vector2}               endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOMinSize: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOMinSize", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return new pc.Vec2( target.minWidth, target.minHeight );
                    }, function (x) {
                        target.minWidth = x.x;
                        target.minHeight = x.y;
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$9(t, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOMinSize:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOPreferredSize:static start.*/
                /**
                 * Tweens an LayoutElement's preferredWidth/Height to the given value.
                 Also stores the LayoutElement as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.LayoutElement}      target      
                 * @param   {UnityEngine.Vector2}               endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOPreferredSize: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOPreferredSize", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return new pc.Vec2( target.preferredWidth, target.preferredHeight );
                    }, function (x) {
                        target.preferredWidth = x.x;
                        target.preferredHeight = x.y;
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$9(t, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOPreferredSize:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOScale:static start.*/
                /**
                 * Tweens a Outline's effectDistance to the given value.
                 Also stores the Outline as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Outline}            target      
                 * @param   {UnityEngine.Vector2}               endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOScale: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOScale", this ); }

                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.effectDistance;
                    }, function (x) {
                        target.effectDistance = x.$clone();
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOScale:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOAnchorPos:static start.*/
                /**
                 * Tweens a RectTransform's anchoredPosition to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {UnityEngine.Vector2}               endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOAnchorPos: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOAnchorPos", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.anchoredPosition;
                    }, function (x) {
                        target.anchoredPosition = x.$clone();
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$9(t, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOAnchorPos:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOAnchorPosX:static start.*/
                /**
                 * Tweens a RectTransform's anchoredPosition X to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOAnchorPosX: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOAnchorPosX", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.anchoredPosition;
                    }, function (x) {
                        target.anchoredPosition = x.$clone();
                    }, new pc.Vec2( endValue, 0 ), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$8(t, DG.Tweening.AxisConstraint.X, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOAnchorPosX:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOAnchorPosY:static start.*/
                /**
                 * Tweens a RectTransform's anchoredPosition Y to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOAnchorPosY: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOAnchorPosY", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.anchoredPosition;
                    }, function (x) {
                        target.anchoredPosition = x.$clone();
                    }, new pc.Vec2( 0, endValue ), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$8(t, DG.Tweening.AxisConstraint.Y, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOAnchorPosY:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOAnchorPos3D:static start.*/
                /**
                 * Tweens a RectTransform's anchoredPosition3D to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {UnityEngine.Vector3}               endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOAnchorPos3D: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOAnchorPos3D", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$12(function () {
                        return target.anchoredPosition3D;
                    }, function (x) {
                        target.anchoredPosition3D = x.$clone();
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$13(t, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOAnchorPos3D:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOAnchorPos3DX:static start.*/
                /**
                 * Tweens a RectTransform's anchoredPosition3D X to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOAnchorPos3DX: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOAnchorPos3DX", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$12(function () {
                        return target.anchoredPosition3D;
                    }, function (x) {
                        target.anchoredPosition3D = x.$clone();
                    }, new pc.Vec3( endValue, 0, 0 ), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$12(t, DG.Tweening.AxisConstraint.X, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOAnchorPos3DX:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOAnchorPos3DY:static start.*/
                /**
                 * Tweens a RectTransform's anchoredPosition3D Y to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOAnchorPos3DY: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOAnchorPos3DY", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$12(function () {
                        return target.anchoredPosition3D;
                    }, function (x) {
                        target.anchoredPosition3D = x.$clone();
                    }, new pc.Vec3( 0, endValue, 0 ), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$12(t, DG.Tweening.AxisConstraint.Y, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOAnchorPos3DY:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOAnchorPos3DZ:static start.*/
                /**
                 * Tweens a RectTransform's anchoredPosition3D Z to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOAnchorPos3DZ: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOAnchorPos3DZ", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$12(function () {
                        return target.anchoredPosition3D;
                    }, function (x) {
                        target.anchoredPosition3D = x.$clone();
                    }, new pc.Vec3( 0, 0, endValue ), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$12(t, DG.Tweening.AxisConstraint.Z, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOAnchorPos3DZ:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOAnchorMax:static start.*/
                /**
                 * Tweens a RectTransform's anchorMax to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {UnityEngine.Vector2}               endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOAnchorMax: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOAnchorMax", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.anchorMax;
                    }, function (x) {
                        target.anchorMax = x.$clone();
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$9(t, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOAnchorMax:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOAnchorMin:static start.*/
                /**
                 * Tweens a RectTransform's anchorMin to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {UnityEngine.Vector2}               endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOAnchorMin: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOAnchorMin", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.anchorMin;
                    }, function (x) {
                        target.anchorMin = x.$clone();
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$9(t, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOAnchorMin:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOPivot:static start.*/
                /**
                 * Tweens a RectTransform's pivot to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {UnityEngine.Vector2}               endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOPivot: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOPivot", this ); }

                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.pivot;
                    }, function (x) {
                        target.pivot = x.$clone();
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOPivot:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOPivotX:static start.*/
                /**
                 * Tweens a RectTransform's pivot X to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOPivotX: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOPivotX", this ); }

                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.pivot;
                    }, function (x) {
                        target.pivot = x.$clone();
                    }, new pc.Vec2( endValue, 0 ), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$8(t, DG.Tweening.AxisConstraint.X), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOPivotX:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOPivotY:static start.*/
                /**
                 * Tweens a RectTransform's pivot Y to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOPivotY: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOPivotY", this ); }

                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.pivot;
                    }, function (x) {
                        target.pivot = x.$clone();
                    }, new pc.Vec2( 0, endValue ), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$8(t, DG.Tweening.AxisConstraint.Y), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOPivotY:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOSizeDelta:static start.*/
                /**
                 * Tweens a RectTransform's sizeDelta to the given value.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target      
                 * @param   {UnityEngine.Vector2}               endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOSizeDelta: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOSizeDelta", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.sizeDelta;
                    }, function (x) {
                        target.sizeDelta = x.$clone();
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$9(t, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOSizeDelta:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOPunchAnchorPos:static start.*/
                /**
                 * Punches a RectTransform's anchoredPosition towards the given direction and then back to the starting one
                 as if it was connected to the starting position via an elastic.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}    target        
                 * @param   {UnityEngine.Vector2}          punch         The direction and strength of the punch (added to the RectTransform's current position)
                 * @param   {number}                       duration      The duration of the tween
                 * @param   {number}                       vibrato       Indicates how much will the punch vibrate
                 * @param   {number}                       elasticity    Represents how much (0 to 1) the vector will go beyond the starting position when bouncing backwards.
                 1 creates a full oscillation between the punch direction and the opposite direction,
                 while 0 oscillates only between the punch and the start position
                 * @param   {boolean}                      snapping      If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Tweener}
                 */
                DOPunchAnchorPos: function (target, punch, duration, vibrato, elasticity, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOPunchAnchorPos", this ); }

                    if (vibrato === void 0) { vibrato = 10; }
                    if (elasticity === void 0) { elasticity = 1.0; }
                    if (snapping === void 0) { snapping = false; }
                    return DG.Tweening.TweenSettingsExtensions.SetOptions$11(DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector3,System.Array.type(UnityEngine.Vector3),DG.Tweening.Plugins.Options.Vector3ArrayOptions), DG.Tweening.DOTween.Punch(function () {
                        return UnityEngine.Vector3.FromVector2(target.anchoredPosition);
                    }, function (x) {
                        target.anchoredPosition = UnityEngine.Vector2.FromVector3(x.$clone());
                    }, UnityEngine.Vector3.FromVector2(punch.$clone()), duration, vibrato, elasticity), target), snapping);
                },
                /*DG.Tweening.DOTweenModuleUI.DOPunchAnchorPos:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOShakeAnchorPos:static start.*/
                /**
                 * Shakes a RectTransform's anchoredPosition with the given values.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}          target            
                 * @param   {number}                             duration          The duration of the tween
                 * @param   {number}                             strength          The shake strength
                 * @param   {number}                             vibrato           Indicates how much will the shake vibrate
                 * @param   {number}                             randomness        Indicates how much the shake will be random (0 to 180 - values higher than 90 kind of suck, so beware). 
                 Setting it to 0 will shake along a single direction.
                 * @param   {boolean}                            snapping          If TRUE the tween will smoothly snap all values to integers
                 * @param   {boolean}                            fadeOut           If TRUE the shake will automatically fadeOut smoothly within the tween's duration, otherwise it will not
                 * @param   {DG.Tweening.ShakeRandomnessMode}    randomnessMode    Randomness mode
                 * @return  {DG.Tweening.Tweener}
                 */
                DOShakeAnchorPos: function (target, duration, strength, vibrato, randomness, snapping, fadeOut, randomnessMode) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOShakeAnchorPos", this ); }

                    if (strength === void 0) { strength = 100.0; }
                    if (vibrato === void 0) { vibrato = 10; }
                    if (randomness === void 0) { randomness = 90.0; }
                    if (snapping === void 0) { snapping = false; }
                    if (fadeOut === void 0) { fadeOut = true; }
                    if (randomnessMode === void 0) { randomnessMode = 0; }
                    return DG.Tweening.TweenSettingsExtensions.SetOptions$11(DG.Tweening.Core.Extensions.SetSpecialStartupMode(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector3,System.Array.type(UnityEngine.Vector3),DG.Tweening.Plugins.Options.Vector3ArrayOptions), DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector3,System.Array.type(UnityEngine.Vector3),DG.Tweening.Plugins.Options.Vector3ArrayOptions), DG.Tweening.DOTween.Shake(function () {
                        return UnityEngine.Vector3.FromVector2(target.anchoredPosition);
                    }, function (x) {
                        target.anchoredPosition = UnityEngine.Vector2.FromVector3(x.$clone());
                    }, duration, strength, vibrato, randomness, true, fadeOut, randomnessMode), target), DG.Tweening.Core.Enums.SpecialStartupMode.SetShake), snapping);
                },
                /*DG.Tweening.DOTweenModuleUI.DOShakeAnchorPos:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOShakeAnchorPos$1:static start.*/
                /**
                 * Shakes a RectTransform's anchoredPosition with the given values.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}          target            
                 * @param   {number}                             duration          The duration of the tween
                 * @param   {UnityEngine.Vector2}                strength          The shake strength on each axis
                 * @param   {number}                             vibrato           Indicates how much will the shake vibrate
                 * @param   {number}                             randomness        Indicates how much the shake will be random (0 to 180 - values higher than 90 kind of suck, so beware). 
                 Setting it to 0 will shake along a single direction.
                 * @param   {boolean}                            snapping          If TRUE the tween will smoothly snap all values to integers
                 * @param   {boolean}                            fadeOut           If TRUE the shake will automatically fadeOut smoothly within the tween's duration, otherwise it will not
                 * @param   {DG.Tweening.ShakeRandomnessMode}    randomnessMode    Randomness mode
                 * @return  {DG.Tweening.Tweener}
                 */
                DOShakeAnchorPos$1: function (target, duration, strength, vibrato, randomness, snapping, fadeOut, randomnessMode) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOShakeAnchorPos$1", this ); }

                    if (vibrato === void 0) { vibrato = 10; }
                    if (randomness === void 0) { randomness = 90.0; }
                    if (snapping === void 0) { snapping = false; }
                    if (fadeOut === void 0) { fadeOut = true; }
                    if (randomnessMode === void 0) { randomnessMode = 0; }
                    return DG.Tweening.TweenSettingsExtensions.SetOptions$11(DG.Tweening.Core.Extensions.SetSpecialStartupMode(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector3,System.Array.type(UnityEngine.Vector3),DG.Tweening.Plugins.Options.Vector3ArrayOptions), DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector3,System.Array.type(UnityEngine.Vector3),DG.Tweening.Plugins.Options.Vector3ArrayOptions), DG.Tweening.DOTween.Shake$1(function () {
                        return UnityEngine.Vector3.FromVector2(target.anchoredPosition);
                    }, function (x) {
                        target.anchoredPosition = UnityEngine.Vector2.FromVector3(x.$clone());
                    }, duration, UnityEngine.Vector3.FromVector2(strength.$clone()), vibrato, randomness, fadeOut, randomnessMode), target), DG.Tweening.Core.Enums.SpecialStartupMode.SetShake), snapping);
                },
                /*DG.Tweening.DOTweenModuleUI.DOShakeAnchorPos$1:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOJumpAnchorPos:static start.*/
                /**
                 * Tweens a RectTransform's anchoredPosition to the given value, while also applying a jump effect along the Y axis.
                 Returns a Sequence instead of a Tweener.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}    target       
                 * @param   {UnityEngine.Vector2}          endValue     The end value to reach
                 * @param   {number}                       jumpPower    Power of the jump (the max height of the jump is represented by this plus the final Y offset)
                 * @param   {number}                       numJumps     Total number of jumps
                 * @param   {number}                       duration     The duration of the tween
                 * @param   {boolean}                      snapping     If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Sequence}
                 */
                DOJumpAnchorPos: function (target, endValue, jumpPower, numJumps, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOJumpAnchorPos", this ); }

                    if (snapping === void 0) { snapping = false; }
                    if (numJumps < 1) {
                        numJumps = 1;
                    }
                    var startPosY = 0;
                    var offsetY = -1;
                    var offsetYSet = false;

                    // Separate Y Tween so we can elaborate elapsedPercentage on that insted of on the Sequence
                    // (in case users add a delay or other elements to the Sequence)
                    var s = DG.Tweening.DOTween.Sequence();
                    var yTween = DG.Tweening.TweenSettingsExtensions.OnStart(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetLoops$1(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetRelative(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetEase$2(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$8(DG.Tweening.DOTween.To$11(function () {
                        return target.anchoredPosition;
                    }, function (x) {
                        target.anchoredPosition = x.$clone();
                    }, new pc.Vec2( 0, jumpPower ), duration / (Bridge.Int.mul(numJumps, 2))), DG.Tweening.AxisConstraint.Y, snapping), DG.Tweening.Ease.OutQuad)), Bridge.Int.mul(numJumps, 2), DG.Tweening.LoopType.Yoyo), function () {
                        startPosY = target.anchoredPosition.y;
                    });
                    DG.Tweening.TweenSettingsExtensions.SetEase$2(DG.Tweening.Sequence, DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Sequence, DG.Tweening.TweenSettingsExtensions.Join(DG.Tweening.TweenSettingsExtensions.Append(s, DG.Tweening.TweenSettingsExtensions.SetEase$2(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$8(DG.Tweening.DOTween.To$11(function () {
                        return target.anchoredPosition;
                    }, function (x) {
                        target.anchoredPosition = x.$clone();
                    }, new pc.Vec2( endValue.x, 0 ), duration), DG.Tweening.AxisConstraint.X, snapping), DG.Tweening.Ease.Linear)), yTween), target), DG.Tweening.DOTween.defaultEaseType);
                    DG.Tweening.TweenSettingsExtensions.OnUpdate(DG.Tweening.Sequence, s, function () {
                        if (!offsetYSet) {
                            offsetYSet = true;
                            offsetY = s.isRelative ? endValue.y : endValue.y - startPosY;
                        }
                        var pos = target.anchoredPosition.$clone();
                        pos.y += DG.Tweening.DOVirtual.EasedValue(0, offsetY, DG.Tweening.TweenExtensions.ElapsedDirectionalPercentage(s), DG.Tweening.Ease.OutQuad);
                        target.anchoredPosition = pos.$clone();
                    });
                    return s;
                },
                /*DG.Tweening.DOTweenModuleUI.DOJumpAnchorPos:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DONormalizedPos:static start.*/
                /**
                 * Tweens a ScrollRect's horizontal/verticalNormalizedPosition to the given value.
                 Also stores the ScrollRect as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.ScrollRect}    target      
                 * @param   {UnityEngine.Vector2}          endValue    The end value to reach
                 * @param   {number}                       duration    The duration of the tween
                 * @param   {boolean}                      snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Tweener}
                 */
                DONormalizedPos: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DONormalizedPos", this ); }

                    if (snapping === void 0) { snapping = false; }
                    return DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$9(DG.Tweening.DOTween.To$11(function () {
                        return new pc.Vec2( target.horizontalNormalizedPosition, target.verticalNormalizedPosition );
                    }, function (x) {
                        target.horizontalNormalizedPosition = x.x;
                        target.verticalNormalizedPosition = x.y;
                    }, endValue.$clone(), duration), snapping), target);
                },
                /*DG.Tweening.DOTweenModuleUI.DONormalizedPos:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOHorizontalNormalizedPos:static start.*/
                /**
                 * Tweens a ScrollRect's horizontalNormalizedPosition to the given value.
                 Also stores the ScrollRect as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.ScrollRect}    target      
                 * @param   {number}                       endValue    The end value to reach
                 * @param   {number}                       duration    The duration of the tween
                 * @param   {boolean}                      snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Tweener}
                 */
                DOHorizontalNormalizedPos: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOHorizontalNormalizedPos", this ); }

                    if (snapping === void 0) { snapping = false; }
                    return DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$2(DG.Tweening.DOTween.To$4(function () {
                        return target.horizontalNormalizedPosition;
                    }, function (x) {
                        target.horizontalNormalizedPosition = x;
                    }, endValue, duration), snapping), target);
                },
                /*DG.Tweening.DOTweenModuleUI.DOHorizontalNormalizedPos:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOVerticalNormalizedPos:static start.*/
                /**
                 * Tweens a ScrollRect's verticalNormalizedPosition to the given value.
                 Also stores the ScrollRect as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.ScrollRect}    target      
                 * @param   {number}                       endValue    The end value to reach
                 * @param   {number}                       duration    The duration of the tween
                 * @param   {boolean}                      snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Tweener}
                 */
                DOVerticalNormalizedPos: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOVerticalNormalizedPos", this ); }

                    if (snapping === void 0) { snapping = false; }
                    return DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$2(DG.Tweening.DOTween.To$4(function () {
                        return target.verticalNormalizedPosition;
                    }, function (x) {
                        target.verticalNormalizedPosition = x;
                    }, endValue, duration), snapping), target);
                },
                /*DG.Tweening.DOTweenModuleUI.DOVerticalNormalizedPos:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOValue:static start.*/
                /**
                 * Tweens a Slider's value to the given value.
                 Also stores the Slider as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Slider}             target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOValue: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOValue", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$4(function () {
                        return target.value;
                    }, function (x) {
                        target.value = x;
                    }, endValue, duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$2(t, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOValue:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOCounter:static start.*/
                /**
                 * Tweens a Text's text from one integer to another, with options for thousands separators
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Text}                 target                   
                 * @param   {number}                              fromValue                The value to start from
                 * @param   {number}                              endValue                 The end value to reach
                 * @param   {number}                              duration                 The duration of the tween
                 * @param   {boolean}                             addThousandsSeparator    If TRUE (default) also adds thousands separators
                 * @param   {System.Globalization.CultureInfo}    culture                  The {@link } to use (InvariantCulture if NULL)
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOCounter: function (target, fromValue, endValue, duration, addThousandsSeparator, culture) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOCounter", this ); }

                    if (addThousandsSeparator === void 0) { addThousandsSeparator = true; }
                    if (culture === void 0) { culture = null; }
                    var v = fromValue;
                    var cInfo = !addThousandsSeparator ? null : culture || System.Globalization.CultureInfo.invariantCulture;
                    var t = DG.Tweening.DOTween.To$2(function () {
                        return v;
                    }, function (x) {
                        v = x;
                        target.text = addThousandsSeparator ? System.Int32.format(v, "N0", cInfo) : Bridge.toString(v);
                    }, endValue, duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(System.Int32,System.Int32,DG.Tweening.Plugins.Options.NoOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOCounter:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOText:static start.*/
                /**
                 * Tweens a Text's text to the given value.
                 Also stores the Text as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Text}               target             
                 * @param   {string}                            endValue           The end string to tween to
                 * @param   {number}                            duration           The duration of the tween
                 * @param   {boolean}                           richTextEnabled    If TRUE (default), rich text will be interpreted correctly while animated,
                 otherwise all tags will be considered as normal text
                 * @param   {DG.Tweening.ScrambleMode}          scrambleMode       The type of scramble mode to use, if any
                 * @param   {string}                            scrambleChars      A string containing the characters to use for scrambling.
                 Use as many characters as possible (minimum 10) because DOTween uses a fast scramble mode which gives better results with more characters.
                 Leave it to NULL (default) to use default ones
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOText: function (target, endValue, duration, richTextEnabled, scrambleMode, scrambleChars) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOText", this ); }

                    if (richTextEnabled === void 0) { richTextEnabled = true; }
                    if (scrambleMode === void 0) { scrambleMode = 0; }
                    if (scrambleChars === void 0) { scrambleChars = null; }
                    if (endValue == null) {
                        if (DG.Tweening.Core.Debugger.logPriority > 0) {
                            DG.Tweening.Core.Debugger.LogWarning("You can't pass a NULL string to DOText: an empty string will be used instead to avoid errors");
                        }
                        endValue = "";
                    }
                    var t = DG.Tweening.DOTween.To$5(function () {
                        return target.text;
                    }, function (x) {
                        target.text = x;
                    }, endValue, duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$3(t, richTextEnabled, scrambleMode, scrambleChars), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOText:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOBlendableColor:static start.*/
                /**
                 * Tweens a Graphic's color to the given value,
                 in a way that allows other DOBlendableColor tweens to work together on the same target,
                 instead than fight each other as multiple DOColor would do.
                 Also stores the Graphic as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Graphic}    target      
                 * @param   {UnityEngine.Color}         endValue    The value to tween to
                 * @param   {number}                    duration    The duration of the tween
                 * @return  {DG.Tweening.Tweener}
                 */
                DOBlendableColor: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOBlendableColor", this ); }

                    var $t;
                    endValue = ($t = target.color, new pc.Color( endValue.r - $t.r, endValue.g - $t.g, endValue.b - $t.b, endValue.a - $t.a ));
                    var to = new pc.Color( 0, 0, 0, 0 );
                    return DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), DG.Tweening.Core.Extensions.Blendable(UnityEngine.Color, UnityEngine.Color, DG.Tweening.Plugins.Options.ColorOptions, DG.Tweening.DOTween.To$8(function () {
                        return to;
                    }, function (x) {
                        var $t1;
                        var diff = new pc.Color( x.r - to.r, x.g - to.g, x.b - to.b, x.a - to.a );
                        to = x.$clone();
                        target.color = ($t1 = target.color.$clone(), new pc.Color( $t1.r + diff.$clone().r, $t1.g + diff.$clone().g, $t1.b + diff.$clone().b, $t1.a + diff.$clone().a ));
                    }, endValue.$clone(), duration)), target);
                },
                /*DG.Tweening.DOTweenModuleUI.DOBlendableColor:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOBlendableColor$1:static start.*/
                /**
                 * Tweens a Image's color to the given value,
                 in a way that allows other DOBlendableColor tweens to work together on the same target,
                 instead than fight each other as multiple DOColor would do.
                 Also stores the Image as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Image}    target      
                 * @param   {UnityEngine.Color}       endValue    The value to tween to
                 * @param   {number}                  duration    The duration of the tween
                 * @return  {DG.Tweening.Tweener}
                 */
                DOBlendableColor$1: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOBlendableColor$1", this ); }

                    var $t;
                    endValue = ($t = target.color, new pc.Color( endValue.r - $t.r, endValue.g - $t.g, endValue.b - $t.b, endValue.a - $t.a ));
                    var to = new pc.Color( 0, 0, 0, 0 );
                    return DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), DG.Tweening.Core.Extensions.Blendable(UnityEngine.Color, UnityEngine.Color, DG.Tweening.Plugins.Options.ColorOptions, DG.Tweening.DOTween.To$8(function () {
                        return to;
                    }, function (x) {
                        var $t1;
                        var diff = new pc.Color( x.r - to.r, x.g - to.g, x.b - to.b, x.a - to.a );
                        to = x.$clone();
                        target.color = ($t1 = target.color.$clone(), new pc.Color( $t1.r + diff.$clone().r, $t1.g + diff.$clone().g, $t1.b + diff.$clone().b, $t1.a + diff.$clone().a ));
                    }, endValue.$clone(), duration)), target);
                },
                /*DG.Tweening.DOTweenModuleUI.DOBlendableColor$1:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOBlendableColor$2:static start.*/
                /**
                 * Tweens a Text's color BY the given value,
                 in a way that allows other DOBlendableColor tweens to work together on the same target,
                 instead than fight each other as multiple DOColor would do.
                 Also stores the Text as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.UI.Text}    target      
                 * @param   {UnityEngine.Color}      endValue    The value to tween to
                 * @param   {number}                 duration    The duration of the tween
                 * @return  {DG.Tweening.Tweener}
                 */
                DOBlendableColor$2: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOBlendableColor$2", this ); }

                    var $t;
                    endValue = ($t = target.color, new pc.Color( endValue.r - $t.r, endValue.g - $t.g, endValue.b - $t.b, endValue.a - $t.a ));
                    var to = new pc.Color( 0, 0, 0, 0 );
                    return DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), DG.Tweening.Core.Extensions.Blendable(UnityEngine.Color, UnityEngine.Color, DG.Tweening.Plugins.Options.ColorOptions, DG.Tweening.DOTween.To$8(function () {
                        return to;
                    }, function (x) {
                        var $t1;
                        var diff = new pc.Color( x.r - to.r, x.g - to.g, x.b - to.b, x.a - to.a );
                        to = x.$clone();
                        target.color = ($t1 = target.color.$clone(), new pc.Color( $t1.r + diff.$clone().r, $t1.g + diff.$clone().g, $t1.b + diff.$clone().b, $t1.a + diff.$clone().a ));
                    }, endValue.$clone(), duration)), target);
                },
                /*DG.Tweening.DOTweenModuleUI.DOBlendableColor$2:static end.*/

                /*DG.Tweening.DOTweenModuleUI.DOShapeCircle:static start.*/
                /**
                 * Tweens a RectTransform's anchoredPosition so that it draws a circle around the given center.
                 Also stores the RectTransform as the tween's target so it can be used for filtered operations.<p />
                 IMPORTANT: SetFrom(value) requires a {@link } instead of a float, where the X property represents the "from degrees value"
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI
                 * @memberof DG.Tweening.DOTweenModuleUI
                 * @param   {UnityEngine.RectTransform}         target             
                 * @param   {UnityEngine.Vector2}               center             Circle-center/pivot around which to rotate (in UI anchoredPosition coordinates)
                 * @param   {number}                            endValueDegrees    The end value degrees to reach (to rotate counter-clockwise pass a negative value)
                 * @param   {number}                            duration           The duration of the tween
                 * @param   {boolean}                           relativeCenter     If TRUE the {@link } coordinates will be considered as relative to the target's current anchoredPosition
                 * @param   {boolean}                           snapping           If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOShapeCircle: function (target, center, endValueDegrees, duration, relativeCenter, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI#DOShapeCircle", this ); }

                    if (relativeCenter === void 0) { relativeCenter = false; }
                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To(UnityEngine.Vector2, UnityEngine.Vector2, DG.Tweening.Plugins.CircleOptions, DG.Tweening.Plugins.CirclePlugin.Get(), function () {
                        return target.anchoredPosition;
                    }, function (x) {
                        target.anchoredPosition = x.$clone();
                    }, center.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$7(t, endValueDegrees, relativeCenter, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUI.DOShapeCircle:static end.*/


            }
        }
    });
    /*DG.Tweening.DOTweenModuleUI end.*/

    /*DG.Tweening.DOTweenModuleUI+Utils start.*/
    Bridge.define("DG.Tweening.DOTweenModuleUI.Utils", {
        $kind: 1002,
        statics: {
            methods: {
                /*DG.Tweening.DOTweenModuleUI+Utils.SwitchToRectTransform:static start.*/
                /**
                 * Converts the anchoredPosition of the first RectTransform to the second RectTransform,
                 taking into consideration offset, anchors and pivot, and returns the new anchoredPosition
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUI.Utils
                 * @memberof DG.Tweening.DOTweenModuleUI.Utils
                 * @param   {UnityEngine.RectTransform}    from    
                 * @param   {UnityEngine.RectTransform}    to
                 * @return  {UnityEngine.Vector2}
                 */
                SwitchToRectTransform: function (from, to) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUI.Utils#SwitchToRectTransform", this ); }

                    var localPoint = { v : new UnityEngine.Vector2() };
                    var fromPivotDerivedOffset = new pc.Vec2( from.rect.width * 0.5 + from.rect.xMin, from.rect.height * 0.5 + from.rect.yMin );
                    var screenP = UnityEngine.RectTransformUtility.WorldToScreenPoint(null, from.position);
                    screenP = screenP.$clone().add( fromPivotDerivedOffset.$clone() );
                    UnityEngine.RectTransformUtility.ScreenPointToLocalPointInRectangle(to, screenP, null, localPoint);
                    var pivotDerivedOffset = new pc.Vec2( to.rect.width * 0.5 + to.rect.xMin, to.rect.height * 0.5 + to.rect.yMin );
                    return to.anchoredPosition.$clone().add( localPoint.v ).sub( pivotDerivedOffset );
                },
                /*DG.Tweening.DOTweenModuleUI+Utils.SwitchToRectTransform:static end.*/


            }
        }
    });
    /*DG.Tweening.DOTweenModuleUI+Utils end.*/

    /*DG.Tweening.DOTweenModuleUnityVersion start.*/
    /**
     * Shortcuts/functions that are not strictly related to specific Modules
     but are available only on some Unity versions
     *
     * @static
     * @abstract
     * @public
     * @class DG.Tweening.DOTweenModuleUnityVersion
     */
    Bridge.define("DG.Tweening.DOTweenModuleUnityVersion", {
        statics: {
            methods: {
                /*DG.Tweening.DOTweenModuleUnityVersion.DOGradientColor:static start.*/
                /**
                 * Tweens a Material's color using the given gradient
                 (NOTE 1: only uses the colors of the gradient, not the alphas - NOTE 2: creates a Sequence, not a Tweener).
                 Also stores the image as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUnityVersion
                 * @memberof DG.Tweening.DOTweenModuleUnityVersion
                 * @param   {UnityEngine.Material}    target      
                 * @param   {pc.ColorGradient}        gradient    The gradient to use
                 * @param   {number}                  duration    The duration of the tween
                 * @return  {DG.Tweening.Sequence}
                 */
                DOGradientColor: function (target, gradient, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUnityVersion#DOGradientColor", this ); }

                    var s = DG.Tweening.DOTween.Sequence();
                    var colors = gradient.colorKeys;
                    var len = colors.length;
                    for (var i = 0; i < len; i = (i + 1) | 0) {
                        var c = colors[i];
                        if (i === 0 && c.time <= 0) {
                            target.color = c.color.$clone();
                            continue;
                        }
                        var colorDuration = i === ((len - 1) | 0) ? duration - DG.Tweening.TweenExtensions.Duration(s, false) : duration * (i === 0 ? c.time : c.time - colors[((i - 1) | 0)].time);
                        DG.Tweening.TweenSettingsExtensions.Append(s, DG.Tweening.TweenSettingsExtensions.SetEase$2(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), DG.Tweening.ShortcutExtensions.DOColor$3(target, c.color.$clone(), colorDuration), DG.Tweening.Ease.Linear));
                    }
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Sequence, s, target);
                    return s;
                },
                /*DG.Tweening.DOTweenModuleUnityVersion.DOGradientColor:static end.*/

                /*DG.Tweening.DOTweenModuleUnityVersion.DOGradientColor$1:static start.*/
                /**
                 * Tweens a Material's named color property using the given gradient
                 (NOTE 1: only uses the colors of the gradient, not the alphas - NOTE 2: creates a Sequence, not a Tweener).
                 Also stores the image as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUnityVersion
                 * @memberof DG.Tweening.DOTweenModuleUnityVersion
                 * @param   {UnityEngine.Material}    target      
                 * @param   {pc.ColorGradient}        gradient    The gradient to use
                 * @param   {string}                  property    The name of the material property to tween (like _Tint or _SpecColor)
                 * @param   {number}                  duration    The duration of the tween
                 * @return  {DG.Tweening.Sequence}
                 */
                DOGradientColor$1: function (target, gradient, property, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUnityVersion#DOGradientColor$1", this ); }

                    var s = DG.Tweening.DOTween.Sequence();
                    var colors = gradient.colorKeys;
                    var len = colors.length;
                    for (var i = 0; i < len; i = (i + 1) | 0) {
                        var c = colors[i];
                        if (i === 0 && c.time <= 0) {
                            target.SetColor$1(property, c.color);
                            continue;
                        }
                        var colorDuration = i === ((len - 1) | 0) ? duration - DG.Tweening.TweenExtensions.Duration(s, false) : duration * (i === 0 ? c.time : c.time - colors[((i - 1) | 0)].time);
                        DG.Tweening.TweenSettingsExtensions.Append(s, DG.Tweening.TweenSettingsExtensions.SetEase$2(DG.Tweening.Core.TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions), DG.Tweening.ShortcutExtensions.DOColor$4(target, c.color.$clone(), property, colorDuration), DG.Tweening.Ease.Linear));
                    }
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Sequence, s, target);
                    return s;
                },
                /*DG.Tweening.DOTweenModuleUnityVersion.DOGradientColor$1:static end.*/

                /*DG.Tweening.DOTweenModuleUnityVersion.WaitForCompletion:static start.*/
                /**
                 * Returns a {@link } that waits until the tween is killed or complete.
                 It can be used inside a coroutine as a yield.
                 <p>Example usage:</p><pre><code>yield return myTween.WaitForCompletion(true);</code></pre>
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUnityVersion
                 * @memberof DG.Tweening.DOTweenModuleUnityVersion
                 * @param   {DG.Tweening.Tween}                     t                               
                 * @param   {boolean}                               returnCustomYieldInstruction
                 * @return  {UnityEngine.CustomYieldInstruction}
                 */
                WaitForCompletion: function (t, returnCustomYieldInstruction) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUnityVersion#WaitForCompletion", this ); }

                    if (!t.active) {
                        if (DG.Tweening.Core.Debugger.logPriority > 0) {
                            DG.Tweening.Core.Debugger.LogInvalidTween(t);
                        }
                        return null;
                    }
                    return new DG.Tweening.DOTweenCYInstruction.WaitForCompletion(t);
                },
                /*DG.Tweening.DOTweenModuleUnityVersion.WaitForCompletion:static end.*/

                /*DG.Tweening.DOTweenModuleUnityVersion.WaitForRewind:static start.*/
                /**
                 * Returns a {@link } that waits until the tween is killed or rewinded.
                 It can be used inside a coroutine as a yield.
                 <p>Example usage:</p><pre><code>yield return myTween.WaitForRewind();</code></pre>
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUnityVersion
                 * @memberof DG.Tweening.DOTweenModuleUnityVersion
                 * @param   {DG.Tweening.Tween}                     t                               
                 * @param   {boolean}                               returnCustomYieldInstruction
                 * @return  {UnityEngine.CustomYieldInstruction}
                 */
                WaitForRewind: function (t, returnCustomYieldInstruction) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUnityVersion#WaitForRewind", this ); }

                    if (!t.active) {
                        if (DG.Tweening.Core.Debugger.logPriority > 0) {
                            DG.Tweening.Core.Debugger.LogInvalidTween(t);
                        }
                        return null;
                    }
                    return new DG.Tweening.DOTweenCYInstruction.WaitForRewind(t);
                },
                /*DG.Tweening.DOTweenModuleUnityVersion.WaitForRewind:static end.*/

                /*DG.Tweening.DOTweenModuleUnityVersion.WaitForKill:static start.*/
                /**
                 * Returns a {@link } that waits until the tween is killed.
                 It can be used inside a coroutine as a yield.
                 <p>Example usage:</p><pre><code>yield return myTween.WaitForKill();</code></pre>
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUnityVersion
                 * @memberof DG.Tweening.DOTweenModuleUnityVersion
                 * @param   {DG.Tweening.Tween}                     t                               
                 * @param   {boolean}                               returnCustomYieldInstruction
                 * @return  {UnityEngine.CustomYieldInstruction}
                 */
                WaitForKill: function (t, returnCustomYieldInstruction) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUnityVersion#WaitForKill", this ); }

                    if (!t.active) {
                        if (DG.Tweening.Core.Debugger.logPriority > 0) {
                            DG.Tweening.Core.Debugger.LogInvalidTween(t);
                        }
                        return null;
                    }
                    return new DG.Tweening.DOTweenCYInstruction.WaitForKill(t);
                },
                /*DG.Tweening.DOTweenModuleUnityVersion.WaitForKill:static end.*/

                /*DG.Tweening.DOTweenModuleUnityVersion.WaitForElapsedLoops:static start.*/
                /**
                 * Returns a {@link } that waits until the tween is killed or has gone through the given amount of loops.
                 It can be used inside a coroutine as a yield.
                 <p>Example usage:</p><pre><code>yield return myTween.WaitForElapsedLoops(2);</code></pre>
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUnityVersion
                 * @memberof DG.Tweening.DOTweenModuleUnityVersion
                 * @param   {DG.Tweening.Tween}                     t                               
                 * @param   {number}                                elapsedLoops                    Elapsed loops to wait for
                 * @param   {boolean}                               returnCustomYieldInstruction
                 * @return  {UnityEngine.CustomYieldInstruction}
                 */
                WaitForElapsedLoops: function (t, elapsedLoops, returnCustomYieldInstruction) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUnityVersion#WaitForElapsedLoops", this ); }

                    if (!t.active) {
                        if (DG.Tweening.Core.Debugger.logPriority > 0) {
                            DG.Tweening.Core.Debugger.LogInvalidTween(t);
                        }
                        return null;
                    }
                    return new DG.Tweening.DOTweenCYInstruction.WaitForElapsedLoops(t, elapsedLoops);
                },
                /*DG.Tweening.DOTweenModuleUnityVersion.WaitForElapsedLoops:static end.*/

                /*DG.Tweening.DOTweenModuleUnityVersion.WaitForPosition:static start.*/
                /**
                 * Returns a {@link } that waits until the tween is killed
                 or has reached the given time position (loops included, delays excluded).
                 It can be used inside a coroutine as a yield.
                 <p>Example usage:</p><pre><code>yield return myTween.WaitForPosition(2.5f);</code></pre>
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUnityVersion
                 * @memberof DG.Tweening.DOTweenModuleUnityVersion
                 * @param   {DG.Tweening.Tween}                     t                               
                 * @param   {number}                                position                        Position (loops included, delays excluded) to wait for
                 * @param   {boolean}                               returnCustomYieldInstruction
                 * @return  {UnityEngine.CustomYieldInstruction}
                 */
                WaitForPosition: function (t, position, returnCustomYieldInstruction) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUnityVersion#WaitForPosition", this ); }

                    if (!t.active) {
                        if (DG.Tweening.Core.Debugger.logPriority > 0) {
                            DG.Tweening.Core.Debugger.LogInvalidTween(t);
                        }
                        return null;
                    }
                    return new DG.Tweening.DOTweenCYInstruction.WaitForPosition(t, position);
                },
                /*DG.Tweening.DOTweenModuleUnityVersion.WaitForPosition:static end.*/

                /*DG.Tweening.DOTweenModuleUnityVersion.WaitForStart:static start.*/
                /**
                 * Returns a {@link } that waits until the tween is killed or started
                 (meaning when the tween is set in a playing state the first time, after any eventual delay).
                 It can be used inside a coroutine as a yield.
                 <p>Example usage:</p><pre><code>yield return myTween.WaitForStart();</code></pre>
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUnityVersion
                 * @memberof DG.Tweening.DOTweenModuleUnityVersion
                 * @param   {DG.Tweening.Tween}                     t                               
                 * @param   {boolean}                               returnCustomYieldInstruction
                 * @return  {UnityEngine.CustomYieldInstruction}
                 */
                WaitForStart: function (t, returnCustomYieldInstruction) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUnityVersion#WaitForStart", this ); }

                    if (!t.active) {
                        if (DG.Tweening.Core.Debugger.logPriority > 0) {
                            DG.Tweening.Core.Debugger.LogInvalidTween(t);
                        }
                        return null;
                    }
                    return new DG.Tweening.DOTweenCYInstruction.WaitForStart(t);
                },
                /*DG.Tweening.DOTweenModuleUnityVersion.WaitForStart:static end.*/

                /*DG.Tweening.DOTweenModuleUnityVersion.DOOffset:static start.*/
                /**
                 * Tweens a Material's named texture offset property with the given ID to the given value.
                 Also stores the material as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUnityVersion
                 * @memberof DG.Tweening.DOTweenModuleUnityVersion
                 * @param   {UnityEngine.Material}              target        
                 * @param   {UnityEngine.Vector2}               endValue      The end value to reach
                 * @param   {number}                            propertyID    The ID of the material property to tween (also called nameID in Unity's manual)
                 * @param   {number}                            duration      The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOOffset: function (target, endValue, propertyID, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUnityVersion#DOOffset", this ); }

                    if (!target.HasProperty(propertyID)) {
                        if (DG.Tweening.Core.Debugger.logPriority > 0) {
                            DG.Tweening.Core.Debugger.LogMissingMaterialProperty(propertyID);
                        }
                        return null;
                    }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.GetTextureOffset(propertyID);
                    }, function (x) {
                        target.SetTextureOffset(propertyID, x);
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUnityVersion.DOOffset:static end.*/

                /*DG.Tweening.DOTweenModuleUnityVersion.DOTiling:static start.*/
                /**
                 * Tweens a Material's named texture scale property with the given ID to the given value.
                 Also stores the material as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUnityVersion
                 * @memberof DG.Tweening.DOTweenModuleUnityVersion
                 * @param   {UnityEngine.Material}              target        
                 * @param   {UnityEngine.Vector2}               endValue      The end value to reach
                 * @param   {number}                            propertyID    The ID of the material property to tween (also called nameID in Unity's manual)
                 * @param   {number}                            duration      The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOTiling: function (target, endValue, propertyID, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUnityVersion#DOTiling", this ); }

                    if (!target.HasProperty(propertyID)) {
                        if (DG.Tweening.Core.Debugger.logPriority > 0) {
                            DG.Tweening.Core.Debugger.LogMissingMaterialProperty(propertyID);
                        }
                        return null;
                    }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.GetTextureScale(propertyID);
                    }, function (x) {
                        target.SetTextureScale(propertyID, x);
                    }, endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUnityVersion.DOTiling:static end.*/


            }
        }
    });
    /*DG.Tweening.DOTweenModuleUnityVersion end.*/

    /*DG.Tweening.DOTweenModuleUtils start.*/
    /**
     * Utility functions that deal with available Modules.
     Modules defines:
     - DOTAUDIO
     - DOTPHYSICS
     - DOTPHYSICS2D
     - DOTSPRITE
     - DOTUI
     Extra defines set and used for implementation of external assets:
     - DOTWEEN_TMP ► TextMesh Pro
     - DOTWEEN_TK2D ► 2D Toolkit
     *
     * @static
     * @abstract
     * @public
     * @class DG.Tweening.DOTweenModuleUtils
     */
    Bridge.define("DG.Tweening.DOTweenModuleUtils", {
        statics: {
            fields: {
                _initialized: false
            },
            methods: {
                /*DG.Tweening.DOTweenModuleUtils.Init:static start.*/
                /**
                 * Called via Reflection by DOTweenComponent on Awake
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModuleUtils
                 * @memberof DG.Tweening.DOTweenModuleUtils
                 * @return  {void}
                 */
                Init: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUtils#Init", this ); }

                    if (DG.Tweening.DOTweenModuleUtils._initialized) {
                        return;
                    }

                    DG.Tweening.DOTweenModuleUtils._initialized = true;
                    DG.Tweening.Core.DOTweenExternalCommand.addSetOrientationOnPath(DG.Tweening.DOTweenModuleUtils.Physics.SetOrientationOnPath);

                },
                /*DG.Tweening.DOTweenModuleUtils.Init:static end.*/

                /*DG.Tweening.DOTweenModuleUtils.Preserver:static start.*/
                Preserver: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUtils#Preserver", this ); }

                    var loadedAssemblies = System.AppDomain.getAssemblies();
                    var mi = Bridge.Reflection.getMembers(UnityEngine.MonoBehaviour, 8, 284, "Stub");
                },
                /*DG.Tweening.DOTweenModuleUtils.Preserver:static end.*/


            }
        }
    });
    /*DG.Tweening.DOTweenModuleUtils end.*/

    /*DG.Tweening.DOTweenModuleUtils+Physics start.*/
    Bridge.define("DG.Tweening.DOTweenModuleUtils.Physics", {
        $kind: 1002,
        statics: {
            methods: {
                /*DG.Tweening.DOTweenModuleUtils+Physics.SetOrientationOnPath:static start.*/
                SetOrientationOnPath: function (options, t, newRot, trans) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUtils.Physics#SetOrientationOnPath", this ); }

                    trans.rotation = newRot.$clone();
                },
                /*DG.Tweening.DOTweenModuleUtils+Physics.SetOrientationOnPath:static end.*/

                /*DG.Tweening.DOTweenModuleUtils+Physics.HasRigidbody2D:static start.*/
                HasRigidbody2D: function (target) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUtils.Physics#HasRigidbody2D", this ); }

                    return false;
                },
                /*DG.Tweening.DOTweenModuleUtils+Physics.HasRigidbody2D:static end.*/

                /*DG.Tweening.DOTweenModuleUtils+Physics.HasRigidbody:static start.*/
                HasRigidbody: function (target) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUtils.Physics#HasRigidbody", this ); }

                    return false;
                },
                /*DG.Tweening.DOTweenModuleUtils+Physics.HasRigidbody:static end.*/

                /*DG.Tweening.DOTweenModuleUtils+Physics.CreateDOTweenPathTween:static start.*/
                CreateDOTweenPathTween: function (target, tweenRigidbody, isLocal, path, duration, pathMode) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModuleUtils.Physics#CreateDOTweenPathTween", this ); }

                    var t = null;
                    var rBodyFoundAndTweened = false;
                    if (!rBodyFoundAndTweened) {
                        t = isLocal ? DG.Tweening.ShortcutExtensions.DOLocalPath(target.transform, path, duration, pathMode) : DG.Tweening.ShortcutExtensions.DOPath(target.transform, path, duration, pathMode);
                    }
                    return t;
                },
                /*DG.Tweening.DOTweenModuleUtils+Physics.CreateDOTweenPathTween:static end.*/


            }
        }
    });
    /*DG.Tweening.DOTweenModuleUtils+Physics end.*/

    /*DG.Tweening.DOTweenProShortcuts start.*/
    Bridge.define("DG.Tweening.DOTweenProShortcuts", {
        statics: {
            ctors: {
                ctor: function () {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenProShortcuts#ctor", this ); }

                    // Create stub instances of custom plugins, in order to allow IL2CPP to understand they must be included in the build
                    var stub = new DG.Tweening.Plugins.SpiralPlugin();
                }
            },
            methods: {
                /*DG.Tweening.DOTweenProShortcuts.DOSpiral:static start.*/
                /**
                 * Tweens a Transform's localPosition in a spiral shape.
                 Also stores the transform as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenProShortcuts
                 * @memberof DG.Tweening.DOTweenProShortcuts
                 * @param   {UnityEngine.Transform}     target       
                 * @param   {number}                    duration     The duration of the tween
                 * @param   {?UnityEngine.Vector3}      axis         The axis around which the spiral will rotate
                 * @param   {DG.Tweening.SpiralMode}    mode         The type of spiral movement
                 * @param   {number}                    speed        Speed of the rotations
                 * @param   {number}                    frequency    Frequency of the rotation. Lower values lead to wider spirals
                 * @param   {number}                    depth        Indicates how much the tween should move along the spiral's axis
                 * @param   {boolean}                   snapping     If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Tweener}
                 */
                DOSpiral: function (target, duration, axis, mode, speed, frequency, depth, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenProShortcuts#DOSpiral", this ); }

                    if (axis === void 0) { axis = null; }
                    if (mode === void 0) { mode = 0; }
                    if (speed === void 0) { speed = 1.0; }
                    if (frequency === void 0) { frequency = 10.0; }
                    if (depth === void 0) { depth = 0.0; }
                    if (snapping === void 0) { snapping = false; }
                    if (UnityEngine.Mathf.Approximately(speed, 0)) {
                        speed = 1;
                    }
                    if (pc.Vec3.equals( axis, null ) || pc.Vec3.equals( axis, pc.Vec3.ZERO.clone() )) {
                        axis = new pc.Vec3( 0, 0, 1 );
                    }

                    var t = DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector3,UnityEngine.Vector3,DG.Tweening.Plugins.SpiralOptions), DG.Tweening.DOTween.To(UnityEngine.Vector3, UnityEngine.Vector3, DG.Tweening.Plugins.SpiralOptions, DG.Tweening.Plugins.SpiralPlugin.Get(), function () {
                        return target.localPosition;
                    }, function (x) {
                        target.localPosition = x.$clone();
                    }, System.Nullable.getValue(axis), duration), target);

                    t.plugOptions.mode = mode;
                    t.plugOptions.speed = speed;
                    t.plugOptions.frequency = frequency;
                    t.plugOptions.depth = depth;
                    t.plugOptions.snapping = snapping;
                    return t;
                },
                /*DG.Tweening.DOTweenProShortcuts.DOSpiral:static end.*/


            }
        }
    });
    /*DG.Tweening.DOTweenProShortcuts end.*/

    /*FightController start.*/
    Bridge.define("FightController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            attackSound: null,
            spawnPrefab: null,
            poolParent: null,
            pool: null
        },
        props: {
            Pool: {
                get: function () {
if ( TRACE ) { TRACE( "FightController#Pool#get", this ); }

                    return this.pool;
                }
            }
        },
        methods: {
            /*FightController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "FightController#Awake", this ); }

                this.pool = new (System.Collections.Generic.Queue$1(UnityEngine.GameObject)).ctor();
            },
            /*FightController.Awake end.*/

            /*FightController.Action start.*/
            Action: function (position, rotation) {
if ( TRACE ) { TRACE( "FightController#Action", this ); }

                GameController.Ins.Click();
                this.Spawn(position, rotation);
            },
            /*FightController.Action end.*/

            /*FightController.Spawn start.*/
            Spawn: function (position, rotation) {
if ( TRACE ) { TRACE( "FightController#Spawn", this ); }

                var b = this.GetFreeSpawn();
                b.transform.SetPositionAndRotation(UnityEngine.Vector3.FromVector2(position), rotation);
                b.SetActive(true);

                AudioController.Ins.PlaySFX(this.attackSound);
            },
            /*FightController.Spawn end.*/

            /*FightController.GetFreeSpawn start.*/
            GetFreeSpawn: function () {
if ( TRACE ) { TRACE( "FightController#GetFreeSpawn", this ); }

                if (this.pool.Count > 0) {
                    return this.pool.Dequeue();
                }
                return this.CreateNewSpawn();
            },
            /*FightController.GetFreeSpawn end.*/

            /*FightController.CreateNewSpawn start.*/
            CreateNewSpawn: function () {
if ( TRACE ) { TRACE( "FightController#CreateNewSpawn", this ); }

                return UnityEngine.Object.Instantiate(UnityEngine.GameObject, this.spawnPrefab, this.poolParent);
            },
            /*FightController.CreateNewSpawn end.*/


        }
    });
    /*FightController end.*/

    /*GameController start.*/
    Bridge.define("GameController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Ins: null
            }
        },
        fields: {
            startScene: null,
            clickSound: null,
            startButton: null,
            tut: null,
            endScene: null,
            isEnd: false,
            luna: null,
            clicksToEndCard: 0,
            clicks: 0,
            player: null,
            scoreText: null,
            score: 0,
            OnStart: null,
            OnClick: null,
            OnGameOver: null
        },
        props: {
            P: {
                get: function () {
if ( TRACE ) { TRACE( "GameController#P#get", this ); }

                    return this.player;
                }
            }
        },
        methods: {
            /*GameController.CreateIns start.*/
            CreateIns: function () {
if ( TRACE ) { TRACE( "GameController#CreateIns", this ); }

                if (UnityEngine.Object.op_Implicit(GameController.Ins) && UnityEngine.MonoBehaviour.op_Inequality(GameController.Ins, this)) {
                    UnityEngine.MonoBehaviour.Destroy(this.gameObject);
                    return;
                }
                GameController.Ins = this;
                UnityEngine.Object.DontDestroyOnLoad(this.gameObject);
            },
            /*GameController.CreateIns end.*/

            /*GameController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "GameController#Awake", this ); }

                this.CreateIns();
                this.startButton.onClick.AddListener(Bridge.fn.cacheBind(this, this.StartGame));
            },
            /*GameController.Awake end.*/

            /*GameController.StartGame start.*/
            StartGame: function () {
if ( TRACE ) { TRACE( "GameController#StartGame", this ); }

                this.startScene.SetActive(false);
                this.tut.SetActive(true);
                AudioController.Ins.PlaySFX(this.clickSound);
                !Bridge.staticEquals(this.OnStart, null) ? this.OnStart() : null;
            },
            /*GameController.StartGame end.*/

            /*GameController.GameOver start.*/
            GameOver: function () {
if ( TRACE ) { TRACE( "GameController#GameOver", this ); }

                if (this.isEnd) {
                    return;
                }
                this.isEnd = true;
                this.startScene.SetActive(false);
                if (UnityEngine.Object.op_Implicit(this.tut)) {
                    this.tut.SetActive(false);
                }
                this.scoreText.gameObject.SetActive(false);
                this.endScene.SetActive(true);
                !Bridge.staticEquals(this.OnGameOver, null) ? this.OnGameOver() : null;
            },
            /*GameController.GameOver end.*/

            /*GameController.Click start.*/
            Click: function () {
if ( TRACE ) { TRACE( "GameController#Click", this ); }

                if (UnityEngine.Object.op_Implicit(this.tut)) {
                    UnityEngine.MonoBehaviour.Destroy(this.tut);
                    this.scoreText.gameObject.SetActive(true);
                }
                !Bridge.staticEquals(this.OnClick, null) ? this.OnClick() : null;
                if (this.clicksToEndCard > 0 && ((this.clicks = (this.clicks + 1) | 0)) >= this.clicksToEndCard) {
                    this.luna.ShowEndCard();
                }
            },
            /*GameController.Click end.*/

            /*GameController.KillMonster start.*/
            KillMonster: function () {
if ( TRACE ) { TRACE( "GameController#KillMonster", this ); }

                this.score = (this.score + 1) | 0;
                this.scoreText.text = Bridge.toString(this.score);
            },
            /*GameController.KillMonster end.*/


        }
    });
    /*GameController end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*LayoutController start.*/
    Bridge.define("LayoutController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            cam: null,
            christmasFrame: null,
            hud: null,
            volcanoLift: 0,
            icicleOffset: null,
            gameplay: null,
            snowBackdrop: null,
            pitBackdrop: null,
            lastCanvasSize: null,
            lastStep: 0,
            oldRatio: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LayoutController#init", this ); }

                this.icicleOffset = new UnityEngine.Vector2();
                this.lastCanvasSize = new UnityEngine.Vector2();
                this.volcanoLift = 112.0;
                this.icicleOffset = new pc.Vec2( -45.0, 16.0 );
            }
        },
        methods: {
            /*LayoutController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "LayoutController#Start", this ); }

                if (UnityEngine.Object.op_Implicit(this.christmasFrame)) {
                    this.gameplay = this.christmasFrame.GetComponent(ChristmasGameplay);
                    this.snowBackdrop = Bridge.cast(this.gameplay.snow.transform, UnityEngine.RectTransform);
                    this.pitBackdrop = Bridge.cast(this.gameplay.pit.transform, UnityEngine.RectTransform);
                }
                this.Fit();
            },
            /*LayoutController.Start end.*/

            /*LayoutController.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "LayoutController#LateUpdate", this ); }

                this.Fit();
            },
            /*LayoutController.LateUpdate end.*/

            /*LayoutController.Fit start.*/
            Fit: function () {
if ( TRACE ) { TRACE( "LayoutController#Fit", this ); }

                if (UnityEngine.Object.op_Implicit(this.christmasFrame)) {
                    var parent = Bridge.cast(this.hud.parent, UnityEngine.RectTransform);
                    var size = parent.rect.size.$clone();
                    var step = this.gameplay.Current;
                    if (size.x <= 0.0 || size.y <= 0.0 || (pc.Vec2.equals( size, this.lastCanvasSize ) && step === this.lastStep)) {
                        return;
                    }
                    this.lastCanvasSize = size.$clone();
                    this.lastStep = step;
                    var landscape = size.x > size.y;
                    var scale = UnityEngine.Mathf.Min(size.x / 640.0, size.y / (landscape ? 720.0 : 1136.0));
                    this.hud.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( scale );
                    this.cam.orthographicSize = size.y / scale * this.christmasFrame.localScale.y * 0.5;
                    var offset = step === ChristmasGameplay.Step.Icicle ? this.icicleOffset.$clone() : pc.Vec2.ZERO.clone();
                    offset.y += (landscape ? 42.0 : 0.0) + (this.pitBackdrop.gameObject.activeSelf ? this.volcanoLift : 0.0);
                    this.christmasFrame.localPosition = new pc.Vec3().mul2( UnityEngine.Vector3.FromVector2(offset), this.christmasFrame.localScale );
                    this.snowBackdrop.anchoredPosition = new pc.Vec2( -offset.x, this.snowBackdrop.anchoredPosition.y );
                    var view = size.$clone().scale( 1.0 / ( scale ) );
                    // Leave room for the frame to rotate slightly during an impact.
                    var backdrop = new pc.Vec2( UnityEngine.Mathf.Max(1920.0, view.x + view.y * 0.05), UnityEngine.Mathf.Max(1136.0, view.y + view.x * 0.05 + 2.0 * Math.abs(this.christmasFrame.localPosition.y / this.christmasFrame.localScale.y)) );
                    this.snowBackdrop.sizeDelta = (this.pitBackdrop.sizeDelta = backdrop.$clone(), backdrop.$clone());
                    return;
                }
                var ratio = UnityEngine.Screen.width / UnityEngine.Screen.height;
                if (ratio === this.oldRatio) {
                    return;
                }
                this.oldRatio = ratio;
                var camPos = this.cam.transform.position.$clone();
                if (ratio > 1.0) {
                    this.cam.orthographicSize = 3.5;
                    camPos.y = -1.5;
                    this.cam.transform.position = camPos.$clone();
                } else {
                    this.cam.orthographicSize = 5.0;
                    camPos.y = 0.0;
                    this.cam.transform.position = camPos.$clone();
                }
            },
            /*LayoutController.Fit end.*/


        }
    });
    /*LayoutController end.*/

    /*LunaController start.*/
    Bridge.define("LunaController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            attackerSkin: 0,
            icicleSkin: 0,
            lavaSkin: 0,
            hammerSkin: 0,
            cardOne: 0,
            cardTwo: 0,
            cardThree: 0,
            BGM: null,
            UseTime: false,
            TimePlay: 0,
            LimitClick: false,
            MaxClick: 0,
            musicSource: null,
            CTA: null,
            endCard: null,
            clickCount: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LunaController#init", this ); }

                this.attackerSkin = SPSCharacter.Z1;
                this.icicleSkin = SPSCharacter.Z2;
                this.lavaSkin = SPSCharacter.Z5;
                this.hammerSkin = SPSCharacter.Z3;
                this.cardOne = SPSCharacter.Z6;
                this.cardTwo = SPSCharacter.Z7;
                this.cardThree = SPSCharacter.Z8;
                this.MaxClick = 5;
            }
        },
        methods: {
            /*LunaController.RegisterScreenPress start.*/
            RegisterScreenPress: function () {
if ( TRACE ) { TRACE( "LunaController#RegisterScreenPress", this ); }

                if (!this.LimitClick || this.endCard.activeSelf) {
                    return;
                }
                this.clickCount = (this.clickCount + 1) | 0;
                if (this.clickCount >= UnityEngine.Mathf.Max(1, this.MaxClick)) {
                    this.ShowEndCard();
                }
            },
            /*LunaController.RegisterScreenPress end.*/

            /*LunaController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "LunaController#Start", this ); }

                if (UnityEngine.Object.op_Implicit(this.musicSource)) {
                    this.musicSource.clip = this.BGM;
                    if (UnityEngine.Object.op_Implicit(this.BGM) && !this.musicSource.isPlaying) {
                        this.musicSource.Play();
                    }
                }
                this.CTA.ForEach(Bridge.fn.bind(this, function (b) {
                    b.onClick.AddListener(Bridge.fn.cacheBind(this, this.ClickCTA));
                }));
                this.StartCoroutine$1(this.EndGame());
            },
            /*LunaController.Start end.*/

            /*LunaController.ShowEndCard start.*/
            ShowEndCard: function () {
if ( TRACE ) { TRACE( "LunaController#ShowEndCard", this ); }

                this.endCard.SetActive(true);
            },
            /*LunaController.ShowEndCard end.*/

            /*LunaController.ClickCTA start.*/
            ClickCTA: function () {
if ( TRACE ) { TRACE( "LunaController#ClickCTA", this ); }

                Luna.Unity.Playable.InstallFullGame();
            },
            /*LunaController.ClickCTA end.*/

            /*LunaController.EndGame start.*/
            EndGame: function () {
if ( TRACE ) { TRACE( "LunaController#EndGame", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(this.TimePlay);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    Luna.Unity.LifeCycle.GameEnded();
                                        if (this.UseTime) {
                                            this.ShowEndCard();
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*LunaController.EndGame end.*/


        }
    });
    /*LunaController end.*/

    /*Piece start.*/
    Bridge.define("Piece", {
        $kind: 4,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "Piece#getDefaultValue", this ); }
 return new Piece(); }
            }
        },
        fields: {
            Joint: null,
            Rb: null
        },
        ctors: {
            ctor: function () {
if ( TRACE ) { TRACE( "Piece#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "Piece#getHashCode", this ); }

                var h = Bridge.addHash([1667590581, this.Joint, this.Rb]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "Piece#equals", this ); }

                if (!Bridge.is(o, Piece)) {
                    return false;
                }
                return Bridge.equals(this.Joint, o.Joint) && Bridge.equals(this.Rb, o.Rb);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "Piece#$clone", this ); }

                var s = to || new Piece();
                s.Joint = this.Joint;
                s.Rb = this.Rb;
                return s;
            }
        }
    });
    /*Piece end.*/

    /*ResetPointEffect start.*/
    Bridge.define("ResetPointEffect", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            render: null,
            trans: null,
            color: null,
            move: null
        },
        methods: {
            /*ResetPointEffect.OnEnable start.*/
            OnEnable: function () {
if ( TRACE ) { TRACE( "ResetPointEffect#OnEnable", this ); }

                this.trans.localPosition = UnityEngine.Vector3.FromVector2(new pc.Vec2( 0, 1 ));
                var c = this.render.color.$clone();
                c.a = 1;
                this.render.color = c.$clone();
                this.color.DORestart();
                this.move.DORestart();
            },
            /*ResetPointEffect.OnEnable end.*/


        }
    });
    /*ResetPointEffect end.*/

    /*ScreenPressListener start.*/
    Bridge.define("ScreenPressListener", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler],
        fields: {
            luna: null
        },
        alias: ["OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown"],
        methods: {
            /*ScreenPressListener.OnPointerDown start.*/
            OnPointerDown: function (eventData) {
if ( TRACE ) { TRACE( "ScreenPressListener#OnPointerDown", this ); }

                if (eventData.button === UnityEngine.EventSystems.PointerEventData.InputButton.Left) {
                    this.luna.RegisterScreenPress();
                }
            },
            /*ScreenPressListener.OnPointerDown end.*/


        }
    });
    /*ScreenPressListener end.*/

    /*SpawnMonster start.*/
    Bridge.define("SpawnMonster", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            world: null,
            spawnPos: null,
            monsterPrefabs: null,
            maxtimeSpawn: 0,
            mintimeSpawn: 0,
            spawnCoroutine: null
        },
        methods: {
            /*SpawnMonster.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "SpawnMonster#Start", this ); }

                GameController.Ins.OnStart = Bridge.fn.combine(GameController.Ins.OnStart, Bridge.fn.bind(this, function () {
                    this.ControlSpawn(true);
                }));
                GameController.Ins.OnGameOver = Bridge.fn.combine(GameController.Ins.OnGameOver, Bridge.fn.bind(this, function () {
                    this.ControlSpawn(false);
                }));
            },
            /*SpawnMonster.Start end.*/

            /*SpawnMonster.SetMinMax start.*/
            SetMinMax: function (min, max) {
if ( TRACE ) { TRACE( "SpawnMonster#SetMinMax", this ); }

                this.mintimeSpawn = UnityEngine.Mathf.Max(0.1, min);
                this.maxtimeSpawn = UnityEngine.Mathf.Max(min, max);
            },
            /*SpawnMonster.SetMinMax end.*/

            /*SpawnMonster.ControlSpawn start.*/
            ControlSpawn: function (isStart) {
if ( TRACE ) { TRACE( "SpawnMonster#ControlSpawn", this ); }

                if (isStart) {
                    if (this.spawnCoroutine == null) {
                        this.spawnCoroutine = this.StartCoroutine$1(this.SpawnLoop());
                    }
                } else {
                    if (this.spawnCoroutine == null) {
                        return;
                    }
                    this.StopCoroutine$2(this.spawnCoroutine);
                    this.spawnCoroutine = null;
                }
            },
            /*SpawnMonster.ControlSpawn end.*/

            /*SpawnMonster.SpawnLoop start.*/
            SpawnLoop: function () {
if ( TRACE ) { TRACE( "SpawnMonster#SpawnLoop", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.Spawn();
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( true ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(UnityEngine.Random.Range$1(this.mintimeSpawn, this.maxtimeSpawn));
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    this.Spawn();

                                        $step = 1;
                                        continue;
                                }
                                case 4: {

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*SpawnMonster.SpawnLoop end.*/

            /*SpawnMonster.Spawn start.*/
            Spawn: function () {
if ( TRACE ) { TRACE( "SpawnMonster#Spawn", this ); }

                var idx = UnityEngine.Random.Range(0, this.monsterPrefabs.Count);
                var monster = UnityEngine.Object.Instantiate(UnityEngine.GameObject, this.monsterPrefabs.getItem(idx), this.world);
                monster.transform.position = this.spawnPos.position.$clone();
            },
            /*SpawnMonster.Spawn end.*/


        }
    });
    /*SpawnMonster end.*/

    /*SPSAppearance start.*/
    Bridge.define("SPSAppearance", {
        statics: {
            fields: {
                YellowHatPixelWidth: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "SPSAppearance#init", this ); }

                    this.YellowHatPixelWidth = 55.0;
                }
            }
        },
        fields: {
            foreground: null,
            elfPortrait: null,
            santaPortrait: null,
            head: null,
            body: null,
            leftArm: null,
            rightArm: null,
            leftLeg: null,
            rightLeg: null,
            headInset: 0,
            santaClothing: null,
            elfClothing: null,
            beardAnchor: null,
            beardSize: null,
            brimAnchor: null,
            elfBrimOffsetX: 0,
            santaBrimDrop: 0,
            earBounds: null,
            detailRegions: null,
            raisedEyes: null,
            hasRaisedEyes: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "SPSAppearance#init", this ); }

                this.beardAnchor = new UnityEngine.Vector2();
                this.beardSize = new UnityEngine.Vector2();
                this.brimAnchor = new UnityEngine.Vector2();
                this.earBounds = new UnityEngine.Vector4();
                this.raisedEyes = new UnityEngine.Vector4();
            }
        },
        methods: {
            /*SPSAppearance.FitHat start.*/
            FitHat: function (portrait, hat, santa) {
if ( TRACE ) { TRACE( "SPSAppearance#FitHat", this ); }

                var pixels = this.head.rect.size.$clone();
                var area = portrait.rect.size.$clone();
                var portraitScale = UnityEngine.Mathf.Min(area.x / pixels.x, area.y / pixels.y);
                var scale = portraitScale / hat.parent.localScale.y;
                // Exclude the transparent margins and compensate for the accessory group's scale.
                var paintedColumns = santa ? 14.0 : 15.0;
                var texel = SPSAppearance.YellowHatPixelWidth * portraitScale * (this.head.pixelsPerUnit / 100.0) / (paintedColumns * hat.parent.localScale.x);
                var hatPixels = santa ? new pc.Vec2( 17, 13 ) : new pc.Vec2( 17, 14 );
                var brimBottom = santa ? new pc.Vec2( 9, 12 ) : new pc.Vec2( 11, 9 );
                hat.sizeDelta = hatPixels.$clone().scale( texel );
                var centre = (this.brimAnchor.$clone().sub( pixels.$clone().scale( 0.5 ) )).scale( scale ).sub( (brimBottom.$clone().sub( hatPixels.$clone().scale( 0.5 ) )).scale( texel ) );
                if (santa) {
                    centre.y += this.santaBrimDrop * scale;
                } else {
                    centre.x += this.elfBrimOffsetX * scale;
                }
                hat.anchoredPosition = new pc.Vec2( centre.x, -centre.y );
            },
            /*SPSAppearance.FitHat end.*/

            /*SPSAppearance.FitBeard start.*/
            FitBeard: function (portrait, beard) {
if ( TRACE ) { TRACE( "SPSAppearance#FitBeard", this ); }

                var pixels = this.head.rect.size.$clone();
                var area = portrait.rect.size.$clone();
                var scale = UnityEngine.Mathf.Min(area.x / pixels.x, area.y / pixels.y) / beard.parent.localScale.y;
                beard.sizeDelta = this.beardSize.$clone().scale( scale );
                beard.anchoredPosition = new pc.Vec2( this.beardAnchor.x - pixels.x * 0.5, pixels.y * 0.5 - this.beardAnchor.y - this.beardSize.y * 0.5 ).scale( scale );
            },
            /*SPSAppearance.FitBeard end.*/


        }
    });
    /*SPSAppearance end.*/

    /*SPSCharacter start.*/
    Bridge.define("SPSCharacter", {
        $kind: 6,
        statics: {
            fields: {
                Z1: 0,
                Z2: 1,
                Z3: 2,
                Z4: 3,
                Z5: 4,
                Z6: 5,
                Z7: 6,
                Z8: 7,
                Normal1: 8,
                Normal2: 9,
                Normal3: 10,
                Normal4: 11,
                Normal5: 12,
                Normal6: 13,
                Normal7: 14,
                Normal8: 15
            }
        }
    });
    /*SPSCharacter end.*/

    /*VFXController start.*/
    Bridge.define("VFXController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Ins: null
            }
        },
        fields: {
            pool: null,
            poolParent: null
        },
        methods: {
            /*VFXController.CreateIns start.*/
            CreateIns: function () {
if ( TRACE ) { TRACE( "VFXController#CreateIns", this ); }

                if (UnityEngine.Object.op_Implicit(VFXController.Ins) && UnityEngine.MonoBehaviour.op_Inequality(VFXController.Ins, this)) {
                    UnityEngine.MonoBehaviour.Destroy(this.gameObject);
                    return;
                }
                VFXController.Ins = this;
                UnityEngine.Object.DontDestroyOnLoad(this.gameObject);
            },
            /*VFXController.CreateIns end.*/

            /*VFXController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "VFXController#Awake", this ); }

                this.CreateIns();
                this.pool = new (System.Collections.Generic.Dictionary$2(UnityEngine.GameObject,System.Collections.Generic.Queue$1(UnityEngine.GameObject))).ctor();
            },
            /*VFXController.Awake end.*/

            /*VFXController.CreateNewVFX start.*/
            CreateNewVFX: function (prefab) {
if ( TRACE ) { TRACE( "VFXController#CreateNewVFX", this ); }

                var vfx = UnityEngine.Object.Instantiate(UnityEngine.GameObject, prefab);
                vfx.transform.SetParent(this.poolParent);
                return vfx;
            },
            /*VFXController.CreateNewVFX end.*/

            /*VFXController.GetFreeVFX start.*/
            GetFreeVFX: function (prefab) {
if ( TRACE ) { TRACE( "VFXController#GetFreeVFX", this ); }

                if (!this.pool.containsKey(prefab)) {
                    this.pool.add(prefab, new (System.Collections.Generic.Queue$1(UnityEngine.GameObject)).ctor());
                }

                if (this.pool.containsKey(prefab)) {
                    var q = this.pool.getItem(prefab);
                    if (q.Count > 0) {
                        return q.Dequeue();
                    }
                }
                return this.CreateNewVFX(prefab);
            },
            /*VFXController.GetFreeVFX end.*/

            /*VFXController.SpawnVFX start.*/
            SpawnVFX: function (position, prefab) {
if ( TRACE ) { TRACE( "VFXController#SpawnVFX", this ); }

                var vfx = this.GetFreeVFX(prefab);
                vfx.transform.position = UnityEngine.Vector3.FromVector2(position.$clone());
                vfx.transform.localScale = this.poolParent.transform.lossyScale.$clone();
                vfx.SetActive(true);
                this.StartCoroutine$1(this.ReturnToPool(prefab, vfx));
            },
            /*VFXController.SpawnVFX end.*/

            /*VFXController.ReturnToPool start.*/
            ReturnToPool: function (prefab, vfx) {
if ( TRACE ) { TRACE( "VFXController#ReturnToPool", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(4);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    vfx.SetActive(false);
                                        if (this.pool.containsKey(prefab)) {
                                            this.pool.getItem(prefab).Enqueue(vfx);
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*VFXController.ReturnToPool end.*/


        }
    });
    /*VFXController end.*/

    /*BlockController start.*/
    Bridge.define("BlockController", {
        inherits: [UnityEngine.MonoBehaviour,IDamageable],
        fields: {
            maxHP: 0,
            currentHP: 0,
            isBreak: false,
            numMonster: 0,
            hitSFX: null,
            breakVFX: null,
            breakSFX: null
        },
        alias: ["TakeDamage", "IDamageable$TakeDamage"],
        methods: {
            /*BlockController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "BlockController#Start", this ); }

                this.currentHP = this.maxHP;
                this.StartCoroutine$1(this.TakeDMGPerSec());
            },
            /*BlockController.Start end.*/

            /*BlockController.TakeDamage start.*/
            TakeDamage: function (amount) {
if ( TRACE ) { TRACE( "BlockController#TakeDamage", this ); }

                if (amount <= 0) {
                    return;
                }
                this.currentHP = (this.currentHP - amount) | 0;
                if (UnityEngine.Object.op_Implicit(this.hitSFX)) {
                    AudioController.Ins.PlaySFX(this.hitSFX);
                }
                if (this.currentHP <= 0) {
                    this.Break();
                }
            },
            /*BlockController.TakeDamage end.*/

            /*BlockController.TakeDMGPerSec start.*/
            TakeDMGPerSec: function () {
if ( TRACE ) { TRACE( "BlockController#TakeDMGPerSec", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if ( !this.isBreak ) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 3;
                                        continue;
                                }
                                case 1: {
                                    this.TakeDamage(this.numMonster);
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.5);
                                        $step = 2;
                                        return true;
                                }
                                case 2: {
                                    
                                        $step = 0;
                                        continue;
                                }
                                case 3: {

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*BlockController.TakeDMGPerSec end.*/

            /*BlockController.Break start.*/
            Break: function () {
if ( TRACE ) { TRACE( "BlockController#Break", this ); }

                this.isBreak = true;
                if (UnityEngine.Object.op_Implicit(this.breakVFX)) {
                    VFXController.Ins.SpawnVFX(UnityEngine.Vector2.FromVector3(this.transform.position), this.breakVFX);
                }
                if (UnityEngine.Object.op_Implicit(this.breakSFX)) {
                    AudioController.Ins.PlaySFX(this.breakSFX);
                }
                UnityEngine.MonoBehaviour.Destroy(this.gameObject);
            },
            /*BlockController.Break end.*/

            /*BlockController.OnCollisionEnter2D start.*/
            OnCollisionEnter2D: function (collision) {
if ( TRACE ) { TRACE( "BlockController#OnCollisionEnter2D", this ); }

                if (!collision.gameObject.CompareTag("Monster")) {
                    return;
                }
                this.numMonster = (this.numMonster + 1) | 0;
            },
            /*BlockController.OnCollisionEnter2D end.*/

            /*BlockController.OnCollisionExit2D start.*/
            OnCollisionExit2D: function (collision) {
if ( TRACE ) { TRACE( "BlockController#OnCollisionExit2D", this ); }

                if (!collision.gameObject.CompareTag("Monster")) {
                    return;
                }
                this.numMonster = (this.numMonster - 1) | 0;
            },
            /*BlockController.OnCollisionExit2D end.*/


        }
    });
    /*BlockController end.*/

    /*DropController start.*/
    Bridge.define("DropController", {
        inherits: [FightController],
        methods: {
            /*DropController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "DropController#Update", this ); }

                this.CheckInput();
            },
            /*DropController.Update end.*/

            /*DropController.CheckInput start.*/
            CheckInput: function () {
if ( TRACE ) { TRACE( "DropController#CheckInput", this ); }

                if (UnityEngine.Input.touchCount > 0 && UnityEngine.Input.GetTouch(0).phase === UnityEngine.TouchPhase.Began) {
                    if (UnityEngine.EventSystems.EventSystem.current.IsPointerOverGameObject$1(UnityEngine.Input.GetTouch(0).fingerId)) {
                        return;
                    }
                    var worldPos = UnityEngine.Camera.main.ScreenToWorldPoint(UnityEngine.Vector3.FromVector2(UnityEngine.Input.GetTouch(0).position));
                    this.Action(UnityEngine.Vector2.FromVector3(worldPos), pc.Quat.IDENTITY.clone());
                    return;
                }
                if (UnityEngine.Input.GetMouseButtonDown(0)) {
                    if (UnityEngine.EventSystems.EventSystem.current.IsPointerOverGameObject()) {
                        return;
                    }
                    var worldPos1 = UnityEngine.Camera.main.ScreenToWorldPoint(UnityEngine.Input.mousePosition);
                    this.Action(UnityEngine.Vector2.FromVector3(worldPos1), pc.Quat.IDENTITY.clone());
                }
            },
            /*DropController.CheckInput end.*/


        }
    });
    /*DropController end.*/

    /*MonsterController start.*/
    Bridge.define("MonsterController", {
        inherits: [UnityEngine.MonoBehaviour,IDamageable],
        fields: {
            maxHP: 0,
            currentHP: 0,
            pieces: null,
            deadSFX: null,
            maxForce: null,
            minForce: null,
            balance: null,
            isDead: false,
            speed: 0,
            body: null,
            leftHand: null,
            rightHand: null,
            leftLeg: null,
            rightLeg: null,
            jump: null,
            checkGround: null,
            pointPrefab: null
        },
        props: {
            IsDead: {
                get: function () {
if ( TRACE ) { TRACE( "MonsterController#IsDead#get", this ); }

                    return this.isDead;
                }
            }
        },
        alias: ["TakeDamage", "IDamageable$TakeDamage"],
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MonsterController#init", this ); }

                this.maxForce = new UnityEngine.Vector2();
                this.minForce = new UnityEngine.Vector2();
                this.maxForce = new pc.Vec2( 1000, 1000 );
                this.minForce = new pc.Vec2( 200, 200 );
            }
        },
        methods: {
            /*MonsterController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MonsterController#Start", this ); }

                this.currentHP = this.maxHP;
                this.StartCoroutine$1(this.Animation());
            },
            /*MonsterController.Start end.*/

            /*MonsterController.FixedUpdate start.*/
            FixedUpdate: function () {
if ( TRACE ) { TRACE( "MonsterController#FixedUpdate", this ); }

                this.Move();
            },
            /*MonsterController.FixedUpdate end.*/

            /*MonsterController.TakeDamage start.*/
            TakeDamage: function (amount) {
if ( TRACE ) { TRACE( "MonsterController#TakeDamage", this ); }

                this.currentHP = (this.currentHP - amount) | 0;
                if (this.currentHP <= 0) {
                    this.Dead();
                }
            },
            /*MonsterController.TakeDamage end.*/

            /*MonsterController.Dead start.*/
            Dead: function () {
if ( TRACE ) { TRACE( "MonsterController#Dead", this ); }

                var $t;
                if (this.isDead) {
                    return;
                }
                this.isDead = true;
                VFXController.Ins.SpawnVFX(UnityEngine.Vector2.FromVector3(this.body.transform.position), this.pointPrefab);
                this.jump.SetActive(false);
                this.balance.enabled = false;
                AudioController.Ins.PlaySFX(this.deadSFX);
                $t = Bridge.getEnumerator(this.pieces);
                try {
                    while ($t.moveNext()) {
                        var p = $t.Current.$clone();
                        var force = new pc.Vec2( UnityEngine.Random.Range$1(this.minForce.x, this.maxForce.x), UnityEngine.Random.Range$1(this.minForce.y, this.maxForce.y) );
                        if (UnityEngine.Object.op_Implicit(p.Joint)) {
                            p.Joint.enabled = false;
                        }
                        p.Rb.AddForce(force);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                GameController.Ins.KillMonster();
                this.StartCoroutine$1(this.Destroy$1());
            },
            /*MonsterController.Dead end.*/

            /*MonsterController.Destroy$1 start.*/
            Destroy$1: function () {
if ( TRACE ) { TRACE( "MonsterController#Destroy$1", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(5);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    UnityEngine.MonoBehaviour.Destroy(this.gameObject);

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*MonsterController.Destroy$1 end.*/

            /*MonsterController.Move start.*/
            Move: function () {
if ( TRACE ) { TRACE( "MonsterController#Move", this ); }

                if (this.isDead) {
                    return;
                }
                this.body.linearVelocity = new pc.Vec2( -this.speed, this.checkGround.OnGround ? this.speed / 2 : this.body.linearVelocity.y );
            },
            /*MonsterController.Move end.*/

            /*MonsterController.Animation start.*/
            Animation: function () {
if ( TRACE ) { TRACE( "MonsterController#Animation", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if ( !this.isDead ) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 1: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(0.5);
                                        $step = 2;
                                        return true;
                                }
                                case 2: {
                                    this.leftHand.useMotor = true;
                                        this.leftLeg.useMotor = true;
                                        this.rightHand.useMotor = false;
                                        this.rightLeg.useMotor = false;
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.5);
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    this.leftHand.useMotor = false;
                                        this.leftLeg.useMotor = false;
                                        this.rightHand.useMotor = true;
                                        this.rightLeg.useMotor = true;

                                        $step = 0;
                                        continue;
                                }
                                case 4: {

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*MonsterController.Animation end.*/


        },
        overloads: {
            "Destroy()": "Destroy$1"
        }
    });
    /*MonsterController end.*/

    /*PlayerController start.*/
    Bridge.define("PlayerController", {
        inherits: [UnityEngine.MonoBehaviour,IDamageable],
        fields: {
            pieces: null,
            head: null,
            deadSFX: null,
            maxForce: null,
            minForce: null,
            optionTut: null,
            attackTut: null,
            fight: null,
            clickSound: null,
            isDead: false
        },
        props: {
            Fight: {
                get: function () {
if ( TRACE ) { TRACE( "PlayerController#Fight#get", this ); }

                    return this.fight;
                }
            }
        },
        alias: ["TakeDamage", "IDamageable$TakeDamage"],
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PlayerController#init", this ); }

                this.maxForce = new UnityEngine.Vector2();
                this.minForce = new UnityEngine.Vector2();
                this.maxForce = new pc.Vec2( 100, 500 );
                this.minForce = new pc.Vec2( -50, 50 );
            }
        },
        methods: {
            /*PlayerController.TakeDamage start.*/
            TakeDamage: function (amount) {
if ( TRACE ) { TRACE( "PlayerController#TakeDamage", this ); }

                this.Dead();
                GameController.Ins.GameOver();
            },
            /*PlayerController.TakeDamage end.*/

            /*PlayerController.Dead start.*/
            Dead: function () {
if ( TRACE ) { TRACE( "PlayerController#Dead", this ); }

                var $t;
                if (this.isDead) {
                    return;
                }
                this.isDead = true;
                this.fight.enabled = false;
                AudioController.Ins.PlaySFX(this.deadSFX);
                $t = Bridge.getEnumerator(this.pieces);
                try {
                    while ($t.moveNext()) {
                        var p = $t.Current.$clone();
                        var force = new pc.Vec2( UnityEngine.Random.Range$1(this.minForce.x, this.maxForce.x), UnityEngine.Random.Range$1(this.minForce.y, this.maxForce.y) );
                        if (UnityEngine.Object.op_Implicit(p.Joint)) {
                            p.Joint.enabled = false;
                        }
                        p.Rb.AddForce(force);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.head.enabled = false;
            },
            /*PlayerController.Dead end.*/

            /*PlayerController.OnTriggerEnter2D start.*/
            OnTriggerEnter2D: function (collision) {
if ( TRACE ) { TRACE( "PlayerController#OnTriggerEnter2D", this ); }

                if (!collision.gameObject.CompareTag("Monster")) {
                    return;
                }
                var monster = { };
                collision.transform.parent.TryGetComponent$1(MonsterController, monster);
                if (!UnityEngine.Object.op_Implicit(monster.v) || monster.v.IsDead) {
                    return;
                }
                this.Dead();
                GameController.Ins.GameOver();
            },
            /*PlayerController.OnTriggerEnter2D end.*/


        }
    });
    /*PlayerController end.*/

    /*ShootController start.*/
    Bridge.define("ShootController", {
        inherits: [FightController],
        fields: {
            left: null,
            right: null,
            timeMotor: 0,
            onCD: false,
            CD: 0,
            startPos: null,
            effect: null,
            currentMonster: null
        },
        methods: {
            /*ShootController.OnEnable start.*/
            OnEnable: function () {
if ( TRACE ) { TRACE( "ShootController#OnEnable", this ); }

                var limit = this.left.limits.$clone();
                limit.max = -80;
                this.left.limits = limit.$clone();
            },
            /*ShootController.OnEnable end.*/

            /*ShootController.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "ShootController#OnDisable", this ); }

                var limit = this.left.limits.$clone();
                limit.max = 20;
                this.left.limits = limit.$clone();
            },
            /*ShootController.OnDisable end.*/

            /*ShootController.WaitForCD start.*/
            WaitForCD: function () {
if ( TRACE ) { TRACE( "ShootController#WaitForCD", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.onCD = true;
                                        $enumerator.current = new UnityEngine.WaitForSeconds(this.CD);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.onCD = false;

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*ShootController.WaitForCD end.*/

            /*ShootController.Action start.*/
            Action: function (position, rotation) {
if ( TRACE ) { TRACE( "ShootController#Action", this ); }

                if (this.onCD) {
                    return;
                }
                FightController.prototype.Action.call(this, position, rotation);
                this.effect.Play();
                this.StartCoroutine$1(this.Animation());
            },
            /*ShootController.Action end.*/

            /*ShootController.Spawn start.*/
            Spawn: function (position, rotation) {
if ( TRACE ) { TRACE( "ShootController#Spawn", this ); }

                FightController.prototype.Spawn.call(this, position, rotation);
                this.StartCoroutine$1(this.WaitForCD());
            },
            /*ShootController.Spawn end.*/

            /*ShootController.Animation start.*/
            Animation: function () {
if ( TRACE ) { TRACE( "ShootController#Animation", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.left.useMotor = true;
                                        this.right.useMotor = true;
                                        $enumerator.current = new UnityEngine.WaitForSeconds(this.timeMotor);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.left.useMotor = false;
                                        this.right.useMotor = false;

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*ShootController.Animation end.*/

            /*ShootController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "ShootController#Update", this ); }

                this.CheckInput();
            },
            /*ShootController.Update end.*/

            /*ShootController.CheckInput start.*/
            CheckInput: function () {
if ( TRACE ) { TRACE( "ShootController#CheckInput", this ); }

                if (UnityEngine.Input.touchCount > 0 && UnityEngine.Input.GetTouch(0).phase === UnityEngine.TouchPhase.Began) {
                    if (UnityEngine.EventSystems.EventSystem.current.IsPointerOverGameObject$1(UnityEngine.Input.GetTouch(0).fingerId)) {
                        return;
                    }
                    this.Action(UnityEngine.Vector2.FromVector3(this.startPos.position), this.startPos.rotation);
                    return;
                }
                if (UnityEngine.Input.GetMouseButtonDown(0)) {
                    if (UnityEngine.EventSystems.EventSystem.current.IsPointerOverGameObject()) {
                        return;
                    }
                    this.Action(UnityEngine.Vector2.FromVector3(this.startPos.position), this.startPos.rotation);
                }
            },
            /*ShootController.CheckInput end.*/


        }
    });
    /*ShootController end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["UnityEngine","System","System.Collections.Generic","UnityEngine.UI","UnityEngine.EventSystems","System.Collections","DG.Tweening","DG.Tweening.Core","System.Globalization","DG.Tweening.Plugins.Core.PathCore","DG.Tweening.Plugins.Options"];

    /*ChristmasPartDamage start.*/
    $m("ChristmasPartDamage", function () { return {"nested":[ChristmasPartDamage.WoundPixel],"att":1048833,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[0].Sprite,$n[1].Boolean,$n[0].Sprite],"pi":[{"n":"source","pt":$n[0].Sprite,"ps":0},{"n":"torso","dv":false,"o":true,"pt":$n[1].Boolean,"ps":1},{"n":"detailMask","dv":null,"o":true,"pt":$n[0].Sprite,"ps":2}],"sn":"ctor"},{"a":2,"n":"Advance","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"Advance","rt":$n[1].Void,"p":[$n[1].Single]},{"a":2,"n":"Cut","t":8,"pi":[{"n":"uv","pt":$n[0].Vector2,"ps":0},{"n":"radius","pt":$n[1].Single,"ps":1},{"n":"chipEdge","pt":$n[1].Boolean,"ps":2}],"sn":"Cut","rt":$n[1].Void,"p":[$n[0].Vector2,$n[1].Single,$n[1].Boolean]},{"a":1,"n":"CutTorsoSide","t":8,"pi":[{"n":"hitColumn","pt":$n[1].Int32,"ps":0},{"n":"hitRow","pt":$n[1].Int32,"ps":1},{"n":"radius","pt":$n[1].Single,"ps":2},{"n":"chipEdge","pt":$n[1].Boolean,"ps":3}],"sn":"CutTorsoSide","rt":$n[1].Void,"p":[$n[1].Int32,$n[1].Int32,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"Dispose","t":8,"sn":"Dispose","rt":$n[1].Void},{"a":1,"n":"QueueWoundPixel","t":8,"pi":[{"n":"index","pt":$n[1].Int32,"ps":0},{"n":"color","pt":$n[0].Color,"ps":1},{"n":"layer","pt":$n[1].Int32,"ps":2},{"n":"bite","pt":$n[1].Int32,"ps":3}],"sn":"QueueWoundPixel","rt":$n[1].Void,"p":[$n[1].Int32,$n[0].Color,$n[1].Int32,$n[1].Int32]},{"a":2,"n":"Scuff","t":8,"pi":[{"n":"count","pt":$n[1].Int32,"ps":0},{"n":"woundScale","dv":1.0,"o":true,"pt":$n[1].Single,"ps":1}],"sn":"Scuff","rt":$n[1].Void,"p":[$n[1].Int32,$n[1].Single]},{"a":1,"n":"SpreadShirtBlood","t":8,"pi":[{"n":"centre","pt":$n[1].Int32,"ps":0},{"n":"span","pt":$n[1].Int32,"ps":1},{"n":"fromLeft","pt":$n[1].Boolean,"ps":2}],"sn":"SpreadShirtBlood","rt":$n[1].Void,"p":[$n[1].Int32,$n[1].Int32,$n[1].Boolean]},{"a":1,"n":"StartEdgeWound","t":8,"pi":[{"n":"cx","pt":$n[1].Int32,"ps":0},{"n":"cy","pt":$n[1].Int32,"ps":1},{"n":"radius","pt":$n[1].Single,"ps":2},{"n":"chipEdge","pt":$n[1].Boolean,"ps":3}],"sn":"StartEdgeWound","rt":$n[1].Void,"p":[$n[1].Int32,$n[1].Int32,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"TouchLiquid","t":8,"pi":[{"n":"origin","pt":$n[0].Vector2,"ps":0},{"n":"axisX","pt":$n[0].Vector2,"ps":1},{"n":"axisY","pt":$n[0].Vector2,"ps":2},{"n":"pool","pt":$n[0].Rect,"ps":3},{"n":"fluid","pt":$n[1].Int32,"ps":4},{"n":"contactX","out":true,"pt":$n[1].Single,"ps":5}],"sn":"TouchLiquid","rt":$n[1].Boolean,"p":[$n[0].Vector2,$n[0].Vector2,$n[0].Vector2,$n[0].Rect,$n[1].Int32,$n[1].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"UpdateDetails","t":8,"sn":"UpdateDetails","rt":$n[1].Void},{"a":1,"n":"acidCuts","t":4,"rt":$n[2].List$1(System.Int32),"sn":"acidCuts","ro":true},{"a":1,"n":"detailPixels","t":4,"rt":System.Array.type(UnityEngine.Color),"sn":"detailPixels","ro":true},{"a":1,"n":"detailTexture","t":4,"rt":$n[0].Texture2D,"sn":"detailTexture","ro":true},{"a":1,"n":"elapsed","t":4,"rt":$n[1].Single,"sn":"elapsed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"firstSideRow","t":4,"rt":$n[1].Int32,"sn":"firstSideRow","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"foreground","t":4,"rt":$n[0].Sprite,"sn":"foreground","ro":true},{"a":1,"n":"height","t":4,"rt":$n[1].Int32,"sn":"height","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"lastScuff","t":4,"rt":$n[1].Int32,"sn":"lastScuff","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"lastSideRow","t":4,"rt":$n[1].Int32,"sn":"lastSideRow","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"mask","t":4,"rt":System.Array.type(UnityEngine.Color),"sn":"mask","ro":true},{"a":1,"n":"pending","t":4,"rt":$n[2].List$1(ChristmasPartDamage.WoundPixel),"sn":"pending","ro":true},{"a":1,"n":"pixels","t":4,"rt":System.Array.type(UnityEngine.Color),"sn":"pixels","ro":true},{"a":2,"n":"sprite","t":4,"rt":$n[0].Sprite,"sn":"sprite","ro":true},{"a":1,"n":"stained","t":4,"rt":$n[1].Array.type(System.Boolean),"sn":"stained","ro":true},{"a":1,"n":"surface","t":4,"rt":$n[0].Texture2D,"sn":"surface","ro":true},{"a":1,"n":"tissue","t":4,"rt":System.Array.type(UnityEngine.Color),"sn":"tissue","ro":true},{"a":1,"n":"torso","t":4,"rt":$n[1].Boolean,"sn":"torso","ro":true,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"width","t":4,"rt":$n[1].Int32,"sn":"width","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*ChristmasPartDamage end.*/

    /*ChristmasPartDamage+WoundPixel start.*/
    $m("ChristmasPartDamage.WoundPixel", function () { return {"td":ChristmasPartDamage,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"color","t":4,"rt":$n[0].Color,"sn":"color"},{"a":2,"n":"due","t":4,"rt":$n[1].Single,"sn":"due","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"index","t":4,"rt":$n[1].Int32,"sn":"index","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"stainOnly","t":4,"rt":$n[1].Boolean,"sn":"stainOnly","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*ChristmasPartDamage+WoundPixel end.*/

    /*SPSAppearance start.*/
    $m("SPSAppearance", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"FitBeard","t":8,"pi":[{"n":"portrait","pt":$n[0].RectTransform,"ps":0},{"n":"beard","pt":$n[0].RectTransform,"ps":1}],"sn":"FitBeard","rt":$n[1].Void,"p":[$n[0].RectTransform,$n[0].RectTransform]},{"a":2,"n":"FitHat","t":8,"pi":[{"n":"portrait","pt":$n[0].RectTransform,"ps":0},{"n":"hat","pt":$n[0].RectTransform,"ps":1},{"n":"santa","pt":$n[1].Boolean,"ps":2}],"sn":"FitHat","rt":$n[1].Void,"p":[$n[0].RectTransform,$n[0].RectTransform,$n[1].Boolean]},{"a":2,"n":"YellowHatPixelWidth","is":true,"t":4,"rt":$n[1].Single,"sn":"YellowHatPixelWidth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Beard centre X and top Y, in pixels from the head sprite's top left.")],"a":2,"n":"beardAnchor","t":4,"rt":$n[0].Vector2,"sn":"beardAnchor"},{"at":[new UnityEngine.TooltipAttribute("Beard width and height in head sprite pixels.")],"a":2,"n":"beardSize","t":4,"rt":$n[0].Vector2,"sn":"beardSize"},{"a":2,"n":"body","t":4,"rt":$n[0].Sprite,"sn":"body"},{"at":[new UnityEngine.TooltipAttribute("Centre of the hat brim in head sprite pixels, measured from the top left.")],"a":2,"n":"brimAnchor","t":4,"rt":$n[0].Vector2,"sn":"brimAnchor"},{"at":[new UnityEngine.TooltipAttribute("Additional foreground details in head pixels: left, top, right, bottom.")],"a":2,"n":"detailRegions","t":4,"rt":System.Array.type(UnityEngine.Vector4),"sn":"detailRegions"},{"at":[new UnityEngine.TooltipAttribute("Ear regions in head pixels: left ear right edge and depth, right ear left edge and depth.")],"a":2,"n":"earBounds","t":4,"rt":$n[0].Vector4,"sn":"earBounds"},{"at":[new UnityEngine.TooltipAttribute("Horizontal adjustment of the elf hat in head sprite pixels.")],"a":2,"n":"elfBrimOffsetX","t":4,"rt":$n[1].Single,"sn":"elfBrimOffsetX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Elf uniform fitted to this character: body, right arm, left arm, right leg, left leg.")],"a":2,"n":"elfClothing","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"elfClothing"},{"a":2,"n":"elfPortrait","t":4,"rt":$n[0].Sprite,"sn":"elfPortrait"},{"a":2,"n":"foreground","t":4,"rt":$n[0].Sprite,"sn":"foreground"},{"a":2,"n":"hasRaisedEyes","t":4,"rt":$n[1].Boolean,"sn":"hasRaisedEyes","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"head","t":4,"rt":$n[0].Sprite,"sn":"head"},{"at":[new UnityEngine.TooltipAttribute("Move the portrait toward the neck, in head sprite pixels.")],"a":2,"n":"headInset","t":4,"rt":$n[1].Single,"sn":"headInset","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"leftArm","t":4,"rt":$n[0].Sprite,"sn":"leftArm"},{"a":2,"n":"leftLeg","t":4,"rt":$n[0].Sprite,"sn":"leftLeg"},{"at":[new UnityEngine.TooltipAttribute("Top-left pixels of the raised eyes (left X/Y, right X/Y).")],"a":2,"n":"raisedEyes","t":4,"rt":$n[0].Vector4,"sn":"raisedEyes"},{"a":2,"n":"rightArm","t":4,"rt":$n[0].Sprite,"sn":"rightArm"},{"a":2,"n":"rightLeg","t":4,"rt":$n[0].Sprite,"sn":"rightLeg"},{"at":[new UnityEngine.TooltipAttribute("Additional downward offset of the Santa brim in head sprite pixels.")],"a":2,"n":"santaBrimDrop","t":4,"rt":$n[1].Single,"sn":"santaBrimDrop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Santa suit fitted to this character: body, right arm, left arm, right leg, left leg.")],"a":2,"n":"santaClothing","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"santaClothing"},{"a":2,"n":"santaPortrait","t":4,"rt":$n[0].Sprite,"sn":"santaPortrait"}]}; }, $n);
    /*SPSAppearance end.*/

    /*ChristmasActor start.*/
    $m("ChristmasActor", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"AttachmentPoint","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0}],"sn":"AttachmentPoint","rt":$n[0].Vector2,"p":[$n[1].Int32]},{"a":2,"n":"Buoyancy","t":8,"pi":[{"n":"surface","pt":$n[1].Single,"ps":0},{"n":"lift","pt":$n[1].Single,"ps":1},{"n":"dt","pt":$n[1].Single,"ps":2},{"n":"entryDrag","pt":$n[1].Single,"ps":3}],"sn":"Buoyancy","rt":$n[1].Void,"p":[$n[1].Single,$n[1].Single,$n[1].Single,$n[1].Single]},{"a":1,"n":"Center","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0}],"sn":"Center","rt":$n[0].Vector2,"p":[$n[1].Int32]},{"a":2,"n":"DeflectHand","t":8,"pi":[{"n":"offset","pt":$n[0].Vector2,"ps":0}],"sn":"DeflectHand","rt":$n[1].Void,"p":[$n[0].Vector2]},{"a":2,"n":"Detach","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0},{"n":"kick","pt":$n[0].Vector2,"ps":1}],"sn":"Detach","rt":$n[1].Void,"p":[$n[1].Int32,$n[0].Vector2]},{"a":1,"n":"Draw","t":8,"sn":"Draw","rt":$n[1].Void},{"a":1,"n":"DrawRope","t":8,"pi":[{"n":"rope","pt":$n[0].RectTransform,"ps":0},{"n":"arm","pt":$n[1].Int32,"ps":1}],"sn":"DrawRope","rt":$n[1].Void,"p":[$n[0].RectTransform,$n[1].Int32]},{"a":2,"n":"Impact","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0},{"n":"contact","pt":$n[0].Vector2,"ps":1},{"n":"impulse","pt":$n[0].Vector2,"ps":2}],"sn":"Impact","rt":$n[1].Void,"p":[$n[1].Int32,$n[0].Vector2,$n[0].Vector2]},{"a":2,"n":"IsDetached","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0}],"sn":"IsDetached","rt":$n[1].Boolean,"p":[$n[1].Int32],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"LimitRope","t":8,"pi":[{"n":"arm","pt":$n[1].Int32,"ps":0}],"sn":"LimitRope","rt":$n[1].Void,"p":[$n[1].Int32]},{"a":2,"n":"Nearest","t":8,"pi":[{"n":"point","pt":$n[0].Vector2,"ps":0},{"n":"distance","out":true,"pt":$n[1].Single,"ps":1},{"n":"onBody","out":true,"pt":$n[0].Vector2,"ps":2},{"n":"movement","out":true,"pt":$n[0].Vector2,"ps":3},{"n":"time","dv":1.0,"o":true,"pt":$n[1].Single,"ps":4}],"sn":"Nearest","rt":$n[1].Int32,"p":[$n[0].Vector2,$n[1].Single,$n[0].Vector2,$n[0].Vector2,$n[1].Single],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"PartImage","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0}],"sn":"PartImage","rt":ChristmasWorldSprite,"p":[$n[1].Int32]},{"a":2,"n":"Pose","t":8,"pi":[{"n":"look","pt":SPSAppearance,"ps":0},{"n":"outfit","pt":$n[1].Int32,"ps":1},{"n":"anchor","pt":$n[0].Vector2,"ps":2},{"n":"suspended","pt":$n[1].Boolean,"ps":3}],"sn":"Pose","rt":$n[1].Void,"p":[SPSAppearance,$n[1].Int32,$n[0].Vector2,$n[1].Boolean]},{"a":2,"n":"RaiseForDrop","t":8,"pi":[{"n":"height","pt":$n[1].Single,"ps":0}],"sn":"RaiseForDrop","rt":$n[1].Void,"p":[$n[1].Single]},{"a":2,"n":"ReleaseHat","t":8,"pi":[{"n":"direction","pt":$n[0].Vector2,"ps":0}],"sn":"ReleaseHat","rt":$n[1].Void,"p":[$n[0].Vector2]},{"a":2,"n":"SetDamagedSprite","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0},{"n":"damage","pt":ChristmasPartDamage,"ps":1}],"sn":"SetDamagedSprite","rt":$n[1].Void,"p":[$n[1].Int32,ChristmasPartDamage]},{"a":1,"n":"SetSprite","is":true,"t":8,"pi":[{"n":"image","pt":ChristmasWorldSprite,"ps":0},{"n":"sprite","pt":$n[0].Sprite,"ps":1}],"sn":"SetSprite","rt":$n[1].Void,"p":[ChristmasWorldSprite,$n[0].Sprite]},{"a":1,"n":"SetUpRope","t":8,"pi":[{"n":"rope","pt":$n[0].RectTransform,"ps":0},{"n":"arm","pt":$n[1].Int32,"ps":1}],"sn":"SetUpRope","rt":$n[1].Void,"p":[$n[0].RectTransform,$n[1].Int32]},{"a":1,"n":"Socket","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0}],"sn":"Socket","rt":$n[0].Vector2,"p":[$n[1].Int32]},{"a":2,"n":"SpriteSize","is":true,"t":8,"pi":[{"n":"sprite","pt":$n[0].Sprite,"ps":0}],"sn":"SpriteSize","rt":$n[0].Vector2,"p":[$n[0].Sprite]},{"a":2,"n":"Step","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0},{"n":"holdPose","pt":$n[1].Boolean,"ps":1},{"n":"pit","pt":$n[1].Boolean,"ps":2},{"n":"alive","pt":$n[1].Boolean,"ps":3},{"n":"grip","pt":$n[1].Int32,"ps":4},{"n":"target","pt":$n[0].Vector2,"ps":5}],"sn":"Step","rt":$n[1].Void,"p":[$n[1].Single,$n[1].Boolean,$n[1].Boolean,$n[1].Boolean,$n[1].Int32,$n[0].Vector2]},{"a":2,"n":"Tint","t":8,"pi":[{"n":"color","pt":$n[0].Color,"ps":0}],"sn":"Tint","rt":$n[1].Void,"p":[$n[0].Color]},{"a":2,"n":"TintPart","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0},{"n":"color","pt":$n[0].Color,"ps":1}],"sn":"TintPart","rt":$n[1].Void,"p":[$n[1].Int32,$n[0].Color]},{"a":2,"n":"Toss","t":8,"pi":[{"n":"impulse","pt":$n[0].Vector2,"ps":0}],"sn":"Toss","rt":$n[1].Void,"p":[$n[0].Vector2]},{"a":2,"n":"Chest","t":16,"rt":$n[0].Vector2,"g":{"a":2,"n":"get_Chest","t":8,"rt":$n[0].Vector2,"fg":"Chest"},"fn":"Chest"},{"a":2,"n":"DetailMask","t":16,"rt":$n[0].Sprite,"g":{"a":2,"n":"get_DetailMask","t":8,"rt":$n[0].Sprite,"fg":"DetailMask"},"s":{"a":1,"n":"set_DetailMask","t":8,"p":[$n[0].Sprite],"rt":$n[1].Void,"fs":"DetailMask"},"fn":"DetailMask"},{"a":2,"n":"Hand","t":16,"rt":$n[0].Vector2,"g":{"a":2,"n":"get_Hand","t":8,"rt":$n[0].Vector2,"fg":"Hand"},"fn":"Hand"},{"a":2,"n":"Head","t":16,"rt":$n[0].Vector2,"g":{"a":2,"n":"get_Head","t":8,"rt":$n[0].Vector2,"fg":"Head"},"fn":"Head"},{"a":2,"n":"Body","is":true,"t":4,"rt":$n[1].Int32,"sn":"Body","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"HeadPart","is":true,"t":4,"rt":$n[1].Int32,"sn":"HeadPart","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"LeftArm","is":true,"t":4,"rt":$n[1].Int32,"sn":"LeftArm","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"LeftLeg","is":true,"t":4,"rt":$n[1].Int32,"sn":"LeftLeg","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PartCount","is":true,"t":4,"rt":$n[1].Int32,"sn":"PartCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"RightArm","is":true,"t":4,"rt":$n[1].Int32,"sn":"RightArm","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"RightLeg","is":true,"t":4,"rt":$n[1].Int32,"sn":"RightLeg","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"Units","is":true,"t":4,"rt":$n[1].Single,"sn":"Units","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"arms","t":4,"rt":System.Array.type(ChristmasWorldSprite),"sn":"arms"},{"a":2,"n":"beard","t":4,"rt":$n[0].RectTransform,"sn":"beard"},{"a":2,"n":"chest","t":4,"rt":$n[0].RectTransform,"sn":"chest"},{"a":1,"n":"detached","t":4,"rt":$n[1].Array.type(System.Boolean),"sn":"detached","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ears","t":4,"rt":ChristmasWorldSprite,"sn":"ears"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"elfHat","t":4,"rt":$n[0].RectTransform,"sn":"elfHat"},{"a":2,"n":"elfHead","t":4,"rt":$n[0].GameObject,"sn":"elfHead"},{"a":2,"n":"face","t":4,"rt":$n[0].RectTransform,"sn":"face"},{"a":1,"n":"hanging","t":4,"rt":$n[1].Boolean,"sn":"hanging","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"hatAngle","t":4,"rt":$n[1].Single,"sn":"hatAngle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"hatLoose","t":4,"rt":$n[1].Boolean,"sn":"hatLoose","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"hatPosition","t":4,"rt":$n[0].Vector2,"sn":"hatPosition"},{"a":1,"n":"hatSpin","t":4,"rt":$n[1].Single,"sn":"hatSpin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"hatVelocity","t":4,"rt":$n[0].Vector2,"sn":"hatVelocity"},{"a":2,"n":"head","t":4,"rt":ChristmasWorldSprite,"sn":"head"},{"a":1,"n":"headInset","t":4,"rt":$n[1].Single,"sn":"headInset","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"leftWristRope","t":4,"rt":$n[0].RectTransform,"sn":"leftWristRope"},{"a":2,"n":"legs","t":4,"rt":System.Array.type(ChristmasWorldSprite),"sn":"legs"},{"a":1,"n":"length","is":true,"t":4,"rt":$n[1].Array.type(System.Single),"sn":"$length","ro":true},{"a":2,"n":"limb","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"limb"},{"a":1,"n":"pose","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"pose","ro":true},{"a":1,"n":"position","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"position","ro":true},{"a":1,"n":"previous","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"previous","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rightWristRope","t":4,"rt":$n[0].RectTransform,"sn":"rightWristRope"},{"a":1,"n":"ropeAnchor","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"ropeAnchor","ro":true},{"a":1,"n":"ropeLength","t":4,"rt":$n[1].Array.type(System.Single),"sn":"ropeLength","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"santaHat","t":4,"rt":$n[0].RectTransform,"sn":"santaHat"},{"a":2,"n":"santaHead","t":4,"rt":$n[0].GameObject,"sn":"santaHead"},{"a":2,"n":"skin","t":4,"rt":System.Array.type(ChristmasWorldSprite),"sn":"skin"},{"a":2,"n":"torso","t":4,"rt":ChristmasWorldSprite,"sn":"torso"},{"a":1,"n":"wornHat","t":4,"rt":$n[0].RectTransform,"sn":"wornHat"},{"a":1,"backing":true,"n":"<DetailMask>k__BackingField","t":4,"rt":$n[0].Sprite,"sn":"DetailMask"}]}; }, $n);
    /*ChristmasActor end.*/

    /*ChristmasEars start.*/
    $m("ChristmasEars", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AddEye","t":8,"pi":[{"n":"mesh","pt":$n[3].VertexHelper,"ps":0},{"n":"x","pt":$n[1].Single,"ps":1},{"n":"y","pt":$n[1].Single,"ps":2}],"sn":"AddEye","rt":$n[1].Void,"p":[$n[3].VertexHelper,$n[1].Single,$n[1].Single]},{"a":1,"n":"AddRegion","t":8,"pi":[{"n":"mesh","pt":$n[3].VertexHelper,"ps":0},{"n":"left","pt":$n[1].Single,"ps":1},{"n":"right","pt":$n[1].Single,"ps":2},{"n":"top","pt":$n[1].Single,"ps":3},{"n":"bottom","pt":$n[1].Single,"ps":4}],"sn":"AddRegion","rt":$n[1].Void,"p":[$n[3].VertexHelper,$n[1].Single,$n[1].Single,$n[1].Single,$n[1].Single]},{"a":2,"n":"Fit","t":8,"pi":[{"n":"portrait","pt":$n[3].Image,"ps":0},{"n":"look","pt":SPSAppearance,"ps":1}],"sn":"Fit","rt":$n[1].Void,"p":[$n[3].Image,SPSAppearance]},{"ov":true,"a":3,"n":"OnPopulateMesh","t":8,"pi":[{"n":"mesh","pt":$n[3].VertexHelper,"ps":0}],"sn":"OnPopulateMesh","rt":$n[1].Void,"p":[$n[3].VertexHelper]},{"a":2,"n":"SetHead","t":8,"pi":[{"n":"sprite","pt":$n[0].Sprite,"ps":0}],"sn":"SetHead","rt":$n[1].Void,"p":[$n[0].Sprite]},{"ov":true,"a":2,"n":"mainTexture","t":16,"rt":$n[0].Texture,"g":{"ov":true,"a":2,"n":"get_mainTexture","t":8,"rt":$n[0].Texture,"fg":"mainTexture"},"fn":"mainTexture"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"detailRegions","t":4,"rt":System.Array.type(UnityEngine.Vector4),"sn":"detailRegions"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"drawEyes","t":4,"rt":$n[1].Boolean,"sn":"drawEyes","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"eyes","t":4,"rt":$n[0].Vector4,"sn":"eyes"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"head","t":4,"rt":$n[0].Sprite,"sn":"head"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"limits","t":4,"rt":$n[0].Vector4,"sn":"limits"},{"a":1,"n":"uv","t":4,"rt":$n[0].Vector4,"sn":"uv"}]}; }, $n);
    /*ChristmasEars end.*/

    /*ChristmasGameplay start.*/
    $m("ChristmasGameplay", function () { return {"nested":[ChristmasGameplay.Step],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AdvanceDebris","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"AdvanceDebris","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"BreakPart","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0},{"n":"kick","pt":$n[0].Vector2,"ps":1}],"sn":"BreakPart","rt":$n[1].Void,"p":[$n[1].Int32,$n[0].Vector2]},{"a":1,"n":"Card","t":8,"pi":[{"n":"i","pt":$n[1].Int32,"ps":0}],"sn":"Card","rt":SPSCharacter,"p":[$n[1].Int32],"box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":1,"n":"CardOutfit","is":true,"t":8,"pi":[{"n":"index","pt":$n[1].Int32,"ps":0}],"sn":"CardOutfit","rt":$n[1].Int32,"p":[$n[1].Int32],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"Choose","t":8,"pi":[{"n":"i","pt":$n[1].Int32,"ps":0}],"sn":"Choose","rt":$n[1].Void,"p":[$n[1].Int32]},{"a":1,"n":"ClearDamage","t":8,"sn":"ClearDamage","rt":$n[1].Void},{"a":1,"n":"CutAt","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0},{"n":"point","pt":$n[0].Vector2,"ps":1},{"n":"radius","pt":$n[1].Single,"ps":2},{"n":"removeCore","pt":$n[1].Boolean,"ps":3}],"sn":"CutAt","rt":$n[1].Void,"p":[$n[1].Int32,$n[0].Vector2,$n[1].Single,$n[1].Boolean]},{"a":1,"n":"EmitChip","t":8,"pi":[{"n":"point","pt":$n[0].Vector2,"ps":0},{"n":"direction","pt":$n[0].Vector2,"ps":1},{"n":"variant","pt":$n[1].Int32,"ps":2}],"sn":"EmitChip","rt":$n[1].Void,"p":[$n[0].Vector2,$n[0].Vector2,$n[1].Int32]},{"a":1,"n":"EmitLiquidParticles","t":8,"pi":[{"n":"point","pt":$n[0].Vector2,"ps":0},{"n":"count","pt":$n[1].Int32,"ps":1}],"sn":"EmitLiquidParticles","rt":$n[1].Void,"p":[$n[0].Vector2,$n[1].Int32]},{"a":1,"n":"Enter","t":8,"pi":[{"n":"step","pt":ChristmasGameplay.Step,"ps":0}],"sn":"Enter","rt":$n[1].Void,"p":[ChristmasGameplay.Step]},{"a":1,"n":"Fight","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"Fight","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"Finish","t":8,"pi":[{"n":"delay","pt":$n[1].Single,"ps":0}],"sn":"Finish","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"Hint","t":8,"sn":"Hint","rt":$n[1].Void},{"a":1,"n":"Local","t":8,"pi":[{"n":"e","pt":$n[4].PointerEventData,"ps":0}],"sn":"Local","rt":$n[0].Vector2,"p":[$n[4].PointerEventData]},{"a":1,"n":"Look","t":8,"pi":[{"n":"id","pt":SPSCharacter,"ps":0}],"sn":"Look","rt":SPSAppearance,"p":[SPSCharacter]},{"a":1,"n":"OnApplicationFocus","t":8,"pi":[{"n":"focus","pt":$n[1].Boolean,"ps":0}],"sn":"OnApplicationFocus","rt":$n[1].Void,"p":[$n[1].Boolean]},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[1].Void},{"a":2,"n":"OnDrag","t":8,"pi":[{"n":"e","pt":$n[4].PointerEventData,"ps":0}],"sn":"OnDrag","rt":$n[1].Void,"p":[$n[4].PointerEventData]},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"e","pt":$n[4].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[1].Void,"p":[$n[4].PointerEventData]},{"a":2,"n":"OnPointerUp","t":8,"pi":[{"n":"e","pt":$n[4].PointerEventData,"ps":0}],"sn":"OnPointerUp","rt":$n[1].Void,"p":[$n[4].PointerEventData]},{"a":1,"n":"PrepareDamageSurface","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0}],"sn":"PrepareDamageSurface","rt":$n[1].Void,"p":[$n[1].Int32]},{"a":1,"n":"RegisterHit","t":8,"pi":[{"n":"part","pt":$n[1].Int32,"ps":0},{"n":"onBody","pt":$n[0].Vector2,"ps":1},{"n":"contact","pt":$n[0].Vector2,"ps":2},{"n":"impulse","pt":$n[0].Vector2,"ps":3},{"n":"strength","pt":$n[1].Single,"ps":4},{"n":"held","pt":$n[1].Boolean,"ps":5}],"sn":"RegisterHit","rt":$n[1].Void,"p":[$n[1].Int32,$n[0].Vector2,$n[0].Vector2,$n[0].Vector2,$n[1].Single,$n[1].Boolean]},{"a":1,"n":"ResolveIcicleContact","t":8,"pi":[{"n":"tip","pt":$n[0].Vector2,"ps":0}],"sn":"ResolveIcicleContact","rt":$n[1].Boolean,"p":[$n[0].Vector2],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"RotateTool","t":8,"pi":[{"n":"direction","pt":$n[0].Vector2,"ps":0},{"n":"dt","pt":$n[1].Single,"ps":1}],"sn":"RotateTool","rt":$n[1].Void,"p":[$n[0].Vector2,$n[1].Single]},{"a":1,"n":"SetLiquid","t":8,"sn":"SetLiquid","rt":$n[1].Void},{"a":1,"n":"ShowCards","t":8,"sn":"ShowCards","rt":$n[1].Void},{"a":1,"n":"Simulate","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"Simulate","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"SprayBlood","t":8,"pi":[{"n":"contact","pt":$n[0].Vector2,"ps":0},{"n":"direction","pt":$n[0].Vector2,"ps":1},{"n":"strength","pt":$n[1].Single,"ps":2},{"n":"count","pt":$n[1].Int32,"ps":3},{"n":"mistCount","pt":$n[1].Int32,"ps":4}],"sn":"SprayBlood","rt":$n[1].Void,"p":[$n[0].Vector2,$n[0].Vector2,$n[1].Single,$n[1].Int32,$n[1].Int32]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"a":1,"n":"Tip","t":8,"sn":"Tip","rt":$n[0].Vector2},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":1,"n":"UpdateImmersion","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"UpdateImmersion","rt":$n[1].Void,"p":[$n[1].Single]},{"a":2,"n":"Current","t":16,"rt":ChristmasGameplay.Step,"g":{"a":2,"n":"get_Current","t":8,"rt":ChristmasGameplay.Step,"fg":"Current","box":function ($v) { return Bridge.box($v, ChristmasGameplay.Step, System.Enum.toStringFn(ChristmasGameplay.Step));}},"s":{"a":1,"n":"set_Current","t":8,"p":[ChristmasGameplay.Step],"rt":$n[1].Void,"fs":"Current"},"fn":"Current"},{"a":1,"n":"ParticleCount","t":16,"rt":$n[1].Int32,"g":{"a":1,"n":"get_ParticleCount","t":8,"rt":$n[1].Int32,"fg":"ParticleCount","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"ParticleCount"},{"a":1,"n":"SprayCount","t":16,"rt":$n[1].Int32,"g":{"a":1,"n":"get_SprayCount","t":8,"rt":$n[1].Int32,"fg":"SprayCount","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"SprayCount"},{"a":1,"n":"HeadBreakHit","is":true,"t":4,"rt":$n[1].Int32,"sn":"HeadBreakHit","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"MinimumWoundImpulse","is":true,"t":4,"rt":$n[1].Single,"sn":"MinimumWoundImpulse","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"accumulator","t":4,"rt":$n[1].Single,"sn":"accumulator","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"acid","t":4,"rt":$n[0].AudioClip,"sn":"acid"},{"a":1,"n":"aim","t":4,"rt":$n[0].Vector2,"sn":"aim"},{"a":2,"n":"attacker","t":4,"rt":ChristmasActor,"sn":"attacker"},{"a":1,"n":"bounced","t":4,"rt":$n[1].Array.type(System.Boolean),"sn":"bounced"},{"a":1,"n":"breakOrder","is":true,"t":4,"rt":$n[1].Array.type(System.Int32),"sn":"breakOrder","ro":true},{"a":2,"n":"burn","t":4,"rt":$n[0].AudioClip,"sn":"burn"},{"a":2,"n":"cardBack","t":4,"rt":$n[0].Sprite,"sn":"cardBack"},{"a":2,"n":"cardFaces","t":4,"rt":System.Array.type(UnityEngine.UI.Image),"sn":"cardFaces"},{"a":2,"n":"cardPictures","t":4,"rt":System.Array.type(UnityEngine.UI.Image),"sn":"cardPictures"},{"a":2,"n":"cards","t":4,"rt":System.Array.type(UnityEngine.UI.Button),"sn":"cards"},{"a":2,"n":"characters","t":4,"rt":System.Array.type(SPSAppearance),"sn":"characters"},{"a":1,"n":"chipMasks","is":true,"t":4,"rt":$n[1].Array.type(System.Array.type(System.String)),"sn":"chipMasks","ro":true},{"a":1,"n":"chipSprites","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"chipSprites","ro":true},{"a":1,"n":"chipVelocity","is":true,"t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"chipVelocity","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"choiceAnimation","t":4,"rt":$n[0].Animator,"sn":"choiceAnimation"},{"a":2,"n":"choices","t":4,"rt":$n[0].GameObject,"sn":"choices"},{"a":1,"n":"clock","t":4,"rt":$n[1].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"cooldown","t":4,"rt":$n[1].Single,"sn":"cooldown","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"damage","t":4,"rt":$n[1].Int32,"sn":"damage","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"damageSurfaces","t":4,"rt":System.Array.type(ChristmasPartDamage),"sn":"damageSurfaces","ro":true},{"a":1,"n":"dragging","t":4,"rt":$n[1].Boolean,"sn":"dragging","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"dropVelocity","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"dropVelocity"},{"a":2,"n":"drops","t":4,"rt":System.Array.type(ChristmasWorldSprite),"sn":"drops"},{"a":1,"n":"fill","t":4,"rt":$n[1].Single,"sn":"fill","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"finishing","t":4,"rt":$n[1].Boolean,"sn":"finishing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"flakes","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"flakes"},{"a":1,"n":"flashingPart","t":4,"rt":$n[1].Int32,"sn":"flashingPart","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"fluid","t":4,"rt":$n[1].Int32,"sn":"fluid","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"fragmentSpin","t":4,"rt":$n[1].Array.type(System.Single),"sn":"fragmentSpin"},{"a":2,"n":"frame","t":4,"rt":$n[0].RectTransform,"sn":"frame"},{"a":1,"n":"grip","t":4,"rt":$n[0].Vector2,"sn":"grip"},{"a":2,"n":"guide","t":4,"rt":$n[0].RectTransform,"sn":"guide"},{"a":2,"n":"hammer","t":4,"rt":$n[0].Sprite,"sn":"hammer"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hammerHit","t":4,"rt":$n[0].AudioClip,"sn":"hammerHit"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"handAnimation","t":4,"rt":$n[0].Animator,"sn":"handAnimation"},{"a":1,"n":"handPlaying","t":4,"rt":$n[1].Boolean,"sn":"handPlaying","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"hit","t":4,"rt":$n[0].AudioClip,"sn":"hit"},{"a":2,"n":"icicle","t":4,"rt":$n[0].Sprite,"sn":"icicle"},{"a":1,"n":"icicleInContact","t":4,"rt":$n[1].Boolean,"sn":"icicleInContact","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"idle","t":4,"rt":$n[1].Single,"sn":"idle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"immersion","t":4,"rt":$n[1].Single,"sn":"immersion","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"impactPause","t":4,"rt":$n[1].Single,"sn":"impactPause","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lastGrip","t":4,"rt":$n[0].Vector2,"sn":"lastGrip"},{"a":1,"n":"lastTip","t":4,"rt":$n[0].Vector2,"sn":"lastTip"},{"a":2,"n":"liquid","t":4,"rt":$n[0].RectTransform,"sn":"liquid"},{"a":2,"n":"liquidFill","t":4,"rt":ChristmasWorldSprite,"sn":"liquidFill"},{"a":1,"n":"liquidSoundDelay","t":4,"rt":$n[1].Single,"sn":"liquidSoundDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"liquidTick","t":4,"rt":$n[1].Single,"sn":"liquidTick","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"liquids","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"liquids"},{"a":1,"n":"loose","t":4,"rt":$n[1].Boolean,"sn":"loose","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"luna","t":4,"rt":LunaController,"sn":"luna"},{"a":1,"n":"mistLife","t":4,"rt":$n[1].Array.type(System.Single),"sn":"mistLife"},{"a":1,"n":"nextDrop","t":4,"rt":$n[1].Int32,"sn":"nextDrop","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"nextFragment","t":4,"rt":$n[1].Int32,"sn":"nextFragment","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"offset","t":4,"rt":$n[0].Vector2,"sn":"offset"},{"a":2,"n":"pick","t":4,"rt":$n[0].AudioClip,"sn":"pick"},{"a":2,"n":"pit","t":4,"rt":$n[0].GameObject,"sn":"pit"},{"a":1,"n":"pointer","t":4,"rt":$n[1].Int32,"sn":"pointer","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"poolFrames","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"poolFrames"},{"a":2,"n":"posts","t":4,"rt":$n[0].GameObject,"sn":"posts"},{"a":1,"n":"pouring","t":4,"rt":$n[1].Boolean,"sn":"pouring","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"shakeAngle","t":4,"rt":$n[1].Single,"sn":"shakeAngle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"shakeTime","t":4,"rt":$n[1].Single,"sn":"shakeTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"slowTime","t":4,"rt":$n[1].Single,"sn":"slowTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"snow","t":4,"rt":$n[0].GameObject,"sn":"snow"},{"a":2,"n":"sound","t":4,"rt":$n[0].AudioSource,"sn":"sound"},{"a":2,"n":"splash","t":4,"rt":$n[0].AudioClip,"sn":"splash"},{"a":2,"n":"stand","t":4,"rt":$n[0].GameObject,"sn":"stand"},{"a":2,"n":"syringes","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"syringes"},{"a":2,"n":"tool","t":4,"rt":ChristmasWorldSprite,"sn":"tool"},{"a":1,"n":"touchedLiquid","t":4,"rt":$n[1].Array.type(System.Boolean),"sn":"touchedLiquid","ro":true},{"a":1,"n":"velocity","t":4,"rt":$n[0].Vector2,"sn":"velocity"},{"a":2,"n":"victim","t":4,"rt":ChristmasActor,"sn":"victim"},{"a":1,"n":"wait","t":4,"rt":$n[1].Single,"sn":"wait","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"weapon","t":4,"rt":$n[0].RectTransform,"sn":"weapon"},{"a":1,"n":"wear","t":4,"rt":$n[1].Array.type(System.Single),"sn":"wear","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"worldCamera","t":4,"rt":$n[0].Camera,"sn":"worldCamera"},{"a":1,"backing":true,"n":"<Current>k__BackingField","t":4,"rt":ChristmasGameplay.Step,"sn":"Current","box":function ($v) { return Bridge.box($v, ChristmasGameplay.Step, System.Enum.toStringFn(ChristmasGameplay.Step));}}]}; }, $n);
    /*ChristmasGameplay end.*/

    /*ChristmasGameplay+Step start.*/
    $m("ChristmasGameplay.Step", function () { return {"td":ChristmasGameplay,"att":258,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Character","is":true,"t":4,"rt":ChristmasGameplay.Step,"sn":"Character","box":function ($v) { return Bridge.box($v, ChristmasGameplay.Step, System.Enum.toStringFn(ChristmasGameplay.Step));}},{"a":2,"n":"Hammer","is":true,"t":4,"rt":ChristmasGameplay.Step,"sn":"Hammer","box":function ($v) { return Bridge.box($v, ChristmasGameplay.Step, System.Enum.toStringFn(ChristmasGameplay.Step));}},{"a":2,"n":"Icicle","is":true,"t":4,"rt":ChristmasGameplay.Step,"sn":"Icicle","box":function ($v) { return Bridge.box($v, ChristmasGameplay.Step, System.Enum.toStringFn(ChristmasGameplay.Step));}},{"a":2,"n":"Lava","is":true,"t":4,"rt":ChristmasGameplay.Step,"sn":"Lava","box":function ($v) { return Bridge.box($v, ChristmasGameplay.Step, System.Enum.toStringFn(ChristmasGameplay.Step));}},{"a":2,"n":"Liquid","is":true,"t":4,"rt":ChristmasGameplay.Step,"sn":"Liquid","box":function ($v) { return Bridge.box($v, ChristmasGameplay.Step, System.Enum.toStringFn(ChristmasGameplay.Step));}},{"a":2,"n":"Syringe","is":true,"t":4,"rt":ChristmasGameplay.Step,"sn":"Syringe","box":function ($v) { return Bridge.box($v, ChristmasGameplay.Step, System.Enum.toStringFn(ChristmasGameplay.Step));}}]}; }, $n);
    /*ChristmasGameplay+Step end.*/

    /*ChristmasGameplayInput start.*/
    $m("ChristmasGameplayInput", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"OnDrag","t":8,"pi":[{"n":"e","pt":$n[4].PointerEventData,"ps":0}],"sn":"OnDrag","rt":$n[1].Void,"p":[$n[4].PointerEventData]},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"e","pt":$n[4].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[1].Void,"p":[$n[4].PointerEventData]},{"a":2,"n":"OnPointerUp","t":8,"pi":[{"n":"e","pt":$n[4].PointerEventData,"ps":0}],"sn":"OnPointerUp","rt":$n[1].Void,"p":[$n[4].PointerEventData]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"gameplay","t":4,"rt":ChristmasGameplay,"sn":"gameplay"}]}; }, $n);
    /*ChristmasGameplayInput end.*/

    /*ChristmasWorldSprite start.*/
    $m("ChristmasWorldSprite", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[1].Void},{"a":2,"n":"color","t":16,"rt":$n[0].Color,"g":{"a":2,"n":"get_color","t":8,"rt":$n[0].Color,"fg":"color"},"s":{"a":2,"n":"set_color","t":8,"p":[$n[0].Color],"rt":$n[1].Void,"fs":"color"},"fn":"color"},{"a":2,"n":"rectTransform","t":16,"rt":$n[0].RectTransform,"g":{"a":2,"n":"get_rectTransform","t":8,"rt":$n[0].RectTransform,"fg":"rectTransform"},"fn":"rectTransform"},{"a":2,"n":"sprite","t":16,"rt":$n[0].Sprite,"g":{"a":2,"n":"get_sprite","t":8,"rt":$n[0].Sprite,"fg":"sprite"},"s":{"a":2,"n":"set_sprite","t":8,"p":[$n[0].Sprite],"rt":$n[1].Void,"fs":"sprite"},"fn":"sprite"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"preserveAspect","t":4,"rt":$n[1].Boolean,"sn":"preserveAspect","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"previousRect","t":4,"rt":$n[0].Rect,"sn":"previousRect"},{"a":1,"n":"previousSprite","t":4,"rt":$n[0].Sprite,"sn":"previousSprite"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"solid","t":4,"rt":$n[0].Sprite,"sn":"solid"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"visual","t":4,"rt":$n[0].SpriteRenderer,"sn":"visual"}]}; }, $n);
    /*ChristmasWorldSprite end.*/

    /*AudioController start.*/
    $m("AudioController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[1].Void},{"a":1,"n":"BootstrapPool","t":8,"sn":"BootstrapPool","rt":$n[1].Void},{"a":1,"n":"CreateIns","t":8,"sn":"CreateIns","rt":$n[1].Void},{"a":1,"n":"CreateNewSource","t":8,"sn":"CreateNewSource","rt":$n[0].AudioSource},{"a":1,"n":"GetFreeSource","t":8,"sn":"GetFreeSource","rt":$n[0].AudioSource},{"a":2,"n":"PlaySFX","t":8,"pi":[{"n":"clip","pt":$n[0].AudioClip,"ps":0}],"sn":"PlaySFX","rt":$n[1].Void,"p":[$n[0].AudioClip]},{"a":1,"n":"ReturnToPool","t":8,"pi":[{"n":"s","pt":$n[0].AudioSource,"ps":0}],"sn":"ReturnToPool","rt":$n[5].IEnumerator,"p":[$n[0].AudioSource]},{"a":2,"n":"Ins","is":true,"t":4,"rt":AudioController,"sn":"Ins"},{"a":1,"n":"SFXPool","t":4,"rt":$n[2].Queue$1(UnityEngine.AudioSource),"sn":"SFXPool"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pool","t":4,"rt":$n[0].Transform,"sn":"pool"}]}; }, $n);
    /*AudioController end.*/

    /*GameController start.*/
    $m("GameController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[1].Void},{"a":2,"n":"Click","t":8,"sn":"Click","rt":$n[1].Void},{"a":1,"n":"CreateIns","t":8,"sn":"CreateIns","rt":$n[1].Void},{"a":2,"n":"GameOver","t":8,"sn":"GameOver","rt":$n[1].Void},{"a":2,"n":"KillMonster","t":8,"sn":"KillMonster","rt":$n[1].Void},{"a":1,"n":"StartGame","t":8,"sn":"StartGame","rt":$n[1].Void},{"a":2,"n":"P","t":16,"rt":PlayerController,"g":{"a":2,"n":"get_P","t":8,"rt":PlayerController,"fg":"P"},"fn":"P"},{"a":2,"n":"Ins","is":true,"t":4,"rt":GameController,"sn":"Ins"},{"a":2,"n":"OnClick","t":4,"rt":Function,"sn":"OnClick"},{"a":2,"n":"OnGameOver","t":4,"rt":Function,"sn":"OnGameOver"},{"a":2,"n":"OnStart","t":4,"rt":Function,"sn":"OnStart"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"clickSound","t":4,"rt":$n[0].AudioClip,"sn":"clickSound"},{"a":1,"n":"clicks","t":4,"rt":$n[1].Int32,"sn":"clicks","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"clicksToEndCard","t":4,"rt":$n[1].Int32,"sn":"clicksToEndCard","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.HeaderAttribute("End Scene"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"endScene","t":4,"rt":$n[0].GameObject,"sn":"endScene"},{"a":1,"n":"isEnd","t":4,"rt":$n[1].Boolean,"sn":"isEnd","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"luna","t":4,"rt":LunaController,"sn":"luna"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"player","t":4,"rt":PlayerController,"sn":"player"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"score","t":4,"rt":$n[1].Int32,"sn":"score","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.HeaderAttribute("Score"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"scoreText","t":4,"rt":$n[3].Text,"sn":"scoreText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startButton","t":4,"rt":$n[3].Button,"sn":"startButton"},{"at":[new UnityEngine.HeaderAttribute("Start Scene"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startScene","t":4,"rt":$n[0].GameObject,"sn":"startScene"},{"at":[new UnityEngine.HeaderAttribute("Tut"),new UnityEngine.SerializeFieldAttribute()],"a":3,"n":"tut","t":4,"rt":$n[0].GameObject,"sn":"tut"}]}; }, $n);
    /*GameController end.*/

    /*LayoutController start.*/
    $m("LayoutController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Fit","t":8,"sn":"Fit","rt":$n[1].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[1].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cam","t":4,"rt":$n[0].Camera,"sn":"cam"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"christmasFrame","t":4,"rt":$n[0].RectTransform,"sn":"christmasFrame"},{"a":1,"n":"gameplay","t":4,"rt":ChristmasGameplay,"sn":"gameplay"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hud","t":4,"rt":$n[0].RectTransform,"sn":"hud"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"icicleOffset","t":4,"rt":$n[0].Vector2,"sn":"icicleOffset"},{"a":1,"n":"lastCanvasSize","t":4,"rt":$n[0].Vector2,"sn":"lastCanvasSize"},{"a":1,"n":"lastStep","t":4,"rt":ChristmasGameplay.Step,"sn":"lastStep","box":function ($v) { return Bridge.box($v, ChristmasGameplay.Step, System.Enum.toStringFn(ChristmasGameplay.Step));}},{"a":1,"n":"oldRatio","t":4,"rt":$n[1].Single,"sn":"oldRatio","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"pitBackdrop","t":4,"rt":$n[0].RectTransform,"sn":"pitBackdrop"},{"a":1,"n":"snowBackdrop","t":4,"rt":$n[0].RectTransform,"sn":"snowBackdrop"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"volcanoLift","t":4,"rt":$n[1].Single,"sn":"volcanoLift","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*LayoutController end.*/

    /*SPSCharacter start.*/
    $m("SPSCharacter", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Normal1","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal1","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal2","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal2","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal3","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal3","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal4","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal4","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal5","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal5","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal6","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal6","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal7","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal7","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal8","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal8","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z1","is":true,"t":4,"rt":SPSCharacter,"sn":"Z1","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z2","is":true,"t":4,"rt":SPSCharacter,"sn":"Z2","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z3","is":true,"t":4,"rt":SPSCharacter,"sn":"Z3","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z4","is":true,"t":4,"rt":SPSCharacter,"sn":"Z4","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z5","is":true,"t":4,"rt":SPSCharacter,"sn":"Z5","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z6","is":true,"t":4,"rt":SPSCharacter,"sn":"Z6","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z7","is":true,"t":4,"rt":SPSCharacter,"sn":"Z7","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z8","is":true,"t":4,"rt":SPSCharacter,"sn":"Z8","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}}]}; }, $n);
    /*SPSCharacter end.*/

    /*LunaController start.*/
    $m("LunaController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"ClickCTA","t":8,"sn":"ClickCTA","rt":$n[1].Void},{"a":1,"n":"EndGame","t":8,"sn":"EndGame","rt":$n[5].IEnumerator},{"a":2,"n":"RegisterScreenPress","t":8,"sn":"RegisterScreenPress","rt":$n[1].Void},{"a":2,"n":"ShowEndCard","t":8,"sn":"ShowEndCard","rt":$n[1].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BGM", 0, null)],"a":2,"n":"BGM","t":4,"rt":$n[0].AudioClip,"sn":"BGM"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"CTA","t":4,"rt":$n[2].List$1(UnityEngine.UI.Button),"sn":"CTA"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Click", -1, null, false, null)],"a":2,"n":"LimitClick","t":4,"rt":$n[1].Boolean,"sn":"LimitClick","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Max Click", -1, null, false, null)],"a":2,"n":"MaxClick","t":4,"rt":$n[1].Int32,"sn":"MaxClick","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Time Play", -1, null, false, null)],"a":2,"n":"TimePlay","t":4,"rt":$n[1].Single,"sn":"TimePlay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Time Play?", -1, null, false, null)],"a":2,"n":"UseTime","t":4,"rt":$n[1].Boolean,"sn":"UseTime","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Santa attacker", -1, null, false, null)],"a":2,"n":"attackerSkin","t":4,"rt":SPSCharacter,"sn":"attackerSkin","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 1 - elf", -1, null, false, null)],"a":2,"n":"cardOne","t":4,"rt":SPSCharacter,"sn":"cardOne","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 3 - elf", -1, null, false, null)],"a":2,"n":"cardThree","t":4,"rt":SPSCharacter,"sn":"cardThree","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 2 - Santa", -1, null, false, null)],"a":2,"n":"cardTwo","t":4,"rt":SPSCharacter,"sn":"cardTwo","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":1,"n":"clickCount","t":4,"rt":$n[1].Int32,"sn":"clickCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"endCard","t":4,"rt":$n[0].GameObject,"sn":"endCard"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Santa - hammer", -1, null, false, null)],"a":2,"n":"hammerSkin","t":4,"rt":SPSCharacter,"sn":"hammerSkin","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Elf - icicle", -1, null, false, null)],"a":2,"n":"icicleSkin","t":4,"rt":SPSCharacter,"sn":"icicleSkin","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Elf - lava", -1, null, false, null)],"a":2,"n":"lavaSkin","t":4,"rt":SPSCharacter,"sn":"lavaSkin","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"musicSource","t":4,"rt":$n[0].AudioSource,"sn":"musicSource"}]}; }, $n);
    /*LunaController end.*/

    /*ResetPointEffect start.*/
    $m("ResetPointEffect", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[1].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"color","t":4,"rt":$n[6].DOTweenAnimation,"sn":"color"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"move","t":4,"rt":$n[6].DOTweenAnimation,"sn":"move"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"render","t":4,"rt":$n[0].SpriteRenderer,"sn":"render"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"trans","t":4,"rt":$n[0].Transform,"sn":"trans"}]}; }, $n);
    /*ResetPointEffect end.*/

    /*ScreenPressListener start.*/
    $m("ScreenPressListener", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"eventData","pt":$n[4].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[1].Void,"p":[$n[4].PointerEventData]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"luna","t":4,"rt":LunaController,"sn":"luna"}]}; }, $n);
    /*ScreenPressListener end.*/

    /*SpawnMonster start.*/
    $m("SpawnMonster", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"ControlSpawn","t":8,"pi":[{"n":"isStart","pt":$n[1].Boolean,"ps":0}],"sn":"ControlSpawn","rt":$n[1].Void,"p":[$n[1].Boolean]},{"a":2,"n":"SetMinMax","t":8,"pi":[{"n":"min","pt":$n[1].Single,"ps":0},{"n":"max","pt":$n[1].Single,"ps":1}],"sn":"SetMinMax","rt":$n[1].Void,"p":[$n[1].Single,$n[1].Single]},{"a":1,"n":"Spawn","t":8,"sn":"Spawn","rt":$n[1].Void},{"a":1,"n":"SpawnLoop","t":8,"sn":"SpawnLoop","rt":$n[5].IEnumerator},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"maxtimeSpawn","t":4,"rt":$n[1].Single,"sn":"maxtimeSpawn","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"mintimeSpawn","t":4,"rt":$n[1].Single,"sn":"mintimeSpawn","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"monsterPrefabs","t":4,"rt":$n[2].List$1(UnityEngine.GameObject),"sn":"monsterPrefabs"},{"a":1,"n":"spawnCoroutine","t":4,"rt":$n[0].Coroutine,"sn":"spawnCoroutine"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"spawnPos","t":4,"rt":$n[0].Transform,"sn":"spawnPos"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"world","t":4,"rt":$n[0].Transform,"sn":"world"}]}; }, $n);
    /*SpawnMonster end.*/

    /*VFXController start.*/
    $m("VFXController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[1].Void},{"a":1,"n":"CreateIns","t":8,"sn":"CreateIns","rt":$n[1].Void},{"a":1,"n":"CreateNewVFX","t":8,"pi":[{"n":"prefab","pt":$n[0].GameObject,"ps":0}],"sn":"CreateNewVFX","rt":$n[0].GameObject,"p":[$n[0].GameObject]},{"a":1,"n":"GetFreeVFX","t":8,"pi":[{"n":"prefab","pt":$n[0].GameObject,"ps":0}],"sn":"GetFreeVFX","rt":$n[0].GameObject,"p":[$n[0].GameObject]},{"a":1,"n":"ReturnToPool","t":8,"pi":[{"n":"prefab","pt":$n[0].GameObject,"ps":0},{"n":"vfx","pt":$n[0].GameObject,"ps":1}],"sn":"ReturnToPool","rt":$n[5].IEnumerator,"p":[$n[0].GameObject,$n[0].GameObject]},{"a":2,"n":"SpawnVFX","t":8,"pi":[{"n":"position","pt":$n[0].Vector2,"ps":0},{"n":"prefab","pt":$n[0].GameObject,"ps":1}],"sn":"SpawnVFX","rt":$n[1].Void,"p":[$n[0].Vector2,$n[0].GameObject]},{"a":2,"n":"Ins","is":true,"t":4,"rt":VFXController,"sn":"Ins"},{"a":1,"n":"pool","t":4,"rt":$n[2].Dictionary$2(UnityEngine.GameObject,System.Collections.Generic.Queue$1(UnityEngine.GameObject)),"sn":"pool"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"poolParent","t":4,"rt":$n[0].Transform,"sn":"poolParent"}]}; }, $n);
    /*VFXController end.*/

    /*BlockController start.*/
    $m("BlockController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Break","t":8,"sn":"Break","rt":$n[1].Void},{"a":1,"n":"OnCollisionEnter2D","t":8,"pi":[{"n":"collision","pt":$n[0].Collision2D,"ps":0}],"sn":"OnCollisionEnter2D","rt":$n[1].Void,"p":[$n[0].Collision2D]},{"a":1,"n":"OnCollisionExit2D","t":8,"pi":[{"n":"collision","pt":$n[0].Collision2D,"ps":0}],"sn":"OnCollisionExit2D","rt":$n[1].Void,"p":[$n[0].Collision2D]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"a":1,"n":"TakeDMGPerSec","t":8,"sn":"TakeDMGPerSec","rt":$n[5].IEnumerator},{"a":2,"n":"TakeDamage","t":8,"pi":[{"n":"amount","pt":$n[1].Int32,"ps":0}],"sn":"TakeDamage","rt":$n[1].Void,"p":[$n[1].Int32]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"breakSFX","t":4,"rt":$n[0].AudioClip,"sn":"breakSFX"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"breakVFX","t":4,"rt":$n[0].GameObject,"sn":"breakVFX"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"currentHP","t":4,"rt":$n[1].Int32,"sn":"currentHP","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hitSFX","t":4,"rt":$n[0].AudioClip,"sn":"hitSFX"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"isBreak","t":4,"rt":$n[1].Boolean,"sn":"isBreak","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"maxHP","t":4,"rt":$n[1].Int32,"sn":"maxHP","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"numMonster","t":4,"rt":$n[1].Int32,"sn":"numMonster","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*BlockController end.*/

    /*IDamageable start.*/
    $m("IDamageable", function () { return {"att":1048737,"a":2,"m":[{"ab":true,"a":2,"n":"TakeDamage","t":8,"pi":[{"n":"amount","pt":$n[1].Int32,"ps":0}],"sn":"IDamageable$TakeDamage","rt":$n[1].Void,"p":[$n[1].Int32]}]}; }, $n);
    /*IDamageable end.*/

    /*BalanceController start.*/
    $m("BalanceController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":2,"n":"force","t":4,"rt":$n[1].Single,"sn":"force","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"rb","t":4,"rt":$n[0].Rigidbody2D,"sn":"rb"},{"a":2,"n":"targetRotation","t":4,"rt":$n[1].Single,"sn":"targetRotation","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*BalanceController end.*/

    /*CheckGround start.*/
    $m("CheckGround", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Check","t":8,"sn":"Check","rt":$n[1].Void},{"a":1,"n":"OnDrawGizmos","t":8,"sn":"OnDrawGizmos","rt":$n[1].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":2,"n":"OnGround","t":16,"rt":$n[1].Boolean,"g":{"a":2,"n":"get_OnGround","t":8,"rt":$n[1].Boolean,"fg":"OnGround","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"OnGround"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"distance","t":4,"rt":$n[1].Single,"sn":"distance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"layerMask","t":4,"rt":$n[0].LayerMask,"sn":"layerMask"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"onGround","t":4,"rt":$n[1].Boolean,"sn":"onGround","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*CheckGround end.*/

    /*MonsterController start.*/
    $m("MonsterController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Animation","t":8,"sn":"Animation","rt":$n[5].IEnumerator},{"a":1,"n":"Dead","t":8,"sn":"Dead","rt":$n[1].Void},{"a":1,"n":"Destroy","t":8,"sn":"Destroy$1","rt":$n[5].IEnumerator},{"a":1,"n":"FixedUpdate","t":8,"sn":"FixedUpdate","rt":$n[1].Void},{"a":1,"n":"Move","t":8,"sn":"Move","rt":$n[1].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"a":2,"n":"TakeDamage","t":8,"pi":[{"n":"amount","pt":$n[1].Int32,"ps":0}],"sn":"TakeDamage","rt":$n[1].Void,"p":[$n[1].Int32]},{"a":2,"n":"IsDead","t":16,"rt":$n[1].Boolean,"g":{"a":2,"n":"get_IsDead","t":8,"rt":$n[1].Boolean,"fg":"IsDead","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsDead"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"balance","t":4,"rt":BalanceController,"sn":"balance"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"body","t":4,"rt":$n[0].Rigidbody2D,"sn":"body"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"checkGround","t":4,"rt":CheckGround,"sn":"checkGround"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"currentHP","t":4,"rt":$n[1].Int32,"sn":"currentHP","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deadSFX","t":4,"rt":$n[0].AudioClip,"sn":"deadSFX"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"isDead","t":4,"rt":$n[1].Boolean,"sn":"isDead","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"jump","t":4,"rt":$n[0].GameObject,"sn":"jump"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"leftHand","t":4,"rt":$n[0].HingeJoint2D,"sn":"leftHand"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"leftLeg","t":4,"rt":$n[0].HingeJoint2D,"sn":"leftLeg"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"maxForce","t":4,"rt":$n[0].Vector2,"sn":"maxForce"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"maxHP","t":4,"rt":$n[1].Int32,"sn":"maxHP","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"minForce","t":4,"rt":$n[0].Vector2,"sn":"minForce"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pieces","t":4,"rt":$n[2].List$1(Piece),"sn":"pieces"},{"at":[new UnityEngine.HeaderAttribute("Point"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pointPrefab","t":4,"rt":$n[0].GameObject,"sn":"pointPrefab"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rightHand","t":4,"rt":$n[0].HingeJoint2D,"sn":"rightHand"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rightLeg","t":4,"rt":$n[0].HingeJoint2D,"sn":"rightLeg"},{"at":[new UnityEngine.HeaderAttribute("Move"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"speed","t":4,"rt":$n[1].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MonsterController end.*/

    /*Piece start.*/
    $m("Piece", function () { return {"att":1057033,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Joint","t":4,"rt":$n[0].Joint2D,"sn":"Joint"},{"a":2,"n":"Rb","t":4,"rt":$n[0].Rigidbody2D,"sn":"Rb"}]}; }, $n);
    /*Piece end.*/

    /*DefenseController start.*/
    $m("DefenseController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Action","t":8,"pi":[{"n":"position","pt":$n[0].Vector2,"ps":0}],"sn":"Action","rt":$n[1].Void,"p":[$n[0].Vector2]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[1].Void},{"a":1,"n":"CellToWorld","t":8,"pi":[{"n":"cell","pt":$n[0].Vector2Int,"ps":0}],"sn":"CellToWorld","rt":$n[0].Vector3,"p":[$n[0].Vector2Int]},{"a":1,"n":"ChangeBlockType","t":8,"pi":[{"n":"type","pt":BlockType,"ps":0}],"sn":"ChangeBlockType","rt":$n[1].Void,"p":[BlockType]},{"a":1,"n":"CheckInput","t":8,"sn":"CheckInput","rt":$n[1].Void},{"a":3,"n":"Spawn","t":8,"pi":[{"n":"position","pt":$n[0].Vector2,"ps":0}],"sn":"Spawn","rt":$n[1].Void,"p":[$n[0].Vector2]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":1,"n":"WorldToCell","t":8,"pi":[{"n":"world","pt":$n[0].Vector2,"ps":0}],"sn":"WorldToCell","rt":$n[0].Vector2Int,"p":[$n[0].Vector2]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"blockTypes","t":4,"rt":$n[2].List$1(BlockType),"sn":"blockTypes"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"buildTut","t":4,"rt":$n[0].GameObject,"sn":"buildTut"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cellSize","t":4,"rt":$n[1].Single,"sn":"cellSize","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"clickSound","t":4,"rt":$n[0].AudioClip,"sn":"clickSound"},{"a":1,"n":"currentType","t":4,"rt":BlockType,"sn":"currentType"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"offset","t":4,"rt":$n[0].Vector2,"sn":"offset"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"optionTut","t":4,"rt":$n[0].GameObject,"sn":"optionTut"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"putSound","t":4,"rt":$n[0].AudioClip,"sn":"putSound"},{"at":[new UnityEngine.HeaderAttribute("Block"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"world","t":4,"rt":$n[0].Transform,"sn":"world"}]}; }, $n);
    /*DefenseController end.*/

    /*BlockType start.*/
    $m("BlockType", function () { return {"att":1057033,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Button","t":4,"rt":$n[3].Button,"sn":"Button"},{"a":2,"n":"Prefab","t":4,"rt":$n[0].GameObject,"sn":"Prefab"},{"a":2,"n":"Selected","t":4,"rt":$n[3].Image,"sn":"Selected"},{"a":2,"n":"blockSize","t":4,"rt":$n[0].Vector2,"sn":"blockSize"}]}; }, $n);
    /*BlockType end.*/

    /*DropController start.*/
    $m("DropController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"CheckInput","t":8,"sn":"CheckInput","rt":$n[1].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void}]}; }, $n);
    /*DropController end.*/

    /*FightController start.*/
    $m("FightController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"v":true,"a":2,"n":"Action","t":8,"pi":[{"n":"position","pt":$n[0].Vector2,"ps":0},{"n":"rotation","pt":$n[0].Quaternion,"ps":1}],"sn":"Action","rt":$n[1].Void,"p":[$n[0].Vector2,$n[0].Quaternion]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[1].Void},{"a":1,"n":"CreateNewSpawn","t":8,"sn":"CreateNewSpawn","rt":$n[0].GameObject},{"a":1,"n":"GetFreeSpawn","t":8,"sn":"GetFreeSpawn","rt":$n[0].GameObject},{"v":true,"a":3,"n":"Spawn","t":8,"pi":[{"n":"position","pt":$n[0].Vector2,"ps":0},{"n":"rotation","pt":$n[0].Quaternion,"ps":1}],"sn":"Spawn","rt":$n[1].Void,"p":[$n[0].Vector2,$n[0].Quaternion]},{"a":2,"n":"Pool","t":16,"rt":$n[2].Queue$1(UnityEngine.GameObject),"g":{"a":2,"n":"get_Pool","t":8,"rt":$n[2].Queue$1(UnityEngine.GameObject),"fg":"Pool"},"fn":"Pool"},{"at":[new UnityEngine.HeaderAttribute("Spawn"),new UnityEngine.SerializeFieldAttribute()],"a":3,"n":"attackSound","t":4,"rt":$n[0].AudioClip,"sn":"attackSound"},{"a":1,"n":"pool","t":4,"rt":$n[2].Queue$1(UnityEngine.GameObject),"sn":"pool"},{"at":[new UnityEngine.HeaderAttribute("Pool"),new UnityEngine.SerializeFieldAttribute()],"a":3,"n":"poolParent","t":4,"rt":$n[0].Transform,"sn":"poolParent"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":3,"n":"spawnPrefab","t":4,"rt":$n[0].GameObject,"sn":"spawnPrefab"}]}; }, $n);
    /*FightController end.*/

    /*ShootController start.*/
    $m("ShootController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"ov":true,"a":2,"n":"Action","t":8,"pi":[{"n":"position","pt":$n[0].Vector2,"ps":0},{"n":"rotation","pt":$n[0].Quaternion,"ps":1}],"sn":"Action","rt":$n[1].Void,"p":[$n[0].Vector2,$n[0].Quaternion]},{"a":1,"n":"Animation","t":8,"sn":"Animation","rt":$n[5].IEnumerator},{"a":1,"n":"CheckInput","t":8,"sn":"CheckInput","rt":$n[1].Void},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[1].Void},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[1].Void},{"ov":true,"a":3,"n":"Spawn","t":8,"pi":[{"n":"position","pt":$n[0].Vector2,"ps":0},{"n":"rotation","pt":$n[0].Quaternion,"ps":1}],"sn":"Spawn","rt":$n[1].Void,"p":[$n[0].Vector2,$n[0].Quaternion]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":1,"n":"WaitForCD","t":8,"sn":"WaitForCD","rt":$n[5].IEnumerator},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"CD","t":4,"rt":$n[1].Single,"sn":"CD","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"currentMonster","t":4,"rt":MonsterController,"sn":"currentMonster"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"effect","t":4,"rt":$n[0].ParticleSystem,"sn":"effect"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"left","t":4,"rt":$n[0].HingeJoint2D,"sn":"left"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"onCD","t":4,"rt":$n[1].Boolean,"sn":"onCD","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"right","t":4,"rt":$n[0].HingeJoint2D,"sn":"right"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startPos","t":4,"rt":$n[0].Transform,"sn":"startPos"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"timeMotor","t":4,"rt":$n[1].Single,"sn":"timeMotor","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*ShootController end.*/

    /*PlayerController start.*/
    $m("PlayerController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Dead","t":8,"sn":"Dead","rt":$n[1].Void},{"a":1,"n":"OnTriggerEnter2D","t":8,"pi":[{"n":"collision","pt":$n[0].Collider2D,"ps":0}],"sn":"OnTriggerEnter2D","rt":$n[1].Void,"p":[$n[0].Collider2D]},{"a":2,"n":"TakeDamage","t":8,"pi":[{"n":"amount","pt":$n[1].Int32,"ps":0}],"sn":"TakeDamage","rt":$n[1].Void,"p":[$n[1].Int32]},{"a":2,"n":"Fight","t":16,"rt":FightController,"g":{"a":2,"n":"get_Fight","t":8,"rt":FightController,"fg":"Fight"},"fn":"Fight"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":3,"n":"attackTut","t":4,"rt":$n[0].GameObject,"sn":"attackTut"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"clickSound","t":4,"rt":$n[0].AudioClip,"sn":"clickSound"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deadSFX","t":4,"rt":$n[0].AudioClip,"sn":"deadSFX"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"fight","t":4,"rt":FightController,"sn":"fight"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"head","t":4,"rt":$n[0].TargetJoint2D,"sn":"head"},{"a":1,"n":"isDead","t":4,"rt":$n[1].Boolean,"sn":"isDead","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"maxForce","t":4,"rt":$n[0].Vector2,"sn":"maxForce"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"minForce","t":4,"rt":$n[0].Vector2,"sn":"minForce"},{"at":[new UnityEngine.HeaderAttribute("Tut"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"optionTut","t":4,"rt":$n[0].GameObject,"sn":"optionTut"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pieces","t":4,"rt":$n[2].List$1(Piece),"sn":"pieces"}]}; }, $n);
    /*PlayerController end.*/

    /*BulletController start.*/
    $m("BulletController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"LifeTime","t":8,"sn":"LifeTime","rt":$n[5].IEnumerator},{"a":1,"n":"Move","t":8,"sn":"Move","rt":$n[1].Void},{"a":1,"n":"OnCollisionEnter2D","t":8,"pi":[{"n":"collision","pt":$n[0].Collision2D,"ps":0}],"sn":"OnCollisionEnter2D","rt":$n[1].Void,"p":[$n[0].Collision2D]},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[1].Void},{"a":1,"n":"ReturnToPool","t":8,"sn":"ReturnToPool","rt":$n[1].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bloodPrefab","t":4,"rt":$n[0].GameObject,"sn":"bloodPrefab"},{"a":1,"n":"controller","t":4,"rt":ShootController,"sn":"controller"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"damage","t":4,"rt":$n[1].Int32,"sn":"damage","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hit","t":4,"rt":$n[1].Boolean,"sn":"hit","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hitMonsterSound","t":4,"rt":$n[0].AudioClip,"sn":"hitMonsterSound"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hitSound","t":4,"rt":$n[0].AudioClip,"sn":"hitSound"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lifeTime","t":4,"rt":$n[1].Single,"sn":"lifeTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"pool","t":4,"rt":$n[2].Queue$1(UnityEngine.GameObject),"sn":"pool"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"speed","t":4,"rt":$n[1].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*BulletController end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*DG.Tweening.DOTweenModuleSprite start.*/
    $m("DG.Tweening.DOTweenModuleSprite", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"DOBlendableColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].SpriteRenderer,"ps":0},{"n":"endValue","pt":$n[0].Color,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOBlendableColor","rt":$n[6].Tweener,"p":[$n[0].SpriteRenderer,$n[0].Color,$n[1].Single]},{"a":2,"n":"DOColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].SpriteRenderer,"ps":0},{"n":"endValue","pt":$n[0].Color,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOColor","rt":$n[7].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[0].SpriteRenderer,$n[0].Color,$n[1].Single]},{"a":2,"n":"DOFade","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].SpriteRenderer,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOFade","rt":$n[7].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[0].SpriteRenderer,$n[1].Single,$n[1].Single]},{"a":2,"n":"DOGradientColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].SpriteRenderer,"ps":0},{"n":"gradient","pt":pc.ColorGradient,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOGradientColor","rt":$n[6].Sequence,"p":[$n[0].SpriteRenderer,pc.ColorGradient,$n[1].Single]}]}; }, $n);
    /*DG.Tweening.DOTweenModuleSprite end.*/

    /*DG.Tweening.DOTweenModuleUI start.*/
    $m("DG.Tweening.DOTweenModuleUI", function () { return {"nested":[$n[6].DOTweenModuleUI.Utils],"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"DOAnchorMax","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOAnchorMax","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[0].Vector2,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOAnchorMin","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOAnchorMin","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[0].Vector2,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOAnchorPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOAnchorPos","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[0].Vector2,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOAnchorPos3D","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Vector3,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOAnchorPos3D","rt":$n[7].TweenerCore$3(UnityEngine.Vector3,UnityEngine.Vector3,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[0].Vector3,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOAnchorPos3DX","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOAnchorPos3DX","rt":$n[7].TweenerCore$3(UnityEngine.Vector3,UnityEngine.Vector3,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[1].Single,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOAnchorPos3DY","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOAnchorPos3DY","rt":$n[7].TweenerCore$3(UnityEngine.Vector3,UnityEngine.Vector3,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[1].Single,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOAnchorPos3DZ","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOAnchorPos3DZ","rt":$n[7].TweenerCore$3(UnityEngine.Vector3,UnityEngine.Vector3,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[1].Single,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOAnchorPosX","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOAnchorPosX","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[1].Single,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOAnchorPosY","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOAnchorPosY","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[1].Single,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOBlendableColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Graphic,"ps":0},{"n":"endValue","pt":$n[0].Color,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOBlendableColor","rt":$n[6].Tweener,"p":[$n[3].Graphic,$n[0].Color,$n[1].Single]},{"a":2,"n":"DOBlendableColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Image,"ps":0},{"n":"endValue","pt":$n[0].Color,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOBlendableColor$1","rt":$n[6].Tweener,"p":[$n[3].Image,$n[0].Color,$n[1].Single]},{"a":2,"n":"DOBlendableColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Text,"ps":0},{"n":"endValue","pt":$n[0].Color,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOBlendableColor$2","rt":$n[6].Tweener,"p":[$n[3].Text,$n[0].Color,$n[1].Single]},{"a":2,"n":"DOColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Graphic,"ps":0},{"n":"endValue","pt":$n[0].Color,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOColor","rt":$n[7].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Graphic,$n[0].Color,$n[1].Single]},{"a":2,"n":"DOColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Image,"ps":0},{"n":"endValue","pt":$n[0].Color,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOColor$1","rt":$n[7].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Image,$n[0].Color,$n[1].Single]},{"a":2,"n":"DOColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Outline,"ps":0},{"n":"endValue","pt":$n[0].Color,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOColor$2","rt":$n[7].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Outline,$n[0].Color,$n[1].Single]},{"a":2,"n":"DOColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Text,"ps":0},{"n":"endValue","pt":$n[0].Color,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOColor$3","rt":$n[7].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Text,$n[0].Color,$n[1].Single]},{"a":2,"n":"DOCounter","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Text,"ps":0},{"n":"fromValue","pt":$n[1].Int32,"ps":1},{"n":"endValue","pt":$n[1].Int32,"ps":2},{"n":"duration","pt":$n[1].Single,"ps":3},{"n":"addThousandsSeparator","dv":true,"o":true,"pt":$n[1].Boolean,"ps":4},{"n":"culture","dv":null,"o":true,"pt":$n[8].CultureInfo,"ps":5}],"sn":"DOCounter","rt":$n[7].TweenerCore$3(System.Int32,System.Int32,DG.Tweening.Plugins.Options.NoOptions),"p":[$n[3].Text,$n[1].Int32,$n[1].Int32,$n[1].Single,$n[1].Boolean,$n[8].CultureInfo]},{"a":2,"n":"DOFade","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].CanvasGroup,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOFade","rt":$n[7].TweenerCore$3(System.Single,System.Single,DG.Tweening.Plugins.Options.FloatOptions),"p":[$n[0].CanvasGroup,$n[1].Single,$n[1].Single]},{"a":2,"n":"DOFade","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Graphic,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOFade$1","rt":$n[7].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Graphic,$n[1].Single,$n[1].Single]},{"a":2,"n":"DOFade","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Image,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOFade$2","rt":$n[7].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Image,$n[1].Single,$n[1].Single]},{"a":2,"n":"DOFade","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Outline,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOFade$3","rt":$n[7].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Outline,$n[1].Single,$n[1].Single]},{"a":2,"n":"DOFade","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Text,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOFade$4","rt":$n[7].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Text,$n[1].Single,$n[1].Single]},{"a":2,"n":"DOFillAmount","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Image,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOFillAmount","rt":$n[7].TweenerCore$3(System.Single,System.Single,DG.Tweening.Plugins.Options.FloatOptions),"p":[$n[3].Image,$n[1].Single,$n[1].Single]},{"a":2,"n":"DOFlexibleSize","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].LayoutElement,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOFlexibleSize","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[3].LayoutElement,$n[0].Vector2,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOGradientColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Image,"ps":0},{"n":"gradient","pt":pc.ColorGradient,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOGradientColor","rt":$n[6].Sequence,"p":[$n[3].Image,pc.ColorGradient,$n[1].Single]},{"a":2,"n":"DOHorizontalNormalizedPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].ScrollRect,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOHorizontalNormalizedPos","rt":$n[6].Tweener,"p":[$n[3].ScrollRect,$n[1].Single,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOJumpAnchorPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"jumpPower","pt":$n[1].Single,"ps":2},{"n":"numJumps","pt":$n[1].Int32,"ps":3},{"n":"duration","pt":$n[1].Single,"ps":4},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":5}],"sn":"DOJumpAnchorPos","rt":$n[6].Sequence,"p":[$n[0].RectTransform,$n[0].Vector2,$n[1].Single,$n[1].Int32,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOMinSize","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].LayoutElement,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOMinSize","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[3].LayoutElement,$n[0].Vector2,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DONormalizedPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].ScrollRect,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DONormalizedPos","rt":$n[6].Tweener,"p":[$n[3].ScrollRect,$n[0].Vector2,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOPivot","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOPivot","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[0].Vector2,$n[1].Single]},{"a":2,"n":"DOPivotX","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOPivotX","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[1].Single,$n[1].Single]},{"a":2,"n":"DOPivotY","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOPivotY","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[1].Single,$n[1].Single]},{"a":2,"n":"DOPreferredSize","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].LayoutElement,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOPreferredSize","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[3].LayoutElement,$n[0].Vector2,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOPunchAnchorPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"punch","pt":$n[0].Vector2,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"vibrato","dv":10,"o":true,"pt":$n[1].Int32,"ps":3},{"n":"elasticity","dv":1.0,"o":true,"pt":$n[1].Single,"ps":4},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":5}],"sn":"DOPunchAnchorPos","rt":$n[6].Tweener,"p":[$n[0].RectTransform,$n[0].Vector2,$n[1].Single,$n[1].Int32,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOScale","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Outline,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOScale","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[3].Outline,$n[0].Vector2,$n[1].Single]},{"a":2,"n":"DOShakeAnchorPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"duration","pt":$n[1].Single,"ps":1},{"n":"strength","dv":100.0,"o":true,"pt":$n[1].Single,"ps":2},{"n":"vibrato","dv":10,"o":true,"pt":$n[1].Int32,"ps":3},{"n":"randomness","dv":90.0,"o":true,"pt":$n[1].Single,"ps":4},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":5},{"n":"fadeOut","dv":true,"o":true,"pt":$n[1].Boolean,"ps":6},{"n":"randomnessMode","dv":0,"o":true,"pt":$n[6].ShakeRandomnessMode,"ps":7}],"sn":"DOShakeAnchorPos","rt":$n[6].Tweener,"p":[$n[0].RectTransform,$n[1].Single,$n[1].Single,$n[1].Int32,$n[1].Single,$n[1].Boolean,$n[1].Boolean,$n[6].ShakeRandomnessMode]},{"a":2,"n":"DOShakeAnchorPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"duration","pt":$n[1].Single,"ps":1},{"n":"strength","pt":$n[0].Vector2,"ps":2},{"n":"vibrato","dv":10,"o":true,"pt":$n[1].Int32,"ps":3},{"n":"randomness","dv":90.0,"o":true,"pt":$n[1].Single,"ps":4},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":5},{"n":"fadeOut","dv":true,"o":true,"pt":$n[1].Boolean,"ps":6},{"n":"randomnessMode","dv":0,"o":true,"pt":$n[6].ShakeRandomnessMode,"ps":7}],"sn":"DOShakeAnchorPos$1","rt":$n[6].Tweener,"p":[$n[0].RectTransform,$n[1].Single,$n[0].Vector2,$n[1].Int32,$n[1].Single,$n[1].Boolean,$n[1].Boolean,$n[6].ShakeRandomnessMode]},{"a":2,"n":"DOShapeCircle","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"center","pt":$n[0].Vector2,"ps":1},{"n":"endValueDegrees","pt":$n[1].Single,"ps":2},{"n":"duration","pt":$n[1].Single,"ps":3},{"n":"relativeCenter","dv":false,"o":true,"pt":$n[1].Boolean,"ps":4},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":5}],"sn":"DOShapeCircle","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.CircleOptions),"p":[$n[0].RectTransform,$n[0].Vector2,$n[1].Single,$n[1].Single,$n[1].Boolean,$n[1].Boolean]},{"a":2,"n":"DOSizeDelta","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOSizeDelta","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].RectTransform,$n[0].Vector2,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOText","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Text,"ps":0},{"n":"endValue","pt":$n[1].String,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"richTextEnabled","dv":true,"o":true,"pt":$n[1].Boolean,"ps":3},{"n":"scrambleMode","dv":0,"o":true,"pt":$n[6].ScrambleMode,"ps":4},{"n":"scrambleChars","dv":null,"o":true,"pt":$n[1].String,"ps":5}],"sn":"DOText","rt":$n[7].TweenerCore$3(System.String,System.String,DG.Tweening.Plugins.Options.StringOptions),"p":[$n[3].Text,$n[1].String,$n[1].Single,$n[1].Boolean,$n[6].ScrambleMode,$n[1].String]},{"a":2,"n":"DOValue","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Slider,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOValue","rt":$n[7].TweenerCore$3(System.Single,System.Single,DG.Tweening.Plugins.Options.FloatOptions),"p":[$n[3].Slider,$n[1].Single,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"DOVerticalNormalizedPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].ScrollRect,"ps":0},{"n":"endValue","pt":$n[1].Single,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":3}],"sn":"DOVerticalNormalizedPos","rt":$n[6].Tweener,"p":[$n[3].ScrollRect,$n[1].Single,$n[1].Single,$n[1].Boolean]}]}; }, $n);
    /*DG.Tweening.DOTweenModuleUI end.*/

    /*DG.Tweening.DOTweenModuleUI+Utils start.*/
    $m("DG.Tweening.DOTweenModuleUI.Utils", function () { return {"td":$n[6].DOTweenModuleUI,"att":1048962,"a":2,"s":true,"m":[{"a":2,"n":"SwitchToRectTransform","is":true,"t":8,"pi":[{"n":"from","pt":$n[0].RectTransform,"ps":0},{"n":"to","pt":$n[0].RectTransform,"ps":1}],"sn":"SwitchToRectTransform","rt":$n[0].Vector2,"p":[$n[0].RectTransform,$n[0].RectTransform]}]}; }, $n);
    /*DG.Tweening.DOTweenModuleUI+Utils end.*/

    /*DG.Tweening.DOTweenModuleUnityVersion start.*/
    $m("DG.Tweening.DOTweenModuleUnityVersion", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"DOGradientColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].Material,"ps":0},{"n":"gradient","pt":pc.ColorGradient,"ps":1},{"n":"duration","pt":$n[1].Single,"ps":2}],"sn":"DOGradientColor","rt":$n[6].Sequence,"p":[$n[0].Material,pc.ColorGradient,$n[1].Single]},{"a":2,"n":"DOGradientColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].Material,"ps":0},{"n":"gradient","pt":pc.ColorGradient,"ps":1},{"n":"property","pt":$n[1].String,"ps":2},{"n":"duration","pt":$n[1].Single,"ps":3}],"sn":"DOGradientColor$1","rt":$n[6].Sequence,"p":[$n[0].Material,pc.ColorGradient,$n[1].String,$n[1].Single]},{"a":2,"n":"DOOffset","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].Material,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"propertyID","pt":$n[1].Int32,"ps":2},{"n":"duration","pt":$n[1].Single,"ps":3}],"sn":"DOOffset","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].Material,$n[0].Vector2,$n[1].Int32,$n[1].Single]},{"a":2,"n":"DOTiling","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].Material,"ps":0},{"n":"endValue","pt":$n[0].Vector2,"ps":1},{"n":"propertyID","pt":$n[1].Int32,"ps":2},{"n":"duration","pt":$n[1].Single,"ps":3}],"sn":"DOTiling","rt":$n[7].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[0].Material,$n[0].Vector2,$n[1].Int32,$n[1].Single]},{"a":2,"n":"WaitForCompletion","is":true,"t":8,"pi":[{"n":"t","pt":$n[6].Tween,"ps":0},{"n":"returnCustomYieldInstruction","pt":$n[1].Boolean,"ps":1}],"sn":"WaitForCompletion","rt":$n[0].CustomYieldInstruction,"p":[$n[6].Tween,$n[1].Boolean]},{"a":2,"n":"WaitForElapsedLoops","is":true,"t":8,"pi":[{"n":"t","pt":$n[6].Tween,"ps":0},{"n":"elapsedLoops","pt":$n[1].Int32,"ps":1},{"n":"returnCustomYieldInstruction","pt":$n[1].Boolean,"ps":2}],"sn":"WaitForElapsedLoops","rt":$n[0].CustomYieldInstruction,"p":[$n[6].Tween,$n[1].Int32,$n[1].Boolean]},{"a":2,"n":"WaitForKill","is":true,"t":8,"pi":[{"n":"t","pt":$n[6].Tween,"ps":0},{"n":"returnCustomYieldInstruction","pt":$n[1].Boolean,"ps":1}],"sn":"WaitForKill","rt":$n[0].CustomYieldInstruction,"p":[$n[6].Tween,$n[1].Boolean]},{"a":2,"n":"WaitForPosition","is":true,"t":8,"pi":[{"n":"t","pt":$n[6].Tween,"ps":0},{"n":"position","pt":$n[1].Single,"ps":1},{"n":"returnCustomYieldInstruction","pt":$n[1].Boolean,"ps":2}],"sn":"WaitForPosition","rt":$n[0].CustomYieldInstruction,"p":[$n[6].Tween,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"WaitForRewind","is":true,"t":8,"pi":[{"n":"t","pt":$n[6].Tween,"ps":0},{"n":"returnCustomYieldInstruction","pt":$n[1].Boolean,"ps":1}],"sn":"WaitForRewind","rt":$n[0].CustomYieldInstruction,"p":[$n[6].Tween,$n[1].Boolean]},{"a":2,"n":"WaitForStart","is":true,"t":8,"pi":[{"n":"t","pt":$n[6].Tween,"ps":0},{"n":"returnCustomYieldInstruction","pt":$n[1].Boolean,"ps":1}],"sn":"WaitForStart","rt":$n[0].CustomYieldInstruction,"p":[$n[6].Tween,$n[1].Boolean]}]}; }, $n);
    /*DG.Tweening.DOTweenModuleUnityVersion end.*/

    /*DG.Tweening.DOTweenCYInstruction start.*/
    $m("DG.Tweening.DOTweenCYInstruction", function () { return {"nested":[$n[6].DOTweenCYInstruction.WaitForCompletion,$n[6].DOTweenCYInstruction.WaitForRewind,$n[6].DOTweenCYInstruction.WaitForKill,$n[6].DOTweenCYInstruction.WaitForElapsedLoops,$n[6].DOTweenCYInstruction.WaitForPosition,$n[6].DOTweenCYInstruction.WaitForStart],"att":1048961,"a":2,"s":true}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForCompletion start.*/
    $m("DG.Tweening.DOTweenCYInstruction.WaitForCompletion", function () { return {"td":$n[6].DOTweenCYInstruction,"att":1048578,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[6].Tween],"pi":[{"n":"tween","pt":$n[6].Tween,"ps":0}],"sn":"ctor"},{"ov":true,"a":2,"n":"keepWaiting","t":16,"rt":$n[1].Boolean,"g":{"ov":true,"a":2,"n":"get_keepWaiting","t":8,"rt":$n[1].Boolean,"fg":"keepWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"keepWaiting"},{"a":1,"n":"t","t":4,"rt":$n[6].Tween,"sn":"t","ro":true}]}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction+WaitForCompletion end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForRewind start.*/
    $m("DG.Tweening.DOTweenCYInstruction.WaitForRewind", function () { return {"td":$n[6].DOTweenCYInstruction,"att":1048578,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[6].Tween],"pi":[{"n":"tween","pt":$n[6].Tween,"ps":0}],"sn":"ctor"},{"ov":true,"a":2,"n":"keepWaiting","t":16,"rt":$n[1].Boolean,"g":{"ov":true,"a":2,"n":"get_keepWaiting","t":8,"rt":$n[1].Boolean,"fg":"keepWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"keepWaiting"},{"a":1,"n":"t","t":4,"rt":$n[6].Tween,"sn":"t","ro":true}]}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction+WaitForRewind end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForKill start.*/
    $m("DG.Tweening.DOTweenCYInstruction.WaitForKill", function () { return {"td":$n[6].DOTweenCYInstruction,"att":1048578,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[6].Tween],"pi":[{"n":"tween","pt":$n[6].Tween,"ps":0}],"sn":"ctor"},{"ov":true,"a":2,"n":"keepWaiting","t":16,"rt":$n[1].Boolean,"g":{"ov":true,"a":2,"n":"get_keepWaiting","t":8,"rt":$n[1].Boolean,"fg":"keepWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"keepWaiting"},{"a":1,"n":"t","t":4,"rt":$n[6].Tween,"sn":"t","ro":true}]}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction+WaitForKill end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForElapsedLoops start.*/
    $m("DG.Tweening.DOTweenCYInstruction.WaitForElapsedLoops", function () { return {"td":$n[6].DOTweenCYInstruction,"att":1048578,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[6].Tween,$n[1].Int32],"pi":[{"n":"tween","pt":$n[6].Tween,"ps":0},{"n":"elapsedLoops","pt":$n[1].Int32,"ps":1}],"sn":"ctor"},{"ov":true,"a":2,"n":"keepWaiting","t":16,"rt":$n[1].Boolean,"g":{"ov":true,"a":2,"n":"get_keepWaiting","t":8,"rt":$n[1].Boolean,"fg":"keepWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"keepWaiting"},{"a":1,"n":"elapsedLoops","t":4,"rt":$n[1].Int32,"sn":"elapsedLoops","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"t","t":4,"rt":$n[6].Tween,"sn":"t","ro":true}]}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction+WaitForElapsedLoops end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForPosition start.*/
    $m("DG.Tweening.DOTweenCYInstruction.WaitForPosition", function () { return {"td":$n[6].DOTweenCYInstruction,"att":1048578,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[6].Tween,$n[1].Single],"pi":[{"n":"tween","pt":$n[6].Tween,"ps":0},{"n":"position","pt":$n[1].Single,"ps":1}],"sn":"ctor"},{"ov":true,"a":2,"n":"keepWaiting","t":16,"rt":$n[1].Boolean,"g":{"ov":true,"a":2,"n":"get_keepWaiting","t":8,"rt":$n[1].Boolean,"fg":"keepWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"keepWaiting"},{"a":1,"n":"position","t":4,"rt":$n[1].Single,"sn":"position","ro":true,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"t","t":4,"rt":$n[6].Tween,"sn":"t","ro":true}]}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction+WaitForPosition end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForStart start.*/
    $m("DG.Tweening.DOTweenCYInstruction.WaitForStart", function () { return {"td":$n[6].DOTweenCYInstruction,"att":1048578,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[6].Tween],"pi":[{"n":"tween","pt":$n[6].Tween,"ps":0}],"sn":"ctor"},{"ov":true,"a":2,"n":"keepWaiting","t":16,"rt":$n[1].Boolean,"g":{"ov":true,"a":2,"n":"get_keepWaiting","t":8,"rt":$n[1].Boolean,"fg":"keepWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"keepWaiting"},{"a":1,"n":"t","t":4,"rt":$n[6].Tween,"sn":"t","ro":true}]}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction+WaitForStart end.*/

    /*DG.Tweening.DOTweenModuleUtils start.*/
    $m("DG.Tweening.DOTweenModuleUtils", function () { return {"nested":[$n[6].DOTweenModuleUtils.Physics],"att":1048961,"a":2,"s":true,"m":[{"at":[new UnityEngine.Scripting.PreserveAttribute()],"a":2,"n":"Init","is":true,"t":8,"sn":"Init","rt":$n[1].Void},{"at":[new UnityEngine.Scripting.PreserveAttribute()],"a":1,"n":"Preserver","is":true,"t":8,"sn":"Preserver","rt":$n[1].Void},{"a":1,"n":"_initialized","is":true,"t":4,"rt":$n[1].Boolean,"sn":"_initialized","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*DG.Tweening.DOTweenModuleUtils end.*/

    /*DG.Tweening.DOTweenModuleUtils+Physics start.*/
    $m("DG.Tweening.DOTweenModuleUtils.Physics", function () { return {"td":$n[6].DOTweenModuleUtils,"att":1048962,"a":2,"s":true,"m":[{"at":[new UnityEngine.Scripting.PreserveAttribute()],"a":2,"n":"CreateDOTweenPathTween","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].MonoBehaviour,"ps":0},{"n":"tweenRigidbody","pt":$n[1].Boolean,"ps":1},{"n":"isLocal","pt":$n[1].Boolean,"ps":2},{"n":"path","pt":$n[9].Path,"ps":3},{"n":"duration","pt":$n[1].Single,"ps":4},{"n":"pathMode","pt":$n[6].PathMode,"ps":5}],"sn":"CreateDOTweenPathTween","rt":$n[7].TweenerCore$3(UnityEngine.Vector3,DG.Tweening.Plugins.Core.PathCore.Path,DG.Tweening.Plugins.Options.PathOptions),"p":[$n[0].MonoBehaviour,$n[1].Boolean,$n[1].Boolean,$n[9].Path,$n[1].Single,$n[6].PathMode]},{"at":[new UnityEngine.Scripting.PreserveAttribute()],"a":2,"n":"HasRigidbody","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].Component,"ps":0}],"sn":"HasRigidbody","rt":$n[1].Boolean,"p":[$n[0].Component],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"HasRigidbody2D","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].Component,"ps":0}],"sn":"HasRigidbody2D","rt":$n[1].Boolean,"p":[$n[0].Component],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"SetOrientationOnPath","is":true,"t":8,"pi":[{"n":"options","pt":$n[10].PathOptions,"ps":0},{"n":"t","pt":$n[6].Tween,"ps":1},{"n":"newRot","pt":$n[0].Quaternion,"ps":2},{"n":"trans","pt":$n[0].Transform,"ps":3}],"sn":"SetOrientationOnPath","rt":$n[1].Void,"p":[$n[10].PathOptions,$n[6].Tween,$n[0].Quaternion,$n[0].Transform]}]}; }, $n);
    /*DG.Tweening.DOTweenModuleUtils+Physics end.*/

    /*DG.Tweening.DOTweenAnimation start.*/
    $m("DG.Tweening.DOTweenAnimation", function () { return {"nested":[$n[6].DOTweenAnimation.AnimationType,$n[6].DOTweenAnimation.TargetType],"att":1048577,"a":2,"at":[new UnityEngine.AddComponentMenu.ctor("DOTween/DOTween Animation")],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[1].Void},{"a":2,"n":"CreateEditorPreview","t":8,"sn":"CreateEditorPreview","rt":$n[6].Tween},{"a":2,"n":"CreateTween","t":8,"pi":[{"n":"regenerateIfExists","dv":false,"o":true,"pt":$n[1].Boolean,"ps":0},{"n":"andPlay","dv":true,"o":true,"pt":$n[1].Boolean,"ps":1}],"sn":"CreateTween","rt":$n[1].Void,"p":[$n[1].Boolean,$n[1].Boolean]},{"ov":true,"a":2,"n":"DOComplete","t":8,"sn":"DOComplete","rt":$n[1].Void},{"ov":true,"a":2,"n":"DOKill","t":8,"sn":"DOKill","rt":$n[1].Void},{"a":2,"n":"DOKillAllById","t":8,"pi":[{"n":"id","pt":$n[1].String,"ps":0}],"sn":"DOKillAllById","rt":$n[1].Void,"p":[$n[1].String]},{"a":2,"n":"DOKillById","t":8,"pi":[{"n":"id","pt":$n[1].String,"ps":0}],"sn":"DOKillById","rt":$n[1].Void,"p":[$n[1].String]},{"ov":true,"a":2,"n":"DOPause","t":8,"sn":"DOPause","rt":$n[1].Void},{"a":2,"n":"DOPauseAllById","t":8,"pi":[{"n":"id","pt":$n[1].String,"ps":0}],"sn":"DOPauseAllById","rt":$n[1].Void,"p":[$n[1].String]},{"ov":true,"a":2,"n":"DOPlay","t":8,"sn":"DOPlay","rt":$n[1].Void},{"a":2,"n":"DOPlayAllById","t":8,"pi":[{"n":"id","pt":$n[1].String,"ps":0}],"sn":"DOPlayAllById","rt":$n[1].Void,"p":[$n[1].String]},{"ov":true,"a":2,"n":"DOPlayBackwards","t":8,"sn":"DOPlayBackwards","rt":$n[1].Void},{"a":2,"n":"DOPlayBackwardsAllById","t":8,"pi":[{"n":"id","pt":$n[1].String,"ps":0}],"sn":"DOPlayBackwardsAllById","rt":$n[1].Void,"p":[$n[1].String]},{"a":2,"n":"DOPlayBackwardsById","t":8,"pi":[{"n":"id","pt":$n[1].String,"ps":0}],"sn":"DOPlayBackwardsById","rt":$n[1].Void,"p":[$n[1].String]},{"a":2,"n":"DOPlayById","t":8,"pi":[{"n":"id","pt":$n[1].String,"ps":0}],"sn":"DOPlayById","rt":$n[1].Void,"p":[$n[1].String]},{"ov":true,"a":2,"n":"DOPlayForward","t":8,"sn":"DOPlayForward","rt":$n[1].Void},{"a":2,"n":"DOPlayForwardAllById","t":8,"pi":[{"n":"id","pt":$n[1].String,"ps":0}],"sn":"DOPlayForwardAllById","rt":$n[1].Void,"p":[$n[1].String]},{"a":2,"n":"DOPlayForwardById","t":8,"pi":[{"n":"id","pt":$n[1].String,"ps":0}],"sn":"DOPlayForwardById","rt":$n[1].Void,"p":[$n[1].String]},{"a":2,"n":"DOPlayNext","t":8,"sn":"DOPlayNext","rt":$n[1].Void},{"ov":true,"a":2,"n":"DORestart","t":8,"sn":"DORestart","rt":$n[1].Void},{"ov":true,"a":2,"n":"DORestart","t":8,"pi":[{"n":"fromHere","pt":$n[1].Boolean,"ps":0}],"sn":"DORestart$1","rt":$n[1].Void,"p":[$n[1].Boolean]},{"a":2,"n":"DORestartAllById","t":8,"pi":[{"n":"id","pt":$n[1].String,"ps":0}],"sn":"DORestartAllById","rt":$n[1].Void,"p":[$n[1].String]},{"a":2,"n":"DORestartById","t":8,"pi":[{"n":"id","pt":$n[1].String,"ps":0}],"sn":"DORestartById","rt":$n[1].Void,"p":[$n[1].String]},{"ov":true,"a":2,"n":"DORewind","t":8,"sn":"DORewind","rt":$n[1].Void},{"a":2,"n":"DORewindAllById","t":8,"pi":[{"n":"id","pt":$n[1].String,"ps":0}],"sn":"DORewindAllById","rt":$n[1].Void,"p":[$n[1].String]},{"a":2,"n":"DORewindAndPlayNext","t":8,"sn":"DORewindAndPlayNext","rt":$n[1].Void},{"ov":true,"a":2,"n":"DOTogglePause","t":8,"sn":"DOTogglePause","rt":$n[1].Void},{"a":1,"n":"Dispatch_OnReset","is":true,"t":8,"pi":[{"n":"anim","pt":$n[6].DOTweenAnimation,"ps":0}],"sn":"Dispatch_OnReset","rt":$n[1].Void,"p":[$n[6].DOTweenAnimation]},{"a":1,"n":"GetTweenGO","t":8,"sn":"GetTweenGO","rt":$n[0].GameObject},{"a":1,"n":"GetTweenTarget","t":8,"sn":"GetTweenTarget","rt":$n[0].GameObject},{"a":2,"n":"GetTweens","t":8,"sn":"GetTweens","rt":$n[2].List$1(DG.Tweening.Tween)},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[1].Void},{"a":1,"n":"ReEvaluateRelativeTween","t":8,"sn":"ReEvaluateRelativeTween","rt":$n[1].Void},{"a":2,"n":"RecreateTween","t":8,"sn":"RecreateTween","rt":$n[1].Void},{"a":2,"n":"RecreateTweenAndPlay","t":8,"sn":"RecreateTweenAndPlay","rt":$n[1].Void},{"a":1,"n":"Reset","t":8,"sn":"Reset","rt":$n[1].Void},{"a":2,"n":"RewindThenRecreateTween","t":8,"sn":"RewindThenRecreateTween","rt":$n[1].Void},{"a":2,"n":"RewindThenRecreateTweenAndPlay","t":8,"sn":"RewindThenRecreateTweenAndPlay","rt":$n[1].Void},{"a":2,"n":"SetAnimationTarget","t":8,"pi":[{"n":"tweenTarget","pt":$n[0].Component,"ps":0},{"n":"useTweenTargetGameObjectForGroupOperations","dv":true,"o":true,"pt":$n[1].Boolean,"ps":1}],"sn":"SetAnimationTarget","rt":$n[1].Void,"p":[$n[0].Component,$n[1].Boolean]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"a":2,"n":"TypeToDOTargetType","is":true,"t":8,"pi":[{"n":"t","pt":$n[1].Type,"ps":0}],"sn":"TypeToDOTargetType","rt":$n[6].DOTweenAnimation.TargetType,"p":[$n[1].Type],"box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":1,"n":"_playCount","t":4,"rt":$n[1].Int32,"sn":"_playCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_tweenAutoGenerationCalled","t":4,"rt":$n[1].Boolean,"sn":"_tweenAutoGenerationCalled","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"animationType","t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"animationType","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"autoGenerate","t":4,"rt":$n[1].Boolean,"sn":"autoGenerate","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"autoKill","t":4,"rt":$n[1].Boolean,"sn":"autoKill","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"autoPlay","t":4,"rt":$n[1].Boolean,"sn":"autoPlay","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"delay","t":4,"rt":$n[1].Single,"sn":"delay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"duration","t":4,"rt":$n[1].Single,"sn":"duration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"easeCurve","t":4,"rt":pc.AnimationCurve,"sn":"easeCurve"},{"a":2,"n":"easeType","t":4,"rt":$n[6].Ease,"sn":"easeType","box":function ($v) { return Bridge.box($v, DG.Tweening.Ease, System.Enum.toStringFn(DG.Tweening.Ease));}},{"a":2,"n":"endValueColor","t":4,"rt":$n[0].Color,"sn":"endValueColor"},{"a":2,"n":"endValueFloat","t":4,"rt":$n[1].Single,"sn":"endValueFloat","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"endValueRect","t":4,"rt":$n[0].Rect,"sn":"endValueRect"},{"a":2,"n":"endValueString","t":4,"rt":$n[1].String,"sn":"endValueString"},{"a":2,"n":"endValueTransform","t":4,"rt":$n[0].Transform,"sn":"endValueTransform"},{"a":2,"n":"endValueV2","t":4,"rt":$n[0].Vector2,"sn":"endValueV2"},{"a":2,"n":"endValueV3","t":4,"rt":$n[0].Vector3,"sn":"endValueV3"},{"a":2,"n":"forcedTargetType","t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"forcedTargetType","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"id","t":4,"rt":$n[1].String,"sn":"id"},{"a":2,"n":"isActive","t":4,"rt":$n[1].Boolean,"sn":"isActive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"isFrom","t":4,"rt":$n[1].Boolean,"sn":"isFrom","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"isIndependentUpdate","t":4,"rt":$n[1].Boolean,"sn":"isIndependentUpdate","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"isRelative","t":4,"rt":$n[1].Boolean,"sn":"isRelative","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"isValid","t":4,"rt":$n[1].Boolean,"sn":"isValid","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"loopType","t":4,"rt":$n[6].LoopType,"sn":"loopType","box":function ($v) { return Bridge.box($v, DG.Tweening.LoopType, System.Enum.toStringFn(DG.Tweening.LoopType));}},{"a":2,"n":"loops","t":4,"rt":$n[1].Int32,"sn":"loops","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"optionalBool0","t":4,"rt":$n[1].Boolean,"sn":"optionalBool0","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"optionalBool1","t":4,"rt":$n[1].Boolean,"sn":"optionalBool1","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"optionalFloat0","t":4,"rt":$n[1].Single,"sn":"optionalFloat0","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"optionalInt0","t":4,"rt":$n[1].Int32,"sn":"optionalInt0","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"optionalRotationMode","t":4,"rt":$n[6].RotateMode,"sn":"optionalRotationMode","box":function ($v) { return Bridge.box($v, DG.Tweening.RotateMode, System.Enum.toStringFn(DG.Tweening.RotateMode));}},{"a":2,"n":"optionalScrambleMode","t":4,"rt":$n[6].ScrambleMode,"sn":"optionalScrambleMode","box":function ($v) { return Bridge.box($v, DG.Tweening.ScrambleMode, System.Enum.toStringFn(DG.Tweening.ScrambleMode));}},{"a":2,"n":"optionalShakeRandomnessMode","t":4,"rt":$n[6].ShakeRandomnessMode,"sn":"optionalShakeRandomnessMode","box":function ($v) { return Bridge.box($v, DG.Tweening.ShakeRandomnessMode, System.Enum.toStringFn(DG.Tweening.ShakeRandomnessMode));}},{"a":2,"n":"optionalString","t":4,"rt":$n[1].String,"sn":"optionalString"},{"a":2,"n":"target","t":4,"rt":$n[0].Component,"sn":"target"},{"a":2,"n":"targetGO","t":4,"rt":$n[0].GameObject,"sn":"targetGO"},{"a":2,"n":"targetIsSelf","t":4,"rt":$n[1].Boolean,"sn":"targetIsSelf","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"targetType","t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"targetType","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"tweenTargetIsTargetGO","t":4,"rt":$n[1].Boolean,"sn":"tweenTargetIsTargetGO","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"useTargetAsV3","t":4,"rt":$n[1].Boolean,"sn":"useTargetAsV3","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"OnReset","is":true,"t":2,"ad":{"a":2,"n":"add_OnReset","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"addOnReset","rt":$n[1].Void,"p":[Function]},"r":{"a":2,"n":"remove_OnReset","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"removeOnReset","rt":$n[1].Void,"p":[Function]}}]}; }, $n);
    /*DG.Tweening.DOTweenAnimation end.*/

    /*DG.Tweening.DOTweenAnimation+AnimationType start.*/
    $m("DG.Tweening.DOTweenAnimation.AnimationType", function () { return {"td":$n[6].DOTweenAnimation,"att":258,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"CameraAspect","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"CameraAspect","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"CameraBackgroundColor","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"CameraBackgroundColor","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"CameraFieldOfView","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"CameraFieldOfView","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"CameraOrthoSize","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"CameraOrthoSize","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"CameraPixelRect","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"CameraPixelRect","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"CameraRect","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"CameraRect","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"Color","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"Color","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"Fade","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"Fade","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"LocalMove","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"LocalMove","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"LocalRotate","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"LocalRotate","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"Move","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"Move","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"None","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"None","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"PunchPosition","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"PunchPosition","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"PunchRotation","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"PunchRotation","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"PunchScale","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"PunchScale","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"Rotate","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"Rotate","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"Scale","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"Scale","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"ShakePosition","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"ShakePosition","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"ShakeRotation","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"ShakeRotation","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"ShakeScale","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"ShakeScale","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"Text","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"Text","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"UIWidthHeight","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"UIWidthHeight","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}}]}; }, $n);
    /*DG.Tweening.DOTweenAnimation+AnimationType end.*/

    /*DG.Tweening.DOTweenAnimation+TargetType start.*/
    $m("DG.Tweening.DOTweenAnimation.TargetType", function () { return {"td":$n[6].DOTweenAnimation,"att":258,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Camera","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Camera","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"CanvasGroup","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"CanvasGroup","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Image","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Image","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Light","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Light","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"RectTransform","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"RectTransform","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Renderer","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Renderer","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Rigidbody","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Rigidbody","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Rigidbody2D","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Rigidbody2D","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"SpriteRenderer","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"SpriteRenderer","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Text","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Text","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"TextMeshPro","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"TextMeshPro","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"TextMeshProUGUI","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"TextMeshProUGUI","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Transform","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Transform","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Unset","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Unset","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"tk2dBaseSprite","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"tk2dBaseSprite","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"tk2dTextMesh","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"tk2dTextMesh","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}}]}; }, $n);
    /*DG.Tweening.DOTweenAnimation+TargetType end.*/

    /*DG.Tweening.DOTweenAnimationExtensions start.*/
    $m("DG.Tweening.DOTweenAnimationExtensions", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"IsSameOrSubclassOf","is":true,"t":8,"pi":[{"n":"t","pt":$n[0].Component,"ps":0}],"tpc":1,"tprm":["T"],"sn":"IsSameOrSubclassOf","rt":$n[1].Boolean,"p":[$n[0].Component],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*DG.Tweening.DOTweenAnimationExtensions end.*/

    /*DG.Tweening.DOTweenProShortcuts start.*/
    $m("DG.Tweening.DOTweenProShortcuts", function () { return {"att":385,"a":2,"s":true,"m":[{"n":".cctor","t":1,"sn":"ctor","sm":true},{"a":2,"n":"DOSpiral","is":true,"t":8,"pi":[{"n":"target","pt":$n[0].Transform,"ps":0},{"n":"duration","pt":$n[1].Single,"ps":1},{"n":"axis","dv":null,"o":true,"pt":$n[1].Nullable$1(UnityEngine.Vector3),"ps":2},{"n":"mode","dv":0,"o":true,"pt":$n[6].SpiralMode,"ps":3},{"n":"speed","dv":1.0,"o":true,"pt":$n[1].Single,"ps":4},{"n":"frequency","dv":10.0,"o":true,"pt":$n[1].Single,"ps":5},{"n":"depth","dv":0.0,"o":true,"pt":$n[1].Single,"ps":6},{"n":"snapping","dv":false,"o":true,"pt":$n[1].Boolean,"ps":7}],"sn":"DOSpiral","rt":$n[6].Tweener,"p":[$n[0].Transform,$n[1].Single,$n[1].Nullable$1(UnityEngine.Vector3),$n[6].SpiralMode,$n[1].Single,$n[1].Single,$n[1].Single,$n[1].Boolean]}]}; }, $n);
    /*DG.Tweening.DOTweenProShortcuts end.*/

    }});
