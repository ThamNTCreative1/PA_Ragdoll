if ( TRACE ) { TRACE( JSON.parse( '["LunaController#init","LunaController#Awake","LunaController#Start","LunaController#ApplyCharacter","LunaController#ClickCTA","LunaController#EndGame","MelonAd.Acid#init","MelonAd.Acid#OnTriggerEnter2D","MelonAd.Acid#OnTriggerExit2D","MelonAd.Acid#Update","MelonAd.Acid#ResetState","MelonAd.AudioManager#init","MelonAd.AudioManager#Awake","MelonAd.AudioManager#Play","MelonAd.AudioManager#PlayOverlap","MelonAd.AudioManager#PlayIfIdle","MelonAd.AudioManager#IsPlaying","MelonAd.AudioManager#Stop","MelonAd.BombModel.Segment#init","MelonAd.BombModelGraphic#Rim","MelonAd.BombModelGraphic#init","MelonAd.BombModelGraphic#Bind","MelonAd.BombModelGraphic#Add","MelonAd.BombModelGraphic#SetTurn","MelonAd.BombModelGraphic#OnPopulateMesh","MelonAd.BombModelGraphic.Triangle#getDefaultValue","MelonAd.BombModelGraphic.Triangle#Depth#get","MelonAd.BombModelGraphic.Triangle#init","MelonAd.BombModelGraphic.Triangle#ctor","MelonAd.BombModelGraphic.Triangle#getHashCode","MelonAd.BombModelGraphic.Triangle#equals","MelonAd.BombModelGraphic.Triangle#$clone","MelonAd.Bullet#init","MelonAd.Bullet#Launch","MelonAd.Bullet#Update","MelonAd.Bullet#OnCollisionEnter2D","MelonAd.CharacterSelector#Current#get","MelonAd.CharacterSelector#Apply","MelonAd.ControlWhalePLA#init","MelonAd.ControlWhalePLA#Roll","MelonAd.ControlWhalePLA#Stick","MelonAd.ControlWhalePLA#BackOut","MelonAd.ControlWhalePLA#Dir","MelonAd.ControlWhalePLA#Rot","MelonAd.ControlWhalePLA#NewRect","MelonAd.ControlWhalePLA#NewImage","MelonAd.ControlWhalePLA#SetAlpha","MelonAd.ControlWhalePLA#SetAlphaTree","MelonAd.ControlWhalePLA#init","MelonAd.ControlWhalePLA#Awake","MelonAd.ControlWhalePLA#Start","MelonAd.ControlWhalePLA#Update","MelonAd.ControlWhalePLA#LayoutWater","MelonAd.ControlWhalePLA#ScreenToUi","MelonAd.ControlWhalePLA#HandleInput","MelonAd.ControlWhalePLA#BuildWhale","MelonAd.ControlWhalePLA#UpdateWhale","MelonAd.ControlWhalePLA#RenderWhale","MelonAd.ControlWhalePLA#PointAt","MelonAd.ControlWhalePLA#BuildSkins","MelonAd.ControlWhalePLA#NewChar","MelonAd.ControlWhalePLA#SpawnInitial","MelonAd.ControlWhalePLA#SpawnOffscreen","MelonAd.ControlWhalePLA#UpdateChars","MelonAd.ControlWhalePLA#UpdateAlive","MelonAd.ControlWhalePLA#PoseAlive","MelonAd.ControlWhalePLA#RV","MelonAd.ControlWhalePLA#Pose","MelonAd.ControlWhalePLA#RenderChar","MelonAd.ControlWhalePLA#TryHit","MelonAd.ControlWhalePLA#Kill","MelonAd.ControlWhalePLA#UpdateDead","MelonAd.ControlWhalePLA#BuildDecor","MelonAd.ControlWhalePLA#UpdateFish","MelonAd.ControlWhalePLA#UpdateWeeds","MelonAd.ControlWhalePLA#UpdateAmbient","MelonAd.ControlWhalePLA#UpdateCamera","MelonAd.ControlWhalePLA#UpdateTutorial","MelonAd.ControlWhalePLA#RefreshHud","MelonAd.ControlWhalePLA#UpdateHud","MelonAd.ControlWhalePLA#ApplyHudAlpha","MelonAd.ControlWhalePLA#ShowUpgrade","MelonAd.ControlWhalePLA#UpdateUpgrade","MelonAd.ControlWhalePLA#Splash","MelonAd.ControlWhalePLA#Bubble","MelonAd.ControlWhalePLA#Blood","MelonAd.ControlWhalePLA#NewParticle","MelonAd.ControlWhalePLA#SpawnParticle","MelonAd.ControlWhalePLA#UpdateParticles","MelonAd.ControlWhalePLA#PlaySfx","MelonAd.ControlWhalePLA.Char#init","MelonAd.ControlWhalePLA.Fish#init","MelonAd.ControlWhalePLA.Particle#init","MelonAd.ControlWhalePLA.Skin#init","MelonAd.CtaOverlay#Awake","MelonAd.CtaOverlay#Show","MelonAd.CtaOverlay#Hide","MelonAd.CtaOverlay#OnClick","MelonAd.ExplosiveTapPLA#init","MelonAd.ExplosiveTapPLA#SetAlpha","MelonAd.ExplosiveTapPLA#init","MelonAd.ExplosiveTapPLA#Awake","MelonAd.ExplosiveTapPLA#Start","MelonAd.ExplosiveTapPLA#EndTimer","MelonAd.ExplosiveTapPLA#Update","MelonAd.ExplosiveTapPLA#CanTap","MelonAd.ExplosiveTapPLA#OnSlot","MelonAd.ExplosiveTapPLA#AliveTargets","MelonAd.ExplosiveTapPLA#CtaAfter","MelonAd.ExplosiveTapPLA#ThrowBomb","MelonAd.ExplosiveTapPLA#Explode","MelonAd.ExplosiveTapPLA#Kill","MelonAd.ExplosiveTapPLA#AddDecal","MelonAd.ExplosiveTapPLA#NextWave","MelonAd.ExplosiveTapPLA#SpawnWave","MelonAd.ExplosiveTapPLA#CreateMonster","MelonAd.ExplosiveTapPLA#PlaceMonster","MelonAd.ExplosiveTapPLA#LaneX","MelonAd.ExplosiveTapPLA#SetGroupRot","MelonAd.ExplosiveTapPLA#FloorTop","MelonAd.ExplosiveTapPLA#UpdateMonsters","MelonAd.ExplosiveTapPLA#NewParticle","MelonAd.ExplosiveTapPLA#Spawn","MelonAd.ExplosiveTapPLA#UpdateParticles","MelonAd.ExplosiveTapPLA#UpdateShake","MelonAd.ExplosiveTapPLA#HandTutorial","MelonAd.ExplosiveTapPLA#SlotPoint","MelonAd.ExplosiveTapPLA#HandAnim","MelonAd.ExplosiveTapPLA#HideHand","MelonAd.ExplosiveTapPLA#SetHandScale","MelonAd.ExplosiveTapPLA#SetHandAlpha","MelonAd.ExplosiveTapPLA#Select","MelonAd.ExplosiveTapPLA#Pop","MelonAd.ExplosiveTapPLA#CanvasSize","MelonAd.ExplosiveTapPLA#ApplyLayout","MelonAd.ExplosiveTapPLA#ApplySafeArea","MelonAd.ExplosiveTapPLA#FitBackground","MelonAd.ExplosiveTapPLA#FinishGame","MelonAd.ExplosiveTapPLA#PlaySfx","MelonAd.ExplosiveTapPLA.Monster#init","MelonAd.ExplosiveTapPLA.Particle#init","MelonAd.ExplosiveTapPLA.RigPart#init","MelonAd.FlameParticle#init","MelonAd.FlameParticle#Launch","MelonAd.FlameParticle#Update","MelonAd.FlameParticle#Apply","MelonAd.FlameThrower#init","MelonAd.FlameThrower#Start","MelonAd.FlameThrower#Update","MelonAd.FlameThrower#Emit","MelonAd.FlameThrower#ResetState","MelonAd.FxManager#SetAlpha","MelonAd.FxManager#RandOffset","MelonAd.FxManager#init","MelonAd.FxManager#Awake","MelonAd.FxManager#Create","MelonAd.FxManager#Take","MelonAd.FxManager#BurnPuff","MelonAd.FxManager#Debris","MelonAd.FxManager#Blood","MelonAd.FxManager#Bubble","MelonAd.FxManager#ClearAll","MelonAd.FxManager#Update","MelonAd.GameConfig#init","MelonAd.GameConfig#Awake","MelonAd.GameManager#IsDragging#get","MelonAd.GameManager#init","MelonAd.GameManager#Awake","MelonAd.GameManager#Start","MelonAd.GameManager#TutorialOn","MelonAd.GameManager#BeginRound","MelonAd.GameManager#WorldScale","MelonAd.GameManager#Update","MelonAd.GameManager#FixedUpdate","MelonAd.GameManager#ScreenToWorld","MelonAd.GameManager#OnPointerDown","MelonAd.GameManager#StartDrag","MelonAd.GameManager#RemovePin","MelonAd.GameManager#UpdateTutorial","MelonAd.GameManager#SetDragFingerAlpha","MelonAd.GameManager#HideFingers","MelonAd.GameManager#OnManDied","MelonAd.GameManager#ShowFailLater","MelonAd.GameManager#OnFailButton","MelonAd.GameManager#OnExitReached","MelonAd.GameManager#ConfirmWin","MelonAd.GameManager#DoWin","MelonAd.GameManager#ShowWinLater","MelonAd.GameManager#OnTimeUp","MelonAd.GameManager#ZoomToExit","MelonAd.Grabbable#CanGrab","MelonAd.LevelRefs#init","MelonAd.LevelRefs#Init","MelonAd.LevelRefs#Capture","MelonAd.LevelRefs#ResetLevel","MelonAd.LevelRefs.TState#init","MelonAd.LunaBridge#GameEnded","MelonAd.LunaBridge#InstallFullGame","MelonAd.LunaBridge#Event","MelonAd.MonsterPit#WaveArms","MelonAd.MonsterPit#Grab","MelonAd.MonsterPit#Hide","MelonAd.MonsterPit#init","MelonAd.MonsterPit#Awake","MelonAd.MonsterPit#Update","MelonAd.MonsterPit#Eat","MelonAd.MonsterPit#Closest","MelonAd.MonsterPit#Mouth","MelonAd.MonsterPit#EatRoutine","MelonAd.MonsterPit#Pull","MelonAd.MonsterPit#ResetState","MelonAd.MonsterPit.Mon#init","MelonAd.Pin#init","MelonAd.Pin#Remove","MelonAd.Pin#Fly","MelonAd.Pin#ResetState","MelonAd.PressToAimPLA#init","MelonAd.PressToAimPLA#Rot","MelonAd.PressToAimPLA#Dir","MelonAd.PressToAimPLA#LerpHold","MelonAd.PressToAimPLA#RayBox","MelonAd.PressToAimPLA#SetAlpha","MelonAd.PressToAimPLA#init","MelonAd.PressToAimPLA#Awake","MelonAd.PressToAimPLA#Start","MelonAd.PressToAimPLA#EndTimer","MelonAd.PressToAimPLA#Update","MelonAd.PressToAimPLA#PointerY","MelonAd.PressToAimPLA#HandleInput","MelonAd.PressToAimPLA#BuildScene","MelonAd.PressToAimPLA#BuildBody","MelonAd.PressToAimPLA#AddPart","MelonAd.PressToAimPLA#NewWeapon","MelonAd.PressToAimPLA#BuildHud","MelonAd.PressToAimPLA#ApplyLayout","MelonAd.PressToAimPLA#HandBase","MelonAd.PressToAimPLA#UpdateBodies","MelonAd.PressToAimPLA#UpdateBody","MelonAd.PressToAimPLA#HipJoint","MelonAd.PressToAimPLA#Shoulder","MelonAd.PressToAimPLA#ShoulderUpright","MelonAd.PressToAimPLA#ApplyPose","MelonAd.PressToAimPLA#SetJoint","MelonAd.PressToAimPLA#FreeArm","MelonAd.PressToAimPLA#SolveArm","MelonAd.PressToAimPLA#ReadyHold","MelonAd.PressToAimPLA#SetHold","MelonAd.PressToAimPLA#CurrentHold","MelonAd.PressToAimPLA#PlaceHeld","MelonAd.PressToAimPLA#Attach","MelonAd.PressToAimPLA#DetachWeapon","MelonAd.PressToAimPLA#ToBody","MelonAd.PressToAimPLA#P","MelonAd.PressToAimPLA#ToStage","MelonAd.PressToAimPLA#StageRect","MelonAd.PressToAimPLA#Muzzle","MelonAd.PressToAimPLA#AimDir","MelonAd.PressToAimPLA#AimAtApple","MelonAd.PressToAimPLA#HeadTop","MelonAd.PressToAimPLA#ApplePos","MelonAd.PressToAimPLA#UpdateApple","MelonAd.PressToAimPLA#SmashApple","MelonAd.PressToAimPLA#NewApple","MelonAd.PressToAimPLA#UpdateAimLine","MelonAd.PressToAimPLA#Fire","MelonAd.PressToAimPLA#MuzzleFlash","MelonAd.PressToAimPLA#UpdateShots","MelonAd.PressToAimPLA#Resolve","MelonAd.PressToAimPLA#StickAxe","MelonAd.PressToAimPLA#AfterShot","MelonAd.PressToAimPLA#BeginMove","MelonAd.PressToAimPLA#StepMove","MelonAd.PressToAimPLA#LockerHold","MelonAd.PressToAimPLA#PickAxe","MelonAd.PressToAimPLA#PickRocket","MelonAd.PressToAimPLA#ThrowAxe","MelonAd.PressToAimPLA#Raycast","MelonAd.PressToAimPLA#Damage","MelonAd.PressToAimPLA#ToBone","MelonAd.PressToAimPLA#AddDecal","MelonAd.PressToAimPLA#Sparks","MelonAd.PressToAimPLA#Blast","MelonAd.PressToAimPLA#Fling","MelonAd.PressToAimPLA#Gib","MelonAd.PressToAimPLA#AddLoose","MelonAd.PressToAimPLA#AddLoose$1","MelonAd.PressToAimPLA#UpdateLooses","MelonAd.PressToAimPLA#UpdateTutorial","MelonAd.PressToAimPLA#SetTutorialActive","MelonAd.PressToAimPLA#HideTutorial","MelonAd.PressToAimPLA#RefreshHud","MelonAd.PressToAimPLA#ShowEndcard","MelonAd.PressToAimPLA#PopIn","MelonAd.PressToAimPLA#NewParticle","MelonAd.PressToAimPLA#Spawn","MelonAd.PressToAimPLA#UpdateParticles","MelonAd.PressToAimPLA#UpdateShake","MelonAd.PressToAimPLA#NewRect","MelonAd.PressToAimPLA#PlayRandom","MelonAd.PressToAimPLA#PlaySfx","MelonAd.PressToAimPLA.Body#init","MelonAd.PressToAimPLA.Hit#getDefaultValue","MelonAd.PressToAimPLA.Hit#init","MelonAd.PressToAimPLA.Hit#ctor","MelonAd.PressToAimPLA.Hit#getHashCode","MelonAd.PressToAimPLA.Hit#equals","MelonAd.PressToAimPLA.Hit#$clone","MelonAd.PressToAimPLA.Hold#getDefaultValue","MelonAd.PressToAimPLA.Hold#init","MelonAd.PressToAimPLA.Hold#ctor","MelonAd.PressToAimPLA.Hold#getHashCode","MelonAd.PressToAimPLA.Hold#equals","MelonAd.PressToAimPLA.Hold#$clone","MelonAd.PressToAimPLA.Loose#init","MelonAd.PressToAimPLA.Particle#init","MelonAd.PressToAimPLA.Shot#init","MelonAd.PressToAimPLA.Weapon#init","MelonAd.PulseScale#init","MelonAd.PulseScale#Update","MelonAd.Ragdoll#IsGround","MelonAd.Ragdoll#init","MelonAd.Ragdoll#FixedUpdate","MelonAd.Ragdoll#IsFoot","MelonAd.Ragdoll#OnPartCollisionExit","MelonAd.Ragdoll#Grounded","MelonAd.Ragdoll#InExit","MelonAd.Ragdoll#OnPartTriggerExit","MelonAd.Ragdoll#Update","MelonAd.Ragdoll#OnPartCollision","MelonAd.Ragdoll#Blocked","MelonAd.Ragdoll#OnPartTrigger","MelonAd.Ragdoll#Burn","MelonAd.Ragdoll#Melt","MelonAd.Ragdoll#Eaten","MelonAd.Ragdoll#Shot","MelonAd.Ragdoll#StartHole","MelonAd.Ragdoll#Die","MelonAd.Ragdoll#ResetState","MelonAd.RagdollPart#ShowBurnt","MelonAd.RagdollPart#ShowSkeleton","MelonAd.RagdollPart#OnCollisionEnter2D","MelonAd.RagdollPart#OnCollisionExit2D","MelonAd.RagdollPart#OnTriggerEnter2D","MelonAd.RagdollPart#OnTriggerExit2D","MelonAd.Rifle#init","MelonAd.Rifle#Start","MelonAd.Rifle#OnPinRemoved","MelonAd.Rifle#Update","MelonAd.Rifle#Shoot","MelonAd.Rifle#UpdateFlash","MelonAd.Rifle#Fall","MelonAd.Rifle#ResetState","MelonAd.Spike#Break","MelonAd.Spike#OnCollisionEnter2D","MelonAd.Spike#ResetState","MelonAd.StormFx#init","MelonAd.StormFx#Respawn","MelonAd.StormFx#Scale#get","MelonAd.StormFx#init","MelonAd.StormFx#Awake","MelonAd.StormFx#Start","MelonAd.StormFx#CamRect","MelonAd.StormFx#Begin","MelonAd.StormFx#Stop","MelonAd.StormFx#Update","MelonAd.StormFx#LateFlash","MelonAd.StormFx#InitRain","MelonAd.StormFx#UpdateRain","MelonAd.StormFx#Strike","MelonAd.StormFx#CreateBolt","MelonAd.StormFx#Build","MelonAd.StormFx#SetSegment","MelonAd.StormFx#Place","MelonAd.StormFx#Play","MelonAd.StormFx#Flash","MelonAd.StormFx#FlashRoutine","MelonAd.StormFx#SetFlash","MelonAd.StormFx#CreateSprite","MelonAd.StormFx.Bolt#init","MelonAd.UIController#Wiggle","MelonAd.UIController#IntroActive#get","MelonAd.UIController#init","MelonAd.UIController#Awake","MelonAd.UIController#DismissIntro","MelonAd.UIController#TickIntro","MelonAd.UIController#ApplyIntro","MelonAd.UIController#OnRetryClicked","MelonAd.UIController#OnNextClicked","MelonAd.UIController#ShowHint","MelonAd.UIController#ShowFail","MelonAd.UIController#HideFail","MelonAd.UIController#ShowWin","MelonAd.UIController#HideWin","MelonAd.UIController#Update","MelonAd.UIController#AnimateHead","MelonAd.UIController.Popup#Valid#get","MelonAd.UIController.Popup#init","MelonAd.UIController.Popup#Init","MelonAd.UIController.Popup#Show","MelonAd.UIController.Popup#Hide","MelonAd.UIController.Popup#Tick","MelonAd.UIController.Popup#Apply","MelonAd.UIController.Popup#AnimateButton","MelonAd.WeaponInventoryPLA#SetRect","MelonAd.WeaponInventoryPLA#Place","MelonAd.WeaponInventoryPLA#init","MelonAd.WeaponInventoryPLA#Awake","MelonAd.WeaponInventoryPLA#BindSlot","MelonAd.WeaponInventoryPLA#OnSlot","MelonAd.WeaponInventoryPLA#Select","MelonAd.WeaponInventoryPLA#ShowTab","MelonAd.WeaponInventoryPLA#ApplyTab","MelonAd.WeaponInventoryPLA#StyleTab","MelonAd.WeaponInventoryPLA#PlaySfx","MelonAd.WeaponInventoryPLA#Pop","MelonAd.WeaponInventoryPLA#Start","MelonAd.WeaponInventoryPLA#EndTimer","MelonAd.WeaponInventoryPLA#Update","MelonAd.WeaponInventoryPLA#LateUpdate","MelonAd.WeaponInventoryPLA#ApplySafeArea","MelonAd.WeaponInventoryPLA#CreateSafeRoot","MelonAd.WeaponInventoryPLA#ApplyLayout","MelonAd.WeaponInventoryPLA#RefreshGridNow","MelonAd.WeaponInventoryPLA#LayoutGrid","MelonAd.WeaponInventoryPLA#LayoutPage","MelonAd.WeaponInventoryPLA#FitBackground","MelonAd.WeaponInventoryPLA#ScrollHint","MelonAd.WeaponInventoryPLA#Anim","MelonAd.WeaponInventoryPLA#SetHandScale","MelonAd.WeaponInventoryPLA#SetContentY","MelonAd.WeaponInventoryPLA#SetHandAlpha","MelonAd.WeaponInventoryPLA#OnStart","MelonAd.WeaponInventoryPLA#ShowEndcard","MelonAd.WeaponInventoryPLA#OnPlay","MelonAd.WeaponInventoryPLA#OpenStore"]' ) ); }
/**
 * @version 1.0.9841.18311
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*LunaController start.*/
    /**
     * Luna Playground entry point. ONE character field (0-5) drives Level_0/ManRoot/CharacterSelector.
     Edit mode: changing Character swaps the character in the scene immediately.
     Runtime: applied in Awake, before GameManager.Start initialises the level (no clones, no double spawn).
     *
     * @public
     * @class LunaController
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("LunaController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            BGTexture: null,
            UseTime: false,
            TimePlay: 0,
            Character: 0,
            characterSelector: null,
            BGImage: null,
            CTA: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LunaController#init", this ); }

                this.TimePlay = 30.0;
                this.Character = 0;
                this.CTA = new (System.Collections.Generic.List$1(UnityEngine.UI.Button)).ctor();
            }
        },
        methods: {
            /*LunaController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "LunaController#Awake", this ); }

                this.ApplyCharacter();
            },
            /*LunaController.Awake end.*/

            /*LunaController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "LunaController#Start", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.BGImage, null) && this.BGTexture != null) {
                    this.BGImage.texture = this.BGTexture;
                }
                for (var i = 0; i < this.CTA.Count; i = (i + 1) | 0) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(this.CTA.getItem(i), null)) {
                        this.CTA.getItem(i).onClick.AddListener(Bridge.fn.cacheBind(this, this.ClickCTA));
                    }
                }
                if (this.UseTime && this.TimePlay > 0.0) {
                    this.StartCoroutine$1(this.EndGame());
                }
            },
            /*LunaController.Start end.*/

            /*LunaController.ApplyCharacter start.*/
            ApplyCharacter: function () {
if ( TRACE ) { TRACE( "LunaController#ApplyCharacter", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.characterSelector, null)) {
                    return;
                }
                this.characterSelector.index = Math.max(0, Math.min(this.Character, 5));
            },
            /*LunaController.ApplyCharacter end.*/

            /*LunaController.ClickCTA start.*/
            ClickCTA: function () {
if ( TRACE ) { TRACE( "LunaController#ClickCTA", this ); }

                MelonAd.LunaBridge.InstallFullGame();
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
                                    // no auto redirect: show the invisible CTA, the tap ends the game + opens the store
                                        if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.GameManager.I, null)) {
                                            MelonAd.GameManager.I.OnTimeUp();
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

    /*MelonAd.Acid start.*/
    /** @namespace MelonAd */

    /**
     * Acid pool sensor: hiss sound on enter, bubbles for bodies inside.
     *
     * @public
     * @class MelonAd.Acid
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.Acid", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            inside: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.Acid#init", this ); }

                this.inside = new (System.Collections.Generic.List$1(UnityEngine.Rigidbody2D)).ctor();
            }
        },
        methods: {
            /*MelonAd.Acid.OnTriggerEnter2D start.*/
            OnTriggerEnter2D: function (c) {
if ( TRACE ) { TRACE( "MelonAd.Acid#OnTriggerEnter2D", this ); }

                var rb = c.attachedRigidbody;
                if (UnityEngine.Component.op_Equality(rb, null)) {
                    return;
                }
                var bullet = UnityEngine.MonoBehaviour.op_Inequality(c.GetComponent(MelonAd.Bullet), null);
                var spike = UnityEngine.MonoBehaviour.op_Inequality(c.GetComponent(MelonAd.Spike), null);
                var flame = UnityEngine.MonoBehaviour.op_Inequality(c.GetComponent(MelonAd.FlameParticle), null);
                if (!bullet && !spike && UnityEngine.MonoBehaviour.op_Inequality(MelonAd.AudioManager.I, null)) {
                    MelonAd.AudioManager.I.PlayIfIdle(MelonAd.Sfx.Kis);
                }
                if (!bullet && !flame && !this.inside.contains(rb)) {
                    this.inside.add(rb);
                }
            },
            /*MelonAd.Acid.OnTriggerEnter2D end.*/

            /*MelonAd.Acid.OnTriggerExit2D start.*/
            OnTriggerExit2D: function (c) {
if ( TRACE ) { TRACE( "MelonAd.Acid#OnTriggerExit2D", this ); }

                var rb = c.attachedRigidbody;
                if (UnityEngine.Component.op_Inequality(rb, null)) {
                    this.inside.remove(rb);
                }
            },
            /*MelonAd.Acid.OnTriggerExit2D end.*/

            /*MelonAd.Acid.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.Acid#Update", this ); }

                for (var i = (this.inside.Count - 1) | 0; i >= 0; i = (i - 1) | 0) {
                    var rb = this.inside.getItem(i);
                    if (UnityEngine.Component.op_Equality(rb, null) || !rb.gameObject.activeInHierarchy) {
                        this.inside.removeAt(i);
                        continue;
                    }
                    if (UnityEngine.Random.value < 0.1 && UnityEngine.MonoBehaviour.op_Inequality(MelonAd.FxManager.I, null)) {
                        MelonAd.FxManager.I.Bubble(rb.position);
                    }
                }
            },
            /*MelonAd.Acid.Update end.*/

            /*MelonAd.Acid.ResetState start.*/
            ResetState: function () {
if ( TRACE ) { TRACE( "MelonAd.Acid#ResetState", this ); }

                this.inside.clear();
            },
            /*MelonAd.Acid.ResetState end.*/


        }
    });
    /*MelonAd.Acid end.*/

    /*MelonAd.AudioManager start.*/
    /**
     * One AudioSource per clip, mirrors Howler usage in the original (playing() checks, loops).
     *
     * @public
     * @class MelonAd.AudioManager
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.AudioManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                I: null
            }
        },
        fields: {
            music: null,
            doc: null,
            door: null,
            fire: null,
            flame: null,
            hurt: null,
            jar: null,
            kis: null,
            ohog: null,
            complete: null,
            fail: null,
            thunder: null,
            rain: null,
            rainVolume: 0,
            sources: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.AudioManager#init", this ); }

                this.rainVolume = 0.5;
            }
        },
        methods: {
            /*MelonAd.AudioManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MelonAd.AudioManager#Awake", this ); }

                MelonAd.AudioManager.I = this;
                var clips = System.Array.init([
                    this.music, 
                    this.doc, 
                    this.door, 
                    this.fire, 
                    this.flame, 
                    this.hurt, 
                    this.jar, 
                    this.kis, 
                    this.ohog, 
                    this.complete, 
                    this.fail, 
                    this.thunder, 
                    this.rain
                ], UnityEngine.AudioClip);
                this.sources = System.Array.init(clips.length, null, UnityEngine.AudioSource);
                for (var i = 0; i < clips.length; i = (i + 1) | 0) {
                    var s = this.gameObject.AddComponent(UnityEngine.AudioSource);
                    s.clip = clips[i];
                    s.playOnAwake = false;
                    s.loop = i === MelonAd.Sfx.Music || i === MelonAd.Sfx.Fire || i === MelonAd.Sfx.Flame || i === MelonAd.Sfx.Rain;
                    if (i === MelonAd.Sfx.Rain) {
                        s.volume = this.rainVolume;
                    }
                    this.sources[i] = s;
                }
            },
            /*MelonAd.AudioManager.Awake end.*/

            /*MelonAd.AudioManager.Play start.*/
            Play: function (s) {
if ( TRACE ) { TRACE( "MelonAd.AudioManager#Play", this ); }

                var a = this.sources[s];
                if (a.clip != null) {
                    a.Play();
                }
            },
            /*MelonAd.AudioManager.Play end.*/

            /*MelonAd.AudioManager.PlayOverlap start.*/
            /**
             * Overlapping instance (Howler play() on an already playing sound).
             *
             * @instance
             * @public
             * @this MelonAd.AudioManager
             * @memberof MelonAd.AudioManager
             * @param   {MelonAd.Sfx}    s
             * @return  {void}
             */
            PlayOverlap: function (s) {
if ( TRACE ) { TRACE( "MelonAd.AudioManager#PlayOverlap", this ); }

                var a = this.sources[s];
                if (a.clip != null) {
                    a.PlayOneShot(a.clip);
                }
            },
            /*MelonAd.AudioManager.PlayOverlap end.*/

            /*MelonAd.AudioManager.PlayIfIdle start.*/
            PlayIfIdle: function (s) {
if ( TRACE ) { TRACE( "MelonAd.AudioManager#PlayIfIdle", this ); }

                if (!this.sources[s].isPlaying) {
                    this.Play(s);
                }
            },
            /*MelonAd.AudioManager.PlayIfIdle end.*/

            /*MelonAd.AudioManager.IsPlaying start.*/
            IsPlaying: function (s) {
if ( TRACE ) { TRACE( "MelonAd.AudioManager#IsPlaying", this ); }

                return this.sources[s].isPlaying;
            },
            /*MelonAd.AudioManager.IsPlaying end.*/

            /*MelonAd.AudioManager.Stop start.*/
            Stop: function (s) {
if ( TRACE ) { TRACE( "MelonAd.AudioManager#Stop", this ); }

                this.sources[s].Stop();
            },
            /*MelonAd.AudioManager.Stop end.*/


        }
    });
    /*MelonAd.AudioManager end.*/

    /*MelonAd.BombModel start.*/
    Bridge.define("MelonAd.BombModel", {
        inherits: [UnityEngine.ScriptableObject],
        fields: {
            segments: null
        }
    });
    /*MelonAd.BombModel end.*/

    /*MelonAd.BombModel+Segment start.*/
    Bridge.define("MelonAd.BombModel.Segment", {
        $kind: 1002,
        fields: {
            center: null,
            size: null,
            sides: 0,
            topRadius: 0,
            color: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.BombModel.Segment#init", this ); }

                this.center = new UnityEngine.Vector3();
                this.size = new UnityEngine.Vector3();
                this.color = new UnityEngine.Color();
            }
        }
    });
    /*MelonAd.BombModel+Segment end.*/

    /*MelonAd.BombModelGraphic start.*/
    Bridge.define("MelonAd.BombModelGraphic", {
        inherits: [UnityEngine.UI.MaskableGraphic],
        statics: {
            methods: {
                /*MelonAd.BombModelGraphic.Rim:static start.*/
                Rim: function (s, index) {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic#Rim", this ); }

                    var angle = (index + 0.5) * UnityEngine.Mathf.PI * 2.0 / s.sides;
                    return new pc.Vec3( Math.cos(angle) * s.size.x, 0.0, Math.sin(angle) * s.size.z );
                },
                /*MelonAd.BombModelGraphic.Rim:static end.*/


            }
        },
        fields: {
            mesh: null,
            visible: null,
            rotation: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic#init", this ); }

                this.rotation = new UnityEngine.Quaternion();
                this.mesh = new (System.Collections.Generic.List$1(MelonAd.BombModelGraphic.Triangle)).ctor();
                this.visible = new (System.Collections.Generic.List$1(MelonAd.BombModelGraphic.Triangle)).ctor();
            }
        },
        methods: {
            /*MelonAd.BombModelGraphic.Bind start.*/
            Bind: function (model) {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic#Bind", this ); }

                var $t;
                this.mesh.clear();
                $t = Bridge.getEnumerator(model.segments);
                try {
                    while ($t.moveNext()) {
                        var s = $t.Current;
                        var bottom = s.center.$clone().sub( pc.Vec3.UP.clone().clone().scale( s.size.y ).clone().scale( 0.5 ) );
                        var top = s.center.$clone().add( pc.Vec3.UP.clone().clone().scale( s.size.y ).clone().scale( 0.5 ) );
                        for (var i = 0; i < s.sides; i = (i + 1) | 0) {
                            var p = MelonAd.BombModelGraphic.Rim(s, i), q = MelonAd.BombModelGraphic.Rim(s, ((i + 1) | 0));
                            var a = bottom.$clone().add( p ), b = bottom.$clone().add( q );
                            var c = top.$clone().add( q.$clone().clone().scale( s.topRadius ) ), d = top.$clone().add( p.$clone().clone().scale( s.topRadius ) );
                            this.Add(a, d, c, s.color);
                            this.Add(a, c, b, s.color);
                            this.Add(bottom, a, b, s.color);
                            this.Add(top, c, d, s.color);
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.SetTurn(0.0);
            },
            /*MelonAd.BombModelGraphic.Bind end.*/

            /*MelonAd.BombModelGraphic.Add start.*/
            Add: function (a, b, c, tint) {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic#Add", this ); }

                var $t;
                this.mesh.add(($t = new MelonAd.BombModelGraphic.Triangle(), $t.a = a.$clone(), $t.b = b.$clone(), $t.c = c.$clone(), $t.tint = tint.$clone(), $t));
            },
            /*MelonAd.BombModelGraphic.Add end.*/

            /*MelonAd.BombModelGraphic.SetTurn start.*/
            SetTurn: function (t) {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic#SetTurn", this ); }

                this.rotation = new pc.Quat().setFromEulerAngles_Unity( 18.0 + 150.0 * t, 32.0 + 360.0 * t, -24.0 - 270.0 * t );
                this.SetVerticesDirty();
            },
            /*MelonAd.BombModelGraphic.SetTurn end.*/

            /*MelonAd.BombModelGraphic.OnPopulateMesh start.*/
            OnPopulateMesh: function (vh) {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic#OnPopulateMesh", this ); }

                var $t, $t1, $t2;
                vh.Clear();
                this.visible.clear();
                var light = new pc.Vec3( -0.4, 0.65, -0.65 ).clone().normalize().$clone();
                $t = Bridge.getEnumerator(this.mesh);
                try {
                    while ($t.moveNext()) {
                        var source = $t.Current.$clone();
                        var f = source.$clone();
                        f.a = this.rotation.transformVector( f.a );
                        f.b = this.rotation.transformVector( f.b );
                        f.c = this.rotation.transformVector( f.c );
                        var normal = new pc.Vec3().cross( f.b.$clone().sub( f.a ), f.c.$clone().sub( f.a ) ).clone().normalize().$clone();
                        if (normal.z >= 0.0) {
                            continue;
                        }
                        f.tint = ($t1 = 0.65 + 0.35 * UnityEngine.Mathf.Max(0.0, normal.dot( light )), new pc.Color( f.tint.$clone().r * $t1, f.tint.$clone().g * $t1, f.tint.$clone().b * $t1, f.tint.$clone().a * $t1 ));
                        f.tint.a = 1.0;
                        this.visible.add(f.$clone());
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.visible.Sort$2(function (x, y) {
                    return Bridge.compare(y.Depth, x.Depth);
                });
                var scale = this.rectTransform.rect.width * 0.49;
                $t2 = Bridge.getEnumerator(this.visible);
                try {
                    while ($t2.moveNext()) {
                        var f1 = $t2.Current.$clone();
                        var start = vh.currentVertCount;
                        vh.AddVert$1(UnityEngine.Vector3.FromVector2(UnityEngine.Vector2.FromVector3(f1.a).scale( scale )), UnityEngine.Color32.op_Implicit$1(f1.tint), pc.Vec2.ZERO.clone());
                        vh.AddVert$1(UnityEngine.Vector3.FromVector2(UnityEngine.Vector2.FromVector3(f1.b).scale( scale )), UnityEngine.Color32.op_Implicit$1(f1.tint), pc.Vec2.ZERO.clone());
                        vh.AddVert$1(UnityEngine.Vector3.FromVector2(UnityEngine.Vector2.FromVector3(f1.c).scale( scale )), UnityEngine.Color32.op_Implicit$1(f1.tint), pc.Vec2.ZERO.clone());
                        vh.AddTriangle(start, ((start + 1) | 0), ((start + 2) | 0));
                    }
                } finally {
                    if (Bridge.is($t2, System.IDisposable)) {
                        $t2.System$IDisposable$Dispose();
                    }
                }
            },
            /*MelonAd.BombModelGraphic.OnPopulateMesh end.*/


        }
    });
    /*MelonAd.BombModelGraphic end.*/

    /*MelonAd.BombModelGraphic+Triangle start.*/
    Bridge.define("MelonAd.BombModelGraphic.Triangle", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic.Triangle#getDefaultValue", this ); }
 return new MelonAd.BombModelGraphic.Triangle(); }
            }
        },
        fields: {
            a: null,
            b: null,
            c: null,
            tint: null
        },
        props: {
            Depth: {
                get: function () {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic.Triangle#Depth#get", this ); }

                    return this.a.z + this.b.z + this.c.z;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic.Triangle#init", this ); }

                this.a = new UnityEngine.Vector3();
                this.b = new UnityEngine.Vector3();
                this.c = new UnityEngine.Vector3();
                this.tint = new UnityEngine.Color();
            },
            ctor: function () {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic.Triangle#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic.Triangle#getHashCode", this ); }

                var h = Bridge.addHash([3335903682, this.a, this.b, this.c, this.tint]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic.Triangle#equals", this ); }

                if (!Bridge.is(o, MelonAd.BombModelGraphic.Triangle)) {
                    return false;
                }
                return Bridge.equals(this.a, o.a) && Bridge.equals(this.b, o.b) && Bridge.equals(this.c, o.c) && Bridge.equals(this.tint, o.tint);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "MelonAd.BombModelGraphic.Triangle#$clone", this ); }

                var s = to || new MelonAd.BombModelGraphic.Triangle();
                s.a = this.a.$clone();
                s.b = this.b.$clone();
                s.c = this.c.$clone();
                s.tint = this.tint.$clone();
                return s;
            }
        }
    });
    /*MelonAd.BombModelGraphic+Triangle end.*/

    /*MelonAd.Bullet start.*/
    /**
     * Pooled rifle bullet. Lives 0.75s, dies on first hit (deferred so the other side still gets its callback).
     *
     * @public
     * @class MelonAd.Bullet
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.Bullet", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            rb: null,
            life: 0,
            timer: 0,
            hit: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.Bullet#init", this ); }

                this.life = 0.75;
            }
        },
        methods: {
            /*MelonAd.Bullet.Launch start.*/
            Launch: function (pos, vel) {
if ( TRACE ) { TRACE( "MelonAd.Bullet#Launch", this ); }

                this.transform.position = UnityEngine.Vector3.FromVector2(pos.$clone());
                this.transform.rotation = pc.Quat.IDENTITY.clone();
                this.gameObject.SetActive(true);
                this.rb.position = pos.$clone();
                this.rb.rotation = 0.0;
                this.rb.linearVelocity = vel.$clone();
                this.rb.angularVelocity = 0.0;
                this.timer = this.life;
                this.hit = false;
            },
            /*MelonAd.Bullet.Launch end.*/

            /*MelonAd.Bullet.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.Bullet#Update", this ); }

                this.timer -= UnityEngine.Time.deltaTime;
                if (this.hit || this.timer <= 0.0) {
                    this.gameObject.SetActive(false);
                }
            },
            /*MelonAd.Bullet.Update end.*/

            /*MelonAd.Bullet.OnCollisionEnter2D start.*/
            OnCollisionEnter2D: function (c) {
if ( TRACE ) { TRACE( "MelonAd.Bullet#OnCollisionEnter2D", this ); }

                if (this.hit) {
                    return;
                }
                this.hit = true;
                if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.FxManager.I, null)) {
                    MelonAd.FxManager.I.Debris(MelonAd.FxManager.I.bulletShard, UnityEngine.Vector2.FromVector3(this.transform.position), 2);
                }
                var s = c.collider.GetComponent(MelonAd.Spike);
                if (UnityEngine.MonoBehaviour.op_Inequality(s, null)) {
                    s.Break(3);
                }
            },
            /*MelonAd.Bullet.OnCollisionEnter2D end.*/


        }
    });
    /*MelonAd.Bullet end.*/

    /*MelonAd.CharacterSelector start.*/
    /**
     * Lives on Level_0/ManRoot. Holds the 6 character ragdolls (prefabs 0-5) and keeps exactly one active.
     Change Index in the Inspector (edit mode swaps immediately) or from Luna Playground (applied at load).
     *
     * @public
     * @class MelonAd.CharacterSelector
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.CharacterSelector", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            index: 0,
            characters: null
        },
        props: {
            Current: {
                get: function () {
if ( TRACE ) { TRACE( "MelonAd.CharacterSelector#Current#get", this ); }

                    if (this.characters == null || this.characters.length === 0) {
                        return null;
                    }
                    return this.characters[Math.max(0, Math.min(this.index, ((this.characters.length - 1) | 0)))];
                }
            }
        },
        methods: {
            /*MelonAd.CharacterSelector.Apply start.*/
            /**
             * Activates the selected character, deactivates the others, returns it.
             *
             * @instance
             * @public
             * @this MelonAd.CharacterSelector
             * @memberof MelonAd.CharacterSelector
             * @return  {MelonAd.Ragdoll}
             */
            Apply: function () {
if ( TRACE ) { TRACE( "MelonAd.CharacterSelector#Apply", this ); }

                if (this.characters == null || this.characters.length === 0) {
                    return null;
                }
                var sel = Math.max(0, Math.min(this.index, ((this.characters.length - 1) | 0)));
                for (var i = 0; i < this.characters.length; i = (i + 1) | 0) {
                    if (UnityEngine.MonoBehaviour.op_Equality(this.characters[i], null)) {
                        continue;
                    }
                    var isActive = i === sel;
                    if (this.characters[i].gameObject.activeSelf !== isActive) {
                        this.characters[i].gameObject.SetActive(isActive);
                    }
                }
                return this.characters[sel];
            },
            /*MelonAd.CharacterSelector.Apply end.*/


        }
    });
    /*MelonAd.CharacterSelector end.*/

    /*MelonAd.ControlWhalePLA start.*/
    /**
     * Control The Whale playable.
     Tutorial: a hand circles the joystick ring ("CONTROL THE WHALE") and the whale follows it.
     The player drags a floating joystick to steer the whale (head + 6 body segments following its own path).
     Melons walk on the seabed, swim, or tread water at the surface; any touch with the whale knocks them
     into a ragdoll that falls / sinks dead. Goal hint "CATCH 15 MELONS" (counter counts down).
     At the 10th kill the UPGRADE card pops up -&gt; tap anywhere = CTA.
     Hierarchy is built by Game/Control Whale/Build Scene (ControlWhaleBuilder). Screen Space Overlay UI only;
     whale, characters, fish, weeds and FX are created at runtime from the sprite references below.
     World space = canvas units, origin at the seabed (y = 0) in the middle of the level, y up.
     *
     * @public
     * @class MelonAd.ControlWhalePLA
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.ControlWhalePLA", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                K: 0,
                NP: 0,
                PHead: 0,
                PShoulder: 0,
                PHip: 0,
                PElbowF: 0,
                PHandF: 0,
                PElbowB: 0,
                PHandB: 0,
                PKneeF: 0,
                PAnkleF: 0,
                PKneeB: 0,
                PAnkleB: 0,
                NBones: 0,
                SpineY: 0,
                BoneA: null,
                BoneB: null,
                ImgPart: null,
                ImgBone: null,
                ImgBack: null,
                SegJointX: null,
                SegRad: null,
                BackTint: null,
                BloodColor: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#init", this ); }

                    this.BackTint = new UnityEngine.Color();
                    this.BloodColor = new UnityEngine.Color();
                    this.K = 1.6875;
                    this.NP = 11;
                    this.PHead = 0;
                    this.PShoulder = 1;
                    this.PHip = 2;
                    this.PElbowF = 3;
                    this.PHandF = 4;
                    this.PElbowB = 5;
                    this.PHandB = 6;
                    this.PKneeF = 7;
                    this.PAnkleF = 8;
                    this.PKneeB = 9;
                    this.PAnkleB = 10;
                    this.NBones = 10;
                    this.SpineY = 306.0;
                    this.BoneA = System.Array.init([
                        2, 
                        1, 
                        1, 
                        3, 
                        1, 
                        5, 
                        2, 
                        7, 
                        2, 
                        9
                    ], System.Int32);
                    this.BoneB = System.Array.init([
                        1, 
                        0, 
                        3, 
                        4, 
                        5, 
                        6, 
                        7, 
                        8, 
                        9, 
                        10
                    ], System.Int32);
                    this.ImgPart = System.Array.init([
                        4, 
                        5, 
                        6, 
                        7, 
                        8, 
                        3, 
                        2, 
                        1, 
                        0, 
                        6, 
                        7, 
                        8, 
                        4, 
                        5
                    ], System.Int32);
                    this.ImgBone = System.Array.init([
                        4, 
                        5, 
                        8, 
                        9, 
                        9, 
                        0, 
                        0, 
                        0, 
                        1, 
                        6, 
                        7, 
                        7, 
                        2, 
                        3
                    ], System.Int32);
                    this.ImgBack = System.Array.init([
                        true, 
                        true, 
                        true, 
                        true, 
                        true, 
                        false, 
                        false, 
                        false, 
                        false, 
                        false, 
                        false, 
                        false, 
                        false, 
                        false
                    ], System.Boolean);
                    this.SegJointX = System.Array.init([
                        545.0, 
                        838.0, 
                        1062.0, 
                        1330.0, 
                        1624.0, 
                        2080.0, 
                        2392.0
                    ], System.Single);
                    this.SegRad = System.Array.init([
                        205.0, 
                        190.0, 
                        175.0, 
                        150.0, 
                        110.0, 
                        90.0
                    ], System.Single);
                    this.BackTint = new pc.Color( 0.68, 0.68, 0.68, 1.0 );
                    this.BloodColor = UnityEngine.Color32.op_Implicit(new UnityEngine.Color32.$ctor1(196, 18, 24, 255));
                }
            },
            methods: {
                /*MelonAd.ControlWhalePLA.Roll:static start.*/
                /**
                 * Art faces left: belly down when heading left (+1), rolled over (-1) when heading right.
                 *
                 * @static
                 * @private
                 * @this MelonAd.ControlWhalePLA
                 * @memberof MelonAd.ControlWhalePLA
                 * @param   {number}    cur      
                 * @param   {number}    angle    
                 * @param   {number}    step
                 * @return  {number}
                 */
                Roll: function (cur, angle, step) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#Roll", this ); }

                    var c = Math.cos(angle * UnityEngine.Mathf.Deg2Rad);
                    var t = cur;
                    if (c > 0.12) {
                        t = -1.0;
                    } else {
                        if (c < -0.12) {
                            t = 1.0;
                        } else {
                            t = cur >= 0.0 ? 1.0 : -1.0;
                        }
                    }
                    if (step <= 0.0) {
                        return t;
                    }
                    return UnityEngine.Mathf.MoveTowards(cur, t, step);
                },
                /*MelonAd.ControlWhalePLA.Roll:static end.*/

                /*MelonAd.ControlWhalePLA.Stick:static start.*/
                Stick: function (p, a, b, len) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#Stick", this ); }

                    var d = p[b].$clone().sub( p[a] );
                    var m = d.length();
                    if (m < 0.0001) {
                        return;
                    }
                    var corr = d.$clone().scale( (0.5 * (m - len) / m) );
                    p[a] = p[a].$clone().add( corr.$clone() );
                    p[b] = p[b].$clone().sub( corr.$clone() );
                },
                /*MelonAd.ControlWhalePLA.Stick:static end.*/

                /*MelonAd.ControlWhalePLA.BackOut:static start.*/
                BackOut: function (t) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#BackOut", this ); }

                    var c1 = 1.9, c3 = 2.9;
                    var u = t - 1.0;
                    return 1.0 + c3 * u * u * u + c1 * u * u;
                },
                /*MelonAd.ControlWhalePLA.BackOut:static end.*/

                /*MelonAd.ControlWhalePLA.Dir:static start.*/
                Dir: function (deg) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#Dir", this ); }

                    var r = deg * UnityEngine.Mathf.Deg2Rad;
                    return new pc.Vec2( Math.cos(r), Math.sin(r) );
                },
                /*MelonAd.ControlWhalePLA.Dir:static end.*/

                /*MelonAd.ControlWhalePLA.Rot:static start.*/
                Rot: function (v, deg) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#Rot", this ); }

                    var r = deg * UnityEngine.Mathf.Deg2Rad;
                    var cs = Math.cos(r), sn = Math.sin(r);
                    return new pc.Vec2( v.x * cs - v.y * sn, v.x * sn + v.y * cs );
                },
                /*MelonAd.ControlWhalePLA.Rot:static end.*/

                /*MelonAd.ControlWhalePLA.NewRect:static start.*/
                NewRect: function (name, parent) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#NewRect", this ); }

                    var $t;
                    var go = new UnityEngine.GameObject.$ctor3(name, UnityEngine.RectTransform);
                    go.layer = 5;
                    var r = Bridge.cast(go.transform, UnityEngine.RectTransform);
                    r.SetParent(parent, false);
                    r.anchorMin = ($t = new pc.Vec2( 0.5, 0.5 ), r.anchorMax = $t.$clone(), $t);
                    r.sizeDelta = pc.Vec2.ZERO.clone();
                    return r;
                },
                /*MelonAd.ControlWhalePLA.NewRect:static end.*/

                /*MelonAd.ControlWhalePLA.NewImage:static start.*/
                NewImage: function (name, parent, sp) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#NewImage", this ); }

                    var r = MelonAd.ControlWhalePLA.NewRect(name, parent);
                    var img = r.gameObject.AddComponent(UnityEngine.UI.Image);
                    img.sprite = sp;
                    img.raycastTarget = false;
                    if (sp != null) {
                        r.sizeDelta = sp.rect.size.$clone();
                    }
                    return r;
                },
                /*MelonAd.ControlWhalePLA.NewImage:static end.*/

                /*MelonAd.ControlWhalePLA.SetAlpha:static start.*/
                SetAlpha: function (g, a) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#SetAlpha", this ); }

                    if (UnityEngine.MonoBehaviour.op_Equality(g, null)) {
                        return;
                    }
                    var c = g.color.$clone();
                    c.a = a;
                    g.color = c.$clone();
                },
                /*MelonAd.ControlWhalePLA.SetAlpha:static end.*/

                /*MelonAd.ControlWhalePLA.SetAlphaTree:static start.*/
                SetAlphaTree: function (r, a) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#SetAlphaTree", this ); }

                    var g = r.GetComponent(UnityEngine.UI.Graphic);
                    if (UnityEngine.MonoBehaviour.op_Inequality(g, null)) {
                        MelonAd.ControlWhalePLA.SetAlpha(g, a);
                    }
                },
                /*MelonAd.ControlWhalePLA.SetAlphaTree:static end.*/


            }
        },
        fields: {
            BGM: null,
            targetCount: 0,
            upgradeAt: 0,
            whaleSpeed: 0,
            turnSpeed: 0,
            whaleScale: 0,
            charScale: 0,
            EndTime: 0,
            canvasRect: null,
            world: null,
            skyStrip: null,
            waterStrip: null,
            surfaceLine: null,
            weedBackRoot: null,
            fishRoot: null,
            whaleRoot: null,
            charRoot: null,
            fxRoot: null,
            weedFrontRoot: null,
            uiRoot: null,
            hud: null,
            hudIcon: null,
            digitTens: null,
            digitOnes: null,
            hintControl: null,
            hintCatch: null,
            joyBase: null,
            joyKnob: null,
            tutRing: null,
            tutKnob: null,
            tutHand: null,
            upgradePanel: null,
            upgradeDim: null,
            upgradeCard: null,
            upgradeFinger: null,
            bgmSource: null,
            sfxSources: null,
            skinSprites: null,
            skinRects: null,
            melonSkinChance: 0,
            whaleSprites: null,
            whaleRects: null,
            digits: null,
            bloodSprite: null,
            bloodChunkSprite: null,
            bubbleSprite: null,
            fishSprite: null,
            weedTall: null,
            weedSmallA: null,
            weedSmallB: null,
            clickSfx: null,
            hitSfx: null,
            upgradeSfx: null,
            deathSfx: null,
            bgmVolume: 0,
            sfxVolume: 0,
            surfaceY: 0,
            groundY: 0,
            minWorldHalf: 0,
            startMelons: 0,
            minAlive: 0,
            state: 0,
            skins: null,
            chars: null,
            fishes: null,
            weeds: null,
            particles: null,
            nextSfx: 0,
            nextParticle: 0,
            whaleHead: null,
            whaleJaw: null,
            whaleSeg: null,
            segRoll: null,
            joints: null,
            circC: null,
            circR: null,
            trail: null,
            whalePos: null,
            whaleVel: null,
            lastTrail: null,
            mouthPos: null,
            heading: 0,
            spd: 0,
            jawAngle: 0,
            jawSnap: 0,
            inAir: false,
            pressing: false,
            started: false,
            joyCenter: null,
            inDir: null,
            inMag: 0,
            joyRadius: 0,
            lastInputTime: 0,
            tutAngle: 0,
            tutAlpha: 0,
            hintCatchT: 0,
            hudPop: 0,
            hudAlpha: 0,
            kills: 0,
            upgradeDelay: 0,
            upgradeT: 0,
            timeScale: 0,
            targetTimeScale: 0,
            elapsed: 0,
            spawnTimer: 0,
            shake: 0,
            bubbleTimer: 0,
            cam: null,
            canvasSize: null,
            worldHalf: 0,
            camInit: false,
            baseSurfaceY: 0,
            ambientT: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#init", this ); }

                this.whalePos = new UnityEngine.Vector2();
                this.whaleVel = new UnityEngine.Vector2();
                this.lastTrail = new UnityEngine.Vector2();
                this.mouthPos = new UnityEngine.Vector2();
                this.joyCenter = new UnityEngine.Vector2();
                this.inDir = new UnityEngine.Vector2();
                this.cam = new UnityEngine.Vector2();
                this.canvasSize = new UnityEngine.Vector2();
                this.targetCount = 15;
                this.upgradeAt = 10;
                this.whaleSpeed = 850.0;
                this.turnSpeed = 240.0;
                this.whaleScale = 0.46;
                this.charScale = 0.3;
                this.EndTime = 45.0;
                this.sfxSources = new (System.Collections.Generic.List$1(UnityEngine.AudioSource)).ctor();
                this.skinSprites = new (System.Collections.Generic.List$1(UnityEngine.Sprite)).ctor();
                this.skinRects = new (System.Collections.Generic.List$1(UnityEngine.Vector4)).ctor();
                this.melonSkinChance = 0.55;
                this.whaleSprites = new (System.Collections.Generic.List$1(UnityEngine.Sprite)).ctor();
                this.whaleRects = new (System.Collections.Generic.List$1(UnityEngine.Vector4)).ctor();
                this.digits = new (System.Collections.Generic.List$1(UnityEngine.Sprite)).ctor();
                this.deathSfx = new (System.Collections.Generic.List$1(UnityEngine.AudioClip)).ctor();
                this.bgmVolume = 0.5;
                this.sfxVolume = 1.0;
                this.surfaceY = 1150.0;
                this.groundY = 0.0;
                this.minWorldHalf = 1750.0;
                this.startMelons = 14;
                this.minAlive = 9;
                this.state = MelonAd.ControlWhalePLA.State.Tutorial;
                this.skins = new (System.Collections.Generic.List$1(MelonAd.ControlWhalePLA.Skin)).ctor();
                this.chars = new (System.Collections.Generic.List$1(MelonAd.ControlWhalePLA.Char)).ctor();
                this.fishes = new (System.Collections.Generic.List$1(MelonAd.ControlWhalePLA.Fish)).ctor();
                this.weeds = new (System.Collections.Generic.List$1(MelonAd.ControlWhalePLA.Weed)).ctor();
                this.particles = new (System.Collections.Generic.List$1(MelonAd.ControlWhalePLA.Particle)).ctor();
                this.whaleSeg = System.Array.init(6, null, UnityEngine.RectTransform);
                this.segRoll = System.Array.init(7, 0, System.Single);
                this.joints = System.Array.init(7, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.circC = System.Array.init(8, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.circR = System.Array.init(8, 0, System.Single);
                this.trail = new (System.Collections.Generic.List$1(UnityEngine.Vector2)).ctor();
                this.heading = 180.0;
                this.joyRadius = 130.0;
                this.hintCatchT = -1.0;
                this.upgradeDelay = -1.0;
                this.timeScale = 1.0;
                this.targetTimeScale = 1.0;
            }
        },
        methods: {
            /*MelonAd.ControlWhalePLA.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#Awake", this ); }

                this.baseSurfaceY = this.surfaceY;
                if (UnityEngine.GameObject.op_Inequality(this.upgradePanel, null)) {
                    this.upgradePanel.SetActive(false);
                }
                for (var i = 0; i < 180; i = (i + 1) | 0) {
                    this.particles.add(this.NewParticle());
                }
            },
            /*MelonAd.ControlWhalePLA.Awake end.*/

            /*MelonAd.ControlWhalePLA.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#Start", this ); }

                if (UnityEngine.Component.op_Inequality(this.bgmSource, null)) {
                    if (this.BGM != null) {
                        this.bgmSource.clip = this.BGM;
                    }
                    this.bgmSource.loop = true;
                    this.bgmSource.volume = this.bgmVolume;
                    if (this.bgmSource.clip != null) {
                        this.bgmSource.Play();
                    }
                }

                this.canvasSize = this.canvasRect.rect.size.$clone();
                this.worldHalf = UnityEngine.Mathf.Max(this.minWorldHalf, this.canvasSize.x * 0.5 + 500.0);
                this.LayoutWater();
                this.BuildSkins();
                this.BuildWhale();
                this.BuildDecor();
                this.SpawnInitial();

                if (UnityEngine.Component.op_Inequality(this.joyBase, null)) {
                    this.joyBase.gameObject.SetActive(false);
                }
                if (UnityEngine.Component.op_Inequality(this.joyKnob, null)) {
                    this.joyKnob.gameObject.SetActive(false);
                }
                MelonAd.ControlWhalePLA.SetAlpha(this.hintCatch, 0.0);
                this.hudAlpha = 0.0;
                this.ApplyHudAlpha();
                this.RefreshHud();
                this.tutAlpha = 1.0;
            },
            /*MelonAd.ControlWhalePLA.Start end.*/

            /*MelonAd.ControlWhalePLA.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#Update", this ); }

                var rdt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.0333333351);
                var cs = this.canvasRect.rect.size.$clone();
                if (!pc.Vec2.equals( cs, this.canvasSize )) {
                    this.canvasSize = cs.$clone();
                    this.LayoutWater();
                }
                this.worldHalf = UnityEngine.Mathf.Max(this.minWorldHalf, this.canvasSize.x * 0.5 + 500.0);
                this.elapsed += rdt;
                this.timeScale = UnityEngine.Mathf.MoveTowards(this.timeScale, this.targetTimeScale, rdt * 2.5);
                var dt = rdt * this.timeScale;

                this.HandleInput();
                this.UpdateWhale(dt);
                this.UpdateChars(dt);
                this.UpdateFish(dt);
                this.UpdateWeeds();
                this.UpdateAmbient(dt);
                this.UpdateParticles(dt);
                this.UpdateCamera(rdt);
                this.UpdateTutorial(rdt);
                this.UpdateHud(rdt);
                this.UpdateUpgrade(rdt);

                if (this.upgradeDelay >= 0.0) {
                    this.upgradeDelay -= rdt;
                    if (this.upgradeDelay < 0.0) {
                        this.ShowUpgrade();
                    }
                }
                if (this.EndTime > 0.0 && this.elapsed > this.EndTime && this.state !== MelonAd.ControlWhalePLA.State.Upgrade && this.upgradeDelay < 0.0) {
                    this.ShowUpgrade();
                }
            },
            /*MelonAd.ControlWhalePLA.Update end.*/

            /*MelonAd.ControlWhalePLA.LayoutWater start.*/
            /**
             * Tall portrait screens: raise the surface so the water fills the view (~560 units of sky stay visible).
             *
             * @instance
             * @private
             * @this MelonAd.ControlWhalePLA
             * @memberof MelonAd.ControlWhalePLA
             * @return  {void}
             */
            LayoutWater: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#LayoutWater", this ); }

                this.surfaceY = UnityEngine.Mathf.Max(this.baseSurfaceY, this.canvasSize.y - 230.0 - 560.0);
                if (UnityEngine.Component.op_Inequality(this.waterStrip, null)) {
                    this.waterStrip.sizeDelta = new pc.Vec2( this.waterStrip.sizeDelta.x, this.surfaceY - this.groundY );
                }
                if (UnityEngine.Component.op_Inequality(this.skyStrip, null)) {
                    this.skyStrip.anchoredPosition = new pc.Vec2( this.skyStrip.anchoredPosition.x, this.surfaceY );
                }
                if (UnityEngine.Component.op_Inequality(this.surfaceLine, null)) {
                    this.surfaceLine.anchoredPosition = new pc.Vec2( this.surfaceLine.anchoredPosition.x, this.surfaceY );
                }
            },
            /*MelonAd.ControlWhalePLA.LayoutWater end.*/

            /*MelonAd.ControlWhalePLA.ScreenToUi start.*/
            ScreenToUi: function (sp) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#ScreenToUi", this ); }

                return new pc.Vec2( sp.x / UnityEngine.Mathf.Max(1, UnityEngine.Screen.width) * this.canvasSize.x, sp.y / UnityEngine.Mathf.Max(1, UnityEngine.Screen.height) * this.canvasSize.y );
            },
            /*MelonAd.ControlWhalePLA.ScreenToUi end.*/

            /*MelonAd.ControlWhalePLA.HandleInput start.*/
            HandleInput: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#HandleInput", this ); }

                var mp = this.ScreenToUi(UnityEngine.Input.mousePosition);
                if (this.state === MelonAd.ControlWhalePLA.State.Upgrade) {
                    this.pressing = false;
                    this.inMag = 0.0;
                    if (UnityEngine.Input.GetMouseButtonDown(0) && this.upgradeT > 0.35) {
                        this.PlaySfx(this.clickSfx, 1.0);
                        MelonAd.LunaBridge.InstallFullGame();
                    }
                    return;
                }

                if (UnityEngine.Input.GetMouseButtonDown(0)) {
                    this.pressing = true;
                    this.joyCenter = new pc.Vec2( Math.max(this.joyRadius, Math.min(mp.x, this.canvasSize.x - this.joyRadius)), Math.max(this.joyRadius, Math.min(mp.y, this.canvasSize.y - this.joyRadius)) );
                    if (!this.started) {
                        this.started = true;
                        this.state = MelonAd.ControlWhalePLA.State.Play;
                        this.hintCatchT = 0.0;
                        this.PlaySfx(this.clickSfx, 1.0);
                    }
                    if (UnityEngine.Component.op_Inequality(this.joyBase, null)) {
                        this.joyBase.gameObject.SetActive(true);
                        this.joyBase.anchoredPosition = this.joyCenter.$clone();
                    }
                    if (UnityEngine.Component.op_Inequality(this.joyKnob, null)) {
                        this.joyKnob.gameObject.SetActive(true);
                        this.joyKnob.anchoredPosition = this.joyCenter.$clone();
                    }
                }

                if (this.pressing && UnityEngine.Input.GetMouseButton(0)) {
                    var d = mp.$clone().sub( this.joyCenter );
                    var m = d.length();
                    if (m > this.joyRadius) {
                        // floating joystick: the base follows the finger
                        this.joyCenter = this.joyCenter.$clone().add( d.$clone().scale( 1.0 / ( m ) ).scale( (m - this.joyRadius) ) );
                        d = d.$clone().scale( 1.0 / ( m ) ).scale( this.joyRadius );
                        m = this.joyRadius;
                        if (UnityEngine.Component.op_Inequality(this.joyBase, null)) {
                            this.joyBase.anchoredPosition = this.joyCenter.$clone();
                        }
                    }
                    if (m > 0.01) {
                        this.inDir = d.$clone().scale( 1.0 / ( m ) );
                    }
                    this.inMag = m / this.joyRadius;
                    if (UnityEngine.Component.op_Inequality(this.joyKnob, null)) {
                        this.joyKnob.anchoredPosition = this.joyCenter.$clone().add( d );
                    }
                    this.lastInputTime = this.elapsed;
                } else if (this.pressing) {
                    this.pressing = false;
                    this.inMag = 0.0;
                    this.lastInputTime = this.elapsed;
                    if (UnityEngine.Component.op_Inequality(this.joyBase, null)) {
                        this.joyBase.gameObject.SetActive(false);
                    }
                    if (UnityEngine.Component.op_Inequality(this.joyKnob, null)) {
                        this.joyKnob.gameObject.SetActive(false);
                    }
                }
            },
            /*MelonAd.ControlWhalePLA.HandleInput end.*/

            /*MelonAd.ControlWhalePLA.BuildWhale start.*/
            BuildWhale: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#BuildWhale", this ); }

                var ws = this.whaleScale;
                // body: tail first so the head draws on top
                for (var i = 5; i >= 0; i = (i - 1) | 0) {
                    var r = this.whaleRects.getItem(((2 + i) | 0)).$clone();
                    var seg = MelonAd.ControlWhalePLA.NewImage("Seg" + i, this.whaleRoot, this.whaleSprites.getItem(((2 + i) | 0)));
                    seg.sizeDelta = new pc.Vec2( r.z, r.w );
                    seg.pivot = new pc.Vec2( (MelonAd.ControlWhalePLA.SegJointX[i] - r.x) / r.z, (r.y + r.w - MelonAd.ControlWhalePLA.SpineY) / r.w );
                    this.whaleSeg[i] = seg;
                }
                this.whaleHead = MelonAd.ControlWhalePLA.NewRect("Head", this.whaleRoot);
                var jr = this.whaleRects.getItem(1).$clone();
                this.whaleJaw = MelonAd.ControlWhalePLA.NewImage("Jaw", this.whaleHead, this.whaleSprites.getItem(1));
                this.whaleJaw.sizeDelta = new pc.Vec2( jr.z, jr.w );
                this.whaleJaw.pivot = new pc.Vec2( (MelonAd.ControlWhalePLA.SegJointX[0] - jr.x) / jr.z, (jr.y + jr.w - MelonAd.ControlWhalePLA.SpineY) / jr.w );
                var ur = this.whaleRects.getItem(0).$clone();
                var up = MelonAd.ControlWhalePLA.NewImage("Upper", this.whaleHead, this.whaleSprites.getItem(0));
                up.sizeDelta = new pc.Vec2( ur.z, ur.w );
                up.pivot = new pc.Vec2( (MelonAd.ControlWhalePLA.SegJointX[0] - ur.x) / ur.z, (ur.y + ur.w - MelonAd.ControlWhalePLA.SpineY) / ur.w );

                this.whalePos = new pc.Vec2( 150.0, this.surfaceY * 0.5 );
                this.heading = 180.0;
                this.spd = this.whaleSpeed * 0.45;
                this.whaleVel = MelonAd.ControlWhalePLA.Dir(this.heading).scale( this.spd );
                this.trail.clear();
                var len = (MelonAd.ControlWhalePLA.SegJointX[6] - MelonAd.ControlWhalePLA.SegJointX[0]) * ws + 200.0;
                for (var d = 8.0; d < len; d += 8.0) {
                    this.trail.add(this.whalePos.$clone().sub( MelonAd.ControlWhalePLA.Dir(this.heading).scale( d ) ));
                }
                this.lastTrail = this.whalePos.$clone();
                for (var i1 = 0; i1 < this.segRoll.length; i1 = (i1 + 1) | 0) {
                    this.segRoll[i1] = 1.0;
                }
                this.RenderWhale(0.0);
            },
            /*MelonAd.ControlWhalePLA.BuildWhale end.*/

            /*MelonAd.ControlWhalePLA.UpdateWhale start.*/
            UpdateWhale: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#UpdateWhale", this ); }

                if (dt <= 0.0) {
                    this.RenderWhale(0.0);
                    return;
                }
                var steer = pc.Vec2.ZERO.clone();
                var mag = 0.0;
                if (this.state === MelonAd.ControlWhalePLA.State.Play && this.pressing && this.inMag > 0.2) {
                    steer = this.inDir.$clone();
                    mag = this.inMag;
                } else if (this.state === MelonAd.ControlWhalePLA.State.Tutorial) {
                    steer = new pc.Vec2( Math.cos(this.tutAngle), Math.sin(this.tutAngle) );
                    mag = 0.5;
                }

                var water = this.whalePos.y < this.surfaceY;
                if (water) {
                    if (this.inAir) {
                        this.inAir = false;
                        this.Splash(new pc.Vec2( this.whalePos.x, this.surfaceY ), 1.2);
                        this.PlaySfx(this.hitSfx, 0.7);
                        this.spd = UnityEngine.Mathf.Min(this.whaleVel.length() * 0.8, this.whaleSpeed);
                        this.heading = Math.atan2(this.whaleVel.y, this.whaleVel.x) * UnityEngine.Mathf.Rad2Deg;
                    }
                    if (mag > 0.0) {
                        this.heading = UnityEngine.Mathf.MoveTowardsAngle(this.heading, Math.atan2(steer.y, steer.x) * UnityEngine.Mathf.Rad2Deg, this.turnSpeed * dt);
                    }

                    var hd = MelonAd.ControlWhalePLA.Dir(this.heading);
                    var mouth = this.whalePos.$clone().add( hd.$clone().scale( (520.0 * this.whaleScale) ) );
                    if (mouth.y < this.groundY + 140.0 && hd.y < 0.0) {
                        this.heading = UnityEngine.Mathf.MoveTowardsAngle(this.heading, hd.x >= 0.0 ? 8.0 : 172.0, 420.0 * dt);
                    }
                    if (this.whalePos.x > this.worldHalf - 380.0 && hd.x > 0.0) {
                        this.heading = UnityEngine.Mathf.MoveTowardsAngle(this.heading, hd.y >= 0.0 ? 175.0 : 185.0, 300.0 * dt);
                    }
                    if (this.whalePos.x < -this.worldHalf + 380.0 && hd.x < 0.0) {
                        this.heading = UnityEngine.Mathf.MoveTowardsAngle(this.heading, hd.y >= 0.0 ? 5.0 : -5.0, 300.0 * dt);
                    }

                    var targetSpd = mag > 0.0 ? this.whaleSpeed * pc.math.lerp(0.6, 1.0, mag) : this.whaleSpeed * 0.42;
                    this.spd = UnityEngine.Mathf.MoveTowards(this.spd, targetSpd, 1200.0 * dt);
                    this.whaleVel = MelonAd.ControlWhalePLA.Dir(this.heading).scale( this.spd );
                } else {
                    if (!this.inAir) {
                        this.inAir = true;
                        this.whaleVel = this.whaleVel.$clone().scale( 1.2 );
                        this.Splash(new pc.Vec2( this.whalePos.x, this.surfaceY ), 1.0);
                        this.PlaySfx(this.hitSfx, 0.85);
                    }
                    this.whaleVel.y -= 1700.0 * dt;
                    this.heading = Math.atan2(this.whaleVel.y, this.whaleVel.x) * UnityEngine.Mathf.Rad2Deg;
                }

                this.whalePos = this.whalePos.$clone().add( this.whaleVel.$clone().scale( dt ) );
                this.whalePos.x = Math.max(-this.worldHalf + 150.0, Math.min(this.whalePos.x, this.worldHalf - 150.0));
                if (this.whalePos.y < this.groundY + 140.0) {
                    this.whalePos.y = this.groundY + 140.0;
                }

                if ((this.whalePos.$clone().sub( this.lastTrail )).lengthSq() > 64.0) {
                    this.trail.insert(0, this.whalePos.$clone());
                    this.lastTrail = this.whalePos.$clone();
                    if (this.trail.Count > 600) {
                        this.trail.removeAt(((this.trail.Count - 1) | 0));
                    }
                }

                // bubbles from the blowhole while swimming fast
                this.bubbleTimer -= dt;
                if (!this.inAir && this.bubbleTimer <= 0.0) {
                    this.bubbleTimer = UnityEngine.Random.Range$1(0.08, 0.2);
                    var at = this.PointAt(UnityEngine.Random.Range$1(0.0, 900.0) * this.whaleScale).add( UnityEngine.Random.insideUnitCircle.$clone().scale( 40.0 ) );
                    this.Bubble(at, UnityEngine.Random.Range$1(10.0, 22.0));
                }

                this.RenderWhale(dt);
            },
            /*MelonAd.ControlWhalePLA.UpdateWhale end.*/

            /*MelonAd.ControlWhalePLA.RenderWhale start.*/
            RenderWhale: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#RenderWhale", this ); }

                var ws = this.whaleScale;
                for (var i = 0; i < 7; i = (i + 1) | 0) {
                    this.joints[i] = this.PointAt((MelonAd.ControlWhalePLA.SegJointX[i] - MelonAd.ControlWhalePLA.SegJointX[0]) * ws);
                }

                // head
                var rollStep = dt * 4.5;
                this.segRoll[6] = MelonAd.ControlWhalePLA.Roll(this.segRoll[6], this.heading, rollStep);
                this.whaleHead.anchoredPosition = this.whalePos.$clone();
                this.whaleHead.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.heading + 180.0 );
                this.whaleHead.localScale = new pc.Vec3( ws, ws * this.segRoll[6], 1.0 );

                for (var i1 = 0; i1 < 6; i1 = (i1 + 1) | 0) {
                    var d = this.joints[i1].$clone().sub( this.joints[((i1 + 1) | 0)] );
                    var a = Math.atan2(d.y, d.x) * UnityEngine.Mathf.Rad2Deg;
                    this.segRoll[i1] = MelonAd.ControlWhalePLA.Roll(this.segRoll[i1], a, rollStep);
                    this.whaleSeg[i1].anchoredPosition = this.joints[i1].$clone();
                    this.whaleSeg[i1].localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, a + 180.0 );
                    this.whaleSeg[i1].localScale = new pc.Vec3( ws, ws * this.segRoll[i1], 1.0 );
                }

                // collision circles
                var hd = MelonAd.ControlWhalePLA.Dir(this.heading);
                this.mouthPos = this.whalePos.$clone().add( hd.$clone().scale( (520.0 * ws) ) );
                this.circC[0] = this.whalePos.$clone().add( hd.$clone().scale( (390.0 * ws) ) );
                this.circR[0] = 160.0 * ws;
                this.circC[1] = this.whalePos.$clone().add( hd.$clone().scale( (150.0 * ws) ) );
                this.circR[1] = 200.0 * ws;
                for (var i2 = 0; i2 < 6; i2 = (i2 + 1) | 0) {
                    this.circC[((2 + i2) | 0)] = (this.joints[i2].$clone().add( this.joints[((i2 + 1) | 0)] )).scale( 0.5 );
                    this.circR[((2 + i2) | 0)] = MelonAd.ControlWhalePLA.SegRad[i2] * ws;
                }

                // jaw: open towards nearby prey, snap shut after a hit
                var target = 4.0 + 3.0 * Math.sin(this.elapsed * 2.0);
                for (var i3 = 0; i3 < this.chars.Count; i3 = (i3 + 1) | 0) {
                    var c = this.chars.getItem(i3);
                    if (c.dead) {
                        continue;
                    }
                    if ((c.p[MelonAd.ControlWhalePLA.PShoulder].$clone().sub( this.mouthPos )).lengthSq() < 176400.0) {
                        target = 26.0;
                        break;
                    }
                }
                if (this.jawSnap > 0.0) {
                    this.jawSnap -= dt;
                    target = 0.0;
                }
                this.jawAngle = pc.math.lerp(this.jawAngle, target, 1.0 - UnityEngine.Mathf.Exp(-14.0 * dt));
                this.whaleJaw.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.jawAngle );
            },
            /*MelonAd.ControlWhalePLA.RenderWhale end.*/

            /*MelonAd.ControlWhalePLA.PointAt start.*/
            PointAt: function (dist) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#PointAt", this ); }

                var prev = this.whalePos.$clone();
                var acc = 0.0;
                for (var i = 0; i < this.trail.Count; i = (i + 1) | 0) {
                    var q = this.trail.getItem(i).$clone();
                    var seg = (q.$clone().sub( prev )).length();
                    if (seg > 0.0001 && acc + seg >= dist) {
                        return new pc.Vec2().lerp( prev, q, (dist - acc) / seg );
                    }
                    acc += seg;
                    prev = q.$clone();
                }
                var dir = this.trail.Count >= 2 ? (this.trail.getItem(((this.trail.Count - 1) | 0)).$clone().sub( this.trail.getItem(((this.trail.Count - 2) | 0)) )).clone().normalize().$clone() : MelonAd.ControlWhalePLA.Dir(this.heading).scale( -1 );
                return prev.$clone().add( dir.$clone().scale( (dist - acc) ) );
            },
            /*MelonAd.ControlWhalePLA.PointAt end.*/

            /*MelonAd.ControlWhalePLA.BuildSkins start.*/
            BuildSkins: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#BuildSkins", this ); }

                var $t, $t1, $t2, $t3;
                var n = (Bridge.Int.div(UnityEngine.Mathf.Min(this.skinSprites.Count, this.skinRects.Count), 9)) | 0;
                for (var k = 0; k < n; k = (k + 1) | 0) {
                    var sk = new MelonAd.ControlWhalePLA.Skin();
                    sk.index = k;
                    var rHead = this.skinRects.getItem(((Bridge.Int.mul(k, 9) + 0) | 0)).$clone();
                    var rUpArm = this.skinRects.getItem(((Bridge.Int.mul(k, 9) + 4) | 0)).$clone();
                    var rDownArm = this.skinRects.getItem(((Bridge.Int.mul(k, 9) + 5) | 0)).$clone();
                    var rUpLeg = this.skinRects.getItem(((Bridge.Int.mul(k, 9) + 6) | 0)).$clone();
                    var rDownLeg = this.skinRects.getItem(((Bridge.Int.mul(k, 9) + 7) | 0)).$clone();
                    var rFoot = this.skinRects.getItem(((Bridge.Int.mul(k, 9) + 8) | 0)).$clone();
                    sk.T[MelonAd.ControlWhalePLA.PHead] = new pc.Vec2( rHead.x + rHead.z * 0.5, rHead.y + rHead.w * 0.5 );
                    sk.T[MelonAd.ControlWhalePLA.PShoulder] = new pc.Vec2( rUpArm.x + rUpArm.z * 0.5, rDownArm.y - 113.0 );
                    sk.T[MelonAd.ControlWhalePLA.PHip] = new pc.Vec2( rUpLeg.x + rUpLeg.z * 0.5, rDownLeg.y - 114.0 );
                    sk.T[MelonAd.ControlWhalePLA.PElbowF] = ($t = new pc.Vec2( rDownArm.x + rDownArm.z * 0.5, rDownArm.y + 12.0 ), sk.T[MelonAd.ControlWhalePLA.PElbowB] = $t.$clone(), $t);
                    sk.T[MelonAd.ControlWhalePLA.PHandF] = ($t1 = new pc.Vec2( rDownArm.x + rDownArm.z * 0.5, rDownArm.y + rDownArm.w - 16.0 ), sk.T[MelonAd.ControlWhalePLA.PHandB] = $t1.$clone(), $t1);
                    sk.T[MelonAd.ControlWhalePLA.PKneeF] = ($t2 = new pc.Vec2( rDownLeg.x + rDownLeg.z * 0.5, rDownLeg.y + 12.0 ), sk.T[MelonAd.ControlWhalePLA.PKneeB] = $t2.$clone(), $t2);
                    sk.T[MelonAd.ControlWhalePLA.PAnkleF] = ($t3 = new pc.Vec2( rDownLeg.x + rDownLeg.z * 0.5, rFoot.y + rFoot.w * 0.5 ), sk.T[MelonAd.ControlWhalePLA.PAnkleB] = $t3.$clone(), $t3);
                    for (var b = 0; b < MelonAd.ControlWhalePLA.NBones; b = (b + 1) | 0) {
                        var a = sk.T[MelonAd.ControlWhalePLA.BoneA[b]].$clone(), e = sk.T[MelonAd.ControlWhalePLA.BoneB[b]].$clone();
                        sk.rest[b] = new pc.Vec2( e.x - a.x, -(e.y - a.y) );
                    }
                    sk.stand = rFoot.y + rFoot.w - sk.T[MelonAd.ControlWhalePLA.PHip].y;
                    sk.shoulderH = sk.T[MelonAd.ControlWhalePLA.PHip].y - sk.T[MelonAd.ControlWhalePLA.PShoulder].y;
                    this.skins.add(sk);
                }
            },
            /*MelonAd.ControlWhalePLA.BuildSkins end.*/

            /*MelonAd.ControlWhalePLA.NewChar start.*/
            NewChar: function (type, x, y) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#NewChar", this ); }

                if (this.skins.Count === 0) {
                    return null;
                }
                var sk = this.skins.getItem(UnityEngine.Random.value < this.melonSkinChance || this.skins.Count === 1 ? 0 : UnityEngine.Random.Range(1, this.skins.Count));
                var c = new MelonAd.ControlWhalePLA.Char();
                c.skin = sk;
                c.s = this.charScale * UnityEngine.Random.Range$1(0.92, 1.08);
                c.f = UnityEngine.Random.value < 0.5 ? -1.0 : 1.0;
                c.type = type;
                c.root = MelonAd.ControlWhalePLA.NewRect("Melon", this.charRoot);
                for (var i = 0; i < 14; i = (i + 1) | 0) {
                    var part = MelonAd.ControlWhalePLA.ImgPart[i];
                    var r = this.skinRects.getItem(((Bridge.Int.mul(sk.index, 9) + part) | 0)).$clone();
                    var im = MelonAd.ControlWhalePLA.NewImage(Bridge.toString(part), c.root, this.skinSprites.getItem(((Bridge.Int.mul(sk.index, 9) + part) | 0)));
                    im.sizeDelta = new pc.Vec2( r.z, r.w );
                    var a = sk.T[MelonAd.ControlWhalePLA.BoneA[MelonAd.ControlWhalePLA.ImgBone[i]]].$clone();
                    im.pivot = new pc.Vec2( (a.x - r.x) / r.z, (r.y + r.w - a.y) / r.w );
                    c.img[i] = im;
                    c.gfx[i] = im.GetComponent(UnityEngine.UI.Image);
                    if (MelonAd.ControlWhalePLA.ImgBack[i]) {
                        c.gfx[i].color = MelonAd.ControlWhalePLA.BackTint.$clone();
                    }
                }
                c.t = UnityEngine.Random.Range$1(0.0, 10.0);
                c.phase = UnityEngine.Random.Range$1(0.0, 6.28);
                c.turnT = UnityEngine.Random.Range$1(2.0, 6.0);
                if (type === 0) {
                    c.speed = UnityEngine.Random.Range$1(55.0, 95.0);
                    c.pos = new pc.Vec2( x, this.groundY + sk.stand * c.s - 4.0 );
                } else if (type === 1) {
                    c.speed = UnityEngine.Random.Range$1(40.0, 80.0);
                    c.baseY = y;
                    c.pos = new pc.Vec2( x, y );
                } else {
                    c.speed = UnityEngine.Random.Range$1(15.0, 35.0);
                    c.pos = new pc.Vec2( x, this.surfaceY - sk.shoulderH * c.s * 0.8 );
                }
                this.chars.add(c);
                this.PoseAlive(c, 0.0);
                this.RenderChar(c);
                return c;
            },
            /*MelonAd.ControlWhalePLA.NewChar end.*/

            /*MelonAd.ControlWhalePLA.SpawnInitial start.*/
            SpawnInitial: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#SpawnInitial", this ); }

                var half = this.worldHalf - 250.0;
                for (var i = 0; i < this.startMelons; i = (i + 1) | 0) {
                    var type = i % 3 === 0 ? 1 : (i % 5 === 4 ? 2 : 0);
                    var x = pc.math.lerp(-half, half, (i + UnityEngine.Random.Range$1(0.2, 0.8)) / this.startMelons);
                    if (Math.abs(x - this.whalePos.x) < 220.0) {
                        x += 260.0;
                    }
                    this.NewChar(type, x, UnityEngine.Random.Range$1(280.0, this.surfaceY - 330.0));
                }
            },
            /*MelonAd.ControlWhalePLA.SpawnInitial end.*/

            /*MelonAd.ControlWhalePLA.SpawnOffscreen start.*/
            SpawnOffscreen: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#SpawnOffscreen", this ); }

                var side = UnityEngine.Random.value < 0.5 ? -1.0 : 1.0;
                var x = this.cam.x + side * (this.canvasSize.x * 0.5 + UnityEngine.Random.Range$1(120.0, 320.0));
                if (Math.abs(x) > this.worldHalf - 150.0) {
                    x = this.cam.x - side * (this.canvasSize.x * 0.5 + UnityEngine.Random.Range$1(120.0, 320.0));
                }
                x = Math.max(-this.worldHalf + 150.0, Math.min(x, this.worldHalf - 150.0));
                var r = UnityEngine.Random.value;
                var type = r < 0.45 ? 0 : (r < 0.8 ? 1 : 2);
                var c = this.NewChar(type, x, UnityEngine.Random.Range$1(280.0, this.surfaceY - 330.0));
                if (c != null) {
                    c.f = x > this.cam.x ? -1.0 : 1.0;
                }
            },
            /*MelonAd.ControlWhalePLA.SpawnOffscreen end.*/

            /*MelonAd.ControlWhalePLA.UpdateChars start.*/
            UpdateChars: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#UpdateChars", this ); }

                if (dt <= 0.0) {
                    return;
                }
                var alive = 0, deadCount = 0;
                for (var i = (this.chars.Count - 1) | 0; i >= 0; i = (i - 1) | 0) {
                    var c = this.chars.getItem(i);
                    if (c.dead) {
                        deadCount = (deadCount + 1) | 0;
                        this.UpdateDead(c, dt);
                        if (c.fading) {
                            c.alpha -= dt * 1.5;
                            for (var k = 0; k < 14; k = (k + 1) | 0) {
                                var col = c.gfx[k].color.$clone();
                                col.a = UnityEngine.Mathf.Max(0.0, c.alpha);
                                c.gfx[k].color = col.$clone();
                            }
                            if (c.alpha <= 0.0) {
                                UnityEngine.MonoBehaviour.Destroy(c.root.gameObject);
                                this.chars.removeAt(i);
                                continue;
                            }
                        }
                    } else {
                        alive = (alive + 1) | 0;
                        this.UpdateAlive(c, dt);
                        if (!c.dead && this.state === MelonAd.ControlWhalePLA.State.Play) {
                            this.TryHit(c);
                        }
                    }
                    this.RenderChar(c);
                }

                // keep the seabed readable: fade the oldest corpses
                if (deadCount > 12) {
                    for (var i1 = 0; i1 < this.chars.Count; i1 = (i1 + 1) | 0) {
                        if (this.chars.getItem(i1).dead && !this.chars.getItem(i1).fading) {
                            this.chars.getItem(i1).fading = true;
                            break;
                        }
                    }
                }

                if (this.state !== MelonAd.ControlWhalePLA.State.Upgrade) {
                    this.spawnTimer -= dt;
                    if (alive < this.minAlive && this.spawnTimer <= 0.0) {
                        this.spawnTimer = 0.6;
                        this.SpawnOffscreen();
                    }
                }
            },
            /*MelonAd.ControlWhalePLA.UpdateChars end.*/

            /*MelonAd.ControlWhalePLA.UpdateAlive start.*/
            UpdateAlive: function (c, dt) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#UpdateAlive", this ); }

                c.t += dt;
                var toWhale = c.pos.$clone().sub( this.mouthPos );
                var fear = toWhale.lengthSq() < 313600.0 || (c.pos.$clone().sub( this.whalePos )).lengthSq() < 176400.0;
                if (fear) {
                    c.fearT = 0.8;
                } else {
                    c.fearT -= dt;
                }
                var scared = c.fearT > 0.0;
                var edge = this.worldHalf - 160.0;

                if (c.type === 0) {
                    c.turnT -= dt;
                    if (scared) {
                        c.f = toWhale.x >= 0.0 ? 1.0 : -1.0;
                    } else {
                        if (c.turnT <= 0.0) {
                            c.turnT = UnityEngine.Random.Range$1(2.5, 6.0);
                            if (UnityEngine.Random.value < 0.5) {
                                c.f = -c.f;
                            }
                        }
                    }
                    if (c.pos.x > edge) {
                        c.f = -1.0;
                    }
                    if (c.pos.x < -edge) {
                        c.f = 1.0;
                    }
                    var v = scared ? 230.0 : c.speed;
                    c.pos.x += c.f * v * dt;
                    c.phase += dt * (scared ? 13.0 : 6.5);
                    c.pos.y = this.groundY + c.skin.stand * c.s - 4.0;
                } else if (c.type === 1) {
                    c.turnT -= dt;
                    if (scared) {
                        c.f = toWhale.x >= 0.0 ? 1.0 : -1.0;
                    } else {
                        if (c.turnT <= 0.0) {
                            c.turnT = UnityEngine.Random.Range$1(3.0, 7.0);
                            if (UnityEngine.Random.value < 0.4) {
                                c.f = -c.f;
                            }
                        }
                    }
                    if (c.pos.x > edge) {
                        c.f = -1.0;
                    }
                    if (c.pos.x < -edge) {
                        c.f = 1.0;
                    }
                    c.pos.x += c.f * (scared ? 170.0 : c.speed) * dt;
                    c.pos.y = c.baseY + Math.sin(c.t * 1.6) * 26.0;
                    c.phase += dt * (scared ? 9.0 : 4.5);
                } else {
                    if (c.pos.x > edge) {
                        c.f = -1.0;
                    }
                    if (c.pos.x < -edge) {
                        c.f = 1.0;
                    }
                    if (scared) {
                        c.f = toWhale.x >= 0.0 ? 1.0 : -1.0;
                    }
                    c.pos.x += c.f * (scared ? 90.0 : c.speed) * dt;
                    c.pos.y = this.surfaceY - c.skin.shoulderH * c.s * 0.8 + Math.sin(c.t * 2.3) * 9.0;
                    c.phase += dt * (scared ? 12.0 : 7.0);
                }
                this.PoseAlive(c, scared ? 1.0 : 0.0);
            },
            /*MelonAd.ControlWhalePLA.UpdateAlive end.*/

            /*MelonAd.ControlWhalePLA.PoseAlive start.*/
            PoseAlive: function (c, fear) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#PoseAlive", this ); }

                var ph = c.phase;
                var sn = Math.sin(ph);
                if (c.type === 0) {
                    var bob = Math.abs(Math.cos(ph)) * 5.0;
                    var swing = fear > 0.0 ? 38.0 : 26.0;
                    var armA = fear > 0.0 ? 150.0 + 25.0 * Math.sin(ph * 1.3) : -22.0 * sn;
                    var armB = fear > 0.0 ? 140.0 - 25.0 * Math.sin(ph * 1.3 + 1.0) : 22.0 * sn;
                    this.Pose(c, c.pos.$clone().add( new pc.Vec2( 0.0, bob ) ), fear > 0.0 ? 12.0 : 4.0, 0.0, armA, 18.0, armB, 18.0, swing * sn, UnityEngine.Mathf.Max(0.0, 45.0 * Math.sin(ph + 1.2)), -swing * sn, UnityEngine.Mathf.Max(0.0, 45.0 * Math.sin(ph + 1.2 + UnityEngine.Mathf.PI)));
                } else if (c.type === 1) {
                    // swimming forwards: body almost horizontal, windmill arms, flutter kick
                    var stroke = ph * UnityEngine.Mathf.Rad2Deg;
                    this.Pose(c, c.pos, 68.0 + 4.0 * sn, -25.0, stroke, 10.0, stroke + 180.0, 10.0, -68.0 + 16.0 * sn, 10.0, -68.0 - 16.0 * sn, 10.0);
                } else {
                    // treading water / panicking at the surface
                    var wave = 30.0 * sn;
                    this.Pose(c, c.pos, 6.0 * Math.sin(ph * 0.5), 0.0, 140.0 + wave, 20.0, 120.0 - wave, 20.0, 18.0 * sn, 20.0, -18.0 * sn, 20.0);
                }
            },
            /*MelonAd.ControlWhalePLA.PoseAlive end.*/

            /*MelonAd.ControlWhalePLA.RV start.*/
            RV: function (c, bone) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#RV", this ); }

                var $t;
                var r = ($t = c.skin.rest)[bone].$clone();
                return new pc.Vec2( r.x * c.f * c.s, r.y * c.s );
            },
            /*MelonAd.ControlWhalePLA.RV end.*/

            /*MelonAd.ControlWhalePLA.Pose start.*/
            Pose: function (c, hip, lean, nod, aF1, aF2, aB1, aB2, lF1, lF2, lB1, lB2) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#Pose", this ); }

                var f = c.f;
                var p = c.p;
                p[MelonAd.ControlWhalePLA.PHip] = hip.$clone();
                p[MelonAd.ControlWhalePLA.PShoulder] = hip.$clone().add( MelonAd.ControlWhalePLA.Rot(this.RV(c, 0), -f * lean) );
                p[MelonAd.ControlWhalePLA.PHead] = p[MelonAd.ControlWhalePLA.PShoulder].$clone().add( MelonAd.ControlWhalePLA.Rot(this.RV(c, 1), -f * (lean + nod)) );
                p[MelonAd.ControlWhalePLA.PElbowF] = p[MelonAd.ControlWhalePLA.PShoulder].$clone().add( MelonAd.ControlWhalePLA.Rot(this.RV(c, 2), f * aF1) );
                p[MelonAd.ControlWhalePLA.PHandF] = p[MelonAd.ControlWhalePLA.PElbowF].$clone().add( MelonAd.ControlWhalePLA.Rot(this.RV(c, 3), f * (aF1 + aF2)) );
                p[MelonAd.ControlWhalePLA.PElbowB] = p[MelonAd.ControlWhalePLA.PShoulder].$clone().add( MelonAd.ControlWhalePLA.Rot(this.RV(c, 4), f * aB1) );
                p[MelonAd.ControlWhalePLA.PHandB] = p[MelonAd.ControlWhalePLA.PElbowB].$clone().add( MelonAd.ControlWhalePLA.Rot(this.RV(c, 5), f * (aB1 + aB2)) );
                p[MelonAd.ControlWhalePLA.PKneeF] = hip.$clone().add( MelonAd.ControlWhalePLA.Rot(this.RV(c, 6), f * lF1) );
                p[MelonAd.ControlWhalePLA.PAnkleF] = p[MelonAd.ControlWhalePLA.PKneeF].$clone().add( MelonAd.ControlWhalePLA.Rot(this.RV(c, 7), f * (lF1 - lF2)) );
                p[MelonAd.ControlWhalePLA.PKneeB] = hip.$clone().add( MelonAd.ControlWhalePLA.Rot(this.RV(c, 8), f * lB1) );
                p[MelonAd.ControlWhalePLA.PAnkleB] = p[MelonAd.ControlWhalePLA.PKneeB].$clone().add( MelonAd.ControlWhalePLA.Rot(this.RV(c, 9), f * (lB1 - lB2)) );
            },
            /*MelonAd.ControlWhalePLA.Pose end.*/

            /*MelonAd.ControlWhalePLA.RenderChar start.*/
            RenderChar: function (c) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#RenderChar", this ); }

                var $t;
                for (var i = 0; i < 14; i = (i + 1) | 0) {
                    var b = MelonAd.ControlWhalePLA.ImgBone[i];
                    var a = c.p[MelonAd.ControlWhalePLA.BoneA[b]].$clone();
                    var cur = c.p[MelonAd.ControlWhalePLA.BoneB[b]].$clone().sub( a );
                    var rest = ($t = c.skin.rest)[b].$clone();
                    rest.x *= c.f;
                    var ang = (Math.atan2(cur.y, cur.x) - Math.atan2(rest.y, rest.x)) * UnityEngine.Mathf.Rad2Deg;
                    var r = c.img[i];
                    r.anchoredPosition = a.$clone();
                    r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, ang );
                    r.localScale = new pc.Vec3( c.f * c.s, c.s, 1.0 );
                }
            },
            /*MelonAd.ControlWhalePLA.RenderChar end.*/

            /*MelonAd.ControlWhalePLA.TryHit start.*/
            TryHit: function (c) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#TryHit", this ); }

                for (var k = 0; k < this.circC.length; k = (k + 1) | 0) {
                    var r = this.circR[k] + 18.0;
                    var r2 = r * r;
                    if ((c.p[MelonAd.ControlWhalePLA.PHead].$clone().sub( this.circC[k] )).lengthSq() < r2 || (c.p[MelonAd.ControlWhalePLA.PShoulder].$clone().sub( this.circC[k] )).lengthSq() < r2 || (c.p[MelonAd.ControlWhalePLA.PHip].$clone().sub( this.circC[k] )).lengthSq() < r2 || (c.p[MelonAd.ControlWhalePLA.PKneeF].$clone().sub( this.circC[k] )).lengthSq() < r2 || (c.p[MelonAd.ControlWhalePLA.PAnkleF].$clone().sub( this.circC[k] )).lengthSq() < r2) {
                        this.Kill(c, this.circC[k]);
                        return;
                    }
                }
            },
            /*MelonAd.ControlWhalePLA.TryHit end.*/

            /*MelonAd.ControlWhalePLA.Kill start.*/
            Kill: function (c, from) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#Kill", this ); }

                c.dead = true;
                c.deadT = 0.0;
                c.bleedT = 0.0;
                var center = (c.p[MelonAd.ControlWhalePLA.PShoulder].$clone().add( c.p[MelonAd.ControlWhalePLA.PHip] )).scale( 0.5 );
                var away = (center.$clone().sub( from ));
                away = away.lengthSq() > 1.0 ? away.clone().normalize().$clone() : pc.Vec2.UP.clone();
                var baseV = this.whaleVel.$clone().scale( 0.75 ).add( away.$clone().scale( 520.0 ) ).add( new pc.Vec2( 0.0, 260.0 ) );
                var spin = UnityEngine.Random.Range$1(-1.0, 1.0) * 420.0;
                for (var i = 0; i < MelonAd.ControlWhalePLA.NP; i = (i + 1) | 0) {
                    var rel = c.p[i].$clone().sub( center );
                    c.v[i] = baseV.$clone().add( new pc.Vec2( -rel.y, rel.x ).clone().normalize().$clone().scale( spin ).scale( (rel.length() / 120.0) ) ).add( UnityEngine.Random.insideUnitCircle.$clone().scale( 140.0 ) );
                }
                this.Blood(center, 1.0);
                this.PlaySfx(this.hitSfx, UnityEngine.Random.Range$1(0.9, 1.1));
                if (this.deathSfx.Count > 0) {
                    this.PlaySfx(this.deathSfx.getItem(UnityEngine.Random.Range(0, this.deathSfx.Count)), UnityEngine.Random.Range$1(0.92, 1.1));
                }
                this.jawSnap = 0.18;
                this.shake = UnityEngine.Mathf.Max(this.shake, 16.0);
                c.root.SetSiblingIndex(0); // corpses behind the living

                this.kills = (this.kills + 1) | 0;
                this.hudPop = 1.0;
                this.RefreshHud();
                if (this.kills === this.upgradeAt && this.state !== MelonAd.ControlWhalePLA.State.Upgrade && this.upgradeDelay < 0.0) {
                    this.upgradeDelay = 0.7;
                    this.targetTimeScale = 0.35;
                }
            },
            /*MelonAd.ControlWhalePLA.Kill end.*/

            /*MelonAd.ControlWhalePLA.UpdateDead start.*/
            UpdateDead: function (c, dt) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#UpdateDead", this ); }

                var $t, $t1, $t2;
                c.deadT += dt;
                var sub = 2;
                var h = dt / sub;
                var p = c.p, v = c.v, prev = c.prev;
                var headR = 60.0 * c.s, footR = 12.0;
                for (var s = 0; s < sub; s = (s + 1) | 0) {
                    for (var i = 0; i < MelonAd.ControlWhalePLA.NP; i = (i + 1) | 0) {
                        prev[i] = p[i].$clone();
                        var water = p[i].y < this.surfaceY;
                        v[i].y -= (water ? 650.0 : 2300.0) * h;
                        var damp = water ? 1.0 - 1.6 * h : 1.0 - 0.1 * h;
                        v[i] = v[i].$clone().scale( damp );
                        p[i] = p[i].$clone().add( v[i].$clone().scale( h ) );
                    }
                    for (var it = 0; it < 4; it = (it + 1) | 0) {
                        for (var b = 0; b < MelonAd.ControlWhalePLA.NBones; b = (b + 1) | 0) {
                            MelonAd.ControlWhalePLA.Stick(p, MelonAd.ControlWhalePLA.BoneA[b], MelonAd.ControlWhalePLA.BoneB[b], ($t = c.skin.rest)[b].length() * c.s);
                        }
                        MelonAd.ControlWhalePLA.Stick(p, MelonAd.ControlWhalePLA.PHead, MelonAd.ControlWhalePLA.PHip, (($t1 = c.skin.T)[MelonAd.ControlWhalePLA.PHip].$clone().sub( ($t2 = c.skin.T)[MelonAd.ControlWhalePLA.PHead] )).length() * c.s);
                        for (var i1 = 0; i1 < MelonAd.ControlWhalePLA.NP; i1 = (i1 + 1) | 0) {
                            var r = i1 === MelonAd.ControlWhalePLA.PHead ? headR : footR;
                            if (p[i1].y < this.groundY + r) {
                                p[i1].y = this.groundY + r;
                            }
                            // shoved by the whale body
                            for (var k = 0; k < this.circC.length; k = (k + 1) | 0) {
                                var d = p[i1].$clone().sub( this.circC[k] );
                                var rr = this.circR[k] * 0.9;
                                var m2 = d.lengthSq();
                                if (m2 < rr * rr && m2 > 0.01) {
                                    p[i1] = this.circC[k].$clone().add( d.$clone().scale( 1.0 / ( Math.sqrt(m2) ) ).scale( rr ) );
                                }
                            }
                        }
                    }
                    for (var i2 = 0; i2 < MelonAd.ControlWhalePLA.NP; i2 = (i2 + 1) | 0) {
                        v[i2] = (p[i2].$clone().sub( prev[i2] )).scale( 1.0 / ( h ) );
                        var r1 = i2 === MelonAd.ControlWhalePLA.PHead ? headR : footR;
                        if (p[i2].y <= this.groundY + r1 + 0.5) {
                            v[i2].x *= 0.8;
                        }
                        if (v[i2].lengthSq() > 6760000.0) {
                            v[i2] = v[i2].clone().normalize().$clone().scale( 2600.0 );
                        }
                    }
                }

                // bleeding clouds for a moment
                if (c.deadT < 2.2) {
                    c.bleedT -= dt;
                    if (c.bleedT <= 0.0) {
                        c.bleedT = 0.2;
                        var at = c.p[UnityEngine.Random.value < 0.5 ? MelonAd.ControlWhalePLA.PShoulder : MelonAd.ControlWhalePLA.PHead].$clone();
                        this.SpawnParticle(this.bubbleSprite, at.$clone().add( UnityEngine.Random.insideUnitCircle.$clone().scale( 10.0 ) ), UnityEngine.Random.insideUnitCircle.$clone().scale( 30.0 ).add( new pc.Vec2( 0.0, 20.0 ) ), UnityEngine.Random.Range$1(1.2, 2.0), UnityEngine.Random.Range$1(0.35, 0.6), UnityEngine.Random.Range$1(1.3, 2.1), 0.0, 2.0, new pc.Color( MelonAd.ControlWhalePLA.BloodColor.$clone().r, MelonAd.ControlWhalePLA.BloodColor.$clone().g, MelonAd.ControlWhalePLA.BloodColor.$clone().b, 0.6 ), new pc.Color( 0.45, 0.02, 0.04, 0.0 ), UnityEngine.Random.Range$1(-60.0, 60.0));
                    }
                }
            },
            /*MelonAd.ControlWhalePLA.UpdateDead end.*/

            /*MelonAd.ControlWhalePLA.BuildDecor start.*/
            BuildDecor: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#BuildDecor", this ); }

                var half = 2600.0;
                for (var x = -half; x < half; x += UnityEngine.Random.Range$1(260.0, 420.0)) {
                    var tall = UnityEngine.Random.value < 0.45;
                    var sp = tall ? this.weedTall : (UnityEngine.Random.value < 0.5 ? this.weedSmallA : this.weedSmallB);
                    if (sp == null) {
                        continue;
                    }
                    var front = !tall && UnityEngine.Random.value < 0.35;
                    var r = MelonAd.ControlWhalePLA.NewImage("Weed", front ? this.weedFrontRoot : this.weedBackRoot, sp);
                    var sc = MelonAd.ControlWhalePLA.K * (tall ? UnityEngine.Random.Range$1(0.75, 1.15) : UnityEngine.Random.Range$1(0.9, 1.4));
                    r.sizeDelta = sp.rect.size.$clone();
                    r.pivot = new pc.Vec2( 0.5, 0.02 );
                    r.anchoredPosition = new pc.Vec2( x + UnityEngine.Random.Range$1(-60.0, 60.0), this.groundY - 6.0 );
                    r.localScale = new pc.Vec3( UnityEngine.Random.value < 0.5 ? -sc : sc, sc, 1.0 );
                    var w = new MelonAd.ControlWhalePLA.Weed();
                    w.r = r;
                    w.phase = UnityEngine.Random.Range$1(0.0, 6.28);
                    w.amp = tall ? 4.0 : 7.0;
                    this.weeds.add(w);
                }

                if (this.fishSprite != null) {
                    for (var i = 0; i < 9; i = (i + 1) | 0) {
                        var f = new MelonAd.ControlWhalePLA.Fish();
                        f.r = MelonAd.ControlWhalePLA.NewImage("Fish", this.fishRoot, this.fishSprite);
                        f.r.sizeDelta = this.fishSprite.rect.size.$clone();
                        f.size = MelonAd.ControlWhalePLA.K * UnityEngine.Random.Range$1(0.9, 1.4);
                        f.pos = new pc.Vec2( UnityEngine.Random.Range$1(-half, half), UnityEngine.Random.Range$1(200.0, this.surfaceY - 150.0) );
                        f.baseY = f.pos.y;
                        f.vx = UnityEngine.Random.Range$1(60.0, 120.0) * (UnityEngine.Random.value < 0.5 ? -1.0 : 1.0);
                        f.t = UnityEngine.Random.Range$1(0.0, 10.0);
                        this.fishes.add(f);
                    }
                }
            },
            /*MelonAd.ControlWhalePLA.BuildDecor end.*/

            /*MelonAd.ControlWhalePLA.UpdateFish start.*/
            UpdateFish: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#UpdateFish", this ); }

                var $t;
                var half = this.worldHalf + 300.0;
                for (var i = 0; i < this.fishes.Count; i = (i + 1) | 0) {
                    var f = this.fishes.getItem(i);
                    f.t += dt;
                    var d = f.pos.$clone().sub( this.whalePos );
                    if (d.lengthSq() < 176400.0) {
                        f.vx = ($t = d.x === 0.0 ? 1.0 : d.x, ($t === 0 ? 1 : Math.sign($t))) * 380.0;
                        f.baseY = Math.max(150.0, Math.min(f.baseY + (d.y === 0 ? 1 : Math.sign(d.y)) * 120.0 * dt, this.surfaceY - 120.0));
                    } else {
                        f.vx = UnityEngine.Mathf.MoveTowards(f.vx, (f.vx === 0 ? 1 : Math.sign(f.vx)) * 90.0, 200.0 * dt);
                    }
                    f.pos.x += f.vx * dt;
                    if (f.pos.x > half) {
                        f.pos.x = -half;
                    }
                    if (f.pos.x < -half) {
                        f.pos.x = half;
                    }
                    f.pos.y = f.baseY + Math.sin(f.t * 1.3) * 18.0;
                    f.r.anchoredPosition = f.pos.$clone();
                    // art faces left
                    f.r.localScale = new pc.Vec3( f.vx > 0.0 ? -f.size : f.size, f.size, 1.0 );
                }
            },
            /*MelonAd.ControlWhalePLA.UpdateFish end.*/

            /*MelonAd.ControlWhalePLA.UpdateWeeds start.*/
            UpdateWeeds: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#UpdateWeeds", this ); }

                for (var i = 0; i < this.weeds.Count; i = (i + 1) | 0) {
                    var w = this.weeds.getItem(i);
                    var a = Math.sin(this.elapsed * 1.3 + w.phase) * w.amp;
                    var dx = w.r.anchoredPosition.x - this.whalePos.x;
                    if (Math.abs(dx) < 300.0 && this.whalePos.y < 700.0) {
                        a += (dx === 0 ? 1 : Math.sign(dx)) * -10.0 * (1.0 - Math.abs(dx) / 300.0);
                    }
                    w.r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, a );
                }
            },
            /*MelonAd.ControlWhalePLA.UpdateWeeds end.*/

            /*MelonAd.ControlWhalePLA.UpdateAmbient start.*/
            UpdateAmbient: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#UpdateAmbient", this ); }

                this.ambientT -= dt;
                if (this.ambientT > 0.0) {
                    return;
                }
                this.ambientT = UnityEngine.Random.Range$1(0.15, 0.35);
                var at = new pc.Vec2( this.cam.x + UnityEngine.Random.Range$1(-0.5, 0.5) * this.canvasSize.x, this.groundY + UnityEngine.Random.Range$1(10.0, 80.0) );
                this.Bubble(at, UnityEngine.Random.Range$1(6.0, 14.0));
            },
            /*MelonAd.ControlWhalePLA.UpdateAmbient end.*/

            /*MelonAd.ControlWhalePLA.UpdateCamera start.*/
            UpdateCamera: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#UpdateCamera", this ); }

                var H = this.canvasSize.y, W = this.canvasSize.x;
                var minY = this.groundY - 230.0 + H * 0.5;
                var maxY = UnityEngine.Mathf.Max(minY, this.surfaceY + 1500.0 - H * 0.5);
                var ty = Math.max(minY, Math.min(minY + UnityEngine.Mathf.Max(0.0, this.whalePos.y - (this.surfaceY - 200.0)) * 0.9, maxY));
                var lim = UnityEngine.Mathf.Max(0.0, this.worldHalf - W * 0.5);
                var tx = Math.max(-lim, Math.min(this.whalePos.x + MelonAd.ControlWhalePLA.Dir(this.heading).x * 160.0, lim));
                if (!this.camInit) {
                    this.cam = new pc.Vec2( tx, ty );
                    this.camInit = true;
                }
                this.cam.x = pc.math.lerp(this.cam.x, tx, 1.0 - UnityEngine.Mathf.Exp(-3.0 * dt));
                this.cam.y = pc.math.lerp(this.cam.y, ty, 1.0 - UnityEngine.Mathf.Exp(-4.0 * dt));

                this.shake = UnityEngine.Mathf.MoveTowards(this.shake, 0.0, dt * 60.0);
                var off = this.shake > 0.0 ? UnityEngine.Random.insideUnitCircle.$clone().scale( this.shake ) : pc.Vec2.ZERO.clone();
                this.world.anchoredPosition = this.cam.$clone().scale( -1 ).add( off );
            },
            /*MelonAd.ControlWhalePLA.UpdateCamera end.*/

            /*MelonAd.ControlWhalePLA.UpdateTutorial start.*/
            UpdateTutorial: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#UpdateTutorial", this ); }

                var show = this.state === MelonAd.ControlWhalePLA.State.Tutorial || (this.state === MelonAd.ControlWhalePLA.State.Play && !this.pressing && this.elapsed - this.lastInputTime > 3.5);
                this.tutAlpha = UnityEngine.Mathf.MoveTowards(this.tutAlpha, show ? 1.0 : 0.0, dt * 4.0);
                this.tutAngle += dt * 1.05;
                var c = new pc.Vec2( this.canvasSize.x * 0.5, 470.0 );
                var k = c.$clone().add( new pc.Vec2( Math.cos(this.tutAngle), Math.sin(this.tutAngle) ).scale( 95.0 ) );
                if (UnityEngine.Component.op_Inequality(this.tutRing, null)) {
                    this.tutRing.anchoredPosition = c.$clone();
                    MelonAd.ControlWhalePLA.SetAlphaTree(this.tutRing, this.tutAlpha * 0.9);
                }
                if (UnityEngine.Component.op_Inequality(this.tutKnob, null)) {
                    this.tutKnob.anchoredPosition = k.$clone();
                    MelonAd.ControlWhalePLA.SetAlphaTree(this.tutKnob, this.tutAlpha);
                }
                if (UnityEngine.Component.op_Inequality(this.tutHand, null)) {
                    this.tutHand.anchoredPosition = k.$clone();
                    MelonAd.ControlWhalePLA.SetAlphaTree(this.tutHand, this.tutAlpha);
                }

                // hints: CONTROL THE WHALE -> CATCH 15 MELONS
                if (UnityEngine.MonoBehaviour.op_Inequality(this.hintControl, null)) {
                    var a = this.hintControl.color.a;
                    a = UnityEngine.Mathf.MoveTowards(a, this.state === MelonAd.ControlWhalePLA.State.Tutorial ? 1.0 : 0.0, dt * 3.0);
                    MelonAd.ControlWhalePLA.SetAlpha(this.hintControl, a);
                    this.hintControl.rectTransform.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1.0 + 0.04 * Math.sin(this.elapsed * 5.0)) );
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.hintCatch, null) && this.hintCatchT >= 0.0) {
                    this.hintCatchT += dt;
                    var a1 = this.hintCatchT < 0.3 ? this.hintCatchT / 0.3 : (this.hintCatchT < 3.0 ? 1.0 : UnityEngine.Mathf.Max(0.0, 1.0 - (this.hintCatchT - 3.0) / 0.4));
                    if (this.state === MelonAd.ControlWhalePLA.State.Upgrade) {
                        a1 = 0.0;
                    }
                    MelonAd.ControlWhalePLA.SetAlpha(this.hintCatch, a1);
                    var pop = this.hintCatchT < 0.3 ? pc.math.lerp(1.4, 1.0, this.hintCatchT / 0.3) : 1.0;
                    this.hintCatch.rectTransform.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( pop );
                }
            },
            /*MelonAd.ControlWhalePLA.UpdateTutorial end.*/

            /*MelonAd.ControlWhalePLA.RefreshHud start.*/
            RefreshHud: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#RefreshHud", this ); }

                if (this.digits.Count < 10 || UnityEngine.MonoBehaviour.op_Equality(this.digitOnes, null)) {
                    return;
                }
                var n = UnityEngine.Mathf.Max(0, ((this.targetCount - this.kills) | 0));
                var tens = (Bridge.Int.div(n, 10)) | 0, ones = n % 10;
                this.digitTens.gameObject.SetActive(tens > 0);
                this.digitTens.sprite = this.digits.getItem(UnityEngine.Mathf.Min(9, tens));
                this.digitOnes.sprite = this.digits.getItem(ones);
                var st = this.digitTens.sprite.rect.size.$clone().scale( MelonAd.ControlWhalePLA.K ), so = this.digitOnes.sprite.rect.size.$clone().scale( MelonAd.ControlWhalePLA.K );
                var si = this.hudIcon.sprite != null ? this.hudIcon.sprite.rect.size.$clone().scale( MelonAd.ControlWhalePLA.K ) : new pc.Vec2( 90.0, 160.0 );
                this.digitTens.rectTransform.sizeDelta = st.$clone();
                this.digitOnes.rectTransform.sizeDelta = so.$clone();
                this.hudIcon.rectTransform.sizeDelta = si.$clone();
                var gap = 22.0;
                var w = si.x + gap + (tens > 0 ? st.x + 6.0 : 0.0) + so.x;
                var x = -w * 0.5;
                this.hudIcon.rectTransform.anchoredPosition = new pc.Vec2( x + si.x * 0.5, 0.0 );
                x += si.x + gap;
                if (tens > 0) {
                    this.digitTens.rectTransform.anchoredPosition = new pc.Vec2( x + st.x * 0.5, -10.0 );
                    x += st.x + 6.0;
                }
                this.digitOnes.rectTransform.anchoredPosition = new pc.Vec2( x + so.x * 0.5, -10.0 );
            },
            /*MelonAd.ControlWhalePLA.RefreshHud end.*/

            /*MelonAd.ControlWhalePLA.UpdateHud start.*/
            UpdateHud: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#UpdateHud", this ); }

                this.hudAlpha = UnityEngine.Mathf.MoveTowards(this.hudAlpha, this.started && this.state !== MelonAd.ControlWhalePLA.State.Upgrade ? 1.0 : 0.0, dt * 4.0);
                this.ApplyHudAlpha();
                this.hudPop = UnityEngine.Mathf.MoveTowards(this.hudPop, 0.0, dt * 4.0);
                if (UnityEngine.Component.op_Inequality(this.hud, null)) {
                    this.hud.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1.0 + 0.35 * this.hudPop * this.hudPop) );
                }
            },
            /*MelonAd.ControlWhalePLA.UpdateHud end.*/

            /*MelonAd.ControlWhalePLA.ApplyHudAlpha start.*/
            ApplyHudAlpha: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#ApplyHudAlpha", this ); }

                MelonAd.ControlWhalePLA.SetAlpha(this.hudIcon, this.hudAlpha);
                MelonAd.ControlWhalePLA.SetAlpha(this.digitTens, this.hudAlpha);
                MelonAd.ControlWhalePLA.SetAlpha(this.digitOnes, this.hudAlpha);
            },
            /*MelonAd.ControlWhalePLA.ApplyHudAlpha end.*/

            /*MelonAd.ControlWhalePLA.ShowUpgrade start.*/
            ShowUpgrade: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#ShowUpgrade", this ); }

                if (this.state === MelonAd.ControlWhalePLA.State.Upgrade) {
                    return;
                }
                this.upgradeDelay = -1.0;
                this.state = MelonAd.ControlWhalePLA.State.Upgrade;
                this.upgradeT = 0.0;
                this.targetTimeScale = 0.25;
                this.pressing = false;
                if (UnityEngine.Component.op_Inequality(this.joyBase, null)) {
                    this.joyBase.gameObject.SetActive(false);
                }
                if (UnityEngine.Component.op_Inequality(this.joyKnob, null)) {
                    this.joyKnob.gameObject.SetActive(false);
                }
                if (UnityEngine.GameObject.op_Inequality(this.upgradePanel, null)) {
                    this.upgradePanel.SetActive(true);
                }
                this.PlaySfx(this.upgradeSfx, 1.0);
                MelonAd.LunaBridge.GameEnded();
                this.UpdateUpgrade(0.0);
            },
            /*MelonAd.ControlWhalePLA.ShowUpgrade end.*/

            /*MelonAd.ControlWhalePLA.UpdateUpgrade start.*/
            UpdateUpgrade: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#UpdateUpgrade", this ); }

                if (this.state !== MelonAd.ControlWhalePLA.State.Upgrade) {
                    return;
                }
                this.upgradeT += dt;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.upgradeDim, null)) {
                    MelonAd.ControlWhalePLA.SetAlpha(this.upgradeDim, Math.max(0, Math.min(1, this.upgradeT / 0.35)) * 0.62);
                }
                if (UnityEngine.Component.op_Inequality(this.upgradeCard, null)) {
                    var t = Math.max(0, Math.min(1, this.upgradeT / 0.5));
                    var s = MelonAd.ControlWhalePLA.BackOut(t);
                    s *= 1.0 + 0.045 * Math.sin(UnityEngine.Mathf.Max(0.0, this.upgradeT - 0.5) * 5.5);
                    this.upgradeCard.localScale = new pc.Vec3( s, s, 1.0 );
                }
                if (UnityEngine.Component.op_Inequality(this.upgradeFinger, null)) {
                    var a = Math.max(0, Math.min(1, (this.upgradeT - 0.5) / 0.25));
                    MelonAd.ControlWhalePLA.SetAlphaTree(this.upgradeFinger, a);
                    var tap = Math.abs(Math.sin(this.upgradeT * 4.0));
                    this.upgradeFinger.anchoredPosition = new pc.Vec2( 150.0 + tap * 26.0, -220.0 - tap * 30.0 );
                    var fs = 1.0 - 0.12 * (1.0 - tap);
                    this.upgradeFinger.localScale = new pc.Vec3( fs, fs, 1.0 );
                }
            },
            /*MelonAd.ControlWhalePLA.UpdateUpgrade end.*/

            /*MelonAd.ControlWhalePLA.Splash start.*/
            Splash: function (at, power) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#Splash", this ); }

                for (var i = 0; i < 22; i = (i + 1) | 0) {
                    var v = new pc.Vec2( UnityEngine.Random.Range$1(-420.0, 420.0), UnityEngine.Random.Range$1(350.0, 1100.0) * power );
                    this.SpawnParticle(this.bubbleSprite, at.$clone().add( new pc.Vec2( UnityEngine.Random.Range$1(-90.0, 90.0), 0.0 ) ), v, UnityEngine.Random.Range$1(0.6, 1.0), UnityEngine.Random.Range$1(0.35, 0.7), UnityEngine.Random.Range$1(0.15, 0.3), 2000.0, 0.4, new pc.Color( 1.0, 1.0, 1.0, 0.9 ), new pc.Color( 0.8, 0.95, 1.0, 0.0 ), 0.0);
                }
                for (var i1 = 0; i1 < 10; i1 = (i1 + 1) | 0) {
                    this.Bubble(at.$clone().add( new pc.Vec2( UnityEngine.Random.Range$1(-120.0, 120.0), UnityEngine.Random.Range$1(-160.0, -20.0) ) ), UnityEngine.Random.Range$1(10.0, 26.0));
                }
            },
            /*MelonAd.ControlWhalePLA.Splash end.*/

            /*MelonAd.ControlWhalePLA.Bubble start.*/
            Bubble: function (at, size) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#Bubble", this ); }

                var sc = size / 70.0;
                this.SpawnParticle(this.bubbleSprite, at, new pc.Vec2( UnityEngine.Random.Range$1(-20.0, 20.0), UnityEngine.Random.Range$1(120.0, 220.0) ), UnityEngine.Random.Range$1(1.2, 2.2), sc, sc * 1.25, -60.0, 0.5, new pc.Color( 0.85, 1.0, 1.0, 0.45 ), new pc.Color( 0.85, 1.0, 1.0, 0.0 ), 0.0);
            },
            /*MelonAd.ControlWhalePLA.Bubble end.*/

            /*MelonAd.ControlWhalePLA.Blood start.*/
            Blood: function (at, power) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#Blood", this ); }

                for (var i = 0; i < 12; i = (i + 1) | 0) {
                    var v = UnityEngine.Random.insideUnitCircle.$clone().scale( 520.0 ).scale( power );
                    this.SpawnParticle(this.bubbleSprite, at.$clone().add( UnityEngine.Random.insideUnitCircle.$clone().scale( 20.0 ) ), v, UnityEngine.Random.Range$1(0.9, 1.8), UnityEngine.Random.Range$1(0.45, 0.8), UnityEngine.Random.Range$1(1.6, 2.8), 80.0, 3.0, new pc.Color( MelonAd.ControlWhalePLA.BloodColor.$clone().r, MelonAd.ControlWhalePLA.BloodColor.$clone().g, MelonAd.ControlWhalePLA.BloodColor.$clone().b, 0.75 ), new pc.Color( 0.4, 0.02, 0.03, 0.0 ), UnityEngine.Random.Range$1(-90.0, 90.0));
                }
                for (var i1 = 0; i1 < 8; i1 = (i1 + 1) | 0) {
                    var v1 = UnityEngine.Random.insideUnitCircle.$clone().scale( 700.0 ).add( new pc.Vec2( 0.0, 250.0 ) );
                    this.SpawnParticle(i1 % 2 === 0 && this.bloodChunkSprite != null ? this.bloodChunkSprite : this.bloodSprite, at, v1, UnityEngine.Random.Range$1(0.7, 1.2), UnityEngine.Random.Range$1(1.2, 2.0), UnityEngine.Random.Range$1(0.6, 1.0), 900.0, 1.2, MelonAd.ControlWhalePLA.BloodColor, new pc.Color( MelonAd.ControlWhalePLA.BloodColor.$clone().r, MelonAd.ControlWhalePLA.BloodColor.$clone().g, MelonAd.ControlWhalePLA.BloodColor.$clone().b, 0.0 ), UnityEngine.Random.Range$1(-400.0, 400.0));
                }
            },
            /*MelonAd.ControlWhalePLA.Blood end.*/

            /*MelonAd.ControlWhalePLA.NewParticle start.*/
            NewParticle: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#NewParticle", this ); }

                var p = new MelonAd.ControlWhalePLA.Particle();
                p.r = MelonAd.ControlWhalePLA.NewImage("P", this.fxRoot, null);
                p.img = p.r.GetComponent(UnityEngine.UI.Image);
                p.r.gameObject.SetActive(false);
                return p;
            },
            /*MelonAd.ControlWhalePLA.NewParticle end.*/

            /*MelonAd.ControlWhalePLA.SpawnParticle start.*/
            SpawnParticle: function (sp, at, vel, dur, s0, s1, grav, drag, c0, c1, spin) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#SpawnParticle", this ); }

                if (sp == null) {
                    return;
                }
                var p = this.particles.getItem(this.nextParticle);
                this.nextParticle = (((this.nextParticle + 1) | 0)) % this.particles.Count;
                p.active = true;
                p.img.sprite = sp;
                p.r.sizeDelta = sp.rect.size.$clone();
                p.r.anchoredPosition = at.$clone();
                p.vel = vel.$clone();
                p.t = 0.0;
                p.dur = dur;
                p.s0 = s0;
                p.s1 = s1;
                p.grav = grav;
                p.drag = drag;
                p.c0 = c0.$clone();
                p.c1 = c1.$clone();
                p.spin = spin;
                p.rot = UnityEngine.Random.Range$1(0.0, 360.0);
                p.r.SetAsLastSibling();
                p.r.gameObject.SetActive(true);
                p.img.color = c0.$clone();
                p.r.localScale = new pc.Vec3( s0, s0, 1.0 );
            },
            /*MelonAd.ControlWhalePLA.SpawnParticle end.*/

            /*MelonAd.ControlWhalePLA.UpdateParticles start.*/
            UpdateParticles: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#UpdateParticles", this ); }

                for (var i = 0; i < this.particles.Count; i = (i + 1) | 0) {
                    var p = this.particles.getItem(i);
                    if (!p.active) {
                        continue;
                    }
                    p.t += dt;
                    var u = p.t / p.dur;
                    if (u >= 1.0) {
                        p.active = false;
                        p.r.gameObject.SetActive(false);
                        continue;
                    }
                    p.vel.y -= p.grav * dt;
                    p.vel = p.vel.$clone().scale( UnityEngine.Mathf.Max(0.0, 1.0 - p.drag * dt) );
                    var pos = p.r.anchoredPosition.$clone().add( p.vel.$clone().scale( dt ) );
                    if (pos.y < this.groundY + 4.0) {
                        pos.y = this.groundY + 4.0;
                        p.vel = pc.Vec2.ZERO.clone();
                    }
                    p.r.anchoredPosition = pos.$clone();
                    p.rot += p.spin * dt;
                    p.r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, p.rot );
                    var s = pc.math.lerp(p.s0, p.s1, 1.0 - (1.0 - u) * (1.0 - u));
                    p.r.localScale = new pc.Vec3( s, s, 1.0 );
                    p.img.color = pc.Color.lerp( p.c0, p.c1, u * u );
                }
            },
            /*MelonAd.ControlWhalePLA.UpdateParticles end.*/

            /*MelonAd.ControlWhalePLA.PlaySfx start.*/
            PlaySfx: function (clip, pitch) {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA#PlaySfx", this ); }

                if (clip == null || this.sfxSources.Count === 0) {
                    return;
                }
                var s = this.sfxSources.getItem(this.nextSfx);
                this.nextSfx = (((this.nextSfx + 1) | 0)) % this.sfxSources.Count;
                s.pitch = pitch;
                s.volume = this.sfxVolume;
                s.clip = clip;
                s.Play();
            },
            /*MelonAd.ControlWhalePLA.PlaySfx end.*/


        }
    });
    /*MelonAd.ControlWhalePLA end.*/

    /*MelonAd.ControlWhalePLA+Char start.*/
    Bridge.define("MelonAd.ControlWhalePLA.Char", {
        $kind: 1002,
        fields: {
            skin: null,
            root: null,
            img: null,
            gfx: null,
            p: null,
            v: null,
            prev: null,
            s: 0,
            f: 0,
            type: 0,
            pos: null,
            speed: 0,
            baseY: 0,
            t: 0,
            phase: 0,
            turnT: 0,
            fearT: 0,
            dead: false,
            fading: false,
            deadT: 0,
            alpha: 0,
            bleedT: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA.Char#init", this ); }

                this.pos = new UnityEngine.Vector2();
                this.img = System.Array.init(14, null, UnityEngine.RectTransform);
                this.gfx = System.Array.init(14, null, UnityEngine.UI.Image);
                this.p = System.Array.init(MelonAd.ControlWhalePLA.NP, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.v = System.Array.init(MelonAd.ControlWhalePLA.NP, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.prev = System.Array.init(MelonAd.ControlWhalePLA.NP, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.f = 1.0;
                this.alpha = 1.0;
            }
        }
    });
    /*MelonAd.ControlWhalePLA+Char end.*/

    /*MelonAd.ControlWhalePLA+Fish start.*/
    Bridge.define("MelonAd.ControlWhalePLA.Fish", {
        $kind: 1002,
        fields: {
            r: null,
            pos: null,
            vx: 0,
            baseY: 0,
            t: 0,
            size: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA.Fish#init", this ); }

                this.pos = new UnityEngine.Vector2();
            }
        }
    });
    /*MelonAd.ControlWhalePLA+Fish end.*/

    /*MelonAd.ControlWhalePLA+Particle start.*/
    Bridge.define("MelonAd.ControlWhalePLA.Particle", {
        $kind: 1002,
        fields: {
            r: null,
            img: null,
            active: false,
            vel: null,
            t: 0,
            dur: 0,
            s0: 0,
            s1: 0,
            grav: 0,
            drag: 0,
            spin: 0,
            rot: 0,
            c0: null,
            c1: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA.Particle#init", this ); }

                this.vel = new UnityEngine.Vector2();
                this.c0 = new UnityEngine.Color();
                this.c1 = new UnityEngine.Color();
            }
        }
    });
    /*MelonAd.ControlWhalePLA+Particle end.*/

    /*MelonAd.ControlWhalePLA+Skin start.*/
    Bridge.define("MelonAd.ControlWhalePLA.Skin", {
        $kind: 1002,
        fields: {
            index: 0,
            T: null,
            rest: null,
            stand: 0,
            shoulderH: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.ControlWhalePLA.Skin#init", this ); }

                this.T = System.Array.init(MelonAd.ControlWhalePLA.NP, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.rest = System.Array.init(MelonAd.ControlWhalePLA.NBones, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
            }
        }
    });
    /*MelonAd.ControlWhalePLA+Skin end.*/

    /*MelonAd.ControlWhalePLA+State start.*/
    Bridge.define("MelonAd.ControlWhalePLA.State", {
        $kind: 1006,
        statics: {
            fields: {
                Tutorial: 0,
                Play: 1,
                Upgrade: 2
            }
        }
    });
    /*MelonAd.ControlWhalePLA+State end.*/

    /*MelonAd.ControlWhalePLA+Weed start.*/
    Bridge.define("MelonAd.ControlWhalePLA.Weed", {
        $kind: 1002,
        fields: {
            r: null,
            phase: 0,
            amp: 0
        }
    });
    /*MelonAd.ControlWhalePLA+Weed end.*/

    /*MelonAd.CtaOverlay start.*/
    /**
     * Invisible full-screen button shown on time-out / fail / win.
     Nothing is redirected automatically: the first tap calls GameEnded + InstallFullGame.
     *
     * @public
     * @class MelonAd.CtaOverlay
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.CtaOverlay", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            button: null
        },
        methods: {
            /*MelonAd.CtaOverlay.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MelonAd.CtaOverlay#Awake", this ); }

                var img = this.GetComponent(UnityEngine.UI.Image);
                img.color = new pc.Color( 0.0, 0.0, 0.0, 0.0 );
                img.raycastTarget = true;
                this.button = this.GetComponent(UnityEngine.UI.Button);
                if (UnityEngine.MonoBehaviour.op_Equality(this.button, null)) {
                    this.button = this.gameObject.AddComponent(UnityEngine.UI.Button);
                }
                this.button.transition = UnityEngine.UI.Selectable.Transition.None;
                this.button.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnClick));
            },
            /*MelonAd.CtaOverlay.Awake end.*/

            /*MelonAd.CtaOverlay.Show start.*/
            Show: function () {
if ( TRACE ) { TRACE( "MelonAd.CtaOverlay#Show", this ); }

                this.transform.SetAsLastSibling();
                this.gameObject.SetActive(true);
            },
            /*MelonAd.CtaOverlay.Show end.*/

            /*MelonAd.CtaOverlay.Hide start.*/
            Hide: function () {
if ( TRACE ) { TRACE( "MelonAd.CtaOverlay#Hide", this ); }

                this.gameObject.SetActive(false);
            },
            /*MelonAd.CtaOverlay.Hide end.*/

            /*MelonAd.CtaOverlay.OnClick start.*/
            OnClick: function () {
if ( TRACE ) { TRACE( "MelonAd.CtaOverlay#OnClick", this ); }

                MelonAd.LunaBridge.GameEnded();
                MelonAd.LunaBridge.InstallFullGame();
            },
            /*MelonAd.CtaOverlay.OnClick end.*/


        }
    });
    /*MelonAd.CtaOverlay end.*/

    /*MelonAd.ExitZone start.*/
    /**
     * Win trigger ("NEXT LEVEL" sign). Detected by RagdollPart.
     *
     * @public
     * @class MelonAd.ExitZone
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.ExitZone", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*MelonAd.ExitZone end.*/

    /*MelonAd.ExplosiveTapPLA start.*/
    /**
     * Explosive tap playable.
     1. Tutorial: the hand visits each explosive slot in turn ("Tap to Choose").
     2. Wave 1: every tap on a slot throws that explosive at the next monster -&gt; explosion; 3 taps clear the wave.
     3. A new wave drops in, the tutorial resumes.
     4. Wave 2: the first tap explodes the wave, then the store opens.
     Hierarchy is built by Game/Explosive Tap/Build Scene (ExplosiveTapBuilder). Everything is Screen Space Overlay UI.
     *
     * @public
     * @class MelonAd.ExplosiveTapPLA
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.ExplosiveTapPLA", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                GLegL: 0,
                GBody: 0,
                GLegR: 0,
                GArmR: 0,
                GArmL: 0,
                GHead: 0,
                GroupCount: 0,
                ModelNames: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#init", this ); }

                    this.GLegL = 0;
                    this.GBody = 1;
                    this.GLegR = 2;
                    this.GArmR = 3;
                    this.GArmL = 4;
                    this.GHead = 5;
                    this.GroupCount = 6;
                    this.ModelNames = System.Array.init([
                        "Grenade", 
                        "StickyBomb", 
                        "TNT", 
                        "Landmine", 
                        "ClusterBomb", 
                        "Nuke"
                    ], System.String);
                }
            },
            methods: {
                /*MelonAd.ExplosiveTapPLA.SetAlpha:static start.*/
                SetAlpha: function (g, a) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#SetAlpha", this ); }

                    var c = g.color.$clone();
                    c.a = a;
                    g.color = c.$clone();
                },
                /*MelonAd.ExplosiveTapPLA.SetAlpha:static end.*/


            }
        },
        fields: {
            BGTexture: null,
            BGM: null,
            EndTime: 0,
            tapsWave1: 0,
            ctaDelay: 0,
            scaler: null,
            background: null,
            canvasRect: null,
            stage: null,
            floor: null,
            decalRoot: null,
            monsterRoot: null,
            fxRoot: null,
            safeRoot: null,
            panel: null,
            slots: null,
            bombModels: null,
            slotIcons: null,
            selectFrame: null,
            hintPill: null,
            hintLabel: null,
            hand: null,
            handImage: null,
            flash: null,
            waveText: null,
            endcard: null,
            playButton: null,
            endcardButton: null,
            bgmSource: null,
            rigParts: null,
            rigSkins: null,
            waveSkins: null,
            monstersPerWave: 0,
            laneX: null,
            laneXLandscape: null,
            heightPortrait: 0,
            heightLandscape: 0,
            idleWobble: 0,
            circle: null,
            square: null,
            sfxSources: null,
            selectSfx: null,
            clickSfx: null,
            boomSfx: null,
            hurtSfx: null,
            bgmVolume: 0,
            sfxVolume: 0,
            hintDelay: 0,
            idleRepeat: 0,
            handStepTime: 0,
            gravity: 0,
            selectFrameOutset: 0,
            nameHeight: 0,
            phase: 0,
            monsters: null,
            particles: null,
            decals: null,
            taps: 0,
            pendingBombs: 0,
            nextSfx: 0,
            landscape: false,
            lastScreen: null,
            lastTouchTime: 0,
            handActive: false,
            shake: 0,
            handRoutine: null,
            reserved: null,
            finished: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#init", this ); }

                this.lastScreen = new UnityEngine.Vector2();
                this.EndTime = 40.0;
                this.tapsWave1 = 3;
                this.ctaDelay = 1.1;
                this.slots = new (System.Collections.Generic.List$1(UnityEngine.RectTransform)).ctor();
                this.bombModels = new (System.Collections.Generic.List$1(MelonAd.BombModel)).ctor();
                this.slotIcons = new (System.Collections.Generic.List$1(UnityEngine.UI.Image)).ctor();
                this.rigParts = new (System.Collections.Generic.List$1(MelonAd.ExplosiveTapPLA.RigPart)).ctor();
                this.rigSkins = new (System.Collections.Generic.List$1(MelonAd.ExplosiveTapPLA.RigSkin)).ctor();
                this.waveSkins = new (System.Collections.Generic.List$1(System.Int32)).ctor();
                this.monstersPerWave = 4;
                this.laneX = function (_o1) {
                        _o1.add(0.2);
                        _o1.add(0.33);
                        _o1.add(0.46);
                        _o1.add(0.8);
                        return _o1;
                    }(new (System.Collections.Generic.List$1(System.Single)).ctor());
                this.laneXLandscape = function (_o2) {
                        _o2.add(0.44);
                        _o2.add(0.53);
                        _o2.add(0.62);
                        _o2.add(0.86);
                        return _o2;
                    }(new (System.Collections.Generic.List$1(System.Single)).ctor());
                this.heightPortrait = 0.33;
                this.heightLandscape = 0.5;
                this.idleWobble = 0.8;
                this.sfxSources = new (System.Collections.Generic.List$1(UnityEngine.AudioSource)).ctor();
                this.bgmVolume = 0.5;
                this.sfxVolume = 1.0;
                this.hintDelay = 0.6;
                this.idleRepeat = 2.5;
                this.handStepTime = 0.75;
                this.gravity = 4200.0;
                this.selectFrameOutset = 8.0;
                this.nameHeight = 40.0;
                this.phase = MelonAd.ExplosiveTapPLA.Phase.Wave1;
                this.monsters = new (System.Collections.Generic.List$1(MelonAd.ExplosiveTapPLA.Monster)).ctor();
                this.particles = new (System.Collections.Generic.List$1(MelonAd.ExplosiveTapPLA.Particle)).ctor();
                this.decals = new (System.Collections.Generic.List$1(UnityEngine.UI.Image)).ctor();
                this.lastTouchTime = -100.0;
                this.reserved = new (System.Collections.Generic.List$1(MelonAd.ExplosiveTapPLA.Monster)).ctor();
            }
        },
        methods: {
            /*MelonAd.ExplosiveTapPLA.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#Awake", this ); }

                for (var i = 0; i < this.slots.Count; i = (i + 1) | 0) {
                    var k = { v : i };
                    var b = this.slots.getItem(i).GetComponent(UnityEngine.UI.Button);
                    if (UnityEngine.MonoBehaviour.op_Inequality(b, null)) {
                        b.onClick.AddListener((function ($me, k) {
                            return Bridge.fn.bind($me, function () {
                                this.OnSlot(k.v);
                            });
                        })(this, k));
                    }
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.selectFrame, null)) {
                    this.selectFrame.gameObject.SetActive(false);
                }
                if (UnityEngine.Component.op_Inequality(this.hand, null)) {
                    this.hand.gameObject.SetActive(false);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.waveText, null)) {
                    this.waveText.gameObject.SetActive(false);
                }
                if (UnityEngine.GameObject.op_Inequality(this.endcard, null)) {
                    this.endcard.SetActive(false);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.flash, null)) {
                    MelonAd.ExplosiveTapPLA.SetAlpha(this.flash, 0.0);
                }
                for (var i1 = 0; i1 < 80; i1 = (i1 + 1) | 0) {
                    this.particles.add(this.NewParticle());
                }
            },
            /*MelonAd.ExplosiveTapPLA.Awake end.*/

            /*MelonAd.ExplosiveTapPLA.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#Start", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.background, null) && this.BGTexture != null) {
                    this.background.texture = this.BGTexture;
                }
                if (UnityEngine.Component.op_Inequality(this.bgmSource, null)) {
                    if (this.BGM != null) {
                        this.bgmSource.clip = this.BGM;
                    }
                    this.bgmSource.loop = true;
                    this.bgmSource.volume = this.bgmVolume;
                    if (this.bgmSource.clip != null) {
                        this.bgmSource.Play();
                    }
                }
                this.ApplyLayout(true);
                this.SpawnWave(0, false);
                this.handRoutine = this.StartCoroutine$1(this.HandTutorial());
                if (this.EndTime > 0.0) {
                    this.StartCoroutine$1(this.EndTimer());
                }
            },
            /*MelonAd.ExplosiveTapPLA.Start end.*/

            /*MelonAd.ExplosiveTapPLA.EndTimer start.*/
            EndTimer: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#EndTimer", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(this.EndTime);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if (this.phase !== MelonAd.ExplosiveTapPLA.Phase.FinalBlast) {
                                            this.FinishGame();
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
            /*MelonAd.ExplosiveTapPLA.EndTimer end.*/

            /*MelonAd.ExplosiveTapPLA.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#Update", this ); }

                if (!pc.Vec2.equals( new pc.Vec2( UnityEngine.Screen.width, UnityEngine.Screen.height ), this.lastScreen )) {
                    this.ApplyLayout(false);
                }
                if (this.phase === MelonAd.ExplosiveTapPLA.Phase.Done) {
                    return;
                }

                if (UnityEngine.Input.GetMouseButtonDown(0)) {
                    this.lastTouchTime = UnityEngine.Time.time;
                    this.HideHand();
                }

                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);
                this.UpdateMonsters(dt);
                this.UpdateParticles(dt);
                this.UpdateShake(dt);

                if (UnityEngine.MonoBehaviour.op_Inequality(this.flash, null) && this.flash.color.a > 0.0) {
                    MelonAd.ExplosiveTapPLA.SetAlpha(this.flash, UnityEngine.Mathf.Max(0.0, this.flash.color.a - dt * 3.0));
                }

                var waiting = this.CanTap() && this.pendingBombs === 0;
                if (UnityEngine.Component.op_Inequality(this.hintPill, null)) {
                    if (this.hintPill.gameObject.activeSelf !== waiting) {
                        this.hintPill.gameObject.SetActive(waiting);
                    }
                    var p = 1.0 + 0.05 * Math.sin(UnityEngine.Time.time * 6.0);
                    this.hintPill.localScale = new pc.Vec3( p, p, 1.0 );
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.selectFrame, null) && this.selectFrame.gameObject.activeSelf) {
                    var fc = this.selectFrame.color.$clone();
                    fc.a = 0.65 + 0.35 * Math.sin(UnityEngine.Time.time * 10.0);
                    this.selectFrame.color = fc.$clone();
                }
            },
            /*MelonAd.ExplosiveTapPLA.Update end.*/

            /*MelonAd.ExplosiveTapPLA.CanTap start.*/
            CanTap: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#CanTap", this ); }

                return this.phase === MelonAd.ExplosiveTapPLA.Phase.Wave1 || this.phase === MelonAd.ExplosiveTapPLA.Phase.Wave2;
            },
            /*MelonAd.ExplosiveTapPLA.CanTap end.*/

            /*MelonAd.ExplosiveTapPLA.OnSlot start.*/
            OnSlot: function (index) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#OnSlot", this ); }

                if (!this.CanTap()) {
                    return;
                }
                this.lastTouchTime = UnityEngine.Time.time;
                this.HideHand();
                this.PlaySfx(this.selectSfx != null ? this.selectSfx : this.clickSfx, 1.0);
                var slot = this.slots.getItem(index);
                this.Select(slot);
                this.StartCoroutine$1(this.Pop(slot));

                var model = index < this.bombModels.Count ? this.bombModels.getItem(index) : null;
                if (model == null && index < MelonAd.ExplosiveTapPLA.ModelNames.length) {
                    model = UnityEngine.Resources.Load(MelonAd.BombModel, "BombModels/" + (MelonAd.ExplosiveTapPLA.ModelNames[index] || ""));
                }
                if (model == null) {
                    UnityEngine.Debug.LogError$2("Missing bomb model for slot " + index, this);
                    return;
                }

                if (this.phase === MelonAd.ExplosiveTapPLA.Phase.Wave1) {
                    this.taps = (this.taps + 1) | 0;
                    var targets = new (System.Collections.Generic.List$1(MelonAd.ExplosiveTapPLA.Monster)).ctor();
                    var alive = this.AliveTargets();
                    if (alive.Count === 0) {
                        return;
                    }
                    if (this.taps >= this.tapsWave1) {
                        targets.AddRange(alive);
                    } else {
                        targets.add(alive.getItem(0));
                    }
                    this.StartCoroutine$1(this.ThrowBomb(slot, model, targets));
                    if (this.taps >= this.tapsWave1) {
                        this.phase = MelonAd.ExplosiveTapPLA.Phase.Transition;
                    }
                } else if (this.phase === MelonAd.ExplosiveTapPLA.Phase.Wave2) {
                    this.phase = MelonAd.ExplosiveTapPLA.Phase.FinalBlast;
                    var alive1 = this.AliveTargets();
                    this.StartCoroutine$1(this.ThrowBomb(slot, model, alive1));
                    this.StartCoroutine$1(this.CtaAfter(this.ctaDelay));
                }
            },
            /*MelonAd.ExplosiveTapPLA.OnSlot end.*/

            /*MelonAd.ExplosiveTapPLA.AliveTargets start.*/
            AliveTargets: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#AliveTargets", this ); }

                var $t;
                var list = new (System.Collections.Generic.List$1(MelonAd.ExplosiveTapPLA.Monster)).ctor();
                $t = Bridge.getEnumerator(this.monsters);
                try {
                    while ($t.moveNext()) {
                        var m = $t.Current;
                        if (!m.dying && !m.gone && !this.reserved.contains(m)) {
                            list.add(m);
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                return list;
            },
            /*MelonAd.ExplosiveTapPLA.AliveTargets end.*/

            /*MelonAd.ExplosiveTapPLA.CtaAfter start.*/
            CtaAfter: function (delay) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#CtaAfter", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(UnityEngine.Mathf.Max(0.0, delay));
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if ( this.pendingBombs > 0 || this.monsters.Exists(function (m) {
                                            return !m.gone;
                                        }) ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    this.FinishGame();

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
            /*MelonAd.ExplosiveTapPLA.CtaAfter end.*/

            /*MelonAd.ExplosiveTapPLA.ThrowBomb start.*/
            ThrowBomb: function (slot, model, targets) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#ThrowBomb", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $t,
                    m,
                    aim,
                    $t1,
                    m1,
                    go,
                    r,
                    $t2,
                    size,
                    graphic,
                    from,
                    to,
                    peak,
                    dur,
                    t,
                    k,
                    x,
                    a,
                    b,
                    y,
                    s,
                    $t3,
                    m2,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.pendingBombs = (this.pendingBombs + 1) | 0;
                                        $t = Bridge.getEnumerator(targets);
                                        try {
                                            while ($t.moveNext()) {
                                                m = $t.Current;
                                                this.reserved.add(m);
                                            }
                                        } finally {
                                            if (Bridge.is($t, System.IDisposable)) {
                                                $t.System$IDisposable$Dispose();
                                            }
                                        }

                                        // aim at the middle of the targets' feet
                                        aim = pc.Vec2.ZERO.clone();
                                        $t1 = Bridge.getEnumerator(targets);
                                        try {
                                            while ($t1.moveNext()) {
                                                m1 = $t1.Current;
                                                aim = aim.$clone().add( m1.root.anchoredPosition.$clone() );
                                            }
                                        } finally {
                                            if (Bridge.is($t1, System.IDisposable)) {
                                                $t1.System$IDisposable$Dispose();
                                            }
                                        }
                                        if (targets.Count > 0) {
                                            aim = aim.$clone().scale( 1.0 / ( targets.Count ) );
                                        }

                                        go = new UnityEngine.GameObject.$ctor4(model.name, [UnityEngine.RectTransform, UnityEngine.CanvasRenderer, MelonAd.BombModelGraphic]);
                                        go.layer = 5;
                                        r = Bridge.cast(go.transform, UnityEngine.RectTransform);
                                        r.SetParent(this.fxRoot, false);
                                        r.anchorMin = ($t2 = pc.Vec2.ZERO.clone(), r.anchorMax = $t2.$clone(), $t2);
                                        r.pivot = new pc.Vec2( 0.5, 0.5 );
                                        size = this.landscape ? 120.0 : 150.0;
                                        r.sizeDelta = new pc.Vec2( size, size );
                                        graphic = go.GetComponent(MelonAd.BombModelGraphic);
                                        graphic.raycastTarget = false;
                                        graphic.Bind(model);

                                        r.position = slot.position.$clone();
                                        from = r.anchoredPosition.$clone();
                                        to = aim.$clone().add( new pc.Vec2( 0.0, size * 0.4 ) );
                                        peak = UnityEngine.Mathf.Max(from.y, to.y) + 260.0;
                                        dur = 0.5;
                                        t = 0.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < dur ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    t += UnityEngine.Time.deltaTime;
                                        k = Math.max(0, Math.min(1, t / dur));
                                        x = pc.math.lerp(from.x, to.x, k);
                                        // quadratic arc through the peak
                                        a = pc.math.lerp(from.y, peak, k);
                                        b = pc.math.lerp(peak, to.y, k);
                                        y = pc.math.lerp(a, b, k);
                                        r.anchoredPosition = new pc.Vec2( x, y );
                                        graphic.SetTurn(k);
                                        s = 1.0 + 0.2 * Math.sin(k * UnityEngine.Mathf.PI);
                                        r.localScale = new pc.Vec3( s, s, 1.0 );
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    UnityEngine.MonoBehaviour.Destroy(go);

                                        this.Explode(aim.$clone().add( new pc.Vec2( 0.0, 40.0 ) ), targets);
                                        $t3 = Bridge.getEnumerator(targets);
                                        try {
                                            while ($t3.moveNext()) {
                                                m2 = $t3.Current;
                                                this.reserved.remove(m2);
                                            }
                                        } finally {
                                            if (Bridge.is($t3, System.IDisposable)) {
                                                $t3.System$IDisposable$Dispose();
                                            }
                                        }
                                        this.pendingBombs = (this.pendingBombs - 1) | 0;

                                        if (this.phase === MelonAd.ExplosiveTapPLA.Phase.Transition && this.pendingBombs === 0) {
                                            this.StartCoroutine$1(this.NextWave());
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
            /*MelonAd.ExplosiveTapPLA.ThrowBomb end.*/

            /*MelonAd.ExplosiveTapPLA.Explode start.*/
            Explode: function (at, targets) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#Explode", this ); }

                var $t, $t1;
                this.PlaySfx(this.boomSfx, UnityEngine.Random.Range$1(0.9, 1.1));
                if (this.hurtSfx != null) {
                    this.PlaySfx(this.hurtSfx, UnityEngine.Random.Range$1(0.95, 1.15));
                }
                this.shake = 0.45;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.flash, null)) {
                    MelonAd.ExplosiveTapPLA.SetAlpha(this.flash, 0.55);
                }

                var unit = this.landscape ? 0.8 : 1.0;
                // fireball core
                this.Spawn(at, pc.Vec2.ZERO.clone(), 0.35, 60.0 * unit, 520.0 * unit, new pc.Color( 1.0, 1.0, 0.85, 1.0 ), new pc.Color( 1.0, 0.85, 0.2, 0.0 ), 0.0, 0.0, this.circle);
                for (var i = 0; i < 7; i = (i + 1) | 0) {
                    var off = UnityEngine.Random.insideUnitCircle.$clone().scale( 90.0 ).scale( unit );
                    var v = off.clone().normalize().$clone().scale( UnityEngine.Random.Range$1(120.0, 320.0) ).scale( unit ).add( new pc.Vec2( 0.0, 120.0 ) );
                    this.Spawn(at.$clone().add( off ), v, UnityEngine.Random.Range$1(0.45, 0.7), 80.0 * unit, UnityEngine.Random.Range$1(260.0, 380.0) * unit, new pc.Color( 1.0, UnityEngine.Random.Range$1(0.45, 0.7), 0.1, 1.0 ), new pc.Color( 0.6, 0.1, 0.05, 0.0 ), -200.0, 0.0, this.circle);
                }
                // smoke
                for (var i1 = 0; i1 < 6; i1 = (i1 + 1) | 0) {
                    var off1 = UnityEngine.Random.insideUnitCircle.$clone().scale( 120.0 ).scale( unit );
                    this.Spawn(at.$clone().add( off1 ), new pc.Vec2( UnityEngine.Random.Range$1(-80.0, 80.0), UnityEngine.Random.Range$1(160.0, 320.0) ), UnityEngine.Random.Range$1(0.9, 1.3), 120.0 * unit, UnityEngine.Random.Range$1(300.0, 420.0) * unit, new pc.Color( 0.3, 0.3, 0.32, 0.75 ), new pc.Color( 0.2, 0.2, 0.22, 0.0 ), -150.0, 0.0, this.circle);
                }
                // sparks / debris
                for (var i2 = 0; i2 < 16; i2 = (i2 + 1) | 0) {
                    var ang = UnityEngine.Random.Range$1(10.0, 170.0) * UnityEngine.Mathf.Deg2Rad;
                    var v1 = new pc.Vec2( Math.cos(ang), Math.sin(ang) ).scale( UnityEngine.Random.Range$1(700.0, 1500.0) ).scale( unit );
                    this.Spawn(at, v1, UnityEngine.Random.Range$1(0.6, 1.0), 26.0 * unit, 14.0 * unit, new pc.Color( 1.0, 0.9, 0.4, 1.0 ), new pc.Color( 1.0, 0.3, 0.1, 0.0 ), this.gravity * 0.6, UnityEngine.Random.Range$1(-720.0, 720.0), this.square);
                }

                $t = Bridge.getEnumerator(targets);
                try {
                    while ($t.moveNext()) {
                        var m = $t.Current;
                        this.Kill(m, at.$clone());
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                // neighbours wobble
                $t1 = Bridge.getEnumerator(this.monsters);
                try {
                    while ($t1.moveNext()) {
                        var m1 = $t1.Current;
                        if (!m1.dying && !m1.gone && !targets.contains(m1)) {
                            m1.idlePhase += 2.0;
                        }
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
            },
            /*MelonAd.ExplosiveTapPLA.Explode end.*/

            /*MelonAd.ExplosiveTapPLA.Kill start.*/
            Kill: function (m, from) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#Kill", this ); }

                if (m.dying) {
                    return;
                }
                m.dying = true;
                m.entering = false;
                var p = m.root.anchoredPosition.$clone();
                var center = p.$clone().add( pc.Vec2.UP.clone().scale( (m.size * 0.5) ) );
                m.fragmentVelocity = System.Array.init(m.parts.Count, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                m.fragmentSpin = System.Array.init(m.parts.Count, 0, System.Single);
                for (var i = 0; i < m.parts.Count; i = (i + 1) | 0) {
                    var part = m.partImgs.getItem(i).rectTransform;
                    var origin = UnityEngine.Vector2.FromVector3(this.fxRoot.InverseTransformPoint(part.position)).sub( this.fxRoot.rect.min );
                    var outward = (origin.$clone().sub( center )).clone().normalize().$clone();
                    var impulse = outward.$clone().scale( UnityEngine.Random.Range$1(0.9, 1.7) ).add( UnityEngine.Random.insideUnitCircle.$clone().scale( 0.65 ) );
                    impulse.x += Math.max(-0.6, Math.min((center.x - from.x) / m.size, 0.6));
                    m.fragmentVelocity[i] = (impulse.$clone().add( pc.Vec2.UP.clone().scale( 1.6 ) )).scale( m.size );
                    m.fragmentSpin[i] = UnityEngine.Random.Range$1(-540.0, 540.0);
                    for (var drop = 0; drop < 3; drop = (drop + 1) | 0) {
                        var spray = m.fragmentVelocity[i].$clone().add( UnityEngine.Random.insideUnitCircle.$clone().scale( m.size ).scale( 1.6 ) );
                        this.Spawn(origin, spray, UnityEngine.Random.Range$1(0.45, 0.85), UnityEngine.Random.Range$1(0.018, 0.043) * m.size, 4.0, new pc.Color( 0.82, 0.035, 0.065, 1 ), new pc.Color( 0.44, 0.01, 0.02, 0.0 ), this.gravity * 0.65, UnityEngine.Random.Range$1(-320.0, 320.0), this.square);
                    }
                }
                this.AddDecal(p.x);
            },
            /*MelonAd.ExplosiveTapPLA.Kill end.*/

            /*MelonAd.ExplosiveTapPLA.AddDecal start.*/
            AddDecal: function (x) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#AddDecal", this ); }

                var $t;
                if (UnityEngine.Component.op_Equality(this.decalRoot, null)) {
                    return;
                }
                var go = new UnityEngine.GameObject.$ctor4("Blood", [UnityEngine.RectTransform, UnityEngine.UI.Image]);
                go.layer = 5;
                var r = Bridge.cast(go.transform, UnityEngine.RectTransform);
                r.SetParent(this.decalRoot, false);
                r.anchorMin = ($t = pc.Vec2.ZERO.clone(), r.anchorMax = $t.$clone(), $t);
                r.pivot = new pc.Vec2( 0.5, 1.0 );
                r.sizeDelta = new pc.Vec2( UnityEngine.Random.Range$1(160.0, 260.0), 18.0 );
                r.anchoredPosition = new pc.Vec2( x + UnityEngine.Random.Range$1(-40.0, 40.0), this.FloorTop() + 6.0 );
                var img = go.GetComponent(UnityEngine.UI.Image);
                img.sprite = this.square;
                img.color = new pc.Color( 0.45, 0.03, 0.03, 0.85 );
                img.raycastTarget = false;
                this.decals.add(img);
            },
            /*MelonAd.ExplosiveTapPLA.AddDecal end.*/

            /*MelonAd.ExplosiveTapPLA.NextWave start.*/
            NextWave: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#NextWave", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    wait,
                    any,
                    $t,
                    m,
                    w,
                    t,
                    k,
                    s,
                    $t1,
                    d,
                    landing,
                    $t2,
                    m1,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    // wait until the flung bodies are gone
                                        wait = 0.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( wait < 4.0 ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    any = false;
                                        $t = Bridge.getEnumerator(this.monsters);
                                        try {
                                            while ($t.moveNext()) {
                                                m = $t.Current;
                                                if (!m.gone) {
                                                    any = true;
                                                }
                                            }
                                        } finally {
                                            if (Bridge.is($t, System.IDisposable)) {
                                                $t.System$IDisposable$Dispose();
                                            }
                                        }
                                        if (!any) {
                                            $step = 4;
                                            continue;
                                        }
                                        wait += UnityEngine.Time.deltaTime;
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(0.2);
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    // "NEW WAVE!" banner
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.waveText, null)) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 11;
                                        continue;
                                }
                                case 6: {
                                    this.waveText.gameObject.SetActive(true);
                                        w = this.waveText.rectTransform$1;
                                        t = 0.0;
                                    $step = 7;
                                    continue;
                                }
                                case 7: {
                                    if ( t < 1.1 ) {
                                            $step = 8;
                                            continue;
                                        } 
                                        $step = 10;
                                        continue;
                                }
                                case 8: {
                                    t += UnityEngine.Time.deltaTime;
                                        k = Math.max(0, Math.min(1, t / 0.25));
                                        s = t < 0.25 ? pc.math.lerp(2.2, 1.0, k * k) : 1.0 + 0.04 * Math.sin(t * 14.0);
                                        w.localScale = new pc.Vec3( s, s, 1.0 );
                                        this.waveText.alpha = t > 0.85 ? Math.max(0, Math.min(1, 1.0 - (t - 0.85) / 0.25)) : 1.0;
                                        $enumerator.current = null;
                                        $step = 9;
                                        return true;
                                }
                                case 9: {
                                    
                                        $step = 7;
                                        continue;
                                }
                                case 10: {
                                    this.waveText.gameObject.SetActive(false);
                                    $step = 11;
                                    continue;
                                }
                                case 11: {
                                    $t1 = Bridge.getEnumerator(this.decals);
                                        try {
                                            while ($t1.moveNext()) {
                                                d = $t1.Current;
                                                if (UnityEngine.MonoBehaviour.op_Inequality(d, null)) {
                                                    UnityEngine.MonoBehaviour.Destroy(d.gameObject);
                                                }
                                            }
                                        } finally {
                                            if (Bridge.is($t1, System.IDisposable)) {
                                                $t1.System$IDisposable$Dispose();
                                            }
                                        }
                                        this.decals.clear();
                                        this.SpawnWave(1, true);
                                        landing = true;
                                    $step = 12;
                                    continue;
                                }
                                case 12: {
                                    if ( landing ) {
                                            $step = 13;
                                            continue;
                                        } 
                                        $step = 15;
                                        continue;
                                }
                                case 13: {
                                    landing = false;
                                        $t2 = Bridge.getEnumerator(this.monsters);
                                        try {
                                            while ($t2.moveNext()) {
                                                m1 = $t2.Current;
                                                if (m1.entering) {
                                                    landing = true;
                                                }
                                            }
                                        } finally {
                                            if (Bridge.is($t2, System.IDisposable)) {
                                                $t2.System$IDisposable$Dispose();
                                            }
                                        }
                                        $enumerator.current = null;
                                        $step = 14;
                                        return true;
                                }
                                case 14: {
                                    
                                        $step = 12;
                                        continue;
                                }
                                case 15: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(0.3);
                                        $step = 16;
                                        return true;
                                }
                                case 16: {
                                    this.phase = MelonAd.ExplosiveTapPLA.Phase.Wave2;
                                        this.lastTouchTime = UnityEngine.Time.time - this.idleRepeat + 0.2; // hand comes back almost at once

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
            /*MelonAd.ExplosiveTapPLA.NextWave end.*/

            /*MelonAd.ExplosiveTapPLA.SpawnWave start.*/
            SpawnWave: function (wave, dropIn) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#SpawnWave", this ); }

                var $t;
                $t = Bridge.getEnumerator(this.monsters);
                try {
                    while ($t.moveNext()) {
                        var m = $t.Current;
                        if (UnityEngine.Component.op_Inequality(m.root, null)) {
                            UnityEngine.MonoBehaviour.Destroy(m.root.gameObject);
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.monsters.clear();
                for (var i = 0; i < this.monstersPerWave; i = (i + 1) | 0) {
                    var k = (Bridge.Int.mul(wave, this.monstersPerWave) + i) | 0;
                    var skin = this.waveSkins.Count > 0 ? this.waveSkins.getItem(k % this.waveSkins.Count) : 0;
                    var m1 = this.CreateMonster(skin);
                    m1.slotX = i;
                    m1.idlePhase = UnityEngine.Random.Range$1(0.0, 6.0);
                    this.monsters.add(m1);
                    this.PlaceMonster(m1);
                    if (dropIn) {
                        m1.entering = true;
                        var p = m1.root.anchoredPosition.$clone();
                        m1.root.anchoredPosition = new pc.Vec2( p.x, p.y + this.CanvasSize().y * 0.6 + i * 180.0 );
                        m1.vel = pc.Vec2.ZERO.clone();
                    }
                }
                // kill order: the lone one on the right first, then right to left through the group
                this.monsters.Reverse();
            },
            /*MelonAd.ExplosiveTapPLA.SpawnWave end.*/

            /*MelonAd.ExplosiveTapPLA.CreateMonster start.*/
            /**
             * Builds the UI rig: one container per body group (pivot = joint), parts sorted like the prefab.
             *
             * @instance
             * @private
             * @this MelonAd.ExplosiveTapPLA
             * @memberof MelonAd.ExplosiveTapPLA
             * @param   {number}                             skin
             * @return  {MelonAd.ExplosiveTapPLA.Monster}
             */
            CreateMonster: function (skin) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#CreateMonster", this ); }

                var $t, $t1, $t2, $t3, $t4, $t5, $t6;
                var m = new MelonAd.ExplosiveTapPLA.Monster();
                m.skin = skin;
                var go = new UnityEngine.GameObject.$ctor3("Ragdoll_" + skin, UnityEngine.RectTransform);
                go.layer = 5;
                m.root = Bridge.cast(go.transform, UnityEngine.RectTransform);
                m.root.SetParent(this.monsterRoot, false);
                m.root.anchorMin = ($t = pc.Vec2.ZERO.clone(), m.root.anchorMax = $t.$clone(), $t);
                m.root.pivot = new pc.Vec2( 0.5, 0.0 );

                var parts = new (System.Collections.Generic.List$1(MelonAd.ExplosiveTapPLA.RigPart)).ctor();
                $t1 = Bridge.getEnumerator(this.rigParts);
                try {
                    while ($t1.moveNext()) {
                        var p = $t1.Current;
                        if (p.skin === skin) {
                            parts.add(p);
                        }
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
                parts.Sort$2(function (a, b) {
                    return Bridge.compare(a.order, b.order);
                });

                // group draw order = lowest part order inside it
                var minOrder = System.Array.init(MelonAd.ExplosiveTapPLA.GroupCount, 0, System.Int32);
                for (var g = 0; g < MelonAd.ExplosiveTapPLA.GroupCount; g = (g + 1) | 0) {
                    minOrder[g] = 2147483647;
                }
                $t2 = Bridge.getEnumerator(parts);
                try {
                    while ($t2.moveNext()) {
                        var p1 = $t2.Current;
                        minOrder[p1.group] = UnityEngine.Mathf.Min(minOrder[p1.group], p1.order);
                    }
                } finally {
                    if (Bridge.is($t2, System.IDisposable)) {
                        $t2.System$IDisposable$Dispose();
                    }
                }
                var groupOrder = new (System.Collections.Generic.List$1(System.Int32)).ctor();
                for (var g1 = 0; g1 < MelonAd.ExplosiveTapPLA.GroupCount; g1 = (g1 + 1) | 0) {
                    groupOrder.add(g1);
                }
                groupOrder.Sort$2(function (a, b) {
                    return Bridge.compare(minOrder[a], minOrder[b]);
                });
                $t3 = Bridge.getEnumerator(groupOrder);
                try {
                    while ($t3.moveNext()) {
                        var g2 = $t3.Current;
                        var gg = new UnityEngine.GameObject.$ctor3("G" + g2, UnityEngine.RectTransform);
                        gg.layer = 5;
                        var r = Bridge.cast(gg.transform, UnityEngine.RectTransform);
                        r.SetParent(m.root, false);
                        r.anchorMin = ($t4 = new pc.Vec2( 0.5, 0.0 ), r.anchorMax = $t4.$clone(), $t4);
                        r.sizeDelta = pc.Vec2.ZERO.clone();
                        m.groups[g2] = r;
                    }
                } finally {
                    if (Bridge.is($t3, System.IDisposable)) {
                        $t3.System$IDisposable$Dispose();
                    }
                }
                $t5 = Bridge.getEnumerator(parts);
                try {
                    while ($t5.moveNext()) {
                        var p2 = $t5.Current;
                        var pg = new UnityEngine.GameObject.$ctor4(p2.sprite != null ? p2.sprite.name : "part", [UnityEngine.RectTransform, UnityEngine.UI.Image]);
                        pg.layer = 5;
                        var r1 = Bridge.cast(pg.transform, UnityEngine.RectTransform);
                        r1.SetParent(m.groups[p2.group], false);
                        r1.anchorMin = ($t6 = new pc.Vec2( 0.5, 0.5 ), r1.anchorMax = $t6.$clone(), $t6);
                        var img = pg.GetComponent(UnityEngine.UI.Image);
                        img.sprite = p2.sprite;
                        img.raycastTarget = false;
                        img.preserveAspect = true;
                        m.parts.add(p2);
                        m.partImgs.add(img);
                    }
                } finally {
                    if (Bridge.is($t5, System.IDisposable)) {
                        $t5.System$IDisposable$Dispose();
                    }
                }
                return m;
            },
            /*MelonAd.ExplosiveTapPLA.CreateMonster end.*/

            /*MelonAd.ExplosiveTapPLA.PlaceMonster start.*/
            /**
             * Sizes the rig for the current layout and puts it on its lane spot.
             *
             * @instance
             * @private
             * @this MelonAd.ExplosiveTapPLA
             * @memberof MelonAd.ExplosiveTapPLA
             * @param   {MelonAd.ExplosiveTapPLA.Monster}    m
             * @return  {void}
             */
            PlaceMonster: function (m) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#PlaceMonster", this ); }

                var k = m.skin < this.rigSkins.Count ? this.rigSkins.getItem(m.skin) : null;
                if (k == null) {
                    return;
                }
                var c = this.CanvasSize();
                var targetH = (this.landscape ? this.heightLandscape : this.heightPortrait) * c.y;
                var scale = targetH / UnityEngine.Mathf.Max(0.01, k.top);
                m.size = targetH;
                m.root.sizeDelta = new pc.Vec2( k.width * scale, targetH );

                // joint (pivot) of every group, in stretched units
                var pivot = System.Array.init(MelonAd.ExplosiveTapPLA.GroupCount, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                var armX = System.Array.init(MelonAd.ExplosiveTapPLA.GroupCount, 0, System.Single);
                var armN = System.Array.init(MelonAd.ExplosiveTapPLA.GroupCount, 0, System.Int32);
                for (var i = 0; i < m.parts.Count; i = (i + 1) | 0) {
                    var p = m.parts.getItem(i);
                    armX[p.group] += p.pos.x;
                    armN[p.group] = (armN[p.group] + 1) | 0;
                }
                for (var g = 0; g < MelonAd.ExplosiveTapPLA.GroupCount; g = (g + 1) | 0) {
                    var x = armN[g] > 0 ? armX[g] / armN[g] : 0.0;
                    var y = 0.0;
                    if (g === MelonAd.ExplosiveTapPLA.GLegL || g === MelonAd.ExplosiveTapPLA.GLegR) {
                        y = k.hipY;
                    } else {
                        if (g === MelonAd.ExplosiveTapPLA.GArmL || g === MelonAd.ExplosiveTapPLA.GArmR) {
                            y = k.shoulderY;
                        } else {
                            if (g === MelonAd.ExplosiveTapPLA.GHead) {
                                y = k.neckY;
                                x = 0.0;
                            } else {
                                x = 0.0;
                            }
                        }
                    }
                    pivot[g] = new pc.Vec2( -x, y );
                    if (UnityEngine.Component.op_Inequality(m.groups[g], null)) {
                        m.groups[g].anchoredPosition = pivot[g].$clone().scale( scale );
                    }
                }

                for (var i1 = 0; i1 < m.parts.Count; i1 = (i1 + 1) | 0) {
                    var p1 = m.parts.getItem(i1);
                    var r = m.partImgs.getItem(i1).rectTransform;
                    var pos = new pc.Vec2( -p1.pos.x, p1.pos.y ).sub( pivot[p1.group] );
                    r.anchoredPosition = pos.$clone().scale( scale );
                    r.sizeDelta = p1.size.$clone().scale( scale );
                    r.localScale = new pc.Vec3( p1.flip ? 1.0 : -1.0, 1.0, 1.0 );
                }

                if (!m.dying && !m.entering) {
                    m.root.anchoredPosition = new pc.Vec2( this.LaneX(Bridge.Int.clip32(m.slotX)), this.FloorTop() );
                }
            },
            /*MelonAd.ExplosiveTapPLA.PlaceMonster end.*/

            /*MelonAd.ExplosiveTapPLA.LaneX start.*/
            LaneX: function (i) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#LaneX", this ); }

                var lanes = this.landscape ? this.laneXLandscape : this.laneX;
                var k = lanes.Count > 0 ? lanes.getItem(Math.max(0, Math.min(i, ((lanes.Count - 1) | 0)))) : 0.5;
                return k * this.CanvasSize().x;
            },
            /*MelonAd.ExplosiveTapPLA.LaneX end.*/

            /*MelonAd.ExplosiveTapPLA.SetGroupRot start.*/
            SetGroupRot: function (m, g, z) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#SetGroupRot", this ); }

                if (UnityEngine.Component.op_Inequality(m.groups[g], null)) {
                    m.groups[g].localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, z );
                }
            },
            /*MelonAd.ExplosiveTapPLA.SetGroupRot end.*/

            /*MelonAd.ExplosiveTapPLA.FloorTop start.*/
            FloorTop: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#FloorTop", this ); }

                return UnityEngine.Component.op_Inequality(this.floor, null) ? this.floor.rect.height : this.CanvasSize().y * 0.2;
            },
            /*MelonAd.ExplosiveTapPLA.FloorTop end.*/

            /*MelonAd.ExplosiveTapPLA.UpdateMonsters start.*/
            UpdateMonsters: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#UpdateMonsters", this ); }

                var $t;
                var ground = this.FloorTop();
                $t = Bridge.getEnumerator(this.monsters);
                try {
                    while ($t.moveNext()) {
                        var m = $t.Current;
                        if (m.gone) {
                            continue;
                        }
                        if (m.entering) {
                            m.vel.y -= this.gravity * dt;
                            var p = m.root.anchoredPosition.$clone().add( m.vel.$clone().scale( dt ) );
                            if (p.y <= ground) {
                                p.y = ground;
                                m.entering = false;
                                m.idlePhase = 0.0;
                                this.PlaySfx(this.hurtSfx, 0.7);
                            }
                            m.root.anchoredPosition = p.$clone();
                            continue;
                        }
                        if (!m.dying) {
                            // stiff ragdoll stance: upright, arms straight down, only a tiny balance wobble
                            m.idlePhase += dt;
                            m.root.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, Math.sin(m.idlePhase * 1.7) * this.idleWobble );
                            this.SetGroupRot(m, MelonAd.ExplosiveTapPLA.GHead, Math.sin(m.idlePhase * 1.3 + 0.5) * this.idleWobble * 1.5);
                            this.SetGroupRot(m, MelonAd.ExplosiveTapPLA.GArmL, 0.0);
                            this.SetGroupRot(m, MelonAd.ExplosiveTapPLA.GArmR, 0.0);
                            this.SetGroupRot(m, MelonAd.ExplosiveTapPLA.GLegL, 0.0);
                            this.SetGroupRot(m, MelonAd.ExplosiveTapPLA.GLegR, 0.0);
                            continue;
                        }

                        m.deadTime += dt;
                        var alpha = Math.max(0, Math.min(1, (1.45 - m.deadTime) / 0.45));
                        for (var i = 0; i < m.partImgs.Count; i = (i + 1) | 0) {
                            var img = m.partImgs.getItem(i);
                            m.fragmentVelocity[i].y -= this.gravity * 0.65 * dt;
                            img.rectTransform.anchoredPosition = img.rectTransform.anchoredPosition.$clone().add( m.fragmentVelocity[i].$clone().scale( dt ) );
                            img.rectTransform.Rotate(0.0, 0.0, m.fragmentSpin[i] * dt);
                            MelonAd.ExplosiveTapPLA.SetAlpha(img, alpha);
                        }
                        if (alpha <= 0.0) {
                            m.gone = true;
                            m.root.gameObject.SetActive(false);
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*MelonAd.ExplosiveTapPLA.UpdateMonsters end.*/

            /*MelonAd.ExplosiveTapPLA.NewParticle start.*/
            NewParticle: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#NewParticle", this ); }

                var $t;
                var p = new MelonAd.ExplosiveTapPLA.Particle();
                var go = new UnityEngine.GameObject.$ctor4("fx", [UnityEngine.RectTransform, UnityEngine.UI.Image]);
                go.layer = 5;
                p.r = Bridge.cast(go.transform, UnityEngine.RectTransform);
                p.r.SetParent(this.fxRoot, false);
                p.r.anchorMin = ($t = pc.Vec2.ZERO.clone(), p.r.anchorMax = $t.$clone(), $t);
                p.r.pivot = new pc.Vec2( 0.5, 0.5 );
                p.img = go.GetComponent(UnityEngine.UI.Image);
                p.img.raycastTarget = false;
                go.SetActive(false);
                return p;
            },
            /*MelonAd.ExplosiveTapPLA.NewParticle end.*/

            /*MelonAd.ExplosiveTapPLA.Spawn start.*/
            Spawn: function (pos, vel, dur, s0, s1, c0, c1, grav, spin, sp) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#Spawn", this ); }

                var $t;
                var p = null;
                $t = Bridge.getEnumerator(this.particles);
                try {
                    while ($t.moveNext()) {
                        var q = $t.Current;
                        if (!q.active) {
                            p = q;
                            break;
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                if (p == null) {
                    p = this.NewParticle();
                    this.particles.add(p);
                }
                p.active = true;
                p.t = 0.0;
                p.dur = dur;
                p.vel = vel.$clone();
                p.s0 = s0;
                p.s1 = s1;
                p.c0 = c0.$clone();
                p.c1 = c1.$clone();
                p.grav = grav;
                p.spin = spin;
                p.img.sprite = sp;
                p.r.anchoredPosition = pos.$clone();
                p.r.sizeDelta = new pc.Vec2( s0, s0 );
                p.r.localRotation = pc.Quat.IDENTITY.clone();
                p.img.color = c0.$clone();
                p.r.SetAsLastSibling();
                p.r.gameObject.SetActive(true);
            },
            /*MelonAd.ExplosiveTapPLA.Spawn end.*/

            /*MelonAd.ExplosiveTapPLA.UpdateParticles start.*/
            UpdateParticles: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#UpdateParticles", this ); }

                var $t;
                $t = Bridge.getEnumerator(this.particles);
                try {
                    while ($t.moveNext()) {
                        var p = $t.Current;
                        if (!p.active) {
                            continue;
                        }
                        p.t += dt;
                        var k = p.t / p.dur;
                        if (k >= 1.0) {
                            p.active = false;
                            p.r.gameObject.SetActive(false);
                            continue;
                        }
                        p.vel.y -= p.grav * dt;
                        p.vel = p.vel.$clone().scale( 1.0 - dt * 1.5 );
                        p.r.anchoredPosition = p.r.anchoredPosition.$clone().add( p.vel.$clone().scale( dt ) );
                        var s = pc.math.lerp(p.s0, p.s1, 1.0 - (1.0 - k) * (1.0 - k));
                        p.r.sizeDelta = new pc.Vec2( s, s );
                        p.r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, p.spin * p.t );
                        p.img.color = pc.Color.lerp( p.c0, p.c1, k * k );
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*MelonAd.ExplosiveTapPLA.UpdateParticles end.*/

            /*MelonAd.ExplosiveTapPLA.UpdateShake start.*/
            UpdateShake: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#UpdateShake", this ); }

                if (UnityEngine.Component.op_Equality(this.stage, null)) {
                    return;
                }
                if (this.shake > 0.0) {
                    this.shake -= dt;
                    var a = UnityEngine.Mathf.Max(0.0, this.shake) * 60.0;
                    this.stage.anchoredPosition = new pc.Vec2( UnityEngine.Random.Range$1(-a, a), UnityEngine.Random.Range$1(-a, a) );
                } else if (!pc.Vec2.equals( this.stage.anchoredPosition, pc.Vec2.ZERO.clone() )) {
                    this.stage.anchoredPosition = pc.Vec2.ZERO.clone();
                }
            },
            /*MelonAd.ExplosiveTapPLA.UpdateShake end.*/

            /*MelonAd.ExplosiveTapPLA.HandTutorial start.*/
            /**
             * While the player is idle and a tap is expected, the hand visits each explosive slot in turn:
             moves on, presses (slot pops + white frame), moves to the next one.
             *
             * @instance
             * @private
             * @this MelonAd.ExplosiveTapPLA
             * @memberof MelonAd.ExplosiveTapPLA
             * @return  {System.Collections.IEnumerator}
             */
            HandTutorial: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#HandTutorial", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    index,
                    slot,
                    startTouch,
                    from,
                    to,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.lastTouchTime = UnityEngine.Time.time - this.idleRepeat + this.hintDelay;
                                        index = 0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( true ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 16;
                                        continue;
                                }
                                case 2: {
                                    if ( !(this.CanTap() && this.pendingBombs === 0 && UnityEngine.Time.time - this.lastTouchTime >= this.idleRepeat) ) {
                                            $step = 3;
                                            continue;
                                        } 
                                        $step = 5;
                                        continue;
                                }
                                case 3: {
                                    $enumerator.current = null;
                                        $step = 4;
                                        return true;
                                }
                                case 4: {
                                    
                                        $step = 2;
                                        continue;
                                }
                                case 5: {
                                    if (UnityEngine.Component.op_Equality(this.hand, null) || this.slots.Count === 0) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 7;
                                        continue;
                                }
                                case 6: {
                                    return false;
                                }
                                case 7: {
                                    slot = this.slots.getItem(index % this.slots.Count);
                                        startTouch = this.lastTouchTime;
                                        if (!this.handActive) {
                                            $step = 8;
                                            continue;
                                        } else  {
                                            $step = 10;
                                            continue;
                                        }
                                }
                                case 8: {
                                    this.handActive = true;
                                        this.hand.gameObject.SetActive(true);
                                        this.hand.SetAsLastSibling();
                                        this.hand.position = this.SlotPoint(slot);
                                        this.SetHandAlpha(0.0);
                                        $enumerator.current = this.HandAnim(0.2, startTouch, Bridge.fn.bind(this, function (k) {
                                            this.SetHandAlpha(k);
                                        }));
                                        $step = 9;
                                        return true;
                                }
                                case 9: {
                                    $step = 12;
                                    continue;
                                }
                                case 10: {
                                    from = { v : this.hand.position.$clone() };
                                        to = { v : this.SlotPoint(slot) };
                                        $enumerator.current = this.HandAnim(0.35, startTouch, (function ($me, from, to) {
                                            return Bridge.fn.bind($me, function (k) {
                                                this.hand.position = new pc.Vec3().lerp( from.v, to.v, pc.math.smoothstep(0.0, 1.0, k) );
                                            });
                                        })(this, from, to));
                                        $step = 11;
                                        return true;
                                }
                                case 11: {
                                    $step = 12;
                                    continue;
                                }
                                case 12: {
                                    if (this.lastTouchTime !== startTouch) {
                                            $step = 1;
                                            continue;
                                        }
                                        // press
                                        $enumerator.current = this.HandAnim(0.12, startTouch, Bridge.fn.bind(this, function (k) {
                                            this.SetHandScale(pc.math.lerp(1.0, 0.85, k));
                                        }));
                                        $step = 13;
                                        return true;
                                }
                                case 13: {
                                    if (this.lastTouchTime !== startTouch) {
                                            $step = 1;
                                            continue;
                                        }
                                        this.Select(slot);
                                        this.StartCoroutine$1(this.Pop(slot));
                                        $enumerator.current = this.HandAnim(0.12, startTouch, Bridge.fn.bind(this, function (k) {
                                            this.SetHandScale(pc.math.lerp(0.85, 1.0, k));
                                        }));
                                        $step = 14;
                                        return true;
                                }
                                case 14: {
                                    if (this.lastTouchTime !== startTouch) {
                                            $step = 1;
                                            continue;
                                        }
                                        $enumerator.current = this.HandAnim(UnityEngine.Mathf.Max(0.0, this.handStepTime - 0.6), startTouch, function (k) { });
                                        $step = 15;
                                        return true;
                                }
                                case 15: {
                                    index = (index + 1) | 0;

                                        $step = 1;
                                        continue;
                                }
                                case 16: {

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
            /*MelonAd.ExplosiveTapPLA.HandTutorial end.*/

            /*MelonAd.ExplosiveTapPLA.SlotPoint start.*/
            SlotPoint: function (slot) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#SlotPoint", this ); }

                // fingertip on the icon center (the name label sits below)
                var corners = System.Array.init(4, function (){
                    return new UnityEngine.Vector3();
                }, UnityEngine.Vector3);
                slot.GetWorldCorners(corners);
                var h = corners[1].y - corners[0].y;
                var c = (corners[0].$clone().add( corners[2] )).clone().scale( 0.5 );
                return c.$clone().add( new pc.Vec3( h * 0.08, h * 0.05, 0.0 ) );
            },
            /*MelonAd.ExplosiveTapPLA.SlotPoint end.*/

            /*MelonAd.ExplosiveTapPLA.HandAnim start.*/
            HandAnim: function (dur, startTouch, step) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#HandAnim", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    t,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    t = 0.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < dur ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 6;
                                        continue;
                                }
                                case 2: {
                                    if (this.lastTouchTime !== startTouch || !this.CanTap()) {
                                            $step = 3;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 3: {
                                    return false;
                                }
                                case 4: {
                                    t += UnityEngine.Time.deltaTime;
                                        step(Math.max(0, Math.min(1, t / dur)));
                                        $enumerator.current = null;
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 6: {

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
            /*MelonAd.ExplosiveTapPLA.HandAnim end.*/

            /*MelonAd.ExplosiveTapPLA.HideHand start.*/
            HideHand: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#HideHand", this ); }

                this.handActive = false;
                if (UnityEngine.Component.op_Inequality(this.hand, null)) {
                    this.hand.gameObject.SetActive(false);
                }
            },
            /*MelonAd.ExplosiveTapPLA.HideHand end.*/

            /*MelonAd.ExplosiveTapPLA.SetHandScale start.*/
            SetHandScale: function (s) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#SetHandScale", this ); }

                this.hand.localScale = new pc.Vec3( s, s, 1.0 );
            },
            /*MelonAd.ExplosiveTapPLA.SetHandScale end.*/

            /*MelonAd.ExplosiveTapPLA.SetHandAlpha start.*/
            SetHandAlpha: function (a) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#SetHandAlpha", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.handImage, null)) {
                    MelonAd.ExplosiveTapPLA.SetAlpha(this.handImage, a);
                }
            },
            /*MelonAd.ExplosiveTapPLA.SetHandAlpha end.*/

            /*MelonAd.ExplosiveTapPLA.Select start.*/
            Select: function (r) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#Select", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.selectFrame, null) || UnityEngine.Component.op_Equality(r, null)) {
                    return;
                }
                var f = this.selectFrame.rectTransform;
                f.SetParent(r, false);
                f.SetAsLastSibling();
                f.anchorMin = pc.Vec2.ZERO.clone();
                f.anchorMax = pc.Vec2.ONE.clone();
                f.offsetMin = new pc.Vec2( -this.selectFrameOutset, this.nameHeight - this.selectFrameOutset );
                f.offsetMax = new pc.Vec2( this.selectFrameOutset, this.selectFrameOutset );
                f.localScale = new pc.Vec3( 1, 1, 1 );
                this.selectFrame.gameObject.SetActive(true);
            },
            /*MelonAd.ExplosiveTapPLA.Select end.*/

            /*MelonAd.ExplosiveTapPLA.Pop start.*/
            Pop: function (r) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#Pop", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    dur,
                    t,
                    k,
                    s,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    dur = 0.28;
                                        t = 0.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < dur ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    t += UnityEngine.Time.deltaTime;
                                        k = Math.max(0, Math.min(1, t / dur));
                                        s = 1.0 + 0.16 * Math.sin(k * UnityEngine.Mathf.PI) * (1.0 - k * 0.5);
                                        r.localScale = new pc.Vec3( s, s, 1.0 );
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    r.localScale = new pc.Vec3( 1, 1, 1 );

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
            /*MelonAd.ExplosiveTapPLA.Pop end.*/

            /*MelonAd.ExplosiveTapPLA.CanvasSize start.*/
            CanvasSize: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#CanvasSize", this ); }

                return UnityEngine.Component.op_Inequality(this.canvasRect, null) ? this.canvasRect.rect.size.$clone() : new pc.Vec2( 1080.0, 1920.0 );
            },
            /*MelonAd.ExplosiveTapPLA.CanvasSize end.*/

            /*MelonAd.ExplosiveTapPLA.ApplyLayout start.*/
            ApplyLayout: function (force) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#ApplyLayout", this ); }

                var $t, $t1, $t2;
                this.lastScreen = new pc.Vec2( UnityEngine.Screen.width, UnityEngine.Screen.height );
                var land = UnityEngine.Screen.width > UnityEngine.Screen.height;
                if (!force && land === this.landscape) {
                    this.FitBackground();
                    this.ApplySafeArea();
                    return;
                }
                this.landscape = land;

                if (UnityEngine.MonoBehaviour.op_Inequality(this.scaler, null)) {
                    this.scaler.uiScaleMode = UnityEngine.UI.CanvasScaler.ScaleMode.ScaleWithScreenSize;
                    this.scaler.screenMatchMode = UnityEngine.UI.CanvasScaler.ScreenMatchMode.Expand;
                    this.scaler.referenceResolution = this.landscape ? new pc.Vec2( 1920.0, 1080.0 ) : new pc.Vec2( 1080.0, 1920.0 );
                    this.scaler.enabled = false;
                    this.scaler.enabled = true;
                }
                UnityEngine.Canvas.ForceUpdateCanvases();
                var c = this.CanvasSize();

                if (UnityEngine.Component.op_Inequality(this.floor, null)) {
                    this.floor.anchorMin = pc.Vec2.ZERO.clone();
                    this.floor.anchorMax = new pc.Vec2( 1.0, 0.0 );
                    this.floor.pivot = new pc.Vec2( 0.5, 0.0 );
                    // 80 units wider than the screen on each side so the explosion shake never shows an edge
                    this.floor.sizeDelta = new pc.Vec2( 160.0, c.y * (this.landscape ? 0.14 : 0.16) );
                    this.floor.anchoredPosition = pc.Vec2.ZERO.clone();
                }

                if (UnityEngine.Component.op_Inequality(this.panel, null)) {
                    this.panel.anchorMin = ($t = new pc.Vec2( 0.0, 1.0 ), this.panel.anchorMax = $t.$clone(), $t);
                    this.panel.pivot = new pc.Vec2( 0.0, 1.0 );
                    this.panel.anchoredPosition = this.landscape ? new pc.Vec2( 10.0, -10.0 ) : new pc.Vec2( 0.0, -10.0 );
                    var s = this.landscape ? UnityEngine.Mathf.Min(1.0, (c.y - 140.0) / this.panel.sizeDelta.y) : 1.0;
                    this.panel.localScale = new pc.Vec3( s, s, 1.0 );
                }

                if (UnityEngine.Component.op_Inequality(this.hintPill, null)) {
                    this.hintPill.anchorMin = ($t1 = this.landscape ? new pc.Vec2( 0.69, 0.88 ) : new pc.Vec2( 0.5, 0.56 ), this.hintPill.anchorMax = $t1.$clone(), $t1);
                    this.hintPill.anchoredPosition = pc.Vec2.ZERO.clone();
                }

                this.ApplySafeArea();
                this.FitBackground();
                $t2 = Bridge.getEnumerator(this.monsters);
                try {
                    while ($t2.moveNext()) {
                        var m = $t2.Current;
                        if (!m.dying) {
                            this.PlaceMonster(m);
                        }
                    }
                } finally {
                    if (Bridge.is($t2, System.IDisposable)) {
                        $t2.System$IDisposable$Dispose();
                    }
                }
            },
            /*MelonAd.ExplosiveTapPLA.ApplyLayout end.*/

            /*MelonAd.ExplosiveTapPLA.ApplySafeArea start.*/
            ApplySafeArea: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#ApplySafeArea", this ); }

                if (UnityEngine.Component.op_Equality(this.safeRoot, null)) {
                    return;
                }
                var canvas = this.safeRoot.GetComponentInParent(UnityEngine.Canvas);
                var scale = UnityEngine.Component.op_Inequality(canvas, null) && canvas.scaleFactor > 0.0 ? canvas.scaleFactor : 1.0;
                var sa = UnityEngine.Screen.safeArea.$clone();
                var left = sa.xMin / scale, right = (UnityEngine.Screen.width - sa.xMax) / scale;
                var bottom = sa.yMin / scale, top = (UnityEngine.Screen.height - sa.yMax) / scale;
                if (this.landscape) {
                    left = UnityEngine.Mathf.Max(left, 60.0);
                    right = UnityEngine.Mathf.Max(right, 60.0);
                    top = UnityEngine.Mathf.Max(top, 20.0);
                } else {
                    top = UnityEngine.Mathf.Max(top, 120.0);
                    left = UnityEngine.Mathf.Max(left, 24.0);
                    right = UnityEngine.Mathf.Max(right, 24.0);
                }
                bottom = UnityEngine.Mathf.Max(bottom, 20.0);
                this.safeRoot.anchorMin = pc.Vec2.ZERO.clone();
                this.safeRoot.anchorMax = pc.Vec2.ONE.clone();
                this.safeRoot.offsetMin = new pc.Vec2( left, bottom );
                this.safeRoot.offsetMax = new pc.Vec2( -right, -top );
            },
            /*MelonAd.ExplosiveTapPLA.ApplySafeArea end.*/

            /*MelonAd.ExplosiveTapPLA.FitBackground start.*/
            FitBackground: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#FitBackground", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.background, null) || this.background.texture == null) {
                    return;
                }
                var r = this.background.rectTransform;
                r.anchorMin = pc.Vec2.ZERO.clone();
                r.anchorMax = pc.Vec2.ONE.clone();
                r.sizeDelta = pc.Vec2.ZERO.clone();
                r.anchoredPosition = pc.Vec2.ZERO.clone();
                var screenAspect = UnityEngine.Screen.width / UnityEngine.Mathf.Max(1, UnityEngine.Screen.height);
                var texAspect = this.background.texture.width / UnityEngine.Mathf.Max(1, this.background.texture.height);
                if (screenAspect > texAspect) {
                    var h = texAspect / screenAspect;
                    this.background.uvRect = new UnityEngine.Rect.$ctor1(0.0, (1.0 - h) * 0.5, 1.0, h);
                } else {
                    var w = screenAspect / texAspect;
                    this.background.uvRect = new UnityEngine.Rect.$ctor1((1.0 - w) * 0.5, 0.0, w, 1.0);
                }
            },
            /*MelonAd.ExplosiveTapPLA.FitBackground end.*/

            /*MelonAd.ExplosiveTapPLA.FinishGame start.*/
            FinishGame: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#FinishGame", this ); }

                if (this.finished) {
                    return;
                }
                this.finished = true;
                this.phase = MelonAd.ExplosiveTapPLA.Phase.Done;
                this.HideHand();
                if (UnityEngine.Component.op_Inequality(this.hintPill, null)) {
                    this.hintPill.gameObject.SetActive(false);
                }
                MelonAd.LunaBridge.GameEnded();
                MelonAd.LunaBridge.InstallFullGame();
            },
            /*MelonAd.ExplosiveTapPLA.FinishGame end.*/

            /*MelonAd.ExplosiveTapPLA.PlaySfx start.*/
            PlaySfx: function (clip, pitch) {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA#PlaySfx", this ); }

                if (clip == null || this.sfxSources.Count === 0) {
                    return;
                }
                var s = this.sfxSources.getItem(this.nextSfx);
                this.nextSfx = (((this.nextSfx + 1) | 0)) % this.sfxSources.Count;
                s.Stop();
                s.clip = clip;
                s.pitch = pitch;
                s.volume = this.sfxVolume;
                s.Play();
            },
            /*MelonAd.ExplosiveTapPLA.PlaySfx end.*/


        }
    });
    /*MelonAd.ExplosiveTapPLA end.*/

    /*MelonAd.ExplosiveTapPLA+Monster start.*/
    Bridge.define("MelonAd.ExplosiveTapPLA.Monster", {
        $kind: 1002,
        fields: {
            root: null,
            groups: null,
            fragmentVelocity: null,
            fragmentSpin: null,
            parts: null,
            partImgs: null,
            skin: 0,
            slotX: 0,
            dying: false,
            gone: false,
            entering: false,
            vel: null,
            deadTime: 0,
            idlePhase: 0,
            size: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA.Monster#init", this ); }

                this.vel = new UnityEngine.Vector2();
                this.groups = System.Array.init(MelonAd.ExplosiveTapPLA.GroupCount, null, UnityEngine.RectTransform);
                this.parts = new (System.Collections.Generic.List$1(MelonAd.ExplosiveTapPLA.RigPart)).ctor();
                this.partImgs = new (System.Collections.Generic.List$1(UnityEngine.UI.Image)).ctor();
            }
        }
    });
    /*MelonAd.ExplosiveTapPLA+Monster end.*/

    /*MelonAd.ExplosiveTapPLA+Particle start.*/
    Bridge.define("MelonAd.ExplosiveTapPLA.Particle", {
        $kind: 1002,
        fields: {
            r: null,
            img: null,
            active: false,
            vel: null,
            t: 0,
            dur: 0,
            s0: 0,
            s1: 0,
            grav: 0,
            spin: 0,
            c0: null,
            c1: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA.Particle#init", this ); }

                this.vel = new UnityEngine.Vector2();
                this.c0 = new UnityEngine.Color();
                this.c1 = new UnityEngine.Color();
            }
        }
    });
    /*MelonAd.ExplosiveTapPLA+Particle end.*/

    /*MelonAd.ExplosiveTapPLA+Phase start.*/
    Bridge.define("MelonAd.ExplosiveTapPLA.Phase", {
        $kind: 1006,
        statics: {
            fields: {
                Wave1: 0,
                Transition: 1,
                Wave2: 2,
                FinalBlast: 3,
                Done: 4
            }
        }
    });
    /*MelonAd.ExplosiveTapPLA+Phase end.*/

    /*MelonAd.ExplosiveTapPLA+RigPart start.*/
    /**
     * One sprite of a segmented ragdoll, in prefab units relative to the feet (bottom center).
     *
     * @public
     * @class MelonAd.ExplosiveTapPLA.RigPart
     */
    Bridge.define("MelonAd.ExplosiveTapPLA.RigPart", {
        $kind: 1002,
        fields: {
            skin: 0,
            group: 0,
            sprite: null,
            pos: null,
            size: null,
            flip: false,
            order: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.ExplosiveTapPLA.RigPart#init", this ); }

                this.pos = new UnityEngine.Vector2();
                this.size = new UnityEngine.Vector2();
            }
        }
    });
    /*MelonAd.ExplosiveTapPLA+RigPart end.*/

    /*MelonAd.ExplosiveTapPLA+RigSkin start.*/
    /**
     * Joint heights of a ragdoll in prefab units above the feet.
     *
     * @public
     * @class MelonAd.ExplosiveTapPLA.RigSkin
     */
    Bridge.define("MelonAd.ExplosiveTapPLA.RigSkin", {
        $kind: 1002,
        fields: {
            hipY: 0,
            neckY: 0,
            shoulderY: 0,
            top: 0,
            width: 0
        }
    });
    /*MelonAd.ExplosiveTapPLA+RigSkin end.*/

    /*MelonAd.FlameParticle start.*/
    /**
     * Pooled flame blob: real physics circle (blocked by pins/walls), visual scales and fades over 0.75s.
     *
     * @public
     * @class MelonAd.FlameParticle
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.FlameParticle", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            rb: null,
            visual: null,
            sr: null,
            life: 0,
            t: 0,
            s: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.FlameParticle#init", this ); }

                this.life = 0.75;
            }
        },
        methods: {
            /*MelonAd.FlameParticle.Launch start.*/
            Launch: function (pos, vel, angVelDeg) {
if ( TRACE ) { TRACE( "MelonAd.FlameParticle#Launch", this ); }

                this.transform.position = UnityEngine.Vector3.FromVector2(pos.$clone());
                this.transform.rotation = pc.Quat.IDENTITY.clone();
                this.gameObject.SetActive(true);
                this.rb.position = pos.$clone();
                this.rb.rotation = 0.0;
                this.rb.linearVelocity = vel.$clone();
                this.rb.angularVelocity = angVelDeg;
                this.t = 0.0;
                this.s = UnityEngine.Random.value + 0.5;
                this.Apply();
            },
            /*MelonAd.FlameParticle.Launch end.*/

            /*MelonAd.FlameParticle.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.FlameParticle#Update", this ); }

                this.t += UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05) / this.life;
                if (this.t >= 1.0) {
                    this.gameObject.SetActive(false);
                    return;
                }
                this.Apply();
            },
            /*MelonAd.FlameParticle.Update end.*/

            /*MelonAd.FlameParticle.Apply start.*/
            Apply: function () {
if ( TRACE ) { TRACE( "MelonAd.FlameParticle#Apply", this ); }

                var sc = Math.sin(UnityEngine.Mathf.PI * this.t) * this.s * 0.5 + 0.1 + this.t * 0.5;
                this.visual.localScale = new pc.Vec3( sc, sc, 1.0 );
                var c = this.sr.color.$clone();
                c.a = 1.0 - this.t;
                this.sr.color = c.$clone();
            },
            /*MelonAd.FlameParticle.Apply end.*/


        }
    });
    /*MelonAd.FlameParticle end.*/

    /*MelonAd.FlameThrower start.*/
    /**
     * Flamethrower (top left). Oscillates and emits flame blobs continuously; blocked by the left diagonal pin.
     *
     * @public
     * @class MelonAd.FlameThrower
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.FlameThrower", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            prefab: null,
            particleRoot: null,
            poolSize: 0,
            width: 0,
            speed: 0,
            pool: null,
            tk: 0,
            acc: 0,
            next: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.FlameThrower#init", this ); }

                this.poolSize = 60;
                this.width = 2.59;
                this.speed = 10.0;
            }
        },
        methods: {
            /*MelonAd.FlameThrower.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MelonAd.FlameThrower#Start", this ); }

                this.pool = System.Array.init(this.poolSize, null, MelonAd.FlameParticle);
                for (var i = 0; i < this.poolSize; i = (i + 1) | 0) {
                    this.pool[i] = UnityEngine.Object.Instantiate(MelonAd.FlameParticle, this.prefab, this.particleRoot);
                    this.pool[i].gameObject.SetActive(false);
                }
            },
            /*MelonAd.FlameThrower.Start end.*/

            /*MelonAd.FlameThrower.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.FlameThrower#Update", this ); }

                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);
                this.tk += dt;
                var a = -(1.0 + Math.sin(this.tk) * 0.5);
                this.transform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, a * UnityEngine.Mathf.Rad2Deg );

                var rate = UnityEngine.MonoBehaviour.op_Inequality(MelonAd.GameConfig.I, null) ? MelonAd.GameConfig.I.flameRate : 60.0;
                this.acc += dt * rate;
                if (this.acc > 5.0) {
                    this.acc = 5.0;
                }
                while (this.acc >= 1.0) {
                    this.acc -= 1.0;
                    this.Emit(a);
                }
            },
            /*MelonAd.FlameThrower.Update end.*/

            /*MelonAd.FlameThrower.Emit start.*/
            Emit: function (a) {
if ( TRACE ) { TRACE( "MelonAd.FlameThrower#Emit", this ); }

                var dir = new pc.Vec2( Math.cos(a), Math.sin(a) );
                var pos = UnityEngine.Vector2.FromVector3(this.transform.position).add( dir.$clone().scale( (this.width * 0.5) ) );
                for (var k = 0; k < this.pool.length; k = (k + 1) | 0) {
                    var i = (((this.next + k) | 0)) % this.pool.length;
                    if (this.pool[i].gameObject.activeSelf) {
                        continue;
                    }
                    this.next = (i + 1) | 0;
                    this.pool[i].Launch(pos, dir.$clone().scale( this.speed ), (UnityEngine.Random.value - 0.5) * 4.0 * UnityEngine.Mathf.Rad2Deg);
                    return;
                }
            },
            /*MelonAd.FlameThrower.Emit end.*/

            /*MelonAd.FlameThrower.ResetState start.*/
            ResetState: function () {
if ( TRACE ) { TRACE( "MelonAd.FlameThrower#ResetState", this ); }

                this.tk = 0.0;
                this.acc = 0.0;
                if (this.pool != null) {
                    for (var i = 0; i < this.pool.length; i = (i + 1) | 0) {
                        this.pool[i].gameObject.SetActive(false);
                    }
                }
            },
            /*MelonAd.FlameThrower.ResetState end.*/


        }
    });
    /*MelonAd.FlameThrower end.*/

    /*MelonAd.FxKind start.*/
    Bridge.define("MelonAd.FxKind", {
        $kind: 6,
        statics: {
            fields: {
                Smoke: 0,
                FlamePuff: 1,
                Debris: 2,
                Bubble: 3
            }
        }
    });
    /*MelonAd.FxKind end.*/

    /*MelonAd.FxManager start.*/
    /**
     * Pooled sprite effects (smoke, flame puffs, debris, blood, acid bubbles).
     One Update loop for everything, no Instantiate at runtime after prewarm.
     Motion formulas ported 1:1 from the original (converted px/ms -&gt; units/s, y flipped).
     *
     * @public
     * @class MelonAd.FxManager
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.FxManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                I: null
            },
            methods: {
                /*MelonAd.FxManager.SetAlpha:static start.*/
                SetAlpha: function (f, a) {
if ( TRACE ) { TRACE( "MelonAd.FxManager#SetAlpha", this ); }

                    var c = f.sr.color.$clone();
                    c.a = a;
                    f.sr.color = c.$clone();
                },
                /*MelonAd.FxManager.SetAlpha:static end.*/

                /*MelonAd.FxManager.RandOffset:static start.*/
                RandOffset: function (radius) {
if ( TRACE ) { TRACE( "MelonAd.FxManager#RandOffset", this ); }

                    var a = UnityEngine.Random.value * UnityEngine.Mathf.PI * 2.0;
                    var n = radius * UnityEngine.Random.value;
                    return new pc.Vec2( Math.cos(a) * n, Math.sin(a) * n );
                },
                /*MelonAd.FxManager.RandOffset:static end.*/


            }
        },
        fields: {
            smoke: null,
            flame: null,
            blood: null,
            spikeShard: null,
            bulletShard: null,
            bubble: null,
            prewarm: 0,
            sortingOrder: 0,
            pool: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.FxManager#init", this ); }

                this.prewarm = 160;
                this.sortingOrder = 250;
                this.pool = new (System.Collections.Generic.List$1(MelonAd.FxManager.Fx)).ctor();
            }
        },
        methods: {
            /*MelonAd.FxManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MelonAd.FxManager#Awake", this ); }

                MelonAd.FxManager.I = this;
                for (var i = 0; i < this.prewarm; i = (i + 1) | 0) {
                    this.Create();
                }
            },
            /*MelonAd.FxManager.Awake end.*/

            /*MelonAd.FxManager.Create start.*/
            Create: function () {
if ( TRACE ) { TRACE( "MelonAd.FxManager#Create", this ); }

                var f = new MelonAd.FxManager.Fx();
                f.go = new UnityEngine.GameObject.$ctor2("fx");
                f.t = f.go.transform;
                f.t.SetParent(this.transform, false);
                f.sr = f.go.AddComponent(UnityEngine.SpriteRenderer);
                f.sr.sortingOrder = this.sortingOrder;
                f.go.SetActive(false);
                this.pool.add(f);
                return f;
            },
            /*MelonAd.FxManager.Create end.*/

            /*MelonAd.FxManager.Take start.*/
            Take: function (kind, sp, dur, delay) {
if ( TRACE ) { TRACE( "MelonAd.FxManager#Take", this ); }

                var f = null;
                for (var i = 0; i < this.pool.Count; i = (i + 1) | 0) {
                    if (!this.pool.getItem(i).active) {
                        f = this.pool.getItem(i);
                        break;
                    }
                }
                if (f == null) {
                    f = this.Create();
                }
                f.kind = kind;
                f.sr.sprite = sp;
                f.dur = dur;
                f.delay = delay;
                f.time = 0.0;
                f.active = true;
                f.t.localScale = new pc.Vec3( 1, 1, 1 );
                f.t.localRotation = pc.Quat.IDENTITY.clone();
                MelonAd.FxManager.SetAlpha(f, 0.0);
                f.go.SetActive(true);
                return f;
            },
            /*MelonAd.FxManager.Take end.*/

            /*MelonAd.FxManager.BurnPuff start.*/
            /**
             * Smoke + delayed flame puff (function X in the original).
             *
             * @instance
             * @public
             * @this MelonAd.FxManager
             * @memberof MelonAd.FxManager
             * @param   {UnityEngine.Vector2}    p
             * @return  {void}
             */
            BurnPuff: function (p) {
if ( TRACE ) { TRACE( "MelonAd.FxManager#BurnPuff", this ); }

                var f = this.Take(MelonAd.FxKind.Smoke, this.smoke, 2.0, 0.0);
                var o = MelonAd.FxManager.RandOffset(0.4);
                f.sx = p.x + o.x;
                f.y = p.y + o.y;
                f.vv = UnityEngine.Random.value + 1.0;
                f.w = UnityEngine.Random.value * UnityEngine.Mathf.PI;
                f.l = 0.7 * (UnityEngine.Random.value + 1.0);
                f.s = 1.0 + 2.0 * UnityEngine.Random.value;
                f.t.position = new pc.Vec3( f.sx, f.y, 0.0 );
                f.t.localScale = pc.Vec3.ZERO.clone();

                var g = this.Take(MelonAd.FxKind.FlamePuff, this.flame, 2.0, 0.35);
                o = MelonAd.FxManager.RandOffset(0.4);
                g.sx = p.x + o.x;
                g.y = p.y + o.y;
                g.vv = 0.1 * (UnityEngine.Random.value + 1.0);
                g.w = UnityEngine.Random.value * UnityEngine.Mathf.PI;
                g.l = 0.7 * (UnityEngine.Random.value + 1.0);
                g.s = (1.0 + 2.0 * UnityEngine.Random.value) / 3.0;
                g.t.position = new pc.Vec3( g.sx, g.y, 0.0 );
                g.t.localScale = pc.Vec3.ZERO.clone();
            },
            /*MelonAd.FxManager.BurnPuff end.*/

            /*MelonAd.FxManager.Debris start.*/
            Debris: function (sp, p, count) {
if ( TRACE ) { TRACE( "MelonAd.FxManager#Debris", this ); }

                for (var i = 0; i < count; i = (i + 1) | 0) {
                    var f = this.Take(MelonAd.FxKind.Debris, sp, 2.0, 0.0);
                    var o = MelonAd.FxManager.RandOffset(0.4);
                    f.t.position = new pc.Vec3( p.x + o.x, p.y + o.y, 0.0 );
                    f.dx = o.x;
                    f.vv = -200.0 * (UnityEngine.Random.value + 1.0);
                    MelonAd.FxManager.SetAlpha(f, 1.0);
                }
            },
            /*MelonAd.FxManager.Debris end.*/

            /*MelonAd.FxManager.Blood start.*/
            Blood: function (p, count) {
if ( TRACE ) { TRACE( "MelonAd.FxManager#Blood", this ); }

                this.Debris(this.blood, p, count);
            },
            /*MelonAd.FxManager.Blood end.*/

            /*MelonAd.FxManager.Bubble start.*/
            Bubble: function (p) {
if ( TRACE ) { TRACE( "MelonAd.FxManager#Bubble", this ); }

                var f = this.Take(MelonAd.FxKind.Bubble, this.bubble, 0.3 + 0.5 * UnityEngine.Random.value, 0.0);
                f.t.position = new pc.Vec3( p.x + (UnityEngine.Random.value - 0.5), p.y + (UnityEngine.Random.value - 0.5), 0.0 );
                MelonAd.FxManager.SetAlpha(f, 1.0);
            },
            /*MelonAd.FxManager.Bubble end.*/

            /*MelonAd.FxManager.ClearAll start.*/
            ClearAll: function () {
if ( TRACE ) { TRACE( "MelonAd.FxManager#ClearAll", this ); }

                for (var i = 0; i < this.pool.Count; i = (i + 1) | 0) {
                    if (!this.pool.getItem(i).active) {
                        continue;
                    }
                    this.pool.getItem(i).active = false;
                    this.pool.getItem(i).go.SetActive(false);
                }
            },
            /*MelonAd.FxManager.ClearAll end.*/

            /*MelonAd.FxManager.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.FxManager#Update", this ); }

                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);
                for (var i = 0; i < this.pool.Count; i = (i + 1) | 0) {
                    var f = this.pool.getItem(i);
                    if (!f.active) {
                        continue;
                    }
                    if (f.delay > 0.0) {
                        f.delay -= dt;
                        continue;
                    }

                    f.time += dt;
                    var t = f.time / f.dur;
                    if (t >= 1.0) {
                        f.active = false;
                        f.go.SetActive(false);
                        continue;
                    }

                    if (f.kind === MelonAd.FxKind.Smoke || f.kind === MelonAd.FxKind.FlamePuff) {
                        f.y += f.vv * dt;
                        f.vv += dt;
                        var x = f.sx + f.l * Math.sin(f.w * t);
                        f.t.position = new pc.Vec3( x, f.y, 0.0 );
                        var sc = f.kind === MelonAd.FxKind.Smoke ? f.s * t : f.s * Math.sin(UnityEngine.Mathf.PI * t);
                        f.t.localScale = new pc.Vec3( sc, sc, 1.0 );
                        MelonAd.FxManager.SetAlpha(f, Math.sin(UnityEngine.Mathf.PI * t) / 20.0);
                    } else if (f.kind === MelonAd.FxKind.Debris) {
                        var pos = f.t.position.$clone();
                        pos.x += f.dx * 10.0 * dt;
                        pos.y -= f.vv * dt * 0.05;
                        f.vv += dt * 1000.0;
                        f.t.position = pos.$clone();
                        MelonAd.FxManager.SetAlpha(f, 1.0 - t);
                    } else {
                        var pos1 = f.t.position.$clone();
                        pos1.y += 2.0 * dt;
                        f.t.position = pos1.$clone();
                        MelonAd.FxManager.SetAlpha(f, 1.0 - t);
                    }
                }
            },
            /*MelonAd.FxManager.Update end.*/


        }
    });
    /*MelonAd.FxManager end.*/

    /*MelonAd.FxManager+Fx start.*/
    Bridge.define("MelonAd.FxManager.Fx", {
        $kind: 1002,
        fields: {
            go: null,
            t: null,
            sr: null,
            kind: 0,
            active: false,
            time: 0,
            dur: 0,
            delay: 0,
            sx: 0,
            y: 0,
            vv: 0,
            w: 0,
            l: 0,
            s: 0,
            dx: 0
        }
    });
    /*MelonAd.FxManager+Fx end.*/

    /*MelonAd.GameConfig start.*/
    /**
     * Gameplay tunables (Inspector only). Only the Tutorial toggle is exposed to Luna Playground.
     Defaults mirror the original HTML playable.
     *
     * @public
     * @class MelonAd.GameConfig
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.GameConfig", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                I: null
            }
        },
        fields: {
            retries: 0,
            failPopupDelay: 0,
            rifleInterval: 0,
            rifleBurstAfterPin: 0,
            flameRate: 0,
            pinTapRadius: 0,
            showTutorial: false,
            iosLink: null,
            androidLink: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.GameConfig#init", this ); }

                this.retries = 1;
                this.failPopupDelay = 1.5;
                this.rifleInterval = 0.05;
                this.rifleBurstAfterPin = 1.6;
                this.flameRate = 60.0;
                this.pinTapRadius = 0.35;
                this.showTutorial = true;
                this.iosLink = "";
                this.androidLink = "";
            }
        },
        methods: {
            /*MelonAd.GameConfig.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MelonAd.GameConfig#Awake", this ); }

                MelonAd.GameConfig.I = this;
            },
            /*MelonAd.GameConfig.Awake end.*/


        }
    });
    /*MelonAd.GameConfig end.*/

    /*MelonAd.GameManager start.*/
    /**
     * Flow + input. The level is the Level_0 prefab INSTANCE placed in the scene under Canvas/World
     (no runtime Instantiate); retry restores it with LevelRefs.ResetLevel().
     Win zoom scales/moves Canvas/World (the camera is bound to the Screen Space - Camera canvas).
     *
     * @public
     * @class MelonAd.GameManager
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.GameManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                I: null
            }
        },
        fields: {
            level: null,
            zoomRoot: null,
            cam: null,
            ui: null,
            cta: null,
            tapFinger: null,
            dragFinger: null,
            dragFingerSprite: null,
            pickMask: null,
            winZoom: 0,
            winFocus: null,
            winZoomDuration: 0,
            winPopupDelay: 0,
            dragFrequency: 0,
            dragDamping: 0,
            dragMaxForce: 0,
            tapFingerOffset: null,
            State: 0,
            retriesUsed: 0,
            musicStarted: false,
            firstRound: false,
            dragGrab: null,
            dragTarget: null,
            tapT: 0,
            dragT: 0,
            dragStart: null,
            dragHintActive: false,
            zoomPos0: null,
            zoomScale0: null,
            zoomRoutine: null,
            winPending: false
        },
        props: {
            /**
             * True while the player is holding a body part.
             *
             * @instance
             * @public
             * @readonly
             * @memberof MelonAd.GameManager
             * @function IsDragging
             * @type boolean
             */
            IsDragging: {
                get: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#IsDragging#get", this ); }

                    return UnityEngine.MonoBehaviour.op_Inequality(this.dragGrab, null);
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#init", this ); }

                this.pickMask = new UnityEngine.LayerMask();
                this.winFocus = new UnityEngine.Vector2();
                this.tapFingerOffset = new UnityEngine.Vector2();
                this.dragTarget = new UnityEngine.Vector2();
                this.dragStart = new UnityEngine.Vector3();
                this.zoomPos0 = new UnityEngine.Vector2();
                this.zoomScale0 = new UnityEngine.Vector3();
                this.winZoom = 1.526;
                this.winFocus = new pc.Vec2( 8.717, -1.805 );
                this.winZoomDuration = 1.0;
                this.winPopupDelay = 1.0;
                this.dragFrequency = 5.0;
                this.dragDamping = 0.7;
                this.dragMaxForce = 3000.0;
                this.tapFingerOffset = new pc.Vec2( 0.0, -5.2 );
                this.firstRound = true;
            }
        },
        methods: {
            /*MelonAd.GameManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#Awake", this ); }

                MelonAd.GameManager.I = this;
                if (UnityEngine.Component.op_Inequality(this.zoomRoot, null)) {
                    this.zoomPos0 = this.zoomRoot.anchoredPosition.$clone();
                    this.zoomScale0 = this.zoomRoot.localScale.$clone();
                }
            },
            /*MelonAd.GameManager.Awake end.*/

            /*MelonAd.GameManager.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#Start", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.level, null)) {
                    this.level.Init();
                }
                this.BeginRound();
            },
            /*MelonAd.GameManager.Start end.*/

            /*MelonAd.GameManager.TutorialOn start.*/
            TutorialOn: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#TutorialOn", this ); }

                return UnityEngine.MonoBehaviour.op_Equality(MelonAd.GameConfig.I, null) || MelonAd.GameConfig.I.showTutorial;
            },
            /*MelonAd.GameManager.TutorialOn end.*/

            /*MelonAd.GameManager.BeginRound start.*/
            BeginRound: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#BeginRound", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.level, null)) {
                    UnityEngine.Debug.LogError$2("[GameManager] Assign the Level_0 instance (LevelRefs) placed under Canvas/World.");
                    return;
                }
                this.winPending = false;
                if (!this.firstRound) {
                    this.level.ResetLevel();
                }
                this.firstRound = false;
                if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.FxManager.I, null)) {
                    MelonAd.FxManager.I.ClearAll();
                }

                this.State = MelonAd.GameState.Run;
                this.dragGrab = null;

                if (this.zoomRoutine != null) {
                    this.StopCoroutine$2(this.zoomRoutine);
                    this.zoomRoutine = null;
                }
                if (UnityEngine.Component.op_Inequality(this.zoomRoot, null)) {
                    this.zoomRoot.anchoredPosition = this.zoomPos0.$clone();
                    this.zoomRoot.localScale = this.zoomScale0.$clone();
                }

                this.ui.HideFail();
                this.ui.HideWin();
                if (UnityEngine.MonoBehaviour.op_Inequality(this.cta, null)) {
                    this.cta.Hide();
                }
                this.ui.ShowHint(true);

                var tut = this.TutorialOn() && UnityEngine.MonoBehaviour.op_Inequality(this.level.tutorPin, null);
                this.tapFinger.gameObject.SetActive(tut);
                if (tut) {
                    this.tapFinger.position = this.level.tutorPin.transform.position.$clone().add( UnityEngine.Vector3.FromVector2((this.tapFingerOffset.$clone().scale( this.WorldScale() ))) );
                }
                this.tapT = 0.0;

                this.dragFinger.gameObject.SetActive(false);
                this.dragHintActive = false;
                this.SetDragFingerAlpha(1.0);
            },
            /*MelonAd.GameManager.BeginRound end.*/

            /*MelonAd.GameManager.WorldScale start.*/
            /**
             * World scale of the level container (1 at rest, grows during win zoom).
             *
             * @instance
             * @private
             * @this MelonAd.GameManager
             * @memberof MelonAd.GameManager
             * @return  {number}
             */
            WorldScale: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#WorldScale", this ); }

                return UnityEngine.MonoBehaviour.op_Inequality(this.level, null) ? this.level.transform.lossyScale.x : 1.0;
            },
            /*MelonAd.GameManager.WorldScale end.*/

            /*MelonAd.GameManager.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#Update", this ); }

                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);

                if (UnityEngine.Input.GetMouseButtonDown(0)) {
                    this.OnPointerDown(this.ScreenToWorld(UnityEngine.Input.mousePosition));
                }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.dragGrab, null)) {
                    if (UnityEngine.Input.GetMouseButton(0) && this.dragGrab.CanGrab()) {
                        this.dragTarget = this.ScreenToWorld(UnityEngine.Input.mousePosition);
                    } else {
                        this.dragGrab = null;
                    }
                }

                this.UpdateTutorial(dt);
            },
            /*MelonAd.GameManager.Update end.*/

            /*MelonAd.GameManager.FixedUpdate start.*/
            FixedUpdate: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#FixedUpdate", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.dragGrab, null)) {
                    return;
                }
                var rb = this.dragGrab.rb;
                var m = rb.mass;
                var w = 6.28318548 * this.dragFrequency;
                var k = m * w * w;
                var c = 2.0 * m * this.dragDamping * w;
                var f = (this.dragTarget.$clone().sub( rb.position )).scale( k ).sub( rb.linearVelocity.$clone().scale( c ) );
                if (f.lengthSq() > this.dragMaxForce * this.dragMaxForce) {
                    f = f.clone().normalize().$clone().scale( this.dragMaxForce );
                }
                rb.AddForce(f);
            },
            /*MelonAd.GameManager.FixedUpdate end.*/

            /*MelonAd.GameManager.ScreenToWorld start.*/
            ScreenToWorld: function (sp) {
if ( TRACE ) { TRACE( "MelonAd.GameManager#ScreenToWorld", this ); }

                var w = this.cam.ScreenToWorldPoint(sp);
                return new pc.Vec2( w.x, w.y );
            },
            /*MelonAd.GameManager.ScreenToWorld end.*/

            /*MelonAd.GameManager.OnPointerDown start.*/
            OnPointerDown: function (p) {
if ( TRACE ) { TRACE( "MelonAd.GameManager#OnPointerDown", this ); }

                if (!this.musicStarted) {
                    this.musicStarted = true;
                    MelonAd.AudioManager.I.Play(MelonAd.Sfx.Music);
                }
                if (this.ui.IntroActive) {
                    this.ui.DismissIntro();
                    return;
                }
                this.ui.ShowHint(false);
                if (this.State !== MelonAd.GameState.Run) {
                    return;
                }

                var hits = UnityEngine.Physics2D.OverlapPointAll(p, UnityEngine.LayerMask.op_Implicit(this.pickMask.$clone()));
                for (var i = 0; i < hits.length; i = (i + 1) | 0) {
                    var pin = hits[i].GetComponent(MelonAd.Pin);
                    if (UnityEngine.MonoBehaviour.op_Inequality(pin, null) && !pin.Removed) {
                        this.RemovePin(pin);
                        return;
                    }
                }
                for (var i1 = 0; i1 < hits.length; i1 = (i1 + 1) | 0) {
                    var g = hits[i1].GetComponent(MelonAd.Grabbable);
                    if (UnityEngine.MonoBehaviour.op_Inequality(g, null) && g.CanGrab()) {
                        this.StartDrag(g, p);
                        return;
                    }
                }

                var r = UnityEngine.MonoBehaviour.op_Inequality(MelonAd.GameConfig.I, null) ? MelonAd.GameConfig.I.pinTapRadius : 0.35;
                hits = UnityEngine.Physics2D.OverlapCircleAll(p, r * this.WorldScale(), UnityEngine.LayerMask.op_Implicit(this.pickMask.$clone()));
                for (var i2 = 0; i2 < hits.length; i2 = (i2 + 1) | 0) {
                    var pin1 = hits[i2].GetComponent(MelonAd.Pin);
                    if (UnityEngine.MonoBehaviour.op_Inequality(pin1, null) && !pin1.Removed) {
                        this.RemovePin(pin1);
                        return;
                    }
                }
            },
            /*MelonAd.GameManager.OnPointerDown end.*/

            /*MelonAd.GameManager.StartDrag start.*/
            StartDrag: function (g, p) {
if ( TRACE ) { TRACE( "MelonAd.GameManager#StartDrag", this ); }

                this.dragGrab = g;
                this.dragTarget = p.$clone();
                if (UnityEngine.MonoBehaviour.op_Inequality(g.owner, null)) {
                    this.SetDragFingerAlpha(0.0);
                }
            },
            /*MelonAd.GameManager.StartDrag end.*/

            /*MelonAd.GameManager.RemovePin start.*/
            RemovePin: function (pin) {
if ( TRACE ) { TRACE( "MelonAd.GameManager#RemovePin", this ); }

                pin.Remove();
                MelonAd.AudioManager.I.PlayOverlap(MelonAd.Sfx.Door);
                if (pin.evt === MelonAd.PinEvent.Tutor) {
                    this.tapFinger.gameObject.SetActive(false);
                    if (this.TutorialOn() && UnityEngine.MonoBehaviour.op_Inequality(this.level.man, null)) {
                        this.dragFinger.gameObject.SetActive(true);
                        this.dragHintActive = true;
                        this.dragT = 0.0;
                        this.dragStart = this.level.man.head.transform.position.$clone();
                    }
                } else if (pin.evt === MelonAd.PinEvent.Flame) {
                    MelonAd.AudioManager.I.Play(MelonAd.Sfx.Flame);
                } else if (pin.evt === MelonAd.PinEvent.Fire) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(this.level.rifle, null)) {
                        this.level.rifle.OnPinRemoved();
                    }
                }
            },
            /*MelonAd.GameManager.RemovePin end.*/

            /*MelonAd.GameManager.UpdateTutorial start.*/
            UpdateTutorial: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.GameManager#UpdateTutorial", this ); }

                if (this.tapFinger.gameObject.activeSelf) {
                    this.tapT += dt / 0.75;
                    if (this.tapT >= 1.0) {
                        this.tapT -= 1.0;
                    }
                    var s = 1.0 - Math.sin(UnityEngine.Mathf.PI * this.tapT) / 8.0;
                    this.tapFinger.localScale = new pc.Vec3( s, s, 1.0 );
                }

                if (this.dragHintActive) {
                    this.dragT += dt / 1.75;
                    if (this.dragT >= 1.0) {
                        this.dragT -= 1.0;
                        if (UnityEngine.MonoBehaviour.op_Inequality(this.level.man, null)) {
                            this.dragStart = this.level.man.head.transform.position.$clone();
                        }
                    }
                    var ws = this.WorldScale();
                    if (this.dragT < 0.25) {
                        var s1 = 1.0 - Math.sin(UnityEngine.Mathf.PI * this.dragT * 2.0) / 6.0;
                        this.dragFinger.localScale = new pc.Vec3( s1, s1, 1.0 );
                        this.dragFinger.position = this.dragStart.$clone();
                    } else {
                        var u = this.dragT - 0.25;
                        var s2 = 0.8333333;
                        this.dragFinger.localScale = new pc.Vec3( s2, s2, 1.0 );
                        this.dragFinger.position = this.dragStart.$clone().add( new pc.Vec3( -u * u * 4.0, 2.0 * u, 0.0 ).clone().scale( ws ) );
                    }
                }
            },
            /*MelonAd.GameManager.UpdateTutorial end.*/

            /*MelonAd.GameManager.SetDragFingerAlpha start.*/
            SetDragFingerAlpha: function (a) {
if ( TRACE ) { TRACE( "MelonAd.GameManager#SetDragFingerAlpha", this ); }

                if (UnityEngine.Component.op_Equality(this.dragFingerSprite, null)) {
                    return;
                }
                var c = this.dragFingerSprite.color.$clone();
                c.a = a;
                this.dragFingerSprite.color = c.$clone();
            },
            /*MelonAd.GameManager.SetDragFingerAlpha end.*/

            /*MelonAd.GameManager.HideFingers start.*/
            HideFingers: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#HideFingers", this ); }

                this.tapFinger.gameObject.SetActive(false);
                this.dragFinger.gameObject.SetActive(false);
                this.dragHintActive = false;
            },
            /*MelonAd.GameManager.HideFingers end.*/

            /*MelonAd.GameManager.OnManDied start.*/
            OnManDied: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#OnManDied", this ); }

                this.dragGrab = null;
                if (this.State !== MelonAd.GameState.Run) {
                    return;
                }
                this.State = MelonAd.GameState.Fail;
                MelonAd.AudioManager.I.Stop(MelonAd.Sfx.Flame);
                MelonAd.AudioManager.I.Stop(MelonAd.Sfx.Fire);
                this.HideFingers();
                this.StartCoroutine$1(this.ShowFailLater());
            },
            /*MelonAd.GameManager.OnManDied end.*/

            /*MelonAd.GameManager.ShowFailLater start.*/
            ShowFailLater: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#ShowFailLater", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    delay,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    delay = UnityEngine.MonoBehaviour.op_Inequality(MelonAd.GameConfig.I, null) ? MelonAd.GameConfig.I.failPopupDelay : 1.5;
                                        $enumerator.current = new UnityEngine.WaitForSeconds(delay);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if (this.State === MelonAd.GameState.Fail) {
                                            MelonAd.AudioManager.I.Play(MelonAd.Sfx.Fail);
                                            this.ui.ShowFail();
                                            if (UnityEngine.MonoBehaviour.op_Inequality(this.cta, null)) {
                                                this.cta.Show();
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
            /*MelonAd.GameManager.ShowFailLater end.*/

            /*MelonAd.GameManager.OnFailButton start.*/
            OnFailButton: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#OnFailButton", this ); }

                if (this.State !== MelonAd.GameState.Fail) {
                    return;
                }
                var allowed = UnityEngine.MonoBehaviour.op_Inequality(MelonAd.GameConfig.I, null) ? MelonAd.GameConfig.I.retries : 1;
                if (this.retriesUsed >= allowed) {
                    MelonAd.LunaBridge.GameEnded();
                    MelonAd.LunaBridge.InstallFullGame();
                    return;
                }
                this.retriesUsed = (this.retriesUsed + 1) | 0;
                this.BeginRound();
            },
            /*MelonAd.GameManager.OnFailButton end.*/

            /*MelonAd.GameManager.OnExitReached start.*/
            /**
             * Called by the exit trigger. The win is confirmed only if the man is still alive a moment later
             (a body falling onto the spikes next to the sign must not count as a win).
             *
             * @instance
             * @public
             * @this MelonAd.GameManager
             * @memberof MelonAd.GameManager
             * @return  {void}
             */
            OnExitReached: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#OnExitReached", this ); }

                if (this.State !== MelonAd.GameState.Run || this.winPending) {
                    return;
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.level, null) && UnityEngine.MonoBehaviour.op_Inequality(this.level.man, null) && this.level.man.Dead) {
                    return;
                }
                this.StartCoroutine$1(this.ConfirmWin());
            },
            /*MelonAd.GameManager.OnExitReached end.*/

            /*MelonAd.GameManager.ConfirmWin start.*/
            ConfirmWin: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#ConfirmWin", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.winPending = true;
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.3);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.winPending = false;
                                        if (this.State !== MelonAd.GameState.Run) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 3;
                                        continue;
                                }
                                case 2: {
                                    return false;
                                }
                                case 3: {
                                    if (UnityEngine.MonoBehaviour.op_Inequality(this.level, null) && UnityEngine.MonoBehaviour.op_Inequality(this.level.man, null) && this.level.man.Dead) {
                                            $step = 4;
                                            continue;
                                        } 
                                        $step = 5;
                                        continue;
                                }
                                case 4: {
                                    return false;
                                }
                                case 5: {
                                    if (this.IsDragging) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 7;
                                        continue;
                                }
                                case 6: {
                                    return false;
                                }
                                case 7: {
                                    // picked up again: wait until it rests in the zone again
                                        this.DoWin();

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
            /*MelonAd.GameManager.ConfirmWin end.*/

            /*MelonAd.GameManager.DoWin start.*/
            DoWin: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#DoWin", this ); }

                this.State = MelonAd.GameState.Win;
                this.dragGrab = null;
                this.HideFingers();
                MelonAd.AudioManager.I.Play(MelonAd.Sfx.Complete);
                if (UnityEngine.MonoBehaviour.op_Inequality(this.cta, null)) {
                    this.cta.Show();
                }
                this.StartCoroutine$1(this.ShowWinLater());
                if (UnityEngine.Component.op_Inequality(this.zoomRoot, null)) {
                    this.zoomRoutine = this.StartCoroutine$1(this.ZoomToExit());
                }
            },
            /*MelonAd.GameManager.DoWin end.*/

            /*MelonAd.GameManager.ShowWinLater start.*/
            ShowWinLater: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#ShowWinLater", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(this.winPopupDelay);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if (this.State === MelonAd.GameState.Win) {
                                            this.ui.ShowWin();
                                            if (UnityEngine.MonoBehaviour.op_Inequality(this.cta, null)) {
                                                this.cta.Show();
                                            } // keep the invisible CTA above the popup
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
            /*MelonAd.GameManager.ShowWinLater end.*/

            /*MelonAd.GameManager.OnTimeUp start.*/
            /**
             * Luna play-time limit reached: stop the round and wait for a tap on the invisible CTA.
             *
             * @instance
             * @public
             * @this MelonAd.GameManager
             * @memberof MelonAd.GameManager
             * @return  {void}
             */
            OnTimeUp: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#OnTimeUp", this ); }

                if (this.State === MelonAd.GameState.Run) {
                    this.State = MelonAd.GameState.Fail;
                    this.dragGrab = null;
                    MelonAd.AudioManager.I.Stop(MelonAd.Sfx.Flame);
                    MelonAd.AudioManager.I.Stop(MelonAd.Sfx.Fire);
                    this.HideFingers();
                    this.ui.ShowHint(false);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.cta, null)) {
                    this.cta.Show();
                }
            },
            /*MelonAd.GameManager.OnTimeUp end.*/

            /*MelonAd.GameManager.ZoomToExit start.*/
            ZoomToExit: function () {
if ( TRACE ) { TRACE( "MelonAd.GameManager#ZoomToExit", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    p0,
                    s0,
                    s1,
                    focus,
                    p1,
                    t,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    p0 = this.zoomRoot.anchoredPosition.$clone();
                                        s0 = this.zoomRoot.localScale.$clone();
                                        s1 = this.zoomScale0.$clone().clone().scale( this.winZoom );
                                        focus = UnityEngine.Vector2.FromVector3(this.level.transform.localPosition).add( this.winFocus );
                                        p1 = focus.$clone().scale( -1 ).scale( s1.x );
                                        t = 0.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < 1.0 ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    t += UnityEngine.Time.deltaTime / UnityEngine.Mathf.Max(0.01, this.winZoomDuration);
                                        if (t > 1.0) {
                                            t = 1.0;
                                        }
                                        this.zoomRoot.anchoredPosition = new pc.Vec2().lerp( p0, p1, t );
                                        this.zoomRoot.localScale = new pc.Vec3().lerp( s0, s1, t );
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    this.zoomRoutine = null;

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
            /*MelonAd.GameManager.ZoomToExit end.*/


        }
    });
    /*MelonAd.GameManager end.*/

    /*MelonAd.GameState start.*/
    Bridge.define("MelonAd.GameState", {
        $kind: 6,
        statics: {
            fields: {
                Run: 0,
                Fail: 1,
                Win: 2
            }
        }
    });
    /*MelonAd.GameState end.*/

    /*MelonAd.Grabbable start.*/
    /**
     * Marks a dynamic body the player can drag (ragdoll parts, chair).
     *
     * @public
     * @class MelonAd.Grabbable
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.Grabbable", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            rb: null,
            owner: null
        },
        methods: {
            /*MelonAd.Grabbable.CanGrab start.*/
            CanGrab: function () {
if ( TRACE ) { TRACE( "MelonAd.Grabbable#CanGrab", this ); }

                return UnityEngine.MonoBehaviour.op_Equality(this.owner, null) || !this.owner.Dead;
            },
            /*MelonAd.Grabbable.CanGrab end.*/


        }
    });
    /*MelonAd.Grabbable end.*/

    /*MelonAd.LevelRefs start.*/
    /**
     * Root of the Level_0 prefab instance placed in the scene (Canvas/World).
     Captures the initial state in Awake and restores it on retry, so the level is never cloned at runtime.
     *
     * @public
     * @class MelonAd.LevelRefs
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.LevelRefs", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            man: null,
            rifle: null,
            flameThrower: null,
            tutorPin: null,
            dynamicRoot: null,
            transforms: null,
            renderers: null,
            rendererEnabled: null,
            rendererColor: null,
            colliders: null,
            colliderEnabled: null,
            bodies: null,
            initialized: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.LevelRefs#init", this ); }

                this.transforms = new (System.Collections.Generic.List$1(MelonAd.LevelRefs.TState)).ctor();
                this.renderers = new (System.Collections.Generic.List$1(UnityEngine.SpriteRenderer)).ctor();
                this.rendererEnabled = new (System.Collections.Generic.List$1(System.Boolean)).ctor();
                this.rendererColor = new (System.Collections.Generic.List$1(UnityEngine.Color)).ctor();
                this.colliders = new (System.Collections.Generic.List$1(UnityEngine.Collider2D)).ctor();
                this.colliderEnabled = new (System.Collections.Generic.List$1(System.Boolean)).ctor();
            }
        },
        methods: {
            /*MelonAd.LevelRefs.Init start.*/
            /**
             * Called by GameManager.Start: applies the selected character, then snapshots the level.
             *
             * @instance
             * @public
             * @this MelonAd.LevelRefs
             * @memberof MelonAd.LevelRefs
             * @return  {void}
             */
            Init: function () {
if ( TRACE ) { TRACE( "MelonAd.LevelRefs#Init", this ); }

                if (this.initialized) {
                    return;
                }
                this.initialized = true;
                var selector = this.GetComponentInChildren(MelonAd.CharacterSelector, true);
                if (UnityEngine.MonoBehaviour.op_Inequality(selector, null)) {
                    var chosen = selector.Apply();
                    if (UnityEngine.MonoBehaviour.op_Inequality(chosen, null)) {
                        this.man = chosen;
                    }
                }
                this.Capture();
            },
            /*MelonAd.LevelRefs.Init end.*/

            /*MelonAd.LevelRefs.Capture start.*/
            Capture: function () {
if ( TRACE ) { TRACE( "MelonAd.LevelRefs#Capture", this ); }

                var all = this.GetComponentsInChildren$1(UnityEngine.Transform, true);
                for (var i = 0; i < all.length; i = (i + 1) | 0) {
                    if (UnityEngine.Component.op_Equality(all[i], this.transform)) {
                        continue;
                    }
                    var s = new MelonAd.LevelRefs.TState();
                    s.t = all[i];
                    s.parent = all[i].parent;
                    s.pos = all[i].localPosition.$clone();
                    s.rot = all[i].localRotation.$clone();
                    s.scale = all[i].localScale.$clone();
                    s.active = all[i].gameObject.activeSelf;
                    this.transforms.add(s);
                }
                var srs = this.GetComponentsInChildren$1(UnityEngine.SpriteRenderer, true);
                for (var i1 = 0; i1 < srs.length; i1 = (i1 + 1) | 0) {
                    this.renderers.add(srs[i1]);
                    this.rendererEnabled.add(srs[i1].enabled);
                    this.rendererColor.add(srs[i1].color.$clone());
                }
                var cols = this.GetComponentsInChildren$1(UnityEngine.Collider2D, true);
                for (var i2 = 0; i2 < cols.length; i2 = (i2 + 1) | 0) {
                    this.colliders.add(cols[i2]);
                    this.colliderEnabled.add(cols[i2].enabled);
                }
                this.bodies = this.GetComponentsInChildren$1(UnityEngine.Rigidbody2D, true);
            },
            /*MelonAd.LevelRefs.Capture end.*/

            /*MelonAd.LevelRefs.ResetLevel start.*/
            /**
             * Back to the exact edit-time state (pins, spikes, ragdoll, guns, pools).
             *
             * @instance
             * @public
             * @this MelonAd.LevelRefs
             * @memberof MelonAd.LevelRefs
             * @return  {void}
             */
            ResetLevel: function () {
if ( TRACE ) { TRACE( "MelonAd.LevelRefs#ResetLevel", this ); }

                if (!this.initialized) {
                    this.Init();
                    return;
                }
                var pins = this.GetComponentsInChildren$1(MelonAd.Pin, true);
                for (var i = 0; i < pins.length; i = (i + 1) | 0) {
                    pins[i].ResetState();
                }
                var spikes = this.GetComponentsInChildren$1(MelonAd.Spike, true);
                for (var i1 = 0; i1 < spikes.length; i1 = (i1 + 1) | 0) {
                    spikes[i1].ResetState();
                }
                var acids = this.GetComponentsInChildren$1(MelonAd.Acid, true);
                for (var i2 = 0; i2 < acids.length; i2 = (i2 + 1) | 0) {
                    acids[i2].ResetState();
                }
                var pits = this.GetComponentsInChildren$1(MelonAd.MonsterPit, true);
                for (var i3 = 0; i3 < pits.length; i3 = (i3 + 1) | 0) {
                    pits[i3].ResetState();
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.rifle, null)) {
                    this.rifle.ResetState();
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.flameThrower, null)) {
                    this.flameThrower.ResetState();
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.man, null)) {
                    this.man.ResetState();
                }

                for (var i4 = 0; i4 < this.transforms.Count; i4 = (i4 + 1) | 0) {
                    var s = this.transforms.getItem(i4);
                    if (UnityEngine.Component.op_Equality(s.t, null)) {
                        continue;
                    }
                    if (UnityEngine.Component.op_Inequality(s.t.parent, s.parent)) {
                        s.t.SetParent(s.parent, false);
                    }
                    s.t.localPosition = s.pos.$clone();
                    s.t.localRotation = s.rot.$clone();
                    s.t.localScale = s.scale.$clone();
                }
                for (var i5 = 0; i5 < this.transforms.Count; i5 = (i5 + 1) | 0) {
                    var s1 = this.transforms.getItem(i5);
                    if (UnityEngine.Component.op_Inequality(s1.t, null) && s1.t.gameObject.activeSelf !== s1.active) {
                        s1.t.gameObject.SetActive(s1.active);
                    }
                }
                for (var i6 = 0; i6 < this.renderers.Count; i6 = (i6 + 1) | 0) {
                    if (UnityEngine.Component.op_Equality(this.renderers.getItem(i6), null)) {
                        continue;
                    }
                    this.renderers.getItem(i6).enabled = this.rendererEnabled.getItem(i6);
                    this.renderers.getItem(i6).color = this.rendererColor.getItem(i6).$clone();
                }
                for (var i7 = 0; i7 < this.colliders.Count; i7 = (i7 + 1) | 0) {
                    if (UnityEngine.Component.op_Inequality(this.colliders.getItem(i7), null)) {
                        this.colliders.getItem(i7).enabled = this.colliderEnabled.getItem(i7);
                    }
                }
                for (var i8 = 0; i8 < this.bodies.length; i8 = (i8 + 1) | 0) {
                    var rb = this.bodies[i8];
                    if (UnityEngine.Component.op_Equality(rb, null)) {
                        continue;
                    }
                    rb.position = UnityEngine.Vector2.FromVector3(rb.transform.position.$clone());
                    rb.rotation = rb.transform.eulerAngles.z;
                    rb.linearVelocity = pc.Vec2.ZERO.clone();
                    rb.angularVelocity = 0.0;
                    rb.WakeUp();
                }
            },
            /*MelonAd.LevelRefs.ResetLevel end.*/


        }
    });
    /*MelonAd.LevelRefs end.*/

    /*MelonAd.LevelRefs+TState start.*/
    Bridge.define("MelonAd.LevelRefs.TState", {
        $kind: 1002,
        fields: {
            t: null,
            parent: null,
            pos: null,
            scale: null,
            rot: null,
            active: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.LevelRefs.TState#init", this ); }

                this.pos = new UnityEngine.Vector3();
                this.scale = new UnityEngine.Vector3();
                this.rot = new UnityEngine.Quaternion();
            }
        }
    });
    /*MelonAd.LevelRefs+TState end.*/

    /*MelonAd.LunaBridge start.*/
    /**
     * Single entry point for all Luna Playworks SDK calls.
     *
     * @static
     * @abstract
     * @public
     * @class MelonAd.LunaBridge
     */
    Bridge.define("MelonAd.LunaBridge", {
        statics: {
            fields: {
                ended: false
            },
            methods: {
                /*MelonAd.LunaBridge.GameEnded:static start.*/
                /**
                 * Equivalent of api.playableFinished() in the original. Called once.
                 *
                 * @static
                 * @public
                 * @this MelonAd.LunaBridge
                 * @memberof MelonAd.LunaBridge
                 * @return  {void}
                 */
                GameEnded: function () {
if ( TRACE ) { TRACE( "MelonAd.LunaBridge#GameEnded", this ); }

                    if (MelonAd.LunaBridge.ended) {
                        return;
                    }
                    MelonAd.LunaBridge.ended = true;
                    UnityEngine.Debug.Log$1("[Luna] GameEnded");
                    Luna.Unity.LifeCycle.GameEnded();
                },
                /*MelonAd.LunaBridge.GameEnded:static end.*/

                /*MelonAd.LunaBridge.InstallFullGame:static start.*/
                /**
                 * CTA / store redirect.
                 *
                 * @static
                 * @public
                 * @this MelonAd.LunaBridge
                 * @memberof MelonAd.LunaBridge
                 * @return  {void}
                 */
                InstallFullGame: function () {
if ( TRACE ) { TRACE( "MelonAd.LunaBridge#InstallFullGame", this ); }

                    UnityEngine.Debug.Log$1("[Luna] InstallFullGame");
                    var c = MelonAd.GameConfig.I;
                    if (UnityEngine.MonoBehaviour.op_Inequality(c, null) && (!System.String.isNullOrEmpty(c.iosLink) || !System.String.isNullOrEmpty(c.androidLink))) {
                        Luna.Unity.Playable.InstallFullGame(c.iosLink, c.androidLink);
                    } else {
                        Luna.Unity.Playable.InstallFullGame();
                    }
                },
                /*MelonAd.LunaBridge.InstallFullGame:static end.*/

                /*MelonAd.LunaBridge.Event:static start.*/
                Event: function (name, value) {
if ( TRACE ) { TRACE( "MelonAd.LunaBridge#Event", this ); }

                    Luna.Unity.Analytics.LogEvent$1(name, value);
                },
                /*MelonAd.LunaBridge.Event:static end.*/


            }
        }
    });
    /*MelonAd.LunaBridge end.*/

    /*MelonAd.MonsterPit start.*/
    /**
     * Monster pit (replaces the acid pool in Main_SSP): a horde of zombies stands on the pit floor with
     their arms raised, reaching for the man. When he falls in, the closest one stretches up, grabs him
     and chews the body part by part. The trigger collider on this object is the "fall in" zone.
     Each monster root sits at its feet and has children: "Base" (legs+body+head), "ArmL", "ArmR".
     *
     * @public
     * @class MelonAd.MonsterPit
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.MonsterPit", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            methods: {
                /*MelonAd.MonsterPit.WaveArms:static start.*/
                WaveArms: function (m, w, amp) {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit#WaveArms", this ); }

                    if (UnityEngine.Component.op_Inequality(m.armL, null)) {
                        m.armL.localRotation = m.armL0.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, amp * Math.sin(w * 1.6) ) );
                    }
                    if (UnityEngine.Component.op_Inequality(m.armR, null)) {
                        m.armR.localRotation = m.armR0.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, -amp * Math.sin(w * 1.6 + 1.3) ) );
                    }
                },
                /*MelonAd.MonsterPit.WaveArms:static end.*/

                /*MelonAd.MonsterPit.Grab:static start.*/
                /**
                 * k = 0: arms in the raised idle pose, k = 1: arms closed in over the head (grabbing).
                 *
                 * @static
                 * @private
                 * @this MelonAd.MonsterPit
                 * @memberof MelonAd.MonsterPit
                 * @param   {MelonAd.MonsterPit.Mon}    m    
                 * @param   {number}                    k
                 * @return  {void}
                 */
                Grab: function (m, k) {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit#Grab", this ); }

                    if (UnityEngine.Component.op_Inequality(m.armL, null)) {
                        m.armL.localRotation = m.armL0.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, -40.0 * k ) );
                    }
                    if (UnityEngine.Component.op_Inequality(m.armR, null)) {
                        m.armR.localRotation = m.armR0.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, 40.0 * k ) );
                    }
                },
                /*MelonAd.MonsterPit.Grab:static end.*/

                /*MelonAd.MonsterPit.Hide:static start.*/
                Hide: function (p) {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit#Hide", this ); }

                    var srs = p.GetComponentsInChildren(UnityEngine.SpriteRenderer);
                    for (var i = 0; i < srs.length; i = (i + 1) | 0) {
                        srs[i].enabled = false;
                    }
                    if (p.skinExtras != null) {
                        for (var i1 = 0; i1 < p.skinExtras.length; i1 = (i1 + 1) | 0) {
                            if (UnityEngine.Component.op_Inequality(p.skinExtras[i1], null)) {
                                p.skinExtras[i1].enabled = false;
                            }
                        }
                    }
                    if (p.burntExtras != null) {
                        for (var i2 = 0; i2 < p.burntExtras.length; i2 = (i2 + 1) | 0) {
                            if (UnityEngine.Component.op_Inequality(p.burntExtras[i2], null)) {
                                p.burntExtras[i2].enabled = false;
                            }
                        }
                    }
                },
                /*MelonAd.MonsterPit.Hide:static end.*/


            }
        },
        fields: {
            monsters: null,
            eaters: 0,
            idleSpeed: 0,
            idleSway: 0,
            armWave: 0,
            breathe: 0,
            reachTime: 0,
            reachStretch: 0,
            chewTime: 0,
            settleTime: 0,
            pullSpeed: 0,
            mons: null,
            time: 0,
            eater: 0,
            eating: false,
            routine: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit#init", this ); }

                this.eaters = 4;
                this.idleSpeed = 2.2;
                this.idleSway = 3.0;
                this.armWave = 14.0;
                this.breathe = 0.025;
                this.reachTime = 0.22;
                this.reachStretch = 1.18;
                this.chewTime = 1.3;
                this.settleTime = 0.5;
                this.pullSpeed = 9.0;
                this.eater = -1;
            }
        },
        methods: {
            /*MelonAd.MonsterPit.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit#Awake", this ); }

                var n = this.monsters != null ? this.monsters.length : 0;
                this.mons = System.Array.init(n, null, MelonAd.MonsterPit.Mon);
                for (var i = 0; i < n; i = (i + 1) | 0) {
                    var t = this.monsters[i];
                    if (UnityEngine.Component.op_Equality(t, null)) {
                        continue;
                    }
                    var m = new MelonAd.MonsterPit.Mon();
                    m.root = t;
                    m.armL = t.Find("ArmL");
                    m.armR = t.Find("ArmR");
                    var b = t.Find("Base");
                    m.body = UnityEngine.Component.op_Inequality(b, null) ? b.GetComponent(UnityEngine.SpriteRenderer) : t.GetComponentInChildren(UnityEngine.SpriteRenderer);
                    m.scale0 = t.localScale.$clone();
                    m.rot0 = t.localRotation.$clone();
                    if (UnityEngine.Component.op_Inequality(m.armL, null)) {
                        m.armL0 = m.armL.localRotation.$clone();
                    }
                    if (UnityEngine.Component.op_Inequality(m.armR, null)) {
                        m.armR0 = m.armR.localRotation.$clone();
                    }
                    m.phase = i * 1.37;
                    this.mons[i] = m;
                }
            },
            /*MelonAd.MonsterPit.Awake end.*/

            /*MelonAd.MonsterPit.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit#Update", this ); }

                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);
                this.time += dt;
                var excite = this.eating ? 2.2 : 1.0; // the horde gets excited while one is eating
                for (var i = 0; i < this.mons.length; i = (i + 1) | 0) {
                    var m = this.mons[i];
                    if (m == null || i === this.eater) {
                        continue;
                    }
                    var w = this.time * this.idleSpeed * excite + m.phase;
                    m.root.localRotation = m.rot0.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.idleSway * Math.sin(w * 0.7) ) );
                    m.root.localScale = new pc.Vec3( m.scale0.x, m.scale0.y * (1.0 + this.breathe * Math.sin(w)), m.scale0.z );
                    MelonAd.MonsterPit.WaveArms(m, w, this.armWave * (this.eating ? 1.6 : 1.0));
                }
            },
            /*MelonAd.MonsterPit.Update end.*/

            /*MelonAd.MonsterPit.Eat start.*/
            /**
             * Called by the Ragdoll when one of its parts enters the pit.
             *
             * @instance
             * @public
             * @this MelonAd.MonsterPit
             * @memberof MelonAd.MonsterPit
             * @param   {MelonAd.Ragdoll}        victim    
             * @param   {MelonAd.RagdollPart}    part
             * @return  {void}
             */
            Eat: function (victim, part) {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit#Eat", this ); }

                if (this.eating || UnityEngine.MonoBehaviour.op_Equality(victim, null) || this.mons.length === 0) {
                    return;
                }
                this.eating = true;
                this.eater = this.Closest(part.transform.position.x);
                this.routine = this.StartCoroutine$1(this.EatRoutine(victim, part));
            },
            /*MelonAd.MonsterPit.Eat end.*/

            /*MelonAd.MonsterPit.Closest start.*/
            Closest: function (x) {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit#Closest", this ); }

                var best = 0;
                var bestD = 3.40282347E+38;
                var n = UnityEngine.Mathf.Min(UnityEngine.Mathf.Max(1, this.eaters), this.mons.length);
                for (var i = 0; i < n; i = (i + 1) | 0) {
                    if (this.mons[i] == null) {
                        continue;
                    }
                    var d = Math.abs(this.mons[i].root.position.x - x);
                    if (d < bestD) {
                        bestD = d;
                        best = i;
                    }
                }
                return best;
            },
            /*MelonAd.MonsterPit.Closest end.*/

            /*MelonAd.MonsterPit.Mouth start.*/
            /**
             * Approximate mouth position of the eating monster (lower half of the head).
             *
             * @instance
             * @private
             * @this MelonAd.MonsterPit
             * @memberof MelonAd.MonsterPit
             * @return  {UnityEngine.Vector2}
             */
            Mouth: function () {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit#Mouth", this ); }

                var m = this.mons[this.eater];
                if (UnityEngine.Component.op_Inequality(m.body, null)) {
                    var b = m.body.bounds;
                    return new pc.Vec2( b.center.x, b.max.y - b.halfExtents.$clone().scale( 2 ).y * 0.3 );
                }
                return UnityEngine.Vector2.FromVector3(m.root.position.$clone());
            },
            /*MelonAd.MonsterPit.Mouth end.*/

            /*MelonAd.MonsterPit.EatRoutine start.*/
            EatRoutine: function (victim, first) {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit#EatRoutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    m,
                    tr,
                    s0,
                    lean,
                    r1,
                    t,
                    k,
                    parts,
                    eaten,
                    nextBite,
                    chomp,
                    p,
                    rest,
                    sUp,
                    rUp,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    m = this.mons[this.eater];
                                        tr = m.root;
                                        s0 = m.scale0.$clone();
                                        lean = Math.max(-12.0, Math.min((first.transform.position.x - tr.position.x) * -6.0, 12.0));
                                        r1 = m.rot0.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, lean ) );
                                        if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.AudioManager.I, null)) {
                                            MelonAd.AudioManager.I.PlayOverlap(MelonAd.Sfx.Hurt);
                                        }

                                        // 1. stretch up (feet planted), arms reach in
                                        t = 0.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < 1.0 ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    t += UnityEngine.Time.deltaTime / UnityEngine.Mathf.Max(0.01, this.reachTime);
                                        if (t > 1.0) {
                                            t = 1.0;
                                        }
                                        k = 1.0 - (1.0 - t) * (1.0 - t);
                                        tr.localScale = new pc.Vec3( s0.x, s0.y * pc.math.lerp(1.0, this.reachStretch, k), s0.z );
                                        tr.localRotation = new pc.Quat().slerpUnclamped( m.rot0, r1, pc.math.clamp( k, 0, 1 ) );
                                        MelonAd.MonsterPit.Grab(m, k);
                                        this.Pull(victim, 0.6);
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.FxManager.I, null)) {
                                            MelonAd.FxManager.I.Blood(UnityEngine.Vector2.FromVector3(first.transform.position), 20);
                                        }

                                        // 2. chew: parts disappear one by one with blood
                                        parts = victim.parts;
                                        eaten = 0;
                                        t = 0.0;
                                        nextBite = 0.0;
                                    $step = 5;
                                    continue;
                                }
                                case 5: {
                                    if ( t < 1.0 ) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 8;
                                        continue;
                                }
                                case 6: {
                                    t += UnityEngine.Time.deltaTime / UnityEngine.Mathf.Max(0.01, this.chewTime);
                                        if (t > 1.0) {
                                            t = 1.0;
                                        }
                                        chomp = Math.abs(Math.sin(t * UnityEngine.Mathf.PI * 7.0));
                                        tr.localScale = new pc.Vec3( s0.x * (1.0 + 0.08 * chomp), s0.y * (this.reachStretch - 0.1 * chomp), s0.z );
                                        tr.localRotation = r1.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, 4.0 * Math.sin(t * UnityEngine.Mathf.PI * 9.0) ) );
                                        MelonAd.MonsterPit.Grab(m, 1.0 - 0.3 * chomp);
                                        this.Pull(victim, 1.0);
                                        if (t >= nextBite && parts != null && eaten < parts.length) {
                                            nextBite += 1.0 / (((parts.length + 1) | 0));
                                            p = parts[Bridge.identity(eaten, ((eaten = (eaten + 1) | 0)))];
                                            if (UnityEngine.MonoBehaviour.op_Inequality(p, null)) {
                                                MelonAd.MonsterPit.Hide(p);
                                                if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.FxManager.I, null)) {
                                                    MelonAd.FxManager.I.Blood(UnityEngine.Vector2.FromVector3(p.transform.position), 6);
                                                }
                                                if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.AudioManager.I, null) && eaten % 3 === 1) {
                                                    MelonAd.AudioManager.I.PlayOverlap(MelonAd.Sfx.Doc);
                                                }
                                            }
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
                                    if (parts != null) {
                                            for (var i = eaten; i < parts.length; i = (i + 1) | 0) {
                                                if (UnityEngine.MonoBehaviour.op_Inequality(parts[i], null)) {
                                                    MelonAd.MonsterPit.Hide(parts[i]);
                                                }
                                            }
                                        }
                                        rest = victim.GetComponentsInChildren(UnityEngine.SpriteRenderer);
                                        for (var i1 = 0; i1 < rest.length; i1 = (i1 + 1) | 0) {
                                            rest[i1].enabled = false;
                                        }

                                        // 3. settle back to the idle pose
                                        sUp = tr.localScale.$clone();
                                        rUp = tr.localRotation.$clone();
                                        t = 0.0;
                                    $step = 9;
                                    continue;
                                }
                                case 9: {
                                    if ( t < 1.0 ) {
                                            $step = 10;
                                            continue;
                                        } 
                                        $step = 12;
                                        continue;
                                }
                                case 10: {
                                    t += UnityEngine.Time.deltaTime / UnityEngine.Mathf.Max(0.01, this.settleTime);
                                        if (t > 1.0) {
                                            t = 1.0;
                                        }
                                        tr.localScale = new pc.Vec3().lerp( sUp, s0, t );
                                        tr.localRotation = new pc.Quat().slerpUnclamped( rUp, m.rot0, pc.math.clamp( t, 0, 1 ) );
                                        MelonAd.MonsterPit.Grab(m, 1.0 - t);
                                        $enumerator.current = null;
                                        $step = 11;
                                        return true;
                                }
                                case 11: {
                                    
                                        $step = 9;
                                        continue;
                                }
                                case 12: {
                                    this.eater = -1;
                                        this.eating = false;
                                        this.routine = null;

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
            /*MelonAd.MonsterPit.EatRoutine end.*/

            /*MelonAd.MonsterPit.Pull start.*/
            Pull: function (victim, strength) {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit#Pull", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(victim, null) || victim.parts == null) {
                    return;
                }
                var mouth = this.Mouth();
                for (var i = 0; i < victim.parts.length; i = (i + 1) | 0) {
                    var p = victim.parts[i];
                    if (UnityEngine.MonoBehaviour.op_Equality(p, null) || UnityEngine.Component.op_Equality(p.rb, null)) {
                        continue;
                    }
                    var d = mouth.$clone().sub( p.rb.position );
                    p.rb.linearVelocity = new pc.Vec2().lerp( p.rb.linearVelocity, d.$clone().scale( this.pullSpeed ).scale( 0.3 ), 0.25 * strength );
                }
            },
            /*MelonAd.MonsterPit.Pull end.*/

            /*MelonAd.MonsterPit.ResetState start.*/
            ResetState: function () {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit#ResetState", this ); }

                if (this.routine != null) {
                    this.StopCoroutine$2(this.routine);
                    this.routine = null;
                }
                this.eating = false;
                this.eater = -1;
                if (this.mons == null) {
                    return;
                }
                for (var i = 0; i < this.mons.length; i = (i + 1) | 0) {
                    var m = this.mons[i];
                    if (m == null) {
                        continue;
                    }
                    m.root.localScale = m.scale0.$clone();
                    m.root.localRotation = m.rot0.$clone();
                    if (UnityEngine.Component.op_Inequality(m.armL, null)) {
                        m.armL.localRotation = m.armL0.$clone();
                    }
                    if (UnityEngine.Component.op_Inequality(m.armR, null)) {
                        m.armR.localRotation = m.armR0.$clone();
                    }
                }
            },
            /*MelonAd.MonsterPit.ResetState end.*/


        }
    });
    /*MelonAd.MonsterPit end.*/

    /*MelonAd.MonsterPit+Mon start.*/
    Bridge.define("MelonAd.MonsterPit.Mon", {
        $kind: 1002,
        fields: {
            root: null,
            armL: null,
            armR: null,
            body: null,
            scale0: null,
            rot0: null,
            armL0: null,
            armR0: null,
            phase: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.MonsterPit.Mon#init", this ); }

                this.scale0 = new UnityEngine.Vector3();
                this.rot0 = new UnityEngine.Quaternion();
                this.armL0 = new UnityEngine.Quaternion();
                this.armR0 = new UnityEngine.Quaternion();
            }
        }
    });
    /*MelonAd.MonsterPit+Mon end.*/

    /*MelonAd.Pin start.*/
    /**
     * Tap-to-remove pin. Flies out along flyOffset with t^2 easing in 0.35s (original tween).
     *
     * @public
     * @class MelonAd.Pin
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.Pin", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            evt: 0,
            flyOffset: null,
            Removed: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.Pin#init", this ); }

                this.flyOffset = new UnityEngine.Vector2();
            }
        },
        methods: {
            /*MelonAd.Pin.Remove start.*/
            Remove: function () {
if ( TRACE ) { TRACE( "MelonAd.Pin#Remove", this ); }

                if (this.Removed) {
                    return;
                }
                this.Removed = true;
                var c = this.GetComponent(UnityEngine.Collider2D);
                if (UnityEngine.Component.op_Inequality(c, null)) {
                    c.enabled = false;
                }
                this.StartCoroutine$1(this.Fly());
            },
            /*MelonAd.Pin.Remove end.*/

            /*MelonAd.Pin.Fly start.*/
            Fly: function () {
if ( TRACE ) { TRACE( "MelonAd.Pin#Fly", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    p0,
                    t,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    p0 = this.transform.position.$clone();
                                        t = 0.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < 1.0 ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    t += UnityEngine.Time.deltaTime / 0.35;
                                        if (t > 1.0) {
                                            t = 1.0;
                                        }
                                        this.transform.position = p0.$clone().add( new pc.Vec3( this.flyOffset.x * t * t, this.flyOffset.y * t * t, 0.0 ) );
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    this.gameObject.SetActive(false);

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
            /*MelonAd.Pin.Fly end.*/

            /*MelonAd.Pin.ResetState start.*/
            ResetState: function () {
if ( TRACE ) { TRACE( "MelonAd.Pin#ResetState", this ); }

                this.StopAllCoroutines();
                this.Removed = false;
            },
            /*MelonAd.Pin.ResetState end.*/


        }
    });
    /*MelonAd.Pin end.*/

    /*MelonAd.PinEvent start.*/
    Bridge.define("MelonAd.PinEvent", {
        $kind: 6,
        statics: {
            fields: {
                None: 0,
                Tutor: 1,
                Flame: 2,
                Fire: 3
            }
        }
    });
    /*MelonAd.PinEvent end.*/

    /*MelonAd.PressToAimPLA start.*/
    /**
     * Press To Aim playable (OBP_V19).
     A pumpkin shooter stands behind a weapon locker, a melon with an apple on its head stands by a post.
     Press + drag up/down to aim (dashed line), release to fire. Weapons in order: gun x3, axe x1, rocket x1.
     Hitting the apple -&gt; it shatters and the melon puts a new one on its head.
     Hitting a body part -&gt; that part is stripped down to the bone (skeleton sprite) with gore.
     The rocket blows both characters up -&gt; "TAP TO TRY AGAIN" endcard -&gt; CTA.
     Hierarchy is built by Game/Press To Aim/Build Scene (PressToAimBuilder). Everything is Screen Space Overlay UI;
     characters, props and FX are created at runtime from the sprite references below.
     *
     * @public
     * @class MelonAd.PressToAimPLA
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.PressToAimPLA", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                PHead: 0,
                PUpperArm: 0,
                PLowerArm: 0,
                PChest: 0,
                PHip: 0,
                PUpperLeg: 0,
                PLowerLeg: 0,
                WGun: 0,
                WAxe: 0,
                WRocket: 0,
                HipY: 0,
                ThighLen: 0,
                ShinLen: 0,
                ShoulderUp: 0,
                UpperArmLen: 0,
                ForeArmLen: 0,
                MelonSkin: null,
                MelonBlood: null,
                PumpkinSkin: null,
                PumpkinBlood: null,
                BoneColor: null,
                AppleRed: null,
                BackTint: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#init", this ); }

                    this.MelonSkin = new UnityEngine.Color();
                    this.MelonBlood = new UnityEngine.Color();
                    this.PumpkinSkin = new UnityEngine.Color();
                    this.PumpkinBlood = new UnityEngine.Color();
                    this.BoneColor = new UnityEngine.Color();
                    this.AppleRed = new UnityEngine.Color();
                    this.BackTint = new UnityEngine.Color();
                    this.PHead = 0;
                    this.PUpperArm = 1;
                    this.PLowerArm = 2;
                    this.PChest = 3;
                    this.PHip = 4;
                    this.PUpperLeg = 5;
                    this.PLowerLeg = 6;
                    this.WGun = 0;
                    this.WAxe = 1;
                    this.WRocket = 2;
                    this.HipY = 24.6;
                    this.ThighLen = 13.0;
                    this.ShinLen = 11.6;
                    this.ShoulderUp = 17.3;
                    this.UpperArmLen = 12.0;
                    this.ForeArmLen = 12.5;
                    this.MelonSkin = UnityEngine.Color32.op_Implicit(new UnityEngine.Color32.$ctor1(118, 158, 42, 255));
                    this.MelonBlood = UnityEngine.Color32.op_Implicit(new UnityEngine.Color32.$ctor1(150, 205, 40, 255));
                    this.PumpkinSkin = UnityEngine.Color32.op_Implicit(new UnityEngine.Color32.$ctor1(206, 120, 32, 255));
                    this.PumpkinBlood = UnityEngine.Color32.op_Implicit(new UnityEngine.Color32.$ctor1(236, 150, 30, 255));
                    this.BoneColor = UnityEngine.Color32.op_Implicit(new UnityEngine.Color32.$ctor1(196, 190, 176, 255));
                    this.AppleRed = UnityEngine.Color32.op_Implicit(new UnityEngine.Color32.$ctor1(214, 28, 36, 255));
                    this.BackTint = new pc.Color( 0.72, 0.72, 0.72, 1.0 );
                }
            },
            methods: {
                /*MelonAd.PressToAimPLA.Rot:static start.*/
                Rot: function (v, deg) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Rot", this ); }

                    var r = deg * UnityEngine.Mathf.Deg2Rad, c = Math.cos(r), sn = Math.sin(r);
                    return new pc.Vec2( v.x * c - v.y * sn, v.x * sn + v.y * c );
                },
                /*MelonAd.PressToAimPLA.Rot:static end.*/

                /*MelonAd.PressToAimPLA.Dir:static start.*/
                Dir: function (deg) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Dir", this ); }

                    return MelonAd.PressToAimPLA.Rot(pc.Vec2.RIGHT.clone(), deg);
                },
                /*MelonAd.PressToAimPLA.Dir:static end.*/

                /*MelonAd.PressToAimPLA.LerpHold:static start.*/
                LerpHold: function (a, b, k) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#LerpHold", this ); }

                    var h = new MelonAd.PressToAimPLA.Hold();
                    h.grip = new pc.Vec2().lerp( a.grip, b.grip, k );
                    h.handF = new pc.Vec2().lerp( a.handF, b.handF, k );
                    h.handB = new pc.Vec2().lerp( a.handB, b.handB, k );
                    h.angle = pc.math.lerp(a.angle, b.angle, k);
                    return h.$clone();
                },
                /*MelonAd.PressToAimPLA.LerpHold:static end.*/

                /*MelonAd.PressToAimPLA.RayBox:static start.*/
                RayBox: function (o, d, b, t) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#RayBox", this ); }

                    var tmin = 0.0, tmax = 100000.0;
                    t.v = 0.0;
                    for (var axis = 0; axis < 2; axis = (axis + 1) | 0) {
                        var oo = axis === 0 ? o.x : o.y, dd = axis === 0 ? d.x : d.y;
                        var mn = axis === 0 ? b.xMin : b.yMin, mx = axis === 0 ? b.xMax : b.yMax;
                        if (Math.abs(dd) < 1E-06) {
                            if (oo < mn || oo > mx) {
                                return false;
                            }
                            continue;
                        }
                        var t1 = (mn - oo) / dd, t2 = (mx - oo) / dd;
                        if (t1 > t2) {
                            var tmp = t1;
                            t1 = t2;
                            t2 = tmp;
                        }
                        tmin = UnityEngine.Mathf.Max(tmin, t1);
                        tmax = UnityEngine.Mathf.Min(tmax, t2);
                        if (tmin > tmax) {
                            return false;
                        }
                    }
                    t.v = tmin;
                    return true;
                },
                /*MelonAd.PressToAimPLA.RayBox:static end.*/

                /*MelonAd.PressToAimPLA.SetAlpha:static start.*/
                SetAlpha: function (g, a) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#SetAlpha", this ); }

                    var c = g.color.$clone();
                    c.a = a;
                    g.color = c.$clone();
                },
                /*MelonAd.PressToAimPLA.SetAlpha:static end.*/


            }
        },
        fields: {
            BGM: null,
            aimSensitivity: 0,
            gunShots: 0,
            endcardDelay: 0,
            EndTime: 0,
            hintString: null,
            endcardString: null,
            scaler: null,
            canvasRect: null,
            world: null,
            wallTiles: null,
            topShade: null,
            floorTiles: null,
            floorEdge: null,
            decalRoot: null,
            propRoot: null,
            charRoot: null,
            fxRoot: null,
            uiRoot: null,
            hintText: null,
            hud: null,
            hand: null,
            arrowUp: null,
            arrowDown: null,
            flash: null,
            endcard: null,
            endcardButton: null,
            endcardLabel: null,
            bgmSource: null,
            sfxSources: null,
            melonParts: null,
            pumpkinParts: null,
            boneParts: null,
            postSprite: null,
            lockerSprite: null,
            lockerBrokenSprite: null,
            gunSprite: null,
            axeSprite: null,
            rocketSprite: null,
            appleSprite: null,
            appleShards: null,
            bulletSprite: null,
            rocketAmmoSprite: null,
            dashSprite: null,
            glowSprite: null,
            smokeSprite: null,
            pixelSprite: null,
            muzzleSprite: null,
            circleSprite: null,
            gunShotSfx: null,
            appleSmashSfx: null,
            goreSfx: null,
            whooshSfx: null,
            axeHitSfx: null,
            effortSfx: null,
            explosionSfx: null,
            gutsSfx: null,
            joySfx: null,
            bgmVolume: 0,
            sfxVolume: 0,
            pixelScale: 0,
            groundPortrait: 0,
            groundLandscape: 0,
            maxStageWidthLandscape: 0,
            postX: 0,
            targetX: 0,
            lockerX: 0,
            shooterX: 0,
            minAim: 0,
            maxAim: 0,
            aimLineMax: 0,
            gravity: 0,
            state: 0,
            target: null,
            shooter: null,
            held: null,
            lockerAxe: null,
            lockerRocket: null,
            post: null,
            locker: null,
            apple: null,
            appleOnHead: false,
            appleCarried: false,
            dashes: null,
            looses: null,
            particles: null,
            decals: null,
            hudIcons: null,
            shots: null,
            nextDecal: 0,
            nextSfx: 0,
            ammoIndex: 0,
            gunLeft: 0,
            aim: 0,
            aimStart: 0,
            pressY: 0,
            recoil: 0,
            lastInputTime: 0,
            shake: 0,
            ground: 0,
            stageW: 0,
            canvasSize: null,
            lastScreen: null,
            landscape: false,
            layoutDone: false,
            tutorialVisible: false,
            tutorialT: 0,
            firstAimDone: false,
            switching: false,
            throwing: false,
            heldGrip: null,
            heldAngle: 0,
            mvFrom: null,
            mvTo: null,
            mvT: 0,
            mvDur: 0,
            mvL0: 0,
            mvL1: 0,
            mvC0: 0,
            mvC1: 0,
            mvH0: 0,
            mvH1: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#init", this ); }

                this.canvasSize = new UnityEngine.Vector2();
                this.lastScreen = new UnityEngine.Vector2();
                this.heldGrip = new UnityEngine.Vector2();
                this.mvFrom = new MelonAd.PressToAimPLA.Hold();
                this.mvTo = new MelonAd.PressToAimPLA.Hold();
                this.aimSensitivity = 14.0;
                this.gunShots = 3;
                this.endcardDelay = 1.7;
                this.EndTime = 50.0;
                this.hintString = "PRESS TO AIM,\nRELEASE TO FIRE!";
                this.endcardString = "TAP TO TRY AGAIN";
                this.sfxSources = new (System.Collections.Generic.List$1(UnityEngine.AudioSource)).ctor();
                this.melonParts = new (System.Collections.Generic.List$1(UnityEngine.Sprite)).ctor();
                this.pumpkinParts = new (System.Collections.Generic.List$1(UnityEngine.Sprite)).ctor();
                this.boneParts = new (System.Collections.Generic.List$1(UnityEngine.Sprite)).ctor();
                this.appleShards = new (System.Collections.Generic.List$1(UnityEngine.Sprite)).ctor();
                this.gunShotSfx = new (System.Collections.Generic.List$1(UnityEngine.AudioClip)).ctor();
                this.appleSmashSfx = new (System.Collections.Generic.List$1(UnityEngine.AudioClip)).ctor();
                this.goreSfx = new (System.Collections.Generic.List$1(UnityEngine.AudioClip)).ctor();
                this.bgmVolume = 0.45;
                this.sfxVolume = 1.0;
                this.pixelScale = 6.0;
                this.groundPortrait = 0.38;
                this.groundLandscape = 0.22;
                this.maxStageWidthLandscape = 1300.0;
                this.postX = -0.4;
                this.targetX = -0.31;
                this.lockerX = 0.155;
                this.shooterX = 0.3;
                this.minAim = -32.0;
                this.maxAim = 38.0;
                this.aimLineMax = 720.0;
                this.gravity = 2600.0;
                this.state = MelonAd.PressToAimPLA.State.Busy;
                this.dashes = new (System.Collections.Generic.List$1(UnityEngine.UI.Image)).ctor();
                this.looses = new (System.Collections.Generic.List$1(MelonAd.PressToAimPLA.Loose)).ctor();
                this.particles = new (System.Collections.Generic.List$1(MelonAd.PressToAimPLA.Particle)).ctor();
                this.decals = new (System.Collections.Generic.List$1(UnityEngine.UI.Image)).ctor();
                this.hudIcons = new (System.Collections.Generic.List$1(UnityEngine.UI.Image)).ctor();
                this.shots = new (System.Collections.Generic.List$1(MelonAd.PressToAimPLA.Shot)).ctor();
                this.aim = 4.0;
                this.lastInputTime = -100.0;
            }
        },
        methods: {
            /*MelonAd.PressToAimPLA.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Awake", this ); }

                if (UnityEngine.GameObject.op_Inequality(this.endcard, null)) {
                    this.endcard.SetActive(false);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.flash, null)) {
                    MelonAd.PressToAimPLA.SetAlpha(this.flash, 0.0);
                }
                for (var i = 0; i < 140; i = (i + 1) | 0) {
                    this.particles.add(this.NewParticle());
                }
                this.gunLeft = UnityEngine.Mathf.Max(1, this.gunShots);
            },
            /*MelonAd.PressToAimPLA.Awake end.*/

            /*MelonAd.PressToAimPLA.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Start", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.hintText, null) && !System.String.isNullOrEmpty(this.hintString)) {
                    this.hintText.text = System.String.replaceAll(this.hintString, "\\n", "\n");
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.endcardLabel, null) && !System.String.isNullOrEmpty(this.endcardString)) {
                    this.endcardLabel.text = this.endcardString;
                }
                if (UnityEngine.Component.op_Inequality(this.bgmSource, null)) {
                    if (this.BGM != null) {
                        this.bgmSource.clip = this.BGM;
                    }
                    this.bgmSource.loop = true;
                    this.bgmSource.volume = this.bgmVolume;
                    if (this.bgmSource.clip != null) {
                        this.bgmSource.Play();
                    }
                }

                this.BuildScene();
                this.ApplyLayout(true);
                this.aim = this.AimAtApple();
                this.state = MelonAd.PressToAimPLA.State.Ready;
                this.lastInputTime = UnityEngine.Time.time - 10.0;
                if (this.EndTime > 0.0) {
                    this.StartCoroutine$1(this.EndTimer());
                }
            },
            /*MelonAd.PressToAimPLA.Start end.*/

            /*MelonAd.PressToAimPLA.EndTimer start.*/
            EndTimer: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#EndTimer", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(this.EndTime);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if (this.state !== MelonAd.PressToAimPLA.State.Blast && this.state !== MelonAd.PressToAimPLA.State.End) {
                                            this.ShowEndcard();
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
            /*MelonAd.PressToAimPLA.EndTimer end.*/

            /*MelonAd.PressToAimPLA.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Update", this ); }

                if (!pc.Vec2.equals( new pc.Vec2( UnityEngine.Screen.width, UnityEngine.Screen.height ), this.lastScreen )) {
                    this.ApplyLayout(false);
                }
                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);

                this.HandleInput();

                this.UpdateBodies(dt);
                this.UpdateShots(dt);
                this.UpdateLooses(dt);
                this.UpdateParticles(dt);
                this.UpdateShake(dt);
                this.UpdateApple();
                this.UpdateAimLine();
                this.UpdateTutorial(dt);

                if (UnityEngine.MonoBehaviour.op_Inequality(this.flash, null) && this.flash.color.a > 0.0) {
                    MelonAd.PressToAimPLA.SetAlpha(this.flash, UnityEngine.Mathf.Max(0.0, this.flash.color.a - dt * 2.2));
                }
            },
            /*MelonAd.PressToAimPLA.Update end.*/

            /*MelonAd.PressToAimPLA.PointerY start.*/
            PointerY: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#PointerY", this ); }

                var k = this.canvasSize.y / UnityEngine.Mathf.Max(1.0, UnityEngine.Screen.height);
                return UnityEngine.Input.mousePosition.y * k;
            },
            /*MelonAd.PressToAimPLA.PointerY end.*/

            /*MelonAd.PressToAimPLA.HandleInput start.*/
            HandleInput: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#HandleInput", this ); }

                if (this.state === MelonAd.PressToAimPLA.State.End) {
                    if (UnityEngine.Input.GetMouseButtonDown(0)) {
                        MelonAd.LunaBridge.InstallFullGame();
                    }
                    return;
                }
                if (UnityEngine.Input.GetMouseButtonDown(0)) {
                    this.lastInputTime = UnityEngine.Time.time;
                }

                if (this.state === MelonAd.PressToAimPLA.State.Ready && UnityEngine.Input.GetMouseButtonDown(0)) {
                    this.state = MelonAd.PressToAimPLA.State.Aiming;
                    this.pressY = this.PointerY();
                    this.aimStart = this.aim;
                    this.HideTutorial();
                } else if (this.state === MelonAd.PressToAimPLA.State.Aiming) {
                    this.lastInputTime = UnityEngine.Time.time;
                    this.aim = Math.max(this.minAim, Math.min(this.aimStart + (this.PointerY() - this.pressY) * this.aimSensitivity / 100.0, this.maxAim));
                    if (!UnityEngine.Input.GetMouseButton(0)) {
                        this.Fire();
                    }
                }
            },
            /*MelonAd.PressToAimPLA.HandleInput end.*/

            /*MelonAd.PressToAimPLA.BuildScene start.*/
            BuildScene: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#BuildScene", this ); }

                this.post = this.NewRect("Post", this.propRoot);
                var postImg = this.post.gameObject.AddComponent(UnityEngine.UI.Image);
                postImg.sprite = this.postSprite;
                postImg.raycastTarget = false;
                this.post.pivot = new pc.Vec2( 0.5, 0.0 );

                this.locker = this.NewRect("Locker", this.propRoot).gameObject.AddComponent(UnityEngine.UI.Image);
                this.locker.sprite = this.lockerSprite;
                this.locker.raycastTarget = false;

                this.target = this.BuildBody("Melon", this.melonParts, MelonAd.PressToAimPLA.MelonSkin, MelonAd.PressToAimPLA.MelonBlood, false);
                this.shooter = this.BuildBody("Pumpkin", this.pumpkinParts, MelonAd.PressToAimPLA.PumpkinSkin, MelonAd.PressToAimPLA.PumpkinBlood, true);

                this.lockerAxe = this.NewWeapon(MelonAd.PressToAimPLA.WAxe, this.axeSprite, new pc.Vec2( 140.0, 140.0 ), new pc.Vec2( 0.5, 0.17 ), new pc.Vec2( 0.5, 0.75 ));
                this.lockerRocket = this.NewWeapon(MelonAd.PressToAimPLA.WRocket, this.rocketSprite, new pc.Vec2( 330.0, 165.0 ), new pc.Vec2( 0.55, 0.42 ), new pc.Vec2( 0.15, 0.61 ));
                this.held = this.NewWeapon(MelonAd.PressToAimPLA.WGun, this.gunSprite, new pc.Vec2( 150.0, 150.0 ), new pc.Vec2( 0.72, 0.42 ), new pc.Vec2( 0.12, 0.67 ));
                this.Attach(this.held);
                // locker in front of the shooter's legs, weapons on its shelves
                this.locker.transform.SetAsLastSibling();
                this.lockerAxe.r.SetAsLastSibling();
                this.lockerRocket.r.SetAsLastSibling();

                this.apple = this.NewRect("Apple", this.propRoot);
                var appleImg = this.apple.gameObject.AddComponent(UnityEngine.UI.Image);
                appleImg.sprite = this.appleSprite;
                appleImg.raycastTarget = false;
                this.apple.sizeDelta = new pc.Vec2( 108.0, 108.0 );
                this.apple.pivot = new pc.Vec2( 0.5, 0.17 );
                this.appleOnHead = true;

                for (var i = 0; i < 18; i = (i + 1) | 0) {
                    var d = this.NewRect("Dash", this.fxRoot).gameObject.AddComponent(UnityEngine.UI.Image);
                    d.sprite = this.dashSprite;
                    d.raycastTarget = false;
                    d.rectTransform.sizeDelta = new pc.Vec2( 15.0, 42.0 );
                    d.gameObject.SetActive(false);
                    this.dashes.add(d);
                }

                this.BuildHud();
            },
            /*MelonAd.PressToAimPLA.BuildScene end.*/

            /*MelonAd.PressToAimPLA.BuildBody start.*/
            /**
             * Joint hierarchy (draw order back to front): back arm, back leg, torso (hip + chest), front leg, head, weapon, front arm.
             Groups are root children positioned every frame by ApplyPose (forward kinematics + 2-bone IK for the arms).
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {string}                               name         
             * @param   {System.Collections.Generic.List$1}    skin         
             * @param   {UnityEngine.Color}                    skinColor    
             * @param   {UnityEngine.Color}                    blood        
             * @param   {boolean}                              faceLeft
             * @return  {MelonAd.PressToAimPLA.Body}
             */
            BuildBody: function (name, skin, skinColor, blood, faceLeft) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#BuildBody", this ); }

                var b = new MelonAd.PressToAimPLA.Body();
                b.skin = skin;
                b.skinColor = skinColor.$clone();
                b.bloodColor = blood.$clone();
                b.faceLeft = faceLeft;
                b.idleT = UnityEngine.Random.Range$1(0.0, 3.0);
                b.root = this.NewRect(name, this.charRoot);
                b.root.localScale = new pc.Vec3( faceLeft ? -1.0 : 1.0, 1.0, 1.0 );

                b.armBack = this.NewRect("ArmBack", b.root);
                this.AddPart(b, b.armBack, MelonAd.PressToAimPLA.PUpperArm, 0.0, -6.5, true);
                b.elbowB = this.NewRect("ElbowBack", b.armBack);
                b.elbowB.localPosition = this.P(0.0, -12.0);
                this.AddPart(b, b.elbowB, MelonAd.PressToAimPLA.PLowerArm, 0.0, -6.0, true);

                b.thighB = this.NewRect("ThighBack", b.root);
                this.AddPart(b, b.thighB, MelonAd.PressToAimPLA.PUpperLeg, -1.0, -6.5, true);
                b.shinB = this.NewRect("ShinBack", b.thighB);
                b.shinB.localPosition = this.P(0.0, -13.0);
                this.AddPart(b, b.shinB, MelonAd.PressToAimPLA.PLowerLeg, -1.0, -5.1, true);

                b.torso = this.NewRect("Torso", b.root);
                this.AddPart(b, b.torso, MelonAd.PressToAimPLA.PHip, 0.0, 3.8, false);
                this.AddPart(b, b.torso, MelonAd.PressToAimPLA.PChest, 0.0, 12.3, false);

                b.thighF = this.NewRect("ThighFront", b.root);
                this.AddPart(b, b.thighF, MelonAd.PressToAimPLA.PUpperLeg, 1.0, -6.5, false);
                b.shinF = this.NewRect("ShinFront", b.thighF);
                b.shinF.localPosition = this.P(0.0, -13.0);
                this.AddPart(b, b.shinF, MelonAd.PressToAimPLA.PLowerLeg, 1.0, -5.1, false);

                b.headGroup = this.NewRect("Head", b.root);
                b.head = this.AddPart(b, b.headGroup, MelonAd.PressToAimPLA.PHead, 0.0, 4.8, false);

                b.weaponSlot = this.NewRect("WeaponSlot", b.root);

                b.armFront = this.NewRect("ArmFront", b.root);
                this.AddPart(b, b.armFront, MelonAd.PressToAimPLA.PUpperArm, 0.0, -6.5, false);
                b.elbowF = this.NewRect("ElbowFront", b.armFront);
                b.elbowF.localPosition = this.P(0.0, -12.0);
                this.AddPart(b, b.elbowF, MelonAd.PressToAimPLA.PLowerArm, 0.0, -6.0, false);
                b.handPoint = this.NewRect("Hand", b.elbowF);
                b.handPoint.localPosition = this.P(0.0, -12.5);
                this.ApplyPose(b);
                return b;
            },
            /*MelonAd.PressToAimPLA.BuildBody end.*/

            /*MelonAd.PressToAimPLA.AddPart start.*/
            AddPart: function (b, parent, kind, x, y, back) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#AddPart", this ); }

                var p = new MelonAd.PressToAimPLA.Part();
                p.kind = kind;
                p.back = back;
                p.body = b;
                p.r = this.NewRect("Part" + kind, parent);
                p.img = p.r.gameObject.AddComponent(UnityEngine.UI.Image);
                p.img.raycastTarget = false;
                p.img.sprite = b.skin.getItem(kind);
                p.img.color = back ? MelonAd.PressToAimPLA.BackTint.$clone() : new pc.Color( 1, 1, 1, 1 );
                p.r.sizeDelta = p.img.sprite.rect.size.$clone().scale( this.pixelScale );
                p.r.localPosition = this.P(x, y);
                b.parts.add(p);
                return p;
            },
            /*MelonAd.PressToAimPLA.AddPart end.*/

            /*MelonAd.PressToAimPLA.NewWeapon start.*/
            NewWeapon: function (type, sp, size, grip, muzzle) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#NewWeapon", this ); }

                var w = new MelonAd.PressToAimPLA.Weapon();
                w.type = type;
                w.size = size.$clone();
                w.grip = grip.$clone();
                w.muzzle = muzzle.$clone();
                w.r = this.NewRect("Weapon" + type, this.propRoot);
                w.img = w.r.gameObject.AddComponent(UnityEngine.UI.Image);
                w.img.sprite = sp;
                w.img.raycastTarget = false;
                w.r.sizeDelta = size.$clone();
                w.r.pivot = grip.$clone();
                return w;
            },
            /*MelonAd.PressToAimPLA.NewWeapon end.*/

            /*MelonAd.PressToAimPLA.BuildHud start.*/
            BuildHud: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#BuildHud", this ); }

                if (UnityEngine.Component.op_Equality(this.hud, null)) {
                    return;
                }
                var x = 0.0;
                var icons = new (System.Collections.Generic.List$1(UnityEngine.RectTransform)).ctor();
                for (var i = 0; i < this.gunLeft; i = (i + 1) | 0) {
                    var b = this.NewRect("Bullet" + i, this.hud).gameObject.AddComponent(UnityEngine.UI.Image);
                    b.sprite = this.bulletSprite;
                    b.raycastTarget = false;
                    b.rectTransform.sizeDelta = new pc.Vec2( 92.0, 46.0 );
                    b.rectTransform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, -90.0 );
                    b.rectTransform.localPosition = new pc.Vec3( x, 0.0, 0.0 );
                    x += 54.0;
                    this.hudIcons.add(b);
                }
                x += 34.0;
                var a = this.NewRect("Axe", this.hud).gameObject.AddComponent(UnityEngine.UI.Image);
                a.sprite = this.axeSprite;
                a.raycastTarget = false;
                a.rectTransform.sizeDelta = new pc.Vec2( 118.0, 118.0 );
                a.rectTransform.localPosition = new pc.Vec3( x, 0.0, 0.0 );
                this.hudIcons.add(a);
                x += 120.0;
                var r = this.NewRect("Rocket", this.hud).gameObject.AddComponent(UnityEngine.UI.Image);
                r.sprite = this.rocketAmmoSprite;
                r.raycastTarget = false;
                r.rectTransform.sizeDelta = new pc.Vec2( 176.0, 44.0 );
                r.rectTransform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, -90.0 );
                r.rectTransform.localPosition = new pc.Vec3( x, 0.0, 0.0 );
                this.hudIcons.add(r);
                // center the row
                for (var i1 = 0; i1 < this.hudIcons.Count; i1 = (i1 + 1) | 0) {
                    this.hudIcons.getItem(i1).rectTransform.localPosition = this.hudIcons.getItem(i1).rectTransform.localPosition.$clone().sub( new pc.Vec3( x * 0.5, 0.0, 0.0 ) );
                }
            },
            /*MelonAd.PressToAimPLA.BuildHud end.*/

            /*MelonAd.PressToAimPLA.ApplyLayout start.*/
            ApplyLayout: function (force) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#ApplyLayout", this ); }

                var $t, $t1, $t2, $t3;
                this.lastScreen = new pc.Vec2( UnityEngine.Screen.width, UnityEngine.Screen.height );
                var land = UnityEngine.Screen.width > UnityEngine.Screen.height;
                if (!force && land === this.landscape && this.layoutDone) {
                    return;
                }
                this.landscape = land;
                this.layoutDone = true;

                if (UnityEngine.MonoBehaviour.op_Inequality(this.scaler, null)) {
                    this.scaler.uiScaleMode = UnityEngine.UI.CanvasScaler.ScaleMode.ScaleWithScreenSize;
                    this.scaler.screenMatchMode = UnityEngine.UI.CanvasScaler.ScreenMatchMode.Expand;
                    this.scaler.referenceResolution = this.landscape ? new pc.Vec2( 1920.0, 1080.0 ) : new pc.Vec2( 1080.0, 1920.0 );
                    this.scaler.enabled = false;
                    this.scaler.enabled = true;
                }
                UnityEngine.Canvas.ForceUpdateCanvases();
                this.canvasSize = UnityEngine.Component.op_Inequality(this.canvasRect, null) ? this.canvasRect.rect.size.$clone() : new pc.Vec2( 1080.0, 1920.0 );
                this.ground = Math.round(this.canvasSize.y * (this.landscape ? this.groundLandscape : this.groundPortrait));
                this.stageW = this.landscape ? UnityEngine.Mathf.Min(this.canvasSize.x, this.maxStageWidthLandscape) : this.canvasSize.x;

                var tile = 128.0;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.wallTiles, null)) {
                    var s = this.wallTiles.rectTransform.rect.size.$clone();
                    this.wallTiles.uvRect = new UnityEngine.Rect.$ctor1(0.0, 0.0, s.x / tile, s.y / tile);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.floorTiles, null)) {
                    var fr = this.floorTiles.rectTransform;
                    fr.anchorMin = pc.Vec2.ZERO.clone();
                    fr.anchorMax = new pc.Vec2( 1.0, 0.0 );
                    fr.pivot = new pc.Vec2( 0.5, 0.0 );
                    fr.offsetMin = new pc.Vec2( -100.0, -100.0 );
                    fr.offsetMax = new pc.Vec2( 100.0, this.ground );
                    this.floorTiles.uvRect = new UnityEngine.Rect.$ctor1(0.0, 0.0, (this.canvasSize.x + 200.0) / tile, (this.ground + 100.0) / tile);
                }
                if (UnityEngine.Component.op_Inequality(this.floorEdge, null)) {
                    this.floorEdge.anchorMin = ($t = new pc.Vec2( 0.5, 0.0 ), this.floorEdge.anchorMax = $t.$clone(), $t);
                    this.floorEdge.pivot = new pc.Vec2( 0.5, 1.0 );
                    this.floorEdge.sizeDelta = new pc.Vec2( this.canvasSize.x + 200.0, 8.0 );
                    this.floorEdge.anchoredPosition = new pc.Vec2( 0.0, this.ground );
                }
                if (UnityEngine.Component.op_Inequality(this.topShade, null)) {
                    this.topShade.sizeDelta = new pc.Vec2( this.topShade.sizeDelta.x, this.canvasSize.y * 0.42 );
                }

                this.post.sizeDelta = new pc.Vec2( 26.0, 440.0 );
                this.post.localPosition = new pc.Vec3( this.stageW * this.postX, this.ground, 0.0 );

                this.target.root.localPosition = new pc.Vec3( this.stageW * this.targetX, this.ground, 0.0 );
                this.shooter.root.localPosition = new pc.Vec3( this.stageW * this.shooterX, this.ground, 0.0 );

                if (Bridge.referenceEquals(this.locker.sprite, this.lockerSprite)) {
                    this.locker.rectTransform.sizeDelta = new pc.Vec2( 312.0, 312.0 );
                    this.locker.rectTransform.pivot = new pc.Vec2( 0.5, 0.130859375 );
                } else {
                    this.locker.rectTransform.sizeDelta = new pc.Vec2( 330.0, 165.0 );
                    this.locker.rectTransform.pivot = new pc.Vec2( 0.5, 0.1484375 );
                }
                var lx = this.stageW * this.lockerX;
                this.locker.rectTransform.localPosition = new pc.Vec3( lx, this.ground, 0.0 );
                if (this.lockerAxe != null && UnityEngine.Component.op_Equality(this.lockerAxe.r.parent, this.propRoot)) {
                    this.lockerAxe.r.localPosition = new pc.Vec3( lx - 20.0, this.ground + 192.0, 0.0 );
                    this.lockerAxe.r.localRotation = pc.Quat.IDENTITY.clone();
                }
                if (this.lockerRocket != null && UnityEngine.Component.op_Equality(this.lockerRocket.r.parent, this.propRoot)) {
                    this.lockerRocket.r.localPosition = new pc.Vec3( lx + 13.0, this.ground + 78.0 + 32.0, 0.0 );
                    this.lockerRocket.r.localRotation = pc.Quat.IDENTITY.clone();
                }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.hintText, null)) {
                    var h = this.hintText.rectTransform$1;
                    h.anchorMin = ($t1 = new pc.Vec2( 0.5, 0.0 ), h.anchorMax = $t1.$clone(), $t1);
                    h.anchoredPosition = new pc.Vec2( 0.0, this.landscape ? this.canvasSize.y * 0.7 : this.ground + this.canvasSize.y * 0.3 );
                    this.hintText.fontSize = this.landscape ? 72.0 : 84.0;
                }
                if (UnityEngine.Component.op_Inequality(this.hud, null)) {
                    this.hud.anchorMin = ($t2 = new pc.Vec2( 0.5, 1.0 ), this.hud.anchorMax = $t2.$clone(), $t2);
                    this.hud.anchoredPosition = new pc.Vec2( 0.0, this.landscape ? -90.0 : -200.0 );
                }
                if (UnityEngine.Component.op_Inequality(this.endcardButton, null)) {
                    this.endcardButton.anchorMin = ($t3 = new pc.Vec2( 0.5, 0.0 ), this.endcardButton.anchorMax = $t3.$clone(), $t3);
                    this.endcardButton.anchoredPosition = new pc.Vec2( 0.0, this.landscape ? this.canvasSize.y * 0.72 : this.ground + this.canvasSize.y * 0.29 );
                }
            },
            /*MelonAd.PressToAimPLA.ApplyLayout end.*/

            /*MelonAd.PressToAimPLA.HandBase start.*/
            HandBase: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#HandBase", this ); }

                return new pc.Vec3( this.stageW * -0.05, this.ground + 120.0, 0.0 );
            },
            /*MelonAd.PressToAimPLA.HandBase end.*/

            /*MelonAd.PressToAimPLA.UpdateBodies start.*/
            UpdateBodies: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#UpdateBodies", this ); }

                this.recoil = UnityEngine.Mathf.MoveTowards(this.recoil, 0.0, dt * 60.0);
                this.UpdateBody(this.target, dt);
                if (!this.target.dead && !this.appleCarried) {
                    this.target.armF = 2.0 - this.target.kick * 0.6;
                    this.target.armB = 4.0 - this.target.kick * 0.4;
                }
                this.UpdateBody(this.shooter, dt);
                if (!this.switching && !this.shooter.dead && this.held != null) {
                    this.SetHold(this.ReadyHold(this.held.type, this.aim));
                }
                if (!this.target.dead) {
                    this.ApplyPose(this.target);
                }
                if (!this.shooter.dead) {
                    this.ApplyPose(this.shooter);
                }
            },
            /*MelonAd.PressToAimPLA.UpdateBodies end.*/

            /*MelonAd.PressToAimPLA.UpdateBody start.*/
            UpdateBody: function (b, dt) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#UpdateBody", this ); }

                if (b.dead) {
                    return;
                }
                b.idleT += dt;
                b.kickVel += (-160.0 * b.kick - 11.0 * b.kickVel) * dt;
                b.kick += b.kickVel * dt;
                b.root.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, Math.sin(b.idleT * 1.6) * 0.6 );
            },
            /*MelonAd.PressToAimPLA.UpdateBody end.*/

            /*MelonAd.PressToAimPLA.HipJoint start.*/
            HipJoint: function (b) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#HipJoint", this ); }

                var c = b.crouch * UnityEngine.Mathf.Deg2Rad;
                // thigh tilts forward by crouch, shin back by the same amount: feet stay put, hips drop
                return new pc.Vec2( -1.39999962 * Math.sin(c), (24.6) * Math.cos(c) );
            },
            /*MelonAd.PressToAimPLA.HipJoint end.*/

            /*MelonAd.PressToAimPLA.Shoulder start.*/
            Shoulder: function (b) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Shoulder", this ); }

                return this.HipJoint(b).add( MelonAd.PressToAimPLA.Rot(new pc.Vec2( 0.0, MelonAd.PressToAimPLA.ShoulderUp ), b.kick - b.lean) );
            },
            /*MelonAd.PressToAimPLA.Shoulder end.*/

            /*MelonAd.PressToAimPLA.ShoulderUpright start.*/
            /**
             * Shoulder of an upright body (aim poses are built from it).
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @return  {UnityEngine.Vector2}
             */
            ShoulderUpright: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#ShoulderUpright", this ); }

                return new pc.Vec2( 0.0, 41.9 );
            },
            /*MelonAd.PressToAimPLA.ShoulderUpright end.*/

            /*MelonAd.PressToAimPLA.ApplyPose start.*/
            ApplyPose: function (b) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#ApplyPose", this ); }

                var hip = this.HipJoint(b);
                var torsoZ = b.kick - b.lean;
                this.SetJoint(b.thighF, hip, b.crouch);
                this.SetJoint(b.thighB, hip, b.crouch * 0.85);
                b.shinF.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, -2.0 * b.crouch );
                b.shinB.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, -1.7 * b.crouch );
                this.SetJoint(b.torso, hip, torsoZ);
                var sh = hip.$clone().add( MelonAd.PressToAimPLA.Rot(new pc.Vec2( 0.0, MelonAd.PressToAimPLA.ShoulderUp ), torsoZ) );
                var nod = Math.sin(b.idleT * 1.2 + 0.7) * 1.5;
                this.SetJoint(b.headGroup, sh, torsoZ * 0.8 - b.headTilt + nod - b.kick * 0.3);

                if (b.ikF) {
                    this.SolveArm(b.armFront, b.elbowF, sh, b.handF);
                } else {
                    this.FreeArm(b.armFront, b.elbowF, sh, b.armF, b.elbowFree);
                }
                if (b.ikB) {
                    this.SolveArm(b.armBack, b.elbowB, sh, b.handB);
                } else {
                    this.FreeArm(b.armBack, b.elbowB, sh, b.armB, b.elbowFree * 0.7);
                }

                if (Bridge.referenceEquals(b, this.shooter) && this.held != null && UnityEngine.Component.op_Equality(this.held.r.parent, b.weaponSlot)) {
                    this.PlaceHeld();
                }
            },
            /*MelonAd.PressToAimPLA.ApplyPose end.*/

            /*MelonAd.PressToAimPLA.SetJoint start.*/
            SetJoint: function (r, px, z) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#SetJoint", this ); }

                r.localPosition = new pc.Vec3( px.x * this.pixelScale, px.y * this.pixelScale, 0.0 );
                r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, z );
            },
            /*MelonAd.PressToAimPLA.SetJoint end.*/

            /*MelonAd.PressToAimPLA.FreeArm start.*/
            FreeArm: function (arm, elbow, sh, a, bend) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#FreeArm", this ); }

                this.SetJoint(arm, sh, a);
                elbow.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, bend );
            },
            /*MelonAd.PressToAimPLA.FreeArm end.*/

            /*MelonAd.PressToAimPLA.SolveArm start.*/
            /**
             * 2-bone IK, elbow bent down/back. Arm groups hang along -y at rotation 0.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {UnityEngine.RectTransform}    arm      
             * @param   {UnityEngine.RectTransform}    elbow    
             * @param   {UnityEngine.Vector2}          sh       
             * @param   {UnityEngine.Vector2}          hand
             * @return  {void}
             */
            SolveArm: function (arm, elbow, sh, hand) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#SolveArm", this ); }

                var d = hand.$clone().sub( sh );
                var dist = Math.max(0.5, Math.min(d.length(), 24.45));
                var baseAng = Math.atan2(d.y, d.x) * UnityEngine.Mathf.Rad2Deg;
                var cosA = (144.0 + dist * dist - 156.25) / (24.0 * dist);
                var a = Math.acos(Math.max(-1.0, Math.min(cosA, 1.0))) * UnityEngine.Mathf.Rad2Deg;
                var up1 = baseAng + a, up2 = baseAng - a;
                var e1 = sh.$clone().add( MelonAd.PressToAimPLA.Dir(up1).scale( MelonAd.PressToAimPLA.UpperArmLen ) ), e2 = sh.$clone().add( MelonAd.PressToAimPLA.Dir(up2).scale( MelonAd.PressToAimPLA.UpperArmLen ) );
                // elbow below the line shoulder->hand (and behind it when the hand is overhead)
                var s1 = e1.y + e1.x * 0.6, s2 = e2.y + e2.x * 0.6;
                var up = s1 <= s2 ? up1 : up2;
                var e = s1 <= s2 ? e1.$clone() : e2.$clone();
                var lowDir = hand.$clone().sub( e );
                var low = lowDir.lengthSq() > 0.0001 ? Math.atan2(lowDir.y, lowDir.x) * UnityEngine.Mathf.Rad2Deg : up;
                this.SetJoint(arm, sh, up + 90.0);
                elbow.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, UnityEngine.Mathf.DeltaAngle(up, low) );
            },
            /*MelonAd.PressToAimPLA.SolveArm end.*/

            /*MelonAd.PressToAimPLA.ReadyHold start.*/
            /**
             * Weapon pose for aiming at elevation a (body space). Gun: both arms straight out; rocket: on the
             shoulder; axe: raised over the head, ready to throw.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {number}                        type    
             * @param   {number}                        a
             * @return  {MelonAd.PressToAimPLA.Hold}
             */
            ReadyHold: function (type, a) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#ReadyHold", this ); }

                var h = new MelonAd.PressToAimPLA.Hold();
                var sh = this.ShoulderUpright();
                switch (type) {
                    case MelonAd.PressToAimPLA.WGun: 
                        {
                            var g = a + this.recoil;
                            h.grip = sh.$clone().add( MelonAd.PressToAimPLA.Dir(g).scale( (23.6 - this.recoil * 0.1) ) ).add( new pc.Vec2( 0.0, -1.0 ) );
                            h.handF = h.grip.$clone();
                            h.handB = h.grip.$clone().add( MelonAd.PressToAimPLA.Dir(g).scale( -0.6 ) ).add( new pc.Vec2( 0.0, -0.8 ) );
                            h.angle = g;
                            break;
                        }
                    case MelonAd.PressToAimPLA.WRocket: 
                        {
                            var g1 = a + this.recoil * 0.5;
                            h.grip = sh.$clone().add( new pc.Vec2( 0.0, 1.0 ) ).add( MelonAd.PressToAimPLA.Rot(new pc.Vec2( 2.0, -9.0 ), g1) ).sub( MelonAd.PressToAimPLA.Dir(g1).scale( this.recoil ).scale( 0.1 ) );
                            h.handF = h.grip.$clone();
                            h.handB = h.grip.$clone().add( MelonAd.PressToAimPLA.Rot(new pc.Vec2( 11.0, 3.0 ), g1) );
                            h.angle = g1;
                            break;
                        }
                    default: 
                        // hands just above the head, arms almost straight, blade up and slightly back
                        h.grip = sh.$clone().add( MelonAd.PressToAimPLA.Rot(new pc.Vec2( 1.0, 21.5 ), a * 0.2) );
                        h.handF = h.grip.$clone().add( new pc.Vec2( 0.0, 1.2 ) );
                        h.handB = h.grip.$clone().add( new pc.Vec2( 0.0, -0.6 ) );
                        h.angle = 108.0 + a * 0.3;
                        break;
                }
                return h.$clone();
            },
            /*MelonAd.PressToAimPLA.ReadyHold end.*/

            /*MelonAd.PressToAimPLA.SetHold start.*/
            SetHold: function (h) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#SetHold", this ); }

                var $t;
                this.heldGrip = h.grip.$clone();
                this.heldAngle = h.angle;
                this.shooter.ikF = (this.shooter.ikB = true, true);
                this.shooter.handF = h.handF.$clone();
                this.shooter.handB = h.handB.$clone();
                this.shooter.lean = ($t = (this.shooter.headTilt = 0.0, 0.0), this.shooter.crouch = $t, $t);
            },
            /*MelonAd.PressToAimPLA.SetHold end.*/

            /*MelonAd.PressToAimPLA.CurrentHold start.*/
            CurrentHold: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#CurrentHold", this ); }

                var h = new MelonAd.PressToAimPLA.Hold();
                h.grip = this.heldGrip.$clone();
                h.angle = this.heldAngle;
                h.handF = this.shooter.handF.$clone();
                h.handB = this.shooter.handB.$clone();
                return h.$clone();
            },
            /*MelonAd.PressToAimPLA.CurrentHold end.*/

            /*MelonAd.PressToAimPLA.PlaceHeld start.*/
            /**
             * Puts the held weapon's grip on heldGrip, pointing along heldAngle (body space).
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @return  {void}
             */
            PlaceHeld: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#PlaceHeld", this ); }

                var w = this.held;
                w.r.localPosition = new pc.Vec3( this.heldGrip.x * this.pixelScale, this.heldGrip.y * this.pixelScale, 0.0 );
                if (w.type === MelonAd.PressToAimPLA.WAxe) {
                    // axe head (sprite top) points along heldAngle
                    w.r.localScale = new pc.Vec3( 1, 1, 1 );
                    w.r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.heldAngle - 90.0 );
                } else {
                    // gun / rocket sprites point left: mirror so they point +x in body space
                    w.r.localScale = new pc.Vec3( -1.0, 1.0, 1.0 );
                    w.r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.heldAngle );
                }
            },
            /*MelonAd.PressToAimPLA.PlaceHeld end.*/

            /*MelonAd.PressToAimPLA.Attach start.*/
            Attach: function (w) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Attach", this ); }

                w.r.SetParent(this.shooter.weaponSlot, false);
                w.r.pivot = w.grip.$clone();
                w.r.sizeDelta = w.size.$clone();
                this.held = w;
                this.PlaceHeld();
            },
            /*MelonAd.PressToAimPLA.Attach end.*/

            /*MelonAd.PressToAimPLA.DetachWeapon start.*/
            /**
             * Held weapon -&gt; free prop in stage space, same look.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {MelonAd.PressToAimPLA.Weapon}    w
             * @return  {void}
             */
            DetachWeapon: function (w) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#DetachWeapon", this ); }

                var pos = this.ToStage(w.r, pc.Vec3.ZERO.clone());
                w.r.SetParent(this.propRoot, false);
                w.r.localScale = new pc.Vec3( 1, 1, 1 );
                w.r.localPosition = UnityEngine.Vector3.FromVector2(pos.$clone());
                // body space is mirrored for the shooter (faces left)
                w.r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, w.type === MelonAd.PressToAimPLA.WAxe ? 90.0 - this.heldAngle : -this.heldAngle );
            },
            /*MelonAd.PressToAimPLA.DetachWeapon end.*/

            /*MelonAd.PressToAimPLA.ToBody start.*/
            /**
             * Stage point -&gt; shooter body space (source pixels).
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {MelonAd.PressToAimPLA.Body}    b        
             * @param   {UnityEngine.Vector2}           stage
             * @return  {UnityEngine.Vector2}
             */
            ToBody: function (b, stage) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#ToBody", this ); }

                var p = b.root.InverseTransformPoint(this.world.TransformPoint$1(UnityEngine.Vector3.FromVector2(stage)));
                return new pc.Vec2( p.x, p.y ).scale( 1.0 / ( this.pixelScale ) );
            },
            /*MelonAd.PressToAimPLA.ToBody end.*/

            /*MelonAd.PressToAimPLA.P start.*/
            P: function (px, py) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#P", this ); }

                return new pc.Vec3( px * this.pixelScale, py * this.pixelScale, 0.0 );
            },
            /*MelonAd.PressToAimPLA.P end.*/

            /*MelonAd.PressToAimPLA.ToStage start.*/
            /**
             * Point in a transform's local space -&gt; world (stage) space, origin bottom-center.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {UnityEngine.Transform}    t        
             * @param   {UnityEngine.Vector3}      local
             * @return  {UnityEngine.Vector2}
             */
            ToStage: function (t, local) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#ToStage", this ); }

                return UnityEngine.Vector2.FromVector3(this.world.InverseTransformPoint(t.TransformPoint$1(local)));
            },
            /*MelonAd.PressToAimPLA.ToStage end.*/

            /*MelonAd.PressToAimPLA.StageRect start.*/
            StageRect: function (r, shrink) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#StageRect", this ); }

                var c = System.Array.init(4, function (){
                    return new UnityEngine.Vector3();
                }, UnityEngine.Vector3);
                r.GetWorldCorners(c);
                var min = new pc.Vec2( 3.40282347E+38, 3.40282347E+38 ), max = new pc.Vec2( -3.40282347E+38, -3.40282347E+38 );
                for (var i = 0; i < 4; i = (i + 1) | 0) {
                    var p = UnityEngine.Vector2.FromVector3(this.world.InverseTransformPoint(c[i]));
                    min = new pc.Vec2( Math.min( min.x, p.x ), Math.min( min.y, p.y ) );
                    max = new pc.Vec2( Math.max( max.x, p.x ), Math.max( max.y, p.y ) );
                }
                var rc = UnityEngine.Rect.MinMaxRect(min.x, min.y, max.x, max.y);
                if (shrink > 0.0) {
                    var sx = UnityEngine.Mathf.Min(shrink, rc.width * 0.3), sy = UnityEngine.Mathf.Min(shrink, rc.height * 0.3);
                    rc = UnityEngine.Rect.MinMaxRect(rc.xMin + sx, rc.yMin + sy, rc.xMax - sx, rc.yMax - sy);
                }
                return rc.$clone();
            },
            /*MelonAd.PressToAimPLA.StageRect end.*/

            /*MelonAd.PressToAimPLA.Muzzle start.*/
            Muzzle: function (w) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Muzzle", this ); }

                var local = new pc.Vec3( (w.muzzle.x - w.grip.x) * w.size.x, (w.muzzle.y - w.grip.y) * w.size.y, 0.0 );
                return this.ToStage(w.r, local);
            },
            /*MelonAd.PressToAimPLA.Muzzle end.*/

            /*MelonAd.PressToAimPLA.AimDir start.*/
            AimDir: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#AimDir", this ); }

                var a = this.aim * UnityEngine.Mathf.Deg2Rad;
                return new pc.Vec2( -Math.cos(a), Math.sin(a) );
            },
            /*MelonAd.PressToAimPLA.AimDir end.*/

            /*MelonAd.PressToAimPLA.AimAtApple start.*/
            AimAtApple: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#AimAtApple", this ); }

                // elevation from the gun muzzle to the apple center, ignoring the small muzzle offset change
                this.SetHold(this.ReadyHold(this.held.type, this.aim));
                this.ApplyPose(this.shooter);
                var m = this.Muzzle(this.held);
                var a = this.ApplePos().add( new pc.Vec2( 0.0, 40.0 ) );
                var d = a.$clone().sub( m );
                return Math.max(this.minAim, Math.min(Math.atan2(d.y, -d.x) * UnityEngine.Mathf.Rad2Deg, this.maxAim));
            },
            /*MelonAd.PressToAimPLA.AimAtApple end.*/

            /*MelonAd.PressToAimPLA.HeadTop start.*/
            HeadTop: function (b) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#HeadTop", this ); }

                return this.ToStage(b.head.r, new pc.Vec3( 0.0, b.head.r.sizeDelta.y * 0.5, 0.0 ));
            },
            /*MelonAd.PressToAimPLA.HeadTop end.*/

            /*MelonAd.PressToAimPLA.ApplePos start.*/
            ApplePos: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#ApplePos", this ); }

                return this.HeadTop(this.target);
            },
            /*MelonAd.PressToAimPLA.ApplePos end.*/

            /*MelonAd.PressToAimPLA.UpdateApple start.*/
            UpdateApple: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#UpdateApple", this ); }

                if (UnityEngine.Component.op_Equality(this.apple, null) || this.appleCarried || !this.appleOnHead || this.target.dead) {
                    return;
                }
                this.apple.localPosition = UnityEngine.Vector3.FromVector2(this.ApplePos());
                this.apple.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.target.root.localEulerAngles.z );
            },
            /*MelonAd.PressToAimPLA.UpdateApple end.*/

            /*MelonAd.PressToAimPLA.SmashApple start.*/
            SmashApple: function (at, dir) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#SmashApple", this ); }

                this.appleOnHead = false;
                this.apple.gameObject.SetActive(false);
                this.PlayRandom(this.appleSmashSfx, 1.0);
                for (var i = 0; i < this.appleShards.Count; i = (i + 1) | 0) {
                    var v = dir.$clone().scale( UnityEngine.Random.Range$1(300.0, 700.0) ).add( new pc.Vec2( UnityEngine.Random.Range$1(-250.0, 250.0), UnityEngine.Random.Range$1(350.0, 800.0) ) );
                    var s = this.appleShards.getItem(i);
                    var p = this.Spawn(at.$clone().add( UnityEngine.Random.insideUnitCircle.$clone().scale( 20.0 ) ), v, UnityEngine.Random.Range$1(1.4, 2.0), 0.0, 0.0, new pc.Color( 1, 1, 1, 1 ), new pc.Color( 1, 1, 1, 1 ), this.gravity, UnityEngine.Random.Range$1(-720.0, 720.0), s);
                    p.size = s.rect.size.$clone().scale( 0.42 );
                    p.floor = true;
                }
                for (var i1 = 0; i1 < 16; i1 = (i1 + 1) | 0) {
                    var v1 = UnityEngine.Random.insideUnitCircle.$clone().scale( 520.0 ).add( dir.$clone().scale( 260.0 ) ).add( new pc.Vec2( 0.0, 220.0 ) );
                    this.Spawn(at, v1, UnityEngine.Random.Range$1(0.4, 0.8), UnityEngine.Random.Range$1(10.0, 20.0), 4.0, MelonAd.PressToAimPLA.AppleRed, new pc.Color( 0.6, 0.05, 0.08, 0.0 ), this.gravity * 0.8, 0.0, this.pixelSprite);
                }
                this.Spawn(at, pc.Vec2.ZERO.clone(), 0.22, 40.0, 190.0, new pc.Color( 1.0, 0.95, 0.85, 0.9 ), new pc.Color( 1.0, 0.5, 0.4, 0.0 ), 0.0, 0.0, this.glowSprite);
                this.StartCoroutine$1(this.NewApple());
            },
            /*MelonAd.PressToAimPLA.SmashApple end.*/

            /*MelonAd.PressToAimPLA.NewApple start.*/
            /**
             * The melon pulls another apple out and puts it back on its head.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @return  {System.Collections.IEnumerator}
             */
            NewApple: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#NewApple", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    t,
                    up,
                    down,
                    k,
                    s,
                    from,
                    k1,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.appleCarried = true;
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.45);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if (this.target.dead) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 3;
                                        continue;
                                }
                                case 2: {
                                    return false;
                                }
                                case 3: {
                                    this.apple.gameObject.SetActive(true);
                                        this.apple.localRotation = pc.Quat.IDENTITY.clone();
                                        this.PlaySfx(this.effortSfx, 1.15);
                                        t = 0.0;
                                        up = 0.55;
                                        down = 0.35;
                                    $step = 4;
                                    continue;
                                }
                                case 4: {
                                    if ( t < up ) {
                                            $step = 5;
                                            continue;
                                        } 
                                        $step = 9;
                                        continue;
                                }
                                case 5: {
                                    if (this.target.dead) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 7;
                                        continue;
                                }
                                case 6: {
                                    return false;
                                }
                                case 7: {
                                    t += UnityEngine.Time.deltaTime;
                                        k = pc.math.smoothstep(0.0, 1.0, Math.max(0, Math.min(1, t / up)));
                                        this.target.armF = pc.math.lerp(2.0, 168.0, k);
                                        this.ApplyPose(this.target);
                                        this.apple.localPosition = UnityEngine.Vector3.FromVector2(this.ToStage(this.target.handPoint, pc.Vec3.ZERO.clone()).add( new pc.Vec2( 0.0, -12.0 ) ));
                                        s = Math.max(0, Math.min(1, t / 0.15));
                                        this.apple.localScale = new pc.Vec3( s, s, 1.0 );
                                        $enumerator.current = null;
                                        $step = 8;
                                        return true;
                                }
                                case 8: {
                                    
                                        $step = 4;
                                        continue;
                                }
                                case 9: {
                                    from = UnityEngine.Vector2.FromVector3(this.apple.localPosition.$clone());
                                        t = 0.0;
                                    $step = 10;
                                    continue;
                                }
                                case 10: {
                                    if ( t < down ) {
                                            $step = 11;
                                            continue;
                                        } 
                                        $step = 15;
                                        continue;
                                }
                                case 11: {
                                    if (this.target.dead) {
                                            $step = 12;
                                            continue;
                                        } 
                                        $step = 13;
                                        continue;
                                }
                                case 12: {
                                    return false;
                                }
                                case 13: {
                                    t += UnityEngine.Time.deltaTime;
                                        k1 = pc.math.smoothstep(0.0, 1.0, Math.max(0, Math.min(1, t / down)));
                                        this.target.armF = pc.math.lerp(168.0, 2.0, k1);
                                        this.apple.localPosition = UnityEngine.Vector3.FromVector2(new pc.Vec2().lerp( from, this.ApplePos(), Math.max(0, Math.min(1, k1 * 1.6)) ));
                                        $enumerator.current = null;
                                        $step = 14;
                                        return true;
                                }
                                case 14: {
                                    
                                        $step = 10;
                                        continue;
                                }
                                case 15: {
                                    this.apple.localScale = new pc.Vec3( 1, 1, 1 );
                                        this.appleOnHead = true;
                                        this.appleCarried = false;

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
            /*MelonAd.PressToAimPLA.NewApple end.*/

            /*MelonAd.PressToAimPLA.UpdateAimLine start.*/
            UpdateAimLine: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#UpdateAimLine", this ); }

                var show = (this.state === MelonAd.PressToAimPLA.State.Ready || this.state === MelonAd.PressToAimPLA.State.Aiming) && this.held != null;
                if (!show) {
                    for (var i = 0; i < this.dashes.Count; i = (i + 1) | 0) {
                        if (this.dashes.getItem(i).gameObject.activeSelf) {
                            this.dashes.getItem(i).gameObject.SetActive(false);
                        }
                    }
                    return;
                }
                var o = this.Muzzle(this.held), d = this.AimDir();
                var h = this.Raycast(o, d, this.held.type === MelonAd.PressToAimPLA.WAxe);
                var len = UnityEngine.Mathf.Min(this.aimLineMax, h.type === MelonAd.PressToAimPLA.HitType.None ? this.aimLineMax : h.dist - 20.0);
                var spacing = 62.0;
                var offset = (UnityEngine.Time.time * 140.0) % spacing;
                var rot = 90.0 - this.aim;
                var alpha = this.state === MelonAd.PressToAimPLA.State.Aiming ? 1.0 : 0.75;
                for (var i1 = 0; i1 < this.dashes.Count; i1 = (i1 + 1) | 0) {
                    var s = 40.0 + offset + i1 * spacing;
                    var img = this.dashes.getItem(i1);
                    var on = s < len;
                    if (img.gameObject.activeSelf !== on) {
                        img.gameObject.SetActive(on);
                    }
                    if (!on) {
                        continue;
                    }
                    img.rectTransform.localPosition = UnityEngine.Vector3.FromVector2(o.$clone().add( d.$clone().scale( s ) ));
                    img.rectTransform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, rot );
                    var fade = Math.max(0, Math.min(1, (len - s) / 60.0));
                    MelonAd.PressToAimPLA.SetAlpha(img, alpha * fade);
                }
            },
            /*MelonAd.PressToAimPLA.UpdateAimLine end.*/

            /*MelonAd.PressToAimPLA.Fire start.*/
            Fire: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Fire", this ); }

                var w = this.held;
                if (this.state !== MelonAd.PressToAimPLA.State.Aiming && this.state !== MelonAd.PressToAimPLA.State.Ready) {
                    return;
                }
                if (w == null) {
                    this.state = MelonAd.PressToAimPLA.State.Ready;
                    return;
                }
                this.firstAimDone = true;
                var o = this.Muzzle(w), d = this.AimDir();
                var s = new MelonAd.PressToAimPLA.Shot();
                s.weapon = w.type;
                s.pos = o.$clone();
                s.dir = d.$clone();
                s.hit = this.Raycast(o, d, false);
                var img;
                switch (w.type) {
                    case MelonAd.PressToAimPLA.WGun: 
                        img = this.NewRect("Bullet", this.fxRoot).gameObject.AddComponent(UnityEngine.UI.Image);
                        img.sprite = this.bulletSprite;
                        img.rectTransform.sizeDelta = new pc.Vec2( 46.0, 23.0 );
                        s.speed = 3600.0;
                        this.PlaySfx(this.gunShotSfx.Count > 0 ? this.gunShotSfx.getItem((((this.gunShots - this.gunLeft) | 0)) % this.gunShotSfx.Count) : null, UnityEngine.Random.Range$1(0.95, 1.05));
                        this.MuzzleFlash(o, 1.0);
                        this.recoil = 14.0;
                        this.shooter.kickVel -= 40.0;
                        this.gunLeft = (this.gunLeft - 1) | 0;
                        break;
                    case MelonAd.PressToAimPLA.WAxe: 
                        this.ammoIndex = (this.ammoIndex + 1) | 0;
                        this.RefreshHud();
                        this.state = MelonAd.PressToAimPLA.State.Flying;
                        this.StartCoroutine$1(this.ThrowAxe());
                        return;
                    default: 
                        img = this.NewRect("Rocket", this.fxRoot).gameObject.AddComponent(UnityEngine.UI.Image);
                        img.sprite = this.rocketAmmoSprite;
                        img.rectTransform.sizeDelta = new pc.Vec2( 150.0, 38.0 );
                        s.speed = 1700.0;
                        this.PlaySfx(this.whooshSfx, 0.8);
                        this.MuzzleFlash(o, 1.6);
                        this.recoil = 18.0;
                        this.shooter.kickVel -= 90.0;
                        if (s.hit.type === MelonAd.PressToAimPLA.HitType.None) {
                            // the rocket always ends the game: never let it fly off-screen, blow up above the melon
                            s.hit.type = MelonAd.PressToAimPLA.HitType.Post;
                            s.hit.dist = Math.abs((this.target.root.localPosition.x - o.x) / UnityEngine.Mathf.Min(-0.2, d.x));
                            s.hit.point = o.$clone().add( d.$clone().scale( s.hit.dist ) );
                        }
                        break;
                }
                img.raycastTarget = false;
                s.r = img.rectTransform;
                s.r.localPosition = UnityEngine.Vector3.FromVector2(s.pos.$clone());
                if (w.type !== MelonAd.PressToAimPLA.WAxe) {
                    s.r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, -this.aim );
                }
                this.shots.add(s);
                this.ammoIndex = (this.ammoIndex + 1) | 0;
                this.RefreshHud();
                this.state = MelonAd.PressToAimPLA.State.Flying;
            },
            /*MelonAd.PressToAimPLA.Fire end.*/

            /*MelonAd.PressToAimPLA.MuzzleFlash start.*/
            MuzzleFlash: function (at, scale) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#MuzzleFlash", this ); }

                var p = this.Spawn(at.$clone().add( this.AimDir().scale( 30.0 ).scale( scale ) ), pc.Vec2.ZERO.clone(), 0.09, 0.0, 0.0, new pc.Color( 1.0, 0.95, 0.6, 1.0 ), new pc.Color( 1.0, 0.7, 0.2, 0.4 ), 0.0, 0.0, this.muzzleSprite);
                p.size = new pc.Vec2( 120.0, 120.0 ).scale( scale );
                p.rot0 = -this.aim;
                this.Spawn(at, pc.Vec2.ZERO.clone(), 0.12, 70.0 * scale, 20.0, new pc.Color( 1.0, 1.0, 0.8, 1.0 ), new pc.Color( 1.0, 0.6, 0.1, 0.0 ), 0.0, 0.0, this.glowSprite);
                for (var i = 0; i < 4; i = (i + 1) | 0) {
                    this.Spawn(at, this.AimDir().scale( UnityEngine.Random.Range$1(60.0, 160.0) ).add( new pc.Vec2( 0.0, UnityEngine.Random.Range$1(40.0, 120.0) ) ), UnityEngine.Random.Range$1(0.5, 0.9), UnityEngine.Random.Range$1(26.0, 40.0) * scale, 70.0 * scale, new pc.Color( 0.8, 0.8, 0.8, 0.55 ), new pc.Color( 0.6, 0.6, 0.6, 0.0 ), -60.0, UnityEngine.Random.Range$1(-90.0, 90.0), this.smokeSprite);
                }
            },
            /*MelonAd.PressToAimPLA.MuzzleFlash end.*/

            /*MelonAd.PressToAimPLA.UpdateShots start.*/
            UpdateShots: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#UpdateShots", this ); }

                for (var i = (this.shots.Count - 1) | 0; i >= 0; i = (i - 1) | 0) {
                    var s = this.shots.getItem(i);
                    var step = s.speed * dt;
                    var arrive = s.traveled + step >= s.hit.dist && s.hit.type !== MelonAd.PressToAimPLA.HitType.None;
                    if (arrive) {
                        step = s.hit.dist - s.traveled;
                    }
                    s.traveled += step;
                    s.pos = s.pos.$clone().add( s.dir.$clone().scale( step ) );
                    s.r.localPosition = UnityEngine.Vector3.FromVector2(s.pos.$clone());
                    if (s.spin !== 0.0) {
                        s.r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, s.r.localEulerAngles.z + s.spin * dt );
                    }
                    if (s.weapon === MelonAd.PressToAimPLA.WRocket && UnityEngine.Random.value < 0.8) {
                        this.Spawn(s.pos.$clone().sub( s.dir.$clone().scale( 60.0 ) ), UnityEngine.Random.insideUnitCircle.$clone().scale( 40.0 ), UnityEngine.Random.Range$1(0.4, 0.7), 24.0, 64.0, new pc.Color( 0.85, 0.85, 0.85, 0.7 ), new pc.Color( 0.5, 0.5, 0.5, 0.0 ), -80.0, 0.0, this.smokeSprite);
                    }

                    if (arrive) {
                        this.shots.removeAt(i);
                        this.Resolve(s);
                    } else if (s.hit.type === MelonAd.PressToAimPLA.HitType.None && (Math.abs(s.pos.x) > this.canvasSize.x || s.pos.y > this.canvasSize.y + 100.0 || s.pos.y < -100.0)) {
                        this.shots.removeAt(i);
                        UnityEngine.MonoBehaviour.Destroy(s.r.gameObject);
                        this.StartCoroutine$1(this.AfterShot(s.weapon));
                    }
                }
            },
            /*MelonAd.PressToAimPLA.UpdateShots end.*/

            /*MelonAd.PressToAimPLA.Resolve start.*/
            Resolve: function (s) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Resolve", this ); }

                var h = s.hit.$clone();
                if (s.weapon === MelonAd.PressToAimPLA.WRocket) {
                    UnityEngine.MonoBehaviour.Destroy(s.r.gameObject);
                    this.StartCoroutine$1(this.Blast(h.point));
                    return;
                }

                if (s.weapon === MelonAd.PressToAimPLA.WAxe) {
                    if (h.type === MelonAd.PressToAimPLA.HitType.Apple) {
                        this.SmashApple(h.point, s.dir);
                        // the axe keeps going behind the apple
                        var next = this.Raycast(h.point.$clone().add( s.dir.$clone().scale( 2.0 ) ), s.dir, true);
                        if (next.type !== MelonAd.PressToAimPLA.HitType.None) {
                            s.hit = next.$clone();
                            s.hit.dist += s.traveled + 2.0;
                            this.shots.add(s);
                            return;
                        }
                        this.StartCoroutine$1(this.AfterShot(MelonAd.PressToAimPLA.WAxe));
                        return;
                    }
                    this.StickAxe(s, h);
                    this.StartCoroutine$1(this.AfterShot(MelonAd.PressToAimPLA.WAxe));
                    return;
                }

                // gun
                UnityEngine.MonoBehaviour.Destroy(s.r.gameObject);
                switch (h.type) {
                    case MelonAd.PressToAimPLA.HitType.Apple: 
                        this.SmashApple(h.point, s.dir);
                        break;
                    case MelonAd.PressToAimPLA.HitType.Part: 
                        this.Damage(h.part, h.point, s.dir, false);
                        break;
                    default: 
                        this.Sparks(h.point, s.dir.$clone().scale( -1 ));
                        break;
                }
                this.StartCoroutine$1(this.AfterShot(MelonAd.PressToAimPLA.WGun));
            },
            /*MelonAd.PressToAimPLA.Resolve end.*/

            /*MelonAd.PressToAimPLA.StickAxe start.*/
            StickAxe: function (s, h) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#StickAxe", this ); }

                var axe = s.r;
                // blade first: the axe head is at the sprite top, rotate so the head points along the throw direction
                var dirAngle = Math.atan2(s.dir.y, s.dir.x) * UnityEngine.Mathf.Rad2Deg;
                axe.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, dirAngle - 90.0 + 25.0 );
                // the head (75% up the sprite) sits on the hit point
                axe.localPosition = UnityEngine.Vector3.FromVector2(h.point.$clone().sub( UnityEngine.Vector2.FromVector3((axe.localRotation.transformVector( new pc.Vec3( 0.0, 81.2, 0.0 ) ))) ));
                if (h.type === MelonAd.PressToAimPLA.HitType.Part) {
                    this.Damage(h.part, h.point, s.dir, true);
                    axe.SetParent(h.part.r, true);
                    this.PlayRandom(this.goreSfx, 0.9);
                } else {
                    this.PlaySfx(this.axeHitSfx, 1.0);
                    this.Sparks(h.point, s.dir.$clone().scale( -1 ));
                    this.shake = UnityEngine.Mathf.Max(this.shake, 0.12);
                }
            },
            /*MelonAd.PressToAimPLA.StickAxe end.*/

            /*MelonAd.PressToAimPLA.AfterShot start.*/
            AfterShot: function (weapon) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#AfterShot", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.state = MelonAd.PressToAimPLA.State.Busy;
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.45);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    // Luna's coroutine runner drops the whole chain when a nested IEnumerator and its parent finish on the
                                        // same step, so never `yield return SomeCoroutine()`: run sub-sequences as separate coroutines + flags.
                                        if (weapon === MelonAd.PressToAimPLA.WGun && this.gunLeft <= 0) {
                                            this.switching = true;
                                            this.StartCoroutine$1(this.PickAxe(this.lockerAxe));
                                        } else if (weapon === MelonAd.PressToAimPLA.WAxe) {
                                            this.switching = true;
                                            this.StartCoroutine$1(this.PickRocket(this.lockerRocket));
                                        }
                                    $step = 2;
                                    continue;
                                }
                                case 2: {
                                    if ( this.switching || this.appleCarried ) {
                                            $step = 3;
                                            continue;
                                        } 
                                        $step = 5;
                                        continue;
                                }
                                case 3: {
                                    $enumerator.current = null;
                                        $step = 4;
                                        return true;
                                }
                                case 4: {
                                    
                                        $step = 2;
                                        continue;
                                }
                                case 5: {
                                    if (this.state === MelonAd.PressToAimPLA.State.Busy) {
                                            this.state = MelonAd.PressToAimPLA.State.Ready;
                                            this.lastInputTime = UnityEngine.Time.time;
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
            /*MelonAd.PressToAimPLA.AfterShot end.*/

            /*MelonAd.PressToAimPLA.BeginMove start.*/
            /**
             * Start tweening hands/weapon from the current hold to another, plus body lean/crouch/head nod.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {number}                        dur       
             * @param   {MelonAd.PressToAimPLA.Hold}    to        
             * @param   {number}                        lean      
             * @param   {number}                        crouch    
             * @param   {number}                        head
             * @return  {void}
             */
            BeginMove: function (dur, to, lean, crouch, head) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#BeginMove", this ); }

                this.mvFrom = this.CurrentHold();
                this.mvTo = to.$clone();
                this.mvT = 0.0;
                this.mvDur = UnityEngine.Mathf.Max(0.001, dur);
                this.mvL0 = this.shooter.lean;
                this.mvL1 = lean;
                this.mvC0 = this.shooter.crouch;
                this.mvC1 = crouch;
                this.mvH0 = this.shooter.headTilt;
                this.mvH1 = head;
                this.shooter.ikF = (this.shooter.ikB = true, true);
            },
            /*MelonAd.PressToAimPLA.BeginMove end.*/

            /*MelonAd.PressToAimPLA.StepMove start.*/
            /**
             * Advance the current move by one frame; false once it reached the end.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @return  {boolean}
             */
            StepMove: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#StepMove", this ); }

                this.mvT += UnityEngine.Time.deltaTime;
                var k = pc.math.smoothstep(0.0, 1.0, Math.max(0, Math.min(1, this.mvT / this.mvDur)));
                var h = MelonAd.PressToAimPLA.LerpHold(this.mvFrom.$clone(), this.mvTo.$clone(), k);
                this.heldGrip = h.grip.$clone();
                this.heldAngle = h.angle;
                this.shooter.handF = h.handF.$clone();
                this.shooter.handB = h.handB.$clone();
                this.shooter.lean = pc.math.lerp(this.mvL0, this.mvL1, k);
                this.shooter.crouch = pc.math.lerp(this.mvC0, this.mvC1, k);
                this.shooter.headTilt = pc.math.lerp(this.mvH0, this.mvH1, k);
                return this.mvT < this.mvDur;
            },
            /*MelonAd.PressToAimPLA.StepMove end.*/

            /*MelonAd.PressToAimPLA.LockerHold start.*/
            /**
             * Hold whose hands sit on a weapon lying in the locker (body space of its grip).
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {MelonAd.PressToAimPLA.Weapon}    w              
             * @param   {number}                          angle          
             * @param   {UnityEngine.Vector2}             handFOffset    
             * @param   {UnityEngine.Vector2}             handBOffset
             * @return  {MelonAd.PressToAimPLA.Hold}
             */
            LockerHold: function (w, angle, handFOffset, handBOffset) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#LockerHold", this ); }

                var h = new MelonAd.PressToAimPLA.Hold();
                h.grip = this.ToBody(this.shooter, this.ToStage(w.r, pc.Vec3.ZERO.clone()));
                h.angle = angle;
                h.handF = h.grip.$clone().add( handFOffset );
                h.handB = h.grip.$clone().add( handBOffset );
                return h.$clone();
            },
            /*MelonAd.PressToAimPLA.LockerHold end.*/

            /*MelonAd.PressToAimPLA.PickAxe start.*/
            /**
             * Gun -&gt; axe (as in the reference): lower the empty gun and let it drop, lean over the locker and grab the axe
             standing on the top shelf, pull it in front of the belly, then raise it over the head ready to throw.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {MelonAd.PressToAimPLA.Weapon}      axe
             * @return  {System.Collections.IEnumerator}
             */
            PickAxe: function (axe) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#PickAxe", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    down,
                    gun,
                    reach,
                    belly,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    // lower the gun, let go
                                        down = this.CurrentHold();
                                        down.angle = -65.0;
                                        down.grip = this.ShoulderUpright().add( MelonAd.PressToAimPLA.Dir(-70.0).scale( 21.0 ) );
                                        down.handF = down.grip.$clone();
                                        down.handB = down.grip.$clone().add( new pc.Vec2( -0.5, -0.5 ) );
                                        this.BeginMove(0.22, down, 0.0, 0.0, 6.0);
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( this.StepMove() ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    if (this.held != null) {
                                            gun = this.held;
                                            this.DetachWeapon(gun);
                                            this.held = null;
                                            this.AddLoose(gun.r, new pc.Vec2( UnityEngine.Random.Range$1(-40.0, 40.0), 120.0 ), UnityEngine.Random.Range$1(-300.0, -150.0), 34.0);
                                        }
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.12);
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    if (this.shooter.dead) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 7;
                                        continue;
                                }
                                case 6: {
                                    this.switching = false;
                                        return false;
                                    $step = 7;
                                    continue;
                                }
                                case 7: {
                                    // lean over the locker, both hands on the axe handle
                                        reach = this.LockerHold(axe, 90.0, new pc.Vec2( 0.0, 2.5 ), new pc.Vec2( 0.0, 0.5 ));
                                        this.BeginMove(0.38, reach, 30.0, 6.0, 18.0);
                                    $step = 8;
                                    continue;
                                }
                                case 8: {
                                    if ( this.StepMove() ) {
                                            $step = 9;
                                            continue;
                                        } 
                                        $step = 11;
                                        continue;
                                }
                                case 9: {
                                    $enumerator.current = null;
                                        $step = 10;
                                        return true;
                                }
                                case 10: {
                                    
                                        $step = 8;
                                        continue;
                                }
                                case 11: {
                                    this.PlaySfx(this.effortSfx, 1.05);
                                        this.Attach(axe);
                                        this.heldGrip = reach.grip.$clone();
                                        this.heldAngle = 90.0;

                                        // pull it in front of the belly, blade forward
                                        belly = new MelonAd.PressToAimPLA.Hold();
                                        belly.grip = this.ShoulderUpright().add( new pc.Vec2( 9.0, -13.0 ) );
                                        belly.angle = 10.0;
                                        belly.handF = belly.grip.$clone();
                                        belly.handB = belly.grip.$clone().add( new pc.Vec2( -1.5, -0.5 ) );
                                        this.BeginMove(0.32, belly, 8.0, 2.0, 6.0);
                                    $step = 12;
                                    continue;
                                }
                                case 12: {
                                    if ( this.StepMove() ) {
                                            $step = 13;
                                            continue;
                                        } 
                                        $step = 15;
                                        continue;
                                }
                                case 13: {
                                    $enumerator.current = null;
                                        $step = 14;
                                        return true;
                                }
                                case 14: {
                                    
                                        $step = 12;
                                        continue;
                                }
                                case 15: {
                                    // raise over the head
                                        this.BeginMove(0.36, this.ReadyHold(MelonAd.PressToAimPLA.WAxe, this.aim), -4.0, 0.0, -4.0);
                                    $step = 16;
                                    continue;
                                }
                                case 16: {
                                    if ( this.StepMove() ) {
                                            $step = 17;
                                            continue;
                                        } 
                                        $step = 19;
                                        continue;
                                }
                                case 17: {
                                    $enumerator.current = null;
                                        $step = 18;
                                        return true;
                                }
                                case 18: {
                                    
                                        $step = 16;
                                        continue;
                                }
                                case 19: {
                                    this.BeginMove(0.12, this.ReadyHold(MelonAd.PressToAimPLA.WAxe, this.aim), 0.0, 0.0, 0.0);
                                    $step = 20;
                                    continue;
                                }
                                case 20: {
                                    if ( this.StepMove() ) {
                                            $step = 21;
                                            continue;
                                        } 
                                        $step = 23;
                                        continue;
                                }
                                case 21: {
                                    $enumerator.current = null;
                                        $step = 22;
                                        return true;
                                }
                                case 22: {
                                    
                                        $step = 20;
                                        continue;
                                }
                                case 23: {
                                    this.switching = false;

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
            /*MelonAd.PressToAimPLA.PickAxe end.*/

            /*MelonAd.PressToAimPLA.PickRocket start.*/
            /**
             * Axe thrown -&gt; rocket: bend down deep (knees and hips) to the middle shelf, pull the launcher out muzzle-down,
             stand up while swinging it onto the shoulder.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {MelonAd.PressToAimPLA.Weapon}      rocket
             * @return  {System.Collections.IEnumerator}
             */
            PickRocket: function (rocket) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#PickRocket", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    reach,
                    pull,
                    up,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if ( this.throwing ) {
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
                                    // shares the pose tween with the throw follow-through
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.1);
                                        $step = 4;
                                        return true;
                                }
                                case 4: {
                                    reach = this.LockerHold(rocket, 0.0, pc.Vec2.ZERO.clone(), new pc.Vec2( 11.0, 3.0 ));
                                        this.BeginMove(0.48, reach, 66.0, 26.0, 26.0);
                                    $step = 5;
                                    continue;
                                }
                                case 5: {
                                    if ( this.StepMove() ) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 8;
                                        continue;
                                }
                                case 6: {
                                    $enumerator.current = null;
                                        $step = 7;
                                        return true;
                                }
                                case 7: {
                                    
                                        $step = 5;
                                        continue;
                                }
                                case 8: {
                                    this.PlaySfx(this.effortSfx, 0.95);
                                        this.Attach(rocket);
                                        this.heldGrip = reach.grip.$clone();
                                        this.heldAngle = 0.0;

                                        // pull it out, muzzle swinging down
                                        pull = new MelonAd.PressToAimPLA.Hold();
                                        pull.grip = reach.grip.$clone().add( new pc.Vec2( -5.0, 5.0 ) );
                                        pull.angle = -72.0;
                                        pull.handF = pull.grip.$clone();
                                        pull.handB = pull.grip.$clone().add( MelonAd.PressToAimPLA.Rot(new pc.Vec2( 10.0, 2.0 ), pull.angle) );
                                        this.BeginMove(0.36, pull, 42.0, 14.0, 14.0);
                                    $step = 9;
                                    continue;
                                }
                                case 9: {
                                    if ( this.StepMove() ) {
                                            $step = 10;
                                            continue;
                                        } 
                                        $step = 12;
                                        continue;
                                }
                                case 10: {
                                    $enumerator.current = null;
                                        $step = 11;
                                        return true;
                                }
                                case 11: {
                                    
                                        $step = 9;
                                        continue;
                                }
                                case 12: {
                                    // stand up, rocket onto the shoulder
                                        this.PlaySfx(this.joySfx, 1.0);
                                        up = this.ReadyHold(MelonAd.PressToAimPLA.WRocket, this.aim);
                                        this.BeginMove(0.45, up, -3.0, 0.0, -3.0);
                                    $step = 13;
                                    continue;
                                }
                                case 13: {
                                    if ( this.StepMove() ) {
                                            $step = 14;
                                            continue;
                                        } 
                                        $step = 16;
                                        continue;
                                }
                                case 14: {
                                    $enumerator.current = null;
                                        $step = 15;
                                        return true;
                                }
                                case 15: {
                                    
                                        $step = 13;
                                        continue;
                                }
                                case 16: {
                                    this.BeginMove(0.12, this.ReadyHold(MelonAd.PressToAimPLA.WRocket, this.aim), 0.0, 0.0, 0.0);
                                    $step = 17;
                                    continue;
                                }
                                case 17: {
                                    if ( this.StepMove() ) {
                                            $step = 18;
                                            continue;
                                        } 
                                        $step = 20;
                                        continue;
                                }
                                case 18: {
                                    $enumerator.current = null;
                                        $step = 19;
                                        return true;
                                }
                                case 19: {
                                    
                                        $step = 17;
                                        continue;
                                }
                                case 20: {
                                    this.switching = false;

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
            /*MelonAd.PressToAimPLA.PickRocket end.*/

            /*MelonAd.PressToAimPLA.ThrowAxe start.*/
            /**
             * Overhead throw: swing the axe forward, let go along the aim, arms follow through and drop.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @return  {System.Collections.IEnumerator}
             */
            ThrowAxe: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#ThrowAxe", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    w,
                    wind,
                    release,
                    d,
                    s,
                    headPos,
                    follow,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    w = this.held;
                                        this.firstAimDone = true;
                                        this.throwing = true;
                                        this.PlaySfx(this.effortSfx, 1.0);
                                        // wind up a little further back
                                        wind = this.ReadyHold(MelonAd.PressToAimPLA.WAxe, this.aim);
                                        wind.grip = wind.grip.$clone().add( new pc.Vec2( -2.0, -1.0 ) );
                                        wind.handF = wind.handF.$clone().add( new pc.Vec2( -2.0, -1.0 ) );
                                        wind.handB = wind.handB.$clone().add( new pc.Vec2( -2.0, -1.0 ) );
                                        wind.angle += 25.0;
                                        this.BeginMove(0.1, wind, -8.0, 0.0, -6.0);
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( this.StepMove() ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    // swing
                                        release = new MelonAd.PressToAimPLA.Hold();
                                        release.grip = this.ShoulderUpright().add( MelonAd.PressToAimPLA.Dir(this.aim + 10.0).scale( 22.0 ) );
                                        release.angle = this.aim - 20.0;
                                        release.handF = release.grip.$clone();
                                        release.handB = release.grip.$clone().add( new pc.Vec2( -1.0, -1.0 ) );
                                        this.BeginMove(0.09, release, 18.0, 3.0, 8.0);
                                    $step = 5;
                                    continue;
                                }
                                case 5: {
                                    if ( this.StepMove() ) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 8;
                                        continue;
                                }
                                case 6: {
                                    $enumerator.current = null;
                                        $step = 7;
                                        return true;
                                }
                                case 7: {
                                    
                                        $step = 5;
                                        continue;
                                }
                                case 8: {
                                    this.PlaySfx(this.whooshSfx, 1.0);
                                        d = this.AimDir();
                                        s = new MelonAd.PressToAimPLA.Shot();
                                        s.weapon = MelonAd.PressToAimPLA.WAxe;
                                        s.pos = this.Muzzle(w);
                                        s.dir = d.$clone();
                                        s.hit = this.Raycast(s.pos, d, false);
                                        s.speed = 1900.0;
                                        s.spin = 1080.0;
                                        headPos = s.pos.$clone();
                                        w.r.SetParent(this.fxRoot, false);
                                        w.r.localScale = new pc.Vec3( 1, 1, 1 );
                                        // keep the pivot (grip) but launch from the head: move so the head sits on the shot start
                                        w.r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, 90.0 - this.heldAngle );
                                        w.r.localPosition = UnityEngine.Vector3.FromVector2(headPos.$clone().sub( UnityEngine.Vector2.FromVector3((w.r.localRotation.transformVector( new pc.Vec3( 0.0, (w.muzzle.y - w.grip.y) * w.size.y, 0.0 ) ))) ));
                                        s.pos = UnityEngine.Vector2.FromVector3(w.r.localPosition.$clone());
                                        s.hit = this.Raycast(s.pos, d, false);
                                        this.held = null;
                                        s.r = w.r;
                                        this.shots.add(s);

                                        // follow through, arms drop
                                        follow = new MelonAd.PressToAimPLA.Hold();
                                        follow.grip = this.heldGrip.$clone();
                                        follow.angle = this.heldAngle;
                                        follow.handF = this.ShoulderUpright().add( MelonAd.PressToAimPLA.Dir(-55.0).scale( 22.0 ) );
                                        follow.handB = this.ShoulderUpright().add( MelonAd.PressToAimPLA.Dir(-65.0).scale( 21.0 ) );
                                        this.BeginMove(0.18, follow, 10.0, 2.0, 6.0);
                                    $step = 9;
                                    continue;
                                }
                                case 9: {
                                    if ( this.StepMove() ) {
                                            $step = 10;
                                            continue;
                                        } 
                                        $step = 12;
                                        continue;
                                }
                                case 10: {
                                    $enumerator.current = null;
                                        $step = 11;
                                        return true;
                                }
                                case 11: {
                                    
                                        $step = 9;
                                        continue;
                                }
                                case 12: {
                                    this.BeginMove(0.3, follow, 0.0, 0.0, 0.0);
                                    $step = 13;
                                    continue;
                                }
                                case 13: {
                                    if ( this.StepMove() ) {
                                            $step = 14;
                                            continue;
                                        } 
                                        $step = 16;
                                        continue;
                                }
                                case 14: {
                                    $enumerator.current = null;
                                        $step = 15;
                                        return true;
                                }
                                case 15: {
                                    
                                        $step = 13;
                                        continue;
                                }
                                case 16: {
                                    this.throwing = false;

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
            /*MelonAd.PressToAimPLA.ThrowAxe end.*/

            /*MelonAd.PressToAimPLA.Raycast start.*/
            Raycast: function (o, d, ignoreApple) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Raycast", this ); }

                var best = new MelonAd.PressToAimPLA.Hit();
                best.type = MelonAd.PressToAimPLA.HitType.None;
                best.dist = 3.40282347E+38;
                var t = { };
                if (!ignoreApple && this.appleOnHead && !this.appleCarried && this.apple.gameObject.activeSelf) {
                    var c = this.ApplePos().add( new pc.Vec2( 0.0, 34.0 ) );
                    var ar = new UnityEngine.Rect.$ctor1(c.x - 34.0, c.y - 34.0, 68.0, 70.0);
                    if (MelonAd.PressToAimPLA.RayBox(o, d, ar, t) && t.v < best.dist) {
                        best.type = MelonAd.PressToAimPLA.HitType.Apple;
                        best.dist = t.v;
                    }
                }
                if (!this.target.dead) {
                    for (var i = 0; i < this.target.parts.Count; i = (i + 1) | 0) {
                        var p = this.target.parts.getItem(i);
                        if (p.back) {
                            continue;
                        } // hidden behind the body
                        if (MelonAd.PressToAimPLA.RayBox(o, d, this.StageRect(p.r, 4.0), t) && t.v < best.dist) {
                            best.type = MelonAd.PressToAimPLA.HitType.Part;
                            best.dist = t.v;
                            best.part = p;
                        }
                    }
                }
                if (MelonAd.PressToAimPLA.RayBox(o, d, this.StageRect(this.post, 0.0), t) && t.v < best.dist) {
                    best.type = MelonAd.PressToAimPLA.HitType.Post;
                    best.dist = t.v;
                    best.part = null;
                }
                if (d.y < -0.001) {
                    t.v = (this.ground - o.y) / d.y;
                    if (t.v > 0.0 && t.v < best.dist) {
                        best.type = MelonAd.PressToAimPLA.HitType.Floor;
                        best.dist = t.v;
                        best.part = null;
                    }
                }
                if (best.type === MelonAd.PressToAimPLA.HitType.None) {
                    best.dist = 0.0;
                }
                best.point = o.$clone().add( d.$clone().scale( best.dist ) );
                return best.$clone();
            },
            /*MelonAd.PressToAimPLA.Raycast end.*/

            /*MelonAd.PressToAimPLA.Damage start.*/
            /**
             * Strip the hit part down to the bone + gore. Heavy hits (axe) also hit the neighbour.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {MelonAd.PressToAimPLA.Part}    p        
             * @param   {UnityEngine.Vector2}           at       
             * @param   {UnityEngine.Vector2}           dir      
             * @param   {boolean}                       heavy
             * @return  {void}
             */
            Damage: function (p, at, dir, heavy) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Damage", this ); }

                var b = p.body;
                var skinCol = p.bone ? MelonAd.PressToAimPLA.BoneColor.$clone() : b.skinColor.$clone();
                if (!p.bone) {
                    this.ToBone(p);
                }
                this.PlayRandom(this.goreSfx, UnityEngine.Random.Range$1(0.95, 1.1));
                b.kickVel += heavy ? 260.0 : 150.0;
                this.shake = UnityEngine.Mathf.Max(this.shake, heavy ? 0.16 : 0.08);

                var chunks = heavy ? 12 : 7;
                for (var i = 0; i < chunks; i = (i + 1) | 0) {
                    var v = dir.$clone().scale( UnityEngine.Random.Range$1(250.0, 650.0) ).add( new pc.Vec2( UnityEngine.Random.Range$1(-200.0, 200.0), UnityEngine.Random.Range$1(200.0, 650.0) ) );
                    var q = this.Spawn(at, v, UnityEngine.Random.Range$1(1.2, 2.2), UnityEngine.Random.Range$1(10.0, 22.0), UnityEngine.Random.Range$1(10.0, 22.0), skinCol, skinCol, this.gravity, UnityEngine.Random.Range$1(-500.0, 500.0), this.pixelSprite);
                    q.floor = true;
                }
                for (var i1 = 0; i1 < (heavy ? 26 : 16); i1 = (i1 + 1) | 0) {
                    var v1 = dir.$clone().scale( UnityEngine.Random.Range$1(200.0, 700.0) ).add( UnityEngine.Random.insideUnitCircle.$clone().scale( 380.0 ) ).add( new pc.Vec2( 0.0, 150.0 ) );
                    this.Spawn(at, v1, UnityEngine.Random.Range$1(0.35, 0.8), UnityEngine.Random.Range$1(8.0, 18.0), 4.0, b.bloodColor, new pc.Color( b.bloodColor.r * 0.6, b.bloodColor.g * 0.6, b.bloodColor.b * 0.6, 0.0 ), this.gravity * 0.7, 0.0, this.pixelSprite);
                }
                this.Spawn(at, pc.Vec2.ZERO.clone(), 0.25, 30.0, heavy ? 170.0 : 120.0, new pc.Color( b.bloodColor.r, b.bloodColor.g, b.bloodColor.b, 0.85 ), new pc.Color( b.bloodColor.r, b.bloodColor.g, b.bloodColor.b, 0.0 ), 0.0, UnityEngine.Random.Range$1(-90.0, 90.0), this.smokeSprite);
                for (var i2 = 0; i2 < (heavy ? 4 : 2); i2 = (i2 + 1) | 0) {
                    this.AddDecal(at.$clone().add( new pc.Vec2( dir.x * UnityEngine.Random.Range$1(20.0, 110.0), UnityEngine.Random.Range$1(-50.0, 50.0) ) ), b.bloodColor);
                }
            },
            /*MelonAd.PressToAimPLA.Damage end.*/

            /*MelonAd.PressToAimPLA.ToBone start.*/
            ToBone: function (p) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#ToBone", this ); }

                p.bone = true;
                var s = this.boneParts.getItem(p.kind);
                p.img.sprite = s;
                p.r.sizeDelta = s.rect.size.$clone().scale( this.pixelScale );
            },
            /*MelonAd.PressToAimPLA.ToBone end.*/

            /*MelonAd.PressToAimPLA.AddDecal start.*/
            AddDecal: function (at, c) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#AddDecal", this ); }

                var d;
                if (this.decals.Count < 26) {
                    d = this.NewRect("Decal", this.decalRoot).gameObject.AddComponent(UnityEngine.UI.Image);
                    d.sprite = this.circleSprite;
                    d.raycastTarget = false;
                    this.decals.add(d);
                } else {
                    d = this.decals.getItem(this.nextDecal);
                    this.nextDecal = (((this.nextDecal + 1) | 0)) % this.decals.Count;
                }
                var s = UnityEngine.Random.Range$1(12.0, 30.0);
                d.rectTransform.sizeDelta = new pc.Vec2( s, s * UnityEngine.Random.Range$1(0.8, 1.2) );
                d.rectTransform.localPosition = UnityEngine.Vector3.FromVector2(at.$clone());
                d.color = new pc.Color( c.r * 0.7, c.g * 0.7, c.b * 0.7, 0.7 );
            },
            /*MelonAd.PressToAimPLA.AddDecal end.*/

            /*MelonAd.PressToAimPLA.Sparks start.*/
            Sparks: function (at, normal) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Sparks", this ); }

                for (var i = 0; i < 9; i = (i + 1) | 0) {
                    var v = (normal.$clone().add( UnityEngine.Random.insideUnitCircle.$clone().scale( 0.9 ) )).clone().normalize().$clone().scale( UnityEngine.Random.Range$1(250.0, 600.0) );
                    this.Spawn(at, v, UnityEngine.Random.Range$1(0.18, 0.35), UnityEngine.Random.Range$1(8.0, 14.0), 3.0, new pc.Color( 1.0, 0.92, 0.5, 1.0 ), new pc.Color( 1.0, 0.5, 0.1, 0.0 ), this.gravity * 0.5, 0.0, this.pixelSprite);
                }
                this.Spawn(at, pc.Vec2.ZERO.clone(), 0.15, 40.0, 90.0, new pc.Color( 1.0, 1.0, 0.8, 0.9 ), new pc.Color( 1.0, 0.6, 0.2, 0.0 ), 0.0, 0.0, this.glowSprite);
                this.Spawn(at, new pc.Vec2( 0.0, 40.0 ), 0.6, 30.0, 80.0, new pc.Color( 0.75, 0.75, 0.75, 0.6 ), new pc.Color( 0.6, 0.6, 0.6, 0.0 ), -40.0, 0.0, this.smokeSprite);
            },
            /*MelonAd.PressToAimPLA.Sparks end.*/

            /*MelonAd.PressToAimPLA.Blast start.*/
            Blast: function (at) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Blast", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    mid,
                    p,
                    c0,
                    p1,
                    v,
                    q,
                    l,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.state = MelonAd.PressToAimPLA.State.Blast;
                                        this.HideTutorial();
                                        this.PlaySfx(this.explosionSfx, 1.0);
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.flash, null)) {
                                            MelonAd.PressToAimPLA.SetAlpha(this.flash, 1.0);
                                        }
                                        this.shake = 0.75;

                                        mid = (at.$clone().add( UnityEngine.Vector2.FromVector3(this.shooter.root.localPosition) )).scale( 0.5 ).add( new pc.Vec2( 0.0, 120.0 ) );
                                        // fireball: a few huge glows over both characters, then embers and smoke
                                        for (var i = 0; i < 26; i = (i + 1) | 0) {
                                            p = new pc.Vec2().lerp( at, mid, UnityEngine.Random.value ).add( UnityEngine.Random.insideUnitCircle.$clone().scale( 140.0 ) );
                                            c0 = pc.Color.lerp( new pc.Color( 1.0, 0.95, 0.55, 1.0 ), new pc.Color( 1.0, 0.45, 0.1, 1.0 ), UnityEngine.Random.value );
                                            this.Spawn(p, UnityEngine.Random.insideUnitCircle.$clone().scale( 300.0 ).add( new pc.Vec2( 0.0, 120.0 ) ), UnityEngine.Random.Range$1(0.55, 1.1), UnityEngine.Random.Range$1(120.0, 260.0), UnityEngine.Random.Range$1(420.0, 900.0), c0, new pc.Color( 0.6, 0.08, 0.04, 0.0 ), -150.0, UnityEngine.Random.Range$1(-60.0, 60.0), this.glowSprite);
                                        }
                                        for (var i1 = 0; i1 < 10; i1 = (i1 + 1) | 0) {
                                            p1 = new pc.Vec2().lerp( at, mid, UnityEngine.Random.value ).add( UnityEngine.Random.insideUnitCircle.$clone().scale( 200.0 ) );
                                            this.Spawn(p1, UnityEngine.Random.insideUnitCircle.$clone().scale( 200.0 ).add( new pc.Vec2( 0.0, 180.0 ) ), UnityEngine.Random.Range$1(1.2, 2.2), UnityEngine.Random.Range$1(140.0, 220.0), UnityEngine.Random.Range$1(380.0, 560.0), new pc.Color( 0.42, 0.36, 0.34, 0.55 ), new pc.Color( 0.4, 0.4, 0.4, 0.0 ), -60.0, UnityEngine.Random.Range$1(-40.0, 40.0), this.smokeSprite);
                                        }
                                        for (var i2 = 0; i2 < 40; i2 = (i2 + 1) | 0) {
                                            v = UnityEngine.Random.insideUnitCircle.clone().normalize().$clone().scale( UnityEngine.Random.Range$1(500.0, 1500.0) ).add( new pc.Vec2( 0.0, 400.0 ) );
                                            q = this.Spawn(at, v, UnityEngine.Random.Range$1(1.0, 2.0), UnityEngine.Random.Range$1(10.0, 20.0), 8.0, new pc.Color( 1.0, 0.75, 0.2, 1.0 ), new pc.Color( 0.4, 0.1, 0.05, 0.4 ), this.gravity, 0.0, this.pixelSprite);
                                            q.floor = true;
                                        }

                                        for (var i3 = 0; i3 < this.looses.Count; i3 = (i3 + 1) | 0) {
                                            l = this.looses.getItem(i3);
                                            if (UnityEngine.Component.op_Equality(l.r, null)) {
                                                continue;
                                            }
                                            l.resting = false;
                                            l.vel = this.Fling(UnityEngine.Vector2.FromVector3(l.r.localPosition.$clone()), at.$clone(), 0.8);
                                            l.spin = UnityEngine.Random.Range$1(-700.0, 700.0);
                                        }
                                        this.Gib(this.target, at);
                                        this.Gib(this.shooter, at);
                                        if (this.appleOnHead || this.appleCarried) {
                                            this.appleOnHead = false;
                                            this.appleCarried = false;
                                            this.apple.gameObject.SetActive(true);
                                            this.apple.localScale = new pc.Vec3( 1, 1, 1 );
                                            this.AddLoose(this.apple, this.Fling(UnityEngine.Vector2.FromVector3(this.apple.localPosition.$clone()), at.$clone(), 1.0), UnityEngine.Random.Range$1(-600.0, 600.0), 30.0);
                                        }
                                        for (var i4 = 0; i4 < this.shots.Count; i4 = (i4 + 1) | 0) {
                                            UnityEngine.MonoBehaviour.Destroy(this.shots.getItem(i4).r.gameObject);
                                        }
                                        this.shots.clear();

                                        this.locker.sprite = this.lockerBrokenSprite;
                                        this.ApplyLayout(true);

                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.3);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.PlaySfx(this.gutsSfx, 1.0);
                                        $enumerator.current = new UnityEngine.WaitForSeconds(UnityEngine.Mathf.Max(0.0, this.endcardDelay - 0.3));
                                        $step = 2;
                                        return true;
                                }
                                case 2: {
                                    this.ShowEndcard();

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
            /*MelonAd.PressToAimPLA.Blast end.*/

            /*MelonAd.PressToAimPLA.Fling start.*/
            Fling: function (pos, center, power) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Fling", this ); }

                var d = pos.$clone().sub( center );
                if (d.lengthSq() < 1.0) {
                    d = pc.Vec2.UP.clone();
                }
                d.normalize();
                return (d.$clone().scale( UnityEngine.Random.Range$1(700.0, 1300.0) ).add( new pc.Vec2( UnityEngine.Random.Range$1(-200.0, 200.0), UnityEngine.Random.Range$1(500.0, 1000.0) ) )).scale( power );
            },
            /*MelonAd.PressToAimPLA.Fling end.*/

            /*MelonAd.PressToAimPLA.Gib start.*/
            /**
             * Blow a body apart: most parts turn to bone, every part becomes a loose piece.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {MelonAd.PressToAimPLA.Body}    b         
             * @param   {UnityEngine.Vector2}           center
             * @return  {void}
             */
            Gib: function (b, center) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Gib", this ); }

                b.dead = true;
                var parts = new (System.Collections.Generic.List$1(MelonAd.PressToAimPLA.Part)).$ctor1(b.parts);
                for (var i = 0; i < parts.Count; i = (i + 1) | 0) {
                    var p = parts.getItem(i);
                    if (!p.bone && (UnityEngine.Random.value < 0.8 || p.kind === MelonAd.PressToAimPLA.PHead || p.kind === MelonAd.PressToAimPLA.PChest)) {
                        this.ToBone(p);
                    }
                    var pos = this.ToStage(p.r, pc.Vec3.ZERO.clone());
                    var rot = p.r.eulerAngles.z;
                    p.r.SetParent(this.propRoot, true);
                    p.r.localPosition = UnityEngine.Vector3.FromVector2(pos.$clone());
                    p.r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, rot );
                    var dist = pos.$clone().sub( center ).length();
                    var power = pc.math.lerp(1.2, 0.65, Math.max(0, Math.min(1, dist / 900.0)));
                    var limb = p.kind !== MelonAd.PressToAimPLA.PHead && p.kind !== MelonAd.PressToAimPLA.PChest && p.kind !== MelonAd.PressToAimPLA.PHip;
                    this.AddLoose$1(p.r, this.Fling(pos.$clone(), center.$clone(), power), UnityEngine.Random.Range$1(-900.0, 900.0), UnityEngine.Mathf.Min(p.r.sizeDelta.x, p.r.sizeDelta.y) * 0.5, limb ? 90.0 : 0.0);
                    for (var k = 0; k < 4; k = (k + 1) | 0) {
                        var v = UnityEngine.Random.insideUnitCircle.$clone().scale( 600.0 ).add( new pc.Vec2( 0.0, 400.0 ) );
                        var q = this.Spawn(pos, v, UnityEngine.Random.Range$1(1.5, 2.5), UnityEngine.Random.Range$1(10.0, 22.0), UnityEngine.Random.Range$1(10.0, 22.0), b.skinColor, b.skinColor, this.gravity, UnityEngine.Random.Range$1(-500.0, 500.0), this.pixelSprite);
                        q.floor = true;
                    }
                    this.AddDecal(pos.$clone().add( UnityEngine.Random.insideUnitCircle.$clone().scale( 60.0 ) ), b.bloodColor);
                }
                if (Bridge.referenceEquals(b, this.shooter) && this.held != null) {
                    this.DetachWeapon(this.held);
                    this.AddLoose(this.held.r, this.Fling(UnityEngine.Vector2.FromVector3(this.held.r.localPosition.$clone()), center.$clone(), 0.9), UnityEngine.Random.Range$1(-500.0, 500.0), 30.0);
                    this.held = null;
                }
                b.root.gameObject.SetActive(false);
            },
            /*MelonAd.PressToAimPLA.Gib end.*/

            /*MelonAd.PressToAimPLA.AddLoose start.*/
            AddLoose: function (r, vel, spin, radius) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#AddLoose", this ); }

                this.AddLoose$1(r, vel, spin, radius, 0.0);
            },
            /*MelonAd.PressToAimPLA.AddLoose end.*/

            /*MelonAd.PressToAimPLA.AddLoose$1 start.*/
            /**
             * flat: rotation (mod 180) at which the piece lies flat on the floor.
             *
             * @instance
             * @private
             * @this MelonAd.PressToAimPLA
             * @memberof MelonAd.PressToAimPLA
             * @param   {UnityEngine.RectTransform}    r         
             * @param   {UnityEngine.Vector2}          vel       
             * @param   {number}                       spin      
             * @param   {number}                       radius    
             * @param   {number}                       flat
             * @return  {void}
             */
            AddLoose$1: function (r, vel, spin, radius, flat) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#AddLoose$1", this ); }

                var l = new MelonAd.PressToAimPLA.Loose();
                l.flat = flat;
                l.r = r;
                l.vel = vel.$clone();
                l.spin = spin;
                l.radius = UnityEngine.Mathf.Max(6.0, radius);
                r.SetAsLastSibling();
                this.looses.add(l);
            },
            /*MelonAd.PressToAimPLA.AddLoose$1 end.*/

            /*MelonAd.PressToAimPLA.UpdateLooses start.*/
            UpdateLooses: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#UpdateLooses", this ); }

                var half = this.canvasSize.x * 0.5 - 20.0;
                for (var i = 0; i < this.looses.Count; i = (i + 1) | 0) {
                    var l = this.looses.getItem(i);
                    if (l.resting || UnityEngine.Component.op_Equality(l.r, null)) {
                        continue;
                    }
                    l.vel.y -= this.gravity * dt;
                    var p = UnityEngine.Vector2.FromVector3(l.r.localPosition).add( l.vel.$clone().scale( dt ) );
                    var rot = l.r.localEulerAngles.z + l.spin * dt;
                    if (p.y < this.ground + l.radius) {
                        p.y = this.ground + l.radius;
                        if (l.vel.y < -120.0) {
                            l.vel.y = -l.vel.y * 0.3;
                            l.vel.x *= 0.6;
                            l.spin *= 0.5;
                        } else {
                            l.vel.y = 0.0;
                            l.vel.x = UnityEngine.Mathf.MoveTowards(l.vel.x, 0.0, 2400.0 * dt);
                            l.spin = 0.0;
                            // tip over onto the nearest flat side
                            var rest = l.flat + Math.round((rot - l.flat) / 180.0) * 180.0;
                            rot = UnityEngine.Mathf.MoveTowards(rot, rest, 400.0 * dt);
                            if (Math.abs(l.vel.x) < 1.0 && Math.abs(rot - rest) < 0.5) {
                                l.resting = true;
                            }
                        }
                    }
                    if (p.x < -half || p.x > half) {
                        p.x = Math.max(-half, Math.min(p.x, half));
                        l.vel.x = -l.vel.x * 0.4;
                    }
                    l.r.localPosition = UnityEngine.Vector3.FromVector2(p.$clone());
                    l.r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, rot );
                }
            },
            /*MelonAd.PressToAimPLA.UpdateLooses end.*/

            /*MelonAd.PressToAimPLA.UpdateTutorial start.*/
            UpdateTutorial: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#UpdateTutorial", this ); }

                var want = this.state === MelonAd.PressToAimPLA.State.Ready && UnityEngine.Time.time - this.lastInputTime >= (this.firstAimDone ? 2.2 : 0.4);
                if (want && !this.tutorialVisible) {
                    this.tutorialVisible = true;
                    this.tutorialT = 0.0;
                    this.SetTutorialActive(true);
                } else if (!want && this.tutorialVisible) {
                    this.HideTutorial();
                }
                if (!this.tutorialVisible) {
                    return;
                }

                this.tutorialT += dt;
                var b = this.HandBase();
                // press, drag up, drag down, repeat
                var cycle = this.tutorialT % 2.4;
                var y = Math.sin(cycle / 2.4 * UnityEngine.Mathf.PI * 2.0) * 80.0;
                var press = cycle < 0.15 ? pc.math.lerp(1.0, 0.88, cycle / 0.15) : 0.88;
                this.hand.localPosition = b.$clone().add( new pc.Vec3( 0.0, y, 0.0 ) );
                this.hand.localScale = new pc.Vec3( press, press, 1.0 );
                if (UnityEngine.Component.op_Inequality(this.arrowUp, null)) {
                    this.arrowUp.localPosition = b.$clone().add( new pc.Vec3( -22.0, 175.0 + UnityEngine.Mathf.Max(0.0, y) * 0.25, 0.0 ) );
                }
                if (UnityEngine.Component.op_Inequality(this.arrowDown, null)) {
                    this.arrowDown.localPosition = b.$clone().add( new pc.Vec3( -22.0, -140.0 + UnityEngine.Mathf.Min(0.0, y) * 0.25, 0.0 ) );
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.hintText, null)) {
                    var s = 1.0 + 0.035 * Math.sin(UnityEngine.Time.time * 5.0);
                    this.hintText.rectTransform$1.localScale = new pc.Vec3( s, s, 1.0 );
                }
            },
            /*MelonAd.PressToAimPLA.UpdateTutorial end.*/

            /*MelonAd.PressToAimPLA.SetTutorialActive start.*/
            SetTutorialActive: function (on) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#SetTutorialActive", this ); }

                if (UnityEngine.Component.op_Inequality(this.hand, null)) {
                    this.hand.gameObject.SetActive(on);
                }
                if (UnityEngine.Component.op_Inequality(this.arrowUp, null)) {
                    this.arrowUp.gameObject.SetActive(on);
                }
                if (UnityEngine.Component.op_Inequality(this.arrowDown, null)) {
                    this.arrowDown.gameObject.SetActive(on);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.hintText, null)) {
                    this.hintText.gameObject.SetActive(on);
                }
            },
            /*MelonAd.PressToAimPLA.SetTutorialActive end.*/

            /*MelonAd.PressToAimPLA.HideTutorial start.*/
            HideTutorial: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#HideTutorial", this ); }

                this.tutorialVisible = false;
                this.SetTutorialActive(false);
            },
            /*MelonAd.PressToAimPLA.HideTutorial end.*/

            /*MelonAd.PressToAimPLA.RefreshHud start.*/
            RefreshHud: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#RefreshHud", this ); }

                for (var i = 0; i < this.hudIcons.Count; i = (i + 1) | 0) {
                    var img = this.hudIcons.getItem(i);
                    var used = i < this.ammoIndex;
                    img.color = used ? new pc.Color( 0.25, 0.25, 0.28, 0.55 ) : new pc.Color( 1, 1, 1, 1 );
                    var s = i === this.ammoIndex ? 1.15 : 1.0;
                    img.rectTransform.localScale = new pc.Vec3( s, s, 1.0 );
                }
            },
            /*MelonAd.PressToAimPLA.RefreshHud end.*/

            /*MelonAd.PressToAimPLA.ShowEndcard start.*/
            ShowEndcard: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#ShowEndcard", this ); }

                if (this.state === MelonAd.PressToAimPLA.State.End) {
                    return;
                }
                this.state = MelonAd.PressToAimPLA.State.End;
                this.HideTutorial();
                if (UnityEngine.Component.op_Inequality(this.hud, null)) {
                    this.hud.gameObject.SetActive(false);
                }
                if (UnityEngine.GameObject.op_Inequality(this.endcard, null)) {
                    this.endcard.SetActive(true);
                    this.endcard.transform.SetAsLastSibling();
                    this.StartCoroutine$1(this.PopIn(this.endcardButton));
                }
                MelonAd.LunaBridge.GameEnded();
            },
            /*MelonAd.PressToAimPLA.ShowEndcard end.*/

            /*MelonAd.PressToAimPLA.PopIn start.*/
            PopIn: function (r) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#PopIn", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    pulse,
                    t,
                    dur,
                    k,
                    s,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if (UnityEngine.Component.op_Equality(r, null)) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 2;
                                        continue;
                                }
                                case 1: {
                                    return false;
                                }
                                case 2: {
                                    pulse = r.GetComponent(MelonAd.PulseScale);
                                        if (UnityEngine.MonoBehaviour.op_Inequality(pulse, null)) {
                                            pulse.enabled = false;
                                        }
                                        t = 0.0;
                                        dur = 0.35;
                                    $step = 3;
                                    continue;
                                }
                                case 3: {
                                    if ( t < dur ) {
                                            $step = 4;
                                            continue;
                                        } 
                                        $step = 6;
                                        continue;
                                }
                                case 4: {
                                    t += UnityEngine.Time.unscaledDeltaTime;
                                        k = Math.max(0, Math.min(1, t / dur));
                                        s = k < 0.7 ? pc.math.lerp(0.0, 1.12, k / 0.7) : pc.math.lerp(1.12, 1.0, (k - 0.7) / 0.3);
                                        r.localScale = new pc.Vec3( s, s, 1.0 );
                                        $enumerator.current = null;
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    
                                        $step = 3;
                                        continue;
                                }
                                case 6: {
                                    r.localScale = new pc.Vec3( 1, 1, 1 );
                                        if (UnityEngine.MonoBehaviour.op_Inequality(pulse, null)) {
                                            pulse.enabled = true;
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
            /*MelonAd.PressToAimPLA.PopIn end.*/

            /*MelonAd.PressToAimPLA.NewParticle start.*/
            NewParticle: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#NewParticle", this ); }

                var $t;
                var p = new MelonAd.PressToAimPLA.Particle();
                var go = new UnityEngine.GameObject.$ctor4("fx", [UnityEngine.RectTransform, UnityEngine.UI.Image]);
                go.layer = 5;
                p.r = Bridge.cast(go.transform, UnityEngine.RectTransform);
                p.r.SetParent(this.fxRoot, false);
                p.r.anchorMin = ($t = new pc.Vec2( 0.5, 0.0 ), p.r.anchorMax = $t.$clone(), $t);
                p.img = go.GetComponent(UnityEngine.UI.Image);
                p.img.raycastTarget = false;
                go.SetActive(false);
                return p;
            },
            /*MelonAd.PressToAimPLA.NewParticle end.*/

            /*MelonAd.PressToAimPLA.Spawn start.*/
            Spawn: function (pos, vel, dur, s0, s1, c0, c1, grav, spin, sp) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#Spawn", this ); }

                var p = null;
                for (var i = 0; i < this.particles.Count; i = (i + 1) | 0) {
                    if (!this.particles.getItem(i).active) {
                        p = this.particles.getItem(i);
                        break;
                    }
                }
                if (p == null) {
                    p = this.NewParticle();
                    this.particles.add(p);
                }
                p.active = true;
                p.floor = false;
                p.t = 0.0;
                p.dur = dur;
                p.vel = vel.$clone();
                p.s0 = s0;
                p.s1 = s1;
                p.size = pc.Vec2.ZERO.clone();
                p.c0 = c0.$clone();
                p.c1 = c1.$clone();
                p.grav = grav;
                p.spin = spin;
                p.rot0 = UnityEngine.Random.Range$1(0.0, 360.0);
                p.drag = 1.2;
                p.img.sprite = sp;
                p.r.localPosition = UnityEngine.Vector3.FromVector2(pos.$clone());
                p.r.sizeDelta = new pc.Vec2( s0, s0 );
                p.r.localRotation = pc.Quat.IDENTITY.clone();
                p.img.color = c0.$clone();
                p.r.SetAsLastSibling();
                p.r.gameObject.SetActive(true);
                return p;
            },
            /*MelonAd.PressToAimPLA.Spawn end.*/

            /*MelonAd.PressToAimPLA.UpdateParticles start.*/
            UpdateParticles: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#UpdateParticles", this ); }

                for (var i = 0; i < this.particles.Count; i = (i + 1) | 0) {
                    var p = this.particles.getItem(i);
                    if (!p.active) {
                        continue;
                    }
                    p.t += dt;
                    var k = p.t / p.dur;
                    if (k >= 1.0) {
                        p.active = false;
                        p.r.gameObject.SetActive(false);
                        continue;
                    }
                    p.vel.y -= p.grav * dt;
                    if (!p.floor) {
                        p.vel = p.vel.$clone().scale( 1.0 - dt * p.drag );
                    }
                    var pos = UnityEngine.Vector2.FromVector3(p.r.localPosition).add( p.vel.$clone().scale( dt ) );
                    if (p.floor && pos.y < this.ground + 4.0) {
                        pos.y = this.ground + 4.0;
                        p.vel.y = Math.abs(p.vel.y) > 150.0 ? -p.vel.y * 0.3 : 0.0;
                        p.vel.x *= 0.5;
                        p.spin *= 0.4;
                    }
                    p.r.localPosition = UnityEngine.Vector3.FromVector2(pos.$clone());
                    if (p.size.x > 0.0) {
                        p.r.sizeDelta = p.size.$clone();
                    } else {
                        var s = pc.math.lerp(p.s0, p.s1, 1.0 - (1.0 - k) * (1.0 - k));
                        p.r.sizeDelta = new pc.Vec2( s, s );
                    }
                    p.r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, p.rot0 + p.spin * p.t );
                    // floor debris stays solid most of its life, then fades
                    p.img.color = p.floor ? new pc.Color( p.c0.r, p.c0.g, p.c0.b, Math.max(0, Math.min(1, (1.0 - k) * 4.0)) ) : pc.Color.lerp( p.c0, p.c1, k * k );
                }
            },
            /*MelonAd.PressToAimPLA.UpdateParticles end.*/

            /*MelonAd.PressToAimPLA.UpdateShake start.*/
            UpdateShake: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#UpdateShake", this ); }

                if (UnityEngine.Component.op_Equality(this.world, null)) {
                    return;
                }
                if (this.shake > 0.0) {
                    this.shake -= dt;
                    var a = UnityEngine.Mathf.Max(0.0, this.shake) * 70.0;
                    this.world.anchoredPosition = new pc.Vec2( UnityEngine.Random.Range$1(-a, a), UnityEngine.Random.Range$1(-a, a) );
                } else if (!pc.Vec2.equals( this.world.anchoredPosition, pc.Vec2.ZERO.clone() )) {
                    this.world.anchoredPosition = pc.Vec2.ZERO.clone();
                }
            },
            /*MelonAd.PressToAimPLA.UpdateShake end.*/

            /*MelonAd.PressToAimPLA.NewRect start.*/
            NewRect: function (name, parent) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#NewRect", this ); }

                var $t;
                var go = new UnityEngine.GameObject.$ctor3(name, UnityEngine.RectTransform);
                go.layer = 5;
                var r = Bridge.cast(go.transform, UnityEngine.RectTransform);
                r.SetParent(parent, false);
                r.anchorMin = ($t = new pc.Vec2( 0.5, 0.0 ), r.anchorMax = $t.$clone(), $t);
                r.sizeDelta = pc.Vec2.ZERO.clone();
                return r;
            },
            /*MelonAd.PressToAimPLA.NewRect end.*/

            /*MelonAd.PressToAimPLA.PlayRandom start.*/
            PlayRandom: function (clips, pitch) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#PlayRandom", this ); }

                if (clips == null || clips.Count === 0) {
                    return;
                }
                this.PlaySfx(clips.getItem(UnityEngine.Random.Range(0, clips.Count)), pitch);
            },
            /*MelonAd.PressToAimPLA.PlayRandom end.*/

            /*MelonAd.PressToAimPLA.PlaySfx start.*/
            PlaySfx: function (clip, pitch) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA#PlaySfx", this ); }

                if (clip == null || this.sfxSources.Count === 0) {
                    return;
                }
                var s = this.sfxSources.getItem(this.nextSfx);
                this.nextSfx = (((this.nextSfx + 1) | 0)) % this.sfxSources.Count;
                s.Stop();
                s.clip = clip;
                s.pitch = pitch;
                s.volume = this.sfxVolume;
                s.Play();
            },
            /*MelonAd.PressToAimPLA.PlaySfx end.*/


        },
        overloads: {
            "AddLoose(RectTransform, Vector2, float, float, float)": "AddLoose$1"
        }
    });
    /*MelonAd.PressToAimPLA end.*/

    /*MelonAd.PressToAimPLA+Body start.*/
    Bridge.define("MelonAd.PressToAimPLA.Body", {
        $kind: 1002,
        fields: {
            root: null,
            thighF: null,
            thighB: null,
            shinF: null,
            shinB: null,
            torso: null,
            headGroup: null,
            weaponSlot: null,
            armFront: null,
            armBack: null,
            elbowF: null,
            elbowB: null,
            handPoint: null,
            head: null,
            lean: 0,
            headTilt: 0,
            crouch: 0,
            ikF: false,
            ikB: false,
            handF: null,
            handB: null,
            armF: 0,
            armB: 0,
            elbowFree: 0,
            parts: null,
            skin: null,
            skinColor: null,
            bloodColor: null,
            faceLeft: false,
            kick: 0,
            kickVel: 0,
            idleT: 0,
            dead: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Body#init", this ); }

                this.handF = new UnityEngine.Vector2();
                this.handB = new UnityEngine.Vector2();
                this.skinColor = new UnityEngine.Color();
                this.bloodColor = new UnityEngine.Color();
                this.parts = new (System.Collections.Generic.List$1(MelonAd.PressToAimPLA.Part)).ctor();
            }
        }
    });
    /*MelonAd.PressToAimPLA+Body end.*/

    /*MelonAd.PressToAimPLA+Hit start.*/
    Bridge.define("MelonAd.PressToAimPLA.Hit", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Hit#getDefaultValue", this ); }
 return new MelonAd.PressToAimPLA.Hit(); }
            }
        },
        fields: {
            type: 0,
            dist: 0,
            point: null,
            part: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Hit#init", this ); }

                this.point = new UnityEngine.Vector2();
            },
            ctor: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Hit#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Hit#getHashCode", this ); }

                var h = Bridge.addHash([7629128, this.type, this.dist, this.point, this.part]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Hit#equals", this ); }

                if (!Bridge.is(o, MelonAd.PressToAimPLA.Hit)) {
                    return false;
                }
                return Bridge.equals(this.type, o.type) && Bridge.equals(this.dist, o.dist) && Bridge.equals(this.point, o.point) && Bridge.equals(this.part, o.part);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Hit#$clone", this ); }

                var s = to || new MelonAd.PressToAimPLA.Hit();
                s.type = this.type;
                s.dist = this.dist;
                s.point = this.point.$clone();
                s.part = this.part;
                return s;
            }
        }
    });
    /*MelonAd.PressToAimPLA+Hit end.*/

    /*MelonAd.PressToAimPLA+HitType start.*/
    Bridge.define("MelonAd.PressToAimPLA.HitType", {
        $kind: 1006,
        statics: {
            fields: {
                None: 0,
                Apple: 1,
                Part: 2,
                Post: 3,
                Floor: 4
            }
        }
    });
    /*MelonAd.PressToAimPLA+HitType end.*/

    /*MelonAd.PressToAimPLA+Hold start.*/
    Bridge.define("MelonAd.PressToAimPLA.Hold", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Hold#getDefaultValue", this ); }
 return new MelonAd.PressToAimPLA.Hold(); }
            }
        },
        fields: {
            grip: null,
            handF: null,
            handB: null,
            angle: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Hold#init", this ); }

                this.grip = new UnityEngine.Vector2();
                this.handF = new UnityEngine.Vector2();
                this.handB = new UnityEngine.Vector2();
            },
            ctor: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Hold#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Hold#getHashCode", this ); }

                var h = Bridge.addHash([1684827976, this.grip, this.handF, this.handB, this.angle]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Hold#equals", this ); }

                if (!Bridge.is(o, MelonAd.PressToAimPLA.Hold)) {
                    return false;
                }
                return Bridge.equals(this.grip, o.grip) && Bridge.equals(this.handF, o.handF) && Bridge.equals(this.handB, o.handB) && Bridge.equals(this.angle, o.angle);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Hold#$clone", this ); }

                var s = to || new MelonAd.PressToAimPLA.Hold();
                s.grip = this.grip.$clone();
                s.handF = this.handF.$clone();
                s.handB = this.handB.$clone();
                s.angle = this.angle;
                return s;
            }
        }
    });
    /*MelonAd.PressToAimPLA+Hold end.*/

    /*MelonAd.PressToAimPLA+Loose start.*/
    Bridge.define("MelonAd.PressToAimPLA.Loose", {
        $kind: 1002,
        fields: {
            r: null,
            vel: null,
            spin: 0,
            radius: 0,
            flat: 0,
            resting: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Loose#init", this ); }

                this.vel = new UnityEngine.Vector2();
            }
        }
    });
    /*MelonAd.PressToAimPLA+Loose end.*/

    /*MelonAd.PressToAimPLA+Part start.*/
    Bridge.define("MelonAd.PressToAimPLA.Part", {
        $kind: 1002,
        fields: {
            kind: 0,
            r: null,
            img: null,
            bone: false,
            back: false,
            body: null
        }
    });
    /*MelonAd.PressToAimPLA+Part end.*/

    /*MelonAd.PressToAimPLA+Particle start.*/
    Bridge.define("MelonAd.PressToAimPLA.Particle", {
        $kind: 1002,
        fields: {
            r: null,
            img: null,
            active: false,
            floor: false,
            vel: null,
            size: null,
            t: 0,
            dur: 0,
            s0: 0,
            s1: 0,
            grav: 0,
            spin: 0,
            rot0: 0,
            drag: 0,
            c0: null,
            c1: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Particle#init", this ); }

                this.vel = new UnityEngine.Vector2();
                this.size = new UnityEngine.Vector2();
                this.c0 = new UnityEngine.Color();
                this.c1 = new UnityEngine.Color();
            }
        }
    });
    /*MelonAd.PressToAimPLA+Particle end.*/

    /*MelonAd.PressToAimPLA+Shot start.*/
    Bridge.define("MelonAd.PressToAimPLA.Shot", {
        $kind: 1002,
        fields: {
            weapon: 0,
            r: null,
            pos: null,
            dir: null,
            speed: 0,
            traveled: 0,
            spin: 0,
            hit: null,
            passedApple: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Shot#init", this ); }

                this.pos = new UnityEngine.Vector2();
                this.dir = new UnityEngine.Vector2();
                this.hit = new MelonAd.PressToAimPLA.Hit();
            }
        }
    });
    /*MelonAd.PressToAimPLA+Shot end.*/

    /*MelonAd.PressToAimPLA+State start.*/
    Bridge.define("MelonAd.PressToAimPLA.State", {
        $kind: 1006,
        statics: {
            fields: {
                Ready: 0,
                Aiming: 1,
                Flying: 2,
                Busy: 3,
                Blast: 4,
                End: 5
            }
        }
    });
    /*MelonAd.PressToAimPLA+State end.*/

    /*MelonAd.PressToAimPLA+Weapon start.*/
    Bridge.define("MelonAd.PressToAimPLA.Weapon", {
        $kind: 1002,
        fields: {
            type: 0,
            r: null,
            img: null,
            size: null,
            grip: null,
            muzzle: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.PressToAimPLA.Weapon#init", this ); }

                this.size = new UnityEngine.Vector2();
                this.grip = new UnityEngine.Vector2();
                this.muzzle = new UnityEngine.Vector2();
            }
        }
    });
    /*MelonAd.PressToAimPLA+Weapon end.*/

    /*MelonAd.PulseScale start.*/
    /**
     * Gentle looping scale pulse (CTA buttons). Unscaled time so it keeps running after GameEnded.
     *
     * @public
     * @class MelonAd.PulseScale
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.PulseScale", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            amount: 0,
            speed: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.PulseScale#init", this ); }

                this.amount = 0.06;
                this.speed = 6.0;
            }
        },
        methods: {
            /*MelonAd.PulseScale.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.PulseScale#Update", this ); }

                var s = 1.0 + this.amount * Math.sin(UnityEngine.Time.unscaledTime * this.speed);
                this.transform.localScale = new pc.Vec3( s, s, 1.0 );
            },
            /*MelonAd.PulseScale.Update end.*/


        }
    });
    /*MelonAd.PulseScale end.*/

    /*MelonAd.Ragdoll start.*/
    /**
     * 14-part ragdoll (PROJECT.PRT.MAN in the original).
     Alive: per-step impulses keep it upright (head up 25, feet down 18).
     Deaths: acid/spike = skin dissolves to skeleton, fire = skin burns to charred, bullet = blood.
     The dissolve is ONE SpriteMask circle growing from the hit part (skin sprites are VisibleOutsideMask).
     *
     * @public
     * @class MelonAd.Ragdoll
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.Ragdoll", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            methods: {
                /*MelonAd.Ragdoll.IsGround:static start.*/
                IsGround: function (o) {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#IsGround", this ); }

                    if (UnityEngine.Component.op_Equality(o, null) || o.isTrigger) {
                        return false;
                    }
                    if (UnityEngine.MonoBehaviour.op_Inequality(o.GetComponent(MelonAd.Spike), null) || UnityEngine.MonoBehaviour.op_Inequality(o.GetComponent(MelonAd.Acid), null) || UnityEngine.MonoBehaviour.op_Inequality(o.GetComponent(MelonAd.MonsterPit), null)) {
                        return false;
                    }
                    if (UnityEngine.MonoBehaviour.op_Inequality(o.GetComponent(MelonAd.RagdollPart), null)) {
                        return false;
                    }
                    var orb = o.attachedRigidbody;
                    if (UnityEngine.Component.op_Inequality(orb, null) && orb.bodyType === UnityEngine.RigidbodyType2D.Dynamic) {
                        return false;
                    } // chair, loose props
                    return true;
                },
                /*MelonAd.Ragdoll.IsGround:static end.*/


            }
        },
        fields: {
            parts: null,
            head: null,
            leftFoot: null,
            rightFoot: null,
            hole: null,
            holeDiameter: 0,
            headLift: 0,
            footPull: 0,
            Dead: false,
            kisDead: false,
            exitStayTime: 0,
            exitTimer: 0,
            smokeTimer: 0,
            holeT: 0,
            exitContacts: 0,
            groundContacts: 0,
            blockMask: null,
            eaten: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#init", this ); }

                this.blockMask = new UnityEngine.LayerMask();
                this.holeDiameter = 1.28;
                this.headLift = 25.0;
                this.footPull = 18.0;
                this.exitStayTime = 0.5;
                this.holeT = -1.0;
                this.blockMask = UnityEngine.LayerMask.op_Implicit$1(128);
            }
        },
        methods: {
            /*MelonAd.Ragdoll.FixedUpdate start.*/
            FixedUpdate: function () {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#FixedUpdate", this ); }

                if (this.Dead) {
                    return;
                }
                this.head.rb.AddForce(new pc.Vec2( 0.0, this.headLift ), UnityEngine.ForceMode2D.Impulse);
                this.leftFoot.rb.AddForce(new pc.Vec2( 0.0, -this.footPull ), UnityEngine.ForceMode2D.Impulse);
                this.rightFoot.rb.AddForce(new pc.Vec2( 0.0, -this.footPull ), UnityEngine.ForceMode2D.Impulse);
            },
            /*MelonAd.Ragdoll.FixedUpdate end.*/

            /*MelonAd.Ragdoll.IsFoot start.*/
            IsFoot: function (p) {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#IsFoot", this ); }

                return UnityEngine.MonoBehaviour.op_Equality(p, this.leftFoot) || UnityEngine.MonoBehaviour.op_Equality(p, this.rightFoot);
            },
            /*MelonAd.Ragdoll.IsFoot end.*/

            /*MelonAd.Ragdoll.OnPartCollisionExit start.*/
            OnPartCollisionExit: function (p, c) {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#OnPartCollisionExit", this ); }

                if (this.IsFoot(p) && MelonAd.Ragdoll.IsGround(c.collider) && this.groundContacts > 0) {
                    this.groundContacts = (this.groundContacts - 1) | 0;
                }
            },
            /*MelonAd.Ragdoll.OnPartCollisionExit end.*/

            /*MelonAd.Ragdoll.Grounded start.*/
            Grounded: function () {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#Grounded", this ); }

                return this.groundContacts > 0;
            },
            /*MelonAd.Ragdoll.Grounded end.*/

            /*MelonAd.Ragdoll.InExit start.*/
            InExit: function () {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#InExit", this ); }

                return this.exitContacts > 0;
            },
            /*MelonAd.Ragdoll.InExit end.*/

            /*MelonAd.Ragdoll.OnPartTriggerExit start.*/
            OnPartTriggerExit: function (p, other) {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#OnPartTriggerExit", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(other.GetComponent(MelonAd.ExitZone), null) && this.exitContacts > 0) {
                    this.exitContacts = (this.exitContacts - 1) | 0;
                }
            },
            /*MelonAd.Ragdoll.OnPartTriggerExit end.*/

            /*MelonAd.Ragdoll.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#Update", this ); }

                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);
                // win only when alive, not dragged, standing on the ground and inside the exit zone
                var held = UnityEngine.MonoBehaviour.op_Inequality(MelonAd.GameManager.I, null) && MelonAd.GameManager.I.IsDragging;
                if (!this.Dead && !held && this.Grounded() && this.InExit()) {
                    this.exitTimer += dt;
                    if (this.exitTimer >= this.exitStayTime && UnityEngine.MonoBehaviour.op_Inequality(MelonAd.GameManager.I, null)) {
                        MelonAd.GameManager.I.OnExitReached();
                    }
                } else {
                    this.exitTimer = 0.0;
                }
                this.smokeTimer -= dt;
                if (this.holeT >= 0.0 && this.holeT < 1.0) {
                    this.holeT += dt / 1.5;
                    if (this.holeT > 1.0) {
                        this.holeT = 1.0;
                    }
                    var s = 13.8 * this.holeT / this.holeDiameter; // radius 690px at t=1
                    this.hole.transform.localScale = new pc.Vec3( s, s, 1.0 );
                }
            },
            /*MelonAd.Ragdoll.Update end.*/

            /*MelonAd.Ragdoll.OnPartCollision start.*/
            OnPartCollision: function (p, c) {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#OnPartCollision", this ); }

                var other = c.collider;
                if (UnityEngine.MonoBehaviour.op_Inequality(other.GetComponent(MelonAd.FlameParticle), null)) {
                    if (!this.Blocked(other, c, p)) {
                        this.Burn(p);
                    }
                } else if (UnityEngine.MonoBehaviour.op_Inequality(other.GetComponent(MelonAd.Spike), null)) {
                    this.Melt(p);
                } else if (this.IsFoot(p) && MelonAd.Ragdoll.IsGround(other)) {
                    this.groundContacts = (this.groundContacts + 1) | 0;
                } else if (UnityEngine.MonoBehaviour.op_Inequality(other.GetComponent(MelonAd.Bullet), null)) {
                    if (!this.Blocked(other, c, p)) {
                        this.Shot(p);
                    }
                }
            },
            /*MelonAd.Ragdoll.OnPartCollision end.*/

            /*MelonAd.Ragdoll.Blocked start.*/
            /**
             * True if a static pin / wall lies between the hazard centre and the contact point.
             That only happens when a dragged body part was pushed into (or through) a pin, so the hit is ignored.
             *
             * @instance
             * @private
             * @this MelonAd.Ragdoll
             * @memberof MelonAd.Ragdoll
             * @param   {UnityEngine.Collider2D}     hazard    
             * @param   {UnityEngine.Collision2D}    c         
             * @param   {MelonAd.RagdollPart}        p
             * @return  {boolean}
             */
            Blocked: function (hazard, c, p) {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#Blocked", this ); }

                var from = UnityEngine.Component.op_Inequality(hazard.attachedRigidbody, null) ? hazard.attachedRigidbody.position.$clone() : UnityEngine.Vector2.FromVector3(hazard.transform.position);
                var to = c.contactCount > 0 ? c.GetContact(0).point.$clone() : p.rb.position.$clone();
                var hits = UnityEngine.Physics2D.LinecastAll(from, to, UnityEngine.LayerMask.op_Implicit(this.blockMask.$clone()));
                for (var i = 0; i < hits.length; i = (i + 1) | 0) {
                    var h = hits[i].collider;
                    if (UnityEngine.Component.op_Equality(h, null) || UnityEngine.Component.op_Equality(h, hazard) || h.isTrigger) {
                        continue;
                    }
                    var rb = h.attachedRigidbody;
                    if (UnityEngine.Component.op_Inequality(rb, null) && rb.bodyType === UnityEngine.RigidbodyType2D.Dynamic) {
                        continue;
                    } // chair / spikes do not shield
                    return true;
                }
                return false;
            },
            /*MelonAd.Ragdoll.Blocked end.*/

            /*MelonAd.Ragdoll.OnPartTrigger start.*/
            OnPartTrigger: function (p, other) {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#OnPartTrigger", this ); }

                var pit = other.GetComponent(MelonAd.MonsterPit);
                if (UnityEngine.MonoBehaviour.op_Inequality(pit, null)) {
                    this.Eaten(p, pit);
                } else {
                    if (UnityEngine.MonoBehaviour.op_Inequality(other.GetComponent(MelonAd.Acid), null)) {
                        this.Melt(p);
                    } else {
                        if (UnityEngine.MonoBehaviour.op_Inequality(other.GetComponent(MelonAd.ExitZone), null)) {
                            this.exitContacts = (this.exitContacts + 1) | 0;
                        }
                    }
                }
            },
            /*MelonAd.Ragdoll.OnPartTrigger end.*/

            /*MelonAd.Ragdoll.Burn start.*/
            Burn: function (p) {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#Burn", this ); }

                MelonAd.AudioManager.I.PlayIfIdle(MelonAd.Sfx.Jar);
                if (this.smokeTimer < 0.0) {
                    this.smokeTimer = 0.5;
                    MelonAd.FxManager.I.BurnPuff(UnityEngine.Vector2.FromVector3(p.transform.position));
                    for (var i = 0; i < this.parts.length; i = (i + 1) | 0) {
                        MelonAd.FxManager.I.BurnPuff(UnityEngine.Vector2.FromVector3(this.parts[i].transform.position));
                    }
                }
                if (this.kisDead) {
                    return;
                }
                this.kisDead = true;
                if (!MelonAd.AudioManager.I.IsPlaying(MelonAd.Sfx.Ohog) && !this.Dead) {
                    MelonAd.AudioManager.I.Play(MelonAd.Sfx.Ohog);
                }
                this.Die();
                for (var i1 = 0; i1 < this.parts.length; i1 = (i1 + 1) | 0) {
                    this.parts[i1].ShowBurnt(true);
                    this.parts[i1].ShowSkeleton(false);
                }
                this.StartHole(p);
            },
            /*MelonAd.Ragdoll.Burn end.*/

            /*MelonAd.Ragdoll.Melt start.*/
            Melt: function (p) {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#Melt", this ); }

                if (this.kisDead) {
                    return;
                }
                this.kisDead = true;
                MelonAd.AudioManager.I.PlayIfIdle(MelonAd.Sfx.Doc);
                this.Die();
                for (var i = 0; i < this.parts.length; i = (i + 1) | 0) {
                    this.parts[i].ShowBurnt(false);
                    this.parts[i].ShowSkeleton(true);
                }
                this.StartHole(p);
            },
            /*MelonAd.Ragdoll.Melt end.*/

            /*MelonAd.Ragdoll.Eaten start.*/
            /**
             * Fell into the monster pit: the monsters eat the body (alive or already dead).
             *
             * @instance
             * @private
             * @this MelonAd.Ragdoll
             * @memberof MelonAd.Ragdoll
             * @param   {MelonAd.RagdollPart}    p      
             * @param   {MelonAd.MonsterPit}     pit
             * @return  {void}
             */
            Eaten: function (p, pit) {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#Eaten", this ); }

                if (this.eaten) {
                    return;
                }
                this.eaten = true;
                this.kisDead = true;
                MelonAd.AudioManager.I.PlayIfIdle(MelonAd.Sfx.Ohog);
                this.Die();
                pit.Eat(this, p);
            },
            /*MelonAd.Ragdoll.Eaten end.*/

            /*MelonAd.Ragdoll.Shot start.*/
            Shot: function (p) {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#Shot", this ); }

                if (!this.kisDead) {
                    MelonAd.FxManager.I.Blood(UnityEngine.Vector2.FromVector3(p.transform.position), 15);
                }
                if (!this.Dead) {
                    MelonAd.AudioManager.I.PlayIfIdle(MelonAd.Sfx.Hurt);
                    this.Die();
                }
            },
            /*MelonAd.Ragdoll.Shot end.*/

            /*MelonAd.Ragdoll.StartHole start.*/
            StartHole: function (p) {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#StartHole", this ); }

                this.hole.transform.SetParent(p.transform, false);
                this.hole.transform.localPosition = pc.Vec3.ZERO.clone();
                this.hole.transform.localScale = pc.Vec3.ZERO.clone();
                this.hole.gameObject.SetActive(true);
                this.holeT = 0.0;
            },
            /*MelonAd.Ragdoll.StartHole end.*/

            /*MelonAd.Ragdoll.Die start.*/
            Die: function () {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#Die", this ); }

                if (this.Dead) {
                    return;
                }
                this.Dead = true;
                if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.GameManager.I, null)) {
                    MelonAd.GameManager.I.OnManDied();
                }
            },
            /*MelonAd.Ragdoll.Die end.*/

            /*MelonAd.Ragdoll.ResetState start.*/
            ResetState: function () {
if ( TRACE ) { TRACE( "MelonAd.Ragdoll#ResetState", this ); }

                this.Dead = false;
                this.kisDead = false;
                this.eaten = false;
                this.exitContacts = 0;
                this.groundContacts = 0;
                this.exitTimer = 0.0;
                this.smokeTimer = 0.0;
                this.holeT = -1.0;
            },
            /*MelonAd.Ragdoll.ResetState end.*/


        }
    });
    /*MelonAd.Ragdoll end.*/

    /*MelonAd.RagdollPart start.*/
    /**
     * One body segment. Forwards contacts to the owning Ragdoll.
     *
     * @public
     * @class MelonAd.RagdollPart
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.RagdollPart", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            owner: null,
            rb: null,
            skin: null,
            skeleton: null,
            burnt: null,
            skinExtras: null,
            burntExtras: null
        },
        methods: {
            /*MelonAd.RagdollPart.ShowBurnt start.*/
            ShowBurnt: function (on) {
if ( TRACE ) { TRACE( "MelonAd.RagdollPart#ShowBurnt", this ); }

                if (UnityEngine.Component.op_Inequality(this.burnt, null)) {
                    this.burnt.enabled = on;
                }
                if (this.burntExtras != null) {
                    for (var i = 0; i < this.burntExtras.length; i = (i + 1) | 0) {
                        if (UnityEngine.Component.op_Inequality(this.burntExtras[i], null)) {
                            this.burntExtras[i].enabled = on;
                        }
                    }
                }
            },
            /*MelonAd.RagdollPart.ShowBurnt end.*/

            /*MelonAd.RagdollPart.ShowSkeleton start.*/
            ShowSkeleton: function (on) {
if ( TRACE ) { TRACE( "MelonAd.RagdollPart#ShowSkeleton", this ); }

                if (UnityEngine.Component.op_Inequality(this.skeleton, null)) {
                    this.skeleton.enabled = on;
                }
            },
            /*MelonAd.RagdollPart.ShowSkeleton end.*/

            /*MelonAd.RagdollPart.OnCollisionEnter2D start.*/
            OnCollisionEnter2D: function (c) {
if ( TRACE ) { TRACE( "MelonAd.RagdollPart#OnCollisionEnter2D", this ); }

                this.owner.OnPartCollision(this, c);
            },
            /*MelonAd.RagdollPart.OnCollisionEnter2D end.*/

            /*MelonAd.RagdollPart.OnCollisionExit2D start.*/
            OnCollisionExit2D: function (c) {
if ( TRACE ) { TRACE( "MelonAd.RagdollPart#OnCollisionExit2D", this ); }

                this.owner.OnPartCollisionExit(this, c);
            },
            /*MelonAd.RagdollPart.OnCollisionExit2D end.*/

            /*MelonAd.RagdollPart.OnTriggerEnter2D start.*/
            OnTriggerEnter2D: function (c) {
if ( TRACE ) { TRACE( "MelonAd.RagdollPart#OnTriggerEnter2D", this ); }

                this.owner.OnPartTrigger(this, c);
            },
            /*MelonAd.RagdollPart.OnTriggerEnter2D end.*/

            /*MelonAd.RagdollPart.OnTriggerExit2D start.*/
            OnTriggerExit2D: function (c) {
if ( TRACE ) { TRACE( "MelonAd.RagdollPart#OnTriggerExit2D", this ); }

                this.owner.OnPartTriggerExit(this, c);
            },
            /*MelonAd.RagdollPart.OnTriggerExit2D end.*/


        }
    });
    /*MelonAd.RagdollPart end.*/

    /*MelonAd.Rifle start.*/
    /**
     * Minigun (top right). Sweeps and fires every 50ms while the game runs; bullets are blocked by the right
     diagonal pin. When that pin is removed it keeps firing for 1.6s, then falls away.
     *
     * @public
     * @class MelonAd.Rifle
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.Rifle", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            bulletPrefab: null,
            bulletRoot: null,
            muzzle: null,
            poolSize: 0,
            width: 0,
            bulletSpeed: 0,
            pool: null,
            fireTimer: 0,
            burst: 0,
            tk: 0,
            flashT: 0,
            flashR: 0,
            canFire: false,
            falling: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.Rifle#init", this ); }

                this.poolSize = 24;
                this.width = 2.35;
                this.bulletSpeed = 40.0;
                this.fireTimer = 0.08;
                this.burst = -1.0;
                this.flashT = -1.0;
                this.canFire = true;
            }
        },
        methods: {
            /*MelonAd.Rifle.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MelonAd.Rifle#Start", this ); }

                this.pool = System.Array.init(this.poolSize, null, MelonAd.Bullet);
                for (var i = 0; i < this.poolSize; i = (i + 1) | 0) {
                    this.pool[i] = UnityEngine.Object.Instantiate(MelonAd.Bullet, this.bulletPrefab, this.bulletRoot);
                    this.pool[i].gameObject.SetActive(false);
                }
                if (UnityEngine.Component.op_Inequality(this.muzzle, null)) {
                    this.muzzle.enabled = false;
                }
            },
            /*MelonAd.Rifle.Start end.*/

            /*MelonAd.Rifle.OnPinRemoved start.*/
            OnPinRemoved: function () {
if ( TRACE ) { TRACE( "MelonAd.Rifle#OnPinRemoved", this ); }

                if (!this.canFire) {
                    return;
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.AudioManager.I, null)) {
                    MelonAd.AudioManager.I.Play(MelonAd.Sfx.Fire);
                }
                this.burst = UnityEngine.MonoBehaviour.op_Inequality(MelonAd.GameConfig.I, null) ? MelonAd.GameConfig.I.rifleBurstAfterPin : 1.6;
                this.tk = 0.0;
            },
            /*MelonAd.Rifle.OnPinRemoved end.*/

            /*MelonAd.Rifle.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.Rifle#Update", this ); }

                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);
                this.tk += dt;
                this.UpdateFlash(dt);
                if (!this.canFire || this.falling) {
                    return;
                }

                this.transform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, (1.1 + Math.abs(0.7 * Math.sin(this.tk))) * UnityEngine.Mathf.Rad2Deg );

                if (this.burst > 0.0) {
                    this.burst -= dt;
                    if (this.burst <= 0.0) {
                        if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.AudioManager.I, null)) {
                            MelonAd.AudioManager.I.Stop(MelonAd.Sfx.Fire);
                        }
                        this.canFire = false;
                        this.StartCoroutine$1(this.Fall());
                        return;
                    }
                }

                if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.GameManager.I, null) && MelonAd.GameManager.I.State === MelonAd.GameState.Run) {
                    this.fireTimer -= dt;
                }
                if (this.fireTimer <= 0.0) {
                    this.fireTimer = UnityEngine.MonoBehaviour.op_Inequality(MelonAd.GameConfig.I, null) ? MelonAd.GameConfig.I.rifleInterval : 0.05;
                    this.Shoot();
                }
            },
            /*MelonAd.Rifle.Update end.*/

            /*MelonAd.Rifle.Shoot start.*/
            Shoot: function () {
if ( TRACE ) { TRACE( "MelonAd.Rifle#Shoot", this ); }

                var a = this.transform.eulerAngles.z * UnityEngine.Mathf.Deg2Rad;
                var dir = new pc.Vec2( Math.cos(a), Math.sin(a) );
                var pos = UnityEngine.Vector2.FromVector3(this.transform.position).sub( dir.$clone().scale( (0.6 * this.width) ) );
                for (var i = 0; i < this.pool.length; i = (i + 1) | 0) {
                    if (this.pool[i].gameObject.activeSelf) {
                        continue;
                    }
                    this.pool[i].Launch(pos, dir.$clone().scale( -1 ).scale( this.bulletSpeed ));
                    break;
                }
                this.flashT = 0.0;
                this.flashR = 0.5 * UnityEngine.Random.value;
                if (UnityEngine.Component.op_Inequality(this.muzzle, null)) {
                    this.muzzle.enabled = true;
                }
            },
            /*MelonAd.Rifle.Shoot end.*/

            /*MelonAd.Rifle.UpdateFlash start.*/
            UpdateFlash: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.Rifle#UpdateFlash", this ); }

                if (this.flashT < 0.0 || UnityEngine.Component.op_Equality(this.muzzle, null)) {
                    return;
                }
                this.flashT += dt / 0.1;
                if (this.flashT >= 1.0) {
                    this.flashT = -1.0;
                    this.muzzle.enabled = false;
                    return;
                }
                var s = 0.3 + Math.sin(UnityEngine.Mathf.PI * this.flashT) * this.flashR;
                this.muzzle.transform.localScale = new pc.Vec3( s, s, 1.0 );
                var c = this.muzzle.color.$clone();
                c.a = 1.0 - this.flashT;
                this.muzzle.color = c.$clone();
            },
            /*MelonAd.Rifle.UpdateFlash end.*/

            /*MelonAd.Rifle.Fall start.*/
            Fall: function () {
if ( TRACE ) { TRACE( "MelonAd.Rifle#Fall", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    p0,
                    rot0,
                    t,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.falling = true;
                                        p0 = this.transform.position.$clone();
                                        rot0 = this.transform.eulerAngles.z;
                                        t = 0.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < 1.75 ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    t += UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);
                                        this.transform.position = p0.$clone().add( new pc.Vec3( t, -12.5 * t * t, 0.0 ) );
                                        this.transform.rotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, rot0 + 114.59156 * t );
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    this.gameObject.SetActive(false);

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
            /*MelonAd.Rifle.Fall end.*/

            /*MelonAd.Rifle.ResetState start.*/
            ResetState: function () {
if ( TRACE ) { TRACE( "MelonAd.Rifle#ResetState", this ); }

                this.StopAllCoroutines();
                this.fireTimer = 0.08;
                this.burst = -1.0;
                this.tk = 0.0;
                this.flashT = -1.0;
                this.canFire = true;
                this.falling = false;
                if (UnityEngine.Component.op_Inequality(this.muzzle, null)) {
                    this.muzzle.enabled = false;
                }
                if (this.pool != null) {
                    for (var i = 0; i < this.pool.length; i = (i + 1) | 0) {
                        this.pool[i].gameObject.SetActive(false);
                    }
                }
            },
            /*MelonAd.Rifle.ResetState end.*/


        }
    });
    /*MelonAd.Rifle end.*/

    /*MelonAd.Sfx start.*/
    Bridge.define("MelonAd.Sfx", {
        $kind: 6,
        statics: {
            fields: {
                Music: 0,
                Doc: 1,
                Door: 2,
                Fire: 3,
                Flame: 4,
                Hurt: 5,
                Jar: 6,
                Kis: 7,
                Ohog: 8,
                Complete: 9,
                Fail: 10,
                Thunder: 11,
                Rain: 12
            }
        }
    });
    /*MelonAd.Sfx end.*/

    /*MelonAd.Spike start.*/
    /**
     * Syringe spike. Kills the ragdoll on touch; shattered by bullets or by hitting another spike.
     *
     * @public
     * @class MelonAd.Spike
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.Spike", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            IsBroken: false
        },
        methods: {
            /*MelonAd.Spike.Break start.*/
            Break: function (shards) {
if ( TRACE ) { TRACE( "MelonAd.Spike#Break", this ); }

                if (this.IsBroken) {
                    return;
                }
                this.IsBroken = true;
                if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.FxManager.I, null)) {
                    MelonAd.FxManager.I.Debris(MelonAd.FxManager.I.spikeShard, UnityEngine.Vector2.FromVector3(this.transform.position), shards);
                }
                this.gameObject.SetActive(false);
            },
            /*MelonAd.Spike.Break end.*/

            /*MelonAd.Spike.OnCollisionEnter2D start.*/
            OnCollisionEnter2D: function (c) {
if ( TRACE ) { TRACE( "MelonAd.Spike#OnCollisionEnter2D", this ); }

                if (this.IsBroken) {
                    return;
                }
                var other = c.collider.GetComponent(MelonAd.Spike);
                if (UnityEngine.MonoBehaviour.op_Inequality(other, null) && !other.IsBroken) {
                    this.Break(5);
                    other.Break(5);
                }
            },
            /*MelonAd.Spike.OnCollisionEnter2D end.*/

            /*MelonAd.Spike.ResetState start.*/
            ResetState: function () {
if ( TRACE ) { TRACE( "MelonAd.Spike#ResetState", this ); }

                this.IsBroken = false;
            },
            /*MelonAd.Spike.ResetState end.*/


        }
    });
    /*MelonAd.Spike end.*/

    /*MelonAd.StormFx start.*/
    /**
     * Ambient storm (ported from the storm VFX package: RainEffect + LightningStrike + ScreenFx + StormPower).
     Rain = pooled sprites, lightning = sprite segments (no ParticleSystem / LineRenderer, Luna-safe),
     flash = full-screen UI Image. Purely visual: lightning strikes the far background and never hurts the man.
     All sizes are authored for an orthographic size of 5 and scaled to the current camera.
     *
     * @public
     * @class MelonAd.StormFx
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.StormFx", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                AuthoredOrtho: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#init", this ); }

                    this.AuthoredOrtho = 5.0;
                }
            },
            methods: {
                /*MelonAd.StormFx.Respawn:static start.*/
                Respawn: function (t, r, vel, spread) {
if ( TRACE ) { TRACE( "MelonAd.StormFx#Respawn", this ); }

                    // shifted right to compensate the wind blowing left
                    var drift = -vel.x / -vel.y * r.height;
                    var x = UnityEngine.Random.Range$1(r.xMin, r.xMax + drift);
                    var y = spread ? UnityEngine.Random.Range$1(r.yMin, r.yMax + r.height * 0.2) : r.yMax + UnityEngine.Random.Range$1(0.0, r.height * 0.1);
                    t.position = new pc.Vec3( x, y, 0.0 );
                },
                /*MelonAd.StormFx.Respawn:static end.*/


            }
        },
        fields: {
            cam: null,
            whiteSprite: null,
            flash: null,
            playOnStart: false,
            maxDrops: 0,
            rainVelocity: null,
            dropSize: null,
            rainColor: null,
            rainFadeIn: 0,
            rainSortingOrder: 0,
            strikeInterval: null,
            extraFlashChance: 0,
            coreColor: null,
            glowColor: null,
            coreWidth: 0,
            glowWidth: 0,
            mainSegments: 0,
            branchSegments: 0,
            branches: 0,
            jitter: 0,
            boltSortingOrder: 0,
            flashStrength: 0,
            groundRange: null,
            drops: null,
            intensity: 0,
            target: 0,
            pool: null,
            nextStrike: 0,
            running: false,
            audioCheck: 0,
            flashRoutine: null
        },
        props: {
            Scale: {
                get: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#Scale#get", this ); }

                    return UnityEngine.Component.op_Inequality(this.cam, null) ? this.cam.orthographicSize / MelonAd.StormFx.AuthoredOrtho : 1.0;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#init", this ); }

                this.rainVelocity = new UnityEngine.Vector2();
                this.dropSize = new UnityEngine.Vector2();
                this.rainColor = new UnityEngine.Color();
                this.strikeInterval = new UnityEngine.Vector2();
                this.coreColor = new UnityEngine.Color();
                this.glowColor = new UnityEngine.Color();
                this.groundRange = new UnityEngine.Vector2();
                this.playOnStart = true;
                this.maxDrops = 90;
                this.rainVelocity = new pc.Vec2( -3.0, -16.0 );
                this.dropSize = new pc.Vec2( 0.025, 0.45 );
                this.rainColor = new pc.Color( 0.75, 0.85, 1.0, 0.45 );
                this.rainFadeIn = 0.8;
                this.rainSortingOrder = 450;
                this.strikeInterval = new pc.Vec2( 2.5, 5.5 );
                this.extraFlashChance = 0.35;
                this.coreColor = new pc.Color( 1, 1, 1, 1 );
                this.glowColor = new pc.Color( 0.6, 0.8, 1.0, 0.35 );
                this.coreWidth = 0.035;
                this.glowWidth = 0.1;
                this.mainSegments = 18;
                this.branchSegments = 5;
                this.branches = 2;
                this.jitter = 0.22;
                this.boltSortingOrder = -50;
                this.flashStrength = 0.35;
                this.groundRange = new pc.Vec2( 0.08, 0.3 );
                this.pool = new (System.Collections.Generic.Queue$1(MelonAd.StormFx.Bolt)).ctor();
            }
        },
        methods: {
            /*MelonAd.StormFx.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#Awake", this ); }

                if (UnityEngine.Component.op_Equality(this.cam, null)) {
                    this.cam = UnityEngine.Camera.main;
                }
                this.SetFlash(0.0);
            },
            /*MelonAd.StormFx.Awake end.*/

            /*MelonAd.StormFx.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#Start", this ); }

                if (this.playOnStart) {
                    this.Begin();
                }
            },
            /*MelonAd.StormFx.Start end.*/

            /*MelonAd.StormFx.CamRect start.*/
            CamRect: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#CamRect", this ); }

                var h = this.cam.orthographicSize * 2.0;
                var w = h * this.cam.aspect;
                var p = this.cam.transform.position.$clone();
                return new UnityEngine.Rect.$ctor1(p.x - w * 0.5, p.y - h * 0.5, w, h);
            },
            /*MelonAd.StormFx.CamRect end.*/

            /*MelonAd.StormFx.Begin start.*/
            Begin: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#Begin", this ); }

                this.InitRain();
                this.target = 1.0;
                this.running = true;
                this.nextStrike = UnityEngine.Time.time + UnityEngine.Random.Range$1(0.8, 1.6);
                if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.AudioManager.I, null)) {
                    MelonAd.AudioManager.I.PlayIfIdle(MelonAd.Sfx.Rain);
                }
            },
            /*MelonAd.StormFx.Begin end.*/

            /*MelonAd.StormFx.Stop start.*/
            Stop: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#Stop", this ); }

                this.target = 0.0;
                this.running = false;
                if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.AudioManager.I, null)) {
                    MelonAd.AudioManager.I.Stop(MelonAd.Sfx.Rain);
                }
            },
            /*MelonAd.StormFx.Stop end.*/

            /*MelonAd.StormFx.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#Update", this ); }

                if (UnityEngine.Component.op_Equality(this.cam, null)) {
                    return;
                }
                this.UpdateRain();
                // keep the rain loop going (on web the first Play can be swallowed until the user taps)
                this.audioCheck -= UnityEngine.Time.deltaTime;
                if (this.running && this.audioCheck <= 0.0 && UnityEngine.MonoBehaviour.op_Inequality(MelonAd.AudioManager.I, null)) {
                    this.audioCheck = 0.5;
                    MelonAd.AudioManager.I.PlayIfIdle(MelonAd.Sfx.Rain);
                }
                if (this.running && UnityEngine.Time.time >= this.nextStrike) {
                    this.nextStrike = UnityEngine.Time.time + UnityEngine.Random.Range$1(this.strikeInterval.x, this.strikeInterval.y);
                    this.Strike();
                    if (UnityEngine.Random.value < this.extraFlashChance) {
                        this.StartCoroutine$1(this.LateFlash(UnityEngine.Random.Range$1(0.35, 0.7)));
                    }
                }
            },
            /*MelonAd.StormFx.Update end.*/

            /*MelonAd.StormFx.LateFlash start.*/
            LateFlash: function (delay) {
if ( TRACE ) { TRACE( "MelonAd.StormFx#LateFlash", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(delay);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.Flash(0.2);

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
            /*MelonAd.StormFx.LateFlash end.*/

            /*MelonAd.StormFx.InitRain start.*/
            InitRain: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#InitRain", this ); }

                if (this.drops != null || this.whiteSprite == null) {
                    return;
                }
                this.drops = System.Array.init(this.maxDrops, null, UnityEngine.SpriteRenderer);
                for (var i = 0; i < this.maxDrops; i = (i + 1) | 0) {
                    var sr = this.CreateSprite("Drop", this.transform, this.rainSortingOrder);
                    sr.color = this.rainColor.$clone();
                    sr.gameObject.SetActive(false);
                    this.drops[i] = sr;
                }
            },
            /*MelonAd.StormFx.InitRain end.*/

            /*MelonAd.StormFx.UpdateRain start.*/
            UpdateRain: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#UpdateRain", this ); }

                if (this.drops == null) {
                    return;
                }
                var dt = UnityEngine.Time.deltaTime;
                var speed = 1.0 / UnityEngine.Mathf.Max(0.01, this.rainFadeIn);
                this.intensity = UnityEngine.Mathf.MoveTowards(this.intensity, this.target, speed * dt);
                var wanted = Math.round(this.maxDrops * this.intensity);

                var k = this.Scale;
                var vel = this.rainVelocity.$clone().scale( k );
                var size = UnityEngine.Vector2.FromVector3(this.whiteSprite.bounds.halfExtents.$clone().scale( 2 ).$clone());
                var dropScale = new pc.Vec3( this.dropSize.x * k / size.x, this.dropSize.y * k / size.y, 1.0 );
                var rot = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, Math.atan2(vel.y, vel.x) * UnityEngine.Mathf.Rad2Deg + 90.0 );
                var r = this.CamRect();

                for (var i = 0; i < this.drops.length; i = (i + 1) | 0) {
                    var t = this.drops[i].transform;
                    if (!this.drops[i].gameObject.activeSelf) {
                        if (i >= wanted) {
                            continue;
                        }
                        MelonAd.StormFx.Respawn(t, r, vel, true);
                        this.drops[i].gameObject.SetActive(true);
                    }
                    t.localScale = dropScale.$clone();
                    t.rotation = rot.$clone();
                    t.position = t.position.$clone().add( UnityEngine.Vector3.FromVector2((vel.$clone().scale( dt ))) );
                    if (t.position.y < r.yMin) {
                        if (i < wanted) {
                            MelonAd.StormFx.Respawn(t, r, vel, false);
                        } else {
                            this.drops[i].gameObject.SetActive(false);
                        }
                    }
                }
            },
            /*MelonAd.StormFx.UpdateRain end.*/

            /*MelonAd.StormFx.Strike start.*/
            Strike: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#Strike", this ); }

                if (this.whiteSprite == null) {
                    return;
                }
                var r = this.CamRect();
                var ground = new pc.Vec2( UnityEngine.Random.Range$1(r.xMin + r.width * 0.1, r.xMax - r.width * 0.1), r.yMin + r.height * UnityEngine.Random.Range$1(this.groundRange.x, this.groundRange.y) );
                var bolt = this.pool.Count > 0 ? this.pool.Dequeue() : this.CreateBolt();
                this.Build(bolt, ground.$clone());
                this.Flash(this.flashStrength);
                if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.AudioManager.I, null)) {
                    MelonAd.AudioManager.I.PlayOverlap(MelonAd.Sfx.Thunder);
                }
                this.StartCoroutine$1(this.Play(bolt, ground));
            },
            /*MelonAd.StormFx.Strike end.*/

            /*MelonAd.StormFx.CreateBolt start.*/
            CreateBolt: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx#CreateBolt", this ); }

                var b = new MelonAd.StormFx.Bolt();
                b.root = new UnityEngine.GameObject.$ctor2("Bolt");
                b.root.transform.SetParent(this.transform, false);
                var total = (this.mainSegments + Bridge.Int.mul(this.branchSegments, this.branches)) | 0;
                for (var i = 0; i < total; i = (i + 1) | 0) {
                    b.glows.add(this.CreateSprite("Glow", b.root.transform, this.boltSortingOrder));
                    b.cores.add(this.CreateSprite("Core", b.root.transform, ((this.boltSortingOrder + 1) | 0)));
                }
                return b;
            },
            /*MelonAd.StormFx.CreateBolt end.*/

            /*MelonAd.StormFx.Build start.*/
            Build: function (bolt, ground) {
if ( TRACE ) { TRACE( "MelonAd.StormFx#Build", this ); }

                var k = this.Scale;
                var r = this.CamRect();
                var start = new pc.Vec2( ground.x + UnityEngine.Random.Range$1(-0.4, 0.4) * k, r.yMax + 0.5 * k );
                var points = new (System.Collections.Generic.List$1(UnityEngine.Vector2)).ctor();
                for (var i = 0; i <= this.mainSegments; i = (i + 1) | 0) {
                    var t = i / this.mainSegments;
                    var p = new pc.Vec2().lerp( start, ground, t );
                    if (i > 0 && i < this.mainSegments) {
                        p.x += UnityEngine.Random.Range$1(-this.jitter, this.jitter) * k;
                    }
                    points.add(p.$clone());
                }

                bolt.used = 0;
                for (var i1 = 0; i1 < this.mainSegments; i1 = (i1 + 1) | 0) {
                    this.SetSegment(bolt, points.getItem(i1), points.getItem(((i1 + 1) | 0)), k, 1.0);
                }

                var len = (start.y - ground.y) / this.mainSegments;
                for (var b = 0; b < this.branches; b = (b + 1) | 0) {
                    var from = UnityEngine.Random.Range(2, ((this.mainSegments - 2) | 0));
                    var p1 = points.getItem(from).$clone();
                    var dir = UnityEngine.Random.value < 0.5 ? -1.0 : 1.0;
                    for (var i2 = 0; i2 < this.branchSegments; i2 = (i2 + 1) | 0) {
                        var next = p1.$clone().add( new pc.Vec2( dir * UnityEngine.Random.Range$1(0.2, 0.5) * k, -len * UnityEngine.Random.Range$1(0.6, 1.0) ) );
                        next.y = UnityEngine.Mathf.Max(next.y, ground.y);
                        this.SetSegment(bolt, p1, next, k, 0.5);
                        p1 = next.$clone();
                    }
                }

                for (var i3 = bolt.used; i3 < bolt.cores.Count; i3 = (i3 + 1) | 0) {
                    bolt.cores.getItem(i3).enabled = false;
                    bolt.glows.getItem(i3).enabled = false;
                }
                bolt.root.SetActive(true);
            },
            /*MelonAd.StormFx.Build end.*/

            /*MelonAd.StormFx.SetSegment start.*/
            SetSegment: function (bolt, a, b, k, widthMul) {
if ( TRACE ) { TRACE( "MelonAd.StormFx#SetSegment", this ); }

                var i = Bridge.identity(bolt.used, ((bolt.used = (bolt.used + 1) | 0)));
                this.Place(bolt.glows.getItem(i), a, b, this.glowWidth * k * widthMul, this.glowColor);
                this.Place(bolt.cores.getItem(i), a, b, this.coreWidth * k * widthMul, this.coreColor);
            },
            /*MelonAd.StormFx.SetSegment end.*/

            /*MelonAd.StormFx.Place start.*/
            Place: function (sr, a, b, width, color) {
if ( TRACE ) { TRACE( "MelonAd.StormFx#Place", this ); }

                var d = b.$clone().sub( a );
                var size = UnityEngine.Vector2.FromVector3(this.whiteSprite.bounds.halfExtents.$clone().scale( 2 ).$clone());
                sr.enabled = true;
                sr.color = color.$clone();
                sr.transform.position = UnityEngine.Vector3.FromVector2((a.$clone().add( b )).scale( 0.5 ));
                sr.transform.rotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, Math.atan2(d.y, d.x) * UnityEngine.Mathf.Rad2Deg );
                sr.transform.localScale = new pc.Vec3( (d.length() + width * 0.5) / size.x, width / size.y, 1.0 );
            },
            /*MelonAd.StormFx.Place end.*/

            /*MelonAd.StormFx.Play start.*/
            Play: function (bolt, ground) {
if ( TRACE ) { TRACE( "MelonAd.StormFx#Play", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    t,
                    fade,
                    a,
                    c,
                    g,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    // flicker: on, off, re-strike with a new shape, then fade
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.06);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    bolt.root.SetActive(false);
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.05);
                                        $step = 2;
                                        return true;
                                }
                                case 2: {
                                    this.Build(bolt, ground.$clone());
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.08);
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    t = 0.0;
                                        fade = 0.2;
                                    $step = 4;
                                    continue;
                                }
                                case 4: {
                                    if ( t < fade ) {
                                            $step = 5;
                                            continue;
                                        } 
                                        $step = 7;
                                        continue;
                                }
                                case 5: {
                                    t += UnityEngine.Time.deltaTime;
                                        a = 1.0 - t / fade;
                                        for (var i = 0; i < bolt.used; i = (i + 1) | 0) {
                                            c = this.coreColor.$clone();
                                            c.a *= a;
                                            bolt.cores.getItem(i).color = c.$clone();
                                            g = this.glowColor.$clone();
                                            g.a *= a;
                                            bolt.glows.getItem(i).color = g.$clone();
                                        }
                                        $enumerator.current = null;
                                        $step = 6;
                                        return true;
                                }
                                case 6: {
                                    
                                        $step = 4;
                                        continue;
                                }
                                case 7: {
                                    bolt.root.SetActive(false);
                                        this.pool.Enqueue(bolt);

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
            /*MelonAd.StormFx.Play end.*/

            /*MelonAd.StormFx.Flash start.*/
            Flash: function (strength) {
if ( TRACE ) { TRACE( "MelonAd.StormFx#Flash", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.flash, null)) {
                    return;
                }
                if (this.flashRoutine != null) {
                    this.StopCoroutine$2(this.flashRoutine);
                }
                this.flashRoutine = this.StartCoroutine$1(this.FlashRoutine(strength));
            },
            /*MelonAd.StormFx.Flash end.*/

            /*MelonAd.StormFx.FlashRoutine start.*/
            FlashRoutine: function (strength) {
if ( TRACE ) { TRACE( "MelonAd.StormFx#FlashRoutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    from,
                    t,
                    dur,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.SetFlash(strength);
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.05);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.SetFlash(0.0);
                                        $enumerator.current = new UnityEngine.WaitForSeconds(0.05);
                                        $step = 2;
                                        return true;
                                }
                                case 2: {
                                    this.SetFlash(strength * 0.7);
                                        from = strength * 0.7;
                                        t = 0.0;
                                        dur = 0.25;
                                    $step = 3;
                                    continue;
                                }
                                case 3: {
                                    if ( t < dur ) {
                                            $step = 4;
                                            continue;
                                        } 
                                        $step = 6;
                                        continue;
                                }
                                case 4: {
                                    t += UnityEngine.Time.deltaTime;
                                        this.SetFlash(pc.math.lerp(from, 0.0, t / dur));
                                        $enumerator.current = null;
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    
                                        $step = 3;
                                        continue;
                                }
                                case 6: {
                                    this.SetFlash(0.0);
                                        this.flashRoutine = null;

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
            /*MelonAd.StormFx.FlashRoutine end.*/

            /*MelonAd.StormFx.SetFlash start.*/
            SetFlash: function (a) {
if ( TRACE ) { TRACE( "MelonAd.StormFx#SetFlash", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.flash, null)) {
                    return;
                }
                var c = this.flash.color.$clone();
                c.a = a;
                this.flash.color = c.$clone();
                this.flash.enabled = a > 0.001;
            },
            /*MelonAd.StormFx.SetFlash end.*/

            /*MelonAd.StormFx.CreateSprite start.*/
            CreateSprite: function (name, parent, order) {
if ( TRACE ) { TRACE( "MelonAd.StormFx#CreateSprite", this ); }

                var go = new UnityEngine.GameObject.$ctor2(name);
                go.transform.SetParent(parent, false);
                var sr = go.AddComponent(UnityEngine.SpriteRenderer);
                sr.sprite = this.whiteSprite;
                sr.sortingOrder = order;
                return sr;
            },
            /*MelonAd.StormFx.CreateSprite end.*/


        }
    });
    /*MelonAd.StormFx end.*/

    /*MelonAd.StormFx+Bolt start.*/
    Bridge.define("MelonAd.StormFx.Bolt", {
        $kind: 1002,
        fields: {
            root: null,
            cores: null,
            glows: null,
            used: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.StormFx.Bolt#init", this ); }

                this.cores = new (System.Collections.Generic.List$1(UnityEngine.SpriteRenderer)).ctor();
                this.glows = new (System.Collections.Generic.List$1(UnityEngine.SpriteRenderer)).ctor();
            }
        }
    });
    /*MelonAd.StormFx+Bolt end.*/

    /*MelonAd.UIController start.*/
    /**
     * Drives the hint (bobbing head), the FAIL popup and the WIN popup.
     All layout lives on the Canvas in the scene and is freely editable:
     animations are applied RELATIVE to the position / scale / rotation you set in the editor.
     FailRoot / WinRoot can be left active while editing; they are hidden automatically at start.
     *
     * @public
     * @class MelonAd.UIController
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.UIController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            methods: {
                /*MelonAd.UIController.Wiggle:static start.*/
                Wiggle: function (t) {
if ( TRACE ) { TRACE( "MelonAd.UIController#Wiggle", this ); }

                    return -Math.sin(6.0 * t * UnityEngine.Mathf.PI) * Math.sin(t * UnityEngine.Mathf.PI) / 7.0 * UnityEngine.Mathf.Rad2Deg;
                },
                /*MelonAd.UIController.Wiggle:static end.*/


            }
        },
        fields: {
            hint: null,
            head: null,
            failRoot: null,
            panel: null,
            panelGroup: null,
            button: null,
            finger: null,
            retryButton: null,
            winRoot: null,
            winPanel: null,
            winPanelGroup: null,
            winButton: null,
            winFinger: null,
            nextButton: null,
            introRoot: null,
            introCard: null,
            introGroup: null,
            introDuration: 0,
            introFade: 0,
            slideDistance: 0,
            slideDuration: 0,
            pulseDuration: 0,
            wiggleDuration: 0,
            fail: null,
            win: null,
            introScale0: null,
            introT: 0,
            introOutT: 0,
            headScale0: null,
            headRot0: null,
            headT: 0,
            headPhase: 0
        },
        props: {
            /**
             * True while the intro panel is on screen (gameplay input is ignored).
             *
             * @instance
             * @public
             * @readonly
             * @memberof MelonAd.UIController
             * @function IntroActive
             * @type boolean
             */
            IntroActive: {
                get: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController#IntroActive#get", this ); }

                    return UnityEngine.GameObject.op_Inequality(this.introRoot, null) && this.introRoot.activeSelf && this.introOutT < 0.0;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController#init", this ); }

                this.introScale0 = new UnityEngine.Vector3();
                this.headScale0 = new UnityEngine.Vector3();
                this.headRot0 = new UnityEngine.Quaternion();
                this.introDuration = 2.5;
                this.introFade = 0.3;
                this.slideDistance = 1000.0;
                this.slideDuration = 0.25;
                this.pulseDuration = 3.0;
                this.wiggleDuration = 1.2;
                this.introT = -1.0;
                this.introOutT = -1.0;
            }
        },
        methods: {
            /*MelonAd.UIController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController#Awake", this ); }

                var $t;
                if (UnityEngine.Component.op_Inequality(this.head, null)) {
                    this.headScale0 = this.head.localScale.$clone();
                    this.headRot0 = this.head.localRotation.$clone();
                }
                this.fail = ($t = new MelonAd.UIController.Popup(), $t.root = this.failRoot, $t.panel = this.panel, $t.group = this.panelGroup, $t.button = this.button, $t.finger = this.finger, $t);
                this.win = ($t = new MelonAd.UIController.Popup(), $t.root = this.winRoot, $t.panel = this.winPanel, $t.group = this.winPanelGroup, $t.button = this.winButton, $t.finger = this.winFinger, $t);
                this.fail.Init();
                this.win.Init();
                if (UnityEngine.MonoBehaviour.op_Inequality(this.retryButton, null)) {
                    this.retryButton.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnRetryClicked));
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.nextButton, null)) {
                    this.nextButton.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnNextClicked));
                }
                if (UnityEngine.GameObject.op_Inequality(this.introRoot, null)) {
                    if (UnityEngine.Component.op_Inequality(this.introCard, null)) {
                        this.introScale0 = this.introCard.localScale.$clone();
                    }
                    this.introRoot.SetActive(true);
                    this.introT = 0.0;
                    this.introOutT = -1.0;
                    this.ApplyIntro();
                }
            },
            /*MelonAd.UIController.Awake end.*/

            /*MelonAd.UIController.DismissIntro start.*/
            /**
             * Starts the intro fade-out (called on the first tap).
             *
             * @instance
             * @public
             * @this MelonAd.UIController
             * @memberof MelonAd.UIController
             * @return  {void}
             */
            DismissIntro: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController#DismissIntro", this ); }

                if (UnityEngine.GameObject.op_Equality(this.introRoot, null) || !this.introRoot.activeSelf || this.introOutT >= 0.0) {
                    return;
                }
                this.introOutT = 0.0;
            },
            /*MelonAd.UIController.DismissIntro end.*/

            /*MelonAd.UIController.TickIntro start.*/
            TickIntro: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.UIController#TickIntro", this ); }

                if (UnityEngine.GameObject.op_Equality(this.introRoot, null) || !this.introRoot.activeSelf) {
                    return;
                }
                this.introT += dt;
                if (this.introOutT < 0.0 && this.introT >= this.introDuration) {
                    this.introOutT = 0.0;
                }
                if (this.introOutT >= 0.0) {
                    this.introOutT += dt / UnityEngine.Mathf.Max(0.01, this.introFade);
                    if (this.introOutT >= 1.0) {
                        this.introRoot.SetActive(false);
                        return;
                    }
                }
                this.ApplyIntro();
            },
            /*MelonAd.UIController.TickIntro end.*/

            /*MelonAd.UIController.ApplyIntro start.*/
            ApplyIntro: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController#ApplyIntro", this ); }

                // pop in (overshoot) + gentle breathing, then fade/shrink out
                var k = Math.max(0, Math.min(1, this.introT / 0.35));
                var pop = k < 1.0 ? k + 0.5 * Math.sin(UnityEngine.Mathf.PI * k) : 1.0 + 0.03 * Math.sin((this.introT - 0.35) * 4.0);
                var a = 1.0;
                if (this.introOutT >= 0.0) {
                    a = 1.0 - this.introOutT;
                    pop *= 1.0 - 0.2 * this.introOutT;
                }
                if (UnityEngine.Component.op_Inequality(this.introCard, null)) {
                    this.introCard.localScale = this.introScale0.$clone().clone().scale( pop );
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.introGroup, null)) {
                    this.introGroup.alpha = a;
                }
            },
            /*MelonAd.UIController.ApplyIntro end.*/

            /*MelonAd.UIController.OnRetryClicked start.*/
            OnRetryClicked: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController#OnRetryClicked", this ); }

                if (this.fail.t < 1.0) {
                    return;
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(MelonAd.GameManager.I, null)) {
                    MelonAd.GameManager.I.OnFailButton();
                }
            },
            /*MelonAd.UIController.OnRetryClicked end.*/

            /*MelonAd.UIController.OnNextClicked start.*/
            OnNextClicked: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController#OnNextClicked", this ); }

                MelonAd.LunaBridge.GameEnded();
                MelonAd.LunaBridge.InstallFullGame();
            },
            /*MelonAd.UIController.OnNextClicked end.*/

            /*MelonAd.UIController.ShowHint start.*/
            ShowHint: function (visible) {
if ( TRACE ) { TRACE( "MelonAd.UIController#ShowHint", this ); }

                if (UnityEngine.GameObject.op_Equality(this.hint, null) || this.hint.activeSelf === visible) {
                    return;
                }
                this.hint.SetActive(visible);
                this.headT = 0.0;
                this.headPhase = 0;
                if (UnityEngine.Component.op_Equality(this.head, null)) {
                    return;
                }
                this.head.localScale = this.headScale0.$clone();
                this.head.localRotation = this.headRot0.$clone();
            },
            /*MelonAd.UIController.ShowHint end.*/

            /*MelonAd.UIController.ShowFail start.*/
            ShowFail: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController#ShowFail", this ); }

                this.fail.Show(this);
            },
            /*MelonAd.UIController.ShowFail end.*/

            /*MelonAd.UIController.HideFail start.*/
            HideFail: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController#HideFail", this ); }

                this.fail.Hide();
            },
            /*MelonAd.UIController.HideFail end.*/

            /*MelonAd.UIController.ShowWin start.*/
            ShowWin: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController#ShowWin", this ); }

                this.win.Show(this);
            },
            /*MelonAd.UIController.ShowWin end.*/

            /*MelonAd.UIController.HideWin start.*/
            HideWin: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController#HideWin", this ); }

                this.win.Hide();
            },
            /*MelonAd.UIController.HideWin end.*/

            /*MelonAd.UIController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController#Update", this ); }

                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);
                this.TickIntro(dt);
                if (UnityEngine.GameObject.op_Inequality(this.hint, null) && this.hint.activeSelf && UnityEngine.Component.op_Inequality(this.head, null)) {
                    this.AnimateHead(dt);
                }
                this.fail.Tick(this, dt);
                this.win.Tick(this, dt);
            },
            /*MelonAd.UIController.Update end.*/

            /*MelonAd.UIController.AnimateHead start.*/
            AnimateHead: function (dt) {
if ( TRACE ) { TRACE( "MelonAd.UIController#AnimateHead", this ); }

                var dur = this.headPhase === 0 ? this.pulseDuration : this.wiggleDuration;
                this.headT += dt / dur;
                if (this.headT >= 1.0) {
                    this.headT = 0.0;
                    this.headPhase = (1 - this.headPhase) | 0;
                    this.head.localScale = this.headScale0.$clone();
                    this.head.localRotation = this.headRot0.$clone();
                }
                if (this.headPhase === 0) {
                    this.head.localScale = this.headScale0.$clone().clone().scale( (1.0 + Math.sin(9.424778 * this.headT) / 20.0) );
                } else {
                    this.head.localRotation = this.headRot0.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, MelonAd.UIController.Wiggle(this.headT) ) );
                }
            },
            /*MelonAd.UIController.AnimateHead end.*/


        }
    });
    /*MelonAd.UIController end.*/

    /*MelonAd.UIController+Popup start.*/
    /**
     * Slide-in panel + pulsing / wiggling button with a tapping finger.
     *
     * @private
     * @class MelonAd.UIController.Popup
     */
    Bridge.define("MelonAd.UIController.Popup", {
        $kind: 1002,
        fields: {
            root: null,
            panel: null,
            button: null,
            finger: null,
            group: null,
            panelPos0: null,
            buttonScale0: null,
            fingerScale0: null,
            buttonRot0: null,
            t: 0,
            btnT: 0,
            btnPhase: 0
        },
        props: {
            Valid: {
                get: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController.Popup#Valid#get", this ); }

                    return UnityEngine.GameObject.op_Inequality(this.root, null) && UnityEngine.Component.op_Inequality(this.panel, null);
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController.Popup#init", this ); }

                this.panelPos0 = new UnityEngine.Vector2();
                this.buttonScale0 = new UnityEngine.Vector3();
                this.fingerScale0 = new UnityEngine.Vector3();
                this.buttonRot0 = new UnityEngine.Quaternion();
                this.t = -1.0;
            }
        },
        methods: {
            /*MelonAd.UIController+Popup.Init start.*/
            Init: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController.Popup#Init", this ); }

                if (!this.Valid) {
                    return;
                }
                this.panelPos0 = this.panel.anchoredPosition.$clone();
                if (UnityEngine.Component.op_Inequality(this.button, null)) {
                    this.buttonScale0 = this.button.localScale.$clone();
                    this.buttonRot0 = this.button.localRotation.$clone();
                }
                if (UnityEngine.Component.op_Inequality(this.finger, null)) {
                    this.fingerScale0 = this.finger.localScale.$clone();
                }
                this.root.SetActive(false);
            },
            /*MelonAd.UIController+Popup.Init end.*/

            /*MelonAd.UIController+Popup.Show start.*/
            Show: function (ui) {
if ( TRACE ) { TRACE( "MelonAd.UIController.Popup#Show", this ); }

                if (!this.Valid) {
                    return;
                }
                this.root.SetActive(true);
                this.t = 0.0;
                this.btnT = 0.0;
                this.btnPhase = 0;
                if (UnityEngine.Component.op_Inequality(this.finger, null)) {
                    this.finger.gameObject.SetActive(false);
                }
                if (UnityEngine.Component.op_Inequality(this.button, null)) {
                    this.button.localScale = this.buttonScale0.$clone();
                    this.button.localRotation = this.buttonRot0.$clone();
                }
                this.Apply(ui, 0.0);
            },
            /*MelonAd.UIController+Popup.Show end.*/

            /*MelonAd.UIController+Popup.Hide start.*/
            Hide: function () {
if ( TRACE ) { TRACE( "MelonAd.UIController.Popup#Hide", this ); }

                if (!this.Valid) {
                    return;
                }
                this.root.SetActive(false);
                this.t = -1.0;
                this.panel.anchoredPosition = this.panelPos0.$clone();
            },
            /*MelonAd.UIController+Popup.Hide end.*/

            /*MelonAd.UIController+Popup.Tick start.*/
            Tick: function (ui, dt) {
if ( TRACE ) { TRACE( "MelonAd.UIController.Popup#Tick", this ); }

                if (this.t < 0.0) {
                    return;
                }
                if (this.t < 1.0) {
                    this.t += dt / ui.slideDuration;
                    if (this.t > 1.0) {
                        this.t = 1.0;
                    }
                    this.Apply(ui, this.t);
                } else {
                    this.AnimateButton(ui, dt);
                }
            },
            /*MelonAd.UIController+Popup.Tick end.*/

            /*MelonAd.UIController+Popup.Apply start.*/
            Apply: function (ui, k0) {
if ( TRACE ) { TRACE( "MelonAd.UIController.Popup#Apply", this ); }

                var k = k0 + 0.4 * Math.sin(UnityEngine.Mathf.PI * k0);
                this.panel.anchoredPosition = this.panelPos0.$clone().add( new pc.Vec2( 0.0, ui.slideDistance * (1.0 - k) ) );
                if (UnityEngine.MonoBehaviour.op_Inequality(this.group, null)) {
                    this.group.alpha = UnityEngine.Mathf.Min(1.0, 10.0 * k0);
                }
            },
            /*MelonAd.UIController+Popup.Apply end.*/

            /*MelonAd.UIController+Popup.AnimateButton start.*/
            AnimateButton: function (ui, dt) {
if ( TRACE ) { TRACE( "MelonAd.UIController.Popup#AnimateButton", this ); }

                if (UnityEngine.Component.op_Equality(this.button, null)) {
                    return;
                }
                var dur = this.btnPhase === 0 ? ui.pulseDuration : ui.wiggleDuration;
                this.btnT += dt / dur;
                if (this.btnT >= 1.0) {
                    this.btnT = 0.0;
                    this.btnPhase = (1 - this.btnPhase) | 0;
                    this.button.localScale = this.buttonScale0.$clone();
                    this.button.localRotation = this.buttonRot0.$clone();
                    if (UnityEngine.Component.op_Inequality(this.finger, null)) {
                        this.finger.gameObject.SetActive(this.btnPhase === 1);
                    }
                }
                if (this.btnPhase === 0) {
                    this.button.localScale = this.buttonScale0.$clone().clone().scale( (1.0 + Math.sin(9.424778 * this.btnT) / 20.0) );
                } else {
                    if (UnityEngine.Component.op_Inequality(this.finger, null)) {
                        this.finger.localScale = this.fingerScale0.$clone().clone().scale( (1.0 - Math.sin(UnityEngine.Mathf.PI * this.btnT) / 8.0) );
                    }
                    this.button.localRotation = this.buttonRot0.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, MelonAd.UIController.Wiggle(this.btnT) ) );
                }
            },
            /*MelonAd.UIController+Popup.AnimateButton end.*/


        }
    });
    /*MelonAd.UIController+Popup end.*/
    /** @namespace System */

    /**
     * @memberof System
     * @callback System.Action
     * @param   {number}    arg
     * @return  {void}
     */


    /*MelonAd.WeaponInventoryPLA start.*/
    /**
     * Weapon inventory playable: scrollable inventory grid (~3/4 of the screen) + "Test Your Weapons!" + green START CTA.
     Portrait: inventory on top, text + CTA in the bottom quarter.
     Landscape: inventory on the left 3/4, text + CTA in the right column.
     Luna Playground: Background texture + BGM clip.
     Two tabs share the scroll view: INVENTORY (weapons + bombs) and MUTATION (potions + lab gear).
     Hierarchy is built by Game/Weapon Inventory/Build Scene (WeaponInventoryBuilder).
     *
     * @public
     * @class MelonAd.WeaponInventoryPLA
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("MelonAd.WeaponInventoryPLA", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            methods: {
                /*MelonAd.WeaponInventoryPLA.SetRect:static start.*/
                SetRect: function (r, aMin, aMax, offMin, offMax) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#SetRect", this ); }

                    if (UnityEngine.Component.op_Equality(r, null)) {
                        return;
                    }
                    r.anchorMin = aMin.$clone();
                    r.anchorMax = aMax.$clone();
                    r.offsetMin = offMin.$clone();
                    r.offsetMax = offMax.$clone();
                },
                /*MelonAd.WeaponInventoryPLA.SetRect:static end.*/

                /*MelonAd.WeaponInventoryPLA.Place:static start.*/
                Place: function (r, anchor, size) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#Place", this ); }

                    if (UnityEngine.Component.op_Equality(r, null)) {
                        return;
                    }
                    r.anchorMin = (r.anchorMax = anchor.$clone(), anchor.$clone());
                    r.pivot = new pc.Vec2( 0.5, 0.5 );
                    r.sizeDelta = size.$clone();
                    r.anchoredPosition = pc.Vec2.ZERO.clone();
                },
                /*MelonAd.WeaponInventoryPLA.Place:static end.*/


            }
        },
        fields: {
            BGTexture: null,
            BGM: null,
            EndTime: 0,
            scaler: null,
            background: null,
            inventoryPanel: null,
            header: null,
            scroll: null,
            viewport: null,
            content: null,
            slots: null,
            tabInventory: null,
            tabLab: null,
            tabInventoryBg: null,
            tabLabBg: null,
            tabInventoryLabel: null,
            tabLabLabel: null,
            tabOnSprite: null,
            tabOffSprite: null,
            tabOnText: null,
            tabOffText: null,
            startOnLab: false,
            selectFrame: null,
            selectFrameOutset: 0,
            labContent: null,
            labItems: null,
            labIsHeader: null,
            sectionHeaderHeight: 0,
            ctaArea: null,
            title: null,
            startButton: null,
            startLabel: null,
            endcard: null,
            playButton: null,
            endcardVisible: false,
            bgmSource: null,
            safeRoot: null,
            minTopPortrait: 0,
            minBottomPortrait: 0,
            minSideLandscape: 0,
            minBottomLandscape: 0,
            targetCell: 0,
            targetCellLandscape: 0,
            gap: 0,
            pad: 0,
            nameHeight: 0,
            minColumns: 0,
            maxColumns: 0,
            hand: null,
            handImage: null,
            handSwipeUp: false,
            hintDelay: 0,
            idleRepeat: 0,
            loopPause: 0,
            hintDistance: 0,
            sfxSources: null,
            clickSfx: null,
            selectSfx: null,
            bgmVolume: 0,
            sfxVolume: 0,
            landscape: false,
            lastScreen: null,
            lastViewport: null,
            lastTouchTime: 0,
            hintAborted: false,
            nextSfx: 0,
            pops: null,
            inventoryContent: null,
            labOpen: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#init", this ); }

                this.tabOnText = new UnityEngine.Color();
                this.tabOffText = new UnityEngine.Color();
                this.lastScreen = new UnityEngine.Vector2();
                this.lastViewport = new UnityEngine.Vector2();
                this.EndTime = 30.0;
                this.slots = new (System.Collections.Generic.List$1(UnityEngine.RectTransform)).ctor();
                this.tabOnText = UnityEngine.Color32.op_Implicit(new UnityEngine.Color32.$ctor1(236, 238, 242, 255));
                this.tabOffText = UnityEngine.Color32.op_Implicit(new UnityEngine.Color32.$ctor1(120, 126, 138, 255));
                this.startOnLab = true;
                this.selectFrameOutset = 8.0;
                this.labItems = new (System.Collections.Generic.List$1(UnityEngine.RectTransform)).ctor();
                this.labIsHeader = new (System.Collections.Generic.List$1(System.Boolean)).ctor();
                this.sectionHeaderHeight = 64.0;
                this.minTopPortrait = 140.0;
                this.minBottomPortrait = 30.0;
                this.minSideLandscape = 90.0;
                this.minBottomLandscape = 20.0;
                this.targetCell = 280.0;
                this.targetCellLandscape = 230.0;
                this.gap = 22.0;
                this.pad = 24.0;
                this.nameHeight = 48.0;
                this.minColumns = 3;
                this.maxColumns = 6;
                this.handSwipeUp = true;
                this.hintDelay = 1.0;
                this.idleRepeat = 4.0;
                this.loopPause = 0.6;
                this.hintDistance = 320.0;
                this.sfxSources = new (System.Collections.Generic.List$1(UnityEngine.AudioSource)).ctor();
                this.bgmVolume = 0.5;
                this.sfxVolume = 1.0;
                this.pops = new (System.Collections.Generic.Dictionary$2(UnityEngine.RectTransform,UnityEngine.Coroutine)).ctor();
            }
        },
        methods: {
            /*MelonAd.WeaponInventoryPLA.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#Awake", this ); }

                var $t;
                if (UnityEngine.Component.op_Inequality(this.startButton, null)) {
                    var b = this.startButton.GetComponent(UnityEngine.UI.Button);
                    if (UnityEngine.MonoBehaviour.op_Inequality(b, null)) {
                        b.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnStart));
                    }
                }
                this.playButton.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnPlay));
                $t = Bridge.getEnumerator(this.slots);
                try {
                    while ($t.moveNext()) {
                        var r = $t.Current;
                        this.BindSlot(r);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                for (var i = 0; i < this.labItems.Count; i = (i + 1) | 0) {
                    if (i >= this.labIsHeader.Count || !this.labIsHeader.getItem(i)) {
                        this.BindSlot(this.labItems.getItem(i));
                    }
                }

                this.inventoryContent = this.content;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.tabInventory, null)) {
                    this.tabInventory.onClick.AddListener(Bridge.fn.bind(this, function () {
                        this.ShowTab(false);
                    }));
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.tabLab, null)) {
                    this.tabLab.onClick.AddListener(Bridge.fn.bind(this, function () {
                        this.ShowTab(true);
                    }));
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.selectFrame, null)) {
                    this.selectFrame.gameObject.SetActive(false);
                }
                this.ApplyTab(this.startOnLab);
            },
            /*MelonAd.WeaponInventoryPLA.Awake end.*/

            /*MelonAd.WeaponInventoryPLA.BindSlot start.*/
            BindSlot: function (r) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#BindSlot", this ); }

                if (UnityEngine.Component.op_Equality(r, null)) {
                    return;
                }
                var b = r.GetComponent(UnityEngine.UI.Button);
                if (UnityEngine.MonoBehaviour.op_Inequality(b, null)) {
                    b.onClick.AddListener(Bridge.fn.bind(this, function () {
                        this.OnSlot(r);
                    }));
                }
            },
            /*MelonAd.WeaponInventoryPLA.BindSlot end.*/

            /*MelonAd.WeaponInventoryPLA.OnSlot start.*/
            OnSlot: function (r) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#OnSlot", this ); }

                this.PlaySfx(this.selectSfx != null ? this.selectSfx : this.clickSfx, 1.0);
                r.SetAsLastSibling(); // draw the bouncing slot above its neighbours
                this.Select(r);
                var running = { };
                if (this.pops.tryGetValue(r, running) && running.v != null) {
                    this.StopCoroutine$2(running.v);
                }
                this.pops.setItem(r, this.StartCoroutine$1(this.Pop(r)));
            },
            /*MelonAd.WeaponInventoryPLA.OnSlot end.*/

            /*MelonAd.WeaponInventoryPLA.Select start.*/
            /**
             * Puts the white frame around the tapped slot's icon (the name label below stays outside).
             *
             * @instance
             * @private
             * @this MelonAd.WeaponInventoryPLA
             * @memberof MelonAd.WeaponInventoryPLA
             * @param   {UnityEngine.RectTransform}    r
             * @return  {void}
             */
            Select: function (r) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#Select", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.selectFrame, null) || UnityEngine.Component.op_Equality(r, null)) {
                    return;
                }
                var f = this.selectFrame.rectTransform;
                f.SetParent(r, false);
                f.SetAsLastSibling();
                f.anchorMin = pc.Vec2.ZERO.clone();
                f.anchorMax = pc.Vec2.ONE.clone();
                f.offsetMin = new pc.Vec2( -this.selectFrameOutset, this.nameHeight - this.selectFrameOutset );
                f.offsetMax = new pc.Vec2( this.selectFrameOutset, this.selectFrameOutset );
                f.localScale = new pc.Vec3( 1, 1, 1 );
                this.selectFrame.gameObject.SetActive(true);
            },
            /*MelonAd.WeaponInventoryPLA.Select end.*/

            /*MelonAd.WeaponInventoryPLA.ShowTab start.*/
            ShowTab: function (lab) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#ShowTab", this ); }

                this.PlaySfx(this.selectSfx != null ? this.selectSfx : this.clickSfx, 1.0);
                if (lab === this.labOpen) {
                    return;
                }
                this.ApplyTab(lab);
                this.RefreshGridNow();
            },
            /*MelonAd.WeaponInventoryPLA.ShowTab end.*/

            /*MelonAd.WeaponInventoryPLA.ApplyTab start.*/
            /**
             * Swaps the page shown in the shared scroll view and restyles the two tabs.
             *
             * @instance
             * @private
             * @this MelonAd.WeaponInventoryPLA
             * @memberof MelonAd.WeaponInventoryPLA
             * @param   {boolean}    lab
             * @return  {void}
             */
            ApplyTab: function (lab) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#ApplyTab", this ); }

                this.labOpen = lab && UnityEngine.Component.op_Inequality(this.labContent, null);
                if (UnityEngine.MonoBehaviour.op_Inequality(this.selectFrame, null)) {
                    this.selectFrame.gameObject.SetActive(false);
                } // selection belongs to the page left behind
                if (UnityEngine.Component.op_Inequality(this.inventoryContent, null)) {
                    this.inventoryContent.gameObject.SetActive(!this.labOpen);
                }
                if (UnityEngine.Component.op_Inequality(this.labContent, null)) {
                    this.labContent.gameObject.SetActive(this.labOpen);
                }
                this.content = this.labOpen ? this.labContent : this.inventoryContent;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.scroll, null)) {
                    this.scroll.StopMovement();
                    this.scroll.content = this.content;
                }
                if (UnityEngine.Component.op_Inequality(this.content, null)) {
                    var p = this.content.anchoredPosition.$clone();
                    p.y = 0.0;
                    this.content.anchoredPosition = p.$clone();
                }
                this.StyleTab(this.tabInventoryBg, this.tabInventoryLabel, !this.labOpen);
                this.StyleTab(this.tabLabBg, this.tabLabLabel, this.labOpen);
                this.lastViewport = pc.Vec2.ZERO.clone();
            },
            /*MelonAd.WeaponInventoryPLA.ApplyTab end.*/

            /*MelonAd.WeaponInventoryPLA.StyleTab start.*/
            StyleTab: function (bg, label, on) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#StyleTab", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(bg, null) && this.tabOnSprite != null && this.tabOffSprite != null) {
                    bg.sprite = on ? this.tabOnSprite : this.tabOffSprite;
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(label, null)) {
                    label.color = on ? this.tabOnText.$clone() : this.tabOffText.$clone();
                }
            },
            /*MelonAd.WeaponInventoryPLA.StyleTab end.*/

            /*MelonAd.WeaponInventoryPLA.PlaySfx start.*/
            PlaySfx: function (clip, pitch) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#PlaySfx", this ); }

                if (clip == null || this.sfxSources.Count === 0) {
                    return;
                }
                var s = this.sfxSources.getItem(this.nextSfx);
                this.nextSfx = (((this.nextSfx + 1) | 0)) % this.sfxSources.Count;
                s.Stop();
                s.clip = clip;
                s.pitch = pitch;
                s.volume = this.sfxVolume;
                s.Play();
            },
            /*MelonAd.WeaponInventoryPLA.PlaySfx end.*/

            /*MelonAd.WeaponInventoryPLA.Pop start.*/
            /**
             * Slot bounce: quick grow then elastic settle.
             *
             * @instance
             * @private
             * @this MelonAd.WeaponInventoryPLA
             * @memberof MelonAd.WeaponInventoryPLA
             * @param   {UnityEngine.RectTransform}         r
             * @return  {System.Collections.IEnumerator}
             */
            Pop: function (r) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#Pop", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    dur,
                    t,
                    k,
                    s,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    dur = 0.32;
                                        t = 0.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < dur ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    t += UnityEngine.Time.deltaTime;
                                        k = Math.max(0, Math.min(1, t / dur));
                                        s = 1.0 + 0.18 * Math.sin(k * UnityEngine.Mathf.PI) * (1.0 - k * 0.5);
                                        r.localScale = new pc.Vec3( s, s, 1.0 );
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    r.localScale = new pc.Vec3( 1, 1, 1 );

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
            /*MelonAd.WeaponInventoryPLA.Pop end.*/

            /*MelonAd.WeaponInventoryPLA.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#Start", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.background, null)) {
                    if (this.BGTexture != null) {
                        this.background.texture = this.BGTexture;
                    }
                    this.FitBackground();
                }
                if (UnityEngine.Component.op_Inequality(this.bgmSource, null)) {
                    if (this.BGM != null) {
                        this.bgmSource.clip = this.BGM;
                    }
                    this.bgmSource.loop = true;
                    this.bgmSource.volume = this.bgmVolume;
                    if (this.bgmSource.clip != null) {
                        this.bgmSource.Play();
                    }
                }
                this.ApplyLayout(true);
                this.StartCoroutine$1(this.ScrollHint());
                if (this.EndTime > 0.0) {
                    this.StartCoroutine$1(this.EndTimer());
                }
            },
            /*MelonAd.WeaponInventoryPLA.Start end.*/

            /*MelonAd.WeaponInventoryPLA.EndTimer start.*/
            /**
             * Silent countdown (no UI): when it runs out the endcard shows (store opens only via PLAY).
             *
             * @instance
             * @private
             * @this MelonAd.WeaponInventoryPLA
             * @memberof MelonAd.WeaponInventoryPLA
             * @return  {System.Collections.IEnumerator}
             */
            EndTimer: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#EndTimer", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(this.EndTime);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.ShowEndcard();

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
            /*MelonAd.WeaponInventoryPLA.EndTimer end.*/

            /*MelonAd.WeaponInventoryPLA.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#Update", this ); }

                if (this.endcardVisible) {
                    var wide = UnityEngine.Screen.width > UnityEngine.Screen.height;
                    if (wide !== this.landscape) {
                        this.landscape = wide;
                        this.scaler.referenceResolution = wide ? new pc.Vec2( 1920.0, 1080.0 ) : new pc.Vec2( 1080.0, 1920.0 );
                    }
                    return;
                }
                if (UnityEngine.Input.GetMouseButtonDown(0) || UnityEngine.Input.GetMouseButton(0)) {
                    // any touch hides the hand at once; it comes back after idleRepeat seconds without touch
                    this.lastTouchTime = UnityEngine.Time.time;
                    if (!this.hintAborted) {
                        this.hintAborted = true;
                        if (UnityEngine.Component.op_Inequality(this.hand, null)) {
                            this.hand.gameObject.SetActive(false);
                        }
                    }
                }

                var s = new pc.Vec2( UnityEngine.Screen.width, UnityEngine.Screen.height );
                if (!pc.Vec2.equals( s, this.lastScreen )) {
                    this.ApplyLayout(false);
                }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.selectFrame, null) && this.selectFrame.gameObject.activeSelf) {
                    var fc = this.selectFrame.color.$clone();
                    fc.a = 0.65 + 0.35 * Math.sin(UnityEngine.Time.time * 8.0);
                    this.selectFrame.color = fc.$clone();
                }

                if (UnityEngine.Component.op_Inequality(this.startButton, null)) {
                    var p = 1.0 + 0.06 * Math.sin(UnityEngine.Time.time * 6.0);
                    this.startButton.localScale = new pc.Vec3( p, p, 1.0 );
                }
            },
            /*MelonAd.WeaponInventoryPLA.Update end.*/

            /*MelonAd.WeaponInventoryPLA.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#LateUpdate", this ); }

                if (this.endcardVisible) {
                    return;
                }
                // safety net: the grid follows the viewport size once the canvas settled (CanvasScaler runs in Update)
                if (UnityEngine.Component.op_Inequality(this.viewport, null) && !pc.Vec2.equals( this.viewport.rect.size, this.lastViewport )) {
                    this.LayoutGrid();
                }
            },
            /*MelonAd.WeaponInventoryPLA.LateUpdate end.*/

            /*MelonAd.WeaponInventoryPLA.ApplySafeArea start.*/
            /**
             * Puts the inventory + CTA inside a safe frame (background stays full screen).
             Inset per edge = max(device safe area, minimum reserve). The minimum covers notches / home bars that
             web views and the Luna preview do not report through Screen.safeArea.
             *
             * @instance
             * @private
             * @this MelonAd.WeaponInventoryPLA
             * @memberof MelonAd.WeaponInventoryPLA
             * @return  {void}
             */
            ApplySafeArea: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#ApplySafeArea", this ); }

                if (UnityEngine.Component.op_Equality(this.safeRoot, null)) {
                    this.CreateSafeRoot();
                }
                if (UnityEngine.Component.op_Equality(this.safeRoot, null)) {
                    return;
                }

                var canvas = this.safeRoot.GetComponentInParent(UnityEngine.Canvas);
                var scale = UnityEngine.Component.op_Inequality(canvas, null) && canvas.scaleFactor > 0.0 ? canvas.scaleFactor : 1.0;
                var sa = UnityEngine.Screen.safeArea.$clone();
                var left = sa.xMin / scale;
                var right = (UnityEngine.Screen.width - sa.xMax) / scale;
                var bottom = sa.yMin / scale;
                var top = (UnityEngine.Screen.height - sa.yMax) / scale;

                if (this.landscape) {
                    // the notch can be on either side depending on rotation
                    left = UnityEngine.Mathf.Max(left, this.minSideLandscape);
                    right = UnityEngine.Mathf.Max(right, this.minSideLandscape);
                    bottom = UnityEngine.Mathf.Max(bottom, this.minBottomLandscape);
                } else {
                    top = UnityEngine.Mathf.Max(top, this.minTopPortrait);
                    bottom = UnityEngine.Mathf.Max(bottom, this.minBottomPortrait);
                }

                this.safeRoot.anchorMin = pc.Vec2.ZERO.clone();
                this.safeRoot.anchorMax = pc.Vec2.ONE.clone();
                this.safeRoot.offsetMin = new pc.Vec2( left, bottom );
                this.safeRoot.offsetMax = new pc.Vec2( -right, -top );
            },
            /*MelonAd.WeaponInventoryPLA.ApplySafeArea end.*/

            /*MelonAd.WeaponInventoryPLA.CreateSafeRoot start.*/
            CreateSafeRoot: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#CreateSafeRoot", this ); }

                if (UnityEngine.Component.op_Equality(this.inventoryPanel, null) || UnityEngine.Component.op_Equality(this.ctaArea, null)) {
                    return;
                }
                var go = new UnityEngine.GameObject.$ctor3("SafeArea", UnityEngine.RectTransform);
                go.layer = this.inventoryPanel.gameObject.layer;
                this.safeRoot = Bridge.cast(go.transform, UnityEngine.RectTransform);
                this.safeRoot.SetParent(this.inventoryPanel.parent, false);
                this.safeRoot.SetSiblingIndex(this.inventoryPanel.GetSiblingIndex());
                this.inventoryPanel.SetParent(this.safeRoot, false);
                this.ctaArea.SetParent(this.safeRoot, false);
            },
            /*MelonAd.WeaponInventoryPLA.CreateSafeRoot end.*/

            /*MelonAd.WeaponInventoryPLA.ApplyLayout start.*/
            ApplyLayout: function (force) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#ApplyLayout", this ); }

                this.lastScreen = new pc.Vec2( UnityEngine.Screen.width, UnityEngine.Screen.height );
                var land = UnityEngine.Screen.width > UnityEngine.Screen.height;
                var changed = force || land !== this.landscape;
                this.landscape = land;
                if (!changed) {
                    this.FitBackground();
                    this.RefreshGridNow();
                    return;
                }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.scaler, null)) {
                    this.scaler.uiScaleMode = UnityEngine.UI.CanvasScaler.ScaleMode.ScaleWithScreenSize;
                    this.scaler.screenMatchMode = UnityEngine.UI.CanvasScaler.ScreenMatchMode.Expand;
                    this.scaler.referenceResolution = this.landscape ? new pc.Vec2( 1920.0, 1080.0 ) : new pc.Vec2( 1080.0, 1920.0 );
                }

                if (this.landscape) {
                    MelonAd.WeaponInventoryPLA.SetRect(this.inventoryPanel, new pc.Vec2( 0.0, 0.0 ), new pc.Vec2( 0.75, 1.0 ), new pc.Vec2( 36.0, 36.0 ), new pc.Vec2( -12.0, -36.0 ));
                    MelonAd.WeaponInventoryPLA.SetRect(this.ctaArea, new pc.Vec2( 0.75, 0.0 ), new pc.Vec2( 1.0, 1.0 ), new pc.Vec2( 12.0, 36.0 ), new pc.Vec2( -36.0, -36.0 ));

                    // title + CTA grouped around the vertical center (~55px gap between them)
                    MelonAd.WeaponInventoryPLA.SetRect(this.title.rectTransform$1, new pc.Vec2( 0.0, 0.5 ), new pc.Vec2( 1.0, 0.7 ), pc.Vec2.ZERO.clone(), pc.Vec2.ZERO.clone());
                    this.title.text = "Test Your\nWeapons!";
                    this.title.fontSize = 58;
                    this.title.alignment = TMPro.TextAlignmentOptions.Center;

                    MelonAd.WeaponInventoryPLA.Place(this.startButton, new pc.Vec2( 0.5, 0.42 ), new pc.Vec2( 360.0, 130.0 ));
                    this.startLabel.fontSize = 64;
                } else {
                    MelonAd.WeaponInventoryPLA.SetRect(this.inventoryPanel, new pc.Vec2( 0.0, 0.25 ), new pc.Vec2( 1.0, 1.0 ), new pc.Vec2( 30.0, 0.0 ), new pc.Vec2( -30.0, -40.0 ));
                    MelonAd.WeaponInventoryPLA.SetRect(this.ctaArea, new pc.Vec2( 0.0, 0.0 ), new pc.Vec2( 1.0, 0.25 ), new pc.Vec2( 30.0, 30.0 ), new pc.Vec2( -30.0, -20.0 ));

                    MelonAd.WeaponInventoryPLA.SetRect(this.title.rectTransform$1, new pc.Vec2( 0.0, 0.58 ), new pc.Vec2( 1.0, 1.0 ), pc.Vec2.ZERO.clone(), pc.Vec2.ZERO.clone());
                    this.title.text = "Test Your Weapons!";
                    this.title.fontSize = 72;
                    this.title.alignment = TMPro.TextAlignmentOptions.Center;

                    MelonAd.WeaponInventoryPLA.Place(this.startButton, new pc.Vec2( 0.5, 0.3 ), new pc.Vec2( 560.0, 160.0 ));
                    this.startLabel.fontSize = 80;
                }

                this.FitBackground();
                this.RefreshGridNow();
            },
            /*MelonAd.WeaponInventoryPLA.ApplyLayout end.*/

            /*MelonAd.WeaponInventoryPLA.RefreshGridNow start.*/
            /**
             * Rebuilds the grid in the same frame as a screen resize/rotation (no one-frame overflow):
             re-enabling the scaler applies the new scale factor immediately (CanvasScaler.OnEnable -&gt; Handle).
             *
             * @instance
             * @private
             * @this MelonAd.WeaponInventoryPLA
             * @memberof MelonAd.WeaponInventoryPLA
             * @return  {void}
             */
            RefreshGridNow: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#RefreshGridNow", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.scaler, null)) {
                    this.scaler.enabled = false;
                    this.scaler.enabled = true;
                }
                this.ApplySafeArea();
                UnityEngine.Canvas.ForceUpdateCanvases();
                this.lastViewport = pc.Vec2.ZERO.clone();
                this.LayoutGrid();
            },
            /*MelonAd.WeaponInventoryPLA.RefreshGridNow end.*/

            /*MelonAd.WeaponInventoryPLA.LayoutGrid start.*/
            LayoutGrid: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#LayoutGrid", this ); }

                if (UnityEngine.Component.op_Equality(this.viewport, null) || UnityEngine.Component.op_Equality(this.content, null)) {
                    return;
                }
                var vp = this.viewport.rect.size.$clone();
                if (vp.x <= 1.0 || vp.y <= 1.0) {
                    return;
                }
                this.lastViewport = vp.$clone();
                if (this.labOpen) {
                    this.LayoutPage(this.labContent, this.labItems, this.labIsHeader, vp.x);
                } else {
                    this.LayoutPage(this.inventoryContent, this.slots, null, vp.x);
                }
            },
            /*MelonAd.WeaponInventoryPLA.LayoutGrid end.*/

            /*MelonAd.WeaponInventoryPLA.LayoutPage start.*/
            /**
             * Lays a page out top to bottom: header rows span the full width, the slots between two headers form a grid.
             A section with just one more item than the column count (4 DNA in 3 columns) gets one row instead of two.
             *
             * @instance
             * @private
             * @this MelonAd.WeaponInventoryPLA
             * @memberof MelonAd.WeaponInventoryPLA
             * @param   {UnityEngine.RectTransform}            page        
             * @param   {System.Collections.Generic.List$1}    items       
             * @param   {System.Collections.Generic.List$1}    isHeader    
             * @param   {number}                               width
             * @return  {void}
             */
            LayoutPage: function (page, items, isHeader, width) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#LayoutPage", this ); }

                var $t;
                if (UnityEngine.Component.op_Equality(page, null)) {
                    return;
                }
                var usable = width - this.pad * 2.0;
                var target = this.landscape ? this.targetCellLandscape : this.targetCell;
                var cols = Math.max(this.minColumns, Math.min(Math.floor((usable + this.gap) / (target + this.gap)), this.maxColumns));

                var y = this.pad;
                var i = 0;
                while (i < items.Count) {
                    if (isHeader != null && i < isHeader.Count && isHeader.getItem(i)) {
                        var hr = items.getItem(i);
                        if (UnityEngine.Component.op_Inequality(hr, null)) {
                            hr.anchorMin = new pc.Vec2( 0.0, 1.0 );
                            hr.anchorMax = new pc.Vec2( 1.0, 1.0 );
                            hr.pivot = new pc.Vec2( 0.5, 1.0 );
                            hr.offsetMin = new pc.Vec2( this.pad, 0.0 );
                            hr.offsetMax = new pc.Vec2( -this.pad, 0.0 );
                            hr.sizeDelta = new pc.Vec2( -this.pad * 2.0, this.sectionHeaderHeight );
                            hr.anchoredPosition = new pc.Vec2( 0.0, -y );
                        }
                        y += this.sectionHeaderHeight + this.gap * 0.5;
                        i = (i + 1) | 0;
                        continue;
                    }

                    var start = i;
                    while (i < items.Count && !(isHeader != null && i < isHeader.Count && isHeader.getItem(i))) {
                        i = (i + 1) | 0;
                    }
                    var n = (i - start) | 0;
                    var sc = n === ((cols + 1) | 0) ? n : cols;
                    var cell = (usable - this.gap * (((sc - 1) | 0))) / sc;
                    var slotH = cell + this.nameHeight;
                    var rows = (Bridge.Int.div((((((n + sc) | 0) - 1) | 0)), sc)) | 0;
                    for (var k = 0; k < n; k = (k + 1) | 0) {
                        var r = items.getItem(((start + k) | 0));
                        if (UnityEngine.Component.op_Equality(r, null)) {
                            continue;
                        }
                        var c = k % sc, row = (Bridge.Int.div(k, sc)) | 0;
                        r.anchorMin = ($t = new pc.Vec2( 0.0, 1.0 ), r.anchorMax = $t.$clone(), $t);
                        r.pivot = new pc.Vec2( 0.5, 0.5 ); // centered so the tap bounce scales in place
                        r.sizeDelta = new pc.Vec2( cell, slotH );
                        r.anchoredPosition = new pc.Vec2( this.pad + c * (cell + this.gap) + cell * 0.5, -(y + row * (slotH + this.gap) + slotH * 0.5) );
                    }
                    y += rows * slotH + UnityEngine.Mathf.Max(0, ((rows - 1) | 0)) * this.gap + this.gap;
                }

                var h = y - this.gap + this.pad;
                page.anchorMin = new pc.Vec2( 0.0, 1.0 );
                page.anchorMax = new pc.Vec2( 1.0, 1.0 );
                page.pivot = new pc.Vec2( 0.5, 1.0 );
                page.sizeDelta = new pc.Vec2( 0.0, h );
            },
            /*MelonAd.WeaponInventoryPLA.LayoutPage end.*/

            /*MelonAd.WeaponInventoryPLA.FitBackground start.*/
            /**
             * Background covers the whole screen without stretching (aspect "envelope").
             *
             * @instance
             * @private
             * @this MelonAd.WeaponInventoryPLA
             * @memberof MelonAd.WeaponInventoryPLA
             * @return  {void}
             */
            FitBackground: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#FitBackground", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.background, null) || this.background.texture == null) {
                    return;
                }
                var r = this.background.rectTransform;
                r.anchorMin = pc.Vec2.ZERO.clone();
                r.anchorMax = pc.Vec2.ONE.clone();
                r.sizeDelta = pc.Vec2.ZERO.clone();
                r.anchoredPosition = pc.Vec2.ZERO.clone();
                var screenAspect = UnityEngine.Screen.width / UnityEngine.Mathf.Max(1, UnityEngine.Screen.height);
                var texAspect = this.background.texture.width / UnityEngine.Mathf.Max(1, this.background.texture.height);
                if (screenAspect > texAspect) {
                    var h = texAspect / screenAspect;
                    this.background.uvRect = new UnityEngine.Rect.$ctor1(0.0, (1.0 - h) * 0.5, 1.0, h);
                } else {
                    var w = screenAspect / texAspect;
                    this.background.uvRect = new UnityEngine.Rect.$ctor1((1.0 - w) * 0.5, 0.0, w, 1.0);
                }
            },
            /*MelonAd.WeaponInventoryPLA.FitBackground end.*/

            /*MelonAd.WeaponInventoryPLA.ScrollHint start.*/
            /**
             * Hand tutorial: the hand presses on the list and swipes, the list follows the finger, then the hand
             lifts and the list eases back. Runs after hintDelay, stops on touch, comes back after idleRepeat seconds.
             Swipes up (reveals the items below); at the bottom of the list it swipes down instead.
             *
             * @instance
             * @private
             * @this MelonAd.WeaponInventoryPLA
             * @memberof MelonAd.WeaponInventoryPLA
             * @return  {System.Collections.IEnumerator}
             */
            ScrollHint: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#ScrollHint", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    wait,
                    maxY,
                    startY,
                    dir,
                    dist,
                    vh,
                    travel,
                    from,
                    to,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.SetHandAlpha(0.0);
                                        wait = this.hintDelay;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( true ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 21;
                                        continue;
                                }
                                case 2: {
                                    if ( UnityEngine.Time.time - this.lastTouchTime < wait ) {
                                            $step = 3;
                                            continue;
                                        } 
                                        $step = 5;
                                        continue;
                                }
                                case 3: {
                                    $enumerator.current = null;
                                        $step = 4;
                                        return true;
                                }
                                case 4: {
                                    
                                        $step = 2;
                                        continue;
                                }
                                case 5: {
                                    wait = this.idleRepeat;

                                        if (UnityEngine.Component.op_Equality(this.hand, null) || UnityEngine.Component.op_Equality(this.content, null) || UnityEngine.Component.op_Equality(this.viewport, null)) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 7;
                                        continue;
                                }
                                case 6: {
                                    return false;
                                }
                                case 7: {
                                    maxY = UnityEngine.Mathf.Max(0.0, this.content.rect.height - this.viewport.rect.height);
                                        if (maxY < 1.0) {
                                            this.lastTouchTime = UnityEngine.Time.time;
                                            $step = 1;
                                            continue;
                                        }

                                        startY = { v : Math.max(0.0, Math.min(this.content.anchoredPosition.y, maxY)) };
                                        // content y grows = list moves up = finger swipes up
                                        dir = this.handSwipeUp ? 1.0 : -1.0;
                                        if (startY.v + dir * 10.0 > maxY || startY.v + dir * 10.0 < 0.0) {
                                            dir = -dir;
                                        } // no room: swipe the other way
                                        dist = { v : UnityEngine.Mathf.Min(this.hintDistance, dir > 0.0 ? maxY - startY.v : startY.v) * dir };

                                        vh = this.viewport.rect.height;
                                        travel = Math.max(0.0, Math.min(Math.abs(dist.v), vh * 0.45)) * (dist.v === 0 ? 1 : Math.sign(dist.v));
                                        from = { v : new pc.Vec2( this.viewport.rect.width * 0.12, -travel * 0.5 ) };
                                        to = { v : from.v.$clone().add( new pc.Vec2( 0.0, travel ) ) };

                                        this.hintAborted = false;
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.scroll, null)) {
                                            this.scroll.StopMovement();
                                        }
                                        this.hand.gameObject.SetActive(true);
                                        this.hand.anchoredPosition = from.v.$clone();
                                        this.hand.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( 1.1 );

                                        // appear
                                        $enumerator.current = this.Anim(0.25, Bridge.fn.bind(this, function (k) {
                                            this.SetHandAlpha(k);
                                        }));
                                        $step = 8;
                                        return true;
                                }
                                case 8: {
                                    // press
                                        if (!this.hintAborted) {
                                            $step = 9;
                                            continue;
                                        } 
                                        $step = 11;
                                        continue;
                                }
                                case 9: {
                                    $enumerator.current = this.Anim(0.15, Bridge.fn.bind(this, function (k) {
                                            this.SetHandScale(pc.math.lerp(1.1, 0.92, k));
                                        }));
                                        $step = 10;
                                        return true;
                                }
                                case 10: {
                                    $step = 11;
                                    continue;
                                }
                                case 11: {
                                    // swipe: hand + list move together
                                        if (!this.hintAborted) {
                                            $step = 12;
                                            continue;
                                        } 
                                        $step = 14;
                                        continue;
                                }
                                case 12: {
                                    $enumerator.current = this.Anim(0.7, (function ($me, from, to, startY, dist) {
                                            return Bridge.fn.bind($me, function (k) {
                                                var e = pc.math.smoothstep(0.0, 1.0, k);
                                                this.hand.anchoredPosition = new pc.Vec2().lerp( from.v, to.v, e );
                                                this.SetContentY(startY.v + dist.v * e);
                                            });
                                        })(this, from, to, startY, dist));
                                        $step = 13;
                                        return true;
                                }
                                case 13: {
                                    $step = 14;
                                    continue;
                                }
                                case 14: {
                                    // release + fade out
                                        if (!this.hintAborted) {
                                            $step = 15;
                                            continue;
                                        } 
                                        $step = 17;
                                        continue;
                                }
                                case 15: {
                                    $enumerator.current = this.Anim(0.25, Bridge.fn.bind(this, function (k) {
                                            this.SetHandScale(pc.math.lerp(0.92, 1.1, k));
                                            this.SetHandAlpha(1.0 - k);
                                        }));
                                        $step = 16;
                                        return true;
                                }
                                case 16: {
                                    $step = 17;
                                    continue;
                                }
                                case 17: {
                                    // list eases back to where the player left it
                                        if (!this.hintAborted) {
                                            $step = 18;
                                            continue;
                                        } 
                                        $step = 20;
                                        continue;
                                }
                                case 18: {
                                    $enumerator.current = this.Anim(0.45, (function ($me, startY, dist) {
                                            return Bridge.fn.bind($me, function (k) {
                                                this.SetContentY(startY.v + dist.v * (1.0 - pc.math.smoothstep(0.0, 1.0, k)));
                                            });
                                        })(this, startY, dist));
                                        $step = 19;
                                        return true;
                                }
                                case 19: {
                                    $step = 20;
                                    continue;
                                }
                                case 20: {
                                    this.SetHandAlpha(0.0);
                                        this.hand.gameObject.SetActive(false);
                                        // still idle: short pause, then loop again
                                        if (!this.hintAborted) {
                                            this.lastTouchTime = UnityEngine.Time.time - this.idleRepeat + this.loopPause;
                                        }

                                        $step = 1;
                                        continue;
                                }
                                case 21: {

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
            /*MelonAd.WeaponInventoryPLA.ScrollHint end.*/

            /*MelonAd.WeaponInventoryPLA.Anim start.*/
            /**
             * Runs step(k) for k 0..1 over dur; stops immediately when the player touches.
             *
             * @instance
             * @private
             * @this MelonAd.WeaponInventoryPLA
             * @memberof MelonAd.WeaponInventoryPLA
             * @param   {number}                            dur     
             * @param   {System.Action}                     step
             * @return  {System.Collections.IEnumerator}
             */
            Anim: function (dur, step) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#Anim", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    t,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    t = 0.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < dur ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 6;
                                        continue;
                                }
                                case 2: {
                                    if (this.hintAborted) {
                                            $step = 3;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 3: {
                                    return false;
                                }
                                case 4: {
                                    t += UnityEngine.Time.deltaTime;
                                        step(Math.max(0, Math.min(1, t / dur)));
                                        $enumerator.current = null;
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 6: {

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
            /*MelonAd.WeaponInventoryPLA.Anim end.*/

            /*MelonAd.WeaponInventoryPLA.SetHandScale start.*/
            SetHandScale: function (s) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#SetHandScale", this ); }

                this.hand.localScale = new pc.Vec3( s, s, 1.0 );
            },
            /*MelonAd.WeaponInventoryPLA.SetHandScale end.*/

            /*MelonAd.WeaponInventoryPLA.SetContentY start.*/
            SetContentY: function (y) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#SetContentY", this ); }

                var p = this.content.anchoredPosition.$clone();
                p.y = y;
                this.content.anchoredPosition = p.$clone();
            },
            /*MelonAd.WeaponInventoryPLA.SetContentY end.*/

            /*MelonAd.WeaponInventoryPLA.SetHandAlpha start.*/
            SetHandAlpha: function (a) {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#SetHandAlpha", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.handImage, null)) {
                    return;
                }
                var c = this.handImage.color.$clone();
                c.a = a;
                this.handImage.color = c.$clone();
            },
            /*MelonAd.WeaponInventoryPLA.SetHandAlpha end.*/

            /*MelonAd.WeaponInventoryPLA.OnStart start.*/
            OnStart: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#OnStart", this ); }

                if (this.endcardVisible) {
                    return;
                }
                this.PlaySfx(this.clickSfx, 1.0);
                this.ShowEndcard();
            },
            /*MelonAd.WeaponInventoryPLA.OnStart end.*/

            /*MelonAd.WeaponInventoryPLA.ShowEndcard start.*/
            /**
             * Hides the inventory and shows the endcard. Used by START and by the end timer.
             *
             * @instance
             * @private
             * @this MelonAd.WeaponInventoryPLA
             * @memberof MelonAd.WeaponInventoryPLA
             * @return  {void}
             */
            ShowEndcard: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#ShowEndcard", this ); }

                if (this.endcardVisible) {
                    return;
                }
                this.endcardVisible = true;
                this.StopAllCoroutines();
                this.safeRoot.gameObject.SetActive(false);

                this.endcard.SetActive(true);
            },
            /*MelonAd.WeaponInventoryPLA.ShowEndcard end.*/

            /*MelonAd.WeaponInventoryPLA.OnPlay start.*/
            OnPlay: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#OnPlay", this ); }

                this.playButton.interactable = false;
                this.OpenStore();
            },
            /*MelonAd.WeaponInventoryPLA.OnPlay end.*/

            /*MelonAd.WeaponInventoryPLA.OpenStore start.*/
            OpenStore: function () {
if ( TRACE ) { TRACE( "MelonAd.WeaponInventoryPLA#OpenStore", this ); }

                MelonAd.LunaBridge.GameEnded();
                MelonAd.LunaBridge.InstallFullGame();
            },
            /*MelonAd.WeaponInventoryPLA.OpenStore end.*/


        }
    });
    /*MelonAd.WeaponInventoryPLA end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["System","System.Collections","UnityEngine.UI","UnityEngine","System.Collections.Generic","MelonAd","TMPro"];

    /*LunaController start.*/
    $m("LunaController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"ApplyCharacter","t":8,"sn":"ApplyCharacter","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"ClickCTA","t":8,"sn":"ClickCTA","rt":$n[0].Void},{"a":1,"n":"EndGame","t":8,"sn":"EndGame","rt":$n[1].IEnumerator},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"BGImage","t":4,"rt":$n[2].RawImage,"sn":"BGImage"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BG Image", 0, null)],"a":2,"n":"BGTexture","t":4,"rt":$n[3].Texture2D,"sn":"BGTexture"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"CTA","t":4,"rt":$n[4].List$1(UnityEngine.UI.Button),"sn":"CTA"},{"at":[new UnityEngine.HeaderAttribute("Character"),new UnityEngine.LunaPlaygroundFieldAttribute("Character (0-5)", -1, null, false, null),new UnityEngine.RangeAttribute(0.0, 5.0)],"a":2,"n":"Character","t":4,"rt":$n[0].Int32,"sn":"Character","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Time Play", -1, null, false, null)],"a":2,"n":"TimePlay","t":4,"rt":$n[0].Single,"sn":"TimePlay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Time Play?", -1, null, false, null)],"a":2,"n":"UseTime","t":4,"rt":$n[0].Boolean,"sn":"UseTime","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"characterSelector","t":4,"rt":$n[5].CharacterSelector,"sn":"characterSelector"}]}; }, $n);
    /*LunaController end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*MelonAd.ControlWhalePLA start.*/
    $m("MelonAd.ControlWhalePLA", function () { return {"nested":[$n[5].ControlWhalePLA.Skin,$n[5].ControlWhalePLA.Char,$n[5].ControlWhalePLA.Fish,$n[5].ControlWhalePLA.Weed,$n[5].ControlWhalePLA.Particle,$n[5].ControlWhalePLA.State],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"ApplyHudAlpha","t":8,"sn":"ApplyHudAlpha","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"BackOut","is":true,"t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0}],"sn":"BackOut","rt":$n[0].Single,"p":[$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Blood","t":8,"pi":[{"n":"at","pt":$n[3].Vector2,"ps":0},{"n":"power","pt":$n[0].Single,"ps":1}],"sn":"Blood","rt":$n[0].Void,"p":[$n[3].Vector2,$n[0].Single]},{"a":1,"n":"Bubble","t":8,"pi":[{"n":"at","pt":$n[3].Vector2,"ps":0},{"n":"size","pt":$n[0].Single,"ps":1}],"sn":"Bubble","rt":$n[0].Void,"p":[$n[3].Vector2,$n[0].Single]},{"a":1,"n":"BuildDecor","t":8,"sn":"BuildDecor","rt":$n[0].Void},{"a":1,"n":"BuildSkins","t":8,"sn":"BuildSkins","rt":$n[0].Void},{"a":1,"n":"BuildWhale","t":8,"sn":"BuildWhale","rt":$n[0].Void},{"a":1,"n":"Dir","is":true,"t":8,"pi":[{"n":"deg","pt":$n[0].Single,"ps":0}],"sn":"Dir","rt":$n[3].Vector2,"p":[$n[0].Single]},{"a":1,"n":"HandleInput","t":8,"sn":"HandleInput","rt":$n[0].Void},{"a":1,"n":"Kill","t":8,"pi":[{"n":"c","pt":$n[5].ControlWhalePLA.Char,"ps":0},{"n":"from","pt":$n[3].Vector2,"ps":1}],"sn":"Kill","rt":$n[0].Void,"p":[$n[5].ControlWhalePLA.Char,$n[3].Vector2]},{"a":1,"n":"LayoutWater","t":8,"sn":"LayoutWater","rt":$n[0].Void},{"a":1,"n":"NewChar","t":8,"pi":[{"n":"type","pt":$n[0].Int32,"ps":0},{"n":"x","pt":$n[0].Single,"ps":1},{"n":"y","pt":$n[0].Single,"ps":2}],"sn":"NewChar","rt":$n[5].ControlWhalePLA.Char,"p":[$n[0].Int32,$n[0].Single,$n[0].Single]},{"a":1,"n":"NewImage","is":true,"t":8,"pi":[{"n":"name","pt":$n[0].String,"ps":0},{"n":"parent","pt":$n[3].Transform,"ps":1},{"n":"sp","pt":$n[3].Sprite,"ps":2}],"sn":"NewImage","rt":$n[3].RectTransform,"p":[$n[0].String,$n[3].Transform,$n[3].Sprite]},{"a":1,"n":"NewParticle","t":8,"sn":"NewParticle","rt":$n[5].ControlWhalePLA.Particle},{"a":1,"n":"NewRect","is":true,"t":8,"pi":[{"n":"name","pt":$n[0].String,"ps":0},{"n":"parent","pt":$n[3].Transform,"ps":1}],"sn":"NewRect","rt":$n[3].RectTransform,"p":[$n[0].String,$n[3].Transform]},{"a":2,"n":"PlaySfx","t":8,"pi":[{"n":"clip","pt":$n[3].AudioClip,"ps":0},{"n":"pitch","pt":$n[0].Single,"ps":1}],"sn":"PlaySfx","rt":$n[0].Void,"p":[$n[3].AudioClip,$n[0].Single]},{"a":1,"n":"PointAt","t":8,"pi":[{"n":"dist","pt":$n[0].Single,"ps":0}],"sn":"PointAt","rt":$n[3].Vector2,"p":[$n[0].Single]},{"a":1,"n":"Pose","t":8,"pi":[{"n":"c","pt":$n[5].ControlWhalePLA.Char,"ps":0},{"n":"hip","pt":$n[3].Vector2,"ps":1},{"n":"lean","pt":$n[0].Single,"ps":2},{"n":"nod","pt":$n[0].Single,"ps":3},{"n":"aF1","pt":$n[0].Single,"ps":4},{"n":"aF2","pt":$n[0].Single,"ps":5},{"n":"aB1","pt":$n[0].Single,"ps":6},{"n":"aB2","pt":$n[0].Single,"ps":7},{"n":"lF1","pt":$n[0].Single,"ps":8},{"n":"lF2","pt":$n[0].Single,"ps":9},{"n":"lB1","pt":$n[0].Single,"ps":10},{"n":"lB2","pt":$n[0].Single,"ps":11}],"sn":"Pose","rt":$n[0].Void,"p":[$n[5].ControlWhalePLA.Char,$n[3].Vector2,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":1,"n":"PoseAlive","t":8,"pi":[{"n":"c","pt":$n[5].ControlWhalePLA.Char,"ps":0},{"n":"fear","pt":$n[0].Single,"ps":1}],"sn":"PoseAlive","rt":$n[0].Void,"p":[$n[5].ControlWhalePLA.Char,$n[0].Single]},{"a":1,"n":"RV","t":8,"pi":[{"n":"c","pt":$n[5].ControlWhalePLA.Char,"ps":0},{"n":"bone","pt":$n[0].Int32,"ps":1}],"sn":"RV","rt":$n[3].Vector2,"p":[$n[5].ControlWhalePLA.Char,$n[0].Int32]},{"a":1,"n":"RefreshHud","t":8,"sn":"RefreshHud","rt":$n[0].Void},{"a":1,"n":"RenderChar","t":8,"pi":[{"n":"c","pt":$n[5].ControlWhalePLA.Char,"ps":0}],"sn":"RenderChar","rt":$n[0].Void,"p":[$n[5].ControlWhalePLA.Char]},{"a":1,"n":"RenderWhale","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"RenderWhale","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"Roll","is":true,"t":8,"pi":[{"n":"cur","pt":$n[0].Single,"ps":0},{"n":"angle","pt":$n[0].Single,"ps":1},{"n":"step","pt":$n[0].Single,"ps":2}],"sn":"Roll","rt":$n[0].Single,"p":[$n[0].Single,$n[0].Single,$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Rot","is":true,"t":8,"pi":[{"n":"v","pt":$n[3].Vector2,"ps":0},{"n":"deg","pt":$n[0].Single,"ps":1}],"sn":"Rot","rt":$n[3].Vector2,"p":[$n[3].Vector2,$n[0].Single]},{"a":1,"n":"ScreenToUi","t":8,"pi":[{"n":"sp","pt":$n[3].Vector3,"ps":0}],"sn":"ScreenToUi","rt":$n[3].Vector2,"p":[$n[3].Vector3]},{"a":1,"n":"SetAlpha","is":true,"t":8,"pi":[{"n":"g","pt":$n[2].Graphic,"ps":0},{"n":"a","pt":$n[0].Single,"ps":1}],"sn":"SetAlpha","rt":$n[0].Void,"p":[$n[2].Graphic,$n[0].Single]},{"a":1,"n":"SetAlphaTree","is":true,"t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0},{"n":"a","pt":$n[0].Single,"ps":1}],"sn":"SetAlphaTree","rt":$n[0].Void,"p":[$n[3].RectTransform,$n[0].Single]},{"a":1,"n":"ShowUpgrade","t":8,"sn":"ShowUpgrade","rt":$n[0].Void},{"a":1,"n":"SpawnInitial","t":8,"sn":"SpawnInitial","rt":$n[0].Void},{"a":1,"n":"SpawnOffscreen","t":8,"sn":"SpawnOffscreen","rt":$n[0].Void},{"a":1,"n":"SpawnParticle","t":8,"pi":[{"n":"sp","pt":$n[3].Sprite,"ps":0},{"n":"at","pt":$n[3].Vector2,"ps":1},{"n":"vel","pt":$n[3].Vector2,"ps":2},{"n":"dur","pt":$n[0].Single,"ps":3},{"n":"s0","pt":$n[0].Single,"ps":4},{"n":"s1","pt":$n[0].Single,"ps":5},{"n":"grav","pt":$n[0].Single,"ps":6},{"n":"drag","pt":$n[0].Single,"ps":7},{"n":"c0","pt":$n[3].Color,"ps":8},{"n":"c1","pt":$n[3].Color,"ps":9},{"n":"spin","pt":$n[0].Single,"ps":10}],"sn":"SpawnParticle","rt":$n[0].Void,"p":[$n[3].Sprite,$n[3].Vector2,$n[3].Vector2,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single,$n[3].Color,$n[3].Color,$n[0].Single]},{"a":1,"n":"Splash","t":8,"pi":[{"n":"at","pt":$n[3].Vector2,"ps":0},{"n":"power","pt":$n[0].Single,"ps":1}],"sn":"Splash","rt":$n[0].Void,"p":[$n[3].Vector2,$n[0].Single]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Stick","is":true,"t":8,"pi":[{"n":"p","pt":System.Array.type(UnityEngine.Vector2),"ps":0},{"n":"a","pt":$n[0].Int32,"ps":1},{"n":"b","pt":$n[0].Int32,"ps":2},{"n":"len","pt":$n[0].Single,"ps":3}],"sn":"Stick","rt":$n[0].Void,"p":[System.Array.type(UnityEngine.Vector2),$n[0].Int32,$n[0].Int32,$n[0].Single]},{"a":1,"n":"TryHit","t":8,"pi":[{"n":"c","pt":$n[5].ControlWhalePLA.Char,"ps":0}],"sn":"TryHit","rt":$n[0].Void,"p":[$n[5].ControlWhalePLA.Char]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateAlive","t":8,"pi":[{"n":"c","pt":$n[5].ControlWhalePLA.Char,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1}],"sn":"UpdateAlive","rt":$n[0].Void,"p":[$n[5].ControlWhalePLA.Char,$n[0].Single]},{"a":1,"n":"UpdateAmbient","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateAmbient","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateCamera","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateCamera","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateChars","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateChars","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateDead","t":8,"pi":[{"n":"c","pt":$n[5].ControlWhalePLA.Char,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1}],"sn":"UpdateDead","rt":$n[0].Void,"p":[$n[5].ControlWhalePLA.Char,$n[0].Single]},{"a":1,"n":"UpdateFish","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateFish","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateHud","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateHud","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateParticles","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateParticles","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateTutorial","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateTutorial","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateUpgrade","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateUpgrade","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateWeeds","t":8,"sn":"UpdateWeeds","rt":$n[0].Void},{"a":1,"n":"UpdateWhale","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateWhale","rt":$n[0].Void,"p":[$n[0].Single]},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BGM", 0, "Control Whale")],"a":2,"n":"BGM","t":4,"rt":$n[3].AudioClip,"sn":"BGM"},{"a":1,"n":"BackTint","is":true,"t":4,"rt":$n[3].Color,"sn":"BackTint","ro":true},{"a":1,"n":"BloodColor","is":true,"t":4,"rt":$n[3].Color,"sn":"BloodColor","ro":true},{"a":1,"n":"BoneA","is":true,"t":4,"rt":$n[0].Array.type(System.Int32),"sn":"BoneA","ro":true},{"a":1,"n":"BoneB","is":true,"t":4,"rt":$n[0].Array.type(System.Int32),"sn":"BoneB","ro":true},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("End Time (s, 0 = off)", 7, "Control Whale", false, null)],"a":2,"n":"EndTime","t":4,"rt":$n[0].Single,"sn":"EndTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ImgBack","is":true,"t":4,"rt":$n[0].Array.type(System.Boolean),"sn":"ImgBack","ro":true},{"a":1,"n":"ImgBone","is":true,"t":4,"rt":$n[0].Array.type(System.Int32),"sn":"ImgBone","ro":true},{"a":1,"n":"ImgPart","is":true,"t":4,"rt":$n[0].Array.type(System.Int32),"sn":"ImgPart","ro":true},{"a":1,"n":"K","is":true,"t":4,"rt":$n[0].Single,"sn":"K","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"NBones","is":true,"t":4,"rt":$n[0].Int32,"sn":"NBones","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"NP","is":true,"t":4,"rt":$n[0].Int32,"sn":"NP","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PAnkleB","is":true,"t":4,"rt":$n[0].Int32,"sn":"PAnkleB","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PAnkleF","is":true,"t":4,"rt":$n[0].Int32,"sn":"PAnkleF","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PElbowB","is":true,"t":4,"rt":$n[0].Int32,"sn":"PElbowB","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PElbowF","is":true,"t":4,"rt":$n[0].Int32,"sn":"PElbowF","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PHandB","is":true,"t":4,"rt":$n[0].Int32,"sn":"PHandB","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PHandF","is":true,"t":4,"rt":$n[0].Int32,"sn":"PHandF","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PHead","is":true,"t":4,"rt":$n[0].Int32,"sn":"PHead","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PHip","is":true,"t":4,"rt":$n[0].Int32,"sn":"PHip","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PKneeB","is":true,"t":4,"rt":$n[0].Int32,"sn":"PKneeB","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PKneeF","is":true,"t":4,"rt":$n[0].Int32,"sn":"PKneeF","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PShoulder","is":true,"t":4,"rt":$n[0].Int32,"sn":"PShoulder","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"SegJointX","is":true,"t":4,"rt":$n[0].Array.type(System.Single),"sn":"SegJointX","ro":true},{"a":1,"n":"SegRad","is":true,"t":4,"rt":$n[0].Array.type(System.Single),"sn":"SegRad","ro":true},{"a":1,"n":"SpineY","is":true,"t":4,"rt":$n[0].Single,"sn":"SpineY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ambientT","t":4,"rt":$n[0].Single,"sn":"ambientT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"baseSurfaceY","t":4,"rt":$n[0].Single,"sn":"baseSurfaceY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bgmSource","t":4,"rt":$n[3].AudioSource,"sn":"bgmSource"},{"at":[new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"bgmVolume","t":4,"rt":$n[0].Single,"sn":"bgmVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bloodChunkSprite","t":4,"rt":$n[3].Sprite,"sn":"bloodChunkSprite"},{"a":2,"n":"bloodSprite","t":4,"rt":$n[3].Sprite,"sn":"bloodSprite"},{"a":2,"n":"bubbleSprite","t":4,"rt":$n[3].Sprite,"sn":"bubbleSprite"},{"a":1,"n":"bubbleTimer","t":4,"rt":$n[0].Single,"sn":"bubbleTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"cam","t":4,"rt":$n[3].Vector2,"sn":"cam"},{"a":1,"n":"camInit","t":4,"rt":$n[0].Boolean,"sn":"camInit","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HeaderAttribute("Refs")],"a":2,"n":"canvasRect","t":4,"rt":$n[3].RectTransform,"sn":"canvasRect"},{"a":1,"n":"canvasSize","t":4,"rt":$n[3].Vector2,"sn":"canvasSize"},{"a":2,"n":"charRoot","t":4,"rt":$n[3].RectTransform,"sn":"charRoot"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Melon size", 6, "Control Whale", false, null)],"a":2,"n":"charScale","t":4,"rt":$n[0].Single,"sn":"charScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"chars","t":4,"rt":$n[4].List$1(MelonAd.ControlWhalePLA.Char),"sn":"chars","ro":true},{"a":1,"n":"circC","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"circC","ro":true},{"a":1,"n":"circR","t":4,"rt":$n[0].Array.type(System.Single),"sn":"circR","ro":true},{"at":[new UnityEngine.HeaderAttribute("Sound")],"a":2,"n":"clickSfx","t":4,"rt":$n[3].AudioClip,"sn":"clickSfx"},{"a":2,"n":"deathSfx","t":4,"rt":$n[4].List$1(UnityEngine.AudioClip),"sn":"deathSfx"},{"a":2,"n":"digitOnes","t":4,"rt":$n[2].Image,"sn":"digitOnes"},{"a":2,"n":"digitTens","t":4,"rt":$n[2].Image,"sn":"digitTens"},{"at":[new UnityEngine.HeaderAttribute("Sprites")],"a":2,"n":"digits","t":4,"rt":$n[4].List$1(UnityEngine.Sprite),"sn":"digits"},{"a":1,"n":"elapsed","t":4,"rt":$n[0].Single,"sn":"elapsed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"fishRoot","t":4,"rt":$n[3].RectTransform,"sn":"fishRoot"},{"a":2,"n":"fishSprite","t":4,"rt":$n[3].Sprite,"sn":"fishSprite"},{"a":1,"n":"fishes","t":4,"rt":$n[4].List$1(MelonAd.ControlWhalePLA.Fish),"sn":"fishes","ro":true},{"a":2,"n":"fxRoot","t":4,"rt":$n[3].RectTransform,"sn":"fxRoot"},{"a":2,"n":"groundY","t":4,"rt":$n[0].Single,"sn":"groundY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"heading","t":4,"rt":$n[0].Single,"sn":"heading","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hintCatch","t":4,"rt":$n[2].Image,"sn":"hintCatch"},{"a":1,"n":"hintCatchT","t":4,"rt":$n[0].Single,"sn":"hintCatchT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hintControl","t":4,"rt":$n[2].Image,"sn":"hintControl"},{"a":2,"n":"hitSfx","t":4,"rt":$n[3].AudioClip,"sn":"hitSfx"},{"a":2,"n":"hud","t":4,"rt":$n[3].RectTransform,"sn":"hud"},{"a":1,"n":"hudAlpha","t":4,"rt":$n[0].Single,"sn":"hudAlpha","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hudIcon","t":4,"rt":$n[2].Image,"sn":"hudIcon"},{"a":1,"n":"hudPop","t":4,"rt":$n[0].Single,"sn":"hudPop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"inAir","t":4,"rt":$n[0].Boolean,"sn":"inAir","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"inDir","t":4,"rt":$n[3].Vector2,"sn":"inDir"},{"a":1,"n":"inMag","t":4,"rt":$n[0].Single,"sn":"inMag","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"jawAngle","t":4,"rt":$n[0].Single,"sn":"jawAngle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"jawSnap","t":4,"rt":$n[0].Single,"sn":"jawSnap","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"joints","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"joints","ro":true},{"a":2,"n":"joyBase","t":4,"rt":$n[3].RectTransform,"sn":"joyBase"},{"a":1,"n":"joyCenter","t":4,"rt":$n[3].Vector2,"sn":"joyCenter"},{"a":2,"n":"joyKnob","t":4,"rt":$n[3].RectTransform,"sn":"joyKnob"},{"a":1,"n":"joyRadius","t":4,"rt":$n[0].Single,"sn":"joyRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"kills","t":4,"rt":$n[0].Int32,"sn":"kills","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"lastInputTime","t":4,"rt":$n[0].Single,"sn":"lastInputTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lastTrail","t":4,"rt":$n[3].Vector2,"sn":"lastTrail"},{"at":[new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"melonSkinChance","t":4,"rt":$n[0].Single,"sn":"melonSkinChance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"minAlive","t":4,"rt":$n[0].Int32,"sn":"minAlive","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"minWorldHalf","t":4,"rt":$n[0].Single,"sn":"minWorldHalf","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mouthPos","t":4,"rt":$n[3].Vector2,"sn":"mouthPos"},{"a":1,"n":"nextParticle","t":4,"rt":$n[0].Int32,"sn":"nextParticle","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"nextSfx","t":4,"rt":$n[0].Int32,"sn":"nextSfx","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"particles","t":4,"rt":$n[4].List$1(MelonAd.ControlWhalePLA.Particle),"sn":"particles","ro":true},{"a":1,"n":"pressing","t":4,"rt":$n[0].Boolean,"sn":"pressing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"segRoll","t":4,"rt":$n[0].Array.type(System.Single),"sn":"segRoll","ro":true},{"a":2,"n":"sfxSources","t":4,"rt":$n[4].List$1(UnityEngine.AudioSource),"sn":"sfxSources"},{"at":[new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"sfxVolume","t":4,"rt":$n[0].Single,"sn":"sfxVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"shake","t":4,"rt":$n[0].Single,"sn":"shake","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"skinRects","t":4,"rt":$n[4].List$1(UnityEngine.Vector4),"sn":"skinRects"},{"at":[new UnityEngine.HeaderAttribute("Characters: 9 sprites + 9 template rects (x, y, w, h; y down) per skin"),new UnityEngine.TooltipAttribute("Part order: head, body, body_mid, body_down, up_arm, down_arm, up_leg, down_leg, foot")],"a":2,"n":"skinSprites","t":4,"rt":$n[4].List$1(UnityEngine.Sprite),"sn":"skinSprites"},{"a":1,"n":"skins","t":4,"rt":$n[4].List$1(MelonAd.ControlWhalePLA.Skin),"sn":"skins","ro":true},{"a":2,"n":"skyStrip","t":4,"rt":$n[3].RectTransform,"sn":"skyStrip"},{"a":1,"n":"spawnTimer","t":4,"rt":$n[0].Single,"sn":"spawnTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"spd","t":4,"rt":$n[0].Single,"sn":"spd","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"startMelons","t":4,"rt":$n[0].Int32,"sn":"startMelons","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"started","t":4,"rt":$n[0].Boolean,"sn":"started","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"state","t":4,"rt":$n[5].ControlWhalePLA.State,"sn":"state","box":function ($v) { return Bridge.box($v, MelonAd.ControlWhalePLA.State, System.Enum.toStringFn(MelonAd.ControlWhalePLA.State));}},{"a":2,"n":"surfaceLine","t":4,"rt":$n[3].RectTransform,"sn":"surfaceLine"},{"at":[new UnityEngine.HeaderAttribute("Level")],"a":2,"n":"surfaceY","t":4,"rt":$n[0].Single,"sn":"surfaceY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Melons in the goal text", 1, "Control Whale", false, null)],"a":2,"n":"targetCount","t":4,"rt":$n[0].Int32,"sn":"targetCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"targetTimeScale","t":4,"rt":$n[0].Single,"sn":"targetTimeScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"timeScale","t":4,"rt":$n[0].Single,"sn":"timeScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"trail","t":4,"rt":$n[4].List$1(UnityEngine.Vector2),"sn":"trail","ro":true},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Whale turn speed (deg/s)", 4, "Control Whale", false, null)],"a":2,"n":"turnSpeed","t":4,"rt":$n[0].Single,"sn":"turnSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"tutAlpha","t":4,"rt":$n[0].Single,"sn":"tutAlpha","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"tutAngle","t":4,"rt":$n[0].Single,"sn":"tutAngle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"tutHand","t":4,"rt":$n[3].RectTransform,"sn":"tutHand"},{"a":2,"n":"tutKnob","t":4,"rt":$n[3].RectTransform,"sn":"tutKnob"},{"a":2,"n":"tutRing","t":4,"rt":$n[3].RectTransform,"sn":"tutRing"},{"a":2,"n":"uiRoot","t":4,"rt":$n[3].RectTransform,"sn":"uiRoot"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Show UPGRADE at kill #", 2, "Control Whale", false, null)],"a":2,"n":"upgradeAt","t":4,"rt":$n[0].Int32,"sn":"upgradeAt","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"upgradeCard","t":4,"rt":$n[3].RectTransform,"sn":"upgradeCard"},{"a":1,"n":"upgradeDelay","t":4,"rt":$n[0].Single,"sn":"upgradeDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"upgradeDim","t":4,"rt":$n[2].Image,"sn":"upgradeDim"},{"a":2,"n":"upgradeFinger","t":4,"rt":$n[3].RectTransform,"sn":"upgradeFinger"},{"a":2,"n":"upgradePanel","t":4,"rt":$n[3].GameObject,"sn":"upgradePanel"},{"a":2,"n":"upgradeSfx","t":4,"rt":$n[3].AudioClip,"sn":"upgradeSfx"},{"a":1,"n":"upgradeT","t":4,"rt":$n[0].Single,"sn":"upgradeT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"waterStrip","t":4,"rt":$n[3].RectTransform,"sn":"waterStrip"},{"a":2,"n":"weedBackRoot","t":4,"rt":$n[3].RectTransform,"sn":"weedBackRoot"},{"a":2,"n":"weedFrontRoot","t":4,"rt":$n[3].RectTransform,"sn":"weedFrontRoot"},{"a":2,"n":"weedSmallA","t":4,"rt":$n[3].Sprite,"sn":"weedSmallA"},{"a":2,"n":"weedSmallB","t":4,"rt":$n[3].Sprite,"sn":"weedSmallB"},{"a":2,"n":"weedTall","t":4,"rt":$n[3].Sprite,"sn":"weedTall"},{"a":1,"n":"weeds","t":4,"rt":$n[4].List$1(MelonAd.ControlWhalePLA.Weed),"sn":"weeds","ro":true},{"a":1,"n":"whaleHead","t":4,"rt":$n[3].RectTransform,"sn":"whaleHead"},{"a":1,"n":"whaleJaw","t":4,"rt":$n[3].RectTransform,"sn":"whaleJaw"},{"a":1,"n":"whalePos","t":4,"rt":$n[3].Vector2,"sn":"whalePos"},{"a":2,"n":"whaleRects","t":4,"rt":$n[4].List$1(UnityEngine.Vector4),"sn":"whaleRects"},{"a":2,"n":"whaleRoot","t":4,"rt":$n[3].RectTransform,"sn":"whaleRoot"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Whale size", 5, "Control Whale", false, null)],"a":2,"n":"whaleScale","t":4,"rt":$n[0].Single,"sn":"whaleScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"whaleSeg","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"whaleSeg","ro":true},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Whale speed", 3, "Control Whale", false, null)],"a":2,"n":"whaleSpeed","t":4,"rt":$n[0].Single,"sn":"whaleSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Whale: head_up, head_down, b_0..b_5 + template rects")],"a":2,"n":"whaleSprites","t":4,"rt":$n[4].List$1(UnityEngine.Sprite),"sn":"whaleSprites"},{"a":1,"n":"whaleVel","t":4,"rt":$n[3].Vector2,"sn":"whaleVel"},{"a":2,"n":"world","t":4,"rt":$n[3].RectTransform,"sn":"world"},{"a":1,"n":"worldHalf","t":4,"rt":$n[0].Single,"sn":"worldHalf","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MelonAd.ControlWhalePLA end.*/

    /*MelonAd.ControlWhalePLA+Skin start.*/
    $m("MelonAd.ControlWhalePLA.Skin", function () { return {"td":$n[5].ControlWhalePLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"T","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"T","ro":true},{"a":2,"n":"index","t":4,"rt":$n[0].Int32,"sn":"index","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"rest","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"rest","ro":true},{"a":2,"n":"shoulderH","t":4,"rt":$n[0].Single,"sn":"shoulderH","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"stand","t":4,"rt":$n[0].Single,"sn":"stand","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MelonAd.ControlWhalePLA+Skin end.*/

    /*MelonAd.ControlWhalePLA+Char start.*/
    $m("MelonAd.ControlWhalePLA.Char", function () { return {"td":$n[5].ControlWhalePLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"alpha","t":4,"rt":$n[0].Single,"sn":"alpha","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"baseY","t":4,"rt":$n[0].Single,"sn":"baseY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bleedT","t":4,"rt":$n[0].Single,"sn":"bleedT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"dead","t":4,"rt":$n[0].Boolean,"sn":"dead","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"deadT","t":4,"rt":$n[0].Single,"sn":"deadT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"f","t":4,"rt":$n[0].Single,"sn":"f","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"fading","t":4,"rt":$n[0].Boolean,"sn":"fading","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"fearT","t":4,"rt":$n[0].Single,"sn":"fearT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"gfx","t":4,"rt":System.Array.type(UnityEngine.UI.Image),"sn":"gfx","ro":true},{"a":2,"n":"img","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"img","ro":true},{"a":2,"n":"p","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"p","ro":true},{"a":2,"n":"phase","t":4,"rt":$n[0].Single,"sn":"phase","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"pos","t":4,"rt":$n[3].Vector2,"sn":"pos"},{"a":2,"n":"prev","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"prev","ro":true},{"a":2,"n":"root","t":4,"rt":$n[3].RectTransform,"sn":"root"},{"a":2,"n":"s","t":4,"rt":$n[0].Single,"sn":"s","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"skin","t":4,"rt":$n[5].ControlWhalePLA.Skin,"sn":"skin"},{"a":2,"n":"speed","t":4,"rt":$n[0].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"turnT","t":4,"rt":$n[0].Single,"sn":"turnT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"type","t":4,"rt":$n[0].Int32,"sn":"type","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"v","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"v","ro":true}]}; }, $n);
    /*MelonAd.ControlWhalePLA+Char end.*/

    /*MelonAd.ControlWhalePLA+Fish start.*/
    $m("MelonAd.ControlWhalePLA.Fish", function () { return {"td":$n[5].ControlWhalePLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"baseY","t":4,"rt":$n[0].Single,"sn":"baseY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"pos","t":4,"rt":$n[3].Vector2,"sn":"pos"},{"a":2,"n":"r","t":4,"rt":$n[3].RectTransform,"sn":"r"},{"a":2,"n":"size","t":4,"rt":$n[0].Single,"sn":"size","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"vx","t":4,"rt":$n[0].Single,"sn":"vx","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MelonAd.ControlWhalePLA+Fish end.*/

    /*MelonAd.ControlWhalePLA+Weed start.*/
    $m("MelonAd.ControlWhalePLA.Weed", function () { return {"td":$n[5].ControlWhalePLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"amp","t":4,"rt":$n[0].Single,"sn":"amp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"phase","t":4,"rt":$n[0].Single,"sn":"phase","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"r","t":4,"rt":$n[3].RectTransform,"sn":"r"}]}; }, $n);
    /*MelonAd.ControlWhalePLA+Weed end.*/

    /*MelonAd.ControlWhalePLA+Particle start.*/
    $m("MelonAd.ControlWhalePLA.Particle", function () { return {"td":$n[5].ControlWhalePLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"active","t":4,"rt":$n[0].Boolean,"sn":"active","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"c0","t":4,"rt":$n[3].Color,"sn":"c0"},{"a":2,"n":"c1","t":4,"rt":$n[3].Color,"sn":"c1"},{"a":2,"n":"drag","t":4,"rt":$n[0].Single,"sn":"drag","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"dur","t":4,"rt":$n[0].Single,"sn":"dur","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"grav","t":4,"rt":$n[0].Single,"sn":"grav","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"img","t":4,"rt":$n[2].Image,"sn":"img"},{"a":2,"n":"r","t":4,"rt":$n[3].RectTransform,"sn":"r"},{"a":2,"n":"rot","t":4,"rt":$n[0].Single,"sn":"rot","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"s0","t":4,"rt":$n[0].Single,"sn":"s0","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"s1","t":4,"rt":$n[0].Single,"sn":"s1","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"spin","t":4,"rt":$n[0].Single,"sn":"spin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"vel","t":4,"rt":$n[3].Vector2,"sn":"vel"}]}; }, $n);
    /*MelonAd.ControlWhalePLA+Particle end.*/

    /*MelonAd.ControlWhalePLA+State start.*/
    $m("MelonAd.ControlWhalePLA.State", function () { return {"td":$n[5].ControlWhalePLA,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Play","is":true,"t":4,"rt":$n[5].ControlWhalePLA.State,"sn":"Play","box":function ($v) { return Bridge.box($v, MelonAd.ControlWhalePLA.State, System.Enum.toStringFn(MelonAd.ControlWhalePLA.State));}},{"a":2,"n":"Tutorial","is":true,"t":4,"rt":$n[5].ControlWhalePLA.State,"sn":"Tutorial","box":function ($v) { return Bridge.box($v, MelonAd.ControlWhalePLA.State, System.Enum.toStringFn(MelonAd.ControlWhalePLA.State));}},{"a":2,"n":"Upgrade","is":true,"t":4,"rt":$n[5].ControlWhalePLA.State,"sn":"Upgrade","box":function ($v) { return Bridge.box($v, MelonAd.ControlWhalePLA.State, System.Enum.toStringFn(MelonAd.ControlWhalePLA.State));}}]}; }, $n);
    /*MelonAd.ControlWhalePLA+State end.*/

    /*MelonAd.Sfx start.*/
    $m("MelonAd.Sfx", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Complete","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Complete","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}},{"a":2,"n":"Doc","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Doc","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}},{"a":2,"n":"Door","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Door","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}},{"a":2,"n":"Fail","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Fail","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}},{"a":2,"n":"Fire","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Fire","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}},{"a":2,"n":"Flame","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Flame","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}},{"a":2,"n":"Hurt","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Hurt","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}},{"a":2,"n":"Jar","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Jar","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}},{"a":2,"n":"Kis","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Kis","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}},{"a":2,"n":"Music","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Music","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}},{"a":2,"n":"Ohog","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Ohog","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}},{"a":2,"n":"Rain","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Rain","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}},{"a":2,"n":"Thunder","is":true,"t":4,"rt":$n[5].Sfx,"sn":"Thunder","box":function ($v) { return Bridge.box($v, MelonAd.Sfx, System.Enum.toStringFn(MelonAd.Sfx));}}]}; }, $n);
    /*MelonAd.Sfx end.*/

    /*MelonAd.AudioManager start.*/
    $m("MelonAd.AudioManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"IsPlaying","t":8,"pi":[{"n":"s","pt":$n[5].Sfx,"ps":0}],"sn":"IsPlaying","rt":$n[0].Boolean,"p":[$n[5].Sfx],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"Play","t":8,"pi":[{"n":"s","pt":$n[5].Sfx,"ps":0}],"sn":"Play","rt":$n[0].Void,"p":[$n[5].Sfx]},{"a":2,"n":"PlayIfIdle","t":8,"pi":[{"n":"s","pt":$n[5].Sfx,"ps":0}],"sn":"PlayIfIdle","rt":$n[0].Void,"p":[$n[5].Sfx]},{"a":2,"n":"PlayOverlap","t":8,"pi":[{"n":"s","pt":$n[5].Sfx,"ps":0}],"sn":"PlayOverlap","rt":$n[0].Void,"p":[$n[5].Sfx]},{"a":2,"n":"Stop","t":8,"pi":[{"n":"s","pt":$n[5].Sfx,"ps":0}],"sn":"Stop","rt":$n[0].Void,"p":[$n[5].Sfx]},{"a":2,"n":"I","is":true,"t":4,"rt":$n[5].AudioManager,"sn":"I"},{"at":[new UnityEngine.HeaderAttribute("Result")],"a":2,"n":"complete","t":4,"rt":$n[3].AudioClip,"sn":"complete"},{"a":2,"n":"doc","t":4,"rt":$n[3].AudioClip,"sn":"doc"},{"a":2,"n":"door","t":4,"rt":$n[3].AudioClip,"sn":"door"},{"a":2,"n":"fail","t":4,"rt":$n[3].AudioClip,"sn":"fail"},{"a":2,"n":"fire","t":4,"rt":$n[3].AudioClip,"sn":"fire"},{"a":2,"n":"flame","t":4,"rt":$n[3].AudioClip,"sn":"flame"},{"a":2,"n":"hurt","t":4,"rt":$n[3].AudioClip,"sn":"hurt"},{"a":2,"n":"jar","t":4,"rt":$n[3].AudioClip,"sn":"jar"},{"a":2,"n":"kis","t":4,"rt":$n[3].AudioClip,"sn":"kis"},{"a":2,"n":"music","t":4,"rt":$n[3].AudioClip,"sn":"music"},{"a":2,"n":"ohog","t":4,"rt":$n[3].AudioClip,"sn":"ohog"},{"a":2,"n":"rain","t":4,"rt":$n[3].AudioClip,"sn":"rain"},{"at":[new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"rainVolume","t":4,"rt":$n[0].Single,"sn":"rainVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"sources","t":4,"rt":System.Array.type(UnityEngine.AudioSource),"sn":"sources"},{"at":[new UnityEngine.HeaderAttribute("Storm")],"a":2,"n":"thunder","t":4,"rt":$n[3].AudioClip,"sn":"thunder"}]}; }, $n);
    /*MelonAd.AudioManager end.*/

    /*MelonAd.GameConfig start.*/
    $m("MelonAd.GameConfig", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"I","is":true,"t":4,"rt":$n[5].GameConfig,"sn":"I"},{"a":2,"n":"androidLink","t":4,"rt":$n[0].String,"sn":"androidLink"},{"a":2,"n":"failPopupDelay","t":4,"rt":$n[0].Single,"sn":"failPopupDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"flameRate","t":4,"rt":$n[0].Single,"sn":"flameRate","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"iosLink","t":4,"rt":$n[0].String,"sn":"iosLink"},{"a":2,"n":"pinTapRadius","t":4,"rt":$n[0].Single,"sn":"pinTapRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"retries","t":4,"rt":$n[0].Int32,"sn":"retries","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"rifleBurstAfterPin","t":4,"rt":$n[0].Single,"sn":"rifleBurstAfterPin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"rifleInterval","t":4,"rt":$n[0].Single,"sn":"rifleInterval","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Show tutorial fingers", 6, "Tutorial", false, null)],"a":2,"n":"showTutorial","t":4,"rt":$n[0].Boolean,"sn":"showTutorial","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*MelonAd.GameConfig end.*/

    /*MelonAd.GameState start.*/
    $m("MelonAd.GameState", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Fail","is":true,"t":4,"rt":$n[5].GameState,"sn":"Fail","box":function ($v) { return Bridge.box($v, MelonAd.GameState, System.Enum.toStringFn(MelonAd.GameState));}},{"a":2,"n":"Run","is":true,"t":4,"rt":$n[5].GameState,"sn":"Run","box":function ($v) { return Bridge.box($v, MelonAd.GameState, System.Enum.toStringFn(MelonAd.GameState));}},{"a":2,"n":"Win","is":true,"t":4,"rt":$n[5].GameState,"sn":"Win","box":function ($v) { return Bridge.box($v, MelonAd.GameState, System.Enum.toStringFn(MelonAd.GameState));}}]}; }, $n);
    /*MelonAd.GameState end.*/

    /*MelonAd.GameManager start.*/
    $m("MelonAd.GameManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"BeginRound","t":8,"sn":"BeginRound","rt":$n[0].Void},{"a":1,"n":"ConfirmWin","t":8,"sn":"ConfirmWin","rt":$n[1].IEnumerator},{"a":1,"n":"DoWin","t":8,"sn":"DoWin","rt":$n[0].Void},{"a":1,"n":"FixedUpdate","t":8,"sn":"FixedUpdate","rt":$n[0].Void},{"a":1,"n":"HideFingers","t":8,"sn":"HideFingers","rt":$n[0].Void},{"a":2,"n":"OnExitReached","t":8,"sn":"OnExitReached","rt":$n[0].Void},{"a":2,"n":"OnFailButton","t":8,"sn":"OnFailButton","rt":$n[0].Void},{"a":2,"n":"OnManDied","t":8,"sn":"OnManDied","rt":$n[0].Void},{"a":1,"n":"OnPointerDown","t":8,"pi":[{"n":"p","pt":$n[3].Vector2,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[3].Vector2]},{"a":2,"n":"OnTimeUp","t":8,"sn":"OnTimeUp","rt":$n[0].Void},{"a":1,"n":"RemovePin","t":8,"pi":[{"n":"pin","pt":$n[5].Pin,"ps":0}],"sn":"RemovePin","rt":$n[0].Void,"p":[$n[5].Pin]},{"a":1,"n":"ScreenToWorld","t":8,"pi":[{"n":"sp","pt":$n[3].Vector3,"ps":0}],"sn":"ScreenToWorld","rt":$n[3].Vector2,"p":[$n[3].Vector3]},{"a":1,"n":"SetDragFingerAlpha","t":8,"pi":[{"n":"a","pt":$n[0].Single,"ps":0}],"sn":"SetDragFingerAlpha","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"ShowFailLater","t":8,"sn":"ShowFailLater","rt":$n[1].IEnumerator},{"a":1,"n":"ShowWinLater","t":8,"sn":"ShowWinLater","rt":$n[1].IEnumerator},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"StartDrag","t":8,"pi":[{"n":"g","pt":$n[5].Grabbable,"ps":0},{"n":"p","pt":$n[3].Vector2,"ps":1}],"sn":"StartDrag","rt":$n[0].Void,"p":[$n[5].Grabbable,$n[3].Vector2]},{"a":1,"n":"TutorialOn","t":8,"sn":"TutorialOn","rt":$n[0].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateTutorial","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateTutorial","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"WorldScale","t":8,"sn":"WorldScale","rt":$n[0].Single,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ZoomToExit","t":8,"sn":"ZoomToExit","rt":$n[1].IEnumerator},{"a":2,"n":"IsDragging","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsDragging","t":8,"rt":$n[0].Boolean,"fg":"IsDragging","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsDragging"},{"a":2,"n":"State","t":16,"rt":$n[5].GameState,"g":{"a":2,"n":"get_State","t":8,"rt":$n[5].GameState,"fg":"State","box":function ($v) { return Bridge.box($v, MelonAd.GameState, System.Enum.toStringFn(MelonAd.GameState));}},"s":{"a":1,"n":"set_State","t":8,"p":[$n[5].GameState],"rt":$n[0].Void,"fs":"State"},"fn":"State"},{"a":2,"n":"I","is":true,"t":4,"rt":$n[5].GameManager,"sn":"I"},{"a":2,"n":"cam","t":4,"rt":$n[3].Camera,"sn":"cam"},{"at":[new UnityEngine.TooltipAttribute("Invisible full-screen CTA shown on time-out / fail / win (no auto redirect).")],"a":2,"n":"cta","t":4,"rt":$n[5].CtaOverlay,"sn":"cta"},{"a":2,"n":"dragDamping","t":4,"rt":$n[0].Single,"sn":"dragDamping","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"dragFinger","t":4,"rt":$n[3].Transform,"sn":"dragFinger"},{"a":2,"n":"dragFingerSprite","t":4,"rt":$n[3].SpriteRenderer,"sn":"dragFingerSprite"},{"at":[new UnityEngine.HeaderAttribute("Drag spring (Box2D mouse joint defaults)")],"a":2,"n":"dragFrequency","t":4,"rt":$n[0].Single,"sn":"dragFrequency","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"dragGrab","t":4,"rt":$n[5].Grabbable,"sn":"dragGrab"},{"a":1,"n":"dragHintActive","t":4,"rt":$n[0].Boolean,"sn":"dragHintActive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"dragMaxForce","t":4,"rt":$n[0].Single,"sn":"dragMaxForce","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"dragStart","t":4,"rt":$n[3].Vector3,"sn":"dragStart"},{"a":1,"n":"dragT","t":4,"rt":$n[0].Single,"sn":"dragT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"dragTarget","t":4,"rt":$n[3].Vector2,"sn":"dragTarget"},{"a":1,"n":"firstRound","t":4,"rt":$n[0].Boolean,"sn":"firstRound","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HeaderAttribute("Scene refs")],"a":2,"n":"level","t":4,"rt":$n[5].LevelRefs,"sn":"level"},{"a":1,"n":"musicStarted","t":4,"rt":$n[0].Boolean,"sn":"musicStarted","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"pickMask","t":4,"rt":$n[3].LayerMask,"sn":"pickMask"},{"a":1,"n":"retriesUsed","t":4,"rt":$n[0].Int32,"sn":"retriesUsed","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"tapFinger","t":4,"rt":$n[3].Transform,"sn":"tapFinger"},{"at":[new UnityEngine.HeaderAttribute("Tutorial")],"a":2,"n":"tapFingerOffset","t":4,"rt":$n[3].Vector2,"sn":"tapFingerOffset"},{"a":1,"n":"tapT","t":4,"rt":$n[0].Single,"sn":"tapT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"ui","t":4,"rt":$n[5].UIController,"sn":"ui"},{"a":2,"n":"winFocus","t":4,"rt":$n[3].Vector2,"sn":"winFocus"},{"a":1,"n":"winPending","t":4,"rt":$n[0].Boolean,"sn":"winPending","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.TooltipAttribute("Seconds after reaching the exit before the WIN popup slides in.")],"a":2,"n":"winPopupDelay","t":4,"rt":$n[0].Single,"sn":"winPopupDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Win zoom (original: scale 0.38 -> 0.58 centred on the exit)")],"a":2,"n":"winZoom","t":4,"rt":$n[0].Single,"sn":"winZoom","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"winZoomDuration","t":4,"rt":$n[0].Single,"sn":"winZoomDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"zoomPos0","t":4,"rt":$n[3].Vector2,"sn":"zoomPos0"},{"a":2,"n":"zoomRoot","t":4,"rt":$n[3].RectTransform,"sn":"zoomRoot"},{"a":1,"n":"zoomRoutine","t":4,"rt":$n[3].Coroutine,"sn":"zoomRoutine"},{"a":1,"n":"zoomScale0","t":4,"rt":$n[3].Vector3,"sn":"zoomScale0"},{"a":1,"backing":true,"n":"<State>k__BackingField","t":4,"rt":$n[5].GameState,"sn":"State","box":function ($v) { return Bridge.box($v, MelonAd.GameState, System.Enum.toStringFn(MelonAd.GameState));}}]}; }, $n);
    /*MelonAd.GameManager end.*/

    /*MelonAd.BombModel start.*/
    $m("MelonAd.BombModel", function () { return {"nested":[$n[5].BombModel.Segment],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"segments","t":4,"rt":System.Array.type(MelonAd.BombModel.Segment),"sn":"segments"}]}; }, $n);
    /*MelonAd.BombModel end.*/

    /*MelonAd.BombModel+Segment start.*/
    $m("MelonAd.BombModel.Segment", function () { return {"td":$n[5].BombModel,"att":1056770,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"center","t":4,"rt":$n[3].Vector3,"sn":"center"},{"a":2,"n":"color","t":4,"rt":$n[3].Color,"sn":"color"},{"a":2,"n":"sides","t":4,"rt":$n[0].Int32,"sn":"sides","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"size","t":4,"rt":$n[3].Vector3,"sn":"size"},{"a":2,"n":"topRadius","t":4,"rt":$n[0].Single,"sn":"topRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MelonAd.BombModel+Segment end.*/

    /*MelonAd.BombModelGraphic start.*/
    $m("MelonAd.BombModelGraphic", function () { return {"nested":[$n[5].BombModelGraphic.Triangle],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Add","t":8,"pi":[{"n":"a","pt":$n[3].Vector3,"ps":0},{"n":"b","pt":$n[3].Vector3,"ps":1},{"n":"c","pt":$n[3].Vector3,"ps":2},{"n":"tint","pt":$n[3].Color,"ps":3}],"sn":"Add","rt":$n[0].Void,"p":[$n[3].Vector3,$n[3].Vector3,$n[3].Vector3,$n[3].Color]},{"a":2,"n":"Bind","t":8,"pi":[{"n":"model","pt":$n[5].BombModel,"ps":0}],"sn":"Bind","rt":$n[0].Void,"p":[$n[5].BombModel]},{"ov":true,"a":3,"n":"OnPopulateMesh","t":8,"pi":[{"n":"vh","pt":$n[2].VertexHelper,"ps":0}],"sn":"OnPopulateMesh","rt":$n[0].Void,"p":[$n[2].VertexHelper]},{"a":1,"n":"Rim","is":true,"t":8,"pi":[{"n":"s","pt":$n[5].BombModel.Segment,"ps":0},{"n":"index","pt":$n[0].Int32,"ps":1}],"sn":"Rim","rt":$n[3].Vector3,"p":[$n[5].BombModel.Segment,$n[0].Int32]},{"a":2,"n":"SetTurn","t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0}],"sn":"SetTurn","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"mesh","t":4,"rt":$n[4].List$1(MelonAd.BombModelGraphic.Triangle),"sn":"mesh","ro":true},{"a":1,"n":"rotation","t":4,"rt":$n[3].Quaternion,"sn":"rotation"},{"a":1,"n":"visible","t":4,"rt":$n[4].List$1(MelonAd.BombModelGraphic.Triangle),"sn":"visible","ro":true}]}; }, $n);
    /*MelonAd.BombModelGraphic end.*/

    /*MelonAd.BombModelGraphic+Triangle start.*/
    $m("MelonAd.BombModelGraphic.Triangle", function () { return {"td":$n[5].BombModelGraphic,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Depth","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_Depth","t":8,"rt":$n[0].Single,"fg":"Depth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"Depth"},{"a":2,"n":"a","t":4,"rt":$n[3].Vector3,"sn":"a"},{"a":2,"n":"b","t":4,"rt":$n[3].Vector3,"sn":"b"},{"a":2,"n":"c","t":4,"rt":$n[3].Vector3,"sn":"c"},{"a":2,"n":"tint","t":4,"rt":$n[3].Color,"sn":"tint"}]}; }, $n);
    /*MelonAd.BombModelGraphic+Triangle end.*/

    /*MelonAd.ExplosiveTapPLA start.*/
    $m("MelonAd.ExplosiveTapPLA", function () { return {"nested":[$n[5].ExplosiveTapPLA.Phase,$n[5].ExplosiveTapPLA.RigPart,$n[5].ExplosiveTapPLA.RigSkin,$n[5].ExplosiveTapPLA.Monster,$n[5].ExplosiveTapPLA.Particle],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AddDecal","t":8,"pi":[{"n":"x","pt":$n[0].Single,"ps":0}],"sn":"AddDecal","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"AliveTargets","t":8,"sn":"AliveTargets","rt":$n[4].List$1(MelonAd.ExplosiveTapPLA.Monster)},{"a":1,"n":"ApplyLayout","t":8,"pi":[{"n":"force","pt":$n[0].Boolean,"ps":0}],"sn":"ApplyLayout","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"ApplySafeArea","t":8,"sn":"ApplySafeArea","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"CanTap","t":8,"sn":"CanTap","rt":$n[0].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"CanvasSize","t":8,"sn":"CanvasSize","rt":$n[3].Vector2},{"a":1,"n":"CreateMonster","t":8,"pi":[{"n":"skin","pt":$n[0].Int32,"ps":0}],"sn":"CreateMonster","rt":$n[5].ExplosiveTapPLA.Monster,"p":[$n[0].Int32]},{"a":1,"n":"CtaAfter","t":8,"pi":[{"n":"delay","pt":$n[0].Single,"ps":0}],"sn":"CtaAfter","rt":$n[1].IEnumerator,"p":[$n[0].Single]},{"a":1,"n":"EndTimer","t":8,"sn":"EndTimer","rt":$n[1].IEnumerator},{"a":1,"n":"Explode","t":8,"pi":[{"n":"at","pt":$n[3].Vector2,"ps":0},{"n":"targets","pt":$n[4].List$1(MelonAd.ExplosiveTapPLA.Monster),"ps":1}],"sn":"Explode","rt":$n[0].Void,"p":[$n[3].Vector2,$n[4].List$1(MelonAd.ExplosiveTapPLA.Monster)]},{"a":1,"n":"FinishGame","t":8,"sn":"FinishGame","rt":$n[0].Void},{"a":1,"n":"FitBackground","t":8,"sn":"FitBackground","rt":$n[0].Void},{"a":1,"n":"FloorTop","t":8,"sn":"FloorTop","rt":$n[0].Single,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"HandAnim","t":8,"pi":[{"n":"dur","pt":$n[0].Single,"ps":0},{"n":"startTouch","pt":$n[0].Single,"ps":1},{"n":"step","pt":Function,"ps":2}],"sn":"HandAnim","rt":$n[1].IEnumerator,"p":[$n[0].Single,$n[0].Single,Function]},{"a":1,"n":"HandTutorial","t":8,"sn":"HandTutorial","rt":$n[1].IEnumerator},{"a":1,"n":"HideHand","t":8,"sn":"HideHand","rt":$n[0].Void},{"a":1,"n":"Kill","t":8,"pi":[{"n":"m","pt":$n[5].ExplosiveTapPLA.Monster,"ps":0},{"n":"from","pt":$n[3].Vector2,"ps":1}],"sn":"Kill","rt":$n[0].Void,"p":[$n[5].ExplosiveTapPLA.Monster,$n[3].Vector2]},{"a":1,"n":"LaneX","t":8,"pi":[{"n":"i","pt":$n[0].Int32,"ps":0}],"sn":"LaneX","rt":$n[0].Single,"p":[$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"NewParticle","t":8,"sn":"NewParticle","rt":$n[5].ExplosiveTapPLA.Particle},{"a":1,"n":"NextWave","t":8,"sn":"NextWave","rt":$n[1].IEnumerator},{"a":1,"n":"OnSlot","t":8,"pi":[{"n":"index","pt":$n[0].Int32,"ps":0}],"sn":"OnSlot","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"PlaceMonster","t":8,"pi":[{"n":"m","pt":$n[5].ExplosiveTapPLA.Monster,"ps":0}],"sn":"PlaceMonster","rt":$n[0].Void,"p":[$n[5].ExplosiveTapPLA.Monster]},{"a":2,"n":"PlaySfx","t":8,"pi":[{"n":"clip","pt":$n[3].AudioClip,"ps":0},{"n":"pitch","pt":$n[0].Single,"ps":1}],"sn":"PlaySfx","rt":$n[0].Void,"p":[$n[3].AudioClip,$n[0].Single]},{"a":1,"n":"Pop","t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0}],"sn":"Pop","rt":$n[1].IEnumerator,"p":[$n[3].RectTransform]},{"a":1,"n":"Select","t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0}],"sn":"Select","rt":$n[0].Void,"p":[$n[3].RectTransform]},{"a":1,"n":"SetAlpha","is":true,"t":8,"pi":[{"n":"g","pt":$n[2].Graphic,"ps":0},{"n":"a","pt":$n[0].Single,"ps":1}],"sn":"SetAlpha","rt":$n[0].Void,"p":[$n[2].Graphic,$n[0].Single]},{"a":1,"n":"SetGroupRot","t":8,"pi":[{"n":"m","pt":$n[5].ExplosiveTapPLA.Monster,"ps":0},{"n":"g","pt":$n[0].Int32,"ps":1},{"n":"z","pt":$n[0].Single,"ps":2}],"sn":"SetGroupRot","rt":$n[0].Void,"p":[$n[5].ExplosiveTapPLA.Monster,$n[0].Int32,$n[0].Single]},{"a":1,"n":"SetHandAlpha","t":8,"pi":[{"n":"a","pt":$n[0].Single,"ps":0}],"sn":"SetHandAlpha","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"SetHandScale","t":8,"pi":[{"n":"s","pt":$n[0].Single,"ps":0}],"sn":"SetHandScale","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"SlotPoint","t":8,"pi":[{"n":"slot","pt":$n[3].RectTransform,"ps":0}],"sn":"SlotPoint","rt":$n[3].Vector3,"p":[$n[3].RectTransform]},{"a":1,"n":"Spawn","t":8,"pi":[{"n":"pos","pt":$n[3].Vector2,"ps":0},{"n":"vel","pt":$n[3].Vector2,"ps":1},{"n":"dur","pt":$n[0].Single,"ps":2},{"n":"s0","pt":$n[0].Single,"ps":3},{"n":"s1","pt":$n[0].Single,"ps":4},{"n":"c0","pt":$n[3].Color,"ps":5},{"n":"c1","pt":$n[3].Color,"ps":6},{"n":"grav","pt":$n[0].Single,"ps":7},{"n":"spin","pt":$n[0].Single,"ps":8},{"n":"sp","pt":$n[3].Sprite,"ps":9}],"sn":"Spawn","rt":$n[0].Void,"p":[$n[3].Vector2,$n[3].Vector2,$n[0].Single,$n[0].Single,$n[0].Single,$n[3].Color,$n[3].Color,$n[0].Single,$n[0].Single,$n[3].Sprite]},{"a":1,"n":"SpawnWave","t":8,"pi":[{"n":"wave","pt":$n[0].Int32,"ps":0},{"n":"dropIn","pt":$n[0].Boolean,"ps":1}],"sn":"SpawnWave","rt":$n[0].Void,"p":[$n[0].Int32,$n[0].Boolean]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"ThrowBomb","t":8,"pi":[{"n":"slot","pt":$n[3].RectTransform,"ps":0},{"n":"model","pt":$n[5].BombModel,"ps":1},{"n":"targets","pt":$n[4].List$1(MelonAd.ExplosiveTapPLA.Monster),"ps":2}],"sn":"ThrowBomb","rt":$n[1].IEnumerator,"p":[$n[3].RectTransform,$n[5].BombModel,$n[4].List$1(MelonAd.ExplosiveTapPLA.Monster)]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateMonsters","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateMonsters","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateParticles","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateParticles","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateShake","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateShake","rt":$n[0].Void,"p":[$n[0].Single]},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BGM", 1, "Explosive Tap")],"a":2,"n":"BGM","t":4,"rt":$n[3].AudioClip,"sn":"BGM"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("Background", 0, "Explosive Tap")],"a":2,"n":"BGTexture","t":4,"rt":$n[3].Texture2D,"sn":"BGTexture"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("End Time (s, 0 = off)", 2, "Explosive Tap", false, null)],"a":2,"n":"EndTime","t":4,"rt":$n[0].Single,"sn":"EndTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"GArmL","is":true,"t":4,"rt":$n[0].Int32,"sn":"GArmL","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"GArmR","is":true,"t":4,"rt":$n[0].Int32,"sn":"GArmR","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"GBody","is":true,"t":4,"rt":$n[0].Int32,"sn":"GBody","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"GHead","is":true,"t":4,"rt":$n[0].Int32,"sn":"GHead","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"GLegL","is":true,"t":4,"rt":$n[0].Int32,"sn":"GLegL","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"GLegR","is":true,"t":4,"rt":$n[0].Int32,"sn":"GLegR","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"GroupCount","is":true,"t":4,"rt":$n[0].Int32,"sn":"GroupCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"ModelNames","is":true,"t":4,"rt":$n[0].Array.type(System.String),"sn":"ModelNames","ro":true},{"a":2,"n":"background","t":4,"rt":$n[2].RawImage,"sn":"background"},{"a":2,"n":"bgmSource","t":4,"rt":$n[3].AudioSource,"sn":"bgmSource"},{"at":[new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"bgmVolume","t":4,"rt":$n[0].Single,"sn":"bgmVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bombModels","t":4,"rt":$n[4].List$1(MelonAd.BombModel),"sn":"bombModels"},{"a":2,"n":"boomSfx","t":4,"rt":$n[3].AudioClip,"sn":"boomSfx"},{"a":2,"n":"canvasRect","t":4,"rt":$n[3].RectTransform,"sn":"canvasRect"},{"at":[new UnityEngine.HeaderAttribute("FX sprites")],"a":2,"n":"circle","t":4,"rt":$n[3].Sprite,"sn":"circle"},{"a":2,"n":"clickSfx","t":4,"rt":$n[3].AudioClip,"sn":"clickSfx"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("CTA delay after wave 2 tap (s)", 4, "Explosive Tap", false, null)],"a":2,"n":"ctaDelay","t":4,"rt":$n[0].Single,"sn":"ctaDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"decalRoot","t":4,"rt":$n[3].RectTransform,"sn":"decalRoot"},{"a":1,"n":"decals","t":4,"rt":$n[4].List$1(UnityEngine.UI.Image),"sn":"decals","ro":true},{"a":2,"n":"endcard","t":4,"rt":$n[3].GameObject,"sn":"endcard"},{"a":2,"n":"endcardButton","t":4,"rt":$n[2].Button,"sn":"endcardButton"},{"a":1,"n":"finished","t":4,"rt":$n[0].Boolean,"sn":"finished","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"flash","t":4,"rt":$n[2].Image,"sn":"flash"},{"a":2,"n":"floor","t":4,"rt":$n[3].RectTransform,"sn":"floor"},{"a":2,"n":"fxRoot","t":4,"rt":$n[3].RectTransform,"sn":"fxRoot"},{"at":[new UnityEngine.HeaderAttribute("Physics (canvas units)")],"a":2,"n":"gravity","t":4,"rt":$n[0].Single,"sn":"gravity","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hand","t":4,"rt":$n[3].RectTransform,"sn":"hand"},{"a":1,"n":"handActive","t":4,"rt":$n[0].Boolean,"sn":"handActive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"handImage","t":4,"rt":$n[2].Image,"sn":"handImage"},{"a":1,"n":"handRoutine","t":4,"rt":$n[3].Coroutine,"sn":"handRoutine"},{"a":2,"n":"handStepTime","t":4,"rt":$n[0].Single,"sn":"handStepTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"heightLandscape","t":4,"rt":$n[0].Single,"sn":"heightLandscape","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Monster height as a fraction of the canvas height.")],"a":2,"n":"heightPortrait","t":4,"rt":$n[0].Single,"sn":"heightPortrait","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Tutorial")],"a":2,"n":"hintDelay","t":4,"rt":$n[0].Single,"sn":"hintDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hintLabel","t":4,"rt":$n[6].TMP_Text,"sn":"hintLabel"},{"a":2,"n":"hintPill","t":4,"rt":$n[3].RectTransform,"sn":"hintPill"},{"a":2,"n":"hurtSfx","t":4,"rt":$n[3].AudioClip,"sn":"hurtSfx"},{"a":2,"n":"idleRepeat","t":4,"rt":$n[0].Single,"sn":"idleRepeat","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Idle balance wobble in degrees (ragdolls stand stiff).")],"a":2,"n":"idleWobble","t":4,"rt":$n[0].Single,"sn":"idleWobble","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"landscape","t":4,"rt":$n[0].Boolean,"sn":"landscape","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.TooltipAttribute("Lane x (0..1 of the screen width) per monster, portrait. 3 grouped left + 1 alone right.")],"a":2,"n":"laneX","t":4,"rt":$n[4].List$1(System.Single),"sn":"laneX"},{"at":[new UnityEngine.TooltipAttribute("Same, landscape (monsters stand right of the inventory).")],"a":2,"n":"laneXLandscape","t":4,"rt":$n[4].List$1(System.Single),"sn":"laneXLandscape"},{"a":1,"n":"lastScreen","t":4,"rt":$n[3].Vector2,"sn":"lastScreen"},{"a":1,"n":"lastTouchTime","t":4,"rt":$n[0].Single,"sn":"lastTouchTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"monsterRoot","t":4,"rt":$n[3].RectTransform,"sn":"monsterRoot"},{"a":1,"n":"monsters","t":4,"rt":$n[4].List$1(MelonAd.ExplosiveTapPLA.Monster),"sn":"monsters","ro":true},{"a":2,"n":"monstersPerWave","t":4,"rt":$n[0].Int32,"sn":"monstersPerWave","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"nameHeight","t":4,"rt":$n[0].Single,"sn":"nameHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"nextSfx","t":4,"rt":$n[0].Int32,"sn":"nextSfx","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"panel","t":4,"rt":$n[3].RectTransform,"sn":"panel"},{"a":1,"n":"particles","t":4,"rt":$n[4].List$1(MelonAd.ExplosiveTapPLA.Particle),"sn":"particles","ro":true},{"a":1,"n":"pendingBombs","t":4,"rt":$n[0].Int32,"sn":"pendingBombs","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"phase","t":4,"rt":$n[5].ExplosiveTapPLA.Phase,"sn":"phase","box":function ($v) { return Bridge.box($v, MelonAd.ExplosiveTapPLA.Phase, System.Enum.toStringFn(MelonAd.ExplosiveTapPLA.Phase));}},{"a":2,"n":"playButton","t":4,"rt":$n[2].Button,"sn":"playButton"},{"a":1,"n":"reserved","t":4,"rt":$n[4].List$1(MelonAd.ExplosiveTapPLA.Monster),"sn":"reserved","ro":true},{"at":[new UnityEngine.HeaderAttribute("Ragdolls (segmented, extracted from CharactersSSP prefabs by the builder)")],"a":2,"n":"rigParts","t":4,"rt":$n[4].List$1(MelonAd.ExplosiveTapPLA.RigPart),"sn":"rigParts"},{"a":2,"n":"rigSkins","t":4,"rt":$n[4].List$1(MelonAd.ExplosiveTapPLA.RigSkin),"sn":"rigSkins"},{"a":2,"n":"safeRoot","t":4,"rt":$n[3].RectTransform,"sn":"safeRoot"},{"at":[new UnityEngine.HeaderAttribute("Refs")],"a":2,"n":"scaler","t":4,"rt":$n[2].CanvasScaler,"sn":"scaler"},{"a":2,"n":"selectFrame","t":4,"rt":$n[2].Image,"sn":"selectFrame"},{"a":2,"n":"selectFrameOutset","t":4,"rt":$n[0].Single,"sn":"selectFrameOutset","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"selectSfx","t":4,"rt":$n[3].AudioClip,"sn":"selectSfx"},{"at":[new UnityEngine.HeaderAttribute("Sound")],"a":2,"n":"sfxSources","t":4,"rt":$n[4].List$1(UnityEngine.AudioSource),"sn":"sfxSources"},{"at":[new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"sfxVolume","t":4,"rt":$n[0].Single,"sn":"sfxVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"shake","t":4,"rt":$n[0].Single,"sn":"shake","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"slotIcons","t":4,"rt":$n[4].List$1(UnityEngine.UI.Image),"sn":"slotIcons"},{"a":2,"n":"slots","t":4,"rt":$n[4].List$1(UnityEngine.RectTransform),"sn":"slots"},{"a":2,"n":"square","t":4,"rt":$n[3].Sprite,"sn":"square"},{"a":2,"n":"stage","t":4,"rt":$n[3].RectTransform,"sn":"stage"},{"a":1,"n":"taps","t":4,"rt":$n[0].Int32,"sn":"taps","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Taps to clear wave 1", 3, "Explosive Tap", false, null)],"a":2,"n":"tapsWave1","t":4,"rt":$n[0].Int32,"sn":"tapsWave1","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.TooltipAttribute("Skin index per monster: wave 1 first, then wave 2.")],"a":2,"n":"waveSkins","t":4,"rt":$n[4].List$1(System.Int32),"sn":"waveSkins"},{"a":2,"n":"waveText","t":4,"rt":$n[6].TMP_Text,"sn":"waveText"}]}; }, $n);
    /*MelonAd.ExplosiveTapPLA end.*/

    /*MelonAd.ExplosiveTapPLA+Phase start.*/
    $m("MelonAd.ExplosiveTapPLA.Phase", function () { return {"td":$n[5].ExplosiveTapPLA,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Done","is":true,"t":4,"rt":$n[5].ExplosiveTapPLA.Phase,"sn":"Done","box":function ($v) { return Bridge.box($v, MelonAd.ExplosiveTapPLA.Phase, System.Enum.toStringFn(MelonAd.ExplosiveTapPLA.Phase));}},{"a":2,"n":"FinalBlast","is":true,"t":4,"rt":$n[5].ExplosiveTapPLA.Phase,"sn":"FinalBlast","box":function ($v) { return Bridge.box($v, MelonAd.ExplosiveTapPLA.Phase, System.Enum.toStringFn(MelonAd.ExplosiveTapPLA.Phase));}},{"a":2,"n":"Transition","is":true,"t":4,"rt":$n[5].ExplosiveTapPLA.Phase,"sn":"Transition","box":function ($v) { return Bridge.box($v, MelonAd.ExplosiveTapPLA.Phase, System.Enum.toStringFn(MelonAd.ExplosiveTapPLA.Phase));}},{"a":2,"n":"Wave1","is":true,"t":4,"rt":$n[5].ExplosiveTapPLA.Phase,"sn":"Wave1","box":function ($v) { return Bridge.box($v, MelonAd.ExplosiveTapPLA.Phase, System.Enum.toStringFn(MelonAd.ExplosiveTapPLA.Phase));}},{"a":2,"n":"Wave2","is":true,"t":4,"rt":$n[5].ExplosiveTapPLA.Phase,"sn":"Wave2","box":function ($v) { return Bridge.box($v, MelonAd.ExplosiveTapPLA.Phase, System.Enum.toStringFn(MelonAd.ExplosiveTapPLA.Phase));}}]}; }, $n);
    /*MelonAd.ExplosiveTapPLA+Phase end.*/

    /*MelonAd.ExplosiveTapPLA+RigPart start.*/
    $m("MelonAd.ExplosiveTapPLA.RigPart", function () { return {"td":$n[5].ExplosiveTapPLA,"att":1056770,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"flip","t":4,"rt":$n[0].Boolean,"sn":"flip","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"group","t":4,"rt":$n[0].Int32,"sn":"group","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"order","t":4,"rt":$n[0].Int32,"sn":"order","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"pos","t":4,"rt":$n[3].Vector2,"sn":"pos"},{"a":2,"n":"size","t":4,"rt":$n[3].Vector2,"sn":"size"},{"a":2,"n":"skin","t":4,"rt":$n[0].Int32,"sn":"skin","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"sprite","t":4,"rt":$n[3].Sprite,"sn":"sprite"}]}; }, $n);
    /*MelonAd.ExplosiveTapPLA+RigPart end.*/

    /*MelonAd.ExplosiveTapPLA+RigSkin start.*/
    $m("MelonAd.ExplosiveTapPLA.RigSkin", function () { return {"td":$n[5].ExplosiveTapPLA,"att":1056770,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"hipY","t":4,"rt":$n[0].Single,"sn":"hipY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"neckY","t":4,"rt":$n[0].Single,"sn":"neckY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"shoulderY","t":4,"rt":$n[0].Single,"sn":"shoulderY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"top","t":4,"rt":$n[0].Single,"sn":"top","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"width","t":4,"rt":$n[0].Single,"sn":"width","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MelonAd.ExplosiveTapPLA+RigSkin end.*/

    /*MelonAd.ExplosiveTapPLA+Monster start.*/
    $m("MelonAd.ExplosiveTapPLA.Monster", function () { return {"td":$n[5].ExplosiveTapPLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"deadTime","t":4,"rt":$n[0].Single,"sn":"deadTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"dying","t":4,"rt":$n[0].Boolean,"sn":"dying","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"entering","t":4,"rt":$n[0].Boolean,"sn":"entering","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"fragmentSpin","t":4,"rt":$n[0].Array.type(System.Single),"sn":"fragmentSpin"},{"a":2,"n":"fragmentVelocity","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"fragmentVelocity"},{"a":2,"n":"gone","t":4,"rt":$n[0].Boolean,"sn":"gone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"groups","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"groups"},{"a":2,"n":"idlePhase","t":4,"rt":$n[0].Single,"sn":"idlePhase","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"partImgs","t":4,"rt":$n[4].List$1(UnityEngine.UI.Image),"sn":"partImgs"},{"a":2,"n":"parts","t":4,"rt":$n[4].List$1(MelonAd.ExplosiveTapPLA.RigPart),"sn":"parts"},{"a":2,"n":"root","t":4,"rt":$n[3].RectTransform,"sn":"root"},{"a":2,"n":"size","t":4,"rt":$n[0].Single,"sn":"size","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"skin","t":4,"rt":$n[0].Int32,"sn":"skin","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"slotX","t":4,"rt":$n[0].Single,"sn":"slotX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"vel","t":4,"rt":$n[3].Vector2,"sn":"vel"}]}; }, $n);
    /*MelonAd.ExplosiveTapPLA+Monster end.*/

    /*MelonAd.ExplosiveTapPLA+Particle start.*/
    $m("MelonAd.ExplosiveTapPLA.Particle", function () { return {"td":$n[5].ExplosiveTapPLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"active","t":4,"rt":$n[0].Boolean,"sn":"active","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"c0","t":4,"rt":$n[3].Color,"sn":"c0"},{"a":2,"n":"c1","t":4,"rt":$n[3].Color,"sn":"c1"},{"a":2,"n":"dur","t":4,"rt":$n[0].Single,"sn":"dur","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"grav","t":4,"rt":$n[0].Single,"sn":"grav","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"img","t":4,"rt":$n[2].Image,"sn":"img"},{"a":2,"n":"r","t":4,"rt":$n[3].RectTransform,"sn":"r"},{"a":2,"n":"s0","t":4,"rt":$n[0].Single,"sn":"s0","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"s1","t":4,"rt":$n[0].Single,"sn":"s1","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"spin","t":4,"rt":$n[0].Single,"sn":"spin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"vel","t":4,"rt":$n[3].Vector2,"sn":"vel"}]}; }, $n);
    /*MelonAd.ExplosiveTapPLA+Particle end.*/

    /*MelonAd.PulseScale start.*/
    $m("MelonAd.PulseScale", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"amount","t":4,"rt":$n[0].Single,"sn":"amount","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"speed","t":4,"rt":$n[0].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MelonAd.PulseScale end.*/

    /*MelonAd.FxKind start.*/
    $m("MelonAd.FxKind", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Bubble","is":true,"t":4,"rt":$n[5].FxKind,"sn":"Bubble","box":function ($v) { return Bridge.box($v, MelonAd.FxKind, System.Enum.toStringFn(MelonAd.FxKind));}},{"a":2,"n":"Debris","is":true,"t":4,"rt":$n[5].FxKind,"sn":"Debris","box":function ($v) { return Bridge.box($v, MelonAd.FxKind, System.Enum.toStringFn(MelonAd.FxKind));}},{"a":2,"n":"FlamePuff","is":true,"t":4,"rt":$n[5].FxKind,"sn":"FlamePuff","box":function ($v) { return Bridge.box($v, MelonAd.FxKind, System.Enum.toStringFn(MelonAd.FxKind));}},{"a":2,"n":"Smoke","is":true,"t":4,"rt":$n[5].FxKind,"sn":"Smoke","box":function ($v) { return Bridge.box($v, MelonAd.FxKind, System.Enum.toStringFn(MelonAd.FxKind));}}]}; }, $n);
    /*MelonAd.FxKind end.*/

    /*MelonAd.FxManager start.*/
    $m("MelonAd.FxManager", function () { return {"nested":[$n[5].FxManager.Fx],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Blood","t":8,"pi":[{"n":"p","pt":$n[3].Vector2,"ps":0},{"n":"count","pt":$n[0].Int32,"ps":1}],"sn":"Blood","rt":$n[0].Void,"p":[$n[3].Vector2,$n[0].Int32]},{"a":2,"n":"Bubble","t":8,"pi":[{"n":"p","pt":$n[3].Vector2,"ps":0}],"sn":"Bubble","rt":$n[0].Void,"p":[$n[3].Vector2]},{"a":2,"n":"BurnPuff","t":8,"pi":[{"n":"p","pt":$n[3].Vector2,"ps":0}],"sn":"BurnPuff","rt":$n[0].Void,"p":[$n[3].Vector2]},{"a":2,"n":"ClearAll","t":8,"sn":"ClearAll","rt":$n[0].Void},{"a":1,"n":"Create","t":8,"sn":"Create","rt":$n[5].FxManager.Fx},{"a":2,"n":"Debris","t":8,"pi":[{"n":"sp","pt":$n[3].Sprite,"ps":0},{"n":"p","pt":$n[3].Vector2,"ps":1},{"n":"count","pt":$n[0].Int32,"ps":2}],"sn":"Debris","rt":$n[0].Void,"p":[$n[3].Sprite,$n[3].Vector2,$n[0].Int32]},{"a":1,"n":"RandOffset","is":true,"t":8,"pi":[{"n":"radius","pt":$n[0].Single,"ps":0}],"sn":"RandOffset","rt":$n[3].Vector2,"p":[$n[0].Single]},{"a":1,"n":"SetAlpha","is":true,"t":8,"pi":[{"n":"f","pt":$n[5].FxManager.Fx,"ps":0},{"n":"a","pt":$n[0].Single,"ps":1}],"sn":"SetAlpha","rt":$n[0].Void,"p":[$n[5].FxManager.Fx,$n[0].Single]},{"a":1,"n":"Take","t":8,"pi":[{"n":"kind","pt":$n[5].FxKind,"ps":0},{"n":"sp","pt":$n[3].Sprite,"ps":1},{"n":"dur","pt":$n[0].Single,"ps":2},{"n":"delay","pt":$n[0].Single,"ps":3}],"sn":"Take","rt":$n[5].FxManager.Fx,"p":[$n[5].FxKind,$n[3].Sprite,$n[0].Single,$n[0].Single]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"I","is":true,"t":4,"rt":$n[5].FxManager,"sn":"I"},{"a":2,"n":"blood","t":4,"rt":$n[3].Sprite,"sn":"blood"},{"a":2,"n":"bubble","t":4,"rt":$n[3].Sprite,"sn":"bubble"},{"a":2,"n":"bulletShard","t":4,"rt":$n[3].Sprite,"sn":"bulletShard"},{"a":2,"n":"flame","t":4,"rt":$n[3].Sprite,"sn":"flame"},{"a":1,"n":"pool","t":4,"rt":$n[4].List$1(MelonAd.FxManager.Fx),"sn":"pool","ro":true},{"a":2,"n":"prewarm","t":4,"rt":$n[0].Int32,"sn":"prewarm","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"smoke","t":4,"rt":$n[3].Sprite,"sn":"smoke"},{"a":2,"n":"sortingOrder","t":4,"rt":$n[0].Int32,"sn":"sortingOrder","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"spikeShard","t":4,"rt":$n[3].Sprite,"sn":"spikeShard"}]}; }, $n);
    /*MelonAd.FxManager end.*/

    /*MelonAd.FxManager+Fx start.*/
    $m("MelonAd.FxManager.Fx", function () { return {"td":$n[5].FxManager,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"active","t":4,"rt":$n[0].Boolean,"sn":"active","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"delay","t":4,"rt":$n[0].Single,"sn":"delay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"dur","t":4,"rt":$n[0].Single,"sn":"dur","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"dx","t":4,"rt":$n[0].Single,"sn":"dx","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"go","t":4,"rt":$n[3].GameObject,"sn":"go"},{"a":2,"n":"kind","t":4,"rt":$n[5].FxKind,"sn":"kind","box":function ($v) { return Bridge.box($v, MelonAd.FxKind, System.Enum.toStringFn(MelonAd.FxKind));}},{"a":2,"n":"l","t":4,"rt":$n[0].Single,"sn":"l","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"s","t":4,"rt":$n[0].Single,"sn":"s","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"sr","t":4,"rt":$n[3].SpriteRenderer,"sn":"sr"},{"a":2,"n":"sx","t":4,"rt":$n[0].Single,"sn":"sx","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"t","t":4,"rt":$n[3].Transform,"sn":"t"},{"a":2,"n":"time","t":4,"rt":$n[0].Single,"sn":"time","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"vv","t":4,"rt":$n[0].Single,"sn":"vv","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"w","t":4,"rt":$n[0].Single,"sn":"w","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"y","t":4,"rt":$n[0].Single,"sn":"y","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MelonAd.FxManager+Fx end.*/

    /*MelonAd.StormFx start.*/
    $m("MelonAd.StormFx", function () { return {"nested":[$n[5].StormFx.Bolt],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Begin","t":8,"sn":"Begin","rt":$n[0].Void},{"a":1,"n":"Build","t":8,"pi":[{"n":"bolt","pt":$n[5].StormFx.Bolt,"ps":0},{"n":"ground","pt":$n[3].Vector2,"ps":1}],"sn":"Build","rt":$n[0].Void,"p":[$n[5].StormFx.Bolt,$n[3].Vector2]},{"a":1,"n":"CamRect","t":8,"sn":"CamRect","rt":$n[3].Rect},{"a":1,"n":"CreateBolt","t":8,"sn":"CreateBolt","rt":$n[5].StormFx.Bolt},{"a":1,"n":"CreateSprite","t":8,"pi":[{"n":"name","pt":$n[0].String,"ps":0},{"n":"parent","pt":$n[3].Transform,"ps":1},{"n":"order","pt":$n[0].Int32,"ps":2}],"sn":"CreateSprite","rt":$n[3].SpriteRenderer,"p":[$n[0].String,$n[3].Transform,$n[0].Int32]},{"a":2,"n":"Flash","t":8,"pi":[{"n":"strength","pt":$n[0].Single,"ps":0}],"sn":"Flash","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"FlashRoutine","t":8,"pi":[{"n":"strength","pt":$n[0].Single,"ps":0}],"sn":"FlashRoutine","rt":$n[1].IEnumerator,"p":[$n[0].Single]},{"a":1,"n":"InitRain","t":8,"sn":"InitRain","rt":$n[0].Void},{"a":1,"n":"LateFlash","t":8,"pi":[{"n":"delay","pt":$n[0].Single,"ps":0}],"sn":"LateFlash","rt":$n[1].IEnumerator,"p":[$n[0].Single]},{"a":1,"n":"Place","t":8,"pi":[{"n":"sr","pt":$n[3].SpriteRenderer,"ps":0},{"n":"a","pt":$n[3].Vector2,"ps":1},{"n":"b","pt":$n[3].Vector2,"ps":2},{"n":"width","pt":$n[0].Single,"ps":3},{"n":"color","pt":$n[3].Color,"ps":4}],"sn":"Place","rt":$n[0].Void,"p":[$n[3].SpriteRenderer,$n[3].Vector2,$n[3].Vector2,$n[0].Single,$n[3].Color]},{"a":1,"n":"Play","t":8,"pi":[{"n":"bolt","pt":$n[5].StormFx.Bolt,"ps":0},{"n":"ground","pt":$n[3].Vector2,"ps":1}],"sn":"Play","rt":$n[1].IEnumerator,"p":[$n[5].StormFx.Bolt,$n[3].Vector2]},{"a":1,"n":"Respawn","is":true,"t":8,"pi":[{"n":"t","pt":$n[3].Transform,"ps":0},{"n":"r","pt":$n[3].Rect,"ps":1},{"n":"vel","pt":$n[3].Vector2,"ps":2},{"n":"spread","pt":$n[0].Boolean,"ps":3}],"sn":"Respawn","rt":$n[0].Void,"p":[$n[3].Transform,$n[3].Rect,$n[3].Vector2,$n[0].Boolean]},{"a":1,"n":"SetFlash","t":8,"pi":[{"n":"a","pt":$n[0].Single,"ps":0}],"sn":"SetFlash","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"SetSegment","t":8,"pi":[{"n":"bolt","pt":$n[5].StormFx.Bolt,"ps":0},{"n":"a","pt":$n[3].Vector2,"ps":1},{"n":"b","pt":$n[3].Vector2,"ps":2},{"n":"k","pt":$n[0].Single,"ps":3},{"n":"widthMul","pt":$n[0].Single,"ps":4}],"sn":"SetSegment","rt":$n[0].Void,"p":[$n[5].StormFx.Bolt,$n[3].Vector2,$n[3].Vector2,$n[0].Single,$n[0].Single]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":2,"n":"Stop","t":8,"sn":"Stop","rt":$n[0].Void},{"a":2,"n":"Strike","t":8,"sn":"Strike","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateRain","t":8,"sn":"UpdateRain","rt":$n[0].Void},{"a":1,"n":"Scale","t":16,"rt":$n[0].Single,"g":{"a":1,"n":"get_Scale","t":8,"rt":$n[0].Single,"fg":"Scale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"Scale"},{"a":1,"n":"AuthoredOrtho","is":true,"t":4,"rt":$n[0].Single,"sn":"AuthoredOrtho","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"audioCheck","t":4,"rt":$n[0].Single,"sn":"audioCheck","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Behind the level walls (10) but above the sky canvas (-2000).")],"a":2,"n":"boltSortingOrder","t":4,"rt":$n[0].Int32,"sn":"boltSortingOrder","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"branchSegments","t":4,"rt":$n[0].Int32,"sn":"branchSegments","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"branches","t":4,"rt":$n[0].Int32,"sn":"branches","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"cam","t":4,"rt":$n[3].Camera,"sn":"cam"},{"a":2,"n":"coreColor","t":4,"rt":$n[3].Color,"sn":"coreColor"},{"a":2,"n":"coreWidth","t":4,"rt":$n[0].Single,"sn":"coreWidth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"dropSize","t":4,"rt":$n[3].Vector2,"sn":"dropSize"},{"a":1,"n":"drops","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"drops"},{"at":[new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"extraFlashChance","t":4,"rt":$n[0].Single,"sn":"extraFlashChance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Full-screen white Image used for the lightning flash.")],"a":2,"n":"flash","t":4,"rt":$n[2].Image,"sn":"flash"},{"a":1,"n":"flashRoutine","t":4,"rt":$n[3].Coroutine,"sn":"flashRoutine"},{"a":2,"n":"flashStrength","t":4,"rt":$n[0].Single,"sn":"flashStrength","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"glowColor","t":4,"rt":$n[3].Color,"sn":"glowColor"},{"a":2,"n":"glowWidth","t":4,"rt":$n[0].Single,"sn":"glowWidth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Where bolts hit, as a fraction of the screen height from the bottom (min, max).")],"a":2,"n":"groundRange","t":4,"rt":$n[3].Vector2,"sn":"groundRange"},{"a":1,"n":"intensity","t":4,"rt":$n[0].Single,"sn":"intensity","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"jitter","t":4,"rt":$n[0].Single,"sn":"jitter","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"mainSegments","t":4,"rt":$n[0].Int32,"sn":"mainSegments","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.HeaderAttribute("Rain")],"a":2,"n":"maxDrops","t":4,"rt":$n[0].Int32,"sn":"maxDrops","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"nextStrike","t":4,"rt":$n[0].Single,"sn":"nextStrike","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"playOnStart","t":4,"rt":$n[0].Boolean,"sn":"playOnStart","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"pool","t":4,"rt":$n[4].Queue$1(MelonAd.StormFx.Bolt),"sn":"pool","ro":true},{"a":2,"n":"rainColor","t":4,"rt":$n[3].Color,"sn":"rainColor"},{"a":2,"n":"rainFadeIn","t":4,"rt":$n[0].Single,"sn":"rainFadeIn","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"rainSortingOrder","t":4,"rt":$n[0].Int32,"sn":"rainSortingOrder","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"rainVelocity","t":4,"rt":$n[3].Vector2,"sn":"rainVelocity"},{"a":1,"n":"running","t":4,"rt":$n[0].Boolean,"sn":"running","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HeaderAttribute("Lightning")],"a":2,"n":"strikeInterval","t":4,"rt":$n[3].Vector2,"sn":"strikeInterval"},{"a":1,"n":"target","t":4,"rt":$n[0].Single,"sn":"target","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("4x4 white sprite used for rain drops and bolt segments.")],"a":2,"n":"whiteSprite","t":4,"rt":$n[3].Sprite,"sn":"whiteSprite"}]}; }, $n);
    /*MelonAd.StormFx end.*/

    /*MelonAd.StormFx+Bolt start.*/
    $m("MelonAd.StormFx.Bolt", function () { return {"td":$n[5].StormFx,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"cores","t":4,"rt":$n[4].List$1(UnityEngine.SpriteRenderer),"sn":"cores","ro":true},{"a":2,"n":"glows","t":4,"rt":$n[4].List$1(UnityEngine.SpriteRenderer),"sn":"glows","ro":true},{"a":2,"n":"root","t":4,"rt":$n[3].GameObject,"sn":"root"},{"a":2,"n":"used","t":4,"rt":$n[0].Int32,"sn":"used","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*MelonAd.StormFx+Bolt end.*/

    /*MelonAd.ExitZone start.*/
    $m("MelonAd.ExitZone", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*MelonAd.ExitZone end.*/

    /*MelonAd.Grabbable start.*/
    $m("MelonAd.Grabbable", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"CanGrab","t":8,"sn":"CanGrab","rt":$n[0].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"owner","t":4,"rt":$n[5].Ragdoll,"sn":"owner"},{"a":2,"n":"rb","t":4,"rt":$n[3].Rigidbody2D,"sn":"rb"}]}; }, $n);
    /*MelonAd.Grabbable end.*/

    /*MelonAd.LevelRefs start.*/
    $m("MelonAd.LevelRefs", function () { return {"nested":[$n[5].LevelRefs.TState],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Capture","t":8,"sn":"Capture","rt":$n[0].Void},{"a":2,"n":"Init","t":8,"sn":"Init","rt":$n[0].Void},{"a":2,"n":"ResetLevel","t":8,"sn":"ResetLevel","rt":$n[0].Void},{"a":1,"n":"bodies","t":4,"rt":System.Array.type(UnityEngine.Rigidbody2D),"sn":"bodies"},{"a":1,"n":"colliderEnabled","t":4,"rt":$n[4].List$1(System.Boolean),"sn":"colliderEnabled","ro":true},{"a":1,"n":"colliders","t":4,"rt":$n[4].List$1(UnityEngine.Collider2D),"sn":"colliders","ro":true},{"a":2,"n":"dynamicRoot","t":4,"rt":$n[3].Transform,"sn":"dynamicRoot"},{"a":2,"n":"flameThrower","t":4,"rt":$n[5].FlameThrower,"sn":"flameThrower"},{"a":1,"n":"initialized","t":4,"rt":$n[0].Boolean,"sn":"initialized","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"man","t":4,"rt":$n[5].Ragdoll,"sn":"man"},{"a":1,"n":"rendererColor","t":4,"rt":$n[4].List$1(UnityEngine.Color),"sn":"rendererColor","ro":true},{"a":1,"n":"rendererEnabled","t":4,"rt":$n[4].List$1(System.Boolean),"sn":"rendererEnabled","ro":true},{"a":1,"n":"renderers","t":4,"rt":$n[4].List$1(UnityEngine.SpriteRenderer),"sn":"renderers","ro":true},{"a":2,"n":"rifle","t":4,"rt":$n[5].Rifle,"sn":"rifle"},{"a":1,"n":"transforms","t":4,"rt":$n[4].List$1(MelonAd.LevelRefs.TState),"sn":"transforms","ro":true},{"a":2,"n":"tutorPin","t":4,"rt":$n[5].Pin,"sn":"tutorPin"}]}; }, $n);
    /*MelonAd.LevelRefs end.*/

    /*MelonAd.LevelRefs+TState start.*/
    $m("MelonAd.LevelRefs.TState", function () { return {"td":$n[5].LevelRefs,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"active","t":4,"rt":$n[0].Boolean,"sn":"active","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"parent","t":4,"rt":$n[3].Transform,"sn":"parent"},{"a":2,"n":"pos","t":4,"rt":$n[3].Vector3,"sn":"pos"},{"a":2,"n":"rot","t":4,"rt":$n[3].Quaternion,"sn":"rot"},{"a":2,"n":"scale","t":4,"rt":$n[3].Vector3,"sn":"scale"},{"a":2,"n":"t","t":4,"rt":$n[3].Transform,"sn":"t"}]}; }, $n);
    /*MelonAd.LevelRefs+TState end.*/

    /*MelonAd.PinEvent start.*/
    $m("MelonAd.PinEvent", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Fire","is":true,"t":4,"rt":$n[5].PinEvent,"sn":"Fire","box":function ($v) { return Bridge.box($v, MelonAd.PinEvent, System.Enum.toStringFn(MelonAd.PinEvent));}},{"a":2,"n":"Flame","is":true,"t":4,"rt":$n[5].PinEvent,"sn":"Flame","box":function ($v) { return Bridge.box($v, MelonAd.PinEvent, System.Enum.toStringFn(MelonAd.PinEvent));}},{"a":2,"n":"None","is":true,"t":4,"rt":$n[5].PinEvent,"sn":"None","box":function ($v) { return Bridge.box($v, MelonAd.PinEvent, System.Enum.toStringFn(MelonAd.PinEvent));}},{"a":2,"n":"Tutor","is":true,"t":4,"rt":$n[5].PinEvent,"sn":"Tutor","box":function ($v) { return Bridge.box($v, MelonAd.PinEvent, System.Enum.toStringFn(MelonAd.PinEvent));}}]}; }, $n);
    /*MelonAd.PinEvent end.*/

    /*MelonAd.Pin start.*/
    $m("MelonAd.Pin", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Fly","t":8,"sn":"Fly","rt":$n[1].IEnumerator},{"a":2,"n":"Remove","t":8,"sn":"Remove","rt":$n[0].Void},{"a":2,"n":"ResetState","t":8,"sn":"ResetState","rt":$n[0].Void},{"a":2,"n":"Removed","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Removed","t":8,"rt":$n[0].Boolean,"fg":"Removed","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_Removed","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"Removed"},"fn":"Removed"},{"a":2,"n":"evt","t":4,"rt":$n[5].PinEvent,"sn":"evt","box":function ($v) { return Bridge.box($v, MelonAd.PinEvent, System.Enum.toStringFn(MelonAd.PinEvent));}},{"a":2,"n":"flyOffset","t":4,"rt":$n[3].Vector2,"sn":"flyOffset"},{"a":1,"backing":true,"n":"<Removed>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"Removed","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*MelonAd.Pin end.*/

    /*MelonAd.Acid start.*/
    $m("MelonAd.Acid", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"OnTriggerEnter2D","t":8,"pi":[{"n":"c","pt":$n[3].Collider2D,"ps":0}],"sn":"OnTriggerEnter2D","rt":$n[0].Void,"p":[$n[3].Collider2D]},{"a":1,"n":"OnTriggerExit2D","t":8,"pi":[{"n":"c","pt":$n[3].Collider2D,"ps":0}],"sn":"OnTriggerExit2D","rt":$n[0].Void,"p":[$n[3].Collider2D]},{"a":2,"n":"ResetState","t":8,"sn":"ResetState","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"inside","t":4,"rt":$n[4].List$1(UnityEngine.Rigidbody2D),"sn":"inside","ro":true}]}; }, $n);
    /*MelonAd.Acid end.*/

    /*MelonAd.Bullet start.*/
    $m("MelonAd.Bullet", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Launch","t":8,"pi":[{"n":"pos","pt":$n[3].Vector2,"ps":0},{"n":"vel","pt":$n[3].Vector2,"ps":1}],"sn":"Launch","rt":$n[0].Void,"p":[$n[3].Vector2,$n[3].Vector2]},{"a":1,"n":"OnCollisionEnter2D","t":8,"pi":[{"n":"c","pt":$n[3].Collision2D,"ps":0}],"sn":"OnCollisionEnter2D","rt":$n[0].Void,"p":[$n[3].Collision2D]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"hit","t":4,"rt":$n[0].Boolean,"sn":"hit","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"life","t":4,"rt":$n[0].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"rb","t":4,"rt":$n[3].Rigidbody2D,"sn":"rb"},{"a":1,"n":"timer","t":4,"rt":$n[0].Single,"sn":"timer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MelonAd.Bullet end.*/

    /*MelonAd.FlameParticle start.*/
    $m("MelonAd.FlameParticle", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Apply","t":8,"sn":"Apply","rt":$n[0].Void},{"a":2,"n":"Launch","t":8,"pi":[{"n":"pos","pt":$n[3].Vector2,"ps":0},{"n":"vel","pt":$n[3].Vector2,"ps":1},{"n":"angVelDeg","pt":$n[0].Single,"ps":2}],"sn":"Launch","rt":$n[0].Void,"p":[$n[3].Vector2,$n[3].Vector2,$n[0].Single]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"life","t":4,"rt":$n[0].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"rb","t":4,"rt":$n[3].Rigidbody2D,"sn":"rb"},{"a":1,"n":"s","t":4,"rt":$n[0].Single,"sn":"s","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"sr","t":4,"rt":$n[3].SpriteRenderer,"sn":"sr"},{"a":1,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"visual","t":4,"rt":$n[3].Transform,"sn":"visual"}]}; }, $n);
    /*MelonAd.FlameParticle end.*/

    /*MelonAd.FlameThrower start.*/
    $m("MelonAd.FlameThrower", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Emit","t":8,"pi":[{"n":"a","pt":$n[0].Single,"ps":0}],"sn":"Emit","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"ResetState","t":8,"sn":"ResetState","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"acc","t":4,"rt":$n[0].Single,"sn":"acc","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"next","t":4,"rt":$n[0].Int32,"sn":"next","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"particleRoot","t":4,"rt":$n[3].Transform,"sn":"particleRoot"},{"a":1,"n":"pool","t":4,"rt":System.Array.type(MelonAd.FlameParticle),"sn":"pool"},{"a":2,"n":"poolSize","t":4,"rt":$n[0].Int32,"sn":"poolSize","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"prefab","t":4,"rt":$n[5].FlameParticle,"sn":"prefab"},{"a":2,"n":"speed","t":4,"rt":$n[0].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"tk","t":4,"rt":$n[0].Single,"sn":"tk","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"width","t":4,"rt":$n[0].Single,"sn":"width","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MelonAd.FlameThrower end.*/

    /*MelonAd.MonsterPit start.*/
    $m("MelonAd.MonsterPit", function () { return {"nested":[$n[5].MonsterPit.Mon],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"Closest","t":8,"pi":[{"n":"x","pt":$n[0].Single,"ps":0}],"sn":"Closest","rt":$n[0].Int32,"p":[$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"Eat","t":8,"pi":[{"n":"victim","pt":$n[5].Ragdoll,"ps":0},{"n":"part","pt":$n[5].RagdollPart,"ps":1}],"sn":"Eat","rt":$n[0].Void,"p":[$n[5].Ragdoll,$n[5].RagdollPart]},{"a":1,"n":"EatRoutine","t":8,"pi":[{"n":"victim","pt":$n[5].Ragdoll,"ps":0},{"n":"first","pt":$n[5].RagdollPart,"ps":1}],"sn":"EatRoutine","rt":$n[1].IEnumerator,"p":[$n[5].Ragdoll,$n[5].RagdollPart]},{"a":1,"n":"Grab","is":true,"t":8,"pi":[{"n":"m","pt":$n[5].MonsterPit.Mon,"ps":0},{"n":"k","pt":$n[0].Single,"ps":1}],"sn":"Grab","rt":$n[0].Void,"p":[$n[5].MonsterPit.Mon,$n[0].Single]},{"a":1,"n":"Hide","is":true,"t":8,"pi":[{"n":"p","pt":$n[5].RagdollPart,"ps":0}],"sn":"Hide","rt":$n[0].Void,"p":[$n[5].RagdollPart]},{"a":1,"n":"Mouth","t":8,"sn":"Mouth","rt":$n[3].Vector2},{"a":1,"n":"Pull","t":8,"pi":[{"n":"victim","pt":$n[5].Ragdoll,"ps":0},{"n":"strength","pt":$n[0].Single,"ps":1}],"sn":"Pull","rt":$n[0].Void,"p":[$n[5].Ragdoll,$n[0].Single]},{"a":2,"n":"ResetState","t":8,"sn":"ResetState","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"WaveArms","is":true,"t":8,"pi":[{"n":"m","pt":$n[5].MonsterPit.Mon,"ps":0},{"n":"w","pt":$n[0].Single,"ps":1},{"n":"amp","pt":$n[0].Single,"ps":2}],"sn":"WaveArms","rt":$n[0].Void,"p":[$n[5].MonsterPit.Mon,$n[0].Single,$n[0].Single]},{"a":2,"n":"armWave","t":4,"rt":$n[0].Single,"sn":"armWave","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"breathe","t":4,"rt":$n[0].Single,"sn":"breathe","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"chewTime","t":4,"rt":$n[0].Single,"sn":"chewTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"eater","t":4,"rt":$n[0].Int32,"sn":"eater","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.TooltipAttribute("How many entries of 'monsters' are front-row eaters.")],"a":2,"n":"eaters","t":4,"rt":$n[0].Int32,"sn":"eaters","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"eating","t":4,"rt":$n[0].Boolean,"sn":"eating","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HeaderAttribute("Idle (feet stay planted)")],"a":2,"n":"idleSpeed","t":4,"rt":$n[0].Single,"sn":"idleSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"idleSway","t":4,"rt":$n[0].Single,"sn":"idleSway","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mons","t":4,"rt":System.Array.type(MelonAd.MonsterPit.Mon),"sn":"mons"},{"at":[new UnityEngine.TooltipAttribute("Monster roots (pivot at the feet). The first 'eaters' entries are the front row.")],"a":2,"n":"monsters","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"monsters"},{"at":[new UnityEngine.TooltipAttribute("Pull speed of the victim's parts towards the monster mouth.")],"a":2,"n":"pullSpeed","t":4,"rt":$n[0].Single,"sn":"pullSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Vertical stretch while grabbing (1 = none).")],"a":2,"n":"reachStretch","t":4,"rt":$n[0].Single,"sn":"reachStretch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Eat")],"a":2,"n":"reachTime","t":4,"rt":$n[0].Single,"sn":"reachTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"routine","t":4,"rt":$n[3].Coroutine,"sn":"routine"},{"a":2,"n":"settleTime","t":4,"rt":$n[0].Single,"sn":"settleTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"time","t":4,"rt":$n[0].Single,"sn":"time","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MelonAd.MonsterPit end.*/

    /*MelonAd.MonsterPit+Mon start.*/
    $m("MelonAd.MonsterPit.Mon", function () { return {"td":$n[5].MonsterPit,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"armL","t":4,"rt":$n[3].Transform,"sn":"armL"},{"a":2,"n":"armL0","t":4,"rt":$n[3].Quaternion,"sn":"armL0"},{"a":2,"n":"armR","t":4,"rt":$n[3].Transform,"sn":"armR"},{"a":2,"n":"armR0","t":4,"rt":$n[3].Quaternion,"sn":"armR0"},{"a":2,"n":"body","t":4,"rt":$n[3].SpriteRenderer,"sn":"body"},{"a":2,"n":"phase","t":4,"rt":$n[0].Single,"sn":"phase","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"root","t":4,"rt":$n[3].Transform,"sn":"root"},{"a":2,"n":"rot0","t":4,"rt":$n[3].Quaternion,"sn":"rot0"},{"a":2,"n":"scale0","t":4,"rt":$n[3].Vector3,"sn":"scale0"}]}; }, $n);
    /*MelonAd.MonsterPit+Mon end.*/

    /*MelonAd.Rifle start.*/
    $m("MelonAd.Rifle", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Fall","t":8,"sn":"Fall","rt":$n[1].IEnumerator},{"a":2,"n":"OnPinRemoved","t":8,"sn":"OnPinRemoved","rt":$n[0].Void},{"a":2,"n":"ResetState","t":8,"sn":"ResetState","rt":$n[0].Void},{"a":1,"n":"Shoot","t":8,"sn":"Shoot","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateFlash","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateFlash","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"bulletPrefab","t":4,"rt":$n[5].Bullet,"sn":"bulletPrefab"},{"a":2,"n":"bulletRoot","t":4,"rt":$n[3].Transform,"sn":"bulletRoot"},{"a":2,"n":"bulletSpeed","t":4,"rt":$n[0].Single,"sn":"bulletSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"burst","t":4,"rt":$n[0].Single,"sn":"burst","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"canFire","t":4,"rt":$n[0].Boolean,"sn":"canFire","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"falling","t":4,"rt":$n[0].Boolean,"sn":"falling","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"fireTimer","t":4,"rt":$n[0].Single,"sn":"fireTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"flashR","t":4,"rt":$n[0].Single,"sn":"flashR","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"flashT","t":4,"rt":$n[0].Single,"sn":"flashT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"muzzle","t":4,"rt":$n[3].SpriteRenderer,"sn":"muzzle"},{"a":1,"n":"pool","t":4,"rt":System.Array.type(MelonAd.Bullet),"sn":"pool"},{"a":2,"n":"poolSize","t":4,"rt":$n[0].Int32,"sn":"poolSize","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"tk","t":4,"rt":$n[0].Single,"sn":"tk","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"width","t":4,"rt":$n[0].Single,"sn":"width","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MelonAd.Rifle end.*/

    /*MelonAd.Spike start.*/
    $m("MelonAd.Spike", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Break","t":8,"pi":[{"n":"shards","pt":$n[0].Int32,"ps":0}],"sn":"Break","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"OnCollisionEnter2D","t":8,"pi":[{"n":"c","pt":$n[3].Collision2D,"ps":0}],"sn":"OnCollisionEnter2D","rt":$n[0].Void,"p":[$n[3].Collision2D]},{"a":2,"n":"ResetState","t":8,"sn":"ResetState","rt":$n[0].Void},{"a":2,"n":"IsBroken","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsBroken","t":8,"rt":$n[0].Boolean,"fg":"IsBroken","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_IsBroken","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"IsBroken"},"fn":"IsBroken"},{"a":1,"backing":true,"n":"<IsBroken>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"IsBroken","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*MelonAd.Spike end.*/

    /*MelonAd.LunaBridge start.*/
    $m("MelonAd.LunaBridge", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"Event","is":true,"t":8,"pi":[{"n":"name","pt":$n[0].String,"ps":0},{"n":"value","pt":$n[0].Int32,"ps":1}],"sn":"Event","rt":$n[0].Void,"p":[$n[0].String,$n[0].Int32]},{"a":2,"n":"GameEnded","is":true,"t":8,"sn":"GameEnded","rt":$n[0].Void},{"a":2,"n":"InstallFullGame","is":true,"t":8,"sn":"InstallFullGame","rt":$n[0].Void},{"a":1,"n":"ended","is":true,"t":4,"rt":$n[0].Boolean,"sn":"ended","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*MelonAd.LunaBridge end.*/

    /*MelonAd.PressToAimPLA start.*/
    $m("MelonAd.PressToAimPLA", function () { return {"nested":[$n[5].PressToAimPLA.Part,$n[5].PressToAimPLA.Body,$n[5].PressToAimPLA.Weapon,$n[5].PressToAimPLA.Loose,$n[5].PressToAimPLA.Particle,$n[5].PressToAimPLA.HitType,$n[5].PressToAimPLA.Hit,$n[5].PressToAimPLA.Shot,$n[5].PressToAimPLA.State,$n[5].PressToAimPLA.Hold],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AddDecal","t":8,"pi":[{"n":"at","pt":$n[3].Vector2,"ps":0},{"n":"c","pt":$n[3].Color,"ps":1}],"sn":"AddDecal","rt":$n[0].Void,"p":[$n[3].Vector2,$n[3].Color]},{"a":1,"n":"AddLoose","t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0},{"n":"vel","pt":$n[3].Vector2,"ps":1},{"n":"spin","pt":$n[0].Single,"ps":2},{"n":"radius","pt":$n[0].Single,"ps":3}],"sn":"AddLoose","rt":$n[0].Void,"p":[$n[3].RectTransform,$n[3].Vector2,$n[0].Single,$n[0].Single]},{"a":1,"n":"AddLoose","t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0},{"n":"vel","pt":$n[3].Vector2,"ps":1},{"n":"spin","pt":$n[0].Single,"ps":2},{"n":"radius","pt":$n[0].Single,"ps":3},{"n":"flat","pt":$n[0].Single,"ps":4}],"sn":"AddLoose$1","rt":$n[0].Void,"p":[$n[3].RectTransform,$n[3].Vector2,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":1,"n":"AddPart","t":8,"pi":[{"n":"b","pt":$n[5].PressToAimPLA.Body,"ps":0},{"n":"parent","pt":$n[3].RectTransform,"ps":1},{"n":"kind","pt":$n[0].Int32,"ps":2},{"n":"x","pt":$n[0].Single,"ps":3},{"n":"y","pt":$n[0].Single,"ps":4},{"n":"back","pt":$n[0].Boolean,"ps":5}],"sn":"AddPart","rt":$n[5].PressToAimPLA.Part,"p":[$n[5].PressToAimPLA.Body,$n[3].RectTransform,$n[0].Int32,$n[0].Single,$n[0].Single,$n[0].Boolean]},{"a":1,"n":"AfterShot","t":8,"pi":[{"n":"weapon","pt":$n[0].Int32,"ps":0}],"sn":"AfterShot","rt":$n[1].IEnumerator,"p":[$n[0].Int32]},{"a":1,"n":"AimAtApple","t":8,"sn":"AimAtApple","rt":$n[0].Single,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"AimDir","t":8,"sn":"AimDir","rt":$n[3].Vector2},{"a":1,"n":"ApplePos","t":8,"sn":"ApplePos","rt":$n[3].Vector2},{"a":1,"n":"ApplyLayout","t":8,"pi":[{"n":"force","pt":$n[0].Boolean,"ps":0}],"sn":"ApplyLayout","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"ApplyPose","t":8,"pi":[{"n":"b","pt":$n[5].PressToAimPLA.Body,"ps":0}],"sn":"ApplyPose","rt":$n[0].Void,"p":[$n[5].PressToAimPLA.Body]},{"a":1,"n":"Attach","t":8,"pi":[{"n":"w","pt":$n[5].PressToAimPLA.Weapon,"ps":0}],"sn":"Attach","rt":$n[0].Void,"p":[$n[5].PressToAimPLA.Weapon]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"BeginMove","t":8,"pi":[{"n":"dur","pt":$n[0].Single,"ps":0},{"n":"to","pt":$n[5].PressToAimPLA.Hold,"ps":1},{"n":"lean","pt":$n[0].Single,"ps":2},{"n":"crouch","pt":$n[0].Single,"ps":3},{"n":"head","pt":$n[0].Single,"ps":4}],"sn":"BeginMove","rt":$n[0].Void,"p":[$n[0].Single,$n[5].PressToAimPLA.Hold,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":1,"n":"Blast","t":8,"pi":[{"n":"at","pt":$n[3].Vector2,"ps":0}],"sn":"Blast","rt":$n[1].IEnumerator,"p":[$n[3].Vector2]},{"a":1,"n":"BuildBody","t":8,"pi":[{"n":"name","pt":$n[0].String,"ps":0},{"n":"skin","pt":$n[4].List$1(UnityEngine.Sprite),"ps":1},{"n":"skinColor","pt":$n[3].Color,"ps":2},{"n":"blood","pt":$n[3].Color,"ps":3},{"n":"faceLeft","pt":$n[0].Boolean,"ps":4}],"sn":"BuildBody","rt":$n[5].PressToAimPLA.Body,"p":[$n[0].String,$n[4].List$1(UnityEngine.Sprite),$n[3].Color,$n[3].Color,$n[0].Boolean]},{"a":1,"n":"BuildHud","t":8,"sn":"BuildHud","rt":$n[0].Void},{"a":1,"n":"BuildScene","t":8,"sn":"BuildScene","rt":$n[0].Void},{"a":1,"n":"CurrentHold","t":8,"sn":"CurrentHold","rt":$n[5].PressToAimPLA.Hold},{"a":1,"n":"Damage","t":8,"pi":[{"n":"p","pt":$n[5].PressToAimPLA.Part,"ps":0},{"n":"at","pt":$n[3].Vector2,"ps":1},{"n":"dir","pt":$n[3].Vector2,"ps":2},{"n":"heavy","pt":$n[0].Boolean,"ps":3}],"sn":"Damage","rt":$n[0].Void,"p":[$n[5].PressToAimPLA.Part,$n[3].Vector2,$n[3].Vector2,$n[0].Boolean]},{"a":1,"n":"DetachWeapon","t":8,"pi":[{"n":"w","pt":$n[5].PressToAimPLA.Weapon,"ps":0}],"sn":"DetachWeapon","rt":$n[0].Void,"p":[$n[5].PressToAimPLA.Weapon]},{"a":1,"n":"Dir","is":true,"t":8,"pi":[{"n":"deg","pt":$n[0].Single,"ps":0}],"sn":"Dir","rt":$n[3].Vector2,"p":[$n[0].Single]},{"a":1,"n":"EndTimer","t":8,"sn":"EndTimer","rt":$n[1].IEnumerator},{"a":1,"n":"Fire","t":8,"sn":"Fire","rt":$n[0].Void},{"a":1,"n":"Fling","t":8,"pi":[{"n":"pos","pt":$n[3].Vector2,"ps":0},{"n":"center","pt":$n[3].Vector2,"ps":1},{"n":"power","pt":$n[0].Single,"ps":2}],"sn":"Fling","rt":$n[3].Vector2,"p":[$n[3].Vector2,$n[3].Vector2,$n[0].Single]},{"a":1,"n":"FreeArm","t":8,"pi":[{"n":"arm","pt":$n[3].RectTransform,"ps":0},{"n":"elbow","pt":$n[3].RectTransform,"ps":1},{"n":"sh","pt":$n[3].Vector2,"ps":2},{"n":"a","pt":$n[0].Single,"ps":3},{"n":"bend","pt":$n[0].Single,"ps":4}],"sn":"FreeArm","rt":$n[0].Void,"p":[$n[3].RectTransform,$n[3].RectTransform,$n[3].Vector2,$n[0].Single,$n[0].Single]},{"a":1,"n":"Gib","t":8,"pi":[{"n":"b","pt":$n[5].PressToAimPLA.Body,"ps":0},{"n":"center","pt":$n[3].Vector2,"ps":1}],"sn":"Gib","rt":$n[0].Void,"p":[$n[5].PressToAimPLA.Body,$n[3].Vector2]},{"a":1,"n":"HandBase","t":8,"sn":"HandBase","rt":$n[3].Vector3},{"a":1,"n":"HandleInput","t":8,"sn":"HandleInput","rt":$n[0].Void},{"a":1,"n":"HeadTop","t":8,"pi":[{"n":"b","pt":$n[5].PressToAimPLA.Body,"ps":0}],"sn":"HeadTop","rt":$n[3].Vector2,"p":[$n[5].PressToAimPLA.Body]},{"a":1,"n":"HideTutorial","t":8,"sn":"HideTutorial","rt":$n[0].Void},{"a":1,"n":"HipJoint","t":8,"pi":[{"n":"b","pt":$n[5].PressToAimPLA.Body,"ps":0}],"sn":"HipJoint","rt":$n[3].Vector2,"p":[$n[5].PressToAimPLA.Body]},{"a":1,"n":"LerpHold","is":true,"t":8,"pi":[{"n":"a","pt":$n[5].PressToAimPLA.Hold,"ps":0},{"n":"b","pt":$n[5].PressToAimPLA.Hold,"ps":1},{"n":"k","pt":$n[0].Single,"ps":2}],"sn":"LerpHold","rt":$n[5].PressToAimPLA.Hold,"p":[$n[5].PressToAimPLA.Hold,$n[5].PressToAimPLA.Hold,$n[0].Single]},{"a":1,"n":"LockerHold","t":8,"pi":[{"n":"w","pt":$n[5].PressToAimPLA.Weapon,"ps":0},{"n":"angle","pt":$n[0].Single,"ps":1},{"n":"handFOffset","pt":$n[3].Vector2,"ps":2},{"n":"handBOffset","pt":$n[3].Vector2,"ps":3}],"sn":"LockerHold","rt":$n[5].PressToAimPLA.Hold,"p":[$n[5].PressToAimPLA.Weapon,$n[0].Single,$n[3].Vector2,$n[3].Vector2]},{"a":1,"n":"Muzzle","t":8,"pi":[{"n":"w","pt":$n[5].PressToAimPLA.Weapon,"ps":0}],"sn":"Muzzle","rt":$n[3].Vector2,"p":[$n[5].PressToAimPLA.Weapon]},{"a":1,"n":"MuzzleFlash","t":8,"pi":[{"n":"at","pt":$n[3].Vector2,"ps":0},{"n":"scale","pt":$n[0].Single,"ps":1}],"sn":"MuzzleFlash","rt":$n[0].Void,"p":[$n[3].Vector2,$n[0].Single]},{"a":1,"n":"NewApple","t":8,"sn":"NewApple","rt":$n[1].IEnumerator},{"a":1,"n":"NewParticle","t":8,"sn":"NewParticle","rt":$n[5].PressToAimPLA.Particle},{"a":1,"n":"NewRect","t":8,"pi":[{"n":"name","pt":$n[0].String,"ps":0},{"n":"parent","pt":$n[3].Transform,"ps":1}],"sn":"NewRect","rt":$n[3].RectTransform,"p":[$n[0].String,$n[3].Transform]},{"a":1,"n":"NewWeapon","t":8,"pi":[{"n":"type","pt":$n[0].Int32,"ps":0},{"n":"sp","pt":$n[3].Sprite,"ps":1},{"n":"size","pt":$n[3].Vector2,"ps":2},{"n":"grip","pt":$n[3].Vector2,"ps":3},{"n":"muzzle","pt":$n[3].Vector2,"ps":4}],"sn":"NewWeapon","rt":$n[5].PressToAimPLA.Weapon,"p":[$n[0].Int32,$n[3].Sprite,$n[3].Vector2,$n[3].Vector2,$n[3].Vector2]},{"a":1,"n":"P","t":8,"pi":[{"n":"px","pt":$n[0].Single,"ps":0},{"n":"py","pt":$n[0].Single,"ps":1}],"sn":"P","rt":$n[3].Vector3,"p":[$n[0].Single,$n[0].Single]},{"a":1,"n":"PickAxe","t":8,"pi":[{"n":"axe","pt":$n[5].PressToAimPLA.Weapon,"ps":0}],"sn":"PickAxe","rt":$n[1].IEnumerator,"p":[$n[5].PressToAimPLA.Weapon]},{"a":1,"n":"PickRocket","t":8,"pi":[{"n":"rocket","pt":$n[5].PressToAimPLA.Weapon,"ps":0}],"sn":"PickRocket","rt":$n[1].IEnumerator,"p":[$n[5].PressToAimPLA.Weapon]},{"a":1,"n":"PlaceHeld","t":8,"sn":"PlaceHeld","rt":$n[0].Void},{"a":1,"n":"PlayRandom","t":8,"pi":[{"n":"clips","pt":$n[4].List$1(UnityEngine.AudioClip),"ps":0},{"n":"pitch","pt":$n[0].Single,"ps":1}],"sn":"PlayRandom","rt":$n[0].Void,"p":[$n[4].List$1(UnityEngine.AudioClip),$n[0].Single]},{"a":2,"n":"PlaySfx","t":8,"pi":[{"n":"clip","pt":$n[3].AudioClip,"ps":0},{"n":"pitch","pt":$n[0].Single,"ps":1}],"sn":"PlaySfx","rt":$n[0].Void,"p":[$n[3].AudioClip,$n[0].Single]},{"a":1,"n":"PointerY","t":8,"sn":"PointerY","rt":$n[0].Single,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"PopIn","t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0}],"sn":"PopIn","rt":$n[1].IEnumerator,"p":[$n[3].RectTransform]},{"a":1,"n":"RayBox","is":true,"t":8,"pi":[{"n":"o","pt":$n[3].Vector2,"ps":0},{"n":"d","pt":$n[3].Vector2,"ps":1},{"n":"b","pt":$n[3].Rect,"ps":2},{"n":"t","out":true,"pt":$n[0].Single,"ps":3}],"sn":"RayBox","rt":$n[0].Boolean,"p":[$n[3].Vector2,$n[3].Vector2,$n[3].Rect,$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Raycast","t":8,"pi":[{"n":"o","pt":$n[3].Vector2,"ps":0},{"n":"d","pt":$n[3].Vector2,"ps":1},{"n":"ignoreApple","pt":$n[0].Boolean,"ps":2}],"sn":"Raycast","rt":$n[5].PressToAimPLA.Hit,"p":[$n[3].Vector2,$n[3].Vector2,$n[0].Boolean]},{"a":1,"n":"ReadyHold","t":8,"pi":[{"n":"type","pt":$n[0].Int32,"ps":0},{"n":"a","pt":$n[0].Single,"ps":1}],"sn":"ReadyHold","rt":$n[5].PressToAimPLA.Hold,"p":[$n[0].Int32,$n[0].Single]},{"a":1,"n":"RefreshHud","t":8,"sn":"RefreshHud","rt":$n[0].Void},{"a":1,"n":"Resolve","t":8,"pi":[{"n":"s","pt":$n[5].PressToAimPLA.Shot,"ps":0}],"sn":"Resolve","rt":$n[0].Void,"p":[$n[5].PressToAimPLA.Shot]},{"a":1,"n":"Rot","is":true,"t":8,"pi":[{"n":"v","pt":$n[3].Vector2,"ps":0},{"n":"deg","pt":$n[0].Single,"ps":1}],"sn":"Rot","rt":$n[3].Vector2,"p":[$n[3].Vector2,$n[0].Single]},{"a":1,"n":"SetAlpha","is":true,"t":8,"pi":[{"n":"g","pt":$n[2].Graphic,"ps":0},{"n":"a","pt":$n[0].Single,"ps":1}],"sn":"SetAlpha","rt":$n[0].Void,"p":[$n[2].Graphic,$n[0].Single]},{"a":1,"n":"SetHold","t":8,"pi":[{"n":"h","pt":$n[5].PressToAimPLA.Hold,"ps":0}],"sn":"SetHold","rt":$n[0].Void,"p":[$n[5].PressToAimPLA.Hold]},{"a":1,"n":"SetJoint","t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0},{"n":"px","pt":$n[3].Vector2,"ps":1},{"n":"z","pt":$n[0].Single,"ps":2}],"sn":"SetJoint","rt":$n[0].Void,"p":[$n[3].RectTransform,$n[3].Vector2,$n[0].Single]},{"a":1,"n":"SetTutorialActive","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"SetTutorialActive","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"Shoulder","t":8,"pi":[{"n":"b","pt":$n[5].PressToAimPLA.Body,"ps":0}],"sn":"Shoulder","rt":$n[3].Vector2,"p":[$n[5].PressToAimPLA.Body]},{"a":1,"n":"ShoulderUpright","t":8,"sn":"ShoulderUpright","rt":$n[3].Vector2},{"a":1,"n":"ShowEndcard","t":8,"sn":"ShowEndcard","rt":$n[0].Void},{"a":1,"n":"SmashApple","t":8,"pi":[{"n":"at","pt":$n[3].Vector2,"ps":0},{"n":"dir","pt":$n[3].Vector2,"ps":1}],"sn":"SmashApple","rt":$n[0].Void,"p":[$n[3].Vector2,$n[3].Vector2]},{"a":1,"n":"SolveArm","t":8,"pi":[{"n":"arm","pt":$n[3].RectTransform,"ps":0},{"n":"elbow","pt":$n[3].RectTransform,"ps":1},{"n":"sh","pt":$n[3].Vector2,"ps":2},{"n":"hand","pt":$n[3].Vector2,"ps":3}],"sn":"SolveArm","rt":$n[0].Void,"p":[$n[3].RectTransform,$n[3].RectTransform,$n[3].Vector2,$n[3].Vector2]},{"a":1,"n":"Sparks","t":8,"pi":[{"n":"at","pt":$n[3].Vector2,"ps":0},{"n":"normal","pt":$n[3].Vector2,"ps":1}],"sn":"Sparks","rt":$n[0].Void,"p":[$n[3].Vector2,$n[3].Vector2]},{"a":1,"n":"Spawn","t":8,"pi":[{"n":"pos","pt":$n[3].Vector2,"ps":0},{"n":"vel","pt":$n[3].Vector2,"ps":1},{"n":"dur","pt":$n[0].Single,"ps":2},{"n":"s0","pt":$n[0].Single,"ps":3},{"n":"s1","pt":$n[0].Single,"ps":4},{"n":"c0","pt":$n[3].Color,"ps":5},{"n":"c1","pt":$n[3].Color,"ps":6},{"n":"grav","pt":$n[0].Single,"ps":7},{"n":"spin","pt":$n[0].Single,"ps":8},{"n":"sp","pt":$n[3].Sprite,"ps":9}],"sn":"Spawn","rt":$n[5].PressToAimPLA.Particle,"p":[$n[3].Vector2,$n[3].Vector2,$n[0].Single,$n[0].Single,$n[0].Single,$n[3].Color,$n[3].Color,$n[0].Single,$n[0].Single,$n[3].Sprite]},{"a":1,"n":"StageRect","t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0},{"n":"shrink","pt":$n[0].Single,"ps":1}],"sn":"StageRect","rt":$n[3].Rect,"p":[$n[3].RectTransform,$n[0].Single]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"StepMove","t":8,"sn":"StepMove","rt":$n[0].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"StickAxe","t":8,"pi":[{"n":"s","pt":$n[5].PressToAimPLA.Shot,"ps":0},{"n":"h","pt":$n[5].PressToAimPLA.Hit,"ps":1}],"sn":"StickAxe","rt":$n[0].Void,"p":[$n[5].PressToAimPLA.Shot,$n[5].PressToAimPLA.Hit]},{"a":1,"n":"ThrowAxe","t":8,"sn":"ThrowAxe","rt":$n[1].IEnumerator},{"a":1,"n":"ToBody","t":8,"pi":[{"n":"b","pt":$n[5].PressToAimPLA.Body,"ps":0},{"n":"stage","pt":$n[3].Vector2,"ps":1}],"sn":"ToBody","rt":$n[3].Vector2,"p":[$n[5].PressToAimPLA.Body,$n[3].Vector2]},{"a":1,"n":"ToBone","t":8,"pi":[{"n":"p","pt":$n[5].PressToAimPLA.Part,"ps":0}],"sn":"ToBone","rt":$n[0].Void,"p":[$n[5].PressToAimPLA.Part]},{"a":1,"n":"ToStage","t":8,"pi":[{"n":"t","pt":$n[3].Transform,"ps":0},{"n":"local","pt":$n[3].Vector3,"ps":1}],"sn":"ToStage","rt":$n[3].Vector2,"p":[$n[3].Transform,$n[3].Vector3]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateAimLine","t":8,"sn":"UpdateAimLine","rt":$n[0].Void},{"a":1,"n":"UpdateApple","t":8,"sn":"UpdateApple","rt":$n[0].Void},{"a":1,"n":"UpdateBodies","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateBodies","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateBody","t":8,"pi":[{"n":"b","pt":$n[5].PressToAimPLA.Body,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1}],"sn":"UpdateBody","rt":$n[0].Void,"p":[$n[5].PressToAimPLA.Body,$n[0].Single]},{"a":1,"n":"UpdateLooses","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateLooses","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateParticles","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateParticles","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateShake","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateShake","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateShots","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateShots","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateTutorial","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateTutorial","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"AppleRed","is":true,"t":4,"rt":$n[3].Color,"sn":"AppleRed","ro":true},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BGM", 0, "Press To Aim")],"a":2,"n":"BGM","t":4,"rt":$n[3].AudioClip,"sn":"BGM"},{"a":1,"n":"BackTint","is":true,"t":4,"rt":$n[3].Color,"sn":"BackTint","ro":true},{"a":1,"n":"BoneColor","is":true,"t":4,"rt":$n[3].Color,"sn":"BoneColor","ro":true},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("End Time (s, 0 = off)", 4, "Press To Aim", false, null)],"a":2,"n":"EndTime","t":4,"rt":$n[0].Single,"sn":"EndTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ForeArmLen","is":true,"t":4,"rt":$n[0].Single,"sn":"ForeArmLen","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"HipY","is":true,"t":4,"rt":$n[0].Single,"sn":"HipY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"MelonBlood","is":true,"t":4,"rt":$n[3].Color,"sn":"MelonBlood","ro":true},{"a":1,"n":"MelonSkin","is":true,"t":4,"rt":$n[3].Color,"sn":"MelonSkin","ro":true},{"a":1,"n":"PChest","is":true,"t":4,"rt":$n[0].Int32,"sn":"PChest","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PHead","is":true,"t":4,"rt":$n[0].Int32,"sn":"PHead","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PHip","is":true,"t":4,"rt":$n[0].Int32,"sn":"PHip","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PLowerArm","is":true,"t":4,"rt":$n[0].Int32,"sn":"PLowerArm","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PLowerLeg","is":true,"t":4,"rt":$n[0].Int32,"sn":"PLowerLeg","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PUpperArm","is":true,"t":4,"rt":$n[0].Int32,"sn":"PUpperArm","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PUpperLeg","is":true,"t":4,"rt":$n[0].Int32,"sn":"PUpperLeg","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PumpkinBlood","is":true,"t":4,"rt":$n[3].Color,"sn":"PumpkinBlood","ro":true},{"a":1,"n":"PumpkinSkin","is":true,"t":4,"rt":$n[3].Color,"sn":"PumpkinSkin","ro":true},{"a":1,"n":"ShinLen","is":true,"t":4,"rt":$n[0].Single,"sn":"ShinLen","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ShoulderUp","is":true,"t":4,"rt":$n[0].Single,"sn":"ShoulderUp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ThighLen","is":true,"t":4,"rt":$n[0].Single,"sn":"ThighLen","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"UpperArmLen","is":true,"t":4,"rt":$n[0].Single,"sn":"UpperArmLen","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"WAxe","is":true,"t":4,"rt":$n[0].Int32,"sn":"WAxe","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"WGun","is":true,"t":4,"rt":$n[0].Int32,"sn":"WGun","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"WRocket","is":true,"t":4,"rt":$n[0].Int32,"sn":"WRocket","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"aim","t":4,"rt":$n[0].Single,"sn":"aim","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"aimLineMax","t":4,"rt":$n[0].Single,"sn":"aimLineMax","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Aim sensitivity (deg per 100 units drag)", 1, "Press To Aim", false, null)],"a":2,"n":"aimSensitivity","t":4,"rt":$n[0].Single,"sn":"aimSensitivity","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"aimStart","t":4,"rt":$n[0].Single,"sn":"aimStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ammoIndex","t":4,"rt":$n[0].Int32,"sn":"ammoIndex","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"apple","t":4,"rt":$n[3].RectTransform,"sn":"apple"},{"a":1,"n":"appleCarried","t":4,"rt":$n[0].Boolean,"sn":"appleCarried","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"appleOnHead","t":4,"rt":$n[0].Boolean,"sn":"appleOnHead","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"appleShards","t":4,"rt":$n[4].List$1(UnityEngine.Sprite),"sn":"appleShards"},{"a":2,"n":"appleSmashSfx","t":4,"rt":$n[4].List$1(UnityEngine.AudioClip),"sn":"appleSmashSfx"},{"a":2,"n":"appleSprite","t":4,"rt":$n[3].Sprite,"sn":"appleSprite"},{"a":2,"n":"arrowDown","t":4,"rt":$n[3].RectTransform,"sn":"arrowDown"},{"a":2,"n":"arrowUp","t":4,"rt":$n[3].RectTransform,"sn":"arrowUp"},{"a":2,"n":"axeHitSfx","t":4,"rt":$n[3].AudioClip,"sn":"axeHitSfx"},{"a":2,"n":"axeSprite","t":4,"rt":$n[3].Sprite,"sn":"axeSprite"},{"a":2,"n":"bgmSource","t":4,"rt":$n[3].AudioSource,"sn":"bgmSource"},{"at":[new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"bgmVolume","t":4,"rt":$n[0].Single,"sn":"bgmVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"boneParts","t":4,"rt":$n[4].List$1(UnityEngine.Sprite),"sn":"boneParts"},{"a":2,"n":"bulletSprite","t":4,"rt":$n[3].Sprite,"sn":"bulletSprite"},{"a":2,"n":"canvasRect","t":4,"rt":$n[3].RectTransform,"sn":"canvasRect"},{"a":1,"n":"canvasSize","t":4,"rt":$n[3].Vector2,"sn":"canvasSize"},{"a":2,"n":"charRoot","t":4,"rt":$n[3].RectTransform,"sn":"charRoot"},{"a":2,"n":"circleSprite","t":4,"rt":$n[3].Sprite,"sn":"circleSprite"},{"a":2,"n":"dashSprite","t":4,"rt":$n[3].Sprite,"sn":"dashSprite"},{"a":1,"n":"dashes","t":4,"rt":$n[4].List$1(UnityEngine.UI.Image),"sn":"dashes","ro":true},{"a":2,"n":"decalRoot","t":4,"rt":$n[3].RectTransform,"sn":"decalRoot"},{"a":1,"n":"decals","t":4,"rt":$n[4].List$1(UnityEngine.UI.Image),"sn":"decals","ro":true},{"a":2,"n":"effortSfx","t":4,"rt":$n[3].AudioClip,"sn":"effortSfx"},{"a":2,"n":"endcard","t":4,"rt":$n[3].GameObject,"sn":"endcard"},{"a":2,"n":"endcardButton","t":4,"rt":$n[3].RectTransform,"sn":"endcardButton"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Endcard delay after blast (s)", 3, "Press To Aim", false, null)],"a":2,"n":"endcardDelay","t":4,"rt":$n[0].Single,"sn":"endcardDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"endcardLabel","t":4,"rt":$n[6].TMP_Text,"sn":"endcardLabel"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Endcard button text", 6, "Press To Aim", false, null)],"a":2,"n":"endcardString","t":4,"rt":$n[0].String,"sn":"endcardString"},{"a":2,"n":"explosionSfx","t":4,"rt":$n[3].AudioClip,"sn":"explosionSfx"},{"a":1,"n":"firstAimDone","t":4,"rt":$n[0].Boolean,"sn":"firstAimDone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"flash","t":4,"rt":$n[2].Image,"sn":"flash"},{"a":2,"n":"floorEdge","t":4,"rt":$n[3].RectTransform,"sn":"floorEdge"},{"a":2,"n":"floorTiles","t":4,"rt":$n[2].RawImage,"sn":"floorTiles"},{"a":2,"n":"fxRoot","t":4,"rt":$n[3].RectTransform,"sn":"fxRoot"},{"at":[new UnityEngine.HeaderAttribute("FX sprites")],"a":2,"n":"glowSprite","t":4,"rt":$n[3].Sprite,"sn":"glowSprite"},{"a":2,"n":"goreSfx","t":4,"rt":$n[4].List$1(UnityEngine.AudioClip),"sn":"goreSfx"},{"a":2,"n":"gravity","t":4,"rt":$n[0].Single,"sn":"gravity","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ground","t":4,"rt":$n[0].Single,"sn":"ground","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"groundLandscape","t":4,"rt":$n[0].Single,"sn":"groundLandscape","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"groundPortrait","t":4,"rt":$n[0].Single,"sn":"groundPortrait","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"gunLeft","t":4,"rt":$n[0].Int32,"sn":"gunLeft","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.HeaderAttribute("Sound")],"a":2,"n":"gunShotSfx","t":4,"rt":$n[4].List$1(UnityEngine.AudioClip),"sn":"gunShotSfx"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Gun shots", 2, "Press To Aim", false, null)],"a":2,"n":"gunShots","t":4,"rt":$n[0].Int32,"sn":"gunShots","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"gunSprite","t":4,"rt":$n[3].Sprite,"sn":"gunSprite"},{"a":2,"n":"gutsSfx","t":4,"rt":$n[3].AudioClip,"sn":"gutsSfx"},{"a":2,"n":"hand","t":4,"rt":$n[3].RectTransform,"sn":"hand"},{"a":1,"n":"held","t":4,"rt":$n[5].PressToAimPLA.Weapon,"sn":"held"},{"a":1,"n":"heldAngle","t":4,"rt":$n[0].Single,"sn":"heldAngle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"heldGrip","t":4,"rt":$n[3].Vector2,"sn":"heldGrip"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Hint text", 5, "Press To Aim", false, null)],"a":2,"n":"hintString","t":4,"rt":$n[0].String,"sn":"hintString"},{"a":2,"n":"hintText","t":4,"rt":$n[6].TMP_Text,"sn":"hintText"},{"a":2,"n":"hud","t":4,"rt":$n[3].RectTransform,"sn":"hud"},{"a":1,"n":"hudIcons","t":4,"rt":$n[4].List$1(UnityEngine.UI.Image),"sn":"hudIcons","ro":true},{"a":2,"n":"joySfx","t":4,"rt":$n[3].AudioClip,"sn":"joySfx"},{"a":1,"n":"landscape","t":4,"rt":$n[0].Boolean,"sn":"landscape","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"lastInputTime","t":4,"rt":$n[0].Single,"sn":"lastInputTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lastScreen","t":4,"rt":$n[3].Vector2,"sn":"lastScreen"},{"a":1,"n":"layoutDone","t":4,"rt":$n[0].Boolean,"sn":"layoutDone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"locker","t":4,"rt":$n[2].Image,"sn":"locker"},{"a":1,"n":"lockerAxe","t":4,"rt":$n[5].PressToAimPLA.Weapon,"sn":"lockerAxe"},{"a":2,"n":"lockerBrokenSprite","t":4,"rt":$n[3].Sprite,"sn":"lockerBrokenSprite"},{"a":1,"n":"lockerRocket","t":4,"rt":$n[5].PressToAimPLA.Weapon,"sn":"lockerRocket"},{"a":2,"n":"lockerSprite","t":4,"rt":$n[3].Sprite,"sn":"lockerSprite"},{"a":2,"n":"lockerX","t":4,"rt":$n[0].Single,"sn":"lockerX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"looses","t":4,"rt":$n[4].List$1(MelonAd.PressToAimPLA.Loose),"sn":"looses","ro":true},{"a":2,"n":"maxAim","t":4,"rt":$n[0].Single,"sn":"maxAim","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"maxStageWidthLandscape","t":4,"rt":$n[0].Single,"sn":"maxStageWidthLandscape","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Character sprites (0 Head, 1 UpperArm, 2 LowerArm, 3 Chest, 4 Hip, 5 UpperLeg, 6 LowerLeg)")],"a":2,"n":"melonParts","t":4,"rt":$n[4].List$1(UnityEngine.Sprite),"sn":"melonParts"},{"at":[new UnityEngine.HeaderAttribute("Aim")],"a":2,"n":"minAim","t":4,"rt":$n[0].Single,"sn":"minAim","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"muzzleSprite","t":4,"rt":$n[3].Sprite,"sn":"muzzleSprite"},{"a":1,"n":"mvC0","t":4,"rt":$n[0].Single,"sn":"mvC0","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mvC1","t":4,"rt":$n[0].Single,"sn":"mvC1","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mvDur","t":4,"rt":$n[0].Single,"sn":"mvDur","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mvFrom","t":4,"rt":$n[5].PressToAimPLA.Hold,"sn":"mvFrom"},{"a":1,"n":"mvH0","t":4,"rt":$n[0].Single,"sn":"mvH0","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mvH1","t":4,"rt":$n[0].Single,"sn":"mvH1","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mvL0","t":4,"rt":$n[0].Single,"sn":"mvL0","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mvL1","t":4,"rt":$n[0].Single,"sn":"mvL1","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mvT","t":4,"rt":$n[0].Single,"sn":"mvT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mvTo","t":4,"rt":$n[5].PressToAimPLA.Hold,"sn":"mvTo"},{"a":1,"n":"nextDecal","t":4,"rt":$n[0].Int32,"sn":"nextDecal","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"nextSfx","t":4,"rt":$n[0].Int32,"sn":"nextSfx","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"particles","t":4,"rt":$n[4].List$1(MelonAd.PressToAimPLA.Particle),"sn":"particles","ro":true},{"at":[new UnityEngine.HeaderAttribute("Layout (x as a fraction of the stage width, from the center)")],"a":2,"n":"pixelScale","t":4,"rt":$n[0].Single,"sn":"pixelScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"pixelSprite","t":4,"rt":$n[3].Sprite,"sn":"pixelSprite"},{"a":1,"n":"post","t":4,"rt":$n[3].RectTransform,"sn":"post"},{"at":[new UnityEngine.HeaderAttribute("Prop sprites")],"a":2,"n":"postSprite","t":4,"rt":$n[3].Sprite,"sn":"postSprite"},{"a":2,"n":"postX","t":4,"rt":$n[0].Single,"sn":"postX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"pressY","t":4,"rt":$n[0].Single,"sn":"pressY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"propRoot","t":4,"rt":$n[3].RectTransform,"sn":"propRoot"},{"a":2,"n":"pumpkinParts","t":4,"rt":$n[4].List$1(UnityEngine.Sprite),"sn":"pumpkinParts"},{"a":1,"n":"recoil","t":4,"rt":$n[0].Single,"sn":"recoil","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"rocketAmmoSprite","t":4,"rt":$n[3].Sprite,"sn":"rocketAmmoSprite"},{"a":2,"n":"rocketSprite","t":4,"rt":$n[3].Sprite,"sn":"rocketSprite"},{"at":[new UnityEngine.HeaderAttribute("Refs")],"a":2,"n":"scaler","t":4,"rt":$n[2].CanvasScaler,"sn":"scaler"},{"a":2,"n":"sfxSources","t":4,"rt":$n[4].List$1(UnityEngine.AudioSource),"sn":"sfxSources"},{"at":[new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"sfxVolume","t":4,"rt":$n[0].Single,"sn":"sfxVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"shake","t":4,"rt":$n[0].Single,"sn":"shake","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"shooter","t":4,"rt":$n[5].PressToAimPLA.Body,"sn":"shooter"},{"a":2,"n":"shooterX","t":4,"rt":$n[0].Single,"sn":"shooterX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"shots","t":4,"rt":$n[4].List$1(MelonAd.PressToAimPLA.Shot),"sn":"shots","ro":true},{"a":2,"n":"smokeSprite","t":4,"rt":$n[3].Sprite,"sn":"smokeSprite"},{"a":1,"n":"stageW","t":4,"rt":$n[0].Single,"sn":"stageW","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"state","t":4,"rt":$n[5].PressToAimPLA.State,"sn":"state","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.State, System.Enum.toStringFn(MelonAd.PressToAimPLA.State));}},{"a":1,"n":"switching","t":4,"rt":$n[0].Boolean,"sn":"switching","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"target","t":4,"rt":$n[5].PressToAimPLA.Body,"sn":"target"},{"a":2,"n":"targetX","t":4,"rt":$n[0].Single,"sn":"targetX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"throwing","t":4,"rt":$n[0].Boolean,"sn":"throwing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"topShade","t":4,"rt":$n[3].RectTransform,"sn":"topShade"},{"a":1,"n":"tutorialT","t":4,"rt":$n[0].Single,"sn":"tutorialT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"tutorialVisible","t":4,"rt":$n[0].Boolean,"sn":"tutorialVisible","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"uiRoot","t":4,"rt":$n[3].RectTransform,"sn":"uiRoot"},{"a":2,"n":"wallTiles","t":4,"rt":$n[2].RawImage,"sn":"wallTiles"},{"a":2,"n":"whooshSfx","t":4,"rt":$n[3].AudioClip,"sn":"whooshSfx"},{"a":2,"n":"world","t":4,"rt":$n[3].RectTransform,"sn":"world"}]}; }, $n);
    /*MelonAd.PressToAimPLA end.*/

    /*MelonAd.PressToAimPLA+Part start.*/
    $m("MelonAd.PressToAimPLA.Part", function () { return {"td":$n[5].PressToAimPLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"back","t":4,"rt":$n[0].Boolean,"sn":"back","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"body","t":4,"rt":$n[5].PressToAimPLA.Body,"sn":"body"},{"a":2,"n":"bone","t":4,"rt":$n[0].Boolean,"sn":"bone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"img","t":4,"rt":$n[2].Image,"sn":"img"},{"a":2,"n":"kind","t":4,"rt":$n[0].Int32,"sn":"kind","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"r","t":4,"rt":$n[3].RectTransform,"sn":"r"}]}; }, $n);
    /*MelonAd.PressToAimPLA+Part end.*/

    /*MelonAd.PressToAimPLA+Body start.*/
    $m("MelonAd.PressToAimPLA.Body", function () { return {"td":$n[5].PressToAimPLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"armB","t":4,"rt":$n[0].Single,"sn":"armB","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"armBack","t":4,"rt":$n[3].RectTransform,"sn":"armBack"},{"a":2,"n":"armF","t":4,"rt":$n[0].Single,"sn":"armF","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"armFront","t":4,"rt":$n[3].RectTransform,"sn":"armFront"},{"a":2,"n":"bloodColor","t":4,"rt":$n[3].Color,"sn":"bloodColor"},{"a":2,"n":"crouch","t":4,"rt":$n[0].Single,"sn":"crouch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"dead","t":4,"rt":$n[0].Boolean,"sn":"dead","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"elbowB","t":4,"rt":$n[3].RectTransform,"sn":"elbowB"},{"a":2,"n":"elbowF","t":4,"rt":$n[3].RectTransform,"sn":"elbowF"},{"a":2,"n":"elbowFree","t":4,"rt":$n[0].Single,"sn":"elbowFree","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"faceLeft","t":4,"rt":$n[0].Boolean,"sn":"faceLeft","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"handB","t":4,"rt":$n[3].Vector2,"sn":"handB"},{"a":2,"n":"handF","t":4,"rt":$n[3].Vector2,"sn":"handF"},{"a":2,"n":"handPoint","t":4,"rt":$n[3].RectTransform,"sn":"handPoint"},{"a":2,"n":"head","t":4,"rt":$n[5].PressToAimPLA.Part,"sn":"head"},{"a":2,"n":"headGroup","t":4,"rt":$n[3].RectTransform,"sn":"headGroup"},{"a":2,"n":"headTilt","t":4,"rt":$n[0].Single,"sn":"headTilt","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"idleT","t":4,"rt":$n[0].Single,"sn":"idleT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"ikB","t":4,"rt":$n[0].Boolean,"sn":"ikB","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"ikF","t":4,"rt":$n[0].Boolean,"sn":"ikF","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"kick","t":4,"rt":$n[0].Single,"sn":"kick","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"kickVel","t":4,"rt":$n[0].Single,"sn":"kickVel","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"lean","t":4,"rt":$n[0].Single,"sn":"lean","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"parts","t":4,"rt":$n[4].List$1(MelonAd.PressToAimPLA.Part),"sn":"parts","ro":true},{"a":2,"n":"root","t":4,"rt":$n[3].RectTransform,"sn":"root"},{"a":2,"n":"shinB","t":4,"rt":$n[3].RectTransform,"sn":"shinB"},{"a":2,"n":"shinF","t":4,"rt":$n[3].RectTransform,"sn":"shinF"},{"a":2,"n":"skin","t":4,"rt":$n[4].List$1(UnityEngine.Sprite),"sn":"skin"},{"a":2,"n":"skinColor","t":4,"rt":$n[3].Color,"sn":"skinColor"},{"a":2,"n":"thighB","t":4,"rt":$n[3].RectTransform,"sn":"thighB"},{"a":2,"n":"thighF","t":4,"rt":$n[3].RectTransform,"sn":"thighF"},{"a":2,"n":"torso","t":4,"rt":$n[3].RectTransform,"sn":"torso"},{"a":2,"n":"weaponSlot","t":4,"rt":$n[3].RectTransform,"sn":"weaponSlot"}]}; }, $n);
    /*MelonAd.PressToAimPLA+Body end.*/

    /*MelonAd.PressToAimPLA+Weapon start.*/
    $m("MelonAd.PressToAimPLA.Weapon", function () { return {"td":$n[5].PressToAimPLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"grip","t":4,"rt":$n[3].Vector2,"sn":"grip"},{"a":2,"n":"img","t":4,"rt":$n[2].Image,"sn":"img"},{"a":2,"n":"muzzle","t":4,"rt":$n[3].Vector2,"sn":"muzzle"},{"a":2,"n":"r","t":4,"rt":$n[3].RectTransform,"sn":"r"},{"a":2,"n":"size","t":4,"rt":$n[3].Vector2,"sn":"size"},{"a":2,"n":"type","t":4,"rt":$n[0].Int32,"sn":"type","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*MelonAd.PressToAimPLA+Weapon end.*/

    /*MelonAd.PressToAimPLA+Loose start.*/
    $m("MelonAd.PressToAimPLA.Loose", function () { return {"td":$n[5].PressToAimPLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"flat","t":4,"rt":$n[0].Single,"sn":"flat","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"r","t":4,"rt":$n[3].RectTransform,"sn":"r"},{"a":2,"n":"radius","t":4,"rt":$n[0].Single,"sn":"radius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"resting","t":4,"rt":$n[0].Boolean,"sn":"resting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"spin","t":4,"rt":$n[0].Single,"sn":"spin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"vel","t":4,"rt":$n[3].Vector2,"sn":"vel"}]}; }, $n);
    /*MelonAd.PressToAimPLA+Loose end.*/

    /*MelonAd.PressToAimPLA+Particle start.*/
    $m("MelonAd.PressToAimPLA.Particle", function () { return {"td":$n[5].PressToAimPLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"active","t":4,"rt":$n[0].Boolean,"sn":"active","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"c0","t":4,"rt":$n[3].Color,"sn":"c0"},{"a":2,"n":"c1","t":4,"rt":$n[3].Color,"sn":"c1"},{"a":2,"n":"drag","t":4,"rt":$n[0].Single,"sn":"drag","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"dur","t":4,"rt":$n[0].Single,"sn":"dur","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"floor","t":4,"rt":$n[0].Boolean,"sn":"floor","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"grav","t":4,"rt":$n[0].Single,"sn":"grav","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"img","t":4,"rt":$n[2].Image,"sn":"img"},{"a":2,"n":"r","t":4,"rt":$n[3].RectTransform,"sn":"r"},{"a":2,"n":"rot0","t":4,"rt":$n[0].Single,"sn":"rot0","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"s0","t":4,"rt":$n[0].Single,"sn":"s0","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"s1","t":4,"rt":$n[0].Single,"sn":"s1","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"size","t":4,"rt":$n[3].Vector2,"sn":"size"},{"a":2,"n":"spin","t":4,"rt":$n[0].Single,"sn":"spin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"vel","t":4,"rt":$n[3].Vector2,"sn":"vel"}]}; }, $n);
    /*MelonAd.PressToAimPLA+Particle end.*/

    /*MelonAd.PressToAimPLA+HitType start.*/
    $m("MelonAd.PressToAimPLA.HitType", function () { return {"td":$n[5].PressToAimPLA,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Apple","is":true,"t":4,"rt":$n[5].PressToAimPLA.HitType,"sn":"Apple","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.HitType, System.Enum.toStringFn(MelonAd.PressToAimPLA.HitType));}},{"a":2,"n":"Floor","is":true,"t":4,"rt":$n[5].PressToAimPLA.HitType,"sn":"Floor","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.HitType, System.Enum.toStringFn(MelonAd.PressToAimPLA.HitType));}},{"a":2,"n":"None","is":true,"t":4,"rt":$n[5].PressToAimPLA.HitType,"sn":"None","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.HitType, System.Enum.toStringFn(MelonAd.PressToAimPLA.HitType));}},{"a":2,"n":"Part","is":true,"t":4,"rt":$n[5].PressToAimPLA.HitType,"sn":"Part","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.HitType, System.Enum.toStringFn(MelonAd.PressToAimPLA.HitType));}},{"a":2,"n":"Post","is":true,"t":4,"rt":$n[5].PressToAimPLA.HitType,"sn":"Post","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.HitType, System.Enum.toStringFn(MelonAd.PressToAimPLA.HitType));}}]}; }, $n);
    /*MelonAd.PressToAimPLA+HitType end.*/

    /*MelonAd.PressToAimPLA+Hit start.*/
    $m("MelonAd.PressToAimPLA.Hit", function () { return {"td":$n[5].PressToAimPLA,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"dist","t":4,"rt":$n[0].Single,"sn":"dist","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"part","t":4,"rt":$n[5].PressToAimPLA.Part,"sn":"part"},{"a":2,"n":"point","t":4,"rt":$n[3].Vector2,"sn":"point"},{"a":2,"n":"type","t":4,"rt":$n[5].PressToAimPLA.HitType,"sn":"type","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.HitType, System.Enum.toStringFn(MelonAd.PressToAimPLA.HitType));}}]}; }, $n);
    /*MelonAd.PressToAimPLA+Hit end.*/

    /*MelonAd.PressToAimPLA+Shot start.*/
    $m("MelonAd.PressToAimPLA.Shot", function () { return {"td":$n[5].PressToAimPLA,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"dir","t":4,"rt":$n[3].Vector2,"sn":"dir"},{"a":2,"n":"hit","t":4,"rt":$n[5].PressToAimPLA.Hit,"sn":"hit"},{"a":2,"n":"passedApple","t":4,"rt":$n[0].Boolean,"sn":"passedApple","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"pos","t":4,"rt":$n[3].Vector2,"sn":"pos"},{"a":2,"n":"r","t":4,"rt":$n[3].RectTransform,"sn":"r"},{"a":2,"n":"speed","t":4,"rt":$n[0].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"spin","t":4,"rt":$n[0].Single,"sn":"spin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"traveled","t":4,"rt":$n[0].Single,"sn":"traveled","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"weapon","t":4,"rt":$n[0].Int32,"sn":"weapon","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*MelonAd.PressToAimPLA+Shot end.*/

    /*MelonAd.PressToAimPLA+State start.*/
    $m("MelonAd.PressToAimPLA.State", function () { return {"td":$n[5].PressToAimPLA,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Aiming","is":true,"t":4,"rt":$n[5].PressToAimPLA.State,"sn":"Aiming","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.State, System.Enum.toStringFn(MelonAd.PressToAimPLA.State));}},{"a":2,"n":"Blast","is":true,"t":4,"rt":$n[5].PressToAimPLA.State,"sn":"Blast","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.State, System.Enum.toStringFn(MelonAd.PressToAimPLA.State));}},{"a":2,"n":"Busy","is":true,"t":4,"rt":$n[5].PressToAimPLA.State,"sn":"Busy","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.State, System.Enum.toStringFn(MelonAd.PressToAimPLA.State));}},{"a":2,"n":"End","is":true,"t":4,"rt":$n[5].PressToAimPLA.State,"sn":"End","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.State, System.Enum.toStringFn(MelonAd.PressToAimPLA.State));}},{"a":2,"n":"Flying","is":true,"t":4,"rt":$n[5].PressToAimPLA.State,"sn":"Flying","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.State, System.Enum.toStringFn(MelonAd.PressToAimPLA.State));}},{"a":2,"n":"Ready","is":true,"t":4,"rt":$n[5].PressToAimPLA.State,"sn":"Ready","box":function ($v) { return Bridge.box($v, MelonAd.PressToAimPLA.State, System.Enum.toStringFn(MelonAd.PressToAimPLA.State));}}]}; }, $n);
    /*MelonAd.PressToAimPLA+State end.*/

    /*MelonAd.PressToAimPLA+Hold start.*/
    $m("MelonAd.PressToAimPLA.Hold", function () { return {"td":$n[5].PressToAimPLA,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"angle","t":4,"rt":$n[0].Single,"sn":"angle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"grip","t":4,"rt":$n[3].Vector2,"sn":"grip"},{"a":2,"n":"handB","t":4,"rt":$n[3].Vector2,"sn":"handB"},{"a":2,"n":"handF","t":4,"rt":$n[3].Vector2,"sn":"handF"}]}; }, $n);
    /*MelonAd.PressToAimPLA+Hold end.*/

    /*MelonAd.CharacterSelector start.*/
    $m("MelonAd.CharacterSelector", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Apply","t":8,"sn":"Apply","rt":$n[5].Ragdoll},{"a":2,"n":"Current","t":16,"rt":$n[5].Ragdoll,"g":{"a":2,"n":"get_Current","t":8,"rt":$n[5].Ragdoll,"fg":"Current"},"fn":"Current"},{"a":2,"n":"characters","t":4,"rt":System.Array.type(MelonAd.Ragdoll),"sn":"characters"},{"at":[new UnityEngine.TooltipAttribute("Driven by LunaController.Character when a LunaController is in the scene."),new UnityEngine.RangeAttribute(0.0, 5.0)],"a":2,"n":"index","t":4,"rt":$n[0].Int32,"sn":"index","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*MelonAd.CharacterSelector end.*/

    /*MelonAd.Ragdoll start.*/
    $m("MelonAd.Ragdoll", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Blocked","t":8,"pi":[{"n":"hazard","pt":$n[3].Collider2D,"ps":0},{"n":"c","pt":$n[3].Collision2D,"ps":1},{"n":"p","pt":$n[5].RagdollPart,"ps":2}],"sn":"Blocked","rt":$n[0].Boolean,"p":[$n[3].Collider2D,$n[3].Collision2D,$n[5].RagdollPart],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Burn","t":8,"pi":[{"n":"p","pt":$n[5].RagdollPart,"ps":0}],"sn":"Burn","rt":$n[0].Void,"p":[$n[5].RagdollPart]},{"a":1,"n":"Die","t":8,"sn":"Die","rt":$n[0].Void},{"a":1,"n":"Eaten","t":8,"pi":[{"n":"p","pt":$n[5].RagdollPart,"ps":0},{"n":"pit","pt":$n[5].MonsterPit,"ps":1}],"sn":"Eaten","rt":$n[0].Void,"p":[$n[5].RagdollPart,$n[5].MonsterPit]},{"a":1,"n":"FixedUpdate","t":8,"sn":"FixedUpdate","rt":$n[0].Void},{"a":1,"n":"Grounded","t":8,"sn":"Grounded","rt":$n[0].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"InExit","t":8,"sn":"InExit","rt":$n[0].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"IsFoot","t":8,"pi":[{"n":"p","pt":$n[5].RagdollPart,"ps":0}],"sn":"IsFoot","rt":$n[0].Boolean,"p":[$n[5].RagdollPart],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"IsGround","is":true,"t":8,"pi":[{"n":"o","pt":$n[3].Collider2D,"ps":0}],"sn":"IsGround","rt":$n[0].Boolean,"p":[$n[3].Collider2D],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Melt","t":8,"pi":[{"n":"p","pt":$n[5].RagdollPart,"ps":0}],"sn":"Melt","rt":$n[0].Void,"p":[$n[5].RagdollPart]},{"a":2,"n":"OnPartCollision","t":8,"pi":[{"n":"p","pt":$n[5].RagdollPart,"ps":0},{"n":"c","pt":$n[3].Collision2D,"ps":1}],"sn":"OnPartCollision","rt":$n[0].Void,"p":[$n[5].RagdollPart,$n[3].Collision2D]},{"a":2,"n":"OnPartCollisionExit","t":8,"pi":[{"n":"p","pt":$n[5].RagdollPart,"ps":0},{"n":"c","pt":$n[3].Collision2D,"ps":1}],"sn":"OnPartCollisionExit","rt":$n[0].Void,"p":[$n[5].RagdollPart,$n[3].Collision2D]},{"a":2,"n":"OnPartTrigger","t":8,"pi":[{"n":"p","pt":$n[5].RagdollPart,"ps":0},{"n":"other","pt":$n[3].Collider2D,"ps":1}],"sn":"OnPartTrigger","rt":$n[0].Void,"p":[$n[5].RagdollPart,$n[3].Collider2D]},{"a":2,"n":"OnPartTriggerExit","t":8,"pi":[{"n":"p","pt":$n[5].RagdollPart,"ps":0},{"n":"other","pt":$n[3].Collider2D,"ps":1}],"sn":"OnPartTriggerExit","rt":$n[0].Void,"p":[$n[5].RagdollPart,$n[3].Collider2D]},{"a":2,"n":"ResetState","t":8,"sn":"ResetState","rt":$n[0].Void},{"a":1,"n":"Shot","t":8,"pi":[{"n":"p","pt":$n[5].RagdollPart,"ps":0}],"sn":"Shot","rt":$n[0].Void,"p":[$n[5].RagdollPart]},{"a":1,"n":"StartHole","t":8,"pi":[{"n":"p","pt":$n[5].RagdollPart,"ps":0}],"sn":"StartHole","rt":$n[0].Void,"p":[$n[5].RagdollPart]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Dead","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Dead","t":8,"rt":$n[0].Boolean,"fg":"Dead","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_Dead","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"Dead"},"fn":"Dead"},{"at":[new UnityEngine.TooltipAttribute("Static colliders on these layers (pins, walls) block flame / bullet hits.")],"a":2,"n":"blockMask","t":4,"rt":$n[3].LayerMask,"sn":"blockMask"},{"a":1,"n":"eaten","t":4,"rt":$n[0].Boolean,"sn":"eaten","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"exitContacts","t":4,"rt":$n[0].Int32,"sn":"exitContacts","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.TooltipAttribute("Seconds the (alive) man must stay inside the exit zone before it counts as a win.")],"a":2,"n":"exitStayTime","t":4,"rt":$n[0].Single,"sn":"exitStayTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"exitTimer","t":4,"rt":$n[0].Single,"sn":"exitTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"footPull","t":4,"rt":$n[0].Single,"sn":"footPull","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"groundContacts","t":4,"rt":$n[0].Int32,"sn":"groundContacts","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"head","t":4,"rt":$n[5].RagdollPart,"sn":"head"},{"a":2,"n":"headLift","t":4,"rt":$n[0].Single,"sn":"headLift","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hole","t":4,"rt":$n[3].SpriteMask,"sn":"hole"},{"a":2,"n":"holeDiameter","t":4,"rt":$n[0].Single,"sn":"holeDiameter","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"holeT","t":4,"rt":$n[0].Single,"sn":"holeT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"kisDead","t":4,"rt":$n[0].Boolean,"sn":"kisDead","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"leftFoot","t":4,"rt":$n[5].RagdollPart,"sn":"leftFoot"},{"a":2,"n":"parts","t":4,"rt":System.Array.type(MelonAd.RagdollPart),"sn":"parts"},{"a":2,"n":"rightFoot","t":4,"rt":$n[5].RagdollPart,"sn":"rightFoot"},{"a":1,"n":"smokeTimer","t":4,"rt":$n[0].Single,"sn":"smokeTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<Dead>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"Dead","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*MelonAd.Ragdoll end.*/

    /*MelonAd.RagdollPart start.*/
    $m("MelonAd.RagdollPart", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"OnCollisionEnter2D","t":8,"pi":[{"n":"c","pt":$n[3].Collision2D,"ps":0}],"sn":"OnCollisionEnter2D","rt":$n[0].Void,"p":[$n[3].Collision2D]},{"a":1,"n":"OnCollisionExit2D","t":8,"pi":[{"n":"c","pt":$n[3].Collision2D,"ps":0}],"sn":"OnCollisionExit2D","rt":$n[0].Void,"p":[$n[3].Collision2D]},{"a":1,"n":"OnTriggerEnter2D","t":8,"pi":[{"n":"c","pt":$n[3].Collider2D,"ps":0}],"sn":"OnTriggerEnter2D","rt":$n[0].Void,"p":[$n[3].Collider2D]},{"a":1,"n":"OnTriggerExit2D","t":8,"pi":[{"n":"c","pt":$n[3].Collider2D,"ps":0}],"sn":"OnTriggerExit2D","rt":$n[0].Void,"p":[$n[3].Collider2D]},{"a":2,"n":"ShowBurnt","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"ShowBurnt","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"ShowSkeleton","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"ShowSkeleton","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"burnt","t":4,"rt":$n[3].SpriteRenderer,"sn":"burnt"},{"a":2,"n":"burntExtras","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"burntExtras"},{"a":2,"n":"owner","t":4,"rt":$n[5].Ragdoll,"sn":"owner"},{"a":2,"n":"rb","t":4,"rt":$n[3].Rigidbody2D,"sn":"rb"},{"a":2,"n":"skeleton","t":4,"rt":$n[3].SpriteRenderer,"sn":"skeleton"},{"a":2,"n":"skin","t":4,"rt":$n[3].SpriteRenderer,"sn":"skin"},{"a":2,"n":"skinExtras","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"skinExtras"}]}; }, $n);
    /*MelonAd.RagdollPart end.*/

    /*MelonAd.CtaOverlay start.*/
    $m("MelonAd.CtaOverlay", function () { return {"att":1048577,"a":2,"at":[new UnityEngine.RequireComponent.ctor(UnityEngine.UI.Image)],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Hide","t":8,"sn":"Hide","rt":$n[0].Void},{"a":1,"n":"OnClick","t":8,"sn":"OnClick","rt":$n[0].Void},{"a":2,"n":"Show","t":8,"sn":"Show","rt":$n[0].Void},{"a":1,"n":"button","t":4,"rt":$n[2].Button,"sn":"button"}]}; }, $n);
    /*MelonAd.CtaOverlay end.*/

    /*MelonAd.UIController start.*/
    $m("MelonAd.UIController", function () { return {"nested":[$n[5].UIController.Popup],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AnimateHead","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"AnimateHead","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"ApplyIntro","t":8,"sn":"ApplyIntro","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"DismissIntro","t":8,"sn":"DismissIntro","rt":$n[0].Void},{"a":2,"n":"HideFail","t":8,"sn":"HideFail","rt":$n[0].Void},{"a":2,"n":"HideWin","t":8,"sn":"HideWin","rt":$n[0].Void},{"a":1,"n":"OnNextClicked","t":8,"sn":"OnNextClicked","rt":$n[0].Void},{"a":1,"n":"OnRetryClicked","t":8,"sn":"OnRetryClicked","rt":$n[0].Void},{"a":2,"n":"ShowFail","t":8,"sn":"ShowFail","rt":$n[0].Void},{"a":2,"n":"ShowHint","t":8,"pi":[{"n":"visible","pt":$n[0].Boolean,"ps":0}],"sn":"ShowHint","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"ShowWin","t":8,"sn":"ShowWin","rt":$n[0].Void},{"a":1,"n":"TickIntro","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"TickIntro","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"Wiggle","is":true,"t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0}],"sn":"Wiggle","rt":$n[0].Single,"p":[$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"IntroActive","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IntroActive","t":8,"rt":$n[0].Boolean,"fg":"IntroActive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IntroActive"},{"a":2,"n":"button","t":4,"rt":$n[3].RectTransform,"sn":"button"},{"a":1,"n":"fail","t":4,"rt":$n[5].UIController.Popup,"sn":"fail"},{"at":[new UnityEngine.HeaderAttribute("Fail popup")],"a":2,"n":"failRoot","t":4,"rt":$n[3].GameObject,"sn":"failRoot"},{"a":2,"n":"finger","t":4,"rt":$n[3].RectTransform,"sn":"finger"},{"a":2,"n":"head","t":4,"rt":$n[3].RectTransform,"sn":"head"},{"a":1,"n":"headPhase","t":4,"rt":$n[0].Int32,"sn":"headPhase","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"headRot0","t":4,"rt":$n[3].Quaternion,"sn":"headRot0"},{"a":1,"n":"headScale0","t":4,"rt":$n[3].Vector3,"sn":"headScale0"},{"a":1,"n":"headT","t":4,"rt":$n[0].Single,"sn":"headT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Hint")],"a":2,"n":"hint","t":4,"rt":$n[3].GameObject,"sn":"hint"},{"a":2,"n":"introCard","t":4,"rt":$n[3].RectTransform,"sn":"introCard"},{"at":[new UnityEngine.TooltipAttribute("Seconds before the intro hides itself (a tap hides it earlier).")],"a":2,"n":"introDuration","t":4,"rt":$n[0].Single,"sn":"introDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"introFade","t":4,"rt":$n[0].Single,"sn":"introFade","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"introGroup","t":4,"rt":$n[3].CanvasGroup,"sn":"introGroup"},{"a":1,"n":"introOutT","t":4,"rt":$n[0].Single,"sn":"introOutT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Intro (\"Survive 99 nights\")")],"a":2,"n":"introRoot","t":4,"rt":$n[3].GameObject,"sn":"introRoot"},{"a":1,"n":"introScale0","t":4,"rt":$n[3].Vector3,"sn":"introScale0"},{"a":1,"n":"introT","t":4,"rt":$n[0].Single,"sn":"introT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"nextButton","t":4,"rt":$n[2].Button,"sn":"nextButton"},{"a":2,"n":"panel","t":4,"rt":$n[3].RectTransform,"sn":"panel"},{"a":2,"n":"panelGroup","t":4,"rt":$n[3].CanvasGroup,"sn":"panelGroup"},{"a":2,"n":"pulseDuration","t":4,"rt":$n[0].Single,"sn":"pulseDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"retryButton","t":4,"rt":$n[2].Button,"sn":"retryButton"},{"at":[new UnityEngine.HeaderAttribute("Animation")],"a":2,"n":"slideDistance","t":4,"rt":$n[0].Single,"sn":"slideDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"slideDuration","t":4,"rt":$n[0].Single,"sn":"slideDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"wiggleDuration","t":4,"rt":$n[0].Single,"sn":"wiggleDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"win","t":4,"rt":$n[5].UIController.Popup,"sn":"win"},{"a":2,"n":"winButton","t":4,"rt":$n[3].RectTransform,"sn":"winButton"},{"a":2,"n":"winFinger","t":4,"rt":$n[3].RectTransform,"sn":"winFinger"},{"a":2,"n":"winPanel","t":4,"rt":$n[3].RectTransform,"sn":"winPanel"},{"a":2,"n":"winPanelGroup","t":4,"rt":$n[3].CanvasGroup,"sn":"winPanelGroup"},{"at":[new UnityEngine.HeaderAttribute("Win popup")],"a":2,"n":"winRoot","t":4,"rt":$n[3].GameObject,"sn":"winRoot"}]}; }, $n);
    /*MelonAd.UIController end.*/

    /*MelonAd.UIController+Popup start.*/
    $m("MelonAd.UIController.Popup", function () { return {"td":$n[5].UIController,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AnimateButton","t":8,"pi":[{"n":"ui","pt":$n[5].UIController,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1}],"sn":"AnimateButton","rt":$n[0].Void,"p":[$n[5].UIController,$n[0].Single]},{"a":1,"n":"Apply","t":8,"pi":[{"n":"ui","pt":$n[5].UIController,"ps":0},{"n":"k0","pt":$n[0].Single,"ps":1}],"sn":"Apply","rt":$n[0].Void,"p":[$n[5].UIController,$n[0].Single]},{"a":2,"n":"Hide","t":8,"sn":"Hide","rt":$n[0].Void},{"a":2,"n":"Init","t":8,"sn":"Init","rt":$n[0].Void},{"a":2,"n":"Show","t":8,"pi":[{"n":"ui","pt":$n[5].UIController,"ps":0}],"sn":"Show","rt":$n[0].Void,"p":[$n[5].UIController]},{"a":2,"n":"Tick","t":8,"pi":[{"n":"ui","pt":$n[5].UIController,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1}],"sn":"Tick","rt":$n[0].Void,"p":[$n[5].UIController,$n[0].Single]},{"a":2,"n":"Valid","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Valid","t":8,"rt":$n[0].Boolean,"fg":"Valid","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Valid"},{"a":1,"n":"btnPhase","t":4,"rt":$n[0].Int32,"sn":"btnPhase","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"btnT","t":4,"rt":$n[0].Single,"sn":"btnT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"button","t":4,"rt":$n[3].RectTransform,"sn":"button"},{"a":1,"n":"buttonRot0","t":4,"rt":$n[3].Quaternion,"sn":"buttonRot0"},{"a":1,"n":"buttonScale0","t":4,"rt":$n[3].Vector3,"sn":"buttonScale0"},{"a":2,"n":"finger","t":4,"rt":$n[3].RectTransform,"sn":"finger"},{"a":1,"n":"fingerScale0","t":4,"rt":$n[3].Vector3,"sn":"fingerScale0"},{"a":2,"n":"group","t":4,"rt":$n[3].CanvasGroup,"sn":"group"},{"a":2,"n":"panel","t":4,"rt":$n[3].RectTransform,"sn":"panel"},{"a":1,"n":"panelPos0","t":4,"rt":$n[3].Vector2,"sn":"panelPos0"},{"a":2,"n":"root","t":4,"rt":$n[3].GameObject,"sn":"root"},{"a":2,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MelonAd.UIController+Popup end.*/

    /*MelonAd.WeaponInventoryPLA start.*/
    $m("MelonAd.WeaponInventoryPLA", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Anim","t":8,"pi":[{"n":"dur","pt":$n[0].Single,"ps":0},{"n":"step","pt":Function,"ps":1}],"sn":"Anim","rt":$n[1].IEnumerator,"p":[$n[0].Single,Function]},{"a":1,"n":"ApplyLayout","t":8,"pi":[{"n":"force","pt":$n[0].Boolean,"ps":0}],"sn":"ApplyLayout","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"ApplySafeArea","t":8,"sn":"ApplySafeArea","rt":$n[0].Void},{"a":1,"n":"ApplyTab","t":8,"pi":[{"n":"lab","pt":$n[0].Boolean,"ps":0}],"sn":"ApplyTab","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"BindSlot","t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0}],"sn":"BindSlot","rt":$n[0].Void,"p":[$n[3].RectTransform]},{"a":1,"n":"CreateSafeRoot","t":8,"sn":"CreateSafeRoot","rt":$n[0].Void},{"a":1,"n":"EndTimer","t":8,"sn":"EndTimer","rt":$n[1].IEnumerator},{"a":1,"n":"FitBackground","t":8,"sn":"FitBackground","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"LayoutGrid","t":8,"sn":"LayoutGrid","rt":$n[0].Void},{"a":1,"n":"LayoutPage","t":8,"pi":[{"n":"page","pt":$n[3].RectTransform,"ps":0},{"n":"items","pt":$n[4].List$1(UnityEngine.RectTransform),"ps":1},{"n":"isHeader","pt":$n[4].List$1(System.Boolean),"ps":2},{"n":"width","pt":$n[0].Single,"ps":3}],"sn":"LayoutPage","rt":$n[0].Void,"p":[$n[3].RectTransform,$n[4].List$1(UnityEngine.RectTransform),$n[4].List$1(System.Boolean),$n[0].Single]},{"a":1,"n":"OnPlay","t":8,"sn":"OnPlay","rt":$n[0].Void},{"a":1,"n":"OnSlot","t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0}],"sn":"OnSlot","rt":$n[0].Void,"p":[$n[3].RectTransform]},{"a":1,"n":"OnStart","t":8,"sn":"OnStart","rt":$n[0].Void},{"a":1,"n":"OpenStore","t":8,"sn":"OpenStore","rt":$n[0].Void},{"a":1,"n":"Place","is":true,"t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0},{"n":"anchor","pt":$n[3].Vector2,"ps":1},{"n":"size","pt":$n[3].Vector2,"ps":2}],"sn":"Place","rt":$n[0].Void,"p":[$n[3].RectTransform,$n[3].Vector2,$n[3].Vector2]},{"a":2,"n":"PlaySfx","t":8,"pi":[{"n":"clip","pt":$n[3].AudioClip,"ps":0},{"n":"pitch","pt":$n[0].Single,"ps":1}],"sn":"PlaySfx","rt":$n[0].Void,"p":[$n[3].AudioClip,$n[0].Single]},{"a":1,"n":"Pop","t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0}],"sn":"Pop","rt":$n[1].IEnumerator,"p":[$n[3].RectTransform]},{"a":1,"n":"RefreshGridNow","t":8,"sn":"RefreshGridNow","rt":$n[0].Void},{"a":1,"n":"ScrollHint","t":8,"sn":"ScrollHint","rt":$n[1].IEnumerator},{"a":1,"n":"Select","t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0}],"sn":"Select","rt":$n[0].Void,"p":[$n[3].RectTransform]},{"a":1,"n":"SetContentY","t":8,"pi":[{"n":"y","pt":$n[0].Single,"ps":0}],"sn":"SetContentY","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"SetHandAlpha","t":8,"pi":[{"n":"a","pt":$n[0].Single,"ps":0}],"sn":"SetHandAlpha","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"SetHandScale","t":8,"pi":[{"n":"s","pt":$n[0].Single,"ps":0}],"sn":"SetHandScale","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"SetRect","is":true,"t":8,"pi":[{"n":"r","pt":$n[3].RectTransform,"ps":0},{"n":"aMin","pt":$n[3].Vector2,"ps":1},{"n":"aMax","pt":$n[3].Vector2,"ps":2},{"n":"offMin","pt":$n[3].Vector2,"ps":3},{"n":"offMax","pt":$n[3].Vector2,"ps":4}],"sn":"SetRect","rt":$n[0].Void,"p":[$n[3].RectTransform,$n[3].Vector2,$n[3].Vector2,$n[3].Vector2,$n[3].Vector2]},{"a":1,"n":"ShowEndcard","t":8,"sn":"ShowEndcard","rt":$n[0].Void},{"a":1,"n":"ShowTab","t":8,"pi":[{"n":"lab","pt":$n[0].Boolean,"ps":0}],"sn":"ShowTab","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"StyleTab","t":8,"pi":[{"n":"bg","pt":$n[2].Image,"ps":0},{"n":"label","pt":$n[6].TMP_Text,"ps":1},{"n":"on","pt":$n[0].Boolean,"ps":2}],"sn":"StyleTab","rt":$n[0].Void,"p":[$n[2].Image,$n[6].TMP_Text,$n[0].Boolean]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BGM", 1, "Weapon Inventory")],"a":2,"n":"BGM","t":4,"rt":$n[3].AudioClip,"sn":"BGM"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("Background", 0, "Weapon Inventory")],"a":2,"n":"BGTexture","t":4,"rt":$n[3].Texture2D,"sn":"BGTexture"},{"at":[new UnityEngine.TooltipAttribute("Seconds from game start until the store opens automatically. 0 = off."),new UnityEngine.LunaPlaygroundFieldAttribute("End Time (s, 0 = off)", 2, "Weapon Inventory", false, null)],"a":2,"n":"EndTime","t":4,"rt":$n[0].Single,"sn":"EndTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"background","t":4,"rt":$n[2].RawImage,"sn":"background"},{"a":2,"n":"bgmSource","t":4,"rt":$n[3].AudioSource,"sn":"bgmSource"},{"at":[new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"bgmVolume","t":4,"rt":$n[0].Single,"sn":"bgmVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("START button.")],"a":2,"n":"clickSfx","t":4,"rt":$n[3].AudioClip,"sn":"clickSfx"},{"at":[new UnityEngine.TooltipAttribute("Active page content (inventory at start).")],"a":2,"n":"content","t":4,"rt":$n[3].RectTransform,"sn":"content"},{"a":2,"n":"ctaArea","t":4,"rt":$n[3].RectTransform,"sn":"ctaArea"},{"a":2,"n":"endcard","t":4,"rt":$n[3].GameObject,"sn":"endcard"},{"a":1,"n":"endcardVisible","t":4,"rt":$n[0].Boolean,"sn":"endcardVisible","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"gap","t":4,"rt":$n[0].Single,"sn":"gap","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Hand tutorial (swipe hint)")],"a":2,"n":"hand","t":4,"rt":$n[3].RectTransform,"sn":"hand"},{"a":2,"n":"handImage","t":4,"rt":$n[2].Image,"sn":"handImage"},{"at":[new UnityEngine.TooltipAttribute("true: finger swipes up (list scrolls to the items below). Auto-flips at the end of the list.")],"a":2,"n":"handSwipeUp","t":4,"rt":$n[0].Boolean,"sn":"handSwipeUp","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"header","t":4,"rt":$n[3].RectTransform,"sn":"header"},{"a":1,"n":"hintAborted","t":4,"rt":$n[0].Boolean,"sn":"hintAborted","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.TooltipAttribute("Seconds before the first hint.")],"a":2,"n":"hintDelay","t":4,"rt":$n[0].Single,"sn":"hintDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hintDistance","t":4,"rt":$n[0].Single,"sn":"hintDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Seconds without touch before the hint shows again.")],"a":2,"n":"idleRepeat","t":4,"rt":$n[0].Single,"sn":"idleRepeat","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"inventoryContent","t":4,"rt":$n[3].RectTransform,"sn":"inventoryContent"},{"a":2,"n":"inventoryPanel","t":4,"rt":$n[3].RectTransform,"sn":"inventoryPanel"},{"at":[new UnityEngine.HeaderAttribute("Laboratory page")],"a":2,"n":"labContent","t":4,"rt":$n[3].RectTransform,"sn":"labContent"},{"at":[new UnityEngine.TooltipAttribute("Same order as labItems: true = full-width section header row.")],"a":2,"n":"labIsHeader","t":4,"rt":$n[4].List$1(System.Boolean),"sn":"labIsHeader"},{"at":[new UnityEngine.TooltipAttribute("Lab page children in order: section headers and item slots.")],"a":2,"n":"labItems","t":4,"rt":$n[4].List$1(UnityEngine.RectTransform),"sn":"labItems"},{"a":1,"n":"labOpen","t":4,"rt":$n[0].Boolean,"sn":"labOpen","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"landscape","t":4,"rt":$n[0].Boolean,"sn":"landscape","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"lastScreen","t":4,"rt":$n[3].Vector2,"sn":"lastScreen"},{"a":1,"n":"lastTouchTime","t":4,"rt":$n[0].Single,"sn":"lastTouchTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lastViewport","t":4,"rt":$n[3].Vector2,"sn":"lastViewport"},{"at":[new UnityEngine.TooltipAttribute("Pause between two hint loops while the player stays idle.")],"a":2,"n":"loopPause","t":4,"rt":$n[0].Single,"sn":"loopPause","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"maxColumns","t":4,"rt":$n[0].Int32,"sn":"maxColumns","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"minBottomLandscape","t":4,"rt":$n[0].Single,"sn":"minBottomLandscape","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"minBottomPortrait","t":4,"rt":$n[0].Single,"sn":"minBottomPortrait","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"minColumns","t":4,"rt":$n[0].Int32,"sn":"minColumns","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"minSideLandscape","t":4,"rt":$n[0].Single,"sn":"minSideLandscape","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"minTopPortrait","t":4,"rt":$n[0].Single,"sn":"minTopPortrait","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"nameHeight","t":4,"rt":$n[0].Single,"sn":"nameHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"nextSfx","t":4,"rt":$n[0].Int32,"sn":"nextSfx","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"pad","t":4,"rt":$n[0].Single,"sn":"pad","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"playButton","t":4,"rt":$n[2].Button,"sn":"playButton"},{"a":1,"n":"pops","t":4,"rt":$n[4].Dictionary$2(UnityEngine.RectTransform,UnityEngine.Coroutine),"sn":"pops","ro":true},{"at":[new UnityEngine.HeaderAttribute("Safe area (notch / home bar), canvas units"),new UnityEngine.TooltipAttribute("Parent of InventoryPanel + CtaArea. Created at runtime if empty.")],"a":2,"n":"safeRoot","t":4,"rt":$n[3].RectTransform,"sn":"safeRoot"},{"at":[new UnityEngine.HeaderAttribute("Refs")],"a":2,"n":"scaler","t":4,"rt":$n[2].CanvasScaler,"sn":"scaler"},{"a":2,"n":"scroll","t":4,"rt":$n[2].ScrollRect,"sn":"scroll"},{"a":2,"n":"sectionHeaderHeight","t":4,"rt":$n[0].Single,"sn":"sectionHeaderHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Selection"),new UnityEngine.TooltipAttribute("White frame moved onto the last tapped slot (pulses).")],"a":2,"n":"selectFrame","t":4,"rt":$n[2].Image,"sn":"selectFrame"},{"a":2,"n":"selectFrameOutset","t":4,"rt":$n[0].Single,"sn":"selectFrameOutset","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("One select sound shared by every weapon slot.")],"a":2,"n":"selectSfx","t":4,"rt":$n[3].AudioClip,"sn":"selectSfx"},{"at":[new UnityEngine.HeaderAttribute("Sound"),new UnityEngine.TooltipAttribute("Pool of sources so overlapping SFX keep their own pitch.")],"a":2,"n":"sfxSources","t":4,"rt":$n[4].List$1(UnityEngine.AudioSource),"sn":"sfxSources"},{"at":[new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"sfxVolume","t":4,"rt":$n[0].Single,"sn":"sfxVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"slots","t":4,"rt":$n[4].List$1(UnityEngine.RectTransform),"sn":"slots"},{"a":2,"n":"startButton","t":4,"rt":$n[3].RectTransform,"sn":"startButton"},{"a":2,"n":"startLabel","t":4,"rt":$n[6].TMP_Text,"sn":"startLabel"},{"at":[new UnityEngine.TooltipAttribute("Page shown when the playable starts.")],"a":2,"n":"startOnLab","t":4,"rt":$n[0].Boolean,"sn":"startOnLab","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HeaderAttribute("Tabs")],"a":2,"n":"tabInventory","t":4,"rt":$n[2].Button,"sn":"tabInventory"},{"a":2,"n":"tabInventoryBg","t":4,"rt":$n[2].Image,"sn":"tabInventoryBg"},{"a":2,"n":"tabInventoryLabel","t":4,"rt":$n[6].TMP_Text,"sn":"tabInventoryLabel"},{"a":2,"n":"tabLab","t":4,"rt":$n[2].Button,"sn":"tabLab"},{"a":2,"n":"tabLabBg","t":4,"rt":$n[2].Image,"sn":"tabLabBg"},{"a":2,"n":"tabLabLabel","t":4,"rt":$n[6].TMP_Text,"sn":"tabLabLabel"},{"a":2,"n":"tabOffSprite","t":4,"rt":$n[3].Sprite,"sn":"tabOffSprite"},{"a":2,"n":"tabOffText","t":4,"rt":$n[3].Color,"sn":"tabOffText"},{"a":2,"n":"tabOnSprite","t":4,"rt":$n[3].Sprite,"sn":"tabOnSprite"},{"a":2,"n":"tabOnText","t":4,"rt":$n[3].Color,"sn":"tabOnText"},{"at":[new UnityEngine.HeaderAttribute("Grid")],"a":2,"n":"targetCell","t":4,"rt":$n[0].Single,"sn":"targetCell","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Smaller cells in landscape so 4-5 columns fit (the panel is short there).")],"a":2,"n":"targetCellLandscape","t":4,"rt":$n[0].Single,"sn":"targetCellLandscape","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"title","t":4,"rt":$n[6].TMP_Text,"sn":"title"},{"a":2,"n":"viewport","t":4,"rt":$n[3].RectTransform,"sn":"viewport"}]}; }, $n);
    /*MelonAd.WeaponInventoryPLA end.*/

    }});
