if ( TRACE ) { TRACE( JSON.parse( '["AcidPixelIslands#init","AcidPixelIslands#ctor","AcidPixelIslands#Flood","AcidPixelIslands#FindCuts","AcidPixelIslands#Contains","AcidPixelIslands#WasDetached","AcidPixelIslands.Region#getDefaultValue","AcidPixelIslands.Region#ctor","AcidPixelIslands.Region#getHashCode","AcidPixelIslands.Region#equals","AcidPixelIslands.Region#$clone","AcidSpecimen#init","AcidSpecimen#SetErosionTimes","AcidSpecimen#NearestPixel","AcidSpecimen#RemoveAppendagePixel","AcidSpecimen#ContactIntact","AcidSpecimen#Liquid#get","AcidSpecimen#LiquidBounds#get","AcidSpecimen#init","AcidSpecimen#Select","AcidSpecimen#ReadLayer","AcidSpecimen#BuildAppendageColliders","AcidSpecimen#BuildPixels","AcidSpecimen#AddLayer","AcidSpecimen#BindConnections","AcidSpecimen#Detach","AcidSpecimen#CheckCut","AcidSpecimen#FitRemainingCollider","AcidSpecimen#SpawnBubble","AcidSpecimen#Update","AcidSpecimen#PickPart","AcidSpecimen#Corrode","AcidSpecimen#OnDestroy","AcidSpecimen.Part#init","ActiveOnActive#Start","ActiveOnClick#Start","AudioController#CreateIns","AudioController#Awake","AudioController#BootstrapPool","AudioController#Start","AudioController#PlaySFX","AudioController#GetFreeSource","AudioController#CreateNewSource","BodySprite#getDefaultValue","BodySprite#ctor","BodySprite#getHashCode","BodySprite#equals","BodySprite#$clone","BonkController#OnCollisionEnter2D","DG.Tweening.DOTweenAnimation#Dispatch_OnReset","DG.Tweening.DOTweenAnimation#TypeToDOTargetType","DG.Tweening.DOTweenAnimation#init","DG.Tweening.DOTweenAnimation#Awake","DG.Tweening.DOTweenAnimation#Start","DG.Tweening.DOTweenAnimation#Reset","DG.Tweening.DOTweenAnimation#OnDestroy","DG.Tweening.DOTweenAnimation#RewindThenRecreateTween","DG.Tweening.DOTweenAnimation#RewindThenRecreateTweenAndPlay","DG.Tweening.DOTweenAnimation#RecreateTween","DG.Tweening.DOTweenAnimation#RecreateTweenAndPlay","DG.Tweening.DOTweenAnimation#CreateTween","DG.Tweening.DOTweenAnimation#GetTweens","DG.Tweening.DOTweenAnimation#SetAnimationTarget","DG.Tweening.DOTweenAnimation#DOPlay","DG.Tweening.DOTweenAnimation#DOPlayBackwards","DG.Tweening.DOTweenAnimation#DOPlayForward","DG.Tweening.DOTweenAnimation#DOPause","DG.Tweening.DOTweenAnimation#DOTogglePause","DG.Tweening.DOTweenAnimation#DORewind","DG.Tweening.DOTweenAnimation#DORestart","DG.Tweening.DOTweenAnimation#DORestart$1","DG.Tweening.DOTweenAnimation#DOComplete","DG.Tweening.DOTweenAnimation#DOKill","DG.Tweening.DOTweenAnimation#DOPlayById","DG.Tweening.DOTweenAnimation#DOPlayAllById","DG.Tweening.DOTweenAnimation#DOPauseAllById","DG.Tweening.DOTweenAnimation#DOPlayBackwardsById","DG.Tweening.DOTweenAnimation#DOPlayBackwardsAllById","DG.Tweening.DOTweenAnimation#DOPlayForwardById","DG.Tweening.DOTweenAnimation#DOPlayForwardAllById","DG.Tweening.DOTweenAnimation#DOPlayNext","DG.Tweening.DOTweenAnimation#DORewindAndPlayNext","DG.Tweening.DOTweenAnimation#DORewindAllById","DG.Tweening.DOTweenAnimation#DORestartById","DG.Tweening.DOTweenAnimation#DORestartAllById","DG.Tweening.DOTweenAnimation#DOKillById","DG.Tweening.DOTweenAnimation#DOKillAllById","DG.Tweening.DOTweenAnimation#CreateEditorPreview","DG.Tweening.DOTweenAnimation#GetTweenGO","DG.Tweening.DOTweenAnimation#GetTweenTarget","DG.Tweening.DOTweenAnimation#ReEvaluateRelativeTween","DG.Tweening.DOTweenAnimationExtensions#IsSameOrSubclassOf","DG.Tweening.DOTweenCYInstruction.WaitForCompletion#keepWaiting#get","DG.Tweening.DOTweenCYInstruction.WaitForCompletion#ctor","DG.Tweening.DOTweenCYInstruction.WaitForElapsedLoops#keepWaiting#get","DG.Tweening.DOTweenCYInstruction.WaitForElapsedLoops#ctor","DG.Tweening.DOTweenCYInstruction.WaitForKill#keepWaiting#get","DG.Tweening.DOTweenCYInstruction.WaitForKill#ctor","DG.Tweening.DOTweenCYInstruction.WaitForPosition#keepWaiting#get","DG.Tweening.DOTweenCYInstruction.WaitForPosition#ctor","DG.Tweening.DOTweenCYInstruction.WaitForRewind#keepWaiting#get","DG.Tweening.DOTweenCYInstruction.WaitForRewind#ctor","DG.Tweening.DOTweenCYInstruction.WaitForStart#keepWaiting#get","DG.Tweening.DOTweenCYInstruction.WaitForStart#ctor","DG.Tweening.DOTweenModulePhysics2D#DOMove","DG.Tweening.DOTweenModulePhysics2D#DOMoveX","DG.Tweening.DOTweenModulePhysics2D#DOMoveY","DG.Tweening.DOTweenModulePhysics2D#DORotate","DG.Tweening.DOTweenModulePhysics2D#DOJump","DG.Tweening.DOTweenModulePhysics2D#DOPath","DG.Tweening.DOTweenModulePhysics2D#DOPath$1","DG.Tweening.DOTweenModulePhysics2D#DOLocalPath","DG.Tweening.DOTweenModulePhysics2D#DOLocalPath$1","DG.Tweening.DOTweenModuleSprite#DOColor","DG.Tweening.DOTweenModuleSprite#DOFade","DG.Tweening.DOTweenModuleSprite#DOGradientColor","DG.Tweening.DOTweenModuleSprite#DOBlendableColor","DG.Tweening.DOTweenModuleUI#DOFade","DG.Tweening.DOTweenModuleUI#DOFade$1","DG.Tweening.DOTweenModuleUI#DOFade$2","DG.Tweening.DOTweenModuleUI#DOFade$3","DG.Tweening.DOTweenModuleUI#DOFade$4","DG.Tweening.DOTweenModuleUI#DOColor","DG.Tweening.DOTweenModuleUI#DOColor$1","DG.Tweening.DOTweenModuleUI#DOColor$2","DG.Tweening.DOTweenModuleUI#DOColor$3","DG.Tweening.DOTweenModuleUI#DOFillAmount","DG.Tweening.DOTweenModuleUI#DOGradientColor","DG.Tweening.DOTweenModuleUI#DOFlexibleSize","DG.Tweening.DOTweenModuleUI#DOMinSize","DG.Tweening.DOTweenModuleUI#DOPreferredSize","DG.Tweening.DOTweenModuleUI#DOScale","DG.Tweening.DOTweenModuleUI#DOAnchorPos","DG.Tweening.DOTweenModuleUI#DOAnchorPosX","DG.Tweening.DOTweenModuleUI#DOAnchorPosY","DG.Tweening.DOTweenModuleUI#DOAnchorPos3D","DG.Tweening.DOTweenModuleUI#DOAnchorPos3DX","DG.Tweening.DOTweenModuleUI#DOAnchorPos3DY","DG.Tweening.DOTweenModuleUI#DOAnchorPos3DZ","DG.Tweening.DOTweenModuleUI#DOAnchorMax","DG.Tweening.DOTweenModuleUI#DOAnchorMin","DG.Tweening.DOTweenModuleUI#DOPivot","DG.Tweening.DOTweenModuleUI#DOPivotX","DG.Tweening.DOTweenModuleUI#DOPivotY","DG.Tweening.DOTweenModuleUI#DOSizeDelta","DG.Tweening.DOTweenModuleUI#DOPunchAnchorPos","DG.Tweening.DOTweenModuleUI#DOShakeAnchorPos","DG.Tweening.DOTweenModuleUI#DOShakeAnchorPos$1","DG.Tweening.DOTweenModuleUI#DOJumpAnchorPos","DG.Tweening.DOTweenModuleUI#DONormalizedPos","DG.Tweening.DOTweenModuleUI#DOHorizontalNormalizedPos","DG.Tweening.DOTweenModuleUI#DOVerticalNormalizedPos","DG.Tweening.DOTweenModuleUI#DOValue","DG.Tweening.DOTweenModuleUI#DOCounter","DG.Tweening.DOTweenModuleUI#DOText","DG.Tweening.DOTweenModuleUI#DOBlendableColor","DG.Tweening.DOTweenModuleUI#DOBlendableColor$1","DG.Tweening.DOTweenModuleUI#DOBlendableColor$2","DG.Tweening.DOTweenModuleUI#DOShapeCircle","DG.Tweening.DOTweenModuleUI.Utils#SwitchToRectTransform","DG.Tweening.DOTweenModuleUnityVersion#DOGradientColor","DG.Tweening.DOTweenModuleUnityVersion#DOGradientColor$1","DG.Tweening.DOTweenModuleUnityVersion#WaitForCompletion","DG.Tweening.DOTweenModuleUnityVersion#WaitForRewind","DG.Tweening.DOTweenModuleUnityVersion#WaitForKill","DG.Tweening.DOTweenModuleUnityVersion#WaitForElapsedLoops","DG.Tweening.DOTweenModuleUnityVersion#WaitForPosition","DG.Tweening.DOTweenModuleUnityVersion#WaitForStart","DG.Tweening.DOTweenModuleUnityVersion#DOOffset","DG.Tweening.DOTweenModuleUnityVersion#DOTiling","DG.Tweening.DOTweenModuleUtils#Init","DG.Tweening.DOTweenModuleUtils#Preserver","DG.Tweening.DOTweenModuleUtils.Physics#SetOrientationOnPath","DG.Tweening.DOTweenModuleUtils.Physics#HasRigidbody2D","DG.Tweening.DOTweenModuleUtils.Physics#HasRigidbody","DG.Tweening.DOTweenModuleUtils.Physics#CreateDOTweenPathTween","DG.Tweening.DOTweenProShortcuts#ctor","DG.Tweening.DOTweenProShortcuts#DOSpiral","DropPiece#OnCollisionEnter2D","DropPiece#ResetTag","ForestPointer#OnPointerDown","ForestPointer#OnBeginDrag","ForestPointer#OnDrag","ForestPointer#Update","ForestPointer#OnEndDrag","ForestPointer#OnPointerUp","ForestPointer#OnDisable","GameController#ApplyVariant","GameController#HandPoint","GameController#Awake","GameController#Start","GameController#Choose","GameController#Fuse","GameController#Press","GameController#Move","GameController#Release","GameController#OnSawPartDetached","GameController#KillMonster","GameController#FinishSaw","GameController#Update","GameController#LateUpdate","GameController#FinishAcid","JointedSpecimen#init","JointedSpecimen#SetBox","JointedSpecimen#init","JointedSpecimen#PhysicsPoint","JointedSpecimen#Begin","JointedSpecimen#Boundary","JointedSpecimen#IsTorso","JointedSpecimen#BaseCollider","JointedSpecimen#TryGetGrabPoint","JointedSpecimen#TransferGrip","JointedSpecimen#DetachFragment","JointedSpecimen#AddPartCollider","JointedSpecimen#FitBoundaries","JointedSpecimen#Grab","JointedSpecimen#Drag","JointedSpecimen#UpdateGrip","JointedSpecimen#Release","JointedSpecimen#IsSuspended","JointedSpecimen#StartRopeReturn","JointedSpecimen#FixedUpdate","JointedSpecimen#SyncPose","JointedSpecimen#ClearsTank","JointedSpecimen#TouchesBox","JointedSpecimen#ConstrainToTank","JointedSpecimen#OnEnable","JointedSpecimen#OnDisable","JointedSpecimen#OnDestroy","JointedSpecimen.Joint#init","LabFusion#InsertVials","LabFusion#Play","LabRagdoll#init","LabRagdoll#Awake","LabRagdoll#Shock","LabRagdoll#ApplyVariant","LabRagdoll#FixedUpdate","LabRagdoll#LateUpdate","LabRagdoll.BodyPart#getDefaultValue","LabRagdoll.BodyPart#init","LabRagdoll.BodyPart#ctor","LabRagdoll.BodyPart#getHashCode","LabRagdoll.BodyPart#equals","LabRagdoll.BodyPart#$clone","LayoutController#init","LayoutController#Start","LayoutController#Update","LayoutController#Fit","LunaController#Start","LunaController#CountLevel","LunaController#OnStoreButton","LunaController#ClickCTA","LunaController#EndGame","MonsterController#init","MonsterController#Start","MonsterController#FixedUpdate","MonsterController#LateUpdate","MonsterController#Dead","MonsterController.HangingRope#init","MonsterController.HangingRope#Top#get","MonsterController.HangingRope#init","MonsterController.HangingRope#ctor","MonsterController.HangingRope#Step","MonsterController.HangingRope#Draw","RagdollGravity#Track","RagdollGravity#OnEnable","RagdollGravity#OnDisable","TargetController#Start","TargetController#Update","TargetController#CheckInput","TargetController#SetTargetPoint","TargetController#RemoveTargetPoint","TargetController#RemoveTarget","TargetController#NextTarget","TargetController#IsEmpty","VFXController#CreateIns","VFXController#Awake","VFXController#BootstrapPool","VFXController#CreateNewVFX","VFXController#GetFreeVFX","VFXController#SpawnVFX","VFXController#ClearBlood","VFXController#ReturnToPool","WorldSprite#LocalBounds","WorldSprite#ScreenPoint","WorldSprite#Fit","WorldSprite#Add"]' ) ); }
/**
 * @version 1.0.9848.28236
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*AcidPixelIslands start.*/
    Bridge.define("AcidPixelIslands", {
        fields: {
            width: 0,
            height: 0,
            original: null,
            labels: null,
            queue: null,
            kept: null,
            best: null,
            regions: null,
            groups: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "AcidPixelIslands#init", this ); }

                this.regions = new (System.Collections.Generic.List$1(AcidPixelIslands.Region)).ctor();
                this.groups = new (System.Collections.Generic.List$1(System.Int32)).ctor();
            },
            ctor: function (solid, width) {
if ( TRACE ) { TRACE( "AcidPixelIslands#ctor", this ); }

                this.$initialize();
                this.width = width;
                this.height = (Bridge.Int.div(solid.length, width)) | 0;
                this.original = System.Array.init(solid.length, 0, System.Int32);
                this.labels = System.Array.init(solid.length, 0, System.Int32);
                this.queue = System.Array.init(solid.length, 0, System.Int32);
                var count = 0;
                for (var i = 0; i < solid.length; i = (i + 1) | 0) {
                    if (solid[i] && this.original[i] === 0) {
                        this.Flood(solid, this.original, i, ((count = (count + 1) | 0)));
                    }
                }
                this.kept = System.Array.init(((count + 1) | 0), 0, System.Int32);
                this.best = System.Array.init(((count + 1) | 0), 0, System.Single);
            }
        },
        methods: {
            /*AcidPixelIslands.Flood start.*/
            Flood: function (solid, map, first, id) {
if ( TRACE ) { TRACE( "AcidPixelIslands#Flood", this ); }

                var end = 1;
                this.queue[0] = first;
                map[first] = id;
                for (var k = 0; k < end; k = (k + 1) | 0) {
                    var i = this.queue[k], x = i % this.width, y = (Bridge.Int.div(i, this.width)) | 0;
                    for (var row = UnityEngine.Mathf.Max(0, ((y - 1) | 0)); row <= UnityEngine.Mathf.Min(((this.height - 1) | 0), ((y + 1) | 0)); row = (row + 1) | 0) {
                        for (var col = UnityEngine.Mathf.Max(0, ((x - 1) | 0)); col <= UnityEngine.Mathf.Min(((this.width - 1) | 0), ((x + 1) | 0)); col = (col + 1) | 0) {
                            var adjacent = (Bridge.Int.mul(row, this.width) + col) | 0;
                            if (!solid[adjacent] || map[adjacent] !== 0) {
                                continue;
                            }
                            map[adjacent] = id;
                            this.queue[Bridge.identity(end, ((end = (end + 1) | 0)))] = adjacent;
                        }
                    }
                }
                return end;
            },
            /*AcidPixelIslands.Flood end.*/

            /*AcidPixelIslands.FindCuts start.*/
            FindCuts: function (solid, anchor, detach) {
if ( TRACE ) { TRACE( "AcidPixelIslands#FindCuts", this ); }

                var $t;
                System.Array.fill(this.labels, 0, 0, this.labels.length);
                for (var i = 0; i < this.best.length; i = (i + 1) | 0) {
                    this.best[i] = 3.40282347E+38;
                }
                this.regions.clear();
                this.groups.clear();
                for (var i1 = 0; i1 < solid.length; i1 = (i1 + 1) | 0) {
                    if (!solid[i1] || this.labels[i1] !== 0) {
                        continue;
                    }
                    var id = (this.regions.Count + 1) | 0;
                    var count = this.Flood(solid, this.labels, i1, id);
                    var left = this.width, right = 0, bottom = this.height, top = 0;
                    var distance = 3.40282347E+38;
                    for (var k = 0; k < count; k = (k + 1) | 0) {
                        var pixel = this.queue[k], x = pixel % this.width, y = (Bridge.Int.div(pixel, this.width)) | 0;
                        left = UnityEngine.Mathf.Min(left, x);
                        right = UnityEngine.Mathf.Max(right, x);
                        bottom = UnityEngine.Mathf.Min(bottom, y);
                        top = UnityEngine.Mathf.Max(top, y);
                        var dx = x + 0.5 - anchor.x, dy = y + 0.5 - anchor.y;
                        distance = UnityEngine.Mathf.Min(distance, dx * dx + dy * dy);
                    }
                    this.regions.add(($t = new AcidPixelIslands.Region(), $t.x = left, $t.y = bottom, $t.width = ((((right - left) | 0) + 1) | 0), $t.height = ((((top - bottom) | 0) + 1) | 0), $t));
                    var group = this.original[i1];
                    this.groups.add(group);
                    if (distance < this.best[group]) {
                        this.best[group] = distance;
                        this.kept[group] = id;
                    }
                }
                for (var i2 = 0; i2 < this.regions.Count; i2 = (i2 + 1) | 0) {
                    if (this.kept[this.groups.getItem(i2)] !== ((i2 + 1) | 0)) {
                        detach(((i2 + 1) | 0), this.regions.getItem(i2).$clone());
                    }
                }
            },
            /*AcidPixelIslands.FindCuts end.*/

            /*AcidPixelIslands.Contains start.*/
            Contains: function (id, pixel) {
if ( TRACE ) { TRACE( "AcidPixelIslands#Contains", this ); }

                return this.labels[pixel] === id;
            },
            /*AcidPixelIslands.Contains end.*/

            /*AcidPixelIslands.WasDetached start.*/
            WasDetached: function (pixel) {
if ( TRACE ) { TRACE( "AcidPixelIslands#WasDetached", this ); }

                return this.labels[pixel] !== 0 && this.labels[pixel] !== this.kept[this.original[pixel]];
            },
            /*AcidPixelIslands.WasDetached end.*/


        }
    });
    /*AcidPixelIslands end.*/

    /*AcidPixelIslands+Region start.*/
    Bridge.define("AcidPixelIslands.Region", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "AcidPixelIslands.Region#getDefaultValue", this ); }
 return new AcidPixelIslands.Region(); }
            }
        },
        fields: {
            x: 0,
            y: 0,
            width: 0,
            height: 0
        },
        ctors: {
            ctor: function () {
if ( TRACE ) { TRACE( "AcidPixelIslands.Region#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "AcidPixelIslands.Region#getHashCode", this ); }

                var h = Bridge.addHash([1768412097, this.x, this.y, this.width, this.height]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "AcidPixelIslands.Region#equals", this ); }

                if (!Bridge.is(o, AcidPixelIslands.Region)) {
                    return false;
                }
                return Bridge.equals(this.x, o.x) && Bridge.equals(this.y, o.y) && Bridge.equals(this.width, o.width) && Bridge.equals(this.height, o.height);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "AcidPixelIslands.Region#$clone", this ); }

                var s = to || new AcidPixelIslands.Region();
                s.x = this.x;
                s.y = this.y;
                s.width = this.width;
                s.height = this.height;
                return s;
            }
        }
    });
    /*AcidPixelIslands+Region end.*/

    /*AcidSpecimen start.*/
    Bridge.define("AcidSpecimen", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                ErosionDurationScale: 0,
                TileSize: 0,
                Shark: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "AcidSpecimen#init", this ); }

                    this.ErosionDurationScale = 3.5;
                    this.TileSize = 12;
                    this.Shark = 2;
                }
            },
            methods: {
                /*AcidSpecimen.SetErosionTimes:static start.*/
                SetErosionTimes: function (part, width, height) {
if ( TRACE ) { TRACE( "AcidSpecimen#SetErosionTimes", this ); }

                    var depth = part.resistance;
                    for (var y = 0; y < height; y = (y + 1) | 0) {
                        for (var x = 0; x < width; x = (x + 1) | 0) {
                            var i = (Bridge.Int.mul(y, width) + x) | 0;
                            if (part.pixels[i].a === 0 && part.exposedTissue[i].a === 0 && part.exposedBone[i].a === 0) {
                                continue;
                            }
                            part.active[Bridge.identity(part.remaining, ((part.remaining = (part.remaining + 1) | 0)))] = i;
                            depth[i] = x === 0 || y === 0 ? 1.0 : 1.0 + UnityEngine.Mathf.Min(depth[((i - 1) | 0)], depth[((i - width) | 0)]);
                        }
                    }

                    var thickest = 1.0;
                    for (var slot = (part.remaining - 1) | 0; slot >= 0; slot = (slot - 1) | 0) {
                        var i1 = part.active[slot];
                        var inward = i1 % width === ((width - 1) | 0) || i1 >= Bridge.Int.mul(width, (((height - 1) | 0))) ? 1.0 : 1.0 + UnityEngine.Mathf.Min(depth[((i1 + 1) | 0)], depth[((i1 + width) | 0)]);
                        depth[i1] = UnityEngine.Mathf.Min(depth[i1], inward);
                        thickest = UnityEngine.Mathf.Max(thickest, depth[i1]);
                    }

                    for (var slot1 = 0; slot1 < part.remaining; slot1 = (slot1 + 1) | 0) {
                        var i2 = part.active[slot1];
                        var ripple = Math.sin((i2 % width) * 0.13 + (((Bridge.Int.div(i2, width)) | 0)) * 0.09);
                        depth[i2] = AcidSpecimen.ErosionDurationScale * (0.15 + 0.87 * (depth[i2] - 1.0) / UnityEngine.Mathf.Max(1.0, thickest - 1.0) + 0.03 * ripple);
                    }
                },
                /*AcidSpecimen.SetErosionTimes:static end.*/

                /*AcidSpecimen.NearestPixel:static start.*/
                NearestPixel: function (p, local) {
if ( TRACE ) { TRACE( "AcidSpecimen#NearestPixel", this ); }

                    var target = local.$clone().sub( p.pixelBounds.min );
                    var closest = -1;
                    var best = 3.40282347E+38;
                    for (var i = 0; i < p.solid.length; i = (i + 1) | 0) {
                        if (!p.solid[i]) {
                            continue;
                        }
                        var delta = new pc.Vec2( i % p.width + 0.5, ((Bridge.Int.div(i, p.width)) | 0) + 0.5 ).sub( target );
                        if (delta.lengthSq() >= best) {
                            continue;
                        }
                        closest = i;
                        best = delta.lengthSq();
                    }
                    return closest;
                },
                /*AcidSpecimen.NearestPixel:static end.*/

                /*AcidSpecimen.RemoveAppendagePixel:static start.*/
                RemoveAppendagePixel: function (p, i) {
if ( TRACE ) { TRACE( "AcidSpecimen#RemoveAppendagePixel", this ); }

                    var $t;
                    if (p.originalSolid == null || !p.originalSolid[i]) {
                        return;
                    }
                    p.originalSolid[i] = false;
                    var tile = (Bridge.Int.mul((((Bridge.Int.div(((Bridge.Int.div(i, p.width)) | 0), AcidSpecimen.TileSize)) | 0)), (((Bridge.Int.div((((((p.width + AcidSpecimen.TileSize) | 0) - 1) | 0)), AcidSpecimen.TileSize)) | 0))) + ((Bridge.Int.div(i % p.width, AcidSpecimen.TileSize)) | 0)) | 0;
                    if ((($t = (p.solidPixels[tile] - 1) | 0, p.solidPixels[tile] = $t, $t)) === 0) {
                        p.appendageBoxes[tile].enabled = false;
                    }
                },
                /*AcidSpecimen.RemoveAppendagePixel:static end.*/

                /*AcidSpecimen.ContactIntact:static start.*/
                ContactIntact: function (p, pixel) {
if ( TRACE ) { TRACE( "AcidSpecimen#ContactIntact", this ); }

                    if (pixel < 0) {
                        return false;
                    }
                    var x = pixel % p.width, y = (Bridge.Int.div(pixel, p.width)) | 0;
                    for (var row = UnityEngine.Mathf.Max(0, ((y - 2) | 0)); row <= UnityEngine.Mathf.Min(((((Bridge.Int.div(p.solid.length, p.width)) | 0) - 1) | 0), ((y + 2) | 0)); row = (row + 1) | 0) {
                        for (var col = UnityEngine.Mathf.Max(0, ((x - 2) | 0)); col <= UnityEngine.Mathf.Min(((p.width - 1) | 0), ((x + 2) | 0)); col = (col + 1) | 0) {
                            if (p.solid[((Bridge.Int.mul(row, p.width) + col) | 0)]) {
                                return true;
                            }
                        }
                    }
                    return false;
                },
                /*AcidSpecimen.ContactIntact:static end.*/


            }
        },
        fields: {
            connections: null,
            layers: null,
            motion: null,
            nextCutCheck: 0,
            parts: null,
            atlas: null,
            atlasPixelSize: null,
            liquidArtwork: null,
            bathArrow: null,
            arrowRestPosition: null,
            arrowStartTime: 0,
            bubbleTexture: null,
            bubbleSprite: null,
            bubbles: null,
            nextBubble: 0,
            ambientTimer: 0,
            contactTimer: 0,
            bubbleContact: null,
            acidSizzle: null,
            sizzling: false,
            selected: 0,
            remaining: 0,
            initialPixelCount: 0,
            timeWithoutErosion: 0,
            rearTail: null
        },
        props: {
            Liquid: {
                get: function () {
if ( TRACE ) { TRACE( "AcidSpecimen#Liquid#get", this ); }

                    return this.liquidArtwork.transform.parent;
                }
            },
            LiquidBounds: {
                get: function () {
if ( TRACE ) { TRACE( "AcidSpecimen#LiquidBounds#get", this ); }

                    return WorldSprite.LocalBounds(this.liquidArtwork);
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "AcidSpecimen#init", this ); }

                this.atlasPixelSize = new UnityEngine.Vector2();
                this.arrowRestPosition = new UnityEngine.Vector2();
                this.bubbleContact = new UnityEngine.Vector2();
                this.connections = new (System.Collections.Generic.List$1(AcidSpecimen.Connection)).ctor();
                this.layers = new (System.Collections.Generic.List$1(AcidSpecimen.Part)).ctor();
                this.bubbles = System.Array.init(28, null, UnityEngine.Transform);
            }
        },
        methods: {
            /*AcidSpecimen.Select start.*/
            Select: function (choice) {
if ( TRACE ) { TRACE( "AcidSpecimen#Select", this ); }

                this.selected = choice;

            },
            /*AcidSpecimen.Select end.*/

            /*AcidSpecimen.ReadLayer start.*/
            ReadLayer: function (origin, width, height) {
if ( TRACE ) { TRACE( "AcidSpecimen#ReadLayer", this ); }

                // Playworks may resize the atlas. Map each original pixel centre into the exported region.
                var sx = this.atlas.width / this.atlasPixelSize.x;
                var sy = this.atlas.height / this.atlasPixelSize.y;
                var x0 = Math.floor((origin.x + 0.5) * sx);
                var y0 = Math.floor((origin.y + 0.5) * sy);
                var w = (((Math.floor((origin.x + width - 0.5) * sx) - x0) | 0) + 1) | 0;
                var h = (((Math.floor((origin.y + height - 0.5) * sy) - y0) | 0) + 1) | 0;
                var source = this.atlas.GetPixels$2(x0, y0, w, h);
                var result = System.Array.init(Bridge.Int.mul(width, height), function (){
                    return new UnityEngine.Color32();
                }, UnityEngine.Color32);
                for (var y = 0; y < height; y = (y + 1) | 0) {
                    var row = Bridge.Int.mul((((Math.floor((origin.y + y + 0.5) * sy) - y0) | 0)), w);
                    for (var x = 0; x < width; x = (x + 1) | 0) {
                        result[((Bridge.Int.mul(y, width) + x) | 0)] = UnityEngine.Color32.op_Implicit$1(source[((((row + Math.floor((origin.x + x + 0.5) * sx)) | 0) - x0) | 0)].$clone());
                    }
                }
                return result;
            },
            /*AcidSpecimen.ReadLayer end.*/

            /*AcidSpecimen.BuildAppendageColliders start.*/
            BuildAppendageColliders: function (part, motion) {
if ( TRACE ) { TRACE( "AcidSpecimen#BuildAppendageColliders", this ); }

                var rect = part.pixelBounds.$clone();
                var core = motion.BaseCollider(part.joint);
                var coreRect = new UnityEngine.Rect.$ctor3((core.offset.$clone().sub( core.size.$clone().scale( 0.5 ) )).scale( 100.0 ), core.size.$clone().scale( 100.0 ));
                var width = part.width, height = (Bridge.Int.div(part.pixels.length, width)) | 0;
                var columns = (Bridge.Int.div((((((width + AcidSpecimen.TileSize) | 0) - 1) | 0)), AcidSpecimen.TileSize)) | 0;
                var rows = (Bridge.Int.div((((((height + AcidSpecimen.TileSize) | 0) - 1) | 0)), AcidSpecimen.TileSize)) | 0;
                part.appendageBoxes = System.Array.init(Bridge.Int.mul(columns, rows), null, UnityEngine.BoxCollider2D);
                part.solidPixels = System.Array.init(Bridge.Int.mul(columns, rows), 0, System.Int32);
                part.originalSolid = System.Array.init(part.pixels.length, false, System.Boolean);
                for (var by = 0; by < height; by = (by + AcidSpecimen.TileSize) | 0) {
                    for (var bx = 0; bx < width; bx = (bx + AcidSpecimen.TileSize) | 0) {
                        var slot = (Bridge.Int.mul((((Bridge.Int.div(by, AcidSpecimen.TileSize)) | 0)), columns) + ((Bridge.Int.div(bx, AcidSpecimen.TileSize)) | 0)) | 0;
                        var left = width, bottom = height, right = 0, top = 0;
                        for (var y = by; y < UnityEngine.Mathf.Min(((by + AcidSpecimen.TileSize) | 0), height); y = (y + 1) | 0) {
                            for (var x = bx; x < UnityEngine.Mathf.Min(((bx + AcidSpecimen.TileSize) | 0), width); x = (x + 1) | 0) {
                                var pixel = (Bridge.Int.mul(y, width) + x) | 0;
                                if (!part.solid[pixel]) {
                                    continue;
                                }
                                var localX = rect.xMin + x, localY = rect.yMin + y;
                                // The rear tail shares the torso body, but erodes independently of its core.
                                if (!Bridge.referenceEquals(part, this.rearTail) && localX >= coreRect.xMin && localX + 1.0 <= coreRect.xMax && localY >= coreRect.yMin && localY + 1.0 <= coreRect.yMax) {
                                    continue;
                                }
                                left = UnityEngine.Mathf.Min(left, x);
                                right = UnityEngine.Mathf.Max(right, ((x + 1) | 0));
                                bottom = UnityEngine.Mathf.Min(bottom, y);
                                top = UnityEngine.Mathf.Max(top, ((y + 1) | 0));
                                part.solidPixels[slot] = (part.solidPixels[slot] + 1) | 0;
                                part.originalSolid[((Bridge.Int.mul(y, width) + x) | 0)] = true;
                            }
                        }
                        if (part.solidPixels[slot] > 0) {
                            part.appendageBoxes[slot] = motion.AddPartCollider(core.attachedRigidbody, UnityEngine.Rect.MinMaxRect(rect.xMin + left, rect.yMin + bottom, rect.xMin + right, rect.yMin + top));
                        }
                    }
                }
            },
            /*AcidSpecimen.BuildAppendageColliders end.*/

            /*AcidSpecimen.BuildPixels start.*/
            BuildPixels: function (motion) {
if ( TRACE ) { TRACE( "AcidSpecimen#BuildPixels", this ); }

                var $t, $t1;
                this.motion = motion;
                this.arrowRestPosition = UnityEngine.Vector2.FromVector3(this.bathArrow.localPosition.$clone());
                this.arrowStartTime = UnityEngine.Time.time;
                if (this.selected === AcidSpecimen.Shark) {
                    $t = Bridge.getEnumerator(this.parts);
                    try {
                        while ($t.moveNext()) {
                            var part = $t.Current;
                            if (motion.IsTorso(part.joint)) {
                                this.rearTail = ($t1 = new AcidSpecimen.Part(), $t1.joint = part.joint, $t1.pixelBounds = part.pixelBounds.$clone(), $t1);
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    var layers = System.Array.init(((this.parts.length + 1) | 0), null, AcidSpecimen.Part);
                    layers[0] = this.rearTail;
                    System.Array.copy(this.parts, 0, layers, 1, this.parts.length);
                    this.parts = layers;
                }
                for (var n = 0; n < this.parts.length; n = (n + 1) | 0) {
                    var p = this.parts[n];
                    var rect = p.pixelBounds.$clone();
                    var w = Math.round(rect.width), h = Math.round(rect.height);
                    p.width = w;
                    // Two padded tail frames occupy the bottom row of the acid atlas.
                    var origins = Bridge.referenceEquals(p, this.rearTail) ? new pc.Vec4( 2, 2, 212, 2 ) : p.layerOrigins[this.selected].$clone();
                    p.pixels = this.ReadLayer(new pc.Vec2( origins.x, origins.y ), w, h);
                    p.exposedTissue = this.ReadLayer(new pc.Vec2( origins.z, origins.w ), w, h);
                    p.exposedBone = Bridge.referenceEquals(p, this.rearTail) ? System.Array.init(Bridge.Int.mul(w, h), function (){
                        return new UnityEngine.Color32();
                    }, UnityEngine.Color32) : this.ReadLayer(p.boneOrigin, w, h);
                    p.active = System.Array.init(Bridge.Int.mul(w, h), 0, System.Int32);
                    p.dose = System.Array.init(Bridge.Int.mul(w, h), 0, System.Single);
                    p.resistance = System.Array.init(Bridge.Int.mul(w, h), 0, System.Single);
                    AcidSpecimen.SetErosionTimes(p, w, h);
                    this.remaining = (this.remaining + p.remaining) | 0;
                    p.solid = System.Array.init(Bridge.Int.mul(w, h), false, System.Boolean);
                    for (var i = 0; i < p.remaining; i = (i + 1) | 0) {
                        p.solid[p.active[i]] = true;
                    }
                    this.BuildAppendageColliders(p, motion);
                    p.order = (50 + n) | 0;
                    this.AddLayer(p, Bridge.referenceEquals(p, this.rearTail) ? "Shark tail" : "Acid pixels");
                }
                this.BindConnections();
                this.initialPixelCount = this.remaining;
                this.bubbleTexture = new UnityEngine.Texture2D.$ctor11(11, 11, UnityEngine.TextureFormat.RGBA32, false);
                this.bubbleTexture.filterMode = UnityEngine.FilterMode.Point;
                var dots = System.Array.init(121, function (){
                    return new UnityEngine.Color32();
                }, UnityEngine.Color32);
                for (var y = -5; y <= 5; y = (y + 1) | 0) {
                    for (var x = -5; x <= 5; x = (x + 1) | 0) {
                        var distance = (Bridge.Int.mul(x, x) + Bridge.Int.mul(y, y)) | 0;
                        if (distance > 26) {
                            continue;
                        }
                        var tint = distance >= 16 ? new UnityEngine.Color32.$ctor1(132, 231, 59, 230) : new UnityEngine.Color32.$ctor1(84, 182, 38, 90);
                        if (x < 0 && y > 0 && distance >= 9 && distance <= 21) {
                            tint = new UnityEngine.Color32.$ctor1(231, 255, 173, 245);
                        }
                        dots[((((Bridge.Int.mul((((y + 5) | 0)), 11) + x) | 0) + 5) | 0)] = tint.$clone();
                    }
                }
                this.bubbleTexture.SetPixels32$1(dots);
                this.bubbleTexture.Apply$1(false, false);
                this.bubbleSprite = UnityEngine.Sprite.Create$3(this.bubbleTexture, new UnityEngine.Rect.$ctor1(0, 0, 11, 11), pc.Vec2.ONE.clone().scale( 0.5 ), 11.0, 0, UnityEngine.SpriteMeshType.FullRect);
                for (var i1 = 0; i1 < this.bubbles.length; i1 = (i1 + 1) | 0) {
                    var bubble = new UnityEngine.GameObject.$ctor2("Acid bubble").AddComponent(UnityEngine.SpriteRenderer);
                    bubble.sprite = this.bubbleSprite;
                    bubble.sortingOrder = 82;
                    this.bubbles[i1] = bubble.transform;
                    bubble.transform.SetParent(this.Liquid, false);
                    bubble.gameObject.SetActive(false);
                }
                var bath = this.LiquidBounds.$clone();
                for (var i2 = 0; i2 < 6; i2 = (i2 + 1) | 0) {
                    this.SpawnBubble(UnityEngine.Random.Range$1(bath.xMin, bath.xMax), UnityEngine.Random.Range$1(bath.yMin, bath.yMax));
                }
            },
            /*AcidSpecimen.BuildPixels end.*/

            /*AcidSpecimen.AddLayer start.*/
            AddLayer: function (p, label) {
if ( TRACE ) { TRACE( "AcidSpecimen#AddLayer", this ); }

                var rect = p.pixelBounds.$clone();
                var w = p.width, h = (Bridge.Int.div(p.pixels.length, w)) | 0;
                p.islands = new AcidPixelIslands(p.solid, w);
                var core = this.motion.BaseCollider(p.joint);
                p.coreBounds = new UnityEngine.Rect.$ctor3((core.offset.$clone().sub( core.size.$clone().scale( 0.5 ) )).scale( 100.0 ), core.size.$clone().scale( 100.0 ));
                p.surface = new UnityEngine.Texture2D.$ctor11(w, h, UnityEngine.TextureFormat.RGBA32, false);
                p.surface.filterMode = UnityEngine.FilterMode.Point;
                p.surface.wrapMode = UnityEngine.TextureWrapMode.Clamp;
                p.surface.SetPixels32$1(p.pixels);
                p.surface.Apply$1(false, false);
                p.sprite = UnityEngine.Sprite.Create$3(p.surface, new UnityEngine.Rect.$ctor1(0, 0, w, h), new pc.Vec2( -rect.xMin / w, -rect.yMin / h ), 1.0, 0, UnityEngine.SpriteMeshType.FullRect);
                WorldSprite.Add(p.joint, rect, p.sprite, p.order, label);
                this.layers.add(p);
            },
            /*AcidSpecimen.AddLayer end.*/

            /*AcidSpecimen.BindConnections start.*/
            BindConnections: function () {
if ( TRACE ) { TRACE( "AcidSpecimen#BindConnections", this ); }

                var $t, $t1, $t2;
                var trunk = null;
                $t = Bridge.getEnumerator(this.parts);
                try {
                    while ($t.moveNext()) {
                        var p = $t.Current;
                        if (!Bridge.referenceEquals(p, this.rearTail) && this.motion.IsTorso(p.joint)) {
                            trunk = p;
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                $t1 = Bridge.getEnumerator(this.parts);
                try {
                    while ($t1.moveNext()) {
                        var p1 = $t1.Current;
                        if (Bridge.referenceEquals(p1, trunk) || Bridge.referenceEquals(p1, this.rearTail)) {
                            continue;
                        }
                        var hinge = this.motion.BaseCollider(p1.joint).GetComponent(UnityEngine.HingeJoint2D);
                        this.connections.add(($t2 = new AcidSpecimen.Connection(), $t2.hinge = hinge, $t2.limb = p1, $t2.trunk = trunk, $t2.limbPixel = AcidSpecimen.NearestPixel(p1, hinge.anchor.$clone().scale( 100.0 )), $t2.trunkPixel = AcidSpecimen.NearestPixel(trunk, hinge.connectedAnchor.$clone().scale( 100.0 )), $t2));
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
            },
            /*AcidSpecimen.BindConnections end.*/

            /*AcidSpecimen.Detach start.*/
            Detach: function (p, id, region) {
if ( TRACE ) { TRACE( "AcidSpecimen#Detach", this ); }

                var $t;
                var size = new pc.Vec2( region.width, region.height );
                var center = p.pixelBounds.min.$clone().add( new pc.Vec2( region.x, region.y ) ).add( size.$clone().scale( 0.5 ) );
                var n = Bridge.Int.mul(region.width, region.height);
                var fragment = ($t = new AcidSpecimen.Part(), $t.width = region.width, $t.order = p.order, $t.joint = this.motion.DetachFragment(p.joint, center, size), $t.pixelBounds = new UnityEngine.Rect.$ctor3(size.$clone().scale( -1 ).scale( 0.5 ), size.$clone()), $t.pixels = System.Array.init(n, function (){
                    return new UnityEngine.Color32();
                }, UnityEngine.Color32), $t.exposedTissue = System.Array.init(n, function (){
                    return new UnityEngine.Color32();
                }, UnityEngine.Color32), $t.exposedBone = System.Array.init(n, function (){
                    return new UnityEngine.Color32();
                }, UnityEngine.Color32), $t.dose = System.Array.init(n, 0, System.Single), $t.resistance = System.Array.init(n, 0, System.Single), $t.solid = System.Array.init(n, false, System.Boolean), $t.active = System.Array.init(n, 0, System.Int32), $t);
                for (var y = 0; y < region.height; y = (y + 1) | 0) {
                    for (var x = 0; x < region.width; x = (x + 1) | 0) {
                        var i = (((Bridge.Int.mul((((y + region.y) | 0)), p.width) + x) | 0) + region.x) | 0;
                        if (!p.islands.Contains(id, i)) {
                            continue;
                        }
                        var j = (Bridge.Int.mul(y, region.width) + x) | 0;
                        fragment.solid[j] = true;
                        fragment.pixels[j] = p.pixels[i].$clone();
                        fragment.exposedTissue[j] = p.exposedTissue[i].$clone();
                        fragment.exposedBone[j] = p.exposedBone[i].$clone();
                        fragment.dose[j] = p.dose[i];
                        fragment.resistance[j] = p.resistance[i];
                        if (p.dose[i] < p.resistance[i]) {
                            fragment.active[Bridge.identity(fragment.remaining, ((fragment.remaining = (fragment.remaining + 1) | 0)))] = j;
                        }
                        p.solid[i] = false;
                        p.pixels[i] = new UnityEngine.Color32.ctor();
                        AcidSpecimen.RemoveAppendagePixel(p, i);
                    }
                }
                this.AddLayer(fragment, "Detached pixels");
                var grab = { v : new UnityEngine.Vector2() };
                if (this.motion.TryGetGrabPoint(p.joint, grab)) {
                    var pixel = grab.v.$clone().sub( p.pixelBounds.min );
                    var x1 = Math.floor(pixel.x), y1 = Math.floor(pixel.y);
                    if (x1 >= region.x && x1 < ((region.x + region.width) | 0) && y1 >= region.y && y1 < ((region.y + region.height) | 0) && p.islands.Contains(id, ((Bridge.Int.mul(y1, p.width) + x1) | 0))) {
                        this.motion.TransferGrip(fragment.joint, grab.v.$clone().sub( center ));
                    }
                }
                $t = Bridge.getEnumerator(this.connections);
                try {
                    while ($t.moveNext()) {
                        var link = $t.Current;
                        if (!link.hinge.enabled || !Bridge.referenceEquals(link.trunk, p) || link.trunkPixel < 0 || !p.islands.Contains(id, link.trunkPixel)) {
                            continue;
                        }
                        // The distal limb stays attached if its socket moved with this piece.
                        var offset = link.hinge.connectedAnchor.$clone().sub( center.$clone().scale( 1.0 / ( 100.0 ) ) );
                        link.hinge.connectedBody = this.motion.BaseCollider(fragment.joint).attachedRigidbody;
                        link.hinge.connectedAnchor = offset.$clone();
                        link.trunkPixel = (((Bridge.Int.mul((((((Bridge.Int.div(link.trunkPixel, p.width)) | 0) - region.y) | 0)), region.width) + link.trunkPixel % p.width) | 0) - region.x) | 0;
                        link.trunk = fragment;
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*AcidSpecimen.Detach end.*/

            /*AcidSpecimen.CheckCut start.*/
            CheckCut: function (p) {
if ( TRACE ) { TRACE( "AcidSpecimen#CheckCut", this ); }

                var $t, $t1;
                p.cutPending = false;
                var before = this.layers.Count;
                var anchor = p.pixelBounds.min.$clone().scale( -1 );
                $t = Bridge.getEnumerator(this.connections);
                try {
                    while ($t.moveNext()) {
                        var link = $t.Current;
                        if (Bridge.referenceEquals(link.limb, p) && link.hinge.enabled && link.limbPixel >= 0) {
                            anchor = new pc.Vec2( link.limbPixel % p.width + 0.5, ((Bridge.Int.div(link.limbPixel, p.width)) | 0) + 0.5 );
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                p.islands.FindCuts(p.solid, anchor, Bridge.fn.bind(this, function (id, region) {
                    this.Detach(p, id, region);
                }));
                if (before !== this.layers.Count) {
                    for (var slot = (p.remaining - 1) | 0; slot >= 0; slot = (slot - 1) | 0) {
                        if (p.islands.WasDetached(p.active[slot])) {
                            p.active[slot] = p.active[((p.remaining = (p.remaining - 1) | 0))];
                        }
                    }
                    p.surface.SetPixels32$1(p.pixels);
                    p.surface.Apply$1(false, false);
                }
                if (!Bridge.referenceEquals(p, this.rearTail)) {
                    this.FitRemainingCollider(p);
                }
                $t1 = Bridge.getEnumerator(this.connections);
                try {
                    while ($t1.moveNext()) {
                        var link1 = $t1.Current;
                        if (!link1.hinge.enabled) {
                            continue;
                        }
                        if ((Bridge.referenceEquals(link1.limb, p) && !AcidSpecimen.ContactIntact(p, link1.limbPixel)) || (Bridge.referenceEquals(link1.trunk, p) && !AcidSpecimen.ContactIntact(p, link1.trunkPixel))) {
                            link1.hinge.enabled = false;
                        }
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
            },
            /*AcidSpecimen.CheckCut end.*/

            /*AcidSpecimen.FitRemainingCollider start.*/
            FitRemainingCollider: function (p) {
if ( TRACE ) { TRACE( "AcidSpecimen#FitRemainingCollider", this ); }

                var $t;
                var min = p.coreBounds.max.$clone(), max = p.coreBounds.min.$clone();
                for (var i = 0; i < p.solid.length; i = (i + 1) | 0) {
                    if (!p.solid[i]) {
                        continue;
                    }
                    var corner = p.pixelBounds.min.$clone().add( new pc.Vec2( i % p.width, ((Bridge.Int.div(i, p.width)) | 0) ) );
                    if (!p.coreBounds.Contains(corner.$clone().add( pc.Vec2.ONE.clone().scale( 0.5 ) ))) {
                        continue;
                    }
                    min = new pc.Vec2( Math.min( min.x, corner.x ), Math.min( min.y, corner.y ) );
                    max = ($t = corner.$clone().add( pc.Vec2.ONE.clone() ), new pc.Vec2( Math.max( max.x, $t.x ), Math.max( max.y, $t.y ) ));
                }
                var collider = this.motion.BaseCollider(p.joint);
                collider.enabled = max.x > min.x && max.y > min.y;
                if (!collider.enabled) {
                    return;
                }
                collider.size = (max.$clone().sub( min )).scale( 1.0 / ( 100.0 ) );
                collider.offset = (min.$clone().add( max )).scale( 1.0 / ( 200.0 ) );
            },
            /*AcidSpecimen.FitRemainingCollider end.*/

            /*AcidSpecimen.SpawnBubble start.*/
            SpawnBubble: function (x, y) {
if ( TRACE ) { TRACE( "AcidSpecimen#SpawnBubble", this ); }

                var bubble = this.bubbles[this.nextBubble];
                this.nextBubble = (((this.nextBubble + 1) | 0)) % this.bubbles.length;
                var size = UnityEngine.Random.Range$1(8.0, 19.0);
                var radius = size * 0.5;
                var bath = this.LiquidBounds.$clone();
                bubble.localScale = new pc.Vec3( size, size, 1.0 );
                bubble.localPosition = UnityEngine.Vector3.FromVector2(new pc.Vec2( Math.max(bath.xMin + radius, Math.min(x, bath.xMax - radius)), Math.max(bath.yMin + radius, Math.min(y, bath.yMax - size)) ));
                bubble.gameObject.SetActive(true);
            },
            /*AcidSpecimen.SpawnBubble end.*/

            /*AcidSpecimen.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "AcidSpecimen#Update", this ); }

                if (!UnityEngine.Object.op_Implicit(this.bubbles[0])) {
                    return;
                }
                var phase = (UnityEngine.Time.time - this.arrowStartTime) * (5.23598766);
                var lift = 14.0 * (1.0 - Math.cos(phase));
                this.bathArrow.localPosition = UnityEngine.Vector3.FromVector2(this.arrowRestPosition.$clone().add( pc.Vec2.UP.clone().scale( lift ) ));
                var bath = this.LiquidBounds.$clone();
                var dt = UnityEngine.Time.deltaTime;
                this.ambientTimer -= dt;
                if (this.ambientTimer <= 0.0) {
                    this.SpawnBubble(UnityEngine.Random.Range$1(bath.xMin, bath.xMax), bath.yMin);
                    this.ambientTimer = UnityEngine.Random.Range$1(0.35, 0.6);
                }
                this.contactTimer -= dt;
                if (this.sizzling && this.contactTimer <= 0.0) {
                    this.SpawnBubble(this.bubbleContact.x + UnityEngine.Random.Range$1(-15.0, 15.0), this.bubbleContact.y);
                    this.contactTimer = UnityEngine.Random.Range$1(0.09, 0.16);
                }
                for (var i = 0; i < this.bubbles.length; i = (i + 1) | 0) {
                    var bubble = this.bubbles[i];
                    if (!bubble.gameObject.activeSelf) {
                        continue;
                    }
                    var pos = UnityEngine.Vector2.FromVector3(bubble.localPosition.$clone());
                    var radius = bubble.localScale.x * 0.5;
                    pos.y += (65.0 + 5.0 * radius) * dt;
                    pos.x = Math.max(bath.xMin + radius, Math.min(pos.x + Math.sin(UnityEngine.Time.time * 5.0 + i) * 12.0 * dt, bath.xMax - radius));
                    bubble.localPosition = UnityEngine.Vector3.FromVector2(pos.$clone());
                    if (pos.y + radius >= bath.yMax) {
                        bubble.gameObject.SetActive(false);
                    }
                }
            },
            /*AcidSpecimen.Update end.*/

            /*AcidSpecimen.PickPart start.*/
            PickPart: function (screen, camera) {
if ( TRACE ) { TRACE( "AcidSpecimen#PickPart", this ); }

                for (var i = (this.layers.Count - 1) | 0; i >= 0; i = (i - 1) | 0) {
                    var p = this.layers.getItem(i);
                    var local = UnityEngine.Vector2.FromVector3(p.joint.InverseTransformPoint(WorldSprite.ScreenPoint(camera, screen, p.joint)));
                    var rect = p.pixelBounds.$clone();
                    local = local.$clone().sub( rect.min.$clone() );
                    var x = Math.floor(local.x), y = Math.floor(local.y);
                    if (x < 0 || x >= p.width || y < 0 || y >= rect.height) {
                        continue;
                    }
                    var index = (Bridge.Int.mul(y, p.width) + x) | 0;
                    if (p.pixels[index].a > 0) {
                        return p.joint;
                    }
                }
                return null;
            },
            /*AcidSpecimen.PickPart end.*/

            /*AcidSpecimen.Corrode start.*/
            Corrode: function (dt) {
if ( TRACE ) { TRACE( "AcidSpecimen#Corrode", this ); }

                var eating = false;
                var bath = this.LiquidBounds.$clone();
                // The tank floor stops the rigidbodies. Artwork extending into the floor stays submerged.
                for (var n = 0; n < this.layers.Count; n = (n + 1) | 0) {
                    var p = this.layers.getItem(n);
                    if (p.remaining === 0) {
                        continue;
                    }
                    var pivot = UnityEngine.Vector2.FromVector3(this.Liquid.InverseTransformPoint(p.joint.position));
                    var outside = pivot.x < bath.xMin || pivot.x > bath.xMax;
                    if (outside && pivot.y <= bath.yMax) {
                        continue;
                    }
                    var wallDistance = Math.abs(pivot.x - Math.max(bath.xMin, Math.min(pivot.x, bath.xMax)));
                    var corner = p.pixelBounds.min.$clone().add( new pc.Vec2( 0.5, 0.5 ) );
                    var origin = UnityEngine.Vector2.FromVector3(this.Liquid.InverseTransformPoint(p.joint.TransformPoint$1(UnityEngine.Vector3.FromVector2(corner))));
                    var dx = UnityEngine.Vector2.FromVector3(this.Liquid.InverseTransformPoint(p.joint.TransformPoint$1(UnityEngine.Vector3.FromVector2(corner.$clone().add( pc.Vec2.RIGHT.clone() ))))).sub( origin );
                    var dy = UnityEngine.Vector2.FromVector3(this.Liquid.InverseTransformPoint(p.joint.TransformPoint$1(UnityEngine.Vector3.FromVector2(corner.$clone().add( pc.Vec2.UP.clone() ))))).sub( origin );
                    var dirty = false;
                    for (var slot = (p.remaining - 1) | 0; slot >= 0; slot = (slot - 1) | 0) {
                        var i = p.active[slot];
                        var x = i % p.width, y = (Bridge.Int.div(i, p.width)) | 0;
                        var px = origin.x + dx.x * x + dy.x * y;
                        var py = origin.y + dx.y * x + dy.y * y;
                        if (px < bath.xMin || px >= bath.xMax || py >= bath.yMax) {
                            continue;
                        }
                        // A pixel beyond the near wall is wet only if the part reaches over the rim.
                        if (outside && (pivot.y - bath.yMax) * Math.abs(px - pivot.x) < (pivot.y - py) * wallDistance) {
                            continue;
                        }
                        if (!eating) {
                            this.bubbleContact = new pc.Vec2( px, py );
                        }
                        eating = true;
                        var before = p.dose[i];
                        p.dose[i] += dt;
                        var limit = p.resistance[i];
                        if (p.dose[i] >= limit) {
                            p.pixels[i] = p.exposedBone[i].$clone();
                            p.active[slot] = p.active[((p.remaining = (p.remaining - 1) | 0))];
                            this.remaining = (this.remaining - 1) | 0;
                            dirty = true;
                        } else if (before < limit * 0.45 && p.dose[i] >= limit * 0.45) {
                            p.pixels[i] = p.exposedTissue[i].$clone();
                            dirty = true;
                        }
                        if (p.solid[i] && p.pixels[i].a === 0 && p.exposedBone[i].a === 0 && (p.dose[i] >= limit * 0.45 || p.exposedTissue[i].a === 0)) {
                            AcidSpecimen.RemoveAppendagePixel(p, i);
                            p.solid[i] = false;
                            p.cutPending = true;
                        }
                    }
                    if (dirty) {
                        p.surface.SetPixels32$1(p.pixels);
                        p.surface.Apply$1(false, false);
                    }
                }
                this.nextCutCheck -= dt;
                if (this.nextCutCheck <= 0.0) {
                    this.nextCutCheck = 0.08;
                    var count = this.layers.Count;
                    for (var n1 = 0; n1 < count; n1 = (n1 + 1) | 0) {
                        if (this.layers.getItem(n1).cutPending) {
                            this.CheckCut(this.layers.getItem(n1));
                        }
                    }
                }
                this.timeWithoutErosion = eating ? 0.0 : this.timeWithoutErosion + dt;
                // A small part can rest on the lip indefinitely. Allow the active reaction to finish first.
                var finished = this.remaining === 0 || (this.initialPixelCount > 0 && this.remaining <= this.initialPixelCount * 0.1 && this.timeWithoutErosion >= 1.1);
                eating = eating && !finished;
                if (eating !== this.sizzling) {
                    if (eating) {
                        this.acidSizzle.Play();
                    } else {
                        this.acidSizzle.Stop();
                    }
                    this.sizzling = eating;
                }
                return finished;
            },
            /*AcidSpecimen.Corrode end.*/

            /*AcidSpecimen.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "AcidSpecimen#OnDestroy", this ); }

                var $t;
                if (UnityEngine.Object.op_Implicit(this.bubbleSprite)) {
                    UnityEngine.Object.Destroy(this.bubbleSprite);
                }
                if (UnityEngine.Object.op_Implicit(this.bubbleTexture)) {
                    UnityEngine.Object.Destroy(this.bubbleTexture);
                }
                $t = Bridge.getEnumerator(this.layers);
                try {
                    while ($t.moveNext()) {
                        var p = $t.Current;
                        if (UnityEngine.Object.op_Implicit(p.sprite)) {
                            UnityEngine.Object.Destroy(p.sprite);
                        }
                        if (UnityEngine.Object.op_Implicit(p.surface)) {
                            UnityEngine.Object.Destroy(p.surface);
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*AcidSpecimen.OnDestroy end.*/


        }
    });
    /*AcidSpecimen end.*/

    /*AcidSpecimen+Connection start.*/
    Bridge.define("AcidSpecimen.Connection", {
        $kind: 1002,
        fields: {
            hinge: null,
            limb: null,
            trunk: null,
            limbPixel: 0,
            trunkPixel: 0
        }
    });
    /*AcidSpecimen+Connection end.*/

    /*AcidSpecimen+Part start.*/
    Bridge.define("AcidSpecimen.Part", {
        $kind: 1002,
        fields: {
            joint: null,
            pixelBounds: null,
            layerOrigins: null,
            boneOrigin: null,
            surface: null,
            sprite: null,
            pixels: null,
            exposedTissue: null,
            exposedBone: null,
            dose: null,
            resistance: null,
            active: null,
            remaining: 0,
            width: 0,
            appendageBoxes: null,
            solidPixels: null,
            originalSolid: null,
            solid: null,
            islands: null,
            cutPending: false,
            order: 0,
            coreBounds: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "AcidSpecimen.Part#init", this ); }

                this.pixelBounds = new UnityEngine.Rect();
                this.boneOrigin = new UnityEngine.Vector2();
                this.coreBounds = new UnityEngine.Rect();
            }
        }
    });
    /*AcidSpecimen+Part end.*/

    /*ActiveOnActive start.*/
    Bridge.define("ActiveOnActive", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            active: null
        },
        methods: {
            /*ActiveOnActive.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "ActiveOnActive#Start", this ); }

                this.active.ForEach(function (o) {
                    o.SetActive(true);
                });
            },
            /*ActiveOnActive.Start end.*/


        }
    });
    /*ActiveOnActive end.*/

    /*ActiveOnClick start.*/
    Bridge.define("ActiveOnClick", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            button: null,
            clickSound: null,
            active: null
        },
        methods: {
            /*ActiveOnClick.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "ActiveOnClick#Start", this ); }

                this.button.onClick.AddListener(Bridge.fn.bind(this, function () {
                    AudioController.Ins.PlaySFX(this.clickSound);
                    this.active.ForEach(function (o) {
                        o.SetActive(true);
                    });
                    this.transform.parent.gameObject.SetActive(false);
                }));
            },
            /*ActiveOnClick.Start end.*/


        }
    });
    /*ActiveOnClick end.*/

    /*AudioController start.*/
    Bridge.define("AudioController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Ins: null
            }
        },
        fields: {
            BGM: null,
            musicSource: null,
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

            /*AudioController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "AudioController#Start", this ); }

                this.musicSource.clip = this.BGM;
                this.musicSource.Play();
            },
            /*AudioController.Start end.*/

            /*AudioController.PlaySFX start.*/
            PlaySFX: function (clip) {
if ( TRACE ) { TRACE( "AudioController#PlaySFX", this ); }

                if (!UnityEngine.Object.op_Implicit(clip)) {
                    return;
                }
                this.GetFreeSource().PlayOneShot(clip);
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

                var s = new UnityEngine.GameObject.ctor().AddComponent(UnityEngine.AudioSource);
                s.transform.SetParent(this.pool);
                return s;
            },
            /*AudioController.CreateNewSource end.*/


        }
    });
    /*AudioController end.*/

    /*BodySprite start.*/
    Bridge.define("BodySprite", {
        $kind: 4,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "BodySprite#getDefaultValue", this ); }
 return new BodySprite(); }
            }
        },
        fields: {
            Renderer: null,
            ZombieSprite: null
        },
        ctors: {
            ctor: function () {
if ( TRACE ) { TRACE( "BodySprite#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "BodySprite#getHashCode", this ); }

                var h = Bridge.addHash([3805758729, this.Renderer, this.ZombieSprite]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "BodySprite#equals", this ); }

                if (!Bridge.is(o, BodySprite)) {
                    return false;
                }
                return Bridge.equals(this.Renderer, o.Renderer) && Bridge.equals(this.ZombieSprite, o.ZombieSprite);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "BodySprite#$clone", this ); }

                var s = to || new BodySprite();
                s.Renderer = this.Renderer;
                s.ZombieSprite = this.ZombieSprite;
                return s;
            }
        }
    });
    /*BodySprite end.*/

    /*BonkController start.*/
    Bridge.define("BonkController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            target: null,
            maxBonk: 0,
            hitSound: null,
            sawBlade: null,
            count: 0
        },
        methods: {
            /*BonkController.OnCollisionEnter2D start.*/
            OnCollisionEnter2D: function (collision) {
if ( TRACE ) { TRACE( "BonkController#OnCollisionEnter2D", this ); }

                if (!this.isActiveAndEnabled || !collision.gameObject.CompareTag(this.target)) {
                    return;
                }
                if (UnityEngine.Object.op_Implicit(this.sawBlade) && UnityEngine.Object.op_Implicit(collision.rigidbody)) {
                    var blade = UnityEngine.Vector2.FromVector3(this.sawBlade.transform.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.sawBlade.offset)));
                    var away = UnityEngine.Vector2.FromVector3(collision.transform.position).sub( blade );
                    var impulse = (away.clone().normalize().$clone().add( pc.Vec2.UP.clone().scale( 0.3 ) )).scale( Math.max(0.55, Math.min(collision.relativeVelocity.length() * 0.18, 3.0)) );
                    collision.rigidbody.AddForceAtPosition(impulse, blade, UnityEngine.ForceMode2D.Impulse);
                }
                AudioController.Ins.PlaySFX(this.hitSound);
                this.count = (this.count + 1) | 0;
                if (this.count === this.maxBonk) {
                    GameController.Ins.KillMonster();
                }
                VFXController.Ins.SpawnVFX(UnityEngine.Vector2.FromVector3(collision.transform.position));
            },
            /*BonkController.OnCollisionEnter2D end.*/


        }
    });
    /*BonkController end.*/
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
                                this.tween = DG.Tweening.DOTweenModulePhysics2D.DOMove(Bridge.cast(this.target, UnityEngine.Rigidbody2D), UnityEngine.Vector2.FromVector3(this.endValueV3.$clone()), this.duration, this.optionalBool0);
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
                                this.tween = DG.Tweening.DOTweenModulePhysics2D.DORotate(Bridge.cast(this.target, UnityEngine.Rigidbody2D), this.endValueFloat, this.duration);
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

    /*DG.Tweening.DOTweenModulePhysics2D start.*/
    Bridge.define("DG.Tweening.DOTweenModulePhysics2D", {
        statics: {
            methods: {
                /*DG.Tweening.DOTweenModulePhysics2D.DOMove:static start.*/
                /**
                 * Tweens a Rigidbody2D's position to the given value.
                 Also stores the Rigidbody2D as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModulePhysics2D
                 * @memberof DG.Tweening.DOTweenModulePhysics2D
                 * @param   {UnityEngine.Rigidbody2D}           target      
                 * @param   {UnityEngine.Vector2}               endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOMove: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModulePhysics2D#DOMove", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.position;
                    }, Bridge.fn.cacheBind(target, target.MovePosition), endValue.$clone(), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$9(t, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModulePhysics2D.DOMove:static end.*/

                /*DG.Tweening.DOTweenModulePhysics2D.DOMoveX:static start.*/
                /**
                 * Tweens a Rigidbody2D's X position to the given value.
                 Also stores the Rigidbody2D as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModulePhysics2D
                 * @memberof DG.Tweening.DOTweenModulePhysics2D
                 * @param   {UnityEngine.Rigidbody2D}           target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOMoveX: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModulePhysics2D#DOMoveX", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.position;
                    }, Bridge.fn.cacheBind(target, target.MovePosition), new pc.Vec2( endValue, 0 ), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$8(t, DG.Tweening.AxisConstraint.X, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModulePhysics2D.DOMoveX:static end.*/

                /*DG.Tweening.DOTweenModulePhysics2D.DOMoveY:static start.*/
                /**
                 * Tweens a Rigidbody2D's Y position to the given value.
                 Also stores the Rigidbody2D as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModulePhysics2D
                 * @memberof DG.Tweening.DOTweenModulePhysics2D
                 * @param   {UnityEngine.Rigidbody2D}           target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @param   {boolean}                           snapping    If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOMoveY: function (target, endValue, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModulePhysics2D#DOMoveY", this ); }

                    if (snapping === void 0) { snapping = false; }
                    var t = DG.Tweening.DOTween.To$11(function () {
                        return target.position;
                    }, Bridge.fn.cacheBind(target, target.MovePosition), new pc.Vec2( 0, endValue ), duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$8(t, DG.Tweening.AxisConstraint.Y, snapping), target);
                    return t;
                },
                /*DG.Tweening.DOTweenModulePhysics2D.DOMoveY:static end.*/

                /*DG.Tweening.DOTweenModulePhysics2D.DORotate:static start.*/
                /**
                 * Tweens a Rigidbody2D's rotation to the given value.
                 Also stores the Rigidbody2D as the tween's target so it can be used for filtered operations
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModulePhysics2D
                 * @memberof DG.Tweening.DOTweenModulePhysics2D
                 * @param   {UnityEngine.Rigidbody2D}           target      
                 * @param   {number}                            endValue    The end value to reach
                 * @param   {number}                            duration    The duration of the tween
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DORotate: function (target, endValue, duration) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModulePhysics2D#DORotate", this ); }

                    var t = DG.Tweening.DOTween.To$4(function () {
                        return target.rotation;
                    }, Bridge.fn.cacheBind(target, target.MoveRotation), endValue, duration);
                    DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(System.Single,System.Single,DG.Tweening.Plugins.Options.FloatOptions), t, target);
                    return t;
                },
                /*DG.Tweening.DOTweenModulePhysics2D.DORotate:static end.*/

                /*DG.Tweening.DOTweenModulePhysics2D.DOJump:static start.*/
                /**
                 * Tweens a Rigidbody2D's position to the given value, while also applying a jump effect along the Y axis.
                 Returns a Sequence instead of a Tweener.
                 Also stores the Rigidbody2D as the tween's target so it can be used for filtered operations.
                 <p>IMPORTANT: a rigidbody2D can't be animated in a jump arc using MovePosition, so the tween will directly set the position</p>
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModulePhysics2D
                 * @memberof DG.Tweening.DOTweenModulePhysics2D
                 * @param   {UnityEngine.Rigidbody2D}    target       
                 * @param   {UnityEngine.Vector2}        endValue     The end value to reach
                 * @param   {number}                     jumpPower    Power of the jump (the max height of the jump is represented by this plus the final Y offset)
                 * @param   {number}                     numJumps     Total number of jumps
                 * @param   {number}                     duration     The duration of the tween
                 * @param   {boolean}                    snapping     If TRUE the tween will smoothly snap all values to integers
                 * @return  {DG.Tweening.Sequence}
                 */
                DOJump: function (target, endValue, jumpPower, numJumps, duration, snapping) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModulePhysics2D#DOJump", this ); }

                    if (snapping === void 0) { snapping = false; }
                    if (numJumps < 1) {
                        numJumps = 1;
                    }
                    var startPosY = 0;
                    var offsetY = -1;
                    var offsetYSet = false;
                    var s = DG.Tweening.DOTween.Sequence();
                    var yTween = DG.Tweening.TweenSettingsExtensions.OnStart(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetLoops$1(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetRelative(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetEase$2(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$8(DG.Tweening.DOTween.To$11(function () {
                        return target.position;
                    }, function (x) {
                        target.position = x.$clone();
                    }, new pc.Vec2( 0, jumpPower ), duration / (Bridge.Int.mul(numJumps, 2))), DG.Tweening.AxisConstraint.Y, snapping), DG.Tweening.Ease.OutQuad)), Bridge.Int.mul(numJumps, 2), DG.Tweening.LoopType.Yoyo), function () {
                        startPosY = target.position.y;
                    });
                    DG.Tweening.TweenSettingsExtensions.SetEase$2(DG.Tweening.Sequence, DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Sequence, DG.Tweening.TweenSettingsExtensions.Join(DG.Tweening.TweenSettingsExtensions.Append(s, DG.Tweening.TweenSettingsExtensions.SetEase$2(DG.Tweening.Tweener, DG.Tweening.TweenSettingsExtensions.SetOptions$8(DG.Tweening.DOTween.To$11(function () {
                        return target.position;
                    }, function (x) {
                        target.position = x.$clone();
                    }, new pc.Vec2( endValue.x, 0 ), duration), DG.Tweening.AxisConstraint.X, snapping), DG.Tweening.Ease.Linear)), yTween), target), DG.Tweening.DOTween.defaultEaseType);
                    DG.Tweening.TweenSettingsExtensions.OnUpdate(DG.Tweening.Tween, yTween, function () {
                        if (!offsetYSet) {
                            offsetYSet = true;
                            offsetY = s.isRelative ? endValue.y : endValue.y - startPosY;
                        }
                        var pos = UnityEngine.Vector3.FromVector2(target.position.$clone());
                        pos.y += DG.Tweening.DOVirtual.EasedValue(0, offsetY, DG.Tweening.TweenExtensions.ElapsedPercentage(yTween), DG.Tweening.Ease.OutQuad);
                        target.MovePosition$1(pos);
                    });
                    return s;
                },
                /*DG.Tweening.DOTweenModulePhysics2D.DOJump:static end.*/

                /*DG.Tweening.DOTweenModulePhysics2D.DOPath:static start.*/
                /**
                 * Tweens a Rigidbody2D's position through the given path waypoints, using the chosen path algorithm.
                 Also stores the Rigidbody2D as the tween's target so it can be used for filtered operations.
                 <p>NOTE: to tween a Rigidbody2D correctly it should be set to kinematic at least while being tweened.</p><p>BEWARE: doesn't work on Windows Phone store (waiting for Unity to fix their own bug).
                 If you plan to publish there you should use a regular transform.DOPath.</p>
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModulePhysics2D
                 * @memberof DG.Tweening.DOTweenModulePhysics2D
                 * @param   {UnityEngine.Rigidbody2D}           target        
                 * @param   {Array.<UnityEngine.Vector2>}       path          The waypoints to go through
                 * @param   {number}                            duration      The duration of the tween
                 * @param   {DG.Tweening.PathType}              pathType      The type of path: Linear (straight path), CatmullRom (curved CatmullRom path) or CubicBezier (curved with control points)
                 * @param   {DG.Tweening.PathMode}              pathMode      The path mode: 3D, side-scroller 2D, top-down 2D
                 * @param   {number}                            resolution    The resolution of the path (useless in case of Linear paths): higher resolutions make for more detailed curved paths but are more expensive.
                 Defaults to 10, but a value of 5 is usually enough if you don't have dramatic long curves between waypoints
                 * @param   {?UnityEngine.Color}                gizmoColor    The color of the path (shown when gizmos are active in the Play panel and the tween is running)
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOPath: function (target, path, duration, pathType, pathMode, resolution, gizmoColor) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModulePhysics2D#DOPath", this ); }

                    if (pathType === void 0) { pathType = 0; }
                    if (pathMode === void 0) { pathMode = 1; }
                    if (resolution === void 0) { resolution = 10; }
                    if (gizmoColor === void 0) { gizmoColor = null; }
                    if (resolution < 1) {
                        resolution = 1;
                    }
                    var len = path.length;
                    var path3D = System.Array.init(len, function (){
                        return new UnityEngine.Vector3();
                    }, UnityEngine.Vector3);
                    for (var i = 0; i < len; i = (i + 1) | 0) {
                        path3D[i] = UnityEngine.Vector3.FromVector2(path[i].$clone());
                    }
                    var t = DG.Tweening.TweenSettingsExtensions.SetUpdate$1(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector3,DG.Tweening.Plugins.Core.PathCore.Path,DG.Tweening.Plugins.Options.PathOptions), DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector3,DG.Tweening.Plugins.Core.PathCore.Path,DG.Tweening.Plugins.Options.PathOptions), DG.Tweening.DOTween.To(UnityEngine.Vector3, DG.Tweening.Plugins.Core.PathCore.Path, DG.Tweening.Plugins.Options.PathOptions, DG.Tweening.Plugins.PathPlugin.Get(), function () {
                        return UnityEngine.Vector3.FromVector2(target.position);
                    }, function (x) {
                        target.MovePosition$1(x);
                    }, new DG.Tweening.Plugins.Core.PathCore.Path.$ctor1(pathType, path3D, resolution, System.Nullable.lift1("$clone", gizmoColor)), duration), target), DG.Tweening.UpdateType.Fixed);

                    t.plugOptions.isRigidbody2D = true;
                    t.plugOptions.mode = pathMode;
                    return t;
                },
                /*DG.Tweening.DOTweenModulePhysics2D.DOPath:static end.*/

                /*DG.Tweening.DOTweenModulePhysics2D.DOPath$1:static start.*/
                DOPath$1: function (target, path, duration, pathMode) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModulePhysics2D#DOPath$1", this ); }

                    if (pathMode === void 0) { pathMode = 1; }
                    var t = DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector3,DG.Tweening.Plugins.Core.PathCore.Path,DG.Tweening.Plugins.Options.PathOptions), DG.Tweening.DOTween.To(UnityEngine.Vector3, DG.Tweening.Plugins.Core.PathCore.Path, DG.Tweening.Plugins.Options.PathOptions, DG.Tweening.Plugins.PathPlugin.Get(), function () {
                        return UnityEngine.Vector3.FromVector2(target.position);
                    }, function (x) {
                        target.MovePosition$1(x);
                    }, path, duration), target);

                    t.plugOptions.isRigidbody2D = true;
                    t.plugOptions.mode = pathMode;
                    return t;
                },
                /*DG.Tweening.DOTweenModulePhysics2D.DOPath$1:static end.*/

                /*DG.Tweening.DOTweenModulePhysics2D.DOLocalPath:static start.*/
                /**
                 * Tweens a Rigidbody2D's localPosition through the given path waypoints, using the chosen path algorithm.
                 Also stores the Rigidbody2D as the tween's target so it can be used for filtered operations
                 <p>NOTE: to tween a Rigidbody2D correctly it should be set to kinematic at least while being tweened.</p><p>BEWARE: doesn't work on Windows Phone store (waiting for Unity to fix their own bug).
                 If you plan to publish there you should use a regular transform.DOLocalPath.</p>
                 *
                 * @static
                 * @public
                 * @this DG.Tweening.DOTweenModulePhysics2D
                 * @memberof DG.Tweening.DOTweenModulePhysics2D
                 * @param   {UnityEngine.Rigidbody2D}           target        
                 * @param   {Array.<UnityEngine.Vector2>}       path          The waypoint to go through
                 * @param   {number}                            duration      The duration of the tween
                 * @param   {DG.Tweening.PathType}              pathType      The type of path: Linear (straight path), CatmullRom (curved CatmullRom path) or CubicBezier (curved with control points)
                 * @param   {DG.Tweening.PathMode}              pathMode      The path mode: 3D, side-scroller 2D, top-down 2D
                 * @param   {number}                            resolution    The resolution of the path: higher resolutions make for more detailed curved paths but are more expensive.
                 Defaults to 10, but a value of 5 is usually enough if you don't have dramatic long curves between waypoints
                 * @param   {?UnityEngine.Color}                gizmoColor    The color of the path (shown when gizmos are active in the Play panel and the tween is running)
                 * @return  {DG.Tweening.Core.TweenerCore$3}
                 */
                DOLocalPath: function (target, path, duration, pathType, pathMode, resolution, gizmoColor) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModulePhysics2D#DOLocalPath", this ); }

                    if (pathType === void 0) { pathType = 0; }
                    if (pathMode === void 0) { pathMode = 1; }
                    if (resolution === void 0) { resolution = 10; }
                    if (gizmoColor === void 0) { gizmoColor = null; }
                    if (resolution < 1) {
                        resolution = 1;
                    }
                    var len = path.length;
                    var path3D = System.Array.init(len, function (){
                        return new UnityEngine.Vector3();
                    }, UnityEngine.Vector3);
                    for (var i = 0; i < len; i = (i + 1) | 0) {
                        path3D[i] = UnityEngine.Vector3.FromVector2(path[i].$clone());
                    }
                    var trans = target.transform;
                    var t = DG.Tweening.TweenSettingsExtensions.SetUpdate$1(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector3,DG.Tweening.Plugins.Core.PathCore.Path,DG.Tweening.Plugins.Options.PathOptions), DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector3,DG.Tweening.Plugins.Core.PathCore.Path,DG.Tweening.Plugins.Options.PathOptions), DG.Tweening.DOTween.To(UnityEngine.Vector3, DG.Tweening.Plugins.Core.PathCore.Path, DG.Tweening.Plugins.Options.PathOptions, DG.Tweening.Plugins.PathPlugin.Get(), function () {
                        return trans.localPosition;
                    }, function (x) {
                        target.MovePosition$1(UnityEngine.Component.op_Equality(trans.parent, null) ? x.$clone() : trans.parent.TransformPoint$1(x));
                    }, new DG.Tweening.Plugins.Core.PathCore.Path.$ctor1(pathType, path3D, resolution, System.Nullable.lift1("$clone", gizmoColor)), duration), target), DG.Tweening.UpdateType.Fixed);

                    t.plugOptions.isRigidbody2D = true;
                    t.plugOptions.mode = pathMode;
                    t.plugOptions.useLocalPosition = true;
                    return t;
                },
                /*DG.Tweening.DOTweenModulePhysics2D.DOLocalPath:static end.*/

                /*DG.Tweening.DOTweenModulePhysics2D.DOLocalPath$1:static start.*/
                DOLocalPath$1: function (target, path, duration, pathMode) {
if ( TRACE ) { TRACE( "DG.Tweening.DOTweenModulePhysics2D#DOLocalPath$1", this ); }

                    if (pathMode === void 0) { pathMode = 1; }
                    var trans = target.transform;
                    var t = DG.Tweening.TweenSettingsExtensions.SetTarget(DG.Tweening.Core.TweenerCore$3(UnityEngine.Vector3,DG.Tweening.Plugins.Core.PathCore.Path,DG.Tweening.Plugins.Options.PathOptions), DG.Tweening.DOTween.To(UnityEngine.Vector3, DG.Tweening.Plugins.Core.PathCore.Path, DG.Tweening.Plugins.Options.PathOptions, DG.Tweening.Plugins.PathPlugin.Get(), function () {
                        return trans.localPosition;
                    }, function (x) {
                        target.MovePosition$1(UnityEngine.Component.op_Equality(trans.parent, null) ? x.$clone() : trans.parent.TransformPoint$1(x));
                    }, path, duration), target);

                    t.plugOptions.isRigidbody2D = true;
                    t.plugOptions.mode = pathMode;
                    t.plugOptions.useLocalPosition = true;
                    return t;
                },
                /*DG.Tweening.DOTweenModulePhysics2D.DOLocalPath$1:static end.*/


            }
        }
    });
    /*DG.Tweening.DOTweenModulePhysics2D end.*/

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

                    return UnityEngine.Component.op_Inequality(target.GetComponent(UnityEngine.Rigidbody2D), null);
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
                    if (!rBodyFoundAndTweened && tweenRigidbody) {
                        var rBody2D = target.GetComponent(UnityEngine.Rigidbody2D);
                        if (UnityEngine.Component.op_Inequality(rBody2D, null)) {
                            rBodyFoundAndTweened = true;
                            t = isLocal ? DG.Tweening.DOTweenModulePhysics2D.DOLocalPath$1(rBody2D, path, duration, pathMode) : DG.Tweening.DOTweenModulePhysics2D.DOPath$1(rBody2D, path, duration, pathMode);
                        }
                    }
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

    /*DropPiece start.*/
    Bridge.define("DropPiece", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            joint: null
        },
        methods: {
            /*DropPiece.OnCollisionEnter2D start.*/
            OnCollisionEnter2D: function (collision) {
if ( TRACE ) { TRACE( "DropPiece#OnCollisionEnter2D", this ); }

                if (this.joint.enabled && collision.gameObject.CompareTag("Trap")) {
                    this.joint.enabled = false;
                    this.StartCoroutine$1(this.ResetTag());
                    GameController.Ins.OnSawPartDetached(this.transform);
                }
            },
            /*DropPiece.OnCollisionEnter2D end.*/

            /*DropPiece.ResetTag start.*/
            ResetTag: function () {
if ( TRACE ) { TRACE( "DropPiece#ResetTag", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(0.5);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.joint.tag = "Untagged";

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
            /*DropPiece.ResetTag end.*/


        }
    });
    /*DropPiece end.*/

    /*ForestPointer start.*/
    Bridge.define("ForestPointer", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler,UnityEngine.EventSystems.IBeginDragHandler,UnityEngine.EventSystems.IDragHandler,UnityEngine.EventSystems.IEndDragHandler,UnityEngine.EventSystems.IPointerUpHandler],
        fields: {
            game: null,
            primaryHeld: false,
            primaryId: 0,
            eventCamera: null
        },
        alias: [
            "OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown",
            "OnBeginDrag", "UnityEngine$EventSystems$IBeginDragHandler$OnBeginDrag",
            "OnDrag", "UnityEngine$EventSystems$IDragHandler$OnDrag",
            "OnEndDrag", "UnityEngine$EventSystems$IEndDragHandler$OnEndDrag",
            "OnPointerUp", "UnityEngine$EventSystems$IPointerUpHandler$OnPointerUp"
        ],
        methods: {
            /*ForestPointer.OnPointerDown start.*/
            OnPointerDown: function (e) {
if ( TRACE ) { TRACE( "ForestPointer#OnPointerDown", this ); }

                this.game.Press(e.pointerId, e.position, e.pressEventCamera);
                if (e.pointerId > 0) {
                    return;
                }
                this.primaryId = e.pointerId;
                this.eventCamera = e.pressEventCamera;
                this.primaryHeld = true;
            },
            /*ForestPointer.OnPointerDown end.*/

            /*ForestPointer.OnBeginDrag start.*/
            OnBeginDrag: function (e) {
if ( TRACE ) { TRACE( "ForestPointer#OnBeginDrag", this ); }

                this.OnDrag(e);
            },
            /*ForestPointer.OnBeginDrag end.*/

            /*ForestPointer.OnDrag start.*/
            OnDrag: function (e) {
if ( TRACE ) { TRACE( "ForestPointer#OnDrag", this ); }

                this.game.Move(e.pointerId, e.position, e.pressEventCamera);
            },
            /*ForestPointer.OnDrag end.*/

            /*ForestPointer.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "ForestPointer#Update", this ); }

                // Playworks can deliver a press and release without intermediate drag events.
                if (this.primaryHeld && UnityEngine.Input.GetMouseButton(0)) {
                    this.game.Move(this.primaryId, UnityEngine.Vector2.FromVector3(UnityEngine.Input.mousePosition), this.eventCamera);
                }
            },
            /*ForestPointer.Update end.*/

            /*ForestPointer.OnEndDrag start.*/
            OnEndDrag: function (e) {
if ( TRACE ) { TRACE( "ForestPointer#OnEndDrag", this ); }

                this.OnPointerUp(e);
            },
            /*ForestPointer.OnEndDrag end.*/

            /*ForestPointer.OnPointerUp start.*/
            OnPointerUp: function (e) {
if ( TRACE ) { TRACE( "ForestPointer#OnPointerUp", this ); }

                if (e.pointerId === this.primaryId) {
                    this.primaryHeld = false;
                }
                this.game.Release(e.pointerId);
            },
            /*ForestPointer.OnPointerUp end.*/

            /*ForestPointer.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "ForestPointer#OnDisable", this ); }

                if (this.primaryHeld) {
                    this.game.Release(this.primaryId);
                }
                this.primaryHeld = false;
            },
            /*ForestPointer.OnDisable end.*/


        }
    });
    /*ForestPointer end.*/

    /*ForestVariant start.*/
    Bridge.define("ForestVariant", {
        fields: {
            dnaIcon: null,
            tail: null,
            labPivots: null,
            parts: null
        }
    });
    /*ForestVariant end.*/

    /*GameController start.*/
    Bridge.define("GameController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Ins: null
            },
            methods: {
                /*GameController.ApplyVariant:static start.*/
                ApplyVariant: function (pieces, variant) {
if ( TRACE ) { TRACE( "GameController#ApplyVariant", this ); }

                    var $t;
                    for (var i = 0; i < pieces.length; i = (i + 1) | 0) {
                        pieces[i].sprite = variant.parts[i];
                    }
                    if (UnityEngine.Object.op_Implicit(variant.tail)) {
                        var torso = pieces[1];
                        var tail = new UnityEngine.GameObject.$ctor2("Shark tail").AddComponent(UnityEngine.SpriteRenderer);
                        tail.transform.SetParent(torso.transform, false);
                        tail.sprite = variant.tail;
                        tail.sharedMaterial = torso.sharedMaterial;
                        tail.sortingLayerID = torso.sortingLayerID;
                        var rearOrder = torso.sortingOrder;
                        $t = Bridge.getEnumerator(pieces);
                        try {
                            while ($t.moveNext()) {
                                var part = $t.Current;
                                rearOrder = UnityEngine.Mathf.Min(rearOrder, part.sortingOrder);
                            }
                        } finally {
                            if (Bridge.is($t, System.IDisposable)) {
                                $t.System$IDisposable$Dispose();
                            }
                        }
                        tail.sortingOrder = (rearOrder - 1) | 0;
                    }
                },
                /*GameController.ApplyVariant:static end.*/

                /*GameController.HandPoint:static start.*/
                HandPoint: function (panel, world) {
if ( TRACE ) { TRACE( "GameController#HandPoint", this ); }

                    var point = { v : new UnityEngine.Vector2() };
                    UnityEngine.RectTransformUtility.ScreenPointToLocalPointInRectangle(panel, UnityEngine.Vector2.FromVector3(UnityEngine.Camera.main.WorldToScreenPoint(world)), null, point);
                    return point.v.$clone();
                },
                /*GameController.HandPoint:static end.*/


            }
        },
        fields: {
            OnNextLevel: null,
            lab: null,
            sawStage: null,
            sawControls: null,
            acidStage: null,
            serumStage: null,
            sharedGround: null,
            dna: null,
            variants: null,
            acidSpecimen: null,
            serumRagdoll: null,
            ragdollRoots: null,
            labWorld: null,
            acidWorld: null,
            serumWorld: null,
            dnaSelectSound: null,
            sawMotor: null,
            acidMotion: null,
            fusion: null,
            ragdoll: null,
            victim: null,
            surface: null,
            saw: null,
            hanging: null,
            tutorialHands: null,
            acidBody: null,
            serumChoices: null,
            tutorialStartTime: 0,
            stage: 0,
            pointerId: 0,
            dragging: false,
            transitioning: false,
            acidFinished: false
        },
        methods: {
            /*GameController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "GameController#Awake", this ); }

                var $t, $t1;
                GameController.Ins = this;
                $t = Bridge.getEnumerator(this.ragdollRoots);
                try {
                    while ($t.moveNext()) {
                        var root = $t.Current;
                        $t1 = Bridge.getEnumerator(root.GetComponentsInChildren$1(UnityEngine.Rigidbody2D, true));
                        try {
                            while ($t1.moveNext()) {
                                var body = $t1.Current;
                                RagdollGravity.Track(body);
                            }
                        } finally {
                            if (Bridge.is($t1, System.IDisposable)) {
                                $t1.System$IDisposable$Dispose();
                            }
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                RagdollGravity.Track(this.saw.GetComponent(UnityEngine.Rigidbody2D));
            },
            /*GameController.Awake end.*/

            /*GameController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "GameController#Start", this ); }

                this.tutorialStartTime = UnityEngine.Time.time;
                for (var i = 0; i < this.dna.length; i = (i + 1) | 0) {
                    var choice = { v : i };
                    this.dna[i].onClick.AddListener((function ($me, choice) {
                        return Bridge.fn.bind($me, function () {
                            this.Choose(choice.v);
                        });
                    })(this, choice));
                }
            },
            /*GameController.Start end.*/

            /*GameController.Choose start.*/
            Choose: function (choice) {
if ( TRACE ) { TRACE( "GameController#Choose", this ); }

                if (this.stage !== 0 || this.transitioning) {
                    return;
                }
                this.tutorialHands[this.stage].gameObject.SetActive(false);
                this.transitioning = true;
                var variant = this.variants[choice];
                AudioController.Ins.PlaySFX(this.dnaSelectSound);
                GameController.ApplyVariant(this.ragdoll, variant);
                GameController.ApplyVariant(this.serumRagdoll, variant);
                this.acidSpecimen.Select(choice);
                this.StartCoroutine$1(this.Fuse(variant));
            },
            /*GameController.Choose end.*/

            /*GameController.Fuse start.*/
            Fuse: function (result) {
if ( TRACE ) { TRACE( "GameController#Fuse", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $t,
                    b,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $t = Bridge.getEnumerator(this.dna);
                                        try {
                                            while ($t.moveNext()) {
                                                b = $t.Current;
                                                b.gameObject.SetActive(false);
                                            }
                                        } finally {
                                            if (Bridge.is($t, System.IDisposable)) {
                                                $t.System$IDisposable$Dispose();
                                            }
                                        }
                                        $enumerator.current = this.StartCoroutine$1(this.fusion.Play(result));
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.lab.SetActive(false);
                                        this.labWorld.SetActive(false);
                                        this.stage = 1;
                                        this.tutorialStartTime = UnityEngine.Time.time;
                                        this.sawStage.SetActive(true);
                                        this.sharedGround.enabled = false;
                                        this.saw.enabled = false;
                                        this.sawControls.SetActive(true);
                                        this.transitioning = false;
                                        if (!Bridge.staticEquals(this.OnNextLevel, null)) {
                                            this.OnNextLevel();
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
            /*GameController.Fuse end.*/

            /*GameController.Press start.*/
            Press: function (id, screen, uiCamera) {
if ( TRACE ) { TRACE( "GameController#Press", this ); }

                if (this.dragging || this.transitioning || (this.stage !== 1 && this.stage !== 2)) {
                    return;
                }
                if (this.stage === 2) {
                    var heldPart = this.acidSpecimen.PickPart(screen, UnityEngine.Camera.main);
                    if (!UnityEngine.Object.op_Implicit(heldPart)) {
                        return;
                    }
                    var grabPoint = UnityEngine.Vector2.FromVector3(heldPart.InverseTransformPoint(WorldSprite.ScreenPoint(UnityEngine.Camera.main, screen, heldPart)));
                    this.acidMotion.Grab(heldPart, grabPoint);
                } else {
                    this.sawMotor.Play();
                }
                this.pointerId = id;
                this.tutorialHands[this.stage].gameObject.SetActive(false);
                this.dragging = true;
                this.Move(id, screen, UnityEngine.Camera.main);
            },
            /*GameController.Press end.*/

            /*GameController.Move start.*/
            Move: function (id, screen, uiCamera) {
if ( TRACE ) { TRACE( "GameController#Move", this ); }

                if (!this.dragging || this.pointerId !== id) {
                    return;
                }
                if (this.stage === 1) {
                    this.saw.target = UnityEngine.Vector2.FromVector3(UnityEngine.Camera.main.ScreenToWorldPoint(UnityEngine.Vector3.FromVector2(screen)));
                    this.saw.enabled = true;
                }
                if (this.stage === 2) {
                    this.acidMotion.Drag(WorldSprite.ScreenPoint(UnityEngine.Camera.main, screen, this.victim));
                }
            },
            /*GameController.Move end.*/

            /*GameController.Release start.*/
            Release: function (id) {
if ( TRACE ) { TRACE( "GameController#Release", this ); }

                if (!this.dragging || this.pointerId !== id) {
                    return;
                }
                this.dragging = false;
                if (this.stage === 1) {
                    this.saw.enabled = false;
                    this.sawMotor.Stop();
                }
                if (this.stage === 2) {
                    this.acidMotion.Release();
                }
            },
            /*GameController.Release end.*/

            /*GameController.OnSawPartDetached start.*/
            OnSawPartDetached: function (part) {
if ( TRACE ) { TRACE( "GameController#OnSawPartDetached", this ); }

                if (UnityEngine.Component.op_Equality(part, this.ragdoll[0].transform)) {
                    this.KillMonster();
                }
            },
            /*GameController.OnSawPartDetached end.*/

            /*GameController.KillMonster start.*/
            KillMonster: function () {
if ( TRACE ) { TRACE( "GameController#KillMonster", this ); }

                if (this.stage !== 1 || this.transitioning) {
                    return;
                }
                this.transitioning = true;
                this.sawMotor.Stop();
                this.hanging.Dead(false);
                this.StartCoroutine$1(this.FinishSaw());
            },
            /*GameController.KillMonster end.*/

            /*GameController.FinishSaw start.*/
            FinishSaw: function () {
if ( TRACE ) { TRACE( "GameController#FinishSaw", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if ( this.dragging ) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 3;
                                        continue;
                                }
                                case 1: {
                                    $enumerator.current = null;
                                        $step = 2;
                                        return true;
                                }
                                case 2: {
                                    
                                        $step = 0;
                                        continue;
                                }
                                case 3: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(1.0);
                                        $step = 4;
                                        return true;
                                }
                                case 4: {
                                    this.sawControls.SetActive(false);
                                        this.sawStage.SetActive(false);
                                        VFXController.Ins.ClearBlood();
                                        this.sharedGround.enabled = true;
                                        this.stage = 2;
                                        this.tutorialStartTime = UnityEngine.Time.time;
                                        this.acidWorld.SetActive(true);
                                        this.acidStage.SetActive(true);
                                        // Let the camera frame the tank before building the screen-edge colliders.
                                        $enumerator.current = null;
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    this.acidMotion.Begin(this.surface, this.acidSpecimen);
                                        this.acidSpecimen.BuildPixels(this.acidMotion);
                                        this.transitioning = false;
                                        if (!Bridge.staticEquals(this.OnNextLevel, null)) {
                                            this.OnNextLevel();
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
            /*GameController.FinishSaw end.*/

            /*GameController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "GameController#Update", this ); }

                if (this.stage !== 2 || this.transitioning) {
                    return;
                }
                this.acidMotion.SyncPose();
                if (!this.acidFinished && this.acidSpecimen.Corrode(UnityEngine.Time.deltaTime)) {
                    this.acidFinished = true;
                    this.StartCoroutine$1(this.FinishAcid());
                }
            },
            /*GameController.Update end.*/

            /*GameController.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "GameController#LateUpdate", this ); }

                var hand = this.tutorialHands[this.stage];
                if (!hand.gameObject.activeInHierarchy) {
                    return;
                }
                var panel = Bridge.cast(hand.parent, UnityEngine.RectTransform);
                var elapsed = UnityEngine.Time.time - this.tutorialStartTime;
                if (this.stage === 0 || this.stage === 3) {
                    var choices = this.stage === 0 ? this.dna : this.serumChoices;
                    var tapTime = 0.85, moveTime = 0.35;
                    var cycle = 1.2;
                    var index = Math.floor(elapsed / cycle) % choices.length;
                    var phase = elapsed - Math.floor(elapsed / cycle) * cycle;
                    var card = Bridge.cast(choices[index].transform, UnityEngine.RectTransform);
                    var next = Bridge.cast(choices[(((index + 1) | 0)) % choices.length].transform, UnityEngine.RectTransform);
                    var slide = pc.math.smoothstep(0.0, 1.0, Math.max(0, Math.min(1, (phase - tapTime) / moveTime)));
                    var lift = 0.5 + 0.5 * Math.cos(Math.max(0, Math.min(1, phase / tapTime)) * 2.0 * UnityEngine.Mathf.PI);
                    var touchPoint = new pc.Vec2( 0.8, 0.25 );
                    var start = card.TransformPoint$1(UnityEngine.Vector3.FromVector2(UnityEngine.Rect.NormalizedToPoint(card.rect, touchPoint)));
                    var end = next.TransformPoint$1(UnityEngine.Vector3.FromVector2(UnityEngine.Rect.NormalizedToPoint(next.rect, touchPoint)));
                    var clearance = hand.rect.yMax * hand.localScale.y + 1.0 + 3.0 * lift;
                    hand.localPosition = panel.InverseTransformPoint(new pc.Vec3().lerp( start, end, slide )).add( pc.Vec3.DOWN.clone().clone().scale( clearance ) );
                    return;
                }

                var t = pc.math.smoothstep(0.0, 1.0, Math.max(0, Math.min(1, (elapsed - Math.floor(elapsed / 2.4) * 2.4 - 0.3) / 1.65)));
                if (this.stage === 1) {
                    // The saw is in the world; its controls and the hand share an overlay canvas.
                    var point = new pc.Vec3().lerp( this.saw.transform.position, this.ragdoll[1].bounds.center, t );
                    var local = { v : new UnityEngine.Vector2() };
                    if (UnityEngine.RectTransformUtility.ScreenPointToLocalPointInRectangle(panel, UnityEngine.Vector2.FromVector3(UnityEngine.Camera.main.WorldToScreenPoint(point)), null, local)) {
                        hand.localPosition = UnityEngine.Vector3.FromVector2(local.v.$clone());
                    }
                    return;
                }

                var body = GameController.HandPoint(panel, this.acidBody.position);
                var submerged = GameController.HandPoint(panel, this.acidSpecimen.Liquid.position);
                hand.localPosition = UnityEngine.Vector3.FromVector2(new pc.Vec2().lerp( body, submerged, t ));
            },
            /*GameController.LateUpdate end.*/

            /*GameController.FinishAcid start.*/
            FinishAcid: function () {
if ( TRACE ) { TRACE( "GameController#FinishAcid", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(0.75);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.dragging = false;
                                        this.acidMotion.Release();
                                        this.acidStage.SetActive(false);
                                        this.acidWorld.SetActive(false);
                                        this.stage = 3;
                                        this.tutorialStartTime = UnityEngine.Time.time;
                                        this.serumWorld.SetActive(true);
                                        this.serumStage.SetActive(true);
                                        if (!Bridge.staticEquals(this.OnNextLevel, null)) {
                                            this.OnNextLevel();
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
            /*GameController.FinishAcid end.*/


        }
    });
    /*GameController end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*JointedSpecimen start.*/
    Bridge.define("JointedSpecimen", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Units: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "JointedSpecimen#init", this ); }

                    this.Units = 100.0;
                }
            },
            methods: {
                /*JointedSpecimen.SetBox:static start.*/
                SetBox: function (box, left, low, right, high) {
if ( TRACE ) { TRACE( "JointedSpecimen#SetBox", this ); }

                    box.transform.position = UnityEngine.Vector3.FromVector2(new pc.Vec2( (left + right) * 0.5, (low + high) * 0.5 ));
                    box.size = new pc.Vec2( right - left, high - low );
                },
                /*JointedSpecimen.SetBox:static end.*/


            }
        },
        fields: {
            joints: null,
            torso: null,
            ropeAnchor: null,
            rope: null,
            tankArtwork: null,
            suspension: null,
            restLength: 0,
            releaseStretch: 0,
            returnTime: 0,
            gripStart: null,
            attachmentStart: null,
            origin: null,
            simulation: null,
            activeGrip: null,
            moving: null,
            pullingRope: false,
            extraColliders: null,
            surface: null,
            bath: null,
            view: null,
            ground: null,
            leftWall: null,
            rightWall: null,
            bottom: null,
            leftEdge: null,
            rightEdge: null,
            ceiling: null,
            liquidLeft: null,
            liquidRight: null,
            outerLeft: 0,
            outerRight: 0,
            tankFloor: 0,
            tankRim: 0,
            dragRequest: null,
            lastArea: null,
            lastSurface: null,
            lastGround: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "JointedSpecimen#init", this ); }

                this.gripStart = new UnityEngine.Vector2();
                this.attachmentStart = new UnityEngine.Vector2();
                this.origin = new UnityEngine.Vector2();
                this.liquidLeft = new UnityEngine.Vector2();
                this.liquidRight = new UnityEngine.Vector2();
                this.dragRequest = new UnityEngine.Vector2();
                this.lastArea = new UnityEngine.Rect();
                this.lastSurface = new UnityEngine.Vector2();
                this.lastGround = new UnityEngine.Vector2();
                this.origin = new pc.Vec2( 100.0, 100.0 );
                this.moving = new (System.Collections.Generic.Dictionary$2(UnityEngine.Transform,JointedSpecimen.Joint)).ctor();
                this.extraColliders = new (System.Collections.Generic.List$1(UnityEngine.BoxCollider2D)).ctor();
            }
        },
        methods: {
            /*JointedSpecimen.PhysicsPoint start.*/
            PhysicsPoint: function (world) {
if ( TRACE ) { TRACE( "JointedSpecimen#PhysicsPoint", this ); }

                return this.origin.$clone().add( UnityEngine.Vector2.FromVector3(this.transform.InverseTransformPoint(world)).scale( 1.0 / ( JointedSpecimen.Units ) ) );
            },
            /*JointedSpecimen.PhysicsPoint end.*/

            /*JointedSpecimen.Begin start.*/
            Begin: function (water, specimen) {
if ( TRACE ) { TRACE( "JointedSpecimen#Begin", this ); }

                var $t, $t1;
                this.surface = water;
                this.bath = specimen;
                this.view = UnityEngine.Camera.main;
                this.simulation = new UnityEngine.GameObject.$ctor2("Acid ragdoll physics");
                var torsoBody = null;
                $t = Bridge.getEnumerator(this.joints);
                try {
                    while ($t.moveNext()) {
                        var joint = { v : $t.Current };
                        var piece = new UnityEngine.GameObject.$ctor2(joint.v.part.name);
                        piece.transform.SetParent(this.simulation.transform, false);
                        piece.transform.position = UnityEngine.Vector3.FromVector2(this.PhysicsPoint(joint.v.part.position));
                        joint.v.body = piece.AddComponent(UnityEngine.Rigidbody2D);
                        RagdollGravity.Track(joint.v.body);
                        joint.v.body.mass = joint.v.mass;
                        joint.v.body.collisionDetectionMode = UnityEngine.CollisionDetectionMode2D.Continuous;
                        joint.v.collider = piece.AddComponent(UnityEngine.BoxCollider2D);
                        joint.v.collider.size = joint.v.colliderSize.$clone().scale( 1.0 / ( JointedSpecimen.Units ) );
                        joint.v.collider.offset = joint.v.colliderCenter.$clone().scale( 1.0 / ( JointedSpecimen.Units ) );
                        joint.v.boxes = (function ($me, joint) {
                                return function (_o1) {
                                    _o1.add(joint.v.collider);
                                    return _o1;
                                };
                            })(this, joint)(new (System.Collections.Generic.List$1(UnityEngine.BoxCollider2D)).ctor());
                        joint.v.safePosition = joint.v.body.position.$clone();
                        joint.v.safeAngle = joint.v.body.rotation;
                        if (UnityEngine.Component.op_Equality(joint.v.part, this.torso)) {
                            torsoBody = joint.v.body;
                        }
                        this.moving.add(joint.v.part, joint.v);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                for (var i = 0; i < this.joints.length; i = (i + 1) | 0) {
                    var joint1 = this.joints[i];
                    for (var j = 0; j < i; j = (j + 1) | 0) {
                        UnityEngine.Physics2D.IgnoreCollision(joint1.collider, this.joints[j].collider);
                    }
                    if (UnityEngine.Component.op_Equality(joint1.body, torsoBody)) {
                        continue;
                    }
                    var hinge = joint1.body.gameObject.AddComponent(UnityEngine.HingeJoint2D);
                    hinge.autoConfigureConnectedAnchor = false;
                    hinge.connectedBody = torsoBody;
                    hinge.anchor = pc.Vec2.ZERO.clone();
                    hinge.connectedAnchor = joint1.body.position.$clone().sub( torsoBody.position );
                    hinge.limits = ($t1 = new UnityEngine.JointAngleLimits2D(), $t1.min = -joint1.angleLimit, $t1.max = joint1.angleLimit, $t1);
                    hinge.useLimits = true;
                }
                this.suspension = torsoBody.gameObject.AddComponent(UnityEngine.DistanceJoint2D);
                this.suspension.autoConfigureConnectedAnchor = false;
                this.suspension.autoConfigureDistance = false;
                this.suspension.anchor = new pc.Vec2( 0.0, 0.24 );
                this.suspension.connectedAnchor = this.PhysicsPoint(this.ropeAnchor.position);
                this.suspension.distance = this.suspension.connectedAnchor.$clone().sub( UnityEngine.Vector2.FromVector3(torsoBody.transform.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.suspension.anchor))) ).length();
                this.restLength = this.suspension.distance;
                this.suspension.maxDistanceOnly = true;
                this.ground = this.Boundary("Ground");
                this.leftWall = this.Boundary("Left lip");
                this.rightWall = this.Boundary("Right lip");
                this.bottom = this.Boundary("Tank bottom");
                this.leftEdge = this.Boundary("Left screen edge");
                this.rightEdge = this.Boundary("Right screen edge");
                this.ceiling = this.Boundary("Top screen edge");
                this.FitBoundaries();
            },
            /*JointedSpecimen.Begin end.*/

            /*JointedSpecimen.Boundary start.*/
            Boundary: function (label) {
if ( TRACE ) { TRACE( "JointedSpecimen#Boundary", this ); }

                var wall = new UnityEngine.GameObject.$ctor2(label);
                wall.transform.SetParent(this.simulation.transform, false);
                return wall.AddComponent(UnityEngine.BoxCollider2D);
            },
            /*JointedSpecimen.Boundary end.*/

            /*JointedSpecimen.IsTorso start.*/
            IsTorso: function (part) {
if ( TRACE ) { TRACE( "JointedSpecimen#IsTorso", this ); }

                return UnityEngine.Component.op_Equality(part, this.torso);
            },
            /*JointedSpecimen.IsTorso end.*/

            /*JointedSpecimen.BaseCollider start.*/
            BaseCollider: function (part) {
if ( TRACE ) { TRACE( "JointedSpecimen#BaseCollider", this ); }

                return this.moving.getItem(part).collider;
            },
            /*JointedSpecimen.BaseCollider end.*/

            /*JointedSpecimen.TryGetGrabPoint start.*/
            TryGetGrabPoint: function (part, local) {
if ( TRACE ) { TRACE( "JointedSpecimen#TryGetGrabPoint", this ); }

                local.v = pc.Vec2.ZERO.clone();
                if (!UnityEngine.Object.op_Implicit(this.activeGrip) || UnityEngine.Component.op_Inequality(this.moving.getItem(part).grip, this.activeGrip)) {
                    return false;
                }
                local.v = this.activeGrip.anchor.$clone().scale( JointedSpecimen.Units );
                return true;
            },
            /*JointedSpecimen.TryGetGrabPoint end.*/

            /*JointedSpecimen.TransferGrip start.*/
            TransferGrip: function (fragment, local) {
if ( TRACE ) { TRACE( "JointedSpecimen#TransferGrip", this ); }

                var target = this.dragRequest.$clone();
                this.Release();
                this.Grab(fragment, local);
                this.dragRequest = target.$clone();
            },
            /*JointedSpecimen.TransferGrip end.*/

            /*JointedSpecimen.DetachFragment start.*/
            DetachFragment: function (source, center, size) {
if ( TRACE ) { TRACE( "JointedSpecimen#DetachFragment", this ); }

                var $t;
                var parent = this.moving.getItem(source);
                var visual = new UnityEngine.GameObject.$ctor2("Acid fragment").transform;
                visual.SetParent(this.transform, false);
                visual.position = source.TransformPoint$1(UnityEngine.Vector3.FromVector2(center));
                visual.rotation = source.rotation.$clone();
                var piece = new UnityEngine.GameObject.$ctor2("Detached pixels");
                piece.transform.SetParent(this.simulation.transform, false);
                var body = piece.AddComponent(UnityEngine.Rigidbody2D);
                RagdollGravity.Track(body);
                body.position = this.PhysicsPoint(visual.position);
                body.rotation = parent.body.rotation;
                body.mass = UnityEngine.Mathf.Max(0.015, size.x * size.y / (10000.0));
                body.collisionDetectionMode = UnityEngine.CollisionDetectionMode2D.Continuous;
                body.angularVelocity = parent.body.angularVelocity;
                body.linearVelocity = parent.body.linearVelocity.$clone();
                var box = this.AddPartCollider(body, new UnityEngine.Rect.$ctor3(size.$clone().scale( -1 ).scale( 0.5 ), size.$clone()));
                this.moving.add(visual, ($t = new JointedSpecimen.Joint(), $t.part = visual, $t.body = body, $t.collider = box, $t.boxes = function (_o1) {
                        _o1.add(box);
                        return _o1;
                    }(new (System.Collections.Generic.List$1(UnityEngine.BoxCollider2D)).ctor()), $t.safePosition = body.position.$clone(), $t.safeAngle = body.rotation, $t));
                return visual;
            },
            /*JointedSpecimen.DetachFragment end.*/

            /*JointedSpecimen.AddPartCollider start.*/
            AddPartCollider: function (body, bounds) {
if ( TRACE ) { TRACE( "JointedSpecimen#AddPartCollider", this ); }

                var $t, $t1;
                var box = body.gameObject.AddComponent(UnityEngine.BoxCollider2D);
                box.size = bounds.size.$clone().scale( 1.0 / ( JointedSpecimen.Units ) );
                box.offset = bounds.center.$clone().scale( 1.0 / ( JointedSpecimen.Units ) );
                $t = Bridge.getEnumerator(this.joints);
                try {
                    while ($t.moveNext()) {
                        var joint = $t.Current;
                        if (UnityEngine.Component.op_Equality(joint.body, body)) {
                            joint.boxes.add(box);
                        } else {
                            UnityEngine.Physics2D.IgnoreCollision(box, joint.collider);
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                $t1 = Bridge.getEnumerator(this.extraColliders);
                try {
                    while ($t1.moveNext()) {
                        var other = $t1.Current;
                        if (UnityEngine.GameObject.op_Inequality(other.gameObject, body.gameObject)) {
                            UnityEngine.Physics2D.IgnoreCollision(box, other);
                        }
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
                this.extraColliders.add(box);
                return box;
            },
            /*JointedSpecimen.AddPartCollider end.*/

            /*JointedSpecimen.FitBoundaries start.*/
            FitBoundaries: function () {
if ( TRACE ) { TRACE( "JointedSpecimen#FitBoundaries", this ); }

                var low = this.PhysicsPoint(this.view.ViewportToWorldPoint(pc.Vec3.ZERO.clone()));
                var high = this.PhysicsPoint(this.view.ViewportToWorldPoint(new pc.Vec3( 1, 1, 1 )));
                var water = this.PhysicsPoint(this.surface.position);
                var floor = this.PhysicsPoint(this.surface.parent.position);
                var bounds = UnityEngine.Rect.MinMaxRect(low.x, low.y, high.x, high.y);
                if (UnityEngine.Rect.op_Equality(bounds.$clone(), this.lastArea.$clone()) && pc.Vec2.equals( water, this.lastSurface ) && pc.Vec2.equals( floor, this.lastGround )) {
                    return;
                }
                this.lastArea = bounds.$clone();
                this.lastSurface = water.$clone();
                this.lastGround = floor.$clone();
                var liquid = this.bath.LiquidBounds.$clone();
                this.liquidLeft = this.PhysicsPoint(this.bath.Liquid.TransformPoint$1(UnityEngine.Vector3.FromVector2(new pc.Vec2( liquid.xMin, liquid.yMax ))));
                this.liquidRight = this.PhysicsPoint(this.bath.Liquid.TransformPoint$1(UnityEngine.Vector3.FromVector2(liquid.max)));
                JointedSpecimen.SetBox(this.ground, low.x - 1.0, floor.y - 1.0, high.x + 1.0, floor.y);
                var tank = WorldSprite.LocalBounds(this.tankArtwork);
                var frame = this.tankArtwork.transform.parent;
                this.outerLeft = this.PhysicsPoint(frame.TransformPoint$1(UnityEngine.Vector3.FromVector2(tank.min))).x;
                var topRight = this.PhysicsPoint(frame.TransformPoint$1(UnityEngine.Vector3.FromVector2(tank.max)));
                this.outerRight = topRight.x;
                this.tankRim = topRight.y;
                this.tankFloor = this.PhysicsPoint(this.bath.Liquid.TransformPoint$1(UnityEngine.Vector3.FromVector2(liquid.min))).y;
                JointedSpecimen.SetBox(this.leftWall, this.outerLeft, floor.y, this.liquidLeft.x, this.tankRim);
                JointedSpecimen.SetBox(this.rightWall, this.liquidRight.x, floor.y, this.outerRight, this.tankRim);
                JointedSpecimen.SetBox(this.bottom, this.liquidLeft.x, floor.y, this.liquidRight.x, this.tankFloor);
                JointedSpecimen.SetBox(this.leftEdge, low.x - 1.0, floor.y, low.x, high.y + 1.0);
                JointedSpecimen.SetBox(this.rightEdge, high.x, floor.y, high.x + 1.0, high.y + 1.0);
                JointedSpecimen.SetBox(this.ceiling, low.x, high.y, high.x, high.y + 1.0);
            },
            /*JointedSpecimen.FitBoundaries end.*/

            /*JointedSpecimen.Grab start.*/
            Grab: function (part, point) {
if ( TRACE ) { TRACE( "JointedSpecimen#Grab", this ); }

                var joint = { };
                if (!this.moving.tryGetValue(part, joint)) {
                    return;
                }
                if (!UnityEngine.Object.op_Implicit(joint.v.grip)) {
                    joint.v.grip = joint.v.body.gameObject.AddComponent(UnityEngine.TargetJoint2D);
                    joint.v.grip.autoConfigureTarget = false;
                    joint.v.grip.frequency = 6.0;
                    joint.v.grip.dampingRatio = 0.85;
                    joint.v.grip.maxForce = 250.0;
                }
                this.activeGrip = joint.v.grip;
                this.activeGrip.anchor = point.$clone().scale( 1.0 / ( JointedSpecimen.Units ) );
                this.activeGrip.target = UnityEngine.Vector2.FromVector3(joint.v.body.transform.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.activeGrip.anchor)));
                this.gripStart = this.activeGrip.target.$clone();
                this.dragRequest = this.gripStart.$clone();
                this.attachmentStart = UnityEngine.Vector2.FromVector3(this.suspension.transform.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.suspension.anchor)));
                this.pullingRope = this.IsSuspended(joint.v.body);
                if (this.pullingRope) {
                    this.releaseStretch = 0.0;
                }
                this.activeGrip.enabled = true;
                joint.v.body.WakeUp();
            },
            /*JointedSpecimen.Grab end.*/

            /*JointedSpecimen.Drag start.*/
            Drag: function (world) {
if ( TRACE ) { TRACE( "JointedSpecimen#Drag", this ); }

                if (!UnityEngine.Object.op_Implicit(this.activeGrip)) {
                    return;
                }
                this.dragRequest = this.PhysicsPoint(world);
            },
            /*JointedSpecimen.Drag end.*/

            /*JointedSpecimen.UpdateGrip start.*/
            UpdateGrip: function () {
if ( TRACE ) { TRACE( "JointedSpecimen#UpdateGrip", this ); }

                var from = UnityEngine.Vector2.FromVector3(this.activeGrip.transform.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.activeGrip.anchor)));
                var target = this.dragRequest.$clone();
                var rim = this.tankRim;
                // At the rim, the grip can enter the opening or pass over either outer edge.
                var belowFromX = from.x;
                var belowToX = target.x;
                if ((from.y < rim) !== (target.y < rim)) {
                    var crossing = pc.math.lerp(from.x, target.x, (rim - from.y) / (target.y - from.y));
                    if (from.y >= rim) {
                        belowFromX = crossing;
                    } else {
                        belowToX = crossing;
                    }
                }
                if (from.y < rim || target.y < rim) {
                    if (belowFromX <= this.outerLeft && belowToX > this.outerLeft) {
                        target.x = this.outerLeft;
                    } else {
                        if (belowFromX >= this.outerRight && belowToX < this.outerRight) {
                            target.x = this.outerRight;
                        } else {
                            if (belowFromX >= this.liquidLeft.x && belowFromX <= this.liquidRight.x) {
                                if (belowToX < this.liquidLeft.x) {
                                    target.x = this.liquidLeft.x;
                                }
                                if (belowToX > this.liquidRight.x) {
                                    target.x = this.liquidRight.x;
                                }
                                target.y = UnityEngine.Mathf.Max(target.y, this.tankFloor);
                            } else if (from.y >= rim && ((belowFromX > this.outerLeft && belowFromX < this.liquidLeft.x) || (belowFromX > this.liquidRight.x && belowFromX < this.outerRight))) {
                                target.y = rim;
                            }
                        }
                    }
                }
                // Limit spring extension even when a touch jumps across the entire screen.
                target = from.$clone().add( pc.Vec2.lengthClamp( target.$clone().sub( from ), 0.35 ) );
                this.activeGrip.target = target.$clone();
                if (!this.pullingRope) {
                    return;
                }
                if (!this.IsSuspended(this.activeGrip.attachedRigidbody)) {
                    this.StartRopeReturn();
                    return;
                }
                // Pay out the rope as the player lowers the ragdoll into the tank.
                var attachment = this.attachmentStart.$clone().add( (target.$clone().sub( this.gripStart )) );
                this.suspension.distance = UnityEngine.Mathf.Max(0.05, this.suspension.connectedAnchor.$clone().sub( attachment ).length());
            },
            /*JointedSpecimen.UpdateGrip end.*/

            /*JointedSpecimen.Release start.*/
            Release: function () {
if ( TRACE ) { TRACE( "JointedSpecimen#Release", this ); }

                if (!UnityEngine.Object.op_Implicit(this.activeGrip)) {
                    return;
                }
                this.activeGrip.enabled = false;
                this.activeGrip = null;
                if (this.pullingRope) {
                    this.StartRopeReturn();
                }
            },
            /*JointedSpecimen.Release end.*/

            /*JointedSpecimen.IsSuspended start.*/
            IsSuspended: function (body) {
if ( TRACE ) { TRACE( "JointedSpecimen#IsSuspended", this ); }

                if (UnityEngine.Component.op_Equality(body, this.suspension.attachedRigidbody)) {
                    return true;
                }
                var hinge = body.GetComponent(UnityEngine.HingeJoint2D);
                return UnityEngine.Object.op_Implicit(hinge) && hinge.enabled && UnityEngine.Component.op_Equality(hinge.connectedBody, this.suspension.attachedRigidbody);
            },
            /*JointedSpecimen.IsSuspended end.*/

            /*JointedSpecimen.StartRopeReturn start.*/
            StartRopeReturn: function () {
if ( TRACE ) { TRACE( "JointedSpecimen#StartRopeReturn", this ); }

                this.pullingRope = false;
                this.releaseStretch = this.suspension.distance - this.restLength;
                this.returnTime = 0.0;
                this.suspension.attachedRigidbody.WakeUp();
            },
            /*JointedSpecimen.StartRopeReturn end.*/

            /*JointedSpecimen.FixedUpdate start.*/
            FixedUpdate: function () {
if ( TRACE ) { TRACE( "JointedSpecimen#FixedUpdate", this ); }

                var $t;
                if (UnityEngine.Object.op_Implicit(this.simulation)) {
                    $t = Bridge.getEnumerator(this.moving.Values);
                    try {
                        while ($t.moveNext()) {
                            var joint = $t.Current;
                            this.ConstrainToTank(joint);
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                }
                if (UnityEngine.Object.op_Implicit(this.activeGrip)) {
                    this.UpdateGrip();
                }
                if (this.releaseStretch === 0.0) {
                    return;
                }
                this.returnTime += UnityEngine.Time.fixedDeltaTime;
                // Damped spring response starting at the released length with zero winding speed.
                var phase = 6.0 * this.returnTime;
                var envelope = UnityEngine.Mathf.Exp(-4.0 * this.returnTime);
                var offset = this.releaseStretch * envelope * (Math.cos(phase) + (0.6666667) * Math.sin(phase));
                if (Math.abs(this.releaseStretch) * envelope < 0.002) {
                    this.releaseStretch = 0.0;
                    offset = 0.0;
                }
                this.suspension.distance = UnityEngine.Mathf.Max(0.05, this.restLength + offset);
            },
            /*JointedSpecimen.FixedUpdate end.*/

            /*JointedSpecimen.SyncPose start.*/
            SyncPose: function () {
if ( TRACE ) { TRACE( "JointedSpecimen#SyncPose", this ); }

                var $t;
                this.FitBoundaries();
                $t = Bridge.getEnumerator(this.moving.Values);
                try {
                    while ($t.moveNext()) {
                        var joint = $t.Current;
                        this.ConstrainToTank(joint);
                        joint.part.localPosition = UnityEngine.Vector3.FromVector2((joint.body.position.$clone().sub( this.origin )).scale( JointedSpecimen.Units ));
                        joint.part.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, joint.body.rotation );
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                var end = this.ropeAnchor.InverseTransformPoint(this.torso.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.suspension.anchor.$clone().scale( JointedSpecimen.Units ))));
                var strand = this.rope.transform;
                strand.localPosition = end.$clone().clone().scale( 0.5 );
                strand.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, Math.atan2(end.x, -end.y) * UnityEngine.Mathf.Rad2Deg );
                var scale = strand.localScale.$clone();
                scale.y = end.length() / this.rope.sprite.bounds.halfExtents.$clone().scale( 2 ).y;
                strand.localScale = scale.$clone();
            },
            /*JointedSpecimen.SyncPose end.*/

            /*JointedSpecimen.ClearsTank start.*/
            ClearsTank: function (joint, position, angle) {
if ( TRACE ) { TRACE( "JointedSpecimen#ClearsTank", this ); }

                var $t;
                var radians = angle * UnityEngine.Mathf.Deg2Rad;
                var c = Math.cos(radians), s = Math.sin(radians);
                var absCos = Math.abs(c), absSin = Math.abs(s);
                $t = Bridge.getEnumerator(joint.boxes);
                try {
                    while ($t.moveNext()) {
                        var box = $t.Current;
                        if (!box.enabled) {
                            continue;
                        }
                        var offset = box.offset.$clone(), half = box.size.$clone().scale( 0.5 );
                        var x = position.x + c * offset.x - s * offset.y;
                        var y = position.y + s * offset.x + c * offset.y;
                        var ex = absCos * half.x + absSin * half.y, ey = absSin * half.x + absCos * half.y;
                        if (y - ey >= this.tankRim || x + ex <= this.outerLeft || x - ex >= this.outerRight) {
                            continue;
                        }
                        // A rotated box can clear the corner even when its axis-aligned bounds overlap.
                        if (this.TouchesBox(x, y, c, s, half, ex, ey, this.outerLeft, this.liquidLeft.x, this.tankRim) || this.TouchesBox(x, y, c, s, half, ex, ey, this.liquidRight.x, this.outerRight, this.tankRim) || this.TouchesBox(x, y, c, s, half, ex, ey, this.liquidLeft.x, this.liquidRight.x, this.tankFloor)) {
                            return false;
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                return true;
            },
            /*JointedSpecimen.ClearsTank end.*/

            /*JointedSpecimen.TouchesBox start.*/
            TouchesBox: function (x, y, c, s, half, ex, ey, left, right, top) {
if ( TRACE ) { TRACE( "JointedSpecimen#TouchesBox", this ); }

                var low = this.lastGround.y;
                if (x + ex <= left || x - ex >= right || y - ey >= top || y + ey <= low) {
                    return false;
                }
                var w = (right - left) * 0.5, h = (top - low) * 0.5;
                var dx = x - (left + w), dy = y - (low + h);
                return Math.abs(c * dx + s * dy) < half.x + Math.abs(c) * w + Math.abs(s) * h && Math.abs(c * dy - s * dx) < half.y + Math.abs(s) * w + Math.abs(c) * h;
            },
            /*JointedSpecimen.TouchesBox end.*/

            /*JointedSpecimen.ConstrainToTank start.*/
            ConstrainToTank: function (joint) {
if ( TRACE ) { TRACE( "JointedSpecimen#ConstrainToTank", this ); }

                var $t;
                var goal = joint.body.position.$clone();
                var angle = joint.body.rotation;
                var delta = goal.$clone().sub( joint.safePosition );
                var turn = UnityEngine.Mathf.DeltaAngle(joint.safeAngle, angle);
                if (delta.lengthSq() < 1E-08 && Math.abs(turn) < 0.001) {
                    return;
                }
                var steps = UnityEngine.Mathf.Max(1, Math.ceil(UnityEngine.Mathf.Max(delta.length() / 0.06, Math.abs(turn) / 3.0)));
                var step = delta.$clone().scale( 1.0 / ( steps ) );
                var spin = turn / steps;
                var pos = joint.safePosition.$clone();
                var rotation = joint.safeAngle;
                for (var i = 0; i < UnityEngine.Mathf.Min(steps, 32); i = (i + 1) | 0) {
                    if (this.ClearsTank(joint, pos.$clone().add( step ), rotation + spin)) {
                        pos = pos.$clone().add( step.$clone() );
                        rotation += spin;
                        continue;
                    }
                    // Keep the tangential motion when the player pulls along a wall.
                    if (this.ClearsTank(joint, pos, rotation + spin)) {
                        rotation += spin;
                    }
                    var slide = new pc.Vec2( pos.x + step.x, pos.y );
                    if (this.ClearsTank(joint, slide, rotation)) {
                        pos = slide.$clone();
                    }
                    slide = new pc.Vec2( pos.x, pos.y + step.y );
                    if (this.ClearsTank(joint, slide, rotation)) {
                        pos = slide.$clone();
                    }
                }
                if ((pos.$clone().sub( goal )).lengthSq() > 1E-08) {
                    joint.body.position = pos.$clone();
                }
                if (Math.abs(UnityEngine.Mathf.DeltaAngle(rotation, angle)) > 0.001) {
                    joint.body.rotation = rotation;
                }
                joint.safePosition = pos.$clone();
                joint.safeAngle = ($t = rotation + 180.0, $t - Math.floor($t / 360.0) * 360.0) - 180.0;
            },
            /*JointedSpecimen.ConstrainToTank end.*/

            /*JointedSpecimen.OnEnable start.*/
            OnEnable: function () {
if ( TRACE ) { TRACE( "JointedSpecimen#OnEnable", this ); }

                if (UnityEngine.Object.op_Implicit(this.simulation)) {
                    this.simulation.SetActive(true);
                }
            },
            /*JointedSpecimen.OnEnable end.*/

            /*JointedSpecimen.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "JointedSpecimen#OnDisable", this ); }

                this.Release();
                if (UnityEngine.Object.op_Implicit(this.simulation)) {
                    this.simulation.SetActive(false);
                }
            },
            /*JointedSpecimen.OnDisable end.*/

            /*JointedSpecimen.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "JointedSpecimen#OnDestroy", this ); }

                if (UnityEngine.Object.op_Implicit(this.simulation)) {
                    UnityEngine.MonoBehaviour.Destroy(this.simulation);
                }
            },
            /*JointedSpecimen.OnDestroy end.*/


        }
    });
    /*JointedSpecimen end.*/

    /*JointedSpecimen+Joint start.*/
    Bridge.define("JointedSpecimen.Joint", {
        $kind: 1002,
        fields: {
            part: null,
            mass: 0,
            colliderSize: null,
            colliderCenter: null,
            angleLimit: 0,
            body: null,
            collider: null,
            grip: null,
            boxes: null,
            safePosition: null,
            safeAngle: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "JointedSpecimen.Joint#init", this ); }

                this.colliderSize = new UnityEngine.Vector2();
                this.colliderCenter = new UnityEngine.Vector2();
                this.safePosition = new UnityEngine.Vector2();
            }
        }
    });
    /*JointedSpecimen+Joint end.*/

    /*LabFusion start.*/
    Bridge.define("LabFusion", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            specimen: null,
            puppet: null,
            motion: null,
            electricity: null,
            shockSound: null,
            transformationSound: null,
            choiceTitle: null,
            vials: null,
            pipeMouths: null
        },
        methods: {
            /*LabFusion.InsertVials start.*/
            InsertVials: function (sprite) {
if ( TRACE ) { TRACE( "LabFusion#InsertVials", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    halfHeights,
                    restScales,
                    vial,
                    bounds,
                    revealTime,
                    flash,
                    t,
                    scale,
                    vial1,
                    elapsed,
                    t1,
                    vial2,
                    halfHeight,
                    height,
                    $t,
                    vial3,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    halfHeights = System.Array.init(this.vials.length, 0, System.Single);
                                        restScales = System.Array.init(this.vials.length, function (){
                                            return new UnityEngine.Vector3();
                                        }, UnityEngine.Vector3);
                                        for (var i = 0; i < this.vials.length; i = (i + 1) | 0) {
                                            vial = this.vials[i].transform.parent;
                                            restScales[i] = vial.localScale.$clone();
                                            bounds = WorldSprite.LocalBounds(this.vials[i]);
                                            halfHeights[i] = bounds.height * restScales[i].y * 0.5;
                                            vial.localPosition = this.pipeMouths[i].localPosition.$clone().add( pc.Vec3.UP.clone().clone().scale( (halfHeights[i] + 10.0) ) );
                                            this.vials[i].sprite = sprite;
                                            WorldSprite.Fit(this.vials[i], bounds);
                                            vial.gameObject.SetActive(true);
                                        }

                                        revealTime = 0.0;
                                        flash = new pc.Color( 0.55, 1.0, 1.0, 0.45 );
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( revealTime < 0.25 ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    t = revealTime / 0.25;
                                        scale = t < 0.6 ? pc.math.smoothstep(0.72, 1.16, t / 0.6) : pc.math.smoothstep(1.16, 1.0, (t - 0.6) / 0.4);
                                        for (var i1 = 0; i1 < this.vials.length; i1 = (i1 + 1) | 0) {
                                            vial1 = this.vials[i1];
                                            vial1.transform.parent.localScale = restScales[i1].$clone().clone().scale( scale );
                                            vial1.color = pc.Color.lerp( flash, new pc.Color( 1, 1, 1, 1 ), t );
                                        }
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    revealTime += UnityEngine.Time.deltaTime;

                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    for (var i2 = 0; i2 < this.vials.length; i2 = (i2 + 1) | 0) {
                                            this.vials[i2].transform.parent.localScale = restScales[i2].$clone();
                                            this.vials[i2].color = new pc.Color( 1, 1, 1, 1 );
                                        }
                                        elapsed = 0.0;
                                    $step = 5;
                                    continue;
                                }
                                case 5: {
                                    if ( elapsed < 0.7 ) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 8;
                                        continue;
                                }
                                case 6: {
                                    elapsed += UnityEngine.Time.deltaTime;
                                        t1 = pc.math.smoothstep(0.0, 1.0, elapsed / 0.7);
                                        for (var i3 = 0; i3 < this.vials.length; i3 = (i3 + 1) | 0) {
                                            vial2 = this.vials[i3].transform.parent;
                                            halfHeight = halfHeights[i3];
                                            height = pc.math.lerp(halfHeight + 10.0, -halfHeight - 3.0, t1);
                                            vial2.localPosition = this.pipeMouths[i3].localPosition.$clone().add( pc.Vec3.UP.clone().clone().scale( height ) );
                                        }
                                        $enumerator.current = null;
                                        $step = 7;
                                        return true;
                                }
                                case 7: {
                                    
                                        $step = 5;
                                        continue;
                                }
                                case 8: {
                                    $t = Bridge.getEnumerator(this.vials);
                                        try {
                                            while ($t.moveNext()) {
                                                vial3 = $t.Current;
                                                vial3.transform.parent.gameObject.SetActive(false);
                                            }
                                        } finally {
                                            if (Bridge.is($t, System.IDisposable)) {
                                                $t.System$IDisposable$Dispose();
                                            }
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
            /*LabFusion.InsertVials end.*/

            /*LabFusion.Play start.*/
            Play: function (result) {
if ( TRACE ) { TRACE( "LabFusion#Play", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    pulse,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.choiceTitle.SetActive(false);
                                        $enumerator.current = this.StartCoroutine$1(this.InsertVials(result.dnaIcon.sprite));
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.specimen.enabled = false;
                                        this.puppet.gameObject.SetActive(true);
                                        this.motion.gameObject.SetActive(true);
                                        pulse = 0;
                                        $step = 2;
                                        continue;
                                }
                                case 2: {
                                    if ( pulse < 3 ) {
                                            $step = 3;
                                            continue;
                                        }
                                    $step = 9;
                                    continue;
                                }
                                case 3: {
                                    this.electricity.transform.parent.gameObject.SetActive(true);
                                        this.shockSound.Play();
                                        this.motion.Shock(pulse === 1 ? -1.0 : 1.0);
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.25);
                                        $step = 4;
                                        return true;
                                }
                                case 4: {
                                    this.shockSound.Stop();
                                        this.electricity.transform.parent.gameObject.SetActive(false);
                                        if (pulse < 2) {
                                            $step = 5;
                                            continue;
                                        } 
                                        $step = 7;
                                        continue;
                                }
                                case 5: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(0.21);
                                        $step = 6;
                                        return true;
                                }
                                case 6: {
                                    $step = 7;
                                    continue;
                                }
                                case 7: {
                                    $step = 8;
                                    continue;
                                }
                                case 8: {
                                    pulse = (pulse + 1) | 0;
                                    $step = 2;
                                    continue;
                                }
                                case 9: {
                                    AudioController.Ins.PlaySFX(this.transformationSound);
                                        this.motion.ApplyVariant(result);
                                        $enumerator.current = new UnityEngine.WaitForSeconds(1.5);
                                        $step = 10;
                                        return true;
                                }
                                case 10: {
                                    this.motion.gameObject.SetActive(false);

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
            /*LabFusion.Play end.*/


        }
    });
    /*LabFusion end.*/

    /*LabRagdoll start.*/
    Bridge.define("LabRagdoll", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            torso: null,
            parts: null,
            pixelsPerUnit: 0,
            shockImpulse: null,
            restPosition: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LabRagdoll#init", this ); }

                this.shockImpulse = new UnityEngine.Vector2();
                this.restPosition = new UnityEngine.Vector2();
                this.pixelsPerUnit = 100.0;
                this.shockImpulse = new pc.Vec2( 2.9, 2.1 );
            }
        },
        methods: {
            /*LabRagdoll.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "LabRagdoll#Awake", this ); }

                this.restPosition = this.torso.position.$clone();
            },
            /*LabRagdoll.Awake end.*/

            /*LabRagdoll.Shock start.*/
            Shock: function (side) {
if ( TRACE ) { TRACE( "LabRagdoll#Shock", this ); }

                // An off-centre hit turns the torso. The hinges carry that motion to the limbs.
                var contact = UnityEngine.Vector2.FromVector3(this.torso.transform.TransformPoint$1(new pc.Vec3( -side * 0.15, 0.19, 0 )));
                this.torso.AddForceAtPosition(new pc.Vec2( side * this.shockImpulse.x, this.shockImpulse.y ), contact, UnityEngine.ForceMode2D.Impulse);
            },
            /*LabRagdoll.Shock end.*/

            /*LabRagdoll.ApplyVariant start.*/
            ApplyVariant: function (variant) {
if ( TRACE ) { TRACE( "LabRagdoll#ApplyVariant", this ); }

                var $t, $t1;
                for (var i = 0; i < this.parts.length; i = (i + 1) | 0) {
                    var part = this.parts[i].$clone();
                    if (UnityEngine.Object.op_Implicit(part.hinge)) {
                        var shift = part.hybridAnchor.$clone().sub( part.hinge.connectedAnchor );
                        part.body.position = part.body.position.$clone().add( UnityEngine.Vector2.FromVector3(this.torso.transform.TransformVector(UnityEngine.Vector3.FromVector2(shift))) );
                        part.hinge.connectedAnchor = part.hybridAnchor.$clone();
                    }
                    var limb = part.image;
                    var sprite = variant.parts[i];
                    var visual = limb.GetComponentInChildren(UnityEngine.SpriteRenderer);
                    visual.sprite = sprite;
                    var bounds = new UnityEngine.Rect.$ctor3(($t = variant.labPivots[i], $t1 = sprite.rect.size, new pc.Vec2( $t.x * $t1.x, $t.y * $t1.y )).scale( -1 ), sprite.rect.size.$clone());
                    WorldSprite.Fit(visual, bounds);
                    if (UnityEngine.Component.op_Equality(part.body, this.torso) && UnityEngine.Object.op_Implicit(variant.tail)) {
                        var behindLimbs = (((visual.sortingOrder - limb.GetSiblingIndex()) | 0) - 1) | 0;
                        WorldSprite.Add(limb, bounds, variant.tail, behindLimbs, "Shark tail");
                    }
                }
            },
            /*LabRagdoll.ApplyVariant end.*/

            /*LabRagdoll.FixedUpdate start.*/
            FixedUpdate: function () {
if ( TRACE ) { TRACE( "LabRagdoll#FixedUpdate", this ); }

                // Soft support inside the chamber lets the body settle between shocks.
                this.torso.AddForce((this.restPosition.$clone().sub( this.torso.position )).scale( 19.0 ));
            },
            /*LabRagdoll.FixedUpdate end.*/

            /*LabRagdoll.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "LabRagdoll#LateUpdate", this ); }

                var $t;
                $t = Bridge.getEnumerator(this.parts);
                try {
                    while ($t.moveNext()) {
                        var part = $t.Current.$clone();
                        var position = this.transform.InverseTransformPoint(part.body.transform.position);
                        part.image.localPosition = UnityEngine.Vector3.FromVector2(new pc.Vec2( position.x, position.y ).scale( this.pixelsPerUnit ));
                        part.image.localRotation = part.body.transform.localRotation.$clone();
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*LabRagdoll.LateUpdate end.*/


        }
    });
    /*LabRagdoll end.*/

    /*LabRagdoll+BodyPart start.*/
    Bridge.define("LabRagdoll.BodyPart", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "LabRagdoll.BodyPart#getDefaultValue", this ); }
 return new LabRagdoll.BodyPart(); }
            }
        },
        fields: {
            body: null,
            image: null,
            hinge: null,
            hybridAnchor: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LabRagdoll.BodyPart#init", this ); }

                this.hybridAnchor = new UnityEngine.Vector2();
            },
            ctor: function () {
if ( TRACE ) { TRACE( "LabRagdoll.BodyPart#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "LabRagdoll.BodyPart#getHashCode", this ); }

                var h = Bridge.addHash([3990278290, this.body, this.image, this.hinge, this.hybridAnchor]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "LabRagdoll.BodyPart#equals", this ); }

                if (!Bridge.is(o, LabRagdoll.BodyPart)) {
                    return false;
                }
                return Bridge.equals(this.body, o.body) && Bridge.equals(this.image, o.image) && Bridge.equals(this.hinge, o.hinge) && Bridge.equals(this.hybridAnchor, o.hybridAnchor);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "LabRagdoll.BodyPart#$clone", this ); }

                var s = to || new LabRagdoll.BodyPart();
                s.body = this.body;
                s.image = this.image;
                s.hinge = this.hinge;
                s.hybridAnchor = this.hybridAnchor.$clone();
                return s;
            }
        }
    });
    /*LabRagdoll+BodyPart end.*/

    /*LayoutController start.*/
    Bridge.define("LayoutController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            mainCamera: null,
            limitRatio: 0,
            porPos: null,
            porSize: 0,
            landPos: null,
            landSize: 0,
            oldRatio: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LayoutController#init", this ); }

                this.porPos = new UnityEngine.Vector3();
                this.landPos = new UnityEngine.Vector3();
            }
        },
        methods: {
            /*LayoutController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "LayoutController#Start", this ); }

                this.Fit();
            },
            /*LayoutController.Start end.*/

            /*LayoutController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "LayoutController#Update", this ); }

                this.Fit();
            },
            /*LayoutController.Update end.*/

            /*LayoutController.Fit start.*/
            Fit: function () {
if ( TRACE ) { TRACE( "LayoutController#Fit", this ); }

                var ratio = UnityEngine.Screen.width / UnityEngine.Screen.height;
                if (ratio === this.oldRatio) {
                    return;
                }
                this.oldRatio = ratio;
                if (ratio < this.limitRatio) {
                    this.mainCamera.orthographicSize = this.porSize;
                    this.mainCamera.transform.position = this.porPos.$clone();
                } else {
                    this.mainCamera.orthographicSize = this.landSize;
                    this.mainCamera.transform.position = this.landPos.$clone();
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
            BGTexture: null,
            UseTime: false,
            TimePlay: 0,
            NumberLevel: 0,
            BGImage: null,
            CTA: null,
            choiceClick: null,
            endCard: null
        },
        methods: {
            /*LunaController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "LunaController#Start", this ); }

                this.BGImage.texture = this.BGTexture;
                this.CTA.ForEach(Bridge.fn.bind(this, function (b) {
                    b.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnStoreButton));
                }));
                GameController.Ins.OnNextLevel = Bridge.fn.combine(GameController.Ins.OnNextLevel, Bridge.fn.cacheBind(this, this.CountLevel));
                if (this.NumberLevel <= 0) {
                    this.endCard.SetActive(true);
                }
                this.StartCoroutine$1(this.EndGame());
            },
            /*LunaController.Start end.*/

            /*LunaController.CountLevel start.*/
            CountLevel: function () {
if ( TRACE ) { TRACE( "LunaController#CountLevel", this ); }

                this.NumberLevel = (this.NumberLevel - 1) | 0;
                if (this.NumberLevel <= 0) {
                    this.endCard.SetActive(true);
                }
            },
            /*LunaController.CountLevel end.*/

            /*LunaController.OnStoreButton start.*/
            OnStoreButton: function () {
if ( TRACE ) { TRACE( "LunaController#OnStoreButton", this ); }

                AudioController.Ins.PlaySFX(this.choiceClick);
                this.ClickCTA();
            },
            /*LunaController.OnStoreButton end.*/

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
                                            this.endCard.SetActive(true);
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

    /*MonsterController start.*/
    Bridge.define("MonsterController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            body: null,
            joint: null,
            handSupports: null,
            ropeStrands: null,
            rb: null,
            deadSFX: null,
            force: null,
            ropes: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MonsterController#init", this ); }

                this.force = new UnityEngine.Vector2();
                this.force = new pc.Vec2( 1000, 1000 );
            }
        },
        methods: {
            /*MonsterController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MonsterController#Start", this ); }

                if (this.handSupports == null || this.handSupports.length === 0) {
                    return;
                }
                this.ropes = System.Array.init(this.handSupports.length, null, MonsterController.HangingRope);
                for (var i = 0; i < this.handSupports.length; i = (i + 1) | 0) {
                    this.ropes[i] = new MonsterController.HangingRope(this.handSupports[i], this.ropeStrands[i]);
                }

                // A small sideways release sets the suspended body swinging under its own weight.
                this.rb.AddForce(pc.Vec2.RIGHT.clone().scale( (0.65 * this.rb.mass) ), UnityEngine.ForceMode2D.Impulse);
            },
            /*MonsterController.Start end.*/

            /*MonsterController.FixedUpdate start.*/
            FixedUpdate: function () {
if ( TRACE ) { TRACE( "MonsterController#FixedUpdate", this ); }

                var $t;
                if (this.ropes == null) {
                    return;
                }
                $t = Bridge.getEnumerator(this.ropes);
                try {
                    while ($t.moveNext()) {
                        var rope = $t.Current;
                        rope.Step(UnityEngine.Time.fixedDeltaTime);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*MonsterController.FixedUpdate end.*/

            /*MonsterController.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "MonsterController#LateUpdate", this ); }

                var $t;
                if (this.ropes == null) {
                    return;
                }
                $t = Bridge.getEnumerator(this.ropes);
                try {
                    while ($t.moveNext()) {
                        var rope = $t.Current;
                        rope.Draw();
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*MonsterController.LateUpdate end.*/

            /*MonsterController.Dead start.*/
            Dead: function (changeSkin) {
if ( TRACE ) { TRACE( "MonsterController#Dead", this ); }

                var $t;
                if (changeSkin === void 0) { changeSkin = true; }
                AudioController.Ins.PlaySFX(this.deadSFX);
                if (changeSkin) {
                    this.body.ForEach(function (b) {
                        b.Renderer.sprite = b.ZombieSprite;
                    });
                }
                if (UnityEngine.Object.op_Implicit(this.joint)) {
                    this.joint.enabled = false;
                }
                if (this.handSupports != null) {
                    $t = Bridge.getEnumerator(this.handSupports);
                    try {
                        while ($t.moveNext()) {
                            var support = $t.Current;
                            support.enabled = false;
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                }
                this.rb.AddForce(this.force);
            },
            /*MonsterController.Dead end.*/


        }
    });
    /*MonsterController end.*/

    /*MonsterController+HangingRope start.*/
    Bridge.define("MonsterController.HangingRope", {
        $kind: 1002,
        statics: {
            fields: {
                Sections: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "MonsterController.HangingRope#init", this ); }

                    this.Sections = 8;
                }
            }
        },
        fields: {
            support: null,
            pieces: null,
            points: null,
            previous: null,
            length: 0
        },
        props: {
            Top: {
                get: function () {
if ( TRACE ) { TRACE( "MonsterController.HangingRope#Top#get", this ); }

                    if (UnityEngine.Object.op_Implicit(this.support.connectedBody)) {
                        return UnityEngine.Vector2.FromVector3(this.support.connectedBody.transform.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.support.connectedAnchor)));
                    }
                    return this.support.connectedAnchor.$clone();
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MonsterController.HangingRope#init", this ); }

                this.pieces = System.Array.init(MonsterController.HangingRope.Sections, null, UnityEngine.Transform);
                this.points = System.Array.init(9, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.previous = System.Array.init(9, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
            },
            ctor: function (joint, strand) {
if ( TRACE ) { TRACE( "MonsterController.HangingRope#ctor", this ); }

                var $t;
                this.$initialize();
                this.support = joint;
                this.length = joint.distance / MonsterController.HangingRope.Sections;
                this.pieces[0] = strand;
                for (var i = 1; i < MonsterController.HangingRope.Sections; i = (i + 1) | 0) {
                    this.pieces[i] = UnityEngine.Object.Instantiate(UnityEngine.Transform, strand, strand.parent);
                }

                var wrist = UnityEngine.Vector2.FromVector3(joint.transform.TransformPoint$1(UnityEngine.Vector3.FromVector2(joint.anchor)));
                for (var i1 = 0; i1 <= MonsterController.HangingRope.Sections; i1 = (i1 + 1) | 0) {
                    this.previous[i1] = ($t = new pc.Vec2().lerp( this.Top, wrist, i1 / MonsterController.HangingRope.Sections ), this.points[i1] = $t.$clone(), $t);
                }
                this.Draw();
            }
        },
        methods: {
            /*MonsterController+HangingRope.Step start.*/
            Step: function (dt) {
if ( TRACE ) { TRACE( "MonsterController.HangingRope#Step", this ); }

                this.points[0] = this.Top.$clone();
                if (this.support.enabled) {
                    var wrist = UnityEngine.Vector2.FromVector3(this.support.transform.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.support.anchor)));
                    for (var i = 1; i <= MonsterController.HangingRope.Sections; i = (i + 1) | 0) {
                        this.previous[i] = this.points[i].$clone();
                        this.points[i] = new pc.Vec2().lerp( this.points[0], wrist, i / MonsterController.HangingRope.Sections );
                    }
                    return;
                }

                var gravity = UnityEngine.Physics2D.gravity.$clone().scale( (dt * dt) );
                for (var i1 = 1; i1 <= MonsterController.HangingRope.Sections; i1 = (i1 + 1) | 0) {
                    var position = this.points[i1].$clone();
                    this.points[i1] = this.points[i1].$clone().add( (position.$clone().sub( this.previous[i1] )).scale( 0.99 ).add( gravity ) );
                    this.previous[i1] = position.$clone();
                }

                for (var pass = 0; pass < 10; pass = (pass + 1) | 0) {
                    for (var i2 = 0; i2 < MonsterController.HangingRope.Sections; i2 = (i2 + 1) | 0) {
                        var delta = this.points[((i2 + 1) | 0)].$clone().sub( this.points[i2] );
                        var distance = delta.length();
                        if (distance < 0.0001) {
                            continue;
                        }
                        var correction = delta.$clone().scale( (1.0 - this.length / distance) );
                        if (i2 === 0) {
                            this.points[((i2 + 1) | 0)] = this.points[((i2 + 1) | 0)].$clone().sub( correction.$clone() );
                        } else {
                            this.points[i2] = this.points[i2].$clone().add( correction.$clone().scale( 0.5 ) );
                            this.points[((i2 + 1) | 0)] = this.points[((i2 + 1) | 0)].$clone().sub( correction.$clone().scale( 0.5 ) );
                        }
                    }
                }
            },
            /*MonsterController+HangingRope.Step end.*/

            /*MonsterController+HangingRope.Draw start.*/
            Draw: function () {
if ( TRACE ) { TRACE( "MonsterController.HangingRope#Draw", this ); }

                var start = this.points[0].$clone();
                var wrist = this.support.enabled ? UnityEngine.Vector2.FromVector3(this.support.transform.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.support.anchor))) : this.points[MonsterController.HangingRope.Sections].$clone();
                for (var i = 0; i < MonsterController.HangingRope.Sections; i = (i + 1) | 0) {
                    var end = this.support.enabled ? new pc.Vec2().lerp( this.points[0], wrist, (i + 1.0) / MonsterController.HangingRope.Sections ) : this.points[((i + 1) | 0)].$clone();
                    var span = end.$clone().sub( start );
                    var piece = this.pieces[i];
                    piece.position = UnityEngine.Vector3.FromVector2((start.$clone().add( end )).scale( 0.5 ));
                    piece.rotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, Math.atan2(span.x, -span.y) * UnityEngine.Mathf.Rad2Deg );
                    piece.localScale = new pc.Vec3( 1.0, span.length() + 0.012, 1.0 );
                    start = end.$clone();
                }
            },
            /*MonsterController+HangingRope.Draw end.*/


        }
    });
    /*MonsterController+HangingRope end.*/

    /*RagdollGravity start.*/
    Bridge.define("RagdollGravity", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            methods: {
                /*RagdollGravity.Track:static start.*/
                Track: function (target) {
if ( TRACE ) { TRACE( "RagdollGravity#Track", this ); }

                    var gravity = target.gameObject.AddComponent(RagdollGravity);
                    gravity.body = target;
                    gravity.activeScale = target.gravityScale;
                    if (!target.gameObject.activeInHierarchy) {
                        target.gravityScale = 0.0;
                    }
                },
                /*RagdollGravity.Track:static end.*/


            }
        },
        fields: {
            body: null,
            activeScale: 0
        },
        methods: {
            /*RagdollGravity.OnEnable start.*/
            OnEnable: function () {
if ( TRACE ) { TRACE( "RagdollGravity#OnEnable", this ); }

                if (UnityEngine.Object.op_Implicit(this.body)) {
                    this.body.gravityScale = this.activeScale;
                }
            },
            /*RagdollGravity.OnEnable end.*/

            /*RagdollGravity.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "RagdollGravity#OnDisable", this ); }

                if (!UnityEngine.Object.op_Implicit(this.body)) {
                    return;
                }
                this.activeScale = this.body.gravityScale;
                this.body.gravityScale = 0.0;
            },
            /*RagdollGravity.OnDisable end.*/


        }
    });
    /*RagdollGravity end.*/

    /*TargetController start.*/
    Bridge.define("TargetController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            listTarget: null,
            currentTarget: null,
            index: 0,
            tut: null,
            tut2: null,
            tut3: null
        },
        methods: {
            /*TargetController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "TargetController#Start", this ); }

                this.currentTarget = this.listTarget.getItem(0);
            },
            /*TargetController.Start end.*/

            /*TargetController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "TargetController#Update", this ); }

                this.CheckInput();
            },
            /*TargetController.Update end.*/

            /*TargetController.CheckInput start.*/
            CheckInput: function () {
if ( TRACE ) { TRACE( "TargetController#CheckInput", this ); }

                if (UnityEngine.Input.GetMouseButton(0)) {
                    if (UnityEngine.Object.op_Implicit(this.tut)) {
                        UnityEngine.MonoBehaviour.Destroy(this.tut);
                    }
                    if (UnityEngine.Object.op_Implicit(this.tut2) && this.tut2.activeSelf) {
                        UnityEngine.MonoBehaviour.Destroy(this.tut2);
                    }
                    if (UnityEngine.Object.op_Implicit(this.tut3) && this.tut3.activeSelf) {
                        UnityEngine.MonoBehaviour.Destroy(this.tut3);
                    }

                    var point = UnityEngine.Vector2.FromVector3(UnityEngine.Camera.main.ScreenToWorldPoint(UnityEngine.Input.mousePosition));
                    this.SetTargetPoint(point);
                }
                if (UnityEngine.Input.GetMouseButtonUp(0)) {
                    this.RemoveTargetPoint();
                }
            },
            /*TargetController.CheckInput end.*/

            /*TargetController.SetTargetPoint start.*/
            SetTargetPoint: function (point) {
if ( TRACE ) { TRACE( "TargetController#SetTargetPoint", this ); }

                if (!UnityEngine.Object.op_Implicit(this.currentTarget)) {
                    return;
                }
                this.currentTarget.target = point.$clone();
                this.currentTarget.enabled = true;
            },
            /*TargetController.SetTargetPoint end.*/

            /*TargetController.RemoveTargetPoint start.*/
            RemoveTargetPoint: function () {
if ( TRACE ) { TRACE( "TargetController#RemoveTargetPoint", this ); }

                if (!UnityEngine.Object.op_Implicit(this.currentTarget)) {
                    return;
                }
                this.currentTarget.enabled = false;
            },
            /*TargetController.RemoveTargetPoint end.*/

            /*TargetController.RemoveTarget start.*/
            RemoveTarget: function () {
if ( TRACE ) { TRACE( "TargetController#RemoveTarget", this ); }

                if (UnityEngine.Object.op_Implicit(this.currentTarget)) {
                    this.RemoveTargetPoint();
                }
                this.currentTarget = null;
            },
            /*TargetController.RemoveTarget end.*/

            /*TargetController.NextTarget start.*/
            NextTarget: function () {
if ( TRACE ) { TRACE( "TargetController#NextTarget", this ); }

                if (this.index >= this.listTarget.Count) {
                    return;
                }
                this.currentTarget.gameObject.SetActive(false);
                this.index = (this.index + 1) | 0;
                this.currentTarget = this.index < this.listTarget.Count ? this.listTarget.getItem(this.index) : null;
            },
            /*TargetController.NextTarget end.*/

            /*TargetController.IsEmpty start.*/
            IsEmpty: function () {
if ( TRACE ) { TRACE( "TargetController#IsEmpty", this ); }

                return !UnityEngine.Object.op_Implicit(this.currentTarget) || !this.currentTarget.enabled;
            },
            /*TargetController.IsEmpty end.*/


        }
    });
    /*TargetController end.*/

    /*VFXController start.*/
    Bridge.define("VFXController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Ins: null
            }
        },
        fields: {
            bloodPrefab: null,
            bloodPool: null,
            pool: null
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
                this.BootstrapPool();
            },
            /*VFXController.Awake end.*/

            /*VFXController.BootstrapPool start.*/
            BootstrapPool: function () {
if ( TRACE ) { TRACE( "VFXController#BootstrapPool", this ); }

                this.bloodPool = new (System.Collections.Generic.Queue$1(UnityEngine.GameObject)).ctor();
                this.bloodPool.Enqueue(this.CreateNewVFX());
                this.bloodPool.Enqueue(this.CreateNewVFX());
                this.bloodPool.Enqueue(this.CreateNewVFX());
                this.bloodPool.Enqueue(this.CreateNewVFX());
                this.bloodPool.Enqueue(this.CreateNewVFX());
            },
            /*VFXController.BootstrapPool end.*/

            /*VFXController.CreateNewVFX start.*/
            CreateNewVFX: function () {
if ( TRACE ) { TRACE( "VFXController#CreateNewVFX", this ); }

                var vfx = UnityEngine.Object.Instantiate(UnityEngine.GameObject, this.bloodPrefab);
                vfx.transform.SetParent(this.pool);
                return vfx;
            },
            /*VFXController.CreateNewVFX end.*/

            /*VFXController.GetFreeVFX start.*/
            GetFreeVFX: function () {
if ( TRACE ) { TRACE( "VFXController#GetFreeVFX", this ); }

                if (this.bloodPool.Count > 0) {
                    return this.bloodPool.Dequeue();
                }
                return this.CreateNewVFX();
            },
            /*VFXController.GetFreeVFX end.*/

            /*VFXController.SpawnVFX start.*/
            SpawnVFX: function (position) {
if ( TRACE ) { TRACE( "VFXController#SpawnVFX", this ); }

                var vfx = this.GetFreeVFX();
                vfx.transform.position = UnityEngine.Vector3.FromVector2(position.$clone());
                vfx.SetActive(true);
                this.StartCoroutine$1(this.ReturnToPool(vfx));
            },
            /*VFXController.SpawnVFX end.*/

            /*VFXController.ClearBlood start.*/
            ClearBlood: function () {
if ( TRACE ) { TRACE( "VFXController#ClearBlood", this ); }

                this.StopAllCoroutines();
                for (var i = 0; i < this.pool.childCount; i = (i + 1) | 0) {
                    var blood = this.pool.GetChild(i).gameObject;
                    if (!blood.activeSelf) {
                        continue;
                    }
                    blood.SetActive(false);
                    this.bloodPool.Enqueue(blood);
                }
            },
            /*VFXController.ClearBlood end.*/

            /*VFXController.ReturnToPool start.*/
            ReturnToPool: function (blood) {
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
                                    blood.SetActive(false);
                                        this.bloodPool.Enqueue(blood);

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

    /*WorldSprite start.*/
    Bridge.define("WorldSprite", {
        statics: {
            methods: {
                /*WorldSprite.LocalBounds:static start.*/
                LocalBounds: function (renderer) {
if ( TRACE ) { TRACE( "WorldSprite#LocalBounds", this ); }

                    var $t, $t1;
                    var sprite = renderer.sprite;
                    var units = UnityEngine.Vector2.FromVector3(renderer.transform.localScale).scale( 1.0 / ( sprite.pixelsPerUnit ) );
                    var origin = UnityEngine.Vector2.FromVector3(renderer.transform.localPosition).sub( ($t = sprite.pivot, new pc.Vec2( $t.x * units.x, $t.y * units.y )) );
                    return new UnityEngine.Rect.$ctor3(origin.$clone(), ($t1 = sprite.rect.size, new pc.Vec2( $t1.x * units.x, $t1.y * units.y )));
                },
                /*WorldSprite.LocalBounds:static end.*/

                /*WorldSprite.ScreenPoint:static start.*/
                ScreenPoint: function (camera, screen, plane) {
if ( TRACE ) { TRACE( "WorldSprite#ScreenPoint", this ); }

                    var depth = camera.WorldToScreenPoint(plane.position).z;
                    return camera.ScreenToWorldPoint(new pc.Vec3( screen.x, screen.y, depth ));
                },
                /*WorldSprite.ScreenPoint:static end.*/

                /*WorldSprite.Fit:static start.*/
                Fit: function (renderer, bounds) {
if ( TRACE ) { TRACE( "WorldSprite#Fit", this ); }

                    var $t;
                    var sprite = renderer.sprite;
                    var size = bounds.size.$clone();
                    var pixels = sprite.rect.size.$clone();
                    var scale = new pc.Vec2( size.x / pixels.x, size.y / pixels.y );
                    renderer.transform.localScale = new pc.Vec3( scale.x * sprite.pixelsPerUnit, scale.y * sprite.pixelsPerUnit, 1.0 );
                    renderer.transform.localPosition = UnityEngine.Vector3.FromVector2(bounds.min.$clone().add( ($t = sprite.pivot, new pc.Vec2( $t.x * scale.x, $t.y * scale.y )) ));
                },
                /*WorldSprite.Fit:static end.*/

                /*WorldSprite.Add:static start.*/
                Add: function (frame, bounds, sprite, order, label) {
if ( TRACE ) { TRACE( "WorldSprite#Add", this ); }

                    var renderer = new UnityEngine.GameObject.$ctor2(label).AddComponent(UnityEngine.SpriteRenderer);
                    renderer.transform.SetParent(frame, false);
                    renderer.sprite = sprite;
                    renderer.sortingOrder = order;
                    WorldSprite.Fit(renderer, bounds);
                    return renderer;
                },
                /*WorldSprite.Add:static end.*/


            }
        }
    });
    /*WorldSprite end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["System","UnityEngine","System.Collections.Generic","UnityEngine.UI","System.Collections","UnityEngine.EventSystems","DG.Tweening","DG.Tweening.Plugins.Core.PathCore","DG.Tweening.Core","System.Globalization","DG.Tweening.Plugins.Options"];

    /*AcidPixelIslands start.*/
    $m("AcidPixelIslands", function () { return {"nested":[AcidPixelIslands.Region],"att":1048832,"a":4,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[0].Array.type(System.Boolean),$n[0].Int32],"pi":[{"n":"solid","pt":$n[0].Array.type(System.Boolean),"ps":0},{"n":"width","pt":$n[0].Int32,"ps":1}],"sn":"ctor"},{"a":2,"n":"Contains","t":8,"pi":[{"n":"id","pt":$n[0].Int32,"ps":0},{"n":"pixel","pt":$n[0].Int32,"ps":1}],"sn":"Contains","rt":$n[0].Boolean,"p":[$n[0].Int32,$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"FindCuts","t":8,"pi":[{"n":"solid","pt":$n[0].Array.type(System.Boolean),"ps":0},{"n":"anchor","pt":$n[1].Vector2,"ps":1},{"n":"detach","pt":Function,"ps":2}],"sn":"FindCuts","rt":$n[0].Void,"p":[$n[0].Array.type(System.Boolean),$n[1].Vector2,Function]},{"a":1,"n":"Flood","t":8,"pi":[{"n":"solid","pt":$n[0].Array.type(System.Boolean),"ps":0},{"n":"map","pt":$n[0].Array.type(System.Int32),"ps":1},{"n":"first","pt":$n[0].Int32,"ps":2},{"n":"id","pt":$n[0].Int32,"ps":3}],"sn":"Flood","rt":$n[0].Int32,"p":[$n[0].Array.type(System.Boolean),$n[0].Array.type(System.Int32),$n[0].Int32,$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"WasDetached","t":8,"pi":[{"n":"pixel","pt":$n[0].Int32,"ps":0}],"sn":"WasDetached","rt":$n[0].Boolean,"p":[$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"best","t":4,"rt":$n[0].Array.type(System.Single),"sn":"best","ro":true},{"a":1,"n":"groups","t":4,"rt":$n[2].List$1(System.Int32),"sn":"groups","ro":true},{"a":1,"n":"height","t":4,"rt":$n[0].Int32,"sn":"height","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"kept","t":4,"rt":$n[0].Array.type(System.Int32),"sn":"kept","ro":true},{"a":1,"n":"labels","t":4,"rt":$n[0].Array.type(System.Int32),"sn":"labels","ro":true},{"a":1,"n":"original","t":4,"rt":$n[0].Array.type(System.Int32),"sn":"original","ro":true},{"a":1,"n":"queue","t":4,"rt":$n[0].Array.type(System.Int32),"sn":"queue","ro":true},{"a":1,"n":"regions","t":4,"rt":$n[2].List$1(AcidPixelIslands.Region),"sn":"regions","ro":true},{"a":1,"n":"width","t":4,"rt":$n[0].Int32,"sn":"width","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*AcidPixelIslands end.*/

    /*AcidPixelIslands+Region start.*/
    $m("AcidPixelIslands.Region", function () { return {"td":AcidPixelIslands,"att":1048842,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"height","t":4,"rt":$n[0].Int32,"sn":"height","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"width","t":4,"rt":$n[0].Int32,"sn":"width","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"x","t":4,"rt":$n[0].Int32,"sn":"x","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"y","t":4,"rt":$n[0].Int32,"sn":"y","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*AcidPixelIslands+Region end.*/

    /*AcidSpecimen start.*/
    $m("AcidSpecimen", function () { return {"nested":[AcidSpecimen.Part,AcidSpecimen.Connection],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AddLayer","t":8,"pi":[{"n":"p","pt":AcidSpecimen.Part,"ps":0},{"n":"label","pt":$n[0].String,"ps":1}],"sn":"AddLayer","rt":$n[0].Void,"p":[AcidSpecimen.Part,$n[0].String]},{"a":1,"n":"BindConnections","t":8,"sn":"BindConnections","rt":$n[0].Void},{"a":1,"n":"BuildAppendageColliders","t":8,"pi":[{"n":"part","pt":AcidSpecimen.Part,"ps":0},{"n":"motion","pt":JointedSpecimen,"ps":1}],"sn":"BuildAppendageColliders","rt":$n[0].Void,"p":[AcidSpecimen.Part,JointedSpecimen]},{"a":2,"n":"BuildPixels","t":8,"pi":[{"n":"motion","pt":JointedSpecimen,"ps":0}],"sn":"BuildPixels","rt":$n[0].Void,"p":[JointedSpecimen]},{"a":1,"n":"CheckCut","t":8,"pi":[{"n":"p","pt":AcidSpecimen.Part,"ps":0}],"sn":"CheckCut","rt":$n[0].Void,"p":[AcidSpecimen.Part]},{"a":1,"n":"ContactIntact","is":true,"t":8,"pi":[{"n":"p","pt":AcidSpecimen.Part,"ps":0},{"n":"pixel","pt":$n[0].Int32,"ps":1}],"sn":"ContactIntact","rt":$n[0].Boolean,"p":[AcidSpecimen.Part,$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"Corrode","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"Corrode","rt":$n[0].Boolean,"p":[$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Detach","t":8,"pi":[{"n":"p","pt":AcidSpecimen.Part,"ps":0},{"n":"id","pt":$n[0].Int32,"ps":1},{"n":"region","pt":AcidPixelIslands.Region,"ps":2}],"sn":"Detach","rt":$n[0].Void,"p":[AcidSpecimen.Part,$n[0].Int32,AcidPixelIslands.Region]},{"a":1,"n":"FitRemainingCollider","t":8,"pi":[{"n":"p","pt":AcidSpecimen.Part,"ps":0}],"sn":"FitRemainingCollider","rt":$n[0].Void,"p":[AcidSpecimen.Part]},{"a":1,"n":"NearestPixel","is":true,"t":8,"pi":[{"n":"p","pt":AcidSpecimen.Part,"ps":0},{"n":"local","pt":$n[1].Vector2,"ps":1}],"sn":"NearestPixel","rt":$n[0].Int32,"p":[AcidSpecimen.Part,$n[1].Vector2],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":2,"n":"PickPart","t":8,"pi":[{"n":"screen","pt":$n[1].Vector2,"ps":0},{"n":"camera","pt":$n[1].Camera,"ps":1}],"sn":"PickPart","rt":$n[1].Transform,"p":[$n[1].Vector2,$n[1].Camera]},{"a":1,"n":"ReadLayer","t":8,"pi":[{"n":"origin","pt":$n[1].Vector2,"ps":0},{"n":"width","pt":$n[0].Int32,"ps":1},{"n":"height","pt":$n[0].Int32,"ps":2}],"sn":"ReadLayer","rt":System.Array.type(UnityEngine.Color32),"p":[$n[1].Vector2,$n[0].Int32,$n[0].Int32]},{"a":1,"n":"RemoveAppendagePixel","is":true,"t":8,"pi":[{"n":"p","pt":AcidSpecimen.Part,"ps":0},{"n":"i","pt":$n[0].Int32,"ps":1}],"sn":"RemoveAppendagePixel","rt":$n[0].Void,"p":[AcidSpecimen.Part,$n[0].Int32]},{"a":2,"n":"Select","t":8,"pi":[{"n":"choice","pt":$n[0].Int32,"ps":0}],"sn":"Select","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"SetErosionTimes","is":true,"t":8,"pi":[{"n":"part","pt":AcidSpecimen.Part,"ps":0},{"n":"width","pt":$n[0].Int32,"ps":1},{"n":"height","pt":$n[0].Int32,"ps":2}],"sn":"SetErosionTimes","rt":$n[0].Void,"p":[AcidSpecimen.Part,$n[0].Int32,$n[0].Int32]},{"a":1,"n":"SpawnBubble","t":8,"pi":[{"n":"x","pt":$n[0].Single,"ps":0},{"n":"y","pt":$n[0].Single,"ps":1}],"sn":"SpawnBubble","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Liquid","t":16,"rt":$n[1].Transform,"g":{"a":2,"n":"get_Liquid","t":8,"rt":$n[1].Transform,"fg":"Liquid"},"fn":"Liquid"},{"a":2,"n":"LiquidBounds","t":16,"rt":$n[1].Rect,"g":{"a":2,"n":"get_LiquidBounds","t":8,"rt":$n[1].Rect,"fg":"LiquidBounds"},"fn":"LiquidBounds"},{"a":1,"n":"ErosionDurationScale","is":true,"t":4,"rt":$n[0].Single,"sn":"ErosionDurationScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Shark","is":true,"t":4,"rt":$n[0].Int32,"sn":"Shark","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"TileSize","is":true,"t":4,"rt":$n[0].Int32,"sn":"TileSize","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"acidSizzle","t":4,"rt":$n[1].AudioSource,"sn":"acidSizzle"},{"a":1,"n":"ambientTimer","t":4,"rt":$n[0].Single,"sn":"ambientTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"arrowRestPosition","t":4,"rt":$n[1].Vector2,"sn":"arrowRestPosition"},{"a":1,"n":"arrowStartTime","t":4,"rt":$n[0].Single,"sn":"arrowStartTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"atlas","t":4,"rt":$n[1].Texture2D,"sn":"atlas"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"atlasPixelSize","t":4,"rt":$n[1].Vector2,"sn":"atlasPixelSize"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bathArrow","t":4,"rt":$n[1].Transform,"sn":"bathArrow"},{"a":1,"n":"bubbleContact","t":4,"rt":$n[1].Vector2,"sn":"bubbleContact"},{"a":1,"n":"bubbleSprite","t":4,"rt":$n[1].Sprite,"sn":"bubbleSprite"},{"a":1,"n":"bubbleTexture","t":4,"rt":$n[1].Texture2D,"sn":"bubbleTexture"},{"a":1,"n":"bubbles","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"bubbles","ro":true},{"a":1,"n":"connections","t":4,"rt":$n[2].List$1(AcidSpecimen.Connection),"sn":"connections","ro":true},{"a":1,"n":"contactTimer","t":4,"rt":$n[0].Single,"sn":"contactTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"initialPixelCount","t":4,"rt":$n[0].Int32,"sn":"initialPixelCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"layers","t":4,"rt":$n[2].List$1(AcidSpecimen.Part),"sn":"layers","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"liquidArtwork","t":4,"rt":$n[1].SpriteRenderer,"sn":"liquidArtwork"},{"a":1,"n":"motion","t":4,"rt":JointedSpecimen,"sn":"motion"},{"a":1,"n":"nextBubble","t":4,"rt":$n[0].Int32,"sn":"nextBubble","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"nextCutCheck","t":4,"rt":$n[0].Single,"sn":"nextCutCheck","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"parts","t":4,"rt":System.Array.type(AcidSpecimen.Part),"sn":"parts"},{"a":1,"n":"rearTail","t":4,"rt":AcidSpecimen.Part,"sn":"rearTail"},{"a":1,"n":"remaining","t":4,"rt":$n[0].Int32,"sn":"remaining","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"selected","t":4,"rt":$n[0].Int32,"sn":"selected","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"sizzling","t":4,"rt":$n[0].Boolean,"sn":"sizzling","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"timeWithoutErosion","t":4,"rt":$n[0].Single,"sn":"timeWithoutErosion","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*AcidSpecimen end.*/

    /*AcidSpecimen+Part start.*/
    $m("AcidSpecimen.Part", function () { return {"td":AcidSpecimen,"att":1056771,"a":1,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"active","t":4,"rt":$n[0].Array.type(System.Int32),"sn":"active"},{"a":2,"n":"appendageBoxes","t":4,"rt":System.Array.type(UnityEngine.BoxCollider2D),"sn":"appendageBoxes"},{"a":2,"n":"boneOrigin","t":4,"rt":$n[1].Vector2,"sn":"boneOrigin"},{"a":2,"n":"coreBounds","t":4,"rt":$n[1].Rect,"sn":"coreBounds"},{"a":2,"n":"cutPending","t":4,"rt":$n[0].Boolean,"sn":"cutPending","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"dose","t":4,"rt":$n[0].Array.type(System.Single),"sn":"dose"},{"a":2,"n":"exposedBone","t":4,"rt":System.Array.type(UnityEngine.Color32),"sn":"exposedBone"},{"a":2,"n":"exposedTissue","t":4,"rt":System.Array.type(UnityEngine.Color32),"sn":"exposedTissue"},{"a":2,"n":"islands","t":4,"rt":AcidPixelIslands,"sn":"islands"},{"a":2,"n":"joint","t":4,"rt":$n[1].Transform,"sn":"joint"},{"a":2,"n":"layerOrigins","t":4,"rt":System.Array.type(UnityEngine.Vector4),"sn":"layerOrigins"},{"a":2,"n":"order","t":4,"rt":$n[0].Int32,"sn":"order","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"originalSolid","t":4,"rt":$n[0].Array.type(System.Boolean),"sn":"originalSolid"},{"a":2,"n":"pixelBounds","t":4,"rt":$n[1].Rect,"sn":"pixelBounds"},{"a":2,"n":"pixels","t":4,"rt":System.Array.type(UnityEngine.Color32),"sn":"pixels"},{"a":2,"n":"remaining","t":4,"rt":$n[0].Int32,"sn":"remaining","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"resistance","t":4,"rt":$n[0].Array.type(System.Single),"sn":"resistance"},{"a":2,"n":"solid","t":4,"rt":$n[0].Array.type(System.Boolean),"sn":"solid"},{"a":2,"n":"solidPixels","t":4,"rt":$n[0].Array.type(System.Int32),"sn":"solidPixels"},{"a":2,"n":"sprite","t":4,"rt":$n[1].Sprite,"sn":"sprite"},{"a":2,"n":"surface","t":4,"rt":$n[1].Texture2D,"sn":"surface"},{"a":2,"n":"width","t":4,"rt":$n[0].Int32,"sn":"width","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*AcidSpecimen+Part end.*/

    /*AcidSpecimen+Connection start.*/
    $m("AcidSpecimen.Connection", function () { return {"td":AcidSpecimen,"att":1048835,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"hinge","t":4,"rt":$n[1].HingeJoint2D,"sn":"hinge"},{"a":2,"n":"limb","t":4,"rt":AcidSpecimen.Part,"sn":"limb"},{"a":2,"n":"limbPixel","t":4,"rt":$n[0].Int32,"sn":"limbPixel","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"trunk","t":4,"rt":AcidSpecimen.Part,"sn":"trunk"},{"a":2,"n":"trunkPixel","t":4,"rt":$n[0].Int32,"sn":"trunkPixel","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*AcidSpecimen+Connection end.*/

    /*ActiveOnActive start.*/
    $m("ActiveOnActive", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"active","t":4,"rt":$n[2].List$1(UnityEngine.GameObject),"sn":"active"}]}; }, $n);
    /*ActiveOnActive end.*/

    /*ActiveOnClick start.*/
    $m("ActiveOnClick", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"active","t":4,"rt":$n[2].List$1(UnityEngine.GameObject),"sn":"active"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"button","t":4,"rt":$n[3].Button,"sn":"button"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"clickSound","t":4,"rt":$n[1].AudioClip,"sn":"clickSound"}]}; }, $n);
    /*ActiveOnClick end.*/

    /*AudioController start.*/
    $m("AudioController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"BootstrapPool","t":8,"sn":"BootstrapPool","rt":$n[0].Void},{"a":1,"n":"CreateIns","t":8,"sn":"CreateIns","rt":$n[0].Void},{"a":1,"n":"CreateNewSource","t":8,"sn":"CreateNewSource","rt":$n[1].AudioSource},{"a":1,"n":"GetFreeSource","t":8,"sn":"GetFreeSource","rt":$n[1].AudioSource},{"a":2,"n":"PlaySFX","t":8,"pi":[{"n":"clip","pt":$n[1].AudioClip,"ps":0}],"sn":"PlaySFX","rt":$n[0].Void,"p":[$n[1].AudioClip]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BGM", 0, null)],"a":2,"n":"BGM","t":4,"rt":$n[1].AudioClip,"sn":"BGM"},{"a":2,"n":"Ins","is":true,"t":4,"rt":AudioController,"sn":"Ins"},{"a":1,"n":"SFXPool","t":4,"rt":$n[2].Queue$1(UnityEngine.AudioSource),"sn":"SFXPool"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"musicSource","t":4,"rt":$n[1].AudioSource,"sn":"musicSource"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pool","t":4,"rt":$n[1].Transform,"sn":"pool"}]}; }, $n);
    /*AudioController end.*/

    /*BonkController start.*/
    $m("BonkController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"OnCollisionEnter2D","t":8,"pi":[{"n":"collision","pt":$n[1].Collision2D,"ps":0}],"sn":"OnCollisionEnter2D","rt":$n[0].Void,"p":[$n[1].Collision2D]},{"a":1,"n":"count","t":4,"rt":$n[0].Int32,"sn":"count","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hitSound","t":4,"rt":$n[1].AudioClip,"sn":"hitSound"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"maxBonk","t":4,"rt":$n[0].Int32,"sn":"maxBonk","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sawBlade","t":4,"rt":$n[1].BoxCollider2D,"sn":"sawBlade"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"target","t":4,"rt":$n[0].String,"sn":"target"}]}; }, $n);
    /*BonkController end.*/

    /*DropPiece start.*/
    $m("DropPiece", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"OnCollisionEnter2D","t":8,"pi":[{"n":"collision","pt":$n[1].Collision2D,"ps":0}],"sn":"OnCollisionEnter2D","rt":$n[0].Void,"p":[$n[1].Collision2D]},{"a":1,"n":"ResetTag","t":8,"sn":"ResetTag","rt":$n[4].IEnumerator},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"joint","t":4,"rt":$n[1].HingeJoint2D,"sn":"joint"}]}; }, $n);
    /*DropPiece end.*/

    /*ForestPointer start.*/
    $m("ForestPointer", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"OnBeginDrag","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnBeginDrag","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":2,"n":"OnDrag","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnDrag","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":2,"n":"OnEndDrag","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnEndDrag","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":2,"n":"OnPointerUp","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnPointerUp","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"eventCamera","t":4,"rt":$n[1].Camera,"sn":"eventCamera"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"game","t":4,"rt":GameController,"sn":"game"},{"a":1,"n":"primaryHeld","t":4,"rt":$n[0].Boolean,"sn":"primaryHeld","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"primaryId","t":4,"rt":$n[0].Int32,"sn":"primaryId","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*ForestPointer end.*/

    /*ForestVariant start.*/
    $m("ForestVariant", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"dnaIcon","t":4,"rt":$n[3].Image,"sn":"dnaIcon"},{"a":2,"n":"labPivots","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"labPivots"},{"a":2,"n":"parts","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"parts"},{"a":2,"n":"tail","t":4,"rt":$n[1].Sprite,"sn":"tail"}]}; }, $n);
    /*ForestVariant end.*/

    /*GameController start.*/
    $m("GameController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"ApplyVariant","is":true,"t":8,"pi":[{"n":"pieces","pt":System.Array.type(UnityEngine.SpriteRenderer),"ps":0},{"n":"variant","pt":ForestVariant,"ps":1}],"sn":"ApplyVariant","rt":$n[0].Void,"p":[System.Array.type(UnityEngine.SpriteRenderer),ForestVariant]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"Choose","t":8,"pi":[{"n":"choice","pt":$n[0].Int32,"ps":0}],"sn":"Choose","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"FinishAcid","t":8,"sn":"FinishAcid","rt":$n[4].IEnumerator},{"a":1,"n":"FinishSaw","t":8,"sn":"FinishSaw","rt":$n[4].IEnumerator},{"a":1,"n":"Fuse","t":8,"pi":[{"n":"result","pt":ForestVariant,"ps":0}],"sn":"Fuse","rt":$n[4].IEnumerator,"p":[ForestVariant]},{"a":1,"n":"HandPoint","is":true,"t":8,"pi":[{"n":"panel","pt":$n[1].RectTransform,"ps":0},{"n":"world","pt":$n[1].Vector3,"ps":1}],"sn":"HandPoint","rt":$n[1].Vector2,"p":[$n[1].RectTransform,$n[1].Vector3]},{"a":2,"n":"KillMonster","t":8,"sn":"KillMonster","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":2,"n":"Move","t":8,"pi":[{"n":"id","pt":$n[0].Int32,"ps":0},{"n":"screen","pt":$n[1].Vector2,"ps":1},{"n":"uiCamera","pt":$n[1].Camera,"ps":2}],"sn":"Move","rt":$n[0].Void,"p":[$n[0].Int32,$n[1].Vector2,$n[1].Camera]},{"a":2,"n":"OnSawPartDetached","t":8,"pi":[{"n":"part","pt":$n[1].Transform,"ps":0}],"sn":"OnSawPartDetached","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":2,"n":"Press","t":8,"pi":[{"n":"id","pt":$n[0].Int32,"ps":0},{"n":"screen","pt":$n[1].Vector2,"ps":1},{"n":"uiCamera","pt":$n[1].Camera,"ps":2}],"sn":"Press","rt":$n[0].Void,"p":[$n[0].Int32,$n[1].Vector2,$n[1].Camera]},{"a":2,"n":"Release","t":8,"pi":[{"n":"id","pt":$n[0].Int32,"ps":0}],"sn":"Release","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Ins","is":true,"t":4,"rt":GameController,"sn":"Ins"},{"a":2,"n":"OnNextLevel","t":4,"rt":Function,"sn":"OnNextLevel"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"acidBody","t":4,"rt":$n[1].Transform,"sn":"acidBody"},{"a":1,"n":"acidFinished","t":4,"rt":$n[0].Boolean,"sn":"acidFinished","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"acidMotion","t":4,"rt":JointedSpecimen,"sn":"acidMotion"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"acidSpecimen","t":4,"rt":AcidSpecimen,"sn":"acidSpecimen"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"acidStage","t":4,"rt":$n[1].GameObject,"sn":"acidStage"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"acidWorld","t":4,"rt":$n[1].GameObject,"sn":"acidWorld"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"dna","t":4,"rt":System.Array.type(UnityEngine.UI.Button),"sn":"dna"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"dnaSelectSound","t":4,"rt":$n[1].AudioClip,"sn":"dnaSelectSound"},{"a":1,"n":"dragging","t":4,"rt":$n[0].Boolean,"sn":"dragging","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"fusion","t":4,"rt":LabFusion,"sn":"fusion"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hanging","t":4,"rt":MonsterController,"sn":"hanging"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lab","t":4,"rt":$n[1].GameObject,"sn":"lab"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"labWorld","t":4,"rt":$n[1].GameObject,"sn":"labWorld"},{"a":1,"n":"pointerId","t":4,"rt":$n[0].Int32,"sn":"pointerId","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ragdoll","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"ragdoll"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ragdollRoots","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"ragdollRoots"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"saw","t":4,"rt":$n[1].TargetJoint2D,"sn":"saw"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sawControls","t":4,"rt":$n[1].GameObject,"sn":"sawControls"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sawMotor","t":4,"rt":$n[1].AudioSource,"sn":"sawMotor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sawStage","t":4,"rt":$n[1].GameObject,"sn":"sawStage"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"serumChoices","t":4,"rt":System.Array.type(UnityEngine.UI.Button),"sn":"serumChoices"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"serumRagdoll","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"serumRagdoll"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"serumStage","t":4,"rt":$n[1].GameObject,"sn":"serumStage"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"serumWorld","t":4,"rt":$n[1].GameObject,"sn":"serumWorld"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sharedGround","t":4,"rt":$n[1].SpriteRenderer,"sn":"sharedGround"},{"a":1,"n":"stage","t":4,"rt":$n[0].Int32,"sn":"stage","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"surface","t":4,"rt":$n[1].Transform,"sn":"surface"},{"a":1,"n":"transitioning","t":4,"rt":$n[0].Boolean,"sn":"transitioning","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tutorialHands","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"tutorialHands"},{"a":1,"n":"tutorialStartTime","t":4,"rt":$n[0].Single,"sn":"tutorialStartTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"variants","t":4,"rt":System.Array.type(ForestVariant),"sn":"variants"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"victim","t":4,"rt":$n[1].Transform,"sn":"victim"}]}; }, $n);
    /*GameController end.*/

    /*JointedSpecimen start.*/
    $m("JointedSpecimen", function () { return {"nested":[JointedSpecimen.Joint],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"AddPartCollider","t":8,"pi":[{"n":"body","pt":$n[1].Rigidbody2D,"ps":0},{"n":"bounds","pt":$n[1].Rect,"ps":1}],"sn":"AddPartCollider","rt":$n[1].BoxCollider2D,"p":[$n[1].Rigidbody2D,$n[1].Rect]},{"a":2,"n":"BaseCollider","t":8,"pi":[{"n":"part","pt":$n[1].Transform,"ps":0}],"sn":"BaseCollider","rt":$n[1].BoxCollider2D,"p":[$n[1].Transform]},{"a":2,"n":"Begin","t":8,"pi":[{"n":"water","pt":$n[1].Transform,"ps":0},{"n":"specimen","pt":AcidSpecimen,"ps":1}],"sn":"Begin","rt":$n[0].Void,"p":[$n[1].Transform,AcidSpecimen]},{"a":1,"n":"Boundary","t":8,"pi":[{"n":"label","pt":$n[0].String,"ps":0}],"sn":"Boundary","rt":$n[1].BoxCollider2D,"p":[$n[0].String]},{"a":1,"n":"ClearsTank","t":8,"pi":[{"n":"joint","pt":JointedSpecimen.Joint,"ps":0},{"n":"position","pt":$n[1].Vector2,"ps":1},{"n":"angle","pt":$n[0].Single,"ps":2}],"sn":"ClearsTank","rt":$n[0].Boolean,"p":[JointedSpecimen.Joint,$n[1].Vector2,$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"ConstrainToTank","t":8,"pi":[{"n":"joint","pt":JointedSpecimen.Joint,"ps":0}],"sn":"ConstrainToTank","rt":$n[0].Void,"p":[JointedSpecimen.Joint]},{"a":2,"n":"DetachFragment","t":8,"pi":[{"n":"source","pt":$n[1].Transform,"ps":0},{"n":"center","pt":$n[1].Vector2,"ps":1},{"n":"size","pt":$n[1].Vector2,"ps":2}],"sn":"DetachFragment","rt":$n[1].Transform,"p":[$n[1].Transform,$n[1].Vector2,$n[1].Vector2]},{"a":2,"n":"Drag","t":8,"pi":[{"n":"world","pt":$n[1].Vector3,"ps":0}],"sn":"Drag","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":1,"n":"FitBoundaries","t":8,"sn":"FitBoundaries","rt":$n[0].Void},{"a":1,"n":"FixedUpdate","t":8,"sn":"FixedUpdate","rt":$n[0].Void},{"a":2,"n":"Grab","t":8,"pi":[{"n":"part","pt":$n[1].Transform,"ps":0},{"n":"point","pt":$n[1].Vector2,"ps":1}],"sn":"Grab","rt":$n[0].Void,"p":[$n[1].Transform,$n[1].Vector2]},{"a":1,"n":"IsSuspended","t":8,"pi":[{"n":"body","pt":$n[1].Rigidbody2D,"ps":0}],"sn":"IsSuspended","rt":$n[0].Boolean,"p":[$n[1].Rigidbody2D],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"IsTorso","t":8,"pi":[{"n":"part","pt":$n[1].Transform,"ps":0}],"sn":"IsTorso","rt":$n[0].Boolean,"p":[$n[1].Transform],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[0].Void},{"a":1,"n":"PhysicsPoint","t":8,"pi":[{"n":"world","pt":$n[1].Vector3,"ps":0}],"sn":"PhysicsPoint","rt":$n[1].Vector2,"p":[$n[1].Vector3]},{"a":2,"n":"Release","t":8,"sn":"Release","rt":$n[0].Void},{"a":1,"n":"SetBox","is":true,"t":8,"pi":[{"n":"box","pt":$n[1].BoxCollider2D,"ps":0},{"n":"left","pt":$n[0].Single,"ps":1},{"n":"low","pt":$n[0].Single,"ps":2},{"n":"right","pt":$n[0].Single,"ps":3},{"n":"high","pt":$n[0].Single,"ps":4}],"sn":"SetBox","rt":$n[0].Void,"p":[$n[1].BoxCollider2D,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":1,"n":"StartRopeReturn","t":8,"sn":"StartRopeReturn","rt":$n[0].Void},{"a":2,"n":"SyncPose","t":8,"sn":"SyncPose","rt":$n[0].Void},{"a":1,"n":"TouchesBox","t":8,"pi":[{"n":"x","pt":$n[0].Single,"ps":0},{"n":"y","pt":$n[0].Single,"ps":1},{"n":"c","pt":$n[0].Single,"ps":2},{"n":"s","pt":$n[0].Single,"ps":3},{"n":"half","pt":$n[1].Vector2,"ps":4},{"n":"ex","pt":$n[0].Single,"ps":5},{"n":"ey","pt":$n[0].Single,"ps":6},{"n":"left","pt":$n[0].Single,"ps":7},{"n":"right","pt":$n[0].Single,"ps":8},{"n":"top","pt":$n[0].Single,"ps":9}],"sn":"TouchesBox","rt":$n[0].Boolean,"p":[$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single,$n[1].Vector2,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"TransferGrip","t":8,"pi":[{"n":"fragment","pt":$n[1].Transform,"ps":0},{"n":"local","pt":$n[1].Vector2,"ps":1}],"sn":"TransferGrip","rt":$n[0].Void,"p":[$n[1].Transform,$n[1].Vector2]},{"a":2,"n":"TryGetGrabPoint","t":8,"pi":[{"n":"part","pt":$n[1].Transform,"ps":0},{"n":"local","out":true,"pt":$n[1].Vector2,"ps":1}],"sn":"TryGetGrabPoint","rt":$n[0].Boolean,"p":[$n[1].Transform,$n[1].Vector2],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"UpdateGrip","t":8,"sn":"UpdateGrip","rt":$n[0].Void},{"a":1,"n":"Units","is":true,"t":4,"rt":$n[0].Single,"sn":"Units","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"activeGrip","t":4,"rt":$n[1].TargetJoint2D,"sn":"activeGrip"},{"a":1,"n":"attachmentStart","t":4,"rt":$n[1].Vector2,"sn":"attachmentStart"},{"a":1,"n":"bath","t":4,"rt":AcidSpecimen,"sn":"bath"},{"a":1,"n":"bottom","t":4,"rt":$n[1].BoxCollider2D,"sn":"bottom"},{"a":1,"n":"ceiling","t":4,"rt":$n[1].BoxCollider2D,"sn":"ceiling"},{"a":1,"n":"dragRequest","t":4,"rt":$n[1].Vector2,"sn":"dragRequest"},{"a":1,"n":"extraColliders","t":4,"rt":$n[2].List$1(UnityEngine.BoxCollider2D),"sn":"extraColliders","ro":true},{"a":1,"n":"gripStart","t":4,"rt":$n[1].Vector2,"sn":"gripStart"},{"a":1,"n":"ground","t":4,"rt":$n[1].BoxCollider2D,"sn":"ground"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"joints","t":4,"rt":System.Array.type(JointedSpecimen.Joint),"sn":"joints"},{"a":1,"n":"lastArea","t":4,"rt":$n[1].Rect,"sn":"lastArea"},{"a":1,"n":"lastGround","t":4,"rt":$n[1].Vector2,"sn":"lastGround"},{"a":1,"n":"lastSurface","t":4,"rt":$n[1].Vector2,"sn":"lastSurface"},{"a":1,"n":"leftEdge","t":4,"rt":$n[1].BoxCollider2D,"sn":"leftEdge"},{"a":1,"n":"leftWall","t":4,"rt":$n[1].BoxCollider2D,"sn":"leftWall"},{"a":1,"n":"liquidLeft","t":4,"rt":$n[1].Vector2,"sn":"liquidLeft"},{"a":1,"n":"liquidRight","t":4,"rt":$n[1].Vector2,"sn":"liquidRight"},{"a":1,"n":"moving","t":4,"rt":$n[2].Dictionary$2(UnityEngine.Transform,JointedSpecimen.Joint),"sn":"moving","ro":true},{"a":1,"n":"origin","t":4,"rt":$n[1].Vector2,"sn":"origin","ro":true},{"a":1,"n":"outerLeft","t":4,"rt":$n[0].Single,"sn":"outerLeft","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"outerRight","t":4,"rt":$n[0].Single,"sn":"outerRight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"pullingRope","t":4,"rt":$n[0].Boolean,"sn":"pullingRope","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"releaseStretch","t":4,"rt":$n[0].Single,"sn":"releaseStretch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"restLength","t":4,"rt":$n[0].Single,"sn":"restLength","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"returnTime","t":4,"rt":$n[0].Single,"sn":"returnTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"rightEdge","t":4,"rt":$n[1].BoxCollider2D,"sn":"rightEdge"},{"a":1,"n":"rightWall","t":4,"rt":$n[1].BoxCollider2D,"sn":"rightWall"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rope","t":4,"rt":$n[1].SpriteRenderer,"sn":"rope"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ropeAnchor","t":4,"rt":$n[1].Transform,"sn":"ropeAnchor"},{"a":1,"n":"simulation","t":4,"rt":$n[1].GameObject,"sn":"simulation"},{"a":1,"n":"surface","t":4,"rt":$n[1].Transform,"sn":"surface"},{"a":1,"n":"suspension","t":4,"rt":$n[1].DistanceJoint2D,"sn":"suspension"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tankArtwork","t":4,"rt":$n[1].SpriteRenderer,"sn":"tankArtwork"},{"a":1,"n":"tankFloor","t":4,"rt":$n[0].Single,"sn":"tankFloor","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"tankRim","t":4,"rt":$n[0].Single,"sn":"tankRim","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"torso","t":4,"rt":$n[1].Transform,"sn":"torso"},{"a":1,"n":"view","t":4,"rt":$n[1].Camera,"sn":"view"}]}; }, $n);
    /*JointedSpecimen end.*/

    /*JointedSpecimen+Joint start.*/
    $m("JointedSpecimen.Joint", function () { return {"td":JointedSpecimen,"att":1056771,"a":1,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"angleLimit","t":4,"rt":$n[0].Single,"sn":"angleLimit","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"body","t":4,"rt":$n[1].Rigidbody2D,"sn":"body"},{"a":2,"n":"boxes","t":4,"rt":$n[2].List$1(UnityEngine.BoxCollider2D),"sn":"boxes"},{"a":2,"n":"collider","t":4,"rt":$n[1].BoxCollider2D,"sn":"collider"},{"a":2,"n":"colliderCenter","t":4,"rt":$n[1].Vector2,"sn":"colliderCenter"},{"a":2,"n":"colliderSize","t":4,"rt":$n[1].Vector2,"sn":"colliderSize"},{"a":2,"n":"grip","t":4,"rt":$n[1].TargetJoint2D,"sn":"grip"},{"a":2,"n":"mass","t":4,"rt":$n[0].Single,"sn":"mass","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"part","t":4,"rt":$n[1].Transform,"sn":"part"},{"a":2,"n":"safeAngle","t":4,"rt":$n[0].Single,"sn":"safeAngle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"safePosition","t":4,"rt":$n[1].Vector2,"sn":"safePosition"}]}; }, $n);
    /*JointedSpecimen+Joint end.*/

    /*LabFusion start.*/
    $m("LabFusion", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"InsertVials","t":8,"pi":[{"n":"sprite","pt":$n[1].Sprite,"ps":0}],"sn":"InsertVials","rt":$n[4].IEnumerator,"p":[$n[1].Sprite]},{"a":2,"n":"Play","t":8,"pi":[{"n":"result","pt":ForestVariant,"ps":0}],"sn":"Play","rt":$n[4].IEnumerator,"p":[ForestVariant]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"choiceTitle","t":4,"rt":$n[1].GameObject,"sn":"choiceTitle"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"electricity","t":4,"rt":$n[1].SpriteRenderer,"sn":"electricity"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"motion","t":4,"rt":LabRagdoll,"sn":"motion"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pipeMouths","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"pipeMouths"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"puppet","t":4,"rt":$n[1].Transform,"sn":"puppet"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"shockSound","t":4,"rt":$n[1].AudioSource,"sn":"shockSound"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"specimen","t":4,"rt":$n[1].SpriteRenderer,"sn":"specimen"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"transformationSound","t":4,"rt":$n[1].AudioClip,"sn":"transformationSound"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"vials","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"vials"}]}; }, $n);
    /*LabFusion end.*/

    /*LabRagdoll start.*/
    $m("LabRagdoll", function () { return {"nested":[LabRagdoll.BodyPart],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"ApplyVariant","t":8,"pi":[{"n":"variant","pt":ForestVariant,"ps":0}],"sn":"ApplyVariant","rt":$n[0].Void,"p":[ForestVariant]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"FixedUpdate","t":8,"sn":"FixedUpdate","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":2,"n":"Shock","t":8,"pi":[{"n":"side","pt":$n[0].Single,"ps":0}],"sn":"Shock","rt":$n[0].Void,"p":[$n[0].Single]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"parts","t":4,"rt":System.Array.type(LabRagdoll.BodyPart),"sn":"parts"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pixelsPerUnit","t":4,"rt":$n[0].Single,"sn":"pixelsPerUnit","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"restPosition","t":4,"rt":$n[1].Vector2,"sn":"restPosition"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"shockImpulse","t":4,"rt":$n[1].Vector2,"sn":"shockImpulse"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"torso","t":4,"rt":$n[1].Rigidbody2D,"sn":"torso"}]}; }, $n);
    /*LabRagdoll end.*/

    /*LabRagdoll+BodyPart start.*/
    $m("LabRagdoll.BodyPart", function () { return {"td":LabRagdoll,"att":1057035,"a":1,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"body","t":4,"rt":$n[1].Rigidbody2D,"sn":"body"},{"a":2,"n":"hinge","t":4,"rt":$n[1].HingeJoint2D,"sn":"hinge"},{"a":2,"n":"hybridAnchor","t":4,"rt":$n[1].Vector2,"sn":"hybridAnchor"},{"a":2,"n":"image","t":4,"rt":$n[1].Transform,"sn":"image"}]}; }, $n);
    /*LabRagdoll+BodyPart end.*/

    /*LayoutController start.*/
    $m("LayoutController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Fit","t":8,"sn":"Fit","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"landPos","t":4,"rt":$n[1].Vector3,"sn":"landPos"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"landSize","t":4,"rt":$n[0].Single,"sn":"landSize","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"limitRatio","t":4,"rt":$n[0].Single,"sn":"limitRatio","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"mainCamera","t":4,"rt":$n[1].Camera,"sn":"mainCamera"},{"a":1,"n":"oldRatio","t":4,"rt":$n[0].Single,"sn":"oldRatio","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"porPos","t":4,"rt":$n[1].Vector3,"sn":"porPos"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"porSize","t":4,"rt":$n[0].Single,"sn":"porSize","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*LayoutController end.*/

    /*LunaController start.*/
    $m("LunaController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"ClickCTA","t":8,"sn":"ClickCTA","rt":$n[0].Void},{"a":1,"n":"CountLevel","t":8,"sn":"CountLevel","rt":$n[0].Void},{"a":1,"n":"EndGame","t":8,"sn":"EndGame","rt":$n[4].IEnumerator},{"a":1,"n":"OnStoreButton","t":8,"sn":"OnStoreButton","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"BGImage","t":4,"rt":$n[3].RawImage,"sn":"BGImage"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BG Image", 0, null)],"a":2,"n":"BGTexture","t":4,"rt":$n[1].Texture2D,"sn":"BGTexture"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"CTA","t":4,"rt":$n[2].List$1(UnityEngine.UI.Button),"sn":"CTA"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Number Level", -1, null, false, null)],"a":2,"n":"NumberLevel","t":4,"rt":$n[0].Int32,"sn":"NumberLevel","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Time Play", -1, null, false, null)],"a":2,"n":"TimePlay","t":4,"rt":$n[0].Single,"sn":"TimePlay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Time Play?", -1, null, false, null)],"a":2,"n":"UseTime","t":4,"rt":$n[0].Boolean,"sn":"UseTime","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"choiceClick","t":4,"rt":$n[1].AudioClip,"sn":"choiceClick"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"endCard","t":4,"rt":$n[1].GameObject,"sn":"endCard"}]}; }, $n);
    /*LunaController end.*/

    /*MonsterController start.*/
    $m("MonsterController", function () { return {"nested":[MonsterController.HangingRope],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Dead","t":8,"pi":[{"n":"changeSkin","dv":true,"o":true,"pt":$n[0].Boolean,"ps":0}],"sn":"Dead","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"FixedUpdate","t":8,"sn":"FixedUpdate","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"body","t":4,"rt":$n[2].List$1(BodySprite),"sn":"body"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deadSFX","t":4,"rt":$n[1].AudioClip,"sn":"deadSFX"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"force","t":4,"rt":$n[1].Vector2,"sn":"force"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"handSupports","t":4,"rt":System.Array.type(UnityEngine.DistanceJoint2D),"sn":"handSupports"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"joint","t":4,"rt":$n[1].TargetJoint2D,"sn":"joint"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rb","t":4,"rt":$n[1].Rigidbody2D,"sn":"rb"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ropeStrands","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"ropeStrands"},{"a":1,"n":"ropes","t":4,"rt":System.Array.type(MonsterController.HangingRope),"sn":"ropes"}]}; }, $n);
    /*MonsterController end.*/

    /*MonsterController+HangingRope start.*/
    $m("MonsterController.HangingRope", function () { return {"td":MonsterController,"att":1048835,"a":1,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[1].DistanceJoint2D,$n[1].Transform],"pi":[{"n":"joint","pt":$n[1].DistanceJoint2D,"ps":0},{"n":"strand","pt":$n[1].Transform,"ps":1}],"sn":"ctor"},{"a":2,"n":"Draw","t":8,"sn":"Draw","rt":$n[0].Void},{"a":2,"n":"Step","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"Step","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"Top","t":16,"rt":$n[1].Vector2,"g":{"a":1,"n":"get_Top","t":8,"rt":$n[1].Vector2,"fg":"Top"},"fn":"Top"},{"a":1,"n":"Sections","is":true,"t":4,"rt":$n[0].Int32,"sn":"Sections","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"length","t":4,"rt":$n[0].Single,"sn":"length","ro":true,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"pieces","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"pieces","ro":true},{"a":1,"n":"points","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"points","ro":true},{"a":1,"n":"previous","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"previous","ro":true},{"a":1,"n":"support","t":4,"rt":$n[1].DistanceJoint2D,"sn":"support","ro":true}]}; }, $n);
    /*MonsterController+HangingRope end.*/

    /*BodySprite start.*/
    $m("BodySprite", function () { return {"att":1057033,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Renderer","t":4,"rt":$n[1].SpriteRenderer,"sn":"Renderer"},{"a":2,"n":"ZombieSprite","t":4,"rt":$n[1].Sprite,"sn":"ZombieSprite"}]}; }, $n);
    /*BodySprite end.*/

    /*RagdollGravity start.*/
    $m("RagdollGravity", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[0].Void},{"a":2,"n":"Track","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Rigidbody2D,"ps":0}],"sn":"Track","rt":$n[0].Void,"p":[$n[1].Rigidbody2D]},{"a":1,"n":"activeScale","t":4,"rt":$n[0].Single,"sn":"activeScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"body","t":4,"rt":$n[1].Rigidbody2D,"sn":"body"}]}; }, $n);
    /*RagdollGravity end.*/

    /*TargetController start.*/
    $m("TargetController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"CheckInput","t":8,"sn":"CheckInput","rt":$n[0].Void},{"a":2,"n":"IsEmpty","t":8,"sn":"IsEmpty","rt":$n[0].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"NextTarget","t":8,"sn":"NextTarget","rt":$n[0].Void},{"a":2,"n":"RemoveTarget","t":8,"sn":"RemoveTarget","rt":$n[0].Void},{"a":1,"n":"RemoveTargetPoint","t":8,"sn":"RemoveTargetPoint","rt":$n[0].Void},{"a":1,"n":"SetTargetPoint","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0}],"sn":"SetTargetPoint","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"currentTarget","t":4,"rt":$n[1].TargetJoint2D,"sn":"currentTarget"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"index","t":4,"rt":$n[0].Int32,"sn":"index","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"listTarget","t":4,"rt":$n[2].List$1(UnityEngine.TargetJoint2D),"sn":"listTarget"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tut","t":4,"rt":$n[1].GameObject,"sn":"tut"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tut2","t":4,"rt":$n[1].GameObject,"sn":"tut2"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tut3","t":4,"rt":$n[1].GameObject,"sn":"tut3"}]}; }, $n);
    /*TargetController end.*/

    /*VFXController start.*/
    $m("VFXController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"BootstrapPool","t":8,"sn":"BootstrapPool","rt":$n[0].Void},{"a":2,"n":"ClearBlood","t":8,"sn":"ClearBlood","rt":$n[0].Void},{"a":1,"n":"CreateIns","t":8,"sn":"CreateIns","rt":$n[0].Void},{"a":1,"n":"CreateNewVFX","t":8,"sn":"CreateNewVFX","rt":$n[1].GameObject},{"a":1,"n":"GetFreeVFX","t":8,"sn":"GetFreeVFX","rt":$n[1].GameObject},{"a":1,"n":"ReturnToPool","t":8,"pi":[{"n":"blood","pt":$n[1].GameObject,"ps":0}],"sn":"ReturnToPool","rt":$n[4].IEnumerator,"p":[$n[1].GameObject]},{"a":2,"n":"SpawnVFX","t":8,"pi":[{"n":"position","pt":$n[1].Vector2,"ps":0}],"sn":"SpawnVFX","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"Ins","is":true,"t":4,"rt":VFXController,"sn":"Ins"},{"a":1,"n":"bloodPool","t":4,"rt":$n[2].Queue$1(UnityEngine.GameObject),"sn":"bloodPool"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bloodPrefab","t":4,"rt":$n[1].GameObject,"sn":"bloodPrefab"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pool","t":4,"rt":$n[1].Transform,"sn":"pool"}]}; }, $n);
    /*VFXController end.*/

    /*WorldSprite start.*/
    $m("WorldSprite", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"Add","is":true,"t":8,"pi":[{"n":"frame","pt":$n[1].Transform,"ps":0},{"n":"bounds","pt":$n[1].Rect,"ps":1},{"n":"sprite","pt":$n[1].Sprite,"ps":2},{"n":"order","pt":$n[0].Int32,"ps":3},{"n":"label","pt":$n[0].String,"ps":4}],"sn":"Add","rt":$n[1].SpriteRenderer,"p":[$n[1].Transform,$n[1].Rect,$n[1].Sprite,$n[0].Int32,$n[0].String]},{"a":2,"n":"Fit","is":true,"t":8,"pi":[{"n":"renderer","pt":$n[1].SpriteRenderer,"ps":0},{"n":"bounds","pt":$n[1].Rect,"ps":1}],"sn":"Fit","rt":$n[0].Void,"p":[$n[1].SpriteRenderer,$n[1].Rect]},{"a":2,"n":"LocalBounds","is":true,"t":8,"pi":[{"n":"renderer","pt":$n[1].SpriteRenderer,"ps":0}],"sn":"LocalBounds","rt":$n[1].Rect,"p":[$n[1].SpriteRenderer]},{"a":2,"n":"ScreenPoint","is":true,"t":8,"pi":[{"n":"camera","pt":$n[1].Camera,"ps":0},{"n":"screen","pt":$n[1].Vector2,"ps":1},{"n":"plane","pt":$n[1].Transform,"ps":2}],"sn":"ScreenPoint","rt":$n[1].Vector3,"p":[$n[1].Camera,$n[1].Vector2,$n[1].Transform]}]}; }, $n);
    /*WorldSprite end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*DG.Tweening.DOTweenModulePhysics2D start.*/
    $m("DG.Tweening.DOTweenModulePhysics2D", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"DOJump","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Rigidbody2D,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"jumpPower","pt":$n[0].Single,"ps":2},{"n":"numJumps","pt":$n[0].Int32,"ps":3},{"n":"duration","pt":$n[0].Single,"ps":4},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":5}],"sn":"DOJump","rt":$n[6].Sequence,"p":[$n[1].Rigidbody2D,$n[1].Vector2,$n[0].Single,$n[0].Int32,$n[0].Single,$n[0].Boolean]},{"a":4,"n":"DOLocalPath","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Rigidbody2D,"ps":0},{"n":"path","pt":$n[7].Path,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"pathMode","dv":1,"o":true,"pt":$n[6].PathMode,"ps":3}],"sn":"DOLocalPath$1","rt":$n[8].TweenerCore$3(UnityEngine.Vector3,DG.Tweening.Plugins.Core.PathCore.Path,DG.Tweening.Plugins.Options.PathOptions),"p":[$n[1].Rigidbody2D,$n[7].Path,$n[0].Single,$n[6].PathMode]},{"a":2,"n":"DOLocalPath","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Rigidbody2D,"ps":0},{"n":"path","pt":System.Array.type(UnityEngine.Vector2),"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"pathType","dv":0,"o":true,"pt":$n[6].PathType,"ps":3},{"n":"pathMode","dv":1,"o":true,"pt":$n[6].PathMode,"ps":4},{"n":"resolution","dv":10,"o":true,"pt":$n[0].Int32,"ps":5},{"n":"gizmoColor","dv":null,"o":true,"pt":$n[0].Nullable$1(UnityEngine.Color),"ps":6}],"sn":"DOLocalPath","rt":$n[8].TweenerCore$3(UnityEngine.Vector3,DG.Tweening.Plugins.Core.PathCore.Path,DG.Tweening.Plugins.Options.PathOptions),"p":[$n[1].Rigidbody2D,System.Array.type(UnityEngine.Vector2),$n[0].Single,$n[6].PathType,$n[6].PathMode,$n[0].Int32,$n[0].Nullable$1(UnityEngine.Color)]},{"a":2,"n":"DOMove","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Rigidbody2D,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOMove","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].Rigidbody2D,$n[1].Vector2,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOMoveX","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Rigidbody2D,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOMoveX","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].Rigidbody2D,$n[0].Single,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOMoveY","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Rigidbody2D,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOMoveY","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].Rigidbody2D,$n[0].Single,$n[0].Single,$n[0].Boolean]},{"a":4,"n":"DOPath","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Rigidbody2D,"ps":0},{"n":"path","pt":$n[7].Path,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"pathMode","dv":1,"o":true,"pt":$n[6].PathMode,"ps":3}],"sn":"DOPath$1","rt":$n[8].TweenerCore$3(UnityEngine.Vector3,DG.Tweening.Plugins.Core.PathCore.Path,DG.Tweening.Plugins.Options.PathOptions),"p":[$n[1].Rigidbody2D,$n[7].Path,$n[0].Single,$n[6].PathMode]},{"a":2,"n":"DOPath","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Rigidbody2D,"ps":0},{"n":"path","pt":System.Array.type(UnityEngine.Vector2),"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"pathType","dv":0,"o":true,"pt":$n[6].PathType,"ps":3},{"n":"pathMode","dv":1,"o":true,"pt":$n[6].PathMode,"ps":4},{"n":"resolution","dv":10,"o":true,"pt":$n[0].Int32,"ps":5},{"n":"gizmoColor","dv":null,"o":true,"pt":$n[0].Nullable$1(UnityEngine.Color),"ps":6}],"sn":"DOPath","rt":$n[8].TweenerCore$3(UnityEngine.Vector3,DG.Tweening.Plugins.Core.PathCore.Path,DG.Tweening.Plugins.Options.PathOptions),"p":[$n[1].Rigidbody2D,System.Array.type(UnityEngine.Vector2),$n[0].Single,$n[6].PathType,$n[6].PathMode,$n[0].Int32,$n[0].Nullable$1(UnityEngine.Color)]},{"a":2,"n":"DORotate","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Rigidbody2D,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DORotate","rt":$n[8].TweenerCore$3(System.Single,System.Single,DG.Tweening.Plugins.Options.FloatOptions),"p":[$n[1].Rigidbody2D,$n[0].Single,$n[0].Single]}]}; }, $n);
    /*DG.Tweening.DOTweenModulePhysics2D end.*/

    /*DG.Tweening.DOTweenModuleSprite start.*/
    $m("DG.Tweening.DOTweenModuleSprite", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"DOBlendableColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].SpriteRenderer,"ps":0},{"n":"endValue","pt":$n[1].Color,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOBlendableColor","rt":$n[6].Tweener,"p":[$n[1].SpriteRenderer,$n[1].Color,$n[0].Single]},{"a":2,"n":"DOColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].SpriteRenderer,"ps":0},{"n":"endValue","pt":$n[1].Color,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOColor","rt":$n[8].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[1].SpriteRenderer,$n[1].Color,$n[0].Single]},{"a":2,"n":"DOFade","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].SpriteRenderer,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOFade","rt":$n[8].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[1].SpriteRenderer,$n[0].Single,$n[0].Single]},{"a":2,"n":"DOGradientColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].SpriteRenderer,"ps":0},{"n":"gradient","pt":pc.ColorGradient,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOGradientColor","rt":$n[6].Sequence,"p":[$n[1].SpriteRenderer,pc.ColorGradient,$n[0].Single]}]}; }, $n);
    /*DG.Tweening.DOTweenModuleSprite end.*/

    /*DG.Tweening.DOTweenModuleUI start.*/
    $m("DG.Tweening.DOTweenModuleUI", function () { return {"nested":[$n[6].DOTweenModuleUI.Utils],"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"DOAnchorMax","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOAnchorMax","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[1].Vector2,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOAnchorMin","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOAnchorMin","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[1].Vector2,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOAnchorPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOAnchorPos","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[1].Vector2,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOAnchorPos3D","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Vector3,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOAnchorPos3D","rt":$n[8].TweenerCore$3(UnityEngine.Vector3,UnityEngine.Vector3,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[1].Vector3,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOAnchorPos3DX","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOAnchorPos3DX","rt":$n[8].TweenerCore$3(UnityEngine.Vector3,UnityEngine.Vector3,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[0].Single,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOAnchorPos3DY","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOAnchorPos3DY","rt":$n[8].TweenerCore$3(UnityEngine.Vector3,UnityEngine.Vector3,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[0].Single,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOAnchorPos3DZ","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOAnchorPos3DZ","rt":$n[8].TweenerCore$3(UnityEngine.Vector3,UnityEngine.Vector3,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[0].Single,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOAnchorPosX","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOAnchorPosX","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[0].Single,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOAnchorPosY","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOAnchorPosY","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[0].Single,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOBlendableColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Graphic,"ps":0},{"n":"endValue","pt":$n[1].Color,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOBlendableColor","rt":$n[6].Tweener,"p":[$n[3].Graphic,$n[1].Color,$n[0].Single]},{"a":2,"n":"DOBlendableColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Image,"ps":0},{"n":"endValue","pt":$n[1].Color,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOBlendableColor$1","rt":$n[6].Tweener,"p":[$n[3].Image,$n[1].Color,$n[0].Single]},{"a":2,"n":"DOBlendableColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Text,"ps":0},{"n":"endValue","pt":$n[1].Color,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOBlendableColor$2","rt":$n[6].Tweener,"p":[$n[3].Text,$n[1].Color,$n[0].Single]},{"a":2,"n":"DOColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Graphic,"ps":0},{"n":"endValue","pt":$n[1].Color,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOColor","rt":$n[8].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Graphic,$n[1].Color,$n[0].Single]},{"a":2,"n":"DOColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Image,"ps":0},{"n":"endValue","pt":$n[1].Color,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOColor$1","rt":$n[8].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Image,$n[1].Color,$n[0].Single]},{"a":2,"n":"DOColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Outline,"ps":0},{"n":"endValue","pt":$n[1].Color,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOColor$2","rt":$n[8].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Outline,$n[1].Color,$n[0].Single]},{"a":2,"n":"DOColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Text,"ps":0},{"n":"endValue","pt":$n[1].Color,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOColor$3","rt":$n[8].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Text,$n[1].Color,$n[0].Single]},{"a":2,"n":"DOCounter","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Text,"ps":0},{"n":"fromValue","pt":$n[0].Int32,"ps":1},{"n":"endValue","pt":$n[0].Int32,"ps":2},{"n":"duration","pt":$n[0].Single,"ps":3},{"n":"addThousandsSeparator","dv":true,"o":true,"pt":$n[0].Boolean,"ps":4},{"n":"culture","dv":null,"o":true,"pt":$n[9].CultureInfo,"ps":5}],"sn":"DOCounter","rt":$n[8].TweenerCore$3(System.Int32,System.Int32,DG.Tweening.Plugins.Options.NoOptions),"p":[$n[3].Text,$n[0].Int32,$n[0].Int32,$n[0].Single,$n[0].Boolean,$n[9].CultureInfo]},{"a":2,"n":"DOFade","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].CanvasGroup,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOFade","rt":$n[8].TweenerCore$3(System.Single,System.Single,DG.Tweening.Plugins.Options.FloatOptions),"p":[$n[1].CanvasGroup,$n[0].Single,$n[0].Single]},{"a":2,"n":"DOFade","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Graphic,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOFade$1","rt":$n[8].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Graphic,$n[0].Single,$n[0].Single]},{"a":2,"n":"DOFade","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Image,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOFade$2","rt":$n[8].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Image,$n[0].Single,$n[0].Single]},{"a":2,"n":"DOFade","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Outline,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOFade$3","rt":$n[8].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Outline,$n[0].Single,$n[0].Single]},{"a":2,"n":"DOFade","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Text,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOFade$4","rt":$n[8].TweenerCore$3(UnityEngine.Color,UnityEngine.Color,DG.Tweening.Plugins.Options.ColorOptions),"p":[$n[3].Text,$n[0].Single,$n[0].Single]},{"a":2,"n":"DOFillAmount","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Image,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOFillAmount","rt":$n[8].TweenerCore$3(System.Single,System.Single,DG.Tweening.Plugins.Options.FloatOptions),"p":[$n[3].Image,$n[0].Single,$n[0].Single]},{"a":2,"n":"DOFlexibleSize","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].LayoutElement,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOFlexibleSize","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[3].LayoutElement,$n[1].Vector2,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOGradientColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Image,"ps":0},{"n":"gradient","pt":pc.ColorGradient,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOGradientColor","rt":$n[6].Sequence,"p":[$n[3].Image,pc.ColorGradient,$n[0].Single]},{"a":2,"n":"DOHorizontalNormalizedPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].ScrollRect,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOHorizontalNormalizedPos","rt":$n[6].Tweener,"p":[$n[3].ScrollRect,$n[0].Single,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOJumpAnchorPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"jumpPower","pt":$n[0].Single,"ps":2},{"n":"numJumps","pt":$n[0].Int32,"ps":3},{"n":"duration","pt":$n[0].Single,"ps":4},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":5}],"sn":"DOJumpAnchorPos","rt":$n[6].Sequence,"p":[$n[1].RectTransform,$n[1].Vector2,$n[0].Single,$n[0].Int32,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOMinSize","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].LayoutElement,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOMinSize","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[3].LayoutElement,$n[1].Vector2,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DONormalizedPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].ScrollRect,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DONormalizedPos","rt":$n[6].Tweener,"p":[$n[3].ScrollRect,$n[1].Vector2,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOPivot","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOPivot","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[1].Vector2,$n[0].Single]},{"a":2,"n":"DOPivotX","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOPivotX","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[0].Single,$n[0].Single]},{"a":2,"n":"DOPivotY","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOPivotY","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[0].Single,$n[0].Single]},{"a":2,"n":"DOPreferredSize","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].LayoutElement,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOPreferredSize","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[3].LayoutElement,$n[1].Vector2,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOPunchAnchorPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"punch","pt":$n[1].Vector2,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"vibrato","dv":10,"o":true,"pt":$n[0].Int32,"ps":3},{"n":"elasticity","dv":1.0,"o":true,"pt":$n[0].Single,"ps":4},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":5}],"sn":"DOPunchAnchorPos","rt":$n[6].Tweener,"p":[$n[1].RectTransform,$n[1].Vector2,$n[0].Single,$n[0].Int32,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOScale","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Outline,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOScale","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[3].Outline,$n[1].Vector2,$n[0].Single]},{"a":2,"n":"DOShakeAnchorPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"duration","pt":$n[0].Single,"ps":1},{"n":"strength","dv":100.0,"o":true,"pt":$n[0].Single,"ps":2},{"n":"vibrato","dv":10,"o":true,"pt":$n[0].Int32,"ps":3},{"n":"randomness","dv":90.0,"o":true,"pt":$n[0].Single,"ps":4},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":5},{"n":"fadeOut","dv":true,"o":true,"pt":$n[0].Boolean,"ps":6},{"n":"randomnessMode","dv":0,"o":true,"pt":$n[6].ShakeRandomnessMode,"ps":7}],"sn":"DOShakeAnchorPos","rt":$n[6].Tweener,"p":[$n[1].RectTransform,$n[0].Single,$n[0].Single,$n[0].Int32,$n[0].Single,$n[0].Boolean,$n[0].Boolean,$n[6].ShakeRandomnessMode]},{"a":2,"n":"DOShakeAnchorPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"duration","pt":$n[0].Single,"ps":1},{"n":"strength","pt":$n[1].Vector2,"ps":2},{"n":"vibrato","dv":10,"o":true,"pt":$n[0].Int32,"ps":3},{"n":"randomness","dv":90.0,"o":true,"pt":$n[0].Single,"ps":4},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":5},{"n":"fadeOut","dv":true,"o":true,"pt":$n[0].Boolean,"ps":6},{"n":"randomnessMode","dv":0,"o":true,"pt":$n[6].ShakeRandomnessMode,"ps":7}],"sn":"DOShakeAnchorPos$1","rt":$n[6].Tweener,"p":[$n[1].RectTransform,$n[0].Single,$n[1].Vector2,$n[0].Int32,$n[0].Single,$n[0].Boolean,$n[0].Boolean,$n[6].ShakeRandomnessMode]},{"a":2,"n":"DOShapeCircle","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"center","pt":$n[1].Vector2,"ps":1},{"n":"endValueDegrees","pt":$n[0].Single,"ps":2},{"n":"duration","pt":$n[0].Single,"ps":3},{"n":"relativeCenter","dv":false,"o":true,"pt":$n[0].Boolean,"ps":4},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":5}],"sn":"DOShapeCircle","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.CircleOptions),"p":[$n[1].RectTransform,$n[1].Vector2,$n[0].Single,$n[0].Single,$n[0].Boolean,$n[0].Boolean]},{"a":2,"n":"DOSizeDelta","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].RectTransform,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOSizeDelta","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].RectTransform,$n[1].Vector2,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOText","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Text,"ps":0},{"n":"endValue","pt":$n[0].String,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"richTextEnabled","dv":true,"o":true,"pt":$n[0].Boolean,"ps":3},{"n":"scrambleMode","dv":0,"o":true,"pt":$n[6].ScrambleMode,"ps":4},{"n":"scrambleChars","dv":null,"o":true,"pt":$n[0].String,"ps":5}],"sn":"DOText","rt":$n[8].TweenerCore$3(System.String,System.String,DG.Tweening.Plugins.Options.StringOptions),"p":[$n[3].Text,$n[0].String,$n[0].Single,$n[0].Boolean,$n[6].ScrambleMode,$n[0].String]},{"a":2,"n":"DOValue","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].Slider,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOValue","rt":$n[8].TweenerCore$3(System.Single,System.Single,DG.Tweening.Plugins.Options.FloatOptions),"p":[$n[3].Slider,$n[0].Single,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"DOVerticalNormalizedPos","is":true,"t":8,"pi":[{"n":"target","pt":$n[3].ScrollRect,"ps":0},{"n":"endValue","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":3}],"sn":"DOVerticalNormalizedPos","rt":$n[6].Tweener,"p":[$n[3].ScrollRect,$n[0].Single,$n[0].Single,$n[0].Boolean]}]}; }, $n);
    /*DG.Tweening.DOTweenModuleUI end.*/

    /*DG.Tweening.DOTweenModuleUI+Utils start.*/
    $m("DG.Tweening.DOTweenModuleUI.Utils", function () { return {"td":$n[6].DOTweenModuleUI,"att":1048962,"a":2,"s":true,"m":[{"a":2,"n":"SwitchToRectTransform","is":true,"t":8,"pi":[{"n":"from","pt":$n[1].RectTransform,"ps":0},{"n":"to","pt":$n[1].RectTransform,"ps":1}],"sn":"SwitchToRectTransform","rt":$n[1].Vector2,"p":[$n[1].RectTransform,$n[1].RectTransform]}]}; }, $n);
    /*DG.Tweening.DOTweenModuleUI+Utils end.*/

    /*DG.Tweening.DOTweenModuleUnityVersion start.*/
    $m("DG.Tweening.DOTweenModuleUnityVersion", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"DOGradientColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Material,"ps":0},{"n":"gradient","pt":pc.ColorGradient,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"DOGradientColor","rt":$n[6].Sequence,"p":[$n[1].Material,pc.ColorGradient,$n[0].Single]},{"a":2,"n":"DOGradientColor","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Material,"ps":0},{"n":"gradient","pt":pc.ColorGradient,"ps":1},{"n":"property","pt":$n[0].String,"ps":2},{"n":"duration","pt":$n[0].Single,"ps":3}],"sn":"DOGradientColor$1","rt":$n[6].Sequence,"p":[$n[1].Material,pc.ColorGradient,$n[0].String,$n[0].Single]},{"a":2,"n":"DOOffset","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Material,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"propertyID","pt":$n[0].Int32,"ps":2},{"n":"duration","pt":$n[0].Single,"ps":3}],"sn":"DOOffset","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].Material,$n[1].Vector2,$n[0].Int32,$n[0].Single]},{"a":2,"n":"DOTiling","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Material,"ps":0},{"n":"endValue","pt":$n[1].Vector2,"ps":1},{"n":"propertyID","pt":$n[0].Int32,"ps":2},{"n":"duration","pt":$n[0].Single,"ps":3}],"sn":"DOTiling","rt":$n[8].TweenerCore$3(UnityEngine.Vector2,UnityEngine.Vector2,DG.Tweening.Plugins.Options.VectorOptions),"p":[$n[1].Material,$n[1].Vector2,$n[0].Int32,$n[0].Single]},{"a":2,"n":"WaitForCompletion","is":true,"t":8,"pi":[{"n":"t","pt":$n[6].Tween,"ps":0},{"n":"returnCustomYieldInstruction","pt":$n[0].Boolean,"ps":1}],"sn":"WaitForCompletion","rt":$n[1].CustomYieldInstruction,"p":[$n[6].Tween,$n[0].Boolean]},{"a":2,"n":"WaitForElapsedLoops","is":true,"t":8,"pi":[{"n":"t","pt":$n[6].Tween,"ps":0},{"n":"elapsedLoops","pt":$n[0].Int32,"ps":1},{"n":"returnCustomYieldInstruction","pt":$n[0].Boolean,"ps":2}],"sn":"WaitForElapsedLoops","rt":$n[1].CustomYieldInstruction,"p":[$n[6].Tween,$n[0].Int32,$n[0].Boolean]},{"a":2,"n":"WaitForKill","is":true,"t":8,"pi":[{"n":"t","pt":$n[6].Tween,"ps":0},{"n":"returnCustomYieldInstruction","pt":$n[0].Boolean,"ps":1}],"sn":"WaitForKill","rt":$n[1].CustomYieldInstruction,"p":[$n[6].Tween,$n[0].Boolean]},{"a":2,"n":"WaitForPosition","is":true,"t":8,"pi":[{"n":"t","pt":$n[6].Tween,"ps":0},{"n":"position","pt":$n[0].Single,"ps":1},{"n":"returnCustomYieldInstruction","pt":$n[0].Boolean,"ps":2}],"sn":"WaitForPosition","rt":$n[1].CustomYieldInstruction,"p":[$n[6].Tween,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"WaitForRewind","is":true,"t":8,"pi":[{"n":"t","pt":$n[6].Tween,"ps":0},{"n":"returnCustomYieldInstruction","pt":$n[0].Boolean,"ps":1}],"sn":"WaitForRewind","rt":$n[1].CustomYieldInstruction,"p":[$n[6].Tween,$n[0].Boolean]},{"a":2,"n":"WaitForStart","is":true,"t":8,"pi":[{"n":"t","pt":$n[6].Tween,"ps":0},{"n":"returnCustomYieldInstruction","pt":$n[0].Boolean,"ps":1}],"sn":"WaitForStart","rt":$n[1].CustomYieldInstruction,"p":[$n[6].Tween,$n[0].Boolean]}]}; }, $n);
    /*DG.Tweening.DOTweenModuleUnityVersion end.*/

    /*DG.Tweening.DOTweenCYInstruction start.*/
    $m("DG.Tweening.DOTweenCYInstruction", function () { return {"nested":[$n[6].DOTweenCYInstruction.WaitForCompletion,$n[6].DOTweenCYInstruction.WaitForRewind,$n[6].DOTweenCYInstruction.WaitForKill,$n[6].DOTweenCYInstruction.WaitForElapsedLoops,$n[6].DOTweenCYInstruction.WaitForPosition,$n[6].DOTweenCYInstruction.WaitForStart],"att":1048961,"a":2,"s":true}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForCompletion start.*/
    $m("DG.Tweening.DOTweenCYInstruction.WaitForCompletion", function () { return {"td":$n[6].DOTweenCYInstruction,"att":1048578,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[6].Tween],"pi":[{"n":"tween","pt":$n[6].Tween,"ps":0}],"sn":"ctor"},{"ov":true,"a":2,"n":"keepWaiting","t":16,"rt":$n[0].Boolean,"g":{"ov":true,"a":2,"n":"get_keepWaiting","t":8,"rt":$n[0].Boolean,"fg":"keepWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"keepWaiting"},{"a":1,"n":"t","t":4,"rt":$n[6].Tween,"sn":"t","ro":true}]}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction+WaitForCompletion end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForRewind start.*/
    $m("DG.Tweening.DOTweenCYInstruction.WaitForRewind", function () { return {"td":$n[6].DOTweenCYInstruction,"att":1048578,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[6].Tween],"pi":[{"n":"tween","pt":$n[6].Tween,"ps":0}],"sn":"ctor"},{"ov":true,"a":2,"n":"keepWaiting","t":16,"rt":$n[0].Boolean,"g":{"ov":true,"a":2,"n":"get_keepWaiting","t":8,"rt":$n[0].Boolean,"fg":"keepWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"keepWaiting"},{"a":1,"n":"t","t":4,"rt":$n[6].Tween,"sn":"t","ro":true}]}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction+WaitForRewind end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForKill start.*/
    $m("DG.Tweening.DOTweenCYInstruction.WaitForKill", function () { return {"td":$n[6].DOTweenCYInstruction,"att":1048578,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[6].Tween],"pi":[{"n":"tween","pt":$n[6].Tween,"ps":0}],"sn":"ctor"},{"ov":true,"a":2,"n":"keepWaiting","t":16,"rt":$n[0].Boolean,"g":{"ov":true,"a":2,"n":"get_keepWaiting","t":8,"rt":$n[0].Boolean,"fg":"keepWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"keepWaiting"},{"a":1,"n":"t","t":4,"rt":$n[6].Tween,"sn":"t","ro":true}]}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction+WaitForKill end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForElapsedLoops start.*/
    $m("DG.Tweening.DOTweenCYInstruction.WaitForElapsedLoops", function () { return {"td":$n[6].DOTweenCYInstruction,"att":1048578,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[6].Tween,$n[0].Int32],"pi":[{"n":"tween","pt":$n[6].Tween,"ps":0},{"n":"elapsedLoops","pt":$n[0].Int32,"ps":1}],"sn":"ctor"},{"ov":true,"a":2,"n":"keepWaiting","t":16,"rt":$n[0].Boolean,"g":{"ov":true,"a":2,"n":"get_keepWaiting","t":8,"rt":$n[0].Boolean,"fg":"keepWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"keepWaiting"},{"a":1,"n":"elapsedLoops","t":4,"rt":$n[0].Int32,"sn":"elapsedLoops","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"t","t":4,"rt":$n[6].Tween,"sn":"t","ro":true}]}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction+WaitForElapsedLoops end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForPosition start.*/
    $m("DG.Tweening.DOTweenCYInstruction.WaitForPosition", function () { return {"td":$n[6].DOTweenCYInstruction,"att":1048578,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[6].Tween,$n[0].Single],"pi":[{"n":"tween","pt":$n[6].Tween,"ps":0},{"n":"position","pt":$n[0].Single,"ps":1}],"sn":"ctor"},{"ov":true,"a":2,"n":"keepWaiting","t":16,"rt":$n[0].Boolean,"g":{"ov":true,"a":2,"n":"get_keepWaiting","t":8,"rt":$n[0].Boolean,"fg":"keepWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"keepWaiting"},{"a":1,"n":"position","t":4,"rt":$n[0].Single,"sn":"position","ro":true,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"t","t":4,"rt":$n[6].Tween,"sn":"t","ro":true}]}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction+WaitForPosition end.*/

    /*DG.Tweening.DOTweenCYInstruction+WaitForStart start.*/
    $m("DG.Tweening.DOTweenCYInstruction.WaitForStart", function () { return {"td":$n[6].DOTweenCYInstruction,"att":1048578,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[6].Tween],"pi":[{"n":"tween","pt":$n[6].Tween,"ps":0}],"sn":"ctor"},{"ov":true,"a":2,"n":"keepWaiting","t":16,"rt":$n[0].Boolean,"g":{"ov":true,"a":2,"n":"get_keepWaiting","t":8,"rt":$n[0].Boolean,"fg":"keepWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"keepWaiting"},{"a":1,"n":"t","t":4,"rt":$n[6].Tween,"sn":"t","ro":true}]}; }, $n);
    /*DG.Tweening.DOTweenCYInstruction+WaitForStart end.*/

    /*DG.Tweening.DOTweenModuleUtils start.*/
    $m("DG.Tweening.DOTweenModuleUtils", function () { return {"nested":[$n[6].DOTweenModuleUtils.Physics],"att":1048961,"a":2,"s":true,"m":[{"at":[new UnityEngine.Scripting.PreserveAttribute()],"a":2,"n":"Init","is":true,"t":8,"sn":"Init","rt":$n[0].Void},{"at":[new UnityEngine.Scripting.PreserveAttribute()],"a":1,"n":"Preserver","is":true,"t":8,"sn":"Preserver","rt":$n[0].Void},{"a":1,"n":"_initialized","is":true,"t":4,"rt":$n[0].Boolean,"sn":"_initialized","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*DG.Tweening.DOTweenModuleUtils end.*/

    /*DG.Tweening.DOTweenModuleUtils+Physics start.*/
    $m("DG.Tweening.DOTweenModuleUtils.Physics", function () { return {"td":$n[6].DOTweenModuleUtils,"att":1048962,"a":2,"s":true,"m":[{"at":[new UnityEngine.Scripting.PreserveAttribute()],"a":2,"n":"CreateDOTweenPathTween","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].MonoBehaviour,"ps":0},{"n":"tweenRigidbody","pt":$n[0].Boolean,"ps":1},{"n":"isLocal","pt":$n[0].Boolean,"ps":2},{"n":"path","pt":$n[7].Path,"ps":3},{"n":"duration","pt":$n[0].Single,"ps":4},{"n":"pathMode","pt":$n[6].PathMode,"ps":5}],"sn":"CreateDOTweenPathTween","rt":$n[8].TweenerCore$3(UnityEngine.Vector3,DG.Tweening.Plugins.Core.PathCore.Path,DG.Tweening.Plugins.Options.PathOptions),"p":[$n[1].MonoBehaviour,$n[0].Boolean,$n[0].Boolean,$n[7].Path,$n[0].Single,$n[6].PathMode]},{"at":[new UnityEngine.Scripting.PreserveAttribute()],"a":2,"n":"HasRigidbody","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Component,"ps":0}],"sn":"HasRigidbody","rt":$n[0].Boolean,"p":[$n[1].Component],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"HasRigidbody2D","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Component,"ps":0}],"sn":"HasRigidbody2D","rt":$n[0].Boolean,"p":[$n[1].Component],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"SetOrientationOnPath","is":true,"t":8,"pi":[{"n":"options","pt":$n[10].PathOptions,"ps":0},{"n":"t","pt":$n[6].Tween,"ps":1},{"n":"newRot","pt":$n[1].Quaternion,"ps":2},{"n":"trans","pt":$n[1].Transform,"ps":3}],"sn":"SetOrientationOnPath","rt":$n[0].Void,"p":[$n[10].PathOptions,$n[6].Tween,$n[1].Quaternion,$n[1].Transform]}]}; }, $n);
    /*DG.Tweening.DOTweenModuleUtils+Physics end.*/

    /*DG.Tweening.DOTweenAnimation start.*/
    $m("DG.Tweening.DOTweenAnimation", function () { return {"nested":[$n[6].DOTweenAnimation.AnimationType,$n[6].DOTweenAnimation.TargetType],"att":1048577,"a":2,"at":[new UnityEngine.AddComponentMenu.ctor("DOTween/DOTween Animation")],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"CreateEditorPreview","t":8,"sn":"CreateEditorPreview","rt":$n[6].Tween},{"a":2,"n":"CreateTween","t":8,"pi":[{"n":"regenerateIfExists","dv":false,"o":true,"pt":$n[0].Boolean,"ps":0},{"n":"andPlay","dv":true,"o":true,"pt":$n[0].Boolean,"ps":1}],"sn":"CreateTween","rt":$n[0].Void,"p":[$n[0].Boolean,$n[0].Boolean]},{"ov":true,"a":2,"n":"DOComplete","t":8,"sn":"DOComplete","rt":$n[0].Void},{"ov":true,"a":2,"n":"DOKill","t":8,"sn":"DOKill","rt":$n[0].Void},{"a":2,"n":"DOKillAllById","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"DOKillAllById","rt":$n[0].Void,"p":[$n[0].String]},{"a":2,"n":"DOKillById","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"DOKillById","rt":$n[0].Void,"p":[$n[0].String]},{"ov":true,"a":2,"n":"DOPause","t":8,"sn":"DOPause","rt":$n[0].Void},{"a":2,"n":"DOPauseAllById","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"DOPauseAllById","rt":$n[0].Void,"p":[$n[0].String]},{"ov":true,"a":2,"n":"DOPlay","t":8,"sn":"DOPlay","rt":$n[0].Void},{"a":2,"n":"DOPlayAllById","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"DOPlayAllById","rt":$n[0].Void,"p":[$n[0].String]},{"ov":true,"a":2,"n":"DOPlayBackwards","t":8,"sn":"DOPlayBackwards","rt":$n[0].Void},{"a":2,"n":"DOPlayBackwardsAllById","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"DOPlayBackwardsAllById","rt":$n[0].Void,"p":[$n[0].String]},{"a":2,"n":"DOPlayBackwardsById","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"DOPlayBackwardsById","rt":$n[0].Void,"p":[$n[0].String]},{"a":2,"n":"DOPlayById","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"DOPlayById","rt":$n[0].Void,"p":[$n[0].String]},{"ov":true,"a":2,"n":"DOPlayForward","t":8,"sn":"DOPlayForward","rt":$n[0].Void},{"a":2,"n":"DOPlayForwardAllById","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"DOPlayForwardAllById","rt":$n[0].Void,"p":[$n[0].String]},{"a":2,"n":"DOPlayForwardById","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"DOPlayForwardById","rt":$n[0].Void,"p":[$n[0].String]},{"a":2,"n":"DOPlayNext","t":8,"sn":"DOPlayNext","rt":$n[0].Void},{"ov":true,"a":2,"n":"DORestart","t":8,"sn":"DORestart","rt":$n[0].Void},{"ov":true,"a":2,"n":"DORestart","t":8,"pi":[{"n":"fromHere","pt":$n[0].Boolean,"ps":0}],"sn":"DORestart$1","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"DORestartAllById","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"DORestartAllById","rt":$n[0].Void,"p":[$n[0].String]},{"a":2,"n":"DORestartById","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"DORestartById","rt":$n[0].Void,"p":[$n[0].String]},{"ov":true,"a":2,"n":"DORewind","t":8,"sn":"DORewind","rt":$n[0].Void},{"a":2,"n":"DORewindAllById","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"DORewindAllById","rt":$n[0].Void,"p":[$n[0].String]},{"a":2,"n":"DORewindAndPlayNext","t":8,"sn":"DORewindAndPlayNext","rt":$n[0].Void},{"ov":true,"a":2,"n":"DOTogglePause","t":8,"sn":"DOTogglePause","rt":$n[0].Void},{"a":1,"n":"Dispatch_OnReset","is":true,"t":8,"pi":[{"n":"anim","pt":$n[6].DOTweenAnimation,"ps":0}],"sn":"Dispatch_OnReset","rt":$n[0].Void,"p":[$n[6].DOTweenAnimation]},{"a":1,"n":"GetTweenGO","t":8,"sn":"GetTweenGO","rt":$n[1].GameObject},{"a":1,"n":"GetTweenTarget","t":8,"sn":"GetTweenTarget","rt":$n[1].GameObject},{"a":2,"n":"GetTweens","t":8,"sn":"GetTweens","rt":$n[2].List$1(DG.Tweening.Tween)},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":1,"n":"ReEvaluateRelativeTween","t":8,"sn":"ReEvaluateRelativeTween","rt":$n[0].Void},{"a":2,"n":"RecreateTween","t":8,"sn":"RecreateTween","rt":$n[0].Void},{"a":2,"n":"RecreateTweenAndPlay","t":8,"sn":"RecreateTweenAndPlay","rt":$n[0].Void},{"a":1,"n":"Reset","t":8,"sn":"Reset","rt":$n[0].Void},{"a":2,"n":"RewindThenRecreateTween","t":8,"sn":"RewindThenRecreateTween","rt":$n[0].Void},{"a":2,"n":"RewindThenRecreateTweenAndPlay","t":8,"sn":"RewindThenRecreateTweenAndPlay","rt":$n[0].Void},{"a":2,"n":"SetAnimationTarget","t":8,"pi":[{"n":"tweenTarget","pt":$n[1].Component,"ps":0},{"n":"useTweenTargetGameObjectForGroupOperations","dv":true,"o":true,"pt":$n[0].Boolean,"ps":1}],"sn":"SetAnimationTarget","rt":$n[0].Void,"p":[$n[1].Component,$n[0].Boolean]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":2,"n":"TypeToDOTargetType","is":true,"t":8,"pi":[{"n":"t","pt":$n[0].Type,"ps":0}],"sn":"TypeToDOTargetType","rt":$n[6].DOTweenAnimation.TargetType,"p":[$n[0].Type],"box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":1,"n":"_playCount","t":4,"rt":$n[0].Int32,"sn":"_playCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_tweenAutoGenerationCalled","t":4,"rt":$n[0].Boolean,"sn":"_tweenAutoGenerationCalled","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"animationType","t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"animationType","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"autoGenerate","t":4,"rt":$n[0].Boolean,"sn":"autoGenerate","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"autoKill","t":4,"rt":$n[0].Boolean,"sn":"autoKill","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"autoPlay","t":4,"rt":$n[0].Boolean,"sn":"autoPlay","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"delay","t":4,"rt":$n[0].Single,"sn":"delay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"duration","t":4,"rt":$n[0].Single,"sn":"duration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"easeCurve","t":4,"rt":pc.AnimationCurve,"sn":"easeCurve"},{"a":2,"n":"easeType","t":4,"rt":$n[6].Ease,"sn":"easeType","box":function ($v) { return Bridge.box($v, DG.Tweening.Ease, System.Enum.toStringFn(DG.Tweening.Ease));}},{"a":2,"n":"endValueColor","t":4,"rt":$n[1].Color,"sn":"endValueColor"},{"a":2,"n":"endValueFloat","t":4,"rt":$n[0].Single,"sn":"endValueFloat","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"endValueRect","t":4,"rt":$n[1].Rect,"sn":"endValueRect"},{"a":2,"n":"endValueString","t":4,"rt":$n[0].String,"sn":"endValueString"},{"a":2,"n":"endValueTransform","t":4,"rt":$n[1].Transform,"sn":"endValueTransform"},{"a":2,"n":"endValueV2","t":4,"rt":$n[1].Vector2,"sn":"endValueV2"},{"a":2,"n":"endValueV3","t":4,"rt":$n[1].Vector3,"sn":"endValueV3"},{"a":2,"n":"forcedTargetType","t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"forcedTargetType","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"id","t":4,"rt":$n[0].String,"sn":"id"},{"a":2,"n":"isActive","t":4,"rt":$n[0].Boolean,"sn":"isActive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"isFrom","t":4,"rt":$n[0].Boolean,"sn":"isFrom","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"isIndependentUpdate","t":4,"rt":$n[0].Boolean,"sn":"isIndependentUpdate","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"isRelative","t":4,"rt":$n[0].Boolean,"sn":"isRelative","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"isValid","t":4,"rt":$n[0].Boolean,"sn":"isValid","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"loopType","t":4,"rt":$n[6].LoopType,"sn":"loopType","box":function ($v) { return Bridge.box($v, DG.Tweening.LoopType, System.Enum.toStringFn(DG.Tweening.LoopType));}},{"a":2,"n":"loops","t":4,"rt":$n[0].Int32,"sn":"loops","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"optionalBool0","t":4,"rt":$n[0].Boolean,"sn":"optionalBool0","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"optionalBool1","t":4,"rt":$n[0].Boolean,"sn":"optionalBool1","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"optionalFloat0","t":4,"rt":$n[0].Single,"sn":"optionalFloat0","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"optionalInt0","t":4,"rt":$n[0].Int32,"sn":"optionalInt0","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"optionalRotationMode","t":4,"rt":$n[6].RotateMode,"sn":"optionalRotationMode","box":function ($v) { return Bridge.box($v, DG.Tweening.RotateMode, System.Enum.toStringFn(DG.Tweening.RotateMode));}},{"a":2,"n":"optionalScrambleMode","t":4,"rt":$n[6].ScrambleMode,"sn":"optionalScrambleMode","box":function ($v) { return Bridge.box($v, DG.Tweening.ScrambleMode, System.Enum.toStringFn(DG.Tweening.ScrambleMode));}},{"a":2,"n":"optionalShakeRandomnessMode","t":4,"rt":$n[6].ShakeRandomnessMode,"sn":"optionalShakeRandomnessMode","box":function ($v) { return Bridge.box($v, DG.Tweening.ShakeRandomnessMode, System.Enum.toStringFn(DG.Tweening.ShakeRandomnessMode));}},{"a":2,"n":"optionalString","t":4,"rt":$n[0].String,"sn":"optionalString"},{"a":2,"n":"target","t":4,"rt":$n[1].Component,"sn":"target"},{"a":2,"n":"targetGO","t":4,"rt":$n[1].GameObject,"sn":"targetGO"},{"a":2,"n":"targetIsSelf","t":4,"rt":$n[0].Boolean,"sn":"targetIsSelf","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"targetType","t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"targetType","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"tweenTargetIsTargetGO","t":4,"rt":$n[0].Boolean,"sn":"tweenTargetIsTargetGO","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"useTargetAsV3","t":4,"rt":$n[0].Boolean,"sn":"useTargetAsV3","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"OnReset","is":true,"t":2,"ad":{"a":2,"n":"add_OnReset","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"addOnReset","rt":$n[0].Void,"p":[Function]},"r":{"a":2,"n":"remove_OnReset","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"removeOnReset","rt":$n[0].Void,"p":[Function]}}]}; }, $n);
    /*DG.Tweening.DOTweenAnimation end.*/

    /*DG.Tweening.DOTweenAnimation+AnimationType start.*/
    $m("DG.Tweening.DOTweenAnimation.AnimationType", function () { return {"td":$n[6].DOTweenAnimation,"att":258,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"CameraAspect","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"CameraAspect","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"CameraBackgroundColor","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"CameraBackgroundColor","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"CameraFieldOfView","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"CameraFieldOfView","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"CameraOrthoSize","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"CameraOrthoSize","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"CameraPixelRect","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"CameraPixelRect","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"CameraRect","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"CameraRect","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"Color","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"Color","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"Fade","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"Fade","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"LocalMove","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"LocalMove","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"LocalRotate","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"LocalRotate","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"Move","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"Move","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"None","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"None","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"PunchPosition","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"PunchPosition","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"PunchRotation","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"PunchRotation","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"PunchScale","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"PunchScale","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"Rotate","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"Rotate","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"Scale","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"Scale","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"ShakePosition","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"ShakePosition","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"ShakeRotation","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"ShakeRotation","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"ShakeScale","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"ShakeScale","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"Text","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"Text","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}},{"a":2,"n":"UIWidthHeight","is":true,"t":4,"rt":$n[6].DOTweenAnimation.AnimationType,"sn":"UIWidthHeight","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.AnimationType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.AnimationType));}}]}; }, $n);
    /*DG.Tweening.DOTweenAnimation+AnimationType end.*/

    /*DG.Tweening.DOTweenAnimation+TargetType start.*/
    $m("DG.Tweening.DOTweenAnimation.TargetType", function () { return {"td":$n[6].DOTweenAnimation,"att":258,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Camera","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Camera","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"CanvasGroup","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"CanvasGroup","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Image","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Image","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Light","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Light","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"RectTransform","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"RectTransform","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Renderer","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Renderer","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Rigidbody","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Rigidbody","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Rigidbody2D","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Rigidbody2D","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"SpriteRenderer","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"SpriteRenderer","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Text","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Text","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"TextMeshPro","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"TextMeshPro","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"TextMeshProUGUI","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"TextMeshProUGUI","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Transform","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Transform","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"Unset","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"Unset","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"tk2dBaseSprite","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"tk2dBaseSprite","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}},{"a":2,"n":"tk2dTextMesh","is":true,"t":4,"rt":$n[6].DOTweenAnimation.TargetType,"sn":"tk2dTextMesh","box":function ($v) { return Bridge.box($v, DG.Tweening.DOTweenAnimation.TargetType, System.Enum.toStringFn(DG.Tweening.DOTweenAnimation.TargetType));}}]}; }, $n);
    /*DG.Tweening.DOTweenAnimation+TargetType end.*/

    /*DG.Tweening.DOTweenAnimationExtensions start.*/
    $m("DG.Tweening.DOTweenAnimationExtensions", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"IsSameOrSubclassOf","is":true,"t":8,"pi":[{"n":"t","pt":$n[1].Component,"ps":0}],"tpc":1,"tprm":["T"],"sn":"IsSameOrSubclassOf","rt":$n[0].Boolean,"p":[$n[1].Component],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*DG.Tweening.DOTweenAnimationExtensions end.*/

    /*DG.Tweening.DOTweenProShortcuts start.*/
    $m("DG.Tweening.DOTweenProShortcuts", function () { return {"att":385,"a":2,"s":true,"m":[{"n":".cctor","t":1,"sn":"ctor","sm":true},{"a":2,"n":"DOSpiral","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Transform,"ps":0},{"n":"duration","pt":$n[0].Single,"ps":1},{"n":"axis","dv":null,"o":true,"pt":$n[0].Nullable$1(UnityEngine.Vector3),"ps":2},{"n":"mode","dv":0,"o":true,"pt":$n[6].SpiralMode,"ps":3},{"n":"speed","dv":1.0,"o":true,"pt":$n[0].Single,"ps":4},{"n":"frequency","dv":10.0,"o":true,"pt":$n[0].Single,"ps":5},{"n":"depth","dv":0.0,"o":true,"pt":$n[0].Single,"ps":6},{"n":"snapping","dv":false,"o":true,"pt":$n[0].Boolean,"ps":7}],"sn":"DOSpiral","rt":$n[6].Tweener,"p":[$n[1].Transform,$n[0].Single,$n[0].Nullable$1(UnityEngine.Vector3),$n[6].SpiralMode,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Boolean]}]}; }, $n);
    /*DG.Tweening.DOTweenProShortcuts end.*/

    }});
