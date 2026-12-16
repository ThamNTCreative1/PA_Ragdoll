/**
 * @version 1.0.9845.31319
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*AttackStyle start.*/
    Bridge.define("AttackStyle", {
        $kind: 6,
        statics: {
            fields: {
                None: 0,
                Claw: 1,
                Grab: 2,
                GrabGold: 3,
                Lunge: 4,
                Bolt: 5,
                Web: 6,
                Screech: 7,
                Ignite: 8,
                Zombie: 9
            }
        }
    });
    /*AttackStyle end.*/

    /*Bullet start.*/
    Bridge.define("Bullet", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            sr: null,
            target: null,
            dmg: 0,
            speed: 0,
            life: 0,
            dir: null
        },
        ctors: {
            init: function () {
                this.dir = new UnityEngine.Vector3();
            }
        },
        methods: {
            /*Bullet.Fire start.*/
            Fire: function (tgt, from, d, w) {
                this.target = tgt;
                this.dmg = d;
                this.speed = w.bulletSpeed;
                this.life = 1.5;
                this.transform.position = from.$clone();
                this.sr.color = w.bulletColor.$clone();
                this.transform.localScale = new pc.Vec3( w.bulletSize * 2.5, w.bulletSize, 1.0 );
                this.dir = (tgt.Chest.$clone().sub( from )).clone().normalize().$clone();
                this.gameObject.SetActive(true);
                this.Orient();
            },
            /*Bullet.Fire end.*/

            /*Bullet.Orient start.*/
            Orient: function () {
                this.transform.rotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, Math.atan2(this.dir.y, this.dir.x) * UnityEngine.Mathf.Rad2Deg );
            },
            /*Bullet.Orient end.*/

            /*Bullet.Update start.*/
            Update: function () {
                var dt = UnityEngine.Time.deltaTime;
                this.life -= dt;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.target, null) && this.target.alive) {
                    var to = this.target.Chest.$clone().sub( this.transform.position );
                    if (to.length() < this.speed * dt + 0.25) {
                        this.target.TakeHit(this.dmg, this.dir.x >= 0.0 ? 1.0 : -1.0);
                        this.gameObject.SetActive(false);
                        return;
                    }
                    this.dir = to.clone().normalize().$clone();
                    this.Orient();
                }
                this.transform.position = this.transform.position.$clone().add( this.dir.$clone().clone().scale( this.speed ).clone().scale( dt ) );
                if (this.life <= 0.0) {
                    this.gameObject.SetActive(false);
                }
            },
            /*Bullet.Update end.*/


        }
    });
    /*Bullet end.*/

    /*GameFlow start.*/
    Bridge.define("GameFlow", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                HintHostileBtn: 0,
                HintZoneH: 0,
                HintNeutralBtn: 0,
                HintZoneN: 0,
                HintWeaponBtn: 0,
                HintUnit: 0,
                HintFight: 0
            },
            ctors: {
                init: function () {
                    this.HintHostileBtn = 1;
                    this.HintZoneH = 2;
                    this.HintNeutralBtn = 3;
                    this.HintZoneN = 4;
                    this.HintWeaponBtn = 5;
                    this.HintUnit = 6;
                    this.HintFight = 7;
                }
            }
        },
        fields: {
            autoStoreTime: 0,
            bgmClip: null,
            ctaFight1: false,
            ctaEnd1: false,
            ctaFight2: false,
            ctaWeapon: false,
            winnerSide: 0,
            bgIndex: 0,
            bgOptions: null,
            hostileWinText: null,
            humanWinText: null,
            morphClip: null,
            morphChargeClip: null,
            morphTime: 0,
            fxRing: null,
            fxGlow: null,
            fxDot: null,
            powerClips: null,
            maxSpawn: 0,
            battleTimeout: 0,
            groundY: 0,
            hintWeapon: 0,
            hintNeutral: 0,
            hintDir: 0,
            hintDone: null,
            hintN: 0,
            hintW: 0,
            pickedN1: 0,
            pickedW1: 0,
            round2EndDelay: 0,
            endDelayT: 0,
            topDef: null,
            hostileDefs: null,
            neutralDefs: null,
            weapons: null,
            topWeapon: null,
            topX: 0,
            ledgeY: 0,
            cam: null,
            bg: null,
            bgFloorFromCenter: 0,
            bgHeightAboveFloor: 0,
            bgHalfWidth: 0,
            top: null,
            hostileUnits: null,
            neutralUnits: null,
            bullets: null,
            zoneNeutral: null,
            zoneHostile: null,
            canvasRect: null,
            neutralPanel: null,
            hostilePanel: null,
            weaponPanel: null,
            neutralButtons: null,
            hostileButtons: null,
            weaponButtons: null,
            neutralSel: null,
            hostileSel: null,
            weaponSel: null,
            hand: null,
            tapToFight: null,
            resultText: null,
            endCard: null,
            sfx: null,
            bgm: null,
            clickClip: null,
            pickWeaponClip: null,
            dropClip: null,
            scpSpawnClip: null,
            humanSpawnClip: null,
            hitClip: null,
            punchClip: null,
            deathClip: null,
            fightClip: null,
            winClip: null,
            barrel: null,
            fxOuter: null,
            fxInner: null,
            explodeClip: null,
            barrelTrigger: 0,
            barrelRadius: 0,
            barrelDamage: 0,
            battle: false,
            barrelExploded: false,
            fxT: 0,
            morphFx: null,
            power: null,
            fxCol1: null,
            fxCol2: null,
            playTime: 0,
            zoneHostileDone: false,
            zoneNeutralDone: false,
            shakeT: 0,
            camBase: null,
            phase: 0,
            selSide: 0,
            selUnit: 0,
            spawnedH: 0,
            spawnedN: 0,
            weaponIdx: 0,
            started: false,
            ended: false,
            resolving: false,
            battleT: 0,
            sfxGate: 0,
            lastW: 0,
            lastH: 0,
            zoneN: null,
            zoneH: null,
            all: null,
            resultWait: null,
            weaponGroup: null
        },
        props: {
            Units: {
                get: function () {
                    return this.all;
                }
            },
            Power: {
                get: function () {
                    if (this.power == null && this.fxRing != null && this.fxGlow != null && this.fxDot != null) {
                        if (this.morphFx == null) {
                            this.morphFx = new MorphFx(this.fxRing, this.fxGlow, this.fxDot, this.neutralUnits.length);
                        }
                        this.power = new PowerFx(this, this.morphFx, this.fxDot);
                    }
                    return this.power;
                }
            }
        },
        ctors: {
            init: function () {
                this.fxCol1 = new UnityEngine.Color();
                this.fxCol2 = new UnityEngine.Color();
                this.camBase = new UnityEngine.Vector3();
                this.zoneN = new UnityEngine.Rect();
                this.zoneH = new UnityEngine.Rect();
                this.autoStoreTime = 60.0;
                this.ctaFight1 = false;
                this.ctaEnd1 = false;
                this.ctaFight2 = true;
                this.ctaWeapon = false;
                this.winnerSide = 0;
                this.bgIndex = 0;
                this.hostileWinText = "SCP WIN!";
                this.humanWinText = "HUMANS WIN!";
                this.morphTime = 1.2;
                this.maxSpawn = 3;
                this.battleTimeout = 15.0;
                this.groundY = -3.0;
                this.hintWeapon = 2;
                this.hintNeutral = 1;
                this.hintDone = System.Array.init(8, false, System.Boolean);
                this.hintN = -1;
                this.hintW = -1;
                this.pickedN1 = -1;
                this.pickedW1 = -1;
                this.round2EndDelay = 1.2;
                this.endDelayT = -1.0;
                this.topX = -3.4;
                this.ledgeY = 0.6;
                this.bgFloorFromCenter = 4.36;
                this.bgHeightAboveFloor = 12.46;
                this.bgHalfWidth = 14.4;
                this.barrelTrigger = 0.9;
                this.barrelRadius = 2.8;
                this.barrelDamage = 280.0;
                this.fxT = 9.0;
                this.fxCol1 = new pc.Color( 1.0, 0.45, 0.1, 1 );
                this.fxCol2 = new pc.Color( 1.0, 0.95, 0.5, 1 );
                this.phase = 1;
                this.selUnit = -1;
                this.weaponIdx = -1;
                this.all = new (System.Collections.Generic.List$1(Unit)).ctor();
            }
        },
        methods: {
            /*GameFlow.PlayPower start.*/
            PlayPower: function (i) {
                if (this.powerClips != null && i < this.powerClips.length) {
                    this.PlaySfxGated(this.powerClips[i]);
                }
            },
            /*GameFlow.PlayPower end.*/

            /*GameFlow.Start start.*/
            Start: function () {
                // Ẩn UI kết thúc trước tiên: nếu phần dưới có lỗi thì cũng không hiện end card nhầm.
                if (UnityEngine.GameObject.op_Inequality(this.endCard, null)) {
                    this.endCard.SetActive(false);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.resultText, null)) {
                    this.resultText.gameObject.SetActive(false);
                }
                this.resultWait = new UnityEngine.WaitForSeconds(1.8);
                this.weaponGroup = this.weaponPanel.GetComponent(UnityEngine.CanvasGroup);
                if (this.bgOptions != null && this.bgIndex >= 0 && this.bgIndex < this.bgOptions.length && this.bgOptions[this.bgIndex] != null) {
                    var bsr = this.bg.GetComponent(UnityEngine.SpriteRenderer);
                    if (UnityEngine.Component.op_Inequality(bsr, null)) {
                        bsr.sprite = this.bgOptions[this.bgIndex];
                    }
                }
                if (UnityEngine.Component.op_Inequality(this.bgm, null) && this.bgmClip != null) {
                    this.bgm.clip = this.bgmClip;
                    this.bgm.Play();
                }
                this.all.add(this.top);
                for (var i = 0; i < this.hostileUnits.length; i = (i + 1) | 0) {
                    this.all.add(this.hostileUnits[i]);
                }
                for (var i1 = 0; i1 < this.neutralUnits.length; i1 = (i1 + 1) | 0) {
                    this.all.add(this.neutralUnits[i1]);
                }
                for (var i2 = 0; i2 < this.all.Count; i2 = (i2 + 1) | 0) {
                    this.all.getItem(i2).flow = this;
                    this.all.getItem(i2).alive = false;
                    this.all.getItem(i2).gameObject.SetActive(false);
                }
                for (var i3 = 0; i3 < this.bullets.length; i3 = (i3 + 1) | 0) {
                    this.bullets[i3].gameObject.SetActive(false);
                }

                this.top.Setup(this.topDef, 0, new pc.Vec3( this.topX, this.ledgeY, 0.0 ));
                this.top.stationary = true;
                this.top.GiveWeapon(this.topWeapon, false);

                for (var i4 = 0; i4 < this.hostileButtons.length; i4 = (i4 + 1) | 0) {
                    var k = { v : i4 };
                    this.hostileButtons[i4].onClick.AddListener((function ($me, k) {
                        return Bridge.fn.bind($me, function () {
                            this.PickUnit(1, k.v);
                        });
                    })(this, k));
                }
                for (var i5 = 0; i5 < this.neutralButtons.length; i5 = (i5 + 1) | 0) {
                    var k1 = { v : i5 };
                    this.neutralButtons[i5].onClick.AddListener((function ($me, k1) {
                        return Bridge.fn.bind($me, function () {
                            this.PickUnit(2, k1.v);
                        });
                    })(this, k1));
                }
                for (var i6 = 0; i6 < this.weaponButtons.length; i6 = (i6 + 1) | 0) {
                    var k2 = { v : i6 };
                    this.weaponButtons[i6].onClick.AddListener((function ($me, k2) {
                        return Bridge.fn.bind($me, function () {
                            this.PickWeapon(k2.v);
                        });
                    })(this, k2));
                }

                this.zoneN = new UnityEngine.Rect.$ctor1(-7.8, this.groundY - 0.5, 5.2, 3.9);
                this.zoneH = new UnityEngine.Rect.$ctor1(2.6, this.groundY - 0.5, 5.2, 3.9);
                this.PlaceZone(this.zoneNeutral, this.zoneN);
                this.PlaceZone(this.zoneHostile, this.zoneH);

                var fightBtn = this.tapToFight.GetComponent(UnityEngine.UI.Button);
                if (UnityEngine.MonoBehaviour.op_Inequality(fightBtn, null)) {
                    fightBtn.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnFightButton));
                }
                this.tapToFight.SetActive(false);
                if (UnityEngine.Component.op_Inequality(this.fxOuter, null)) {
                    this.fxOuter.enabled = false;
                }
                if (UnityEngine.Component.op_Inequality(this.fxInner, null)) {
                    this.fxInner.enabled = false;
                }
                this.resultText.gameObject.SetActive(false);
                this.endCard.SetActive(false);
                this.hintN = this.hintNeutral;
                this.hintW = this.hintWeapon;
                this.RefreshSelection();
                this.Layout();
            },
            /*GameFlow.Start end.*/

            /*GameFlow.PlaceZone start.*/
            PlaceZone: function (sr, r) {
                sr.transform.position = new pc.Vec3( r.center.x, r.center.y, 0.0 );
                sr.size = new pc.Vec2( r.width, r.height );
            },
            /*GameFlow.PlaceZone end.*/

            /*GameFlow.Update start.*/
            Update: function () {
                if (UnityEngine.Screen.width !== this.lastW || UnityEngine.Screen.height !== this.lastH) {
                    this.Layout();
                }
                // Tự đếm giờ (không dùng Time.timeSinceLevelLoad - trên Luna có thể tính cả thời gian tải trang).
                // Kẹp dt để frame đầu dài do tải không ăn hết thời gian; Time End <= 0 = tắt hẹn giờ.
                this.playTime += UnityEngine.Mathf.Min(UnityEngine.Time.unscaledDeltaTime, 0.1);
                if (!this.ended && this.autoStoreTime > 0.0 && this.playTime >= this.autoStoreTime) {
                    UnityEngine.Debug.Log$1("[Flow] Time End " + System.Single.format(this.autoStoreTime) + "s -> EndGame");
                    this.EndGame();
                }
                if (this.endDelayT > 0.0 && !this.ended) {
                    this.endDelayT -= UnityEngine.Time.deltaTime;
                    if (this.endDelayT <= 0.0) {
                        this.EndGame();
                    }
                }
                this.HandleInput();
                if (this.battle && !this.ended) {
                    this.TickBattle();
                }
                this.UpdateHint();
                this.UpdateFx();
                this.sfxGate -= UnityEngine.Time.deltaTime;
            },
            /*GameFlow.Update end.*/

            /*GameFlow.HandleInput start.*/
            HandleInput: function () {
                if (!UnityEngine.Input.GetMouseButtonDown(0)) {
                    return;
                }
                if (!this.started) {
                    this.started = true;
                    LunaBridge.GameStarted();
                }
                if (this.ended) {
                    LunaBridge.InstallFullGame();
                    return;
                }
                if (this.battle || this.resolving || this.endDelayT > 0.0) {
                    return;
                }
                if (this.PointerOverUI()) {
                    return;
                }

                var w = this.cam.ScreenToWorldPoint(UnityEngine.Input.mousePosition);
                // Đang cầm vũ khí: tap vào 1 người để trang bị cho riêng người đó.
                if (this.weaponIdx >= 0) {
                    var u = this.NeutralAt(w);
                    if (UnityEngine.MonoBehaviour.op_Inequality(u, null)) {
                        this.hintDone[GameFlow.HintUnit] = true;
                        var wd = this.weapons[this.weaponIdx];
                        if (wd.morphSprite != null) {
                            if (u.morphed) {
                                return;
                            }
                            this.StartMorph(u, wd);
                        } else {
                            if (u.morphed) {
                                return;
                            } // đã thành quái thì đánh tay không
                            u.GiveWeapon(wd, true);
                            this.PlaySfx(this.pickWeaponClip);
                            this.PlaySfx(this.dropClip);
                        }
                        // Lượt 2: chọn nhân vật -> chọn vũ khí -> end card.
                        if (this.phase === 2) {
                            this.endDelayT = this.round2EndDelay > 0.0 ? this.round2EndDelay : 0.01;
                        }
                    }
                    return;
                }
                if (this.selUnit >= 0) {
                    var z = this.selSide === 1 ? this.zoneH.$clone() : this.zoneN.$clone();
                    var count = this.selSide === 1 ? this.spawnedH : this.spawnedN;
                    if (count < this.maxSpawn && z.Contains(new pc.Vec2( w.x, w.y ))) {
                        this.Spawn(Math.max(z.xMin + 0.4, Math.min(w.x, z.xMax - 0.4)));
                        return;
                    }
                }
                // Bắt đầu đánh chỉ bằng nút FIGHT (tap màn hình không còn bắt đầu trận).
            },
            /*GameFlow.HandleInput end.*/

            /*GameFlow.StartMorph start.*/
            StartMorph: function (u, wd) {
                if (this.morphTime <= 0.0 || this.fxRing == null || this.fxGlow == null || this.fxDot == null) {
                    u.Morph(wd);
                    this.Puff(u.transform.position.$clone().add( new pc.Vec3( 0.0, wd.morphHeight * 0.5, 0.0 ) ), wd.morphColor);
                    this.PlaySfx(this.morphClip != null ? this.morphClip : this.pickWeaponClip);
                    return;
                }
                if (this.morphFx == null) {
                    this.morphFx = new MorphFx(this.fxRing, this.fxGlow, this.fxDot, this.neutralUnits.length);
                }
                u.BeginMorph(wd, this.morphTime);
                this.morphFx.Begin(u, wd.morphColor);
                this.PlaySfx(this.morphChargeClip != null ? this.morphChargeClip : this.pickWeaponClip);
            },
            /*GameFlow.StartMorph end.*/

            /*GameFlow.OnMorphDone start.*/
            OnMorphDone: function (u, wd) {
                this.morphFx.Burst(u, wd.morphColor);
                this.PlaySfx(this.morphClip);
            },
            /*GameFlow.OnMorphDone end.*/

            /*GameFlow.AnyMorphing start.*/
            AnyMorphing: function () {
                for (var i = 0; i < this.neutralUnits.length; i = (i + 1) | 0) {
                    if (this.neutralUnits[i].alive && this.neutralUnits[i].Morphing) {
                        return true;
                    }
                }
                return false;
            },
            /*GameFlow.AnyMorphing end.*/

            /*GameFlow.LateUpdate start.*/
            LateUpdate: function () {
                if (this.morphFx == null) {
                    return;
                }
                if (this.power != null) {
                    this.power.Tick(UnityEngine.Time.deltaTime);
                }
                this.morphFx.Tick(UnityEngine.Time.deltaTime, this.cam);
                this.shakeT = UnityEngine.Mathf.Max(this.shakeT, this.morphFx.ShakeRequest);
                this.morphFx.ShakeRequest = 0.0;
            },
            /*GameFlow.LateUpdate end.*/

            /*GameFlow.OnFightButton start.*/
            OnFightButton: function () {
                if (!this.started) {
                    this.started = true;
                    LunaBridge.GameStarted();
                }
                if (this.ended) {
                    LunaBridge.InstallFullGame();
                    return;
                }
                if (this.battle || this.resolving || !this.ReadyToFight()) {
                    return;
                }
                this.hintDone[GameFlow.HintFight] = true;
                this.PlaySfx(this.clickClip);
                if (this.phase === 1 && this.ctaFight1) {
                    LunaBridge.InstallFullGame();
                }
                this.StartFight();
            },
            /*GameFlow.OnFightButton end.*/

            /*GameFlow.PointerOverUI start.*/
            PointerOverUI: function () {
                var es = UnityEngine.EventSystems.EventSystem.current;
                if (UnityEngine.MonoBehaviour.op_Equality(es, null)) {
                    return false;
                }
                if (es.IsPointerOverGameObject()) {
                    return true;
                }
                if (UnityEngine.Input.touchCount > 0 && es.IsPointerOverGameObject$1(UnityEngine.Input.GetTouch(0).fingerId)) {
                    return true;
                }
                return false;
            },
            /*GameFlow.PointerOverUI end.*/

            /*GameFlow.PickUnit start.*/
            PickUnit: function (side, i) {
                if (this.ended || this.battle || this.resolving || !this.SideEnabled(side)) {
                    return;
                }
                if (!this.started) {
                    this.started = true;
                    LunaBridge.GameStarted();
                }
                this.selSide = side;
                this.selUnit = i;
                this.hintDone[side === 1 ? GameFlow.HintHostileBtn : GameFlow.HintNeutralBtn] = true;
                if (side === 2 && this.phase === 1) {
                    this.pickedN1 = i;
                }
                this.weaponIdx = -1; // chế độ spawn và chế độ trang bị loại trừ nhau
                this.PlaySfx(this.clickClip);
                this.RefreshSelection();
            },
            /*GameFlow.PickUnit end.*/

            /*GameFlow.SideEnabled start.*/
            SideEnabled: function (side) {
                if (side === 1) {
                    return this.phase === 1;
                }
                return this.phase === 2 || this.spawnedH > 0;
            },
            /*GameFlow.SideEnabled end.*/

            /*GameFlow.WeaponEnabled start.*/
            WeaponEnabled: function () {
                return this.CountNeutral(false) > 0;
            },
            /*GameFlow.WeaponEnabled end.*/

            /*GameFlow.CountNeutral start.*/
            CountNeutral: function (armedOnly) {
                var c = 0;
                for (var i = 0; i < this.neutralUnits.length; i = (i + 1) | 0) {
                    var u = this.neutralUnits[i];
                    if (u.alive && (!armedOnly || u.weaponDef != null || u.morphed)) {
                        c = (c + 1) | 0;
                    }
                }
                return c;
            },
            /*GameFlow.CountNeutral end.*/

            /*GameFlow.FirstUnarmed start.*/
            FirstUnarmed: function () {
                for (var i = 0; i < this.neutralUnits.length; i = (i + 1) | 0) {
                    if (this.neutralUnits[i].alive && this.neutralUnits[i].weaponDef == null) {
                        return this.neutralUnits[i];
                    }
                }
                return null;
            },
            /*GameFlow.FirstUnarmed end.*/

            /*GameFlow.NeutralAt start.*/
            NeutralAt: function (w) {
                var best = null;
                var bd = 1.3; // nửa bề ngang vùng tap nhận vũ khí (cũ 0.9)
                for (var i = 0; i < this.neutralUnits.length; i = (i + 1) | 0) {
                    var u = this.neutralUnits[i];
                    if (!u.alive) {
                        continue;
                    }
                    var p = u.transform.position.$clone();
                    if (w.y < p.y - 0.7 || w.y > p.y + u.Height + 0.8) {
                        continue;
                    }
                    var d = Math.abs(w.x - p.x);
                    if (d < bd) {
                        bd = d;
                        best = u;
                    }
                }
                return best;
            },
            /*GameFlow.NeutralAt end.*/

            /*GameFlow.PickWeapon start.*/
            PickWeapon: function (i) {
                if (this.ended || this.battle || this.resolving || !this.WeaponEnabled()) {
                    return;
                }
                if (!this.started) {
                    this.started = true;
                    LunaBridge.GameStarted();
                }
                // Chọn vũ khí -> chờ tap vào người để trang bị (TOP giữ SMG, SCP tay không).
                this.weaponIdx = i;
                this.selUnit = -1;
                this.hintDone[GameFlow.HintWeaponBtn] = true;
                if (this.phase === 1) {
                    this.pickedW1 = i;
                }
                this.PlaySfx(this.clickClip);
                this.RefreshSelection();
                if (this.ctaWeapon) {
                    LunaBridge.InstallFullGame();
                }
            },
            /*GameFlow.PickWeapon end.*/

            /*GameFlow.Spawn start.*/
            Spawn: function (x) {
                var hostile = this.selSide === 1;
                var pool = hostile ? this.hostileUnits : this.neutralUnits;
                var defs = hostile ? this.hostileDefs : this.neutralDefs;
                for (var i = 0; i < pool.length; i = (i + 1) | 0) {
                    if (pool[i].gameObject.activeSelf) {
                        continue;
                    }
                    pool[i].Setup(defs[this.selUnit], hostile ? 1 : 0, new pc.Vec3( x, this.groundY, 0.0 ));
                    this.hintDone[hostile ? GameFlow.HintZoneH : GameFlow.HintZoneN] = true;
                    if (hostile) {
                        this.spawnedH = (this.spawnedH + 1) | 0;
                        this.PlaySfx(this.scpSpawnClip);
                    } else {
                        this.spawnedN = (this.spawnedN + 1) | 0;
                        this.PlaySfx(this.humanSpawnClip);
                    }
                    this.RefreshSelection();
                    return;
                }
            },
            /*GameFlow.Spawn end.*/

            /*GameFlow.ReadyToFight start.*/
            ReadyToFight: function () {
                if (this.phase === 1 && this.spawnedH === 0) {
                    return false;
                }
                if (this.AnyMorphing()) {
                    return false;
                } // chờ biến hình xong mới cho đánh
                return this.spawnedN > 0 && this.CountNeutral(true) > 0;
            },
            /*GameFlow.ReadyToFight end.*/

            /*GameFlow.StartFight start.*/
            StartFight: function () {
                if (this.phase === 2 && this.ctaFight2) {
                    this.battle = true;
                    this.EndGame();
                    return;
                }
                this.battle = true;
                this.battleT = 0.0;
                this.PlaySfx(this.fightClip);
                // Kết quả ngẫu nhiên: tung đồng xu chọn phe được buff, cân theo số lượng mỗi bên.
                var favorHumans = this.winnerSide === 1 ? true : this.winnerSide === 2 ? false : UnityEngine.Random.value < 0.5;
                var ratio = this.CountAlive(1) / UnityEngine.Mathf.Max(1.0, this.CountAlive(0));
                for (var i = 0; i < this.all.Count; i = (i + 1) | 0) {
                    var u = this.all.getItem(i);
                    if (!u.alive) {
                        continue;
                    }
                    if (u.team === 0) {
                        u.dmgMul = (favorHumans ? 1.2 : 0.55) * UnityEngine.Mathf.Max(1.0, ratio);
                    } else {
                        u.dmgMul = (favorHumans ? 0.8 : 2.4) / UnityEngine.Mathf.Max(0.5, ratio);
                    }
                }
            },
            /*GameFlow.StartFight end.*/

            /*GameFlow.TickBattle start.*/
            TickBattle: function () {
                this.battleT += UnityEngine.Time.deltaTime;
                if (!this.barrelExploded && UnityEngine.Component.op_Inequality(this.barrel, null)) {
                    var bx = this.barrel.bounds.center.x;
                    for (var i = 0; i < this.hostileUnits.length; i = (i + 1) | 0) {
                        var h = this.hostileUnits[i];
                        if (h.alive && Math.abs(h.transform.position.x - bx) < this.barrelTrigger) {
                            this.ExplodeBarrel();
                            break;
                        }
                    }
                }
                var a = this.CountAlive(0);
                var b = this.CountAlive(1);
                if (a === 0 || b === 0 || this.battleT > this.battleTimeout) {
                    this.StartCoroutine$1(this.ResolveBattle(a, b));
                }
            },
            /*GameFlow.TickBattle end.*/

            /*GameFlow.ResolveBattle start.*/
            ResolveBattle: function (a, b) {
                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    scpWin,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.battle = false;
                                        this.resolving = true;
                                        if (this.power != null) {
                                            this.power.Clear();
                                        }
                                        scpWin = b > 0 && (a === 0 || this.HpFrac(1) >= this.HpFrac(0));
                                        this.resultText.text = scpWin ? this.hostileWinText : this.humanWinText;
                                        this.resultText.gameObject.SetActive(true);
                                        this.PlaySfx(this.winClip);
                                        if (this.phase === 1 && this.ctaEnd1) {
                                            LunaBridge.InstallFullGame();
                                        }
                                        $enumerator.current = this.resultWait;
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if (this.phase === 2) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 3;
                                        continue;
                                }
                                case 2: {
                                    // Trận 2 chỉ diễn ra khi tắt CTA To Fight 2 -> đánh xong thì end game.
                                        this.resolving = false;
                                        this.EndGame();
                                        return false;
                                    $step = 3;
                                    continue;
                                }
                                case 3: {
                                    this.resultText.gameObject.SetActive(false);
                                        for (var i = 0; i < this.bullets.length; i = (i + 1) | 0) {
                                            this.bullets[i].gameObject.SetActive(false);
                                        }
                                        for (var i1 = 0; i1 < this.all.Count; i1 = (i1 + 1) | 0) {
                                            this.all.getItem(i1).dmgMul = 1.0;
                                            if (this.all.getItem(i1).gameObject.activeSelf) {
                                                this.all.getItem(i1).Revive();
                                            }
                                        }
                                        // Đặt lại thùng nổ cho lượt 2
                                        this.barrelExploded = false;
                                        if (UnityEngine.Component.op_Inequality(this.barrel, null)) {
                                            this.barrel.enabled = true;
                                        }
                                        this.phase = 2;
                                        // Lượt 2: hướng dẫn lại từ đầu, chỉ vào nhân vật + vũ khí KHÁC lượt 1.
                                        for (var i2 = 0; i2 < this.hintDone.length; i2 = (i2 + 1) | 0) {
                                            this.hintDone[i2] = false;
                                        }
                                        // Panel người 2 cột: đi xuống ô cùng cột (step 2) để mũi tên không đè ô bên cạnh.
                                        this.hintN = this.OtherIndex(this.hintN, this.pickedN1, this.neutralButtons.length, 2);
                                        this.hintW = this.OtherIndex(this.hintW, this.pickedW1, this.weaponButtons.length, 1);
                                        this.selSide = 0;
                                        this.selUnit = -1;
                                        this.spawnedN = 0;
                                        this.weaponIdx = -1;
                                        this.resolving = false;
                                        this.RefreshSelection();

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
            /*GameFlow.ResolveBattle end.*/

            /*GameFlow.OtherIndex start.*/
            OtherIndex: function (hinted, picked, count, step) {
                if (count <= 1) {
                    return hinted;
                }
                // Ưu tiên ô cùng cột phía dưới (hinted + step, + 2*step...).
                for (var i = (hinted + step) | 0; i < count; i = (i + step) | 0) {
                    if (i !== picked) {
                        return i;
                    }
                }
                for (var i1 = (hinted - step) | 0; i1 >= 0; i1 = (i1 - step) | 0) {
                    if (i1 !== picked) {
                        return i1;
                    }
                }
                for (var k = 1; k <= count; k = (k + 1) | 0) {
                    var i2 = (((hinted + k) | 0)) % count;
                    if (i2 !== hinted && i2 !== picked) {
                        return i2;
                    }
                }
                return hinted;
            },
            /*GameFlow.OtherIndex end.*/

            /*GameFlow.ExplodeBarrel start.*/
            ExplodeBarrel: function () {
                this.barrelExploded = true;
                var c = this.barrel.bounds.center.$clone();
                this.barrel.enabled = false;
                this.fxCol1 = new pc.Color( 1.0, 0.45, 0.1, 1 );
                this.fxCol2 = new pc.Color( 1.0, 0.95, 0.5, 1 );
                this.fxOuter.transform.position = c.$clone();
                this.fxInner.transform.position = c.$clone();
                this.fxT = 0.0;
                this.shakeT = 0.35;
                this.PlaySfx(this.explodeClip);
                for (var i = 0; i < this.all.Count; i = (i + 1) | 0) {
                    var u = this.all.getItem(i);
                    if (!u.alive || u.stationary) {
                        continue;
                    }
                    var dx = u.transform.position.x - c.x;
                    var d = Math.abs(dx);
                    if (d > this.barrelRadius) {
                        continue;
                    }
                    var dir = dx >= 0.0 ? 1.0 : -1.0;
                    u.Push(dir * (9.0 - d * 2.0));
                    u.TakeHit(this.barrelDamage * (1.0 - 0.5 * d / this.barrelRadius), dir);
                }
            },
            /*GameFlow.ExplodeBarrel end.*/

            /*GameFlow.Puff start.*/
            Puff: function (p, c) {
                if (UnityEngine.Component.op_Equality(this.fxOuter, null) || UnityEngine.Component.op_Equality(this.fxInner, null)) {
                    return;
                }
                this.fxCol1 = c.$clone();
                this.fxCol2 = pc.Color.lerp( c, new pc.Color( 1, 1, 1, 1 ), 0.6 );
                this.fxOuter.transform.position = p.$clone();
                this.fxInner.transform.position = p.$clone();
                this.fxT = 0.0;
            },
            /*GameFlow.Puff end.*/

            /*GameFlow.UpdateFx start.*/
            UpdateFx: function () {
                var dt = UnityEngine.Time.deltaTime;
                if (this.fxT < 0.45) {
                    this.fxT += dt;
                    var k = Math.max(0, Math.min(1, this.fxT / 0.45));
                    var s1 = 0.5 + k * 4.5;
                    var s2 = 0.3 + k * 3.0;
                    this.fxOuter.transform.localScale = new pc.Vec3( s1, s1, 1.0 );
                    this.fxInner.transform.localScale = new pc.Vec3( s2, s2, 1.0 );
                    this.fxOuter.color = new pc.Color( this.fxCol1.r, this.fxCol1.g, this.fxCol1.b, 1.0 - k );
                    this.fxInner.color = new pc.Color( this.fxCol2.r, this.fxCol2.g, this.fxCol2.b, 1.0 - k * k );
                    var on = this.fxT < 0.45;
                    this.fxOuter.enabled = on;
                    this.fxInner.enabled = on;
                }
                if (this.shakeT > 0.0) {
                    this.shakeT -= dt;
                    var m = this.shakeT > 0.0 ? this.shakeT * 0.6 : 0.0;
                    this.cam.transform.position = this.camBase.$clone().add( new pc.Vec3( UnityEngine.Random.Range$1(-m, m), UnityEngine.Random.Range$1(-m, m), 0.0 ) );
                }
            },
            /*GameFlow.UpdateFx end.*/

            /*GameFlow.CountAlive start.*/
            CountAlive: function (team) {
                var c = 0;
                for (var i = 0; i < this.all.Count; i = (i + 1) | 0) {
                    if (this.all.getItem(i).alive && this.all.getItem(i).team === team) {
                        c = (c + 1) | 0;
                    }
                }
                return c;
            },
            /*GameFlow.CountAlive end.*/

            /*GameFlow.HpFrac start.*/
            HpFrac: function (team) {
                var h = 0.0;
                var m = 0.0;
                for (var i = 0; i < this.all.Count; i = (i + 1) | 0) {
                    var u = this.all.getItem(i);
                    if (!u.gameObject.activeSelf || u.team !== team) {
                        continue;
                    }
                    m += u.maxHp;
                    if (u.alive) {
                        h += u.hp;
                    }
                }
                return m > 0.0 ? h / m : 0.0;
            },
            /*GameFlow.HpFrac end.*/

            /*GameFlow.FindEnemy start.*/
            FindEnemy: function (me) {
                var best = null;
                var bd = 9999.0;
                for (var i = 0; i < this.all.Count; i = (i + 1) | 0) {
                    var u = this.all.getItem(i);
                    if (!u.alive || u.team === me.team) {
                        continue;
                    }
                    var d = Math.abs(u.transform.position.x - me.transform.position.x);
                    if (d < bd) {
                        bd = d;
                        best = u;
                    }
                }
                return best;
            },
            /*GameFlow.FindEnemy end.*/

            /*GameFlow.FireBullet start.*/
            FireBullet: function (target, from, dmg, w) {
                for (var i = 0; i < this.bullets.length; i = (i + 1) | 0) {
                    if (this.bullets[i].gameObject.activeSelf) {
                        continue;
                    }
                    this.bullets[i].Fire(target, from, dmg, w);
                    return;
                }
            },
            /*GameFlow.FireBullet end.*/

            /*GameFlow.PlaySfx start.*/
            PlaySfx: function (c) {
                if (c == null || UnityEngine.Component.op_Equality(this.sfx, null)) {
                    return;
                }
                this.sfx.PlayOneShot$1(c, 0.8);
            },
            /*GameFlow.PlaySfx end.*/

            /*GameFlow.PlaySfxGated start.*/
            PlaySfxGated: function (c) {
                if (c == null || UnityEngine.Component.op_Equality(this.sfx, null) || this.sfxGate > 0.0) {
                    return;
                }
                this.sfxGate = 0.07;
                this.sfx.PlayOneShot$1(c, 0.6);
            },
            /*GameFlow.PlaySfxGated end.*/

            /*GameFlow.EndGame start.*/
            EndGame: function () {
                if (this.ended) {
                    return;
                }
                this.ended = true;
                this.tapToFight.SetActive(false);
                this.hand.gameObject.SetActive(false);
                this.endCard.SetActive(true);
                LunaBridge.GameEnded();
                LunaBridge.InstallFullGame();
            },
            /*GameFlow.EndGame end.*/

            /*GameFlow.RefreshSelection start.*/
            RefreshSelection: function () {
                this.hostilePanel.alpha = this.SideEnabled(1) ? 1.0 : 0.45;
                this.neutralPanel.alpha = this.SideEnabled(2) ? 1.0 : 0.45;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.weaponGroup, null)) {
                    this.weaponGroup.alpha = this.WeaponEnabled() ? 1.0 : 0.45;
                }
                for (var i = 0; i < this.hostileSel.length; i = (i + 1) | 0) {
                    this.hostileSel[i].SetActive(this.selSide === 1 && i === this.selUnit);
                }
                for (var i1 = 0; i1 < this.neutralSel.length; i1 = (i1 + 1) | 0) {
                    this.neutralSel[i1].SetActive(this.selSide === 2 && i1 === this.selUnit);
                }
                for (var i2 = 0; i2 < this.weaponSel.length; i2 = (i2 + 1) | 0) {
                    this.weaponSel[i2].SetActive(i2 === this.weaponIdx);
                }
            },
            /*GameFlow.RefreshSelection end.*/

            /*GameFlow.UpdateHint start.*/
            UpdateHint: function () {
                var idle = !this.battle && !this.resolving && !this.ended && this.endDelayT <= 0.0;
                var showFight = idle && this.phase === 1 && this.ReadyToFight(); // lượt 2 không có nút FIGHT
                if (this.tapToFight.activeSelf !== showFight) {
                    this.tapToFight.SetActive(showFight);
                }
                if (showFight) {
                    var s = 1.0 + 0.08 * Math.sin(UnityEngine.Time.time * 6.0);
                    this.tapToFight.transform.localScale = new pc.Vec3( s, s, 1.0 );
                }

                var pulse = 0.55 + 0.45 * Math.abs(Math.sin(UnityEngine.Time.time * 3.0));
                var zoneHint = idle && this.selUnit >= 0;
                // Chọn xong phe quái (chuyển sang phe người / vũ khí / đánh) -> ẩn vòng cam vĩnh viễn.
                // Chọn xong phe người (chọn vũ khí / đánh) -> ẩn vòng xanh vĩnh viễn. Không hiện lại ở lượt sau.
                if (this.spawnedH > 0 && (this.selSide === 2 || this.weaponIdx >= 0 || this.battle || this.phase === 2)) {
                    this.zoneHostileDone = true;
                }
                if (this.spawnedN > 0 && (this.weaponIdx >= 0 || this.battle)) {
                    this.zoneNeutralDone = true;
                }
                this.zoneHostile.enabled = !this.zoneHostileDone;
                this.zoneNeutral.enabled = !this.zoneNeutralDone;
                this.SetZoneAlpha(this.zoneHostile, zoneHint && this.selSide === 1 && this.spawnedH < this.maxSpawn ? pulse : 0.3);
                this.SetZoneAlpha(this.zoneNeutral, zoneHint && this.selSide === 2 && this.spawnedN < this.maxSpawn ? pulse : 0.3);

                var show = idle;
                var screen = pc.Vec2.ZERO.clone();
                var uiTarget = false;
                var step = 0;
                if (show) {
                    if (this.phase === 1 && this.spawnedH === 0) {
                        if (this.selSide === 1 && this.selUnit >= 0) {
                            step = GameFlow.HintZoneH;
                            screen = this.ZoneScreen(this.zoneH);
                        } else {
                            step = GameFlow.HintHostileBtn;
                            screen = this.UIEdge(this.hostileButtons[0].transform);
                            uiTarget = true;
                        }
                    } else if (this.spawnedN === 0) {
                        if (this.selSide === 2 && this.selUnit >= 0) {
                            step = GameFlow.HintZoneN;
                            screen = this.ZoneScreen(this.zoneN);
                        } else {
                            step = GameFlow.HintNeutralBtn;
                            screen = this.UIEdge(this.neutralButtons[this.hintN].transform);
                            uiTarget = true;
                        }
                    } else if (UnityEngine.MonoBehaviour.op_Inequality(this.FirstUnarmed(), null)) {
                        // Chưa chọn vũ khí -> chỉ ô vũ khí; đã chọn -> chỉ vào người chưa có vũ khí.
                        if (this.weaponIdx < 0) {
                            step = GameFlow.HintWeaponBtn;
                            screen = this.UIEdge(this.weaponButtons[this.hintW].transform);
                            uiTarget = true;
                        } else {
                            step = GameFlow.HintUnit;
                            var u = this.FirstUnarmed();
                            screen = UnityEngine.Vector2.FromVector3(this.cam.WorldToScreenPoint(u.transform.position.$clone().add( new pc.Vec3( 0.0, u.Height + 0.4, 0.0 ) )));
                        }
                    } else {
                        step = GameFlow.HintFight;
                        screen = this.UIEdge(this.tapToFight.transform);
                        uiTarget = true;
                    }
                    // Bước nào người chơi đã làm xong 1 lần thì không chỉ lại nữa (kể cả lượt 2).
                    if (this.hintDone[step] || (this.phase === 2 && step === GameFlow.HintFight)) {
                        show = false;
                    }
                }
                if (this.hand.gameObject.activeSelf !== show) {
                    this.hand.gameObject.SetActive(show);
                }
                if (show) {
                    var lp = { v : new UnityEngine.Vector2() };
                    UnityEngine.RectTransformUtility.ScreenPointToLocalPointInRectangle(this.canvasRect, screen, null, lp);
                    // hintDir: 0 = trên (chỉ xuống), 1 = dưới (chỉ lên), 2 = trái (chỉ phải), 3 = phải (chỉ trái).
                    if (!uiTarget) {
                        this.hintDir = 0;
                    }
                    // Mục tiêu UI: screen là mép ô -> mũi tên sát mép (dài 108, tâm cách mép ~66 thì mũi chạm mép).
                    var off = (uiTarget ? 66.0 : 80.0) + 20.0 * Math.abs(Math.sin(UnityEngine.Time.time * 5.0));
                    var d = this.hintDir === 0 ? new pc.Vec2( 0.0, off ) : (this.hintDir === 1 ? new pc.Vec2( 0.0, -off ) : (this.hintDir === 2 ? new pc.Vec2( -off, 0.0 ) : new pc.Vec2( off, 0.0 )));
                    var rot = this.hintDir === 0 ? 0.0 : (this.hintDir === 1 ? 180.0 : (this.hintDir === 2 ? 90.0 : -90.0));
                    this.hand.anchoredPosition = lp.v.$clone().add( d );
                    this.hand.localEulerAngles = new pc.Vec3( 0.0, 0.0, rot );
                }
            },
            /*GameFlow.UpdateHint end.*/

            /*GameFlow.UIEdge start.*/
            UIEdge: function (t) {
                var r = Bridge.cast(t, UnityEngine.RectTransform);
                var rc = r.rect.$clone();
                var c = UnityEngine.RectTransformUtility.WorldToScreenPoint(null, r.TransformPoint$1(UnityEngine.Vector3.FromVector2(rc.center)));
                var x = rc.center.x;
                var y = rc.center.y;
                if (c.x < UnityEngine.Screen.width * 0.25) {
                    this.hintDir = 3;
                    x = rc.xMax;
                } else if (c.x > UnityEngine.Screen.width * 0.75) {
                    this.hintDir = 2;
                    x = rc.xMin;
                } else if (c.y > UnityEngine.Screen.height * 0.7) {
                    this.hintDir = 1;
                    y = rc.yMin;
                } else {
                    this.hintDir = 0;
                    y = rc.yMax;
                }
                return UnityEngine.RectTransformUtility.WorldToScreenPoint(null, r.TransformPoint$1(new pc.Vec3( x, y, 0.0 )));
            },
            /*GameFlow.UIEdge end.*/

            /*GameFlow.ZoneScreen start.*/
            ZoneScreen: function (z) {
                return UnityEngine.Vector2.FromVector3(this.cam.WorldToScreenPoint(new pc.Vec3( z.center.x, z.center.y, 0.0 )));
            },
            /*GameFlow.ZoneScreen end.*/

            /*GameFlow.SetZoneAlpha start.*/
            SetZoneAlpha: function (sr, a) {
                var c = sr.color.$clone();
                c.a = a;
                sr.color = c.$clone();
            },
            /*GameFlow.SetZoneAlpha end.*/

            /*GameFlow.Layout start.*/
            Layout: function () {
                this.lastW = UnityEngine.Screen.width;
                this.lastH = UnityEngine.Screen.height;
                this.ApplyLayout(this.lastW, this.lastH);
            },
            /*GameFlow.Layout end.*/

            /*GameFlow.ApplyLayout start.*/
            ApplyLayout: function (sw, sh) {
                var aspect = sh > 0 ? sw / sh : 1.0;
                var portrait = aspect < 1.0;
                var halfW = 8.2;
                var ortho = portrait ? halfW / aspect : UnityEngine.Mathf.Max(5.0, halfW / aspect);
                this.cam.orthographicSize = ortho;
                var groundFrac = portrait ? 0.36 : 0.13;
                var cy = this.groundY + ortho - groundFrac * 2.0 * ortho;
                this.camBase = new pc.Vec3( 0.0, cy, -10.0 );
                this.cam.transform.position = this.camBase.$clone();

                var topY = cy + ortho;
                var halfView = ortho * aspect;
                var s = UnityEngine.Mathf.Max(1.0, UnityEngine.Mathf.Max((topY - this.groundY) / this.bgHeightAboveFloor, halfView / this.bgHalfWidth));
                this.bg.localScale = new pc.Vec3( s, s, 1.0 );
                this.bg.position = new pc.Vec3( 0.0, this.groundY + this.bgFloorFromCenter * s, 0.0 );

                if (portrait) {
                    this.weaponPanel.anchorMin = new pc.Vec2( 0.5, 0.0 );
                    this.weaponPanel.anchorMax = new pc.Vec2( 0.5, 0.0 );
                    this.weaponPanel.pivot = new pc.Vec2( 0.5, 0.0 );
                    // Màn dọc: panel nhân vật hạ xuống (tránh tai thỏ), thanh vũ khí + nút FIGHT nâng lên.
                    this.weaponPanel.anchoredPosition = new pc.Vec2( 0.0, 200.0 );
                    Bridge.cast(this.tapToFight.transform, UnityEngine.RectTransform).anchoredPosition = new pc.Vec2( 0.0, 380.0 );
                    this.SetPanels(20.0, -140.0);
                } else {
                    this.weaponPanel.anchorMin = new pc.Vec2( 0.5, 1.0 );
                    this.weaponPanel.anchorMax = new pc.Vec2( 0.5, 1.0 );
                    this.weaponPanel.pivot = new pc.Vec2( 0.5, 1.0 );
                    this.weaponPanel.anchoredPosition = new pc.Vec2( 0.0, -20.0 );
                    Bridge.cast(this.tapToFight.transform, UnityEngine.RectTransform).anchoredPosition = new pc.Vec2( 0.0, 30.0 );
                    // Máy ngang dài (>= 1.9, có tai thỏ hai bên) -> xịch panel vào trong; iPad/16:9 giữ sát mép.
                    this.SetPanels(aspect >= 1.9 ? 120.0 : 30.0, -20.0);
                }
            },
            /*GameFlow.ApplyLayout end.*/

            /*GameFlow.SetPanels start.*/
            SetPanels: function (inset, y) {
                var n = Bridge.cast(this.neutralPanel.transform, UnityEngine.RectTransform);
                var h = Bridge.cast(this.hostilePanel.transform, UnityEngine.RectTransform);
                n.anchoredPosition = new pc.Vec2( inset, y );
                h.anchoredPosition = new pc.Vec2( -inset, y );
            },
            /*GameFlow.SetPanels end.*/


        }
    });
    /*GameFlow end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*LunaBridge start.*/
    Bridge.define("LunaBridge", {
        statics: {
            fields: {
                started: false,
                ended: false
            },
            methods: {
                /*LunaBridge.GameStarted:static start.*/
                GameStarted: function () {
                    if (LunaBridge.started) {
                        return;
                    }
                    LunaBridge.started = true;
                    UnityEngine.Debug.Log$1("[Luna] GameStarted");
                    Luna.Unity.LifeCycle.GameStarted();
                },
                /*LunaBridge.GameStarted:static end.*/

                /*LunaBridge.GameEnded:static start.*/
                GameEnded: function () {
                    if (LunaBridge.ended) {
                        return;
                    }
                    LunaBridge.ended = true;
                    UnityEngine.Debug.Log$1("[Luna] GameEnded");
                    Luna.Unity.LifeCycle.GameEnded();
                },
                /*LunaBridge.GameEnded:static end.*/

                /*LunaBridge.InstallFullGame:static start.*/
                InstallFullGame: function () {
                    UnityEngine.Debug.Log$1("[Luna] InstallFullGame");
                    Luna.Unity.Playable.InstallFullGame();
                },
                /*LunaBridge.InstallFullGame:static end.*/


            }
        }
    });
    /*LunaBridge end.*/

    /*MorphFx start.*/
    Bridge.define("MorphFx", {
        statics: {
            fields: {
                Cracks: 0,
                Segs: 0,
                MaxBits: 0,
                MaxRings: 0
            },
            ctors: {
                init: function () {
                    this.Cracks = 5;
                    this.Segs = 3;
                    this.MaxBits = 160;
                    this.MaxRings = 18;
                }
            },
            methods: {
                /*MorphFx.Fade:static start.*/
                Fade: function (c, a) {
                    return new pc.Color( c.r, c.g, c.b, a );
                },
                /*MorphFx.Fade:static end.*/

                /*MorphFx.Size:static start.*/
                Size: function (sr, w, h) {
                    var b = sr.sprite.bounds.halfExtents.$clone().scale( 2 ).$clone();
                    sr.transform.localScale = new pc.Vec3( w / b.x, h / b.y, 1.0 );
                },
                /*MorphFx.Size:static end.*/

                /*MorphFx.Center:static start.*/
                Center: function (s) {
                    return s.unit.rig.position.$clone().add( new pc.Vec3( 0.0, s.height * 0.5, 0.0 ) );
                },
                /*MorphFx.Center:static end.*/

                /*MorphFx.Segment:static start.*/
                Segment: function (sr, origin, a, b, width, c) {
                    var d = b.$clone().sub( a );
                    var len = UnityEngine.Mathf.Max(0.001, d.length());
                    sr.transform.position = origin.$clone().add( new pc.Vec3( (a.x + b.x) * 0.5, (a.y + b.y) * 0.5, 0.0 ) );
                    sr.transform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, Math.atan2(d.y, d.x) * UnityEngine.Mathf.Rad2Deg );
                    MorphFx.Size(sr, len + width * 0.5, width);
                    sr.color = c.$clone();
                },
                /*MorphFx.Segment:static end.*/


            }
        },
        fields: {
            root: null,
            ringSprite: null,
            glowSprite: null,
            dotSprite: null,
            bits: null,
            rings: null,
            slots: null,
            flash: null,
            nextBit: 0,
            nextRing: 0,
            flashA: 0,
            ShakeRequest: 0
        },
        ctors: {
            init: function () {
                this.bits = System.Array.init(MorphFx.MaxBits, null, MorphFx.Bit);
                this.rings = System.Array.init(MorphFx.MaxRings, null, MorphFx.Ring);
            },
            ctor: function (ring, glow, dot, maxUnits) {
                this.$initialize();
                this.ringSprite = ring;
                this.glowSprite = glow;
                this.dotSprite = dot;
                this.root = new UnityEngine.GameObject.$ctor2("MorphFx").transform;
                for (var i = 0; i < MorphFx.MaxBits; i = (i + 1) | 0) {
                    this.bits[i] = new MorphFx.Bit();
                    this.bits[i].sr = this.NewSR(this.dotSprite, 952);
                }
                for (var i1 = 0; i1 < MorphFx.MaxRings; i1 = (i1 + 1) | 0) {
                    this.rings[i1] = new MorphFx.Ring();
                    this.rings[i1].sr = this.NewSR(this.ringSprite, 950);
                }
                this.slots = System.Array.init(maxUnits, null, MorphFx.Slot);
                this.flash = this.NewSR(this.dotSprite, 955);
            }
        },
        methods: {
            /*MorphFx.NewSR start.*/
            NewSR: function (s, order) {
                var go = new UnityEngine.GameObject.$ctor2("fx");
                go.transform.SetParent(this.root, false);
                var sr = go.AddComponent(UnityEngine.SpriteRenderer);
                sr.sprite = s;
                sr.sortingOrder = order;
                sr.enabled = false;
                return sr;
            },
            /*MorphFx.NewSR end.*/

            /*MorphFx.Begin start.*/
            Begin: function (u, tint) {
                var s = null;
                for (var i = 0; i < this.slots.length; i = (i + 1) | 0) {
                    if (this.slots[i] == null) {
                        this.slots[i] = this.NewSlot();
                    }
                    if (UnityEngine.MonoBehaviour.op_Equality(this.slots[i].unit, null)) {
                        s = this.slots[i];
                        break;
                    }
                }
                if (s == null) {
                    return;
                }
                s.unit = u;
                s.tint = tint.$clone();
                s.rings = 0;
                s.carry = 0.0;
                s.height = u.Height;

                s.halo.sortingOrder = u.orderBase;
                s.aura.sortingOrder = (u.orderBase + 9) | 0;
                for (var i1 = 0; i1 < s.core.length; i1 = (i1 + 1) | 0) {
                    s.glow[i1].sortingOrder = (u.orderBase + 10) | 0;
                    s.core[i1].sortingOrder = (u.orderBase + 11) | 0;
                }
                // 3 vết nứt ở thân, 2 vết ở đầu; mỗi vết là đường gấp khúc ngẫu nhiên.
                for (var c = 0; c < MorphFx.Cracks; c = (c + 1) | 0) {
                    var onHead = c >= 3;
                    var len = s.height * (onHead ? 0.16 : 0.26);
                    var ang = UnityEngine.Random.Range$1(0.0, 6.28318548);
                    var p = new pc.Vec2( UnityEngine.Random.Range$1(-0.05, 0.05), (onHead ? 0.78 : 0.42) + UnityEngine.Random.Range$1(-0.04, 0.04) ).scale( s.height );
                    var b = Bridge.Int.mul(c, (4));
                    s.pts[b] = p.$clone();
                    for (var k = 1; k <= MorphFx.Segs; k = (k + 1) | 0) {
                        ang += UnityEngine.Random.Range$1(-0.65, 0.65);
                        p = p.$clone().add( new pc.Vec2( Math.cos(ang), Math.sin(ang) ).scale( (len / MorphFx.Segs) ).scale( UnityEngine.Random.Range$1(0.7, 1.3) ) );
                        s.pts[((b + k) | 0)] = p.$clone();
                    }
                }

                var at = MorphFx.Center(s);
                this.ShockRing(at, 1.8, MorphFx.Fade(tint, 0.85), 0.3);
                for (var i2 = 0; i2 < 10; i2 = (i2 + 1) | 0) {
                    var d = UnityEngine.Random.insideUnitCircle.$clone().scale( 4.0 );
                    this.Spawn(at, new pc.Vec3( d.x, d.y + 2.0, 0.0 ), UnityEngine.Random.Range$1(0.3, 0.5), 0.1, i2 % 2 === 0 ? new pc.Color( 1, 1, 1, 1 ) : tint.$clone(), 6.0);
                }
            },
            /*MorphFx.Begin end.*/

            /*MorphFx.NewSlot start.*/
            NewSlot: function () {
                var s = new MorphFx.Slot();
                s.halo = this.NewSR(this.glowSprite, 0);
                s.aura = this.NewSR(this.glowSprite, 0);
                for (var i = 0; i < s.core.length; i = (i + 1) | 0) {
                    s.glow[i] = this.NewSR(this.dotSprite, 0);
                    s.core[i] = this.NewSR(this.dotSprite, 0);
                }
                return s;
            },
            /*MorphFx.NewSlot end.*/

            /*MorphFx.Burst start.*/
            Burst: function (u, tint) {
                for (var i = 0; i < this.slots.length; i = (i + 1) | 0) {
                    if (this.slots[i] != null && UnityEngine.MonoBehaviour.op_Equality(this.slots[i].unit, u)) {
                        this.Release(this.slots[i]);
                    }
                }

                var at = u.transform.position.$clone().add( new pc.Vec3( 0.0, u.Height * 0.5, 0.0 ) );
                this.ShockRing(at, 7.0, MorphFx.Fade(tint, 0.9), 0.5);
                this.ShockRing(at, 4.2, new pc.Color( 1.0, 1.0, 1.0, 0.9 ), 0.3);
                for (var i1 = 0; i1 < 22; i1 = (i1 + 1) | 0) {
                    var a = UnityEngine.Random.Range$1(0.0, 6.28318548);
                    var v = UnityEngine.Random.Range$1(3.0, 8.0);
                    this.Spawn(at, new pc.Vec3( Math.cos(a) * v, Math.sin(a) * v + 1.0, 0.0 ), UnityEngine.Random.Range$1(0.4, 0.8), UnityEngine.Random.Range$1(0.14, 0.26), i1 % 3 === 0 ? new pc.Color( 1, 1, 1, 1 ) : tint.$clone(), 9.0);
                }
                for (var i2 = 0; i2 < 10; i2 = (i2 + 1) | 0) {
                    var o = UnityEngine.Random.insideUnitCircle.$clone().scale( 0.8 );
                    this.Spawn(at.$clone().add( new pc.Vec3( o.x, o.y, 0.0 ) ), new pc.Vec3( UnityEngine.Random.Range$1(-1.0, 1.0), UnityEngine.Random.Range$1(2.0, 5.0), 0.0 ), UnityEngine.Random.Range$1(0.5, 0.9), 0.13, i2 % 3 === 0 ? new pc.Color( 1, 1, 1, 1 ) : tint.$clone(), 2.0);
                }
                this.flashA = 0.6;
                this.ShakeRequest = UnityEngine.Mathf.Max(this.ShakeRequest, 0.35);
            },
            /*MorphFx.Burst end.*/

            /*MorphFx.Release start.*/
            Release: function (s) {
                s.unit = null;
                s.halo.enabled = false;
                s.aura.enabled = false;
                for (var i = 0; i < s.core.length; i = (i + 1) | 0) {
                    s.core[i].enabled = false;
                    s.glow[i].enabled = false;
                }
            },
            /*MorphFx.Release end.*/

            /*MorphFx.Flash start.*/
            Flash: function (a) {
                this.flashA = UnityEngine.Mathf.Max(this.flashA, a);
            },
            /*MorphFx.Flash end.*/

            /*MorphFx.ShockRing start.*/
            ShockRing: function (at, diameter, c, life) {
                var r = this.rings[this.nextRing];
                this.nextRing = (((this.nextRing + 1) | 0)) % MorphFx.MaxRings;
                r.on = true;
                r.age = 0.0;
                r.life = life;
                r.to = diameter;
                r.col = c.$clone();
                r.sr.transform.position = at.$clone();
                MorphFx.Size(r.sr, 0.3, 0.3);
                r.sr.color = c.$clone();
                r.sr.enabled = true;
            },
            /*MorphFx.ShockRing end.*/

            /*MorphFx.Spawn start.*/
            Spawn: function (at, vel, life, size, c, gravity) {
                var b = this.bits[this.nextBit];
                this.nextBit = (((this.nextBit + 1) | 0)) % MorphFx.MaxBits;
                b.on = true;
                b.pos = at.$clone();
                b.vel = vel.$clone();
                b.age = 0.0;
                b.life = life;
                b.size = size;
                b.col = c.$clone();
                b.gravity = gravity;
                b.sr.transform.position = at.$clone();
                b.sr.transform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, 45.0 );
                MorphFx.Size(b.sr, size, size);
                b.sr.color = c.$clone();
                b.sr.enabled = true;
            },
            /*MorphFx.Spawn end.*/

            /*MorphFx.Tick start.*/
            Tick: function (dt, cam) {
                for (var i = 0; i < this.slots.length; i = (i + 1) | 0) {
                    if (this.slots[i] != null && UnityEngine.MonoBehaviour.op_Inequality(this.slots[i].unit, null)) {
                        this.TickSlot(this.slots[i], dt);
                    }
                }

                for (var i1 = 0; i1 < MorphFx.MaxRings; i1 = (i1 + 1) | 0) {
                    var r = this.rings[i1];
                    if (!r.on) {
                        continue;
                    }
                    r.age += dt;
                    var k = Math.max(0, Math.min(1, r.age / r.life));
                    var d = pc.math.lerp(0.3, r.to, 1.0 - (1.0 - k) * (1.0 - k));
                    MorphFx.Size(r.sr, d, d);
                    r.sr.color = MorphFx.Fade(r.col, r.col.a * (1.0 - k));
                    if (k >= 1.0) {
                        r.on = false;
                        r.sr.enabled = false;
                    }
                }

                for (var i2 = 0; i2 < MorphFx.MaxBits; i2 = (i2 + 1) | 0) {
                    var b = this.bits[i2];
                    if (!b.on) {
                        continue;
                    }
                    b.age += dt;
                    var k1 = Math.max(0, Math.min(1, b.age / b.life));
                    b.vel.y -= b.gravity * dt;
                    b.pos = b.pos.$clone().add( b.vel.$clone().clone().scale( dt ) );
                    b.sr.transform.position = b.pos.$clone();
                    var sz = UnityEngine.Mathf.Max(0.001, b.size * (1.0 - k1 * 0.7));
                    MorphFx.Size(b.sr, sz, sz);
                    b.sr.color = MorphFx.Fade(b.col, 1.0 - k1 * k1);
                    if (k1 >= 1.0) {
                        b.on = false;
                        b.sr.enabled = false;
                    }
                }

                if (this.flashA > 0.0) {
                    this.flashA = UnityEngine.Mathf.MoveTowards(this.flashA, 0.0, dt * 2.4);
                    this.flash.enabled = this.flashA > 0.0;
                    this.flash.color = new pc.Color( 1.0, 1.0, 1.0, this.flashA );
                    var cp = cam.transform.position.$clone();
                    this.flash.transform.position = new pc.Vec3( cp.x, cp.y, 0.0 );
                    var h = cam.orthographicSize * 2.4;
                    MorphFx.Size(this.flash, h * UnityEngine.Mathf.Max(1.0, cam.aspect), h);
                }
            },
            /*MorphFx.Tick end.*/

            /*MorphFx.TickSlot start.*/
            TickSlot: function (s, dt) {
                if (!s.unit.Morphing || !s.unit.gameObject.activeSelf) {
                    this.Release(s);
                    return;
                }
                var t = s.unit.MorphK;
                var pulse = s.unit.MorphPulse;
                var c = MorphFx.Center(s);
                var foot = s.unit.rig.position.$clone();

                // Quầng sáng dưới chân + hào quang quanh thân.
                var w = s.height * (0.75 + 0.35 * t + 0.1 * pulse);
                s.halo.enabled = true;
                s.halo.transform.position = new pc.Vec3( foot.x, s.unit.transform.position.y, 0.0 );
                MorphFx.Size(s.halo, w * 1.5, w * 0.5);
                s.halo.color = MorphFx.Fade(s.tint, 0.35 + 0.45 * pulse);
                s.aura.enabled = true;
                s.aura.transform.position = c.$clone();
                MorphFx.Size(s.aura, s.height * (0.9 + 0.5 * t), s.height * (1.3 + 0.4 * t));
                s.aura.color = MorphFx.Fade(pc.Color.lerp( s.tint, new pc.Color( 1, 1, 1, 1 ), t * t * 0.7 ), pc.math.lerp(0.1, 0.75, t * t) * (0.7 + 0.3 * pulse));

                // Vết nứt lan dần từ gốc ra ngọn.
                var reach = Math.max(0, Math.min(1, (t - 0.1) / 0.7)) * MorphFx.Segs;
                var coreCol = pc.Color.lerp( s.tint, new pc.Color( 1, 1, 1, 1 ), 0.65 );
                for (var k = 0; k < MorphFx.Cracks; k = (k + 1) | 0) {
                    var b = Bridge.Int.mul(k, (4));
                    for (var j = 0; j < MorphFx.Segs; j = (j + 1) | 0) {
                        var idx = (Bridge.Int.mul(k, MorphFx.Segs) + j) | 0;
                        var part = Math.max(0, Math.min(1, reach - j));
                        var on = part > 0.02;
                        s.glow[idx].enabled = on;
                        s.core[idx].enabled = on;
                        if (!on) {
                            continue;
                        }
                        var p0 = s.pts[((b + j) | 0)].$clone();
                        var p1 = new pc.Vec2().lerp( p0, s.pts[((((b + j) | 0) + 1) | 0)], part );
                        MorphFx.Segment(s.glow[idx], foot, p0, p1, 0.15 + 0.07 * pulse, MorphFx.Fade(s.tint, 0.35 + 0.35 * pulse));
                        MorphFx.Segment(s.core[idx], foot, p0, p1, 0.055, coreCol);
                    }
                }

                // Tia lửa bay lên, càng về cuối càng dày.
                s.carry += dt * pc.math.lerp(16.0, 52.0, t);
                while (s.carry >= 1.0) {
                    s.carry -= 1.0;
                    var from = foot.$clone().add( new pc.Vec3( UnityEngine.Random.Range$1(-0.22, 0.22) * s.height, UnityEngine.Random.Range$1(0.1, 0.95) * s.height, 0.0 ) );
                    this.Spawn(from, new pc.Vec3( UnityEngine.Random.Range$1(-0.6, 0.6), UnityEngine.Random.Range$1(1.5, 4.0), 0.0 ), UnityEngine.Random.Range$1(0.3, 0.6), UnityEngine.Random.Range$1(0.07, 0.13), UnityEngine.Random.value < 0.35 ? new pc.Color( 1, 1, 1, 1 ) : s.tint.$clone(), 0.0);
                }

                if (s.rings === 0 && t >= 0.45) {
                    s.rings = 1;
                    this.ShockRing(c, 3.4, MorphFx.Fade(s.tint, 0.85), 0.35);
                    this.ShakeRequest = UnityEngine.Mathf.Max(this.ShakeRequest, 0.1);
                }
                if (s.rings === 1 && t >= 0.8) {
                    s.rings = 2;
                    this.ShockRing(c, 4.8, new pc.Color( 1.0, 1.0, 1.0, 0.8 ), 0.3);
                    this.ShakeRequest = UnityEngine.Mathf.Max(this.ShakeRequest, 0.15);
                }
            },
            /*MorphFx.TickSlot end.*/


        }
    });
    /*MorphFx end.*/

    /*MorphFx+Bit start.*/
    Bridge.define("MorphFx.Bit", {
        $kind: 1002,
        fields: {
            sr: null,
            on: false,
            pos: null,
            vel: null,
            age: 0,
            life: 0,
            size: 0,
            gravity: 0,
            col: null
        },
        ctors: {
            init: function () {
                this.pos = new UnityEngine.Vector3();
                this.vel = new UnityEngine.Vector3();
                this.col = new UnityEngine.Color();
            }
        }
    });
    /*MorphFx+Bit end.*/

    /*MorphFx+Ring start.*/
    Bridge.define("MorphFx.Ring", {
        $kind: 1002,
        fields: {
            sr: null,
            on: false,
            age: 0,
            life: 0,
            to: 0,
            col: null
        },
        ctors: {
            init: function () {
                this.col = new UnityEngine.Color();
            }
        }
    });
    /*MorphFx+Ring end.*/

    /*MorphFx+Slot start.*/
    Bridge.define("MorphFx.Slot", {
        $kind: 1002,
        fields: {
            unit: null,
            tint: null,
            rings: 0,
            carry: 0,
            height: 0,
            halo: null,
            aura: null,
            glow: null,
            core: null,
            pts: null
        },
        ctors: {
            init: function () {
                this.tint = new UnityEngine.Color();
                this.glow = System.Array.init(15, null, UnityEngine.SpriteRenderer);
                this.core = System.Array.init(15, null, UnityEngine.SpriteRenderer);
                this.pts = System.Array.init(20, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
            }
        }
    });
    /*MorphFx+Slot end.*/

    /*PartPose start.*/
    Bridge.define("PartPose", {
        fields: {
            pos: null,
            rot: null,
            scale: null,
            sprite: null,
            flipX: false,
            flipY: false,
            order: 0,
            active: false
        },
        ctors: {
            init: function () {
                this.pos = new UnityEngine.Vector3();
                this.rot = new UnityEngine.Quaternion();
                this.scale = new UnityEngine.Vector3();
                this.rot = pc.Quat.IDENTITY.clone();
                this.scale = new pc.Vec3( 1, 1, 1 );
                this.active = true;
            }
        }
    });
    /*PartPose end.*/

    /*PowerFx start.*/
    Bridge.define("PowerFx", {
        statics: {
            fields: {
                SfxGrab: 0,
                SfxTear: 0,
                SfxZap: 0,
                SfxBite: 0,
                SfxBurn: 0,
                SideShare: 0,
                Silk: null,
                Gold: null
            },
            ctors: {
                init: function () {
                    this.Silk = new UnityEngine.Color();
                    this.Gold = new UnityEngine.Color();
                    this.SfxGrab = 0;
                    this.SfxTear = 1;
                    this.SfxZap = 2;
                    this.SfxBite = 3;
                    this.SfxBurn = 4;
                    this.SideShare = 0.35;
                    this.Silk = new pc.Color( 0.95, 0.96, 1.0, 1 );
                    this.Gold = new pc.Color( 1.0, 0.81, 0.23, 1 );
                }
            },
            methods: {
                /*PowerFx.Range:static start.*/
                Range: function (s) {
                    switch (s) {
                        case AttackStyle.Claw: 
                            return 1.6;
                        case AttackStyle.Grab: 
                            return 2.6;
                        case AttackStyle.GrabGold: 
                            return 3.0;
                        case AttackStyle.Lunge: 
                            return 3.2;
                        case AttackStyle.Bolt: 
                            return 3.6;
                        case AttackStyle.Web: 
                            return 3.4;
                        case AttackStyle.Screech: 
                            return 2.8;
                        case AttackStyle.Ignite: 
                            return 1.6;
                        default: 
                            return 1.3;
                    }
                },
                /*PowerFx.Range:static end.*/

                /*PowerFx.Cooldown:static start.*/
                Cooldown: function (s) {
                    switch (s) {
                        case AttackStyle.Claw: 
                            return 0.9;
                        case AttackStyle.Grab: 
                            return 1.8;
                        case AttackStyle.GrabGold: 
                            return 1.4;
                        case AttackStyle.Lunge: 
                            return 1.5;
                        case AttackStyle.Bolt: 
                            return 1.5;
                        case AttackStyle.Web: 
                            return 1.9;
                        case AttackStyle.Screech: 
                            return 1.8;
                        case AttackStyle.Ignite: 
                            return 1.4;
                        default: 
                            return 0.8;
                    }
                },
                /*PowerFx.Cooldown:static end.*/

                /*PowerFx.Dir:static start.*/
                Dir: function (a, b) {
                    return b.transform.position.x >= a.transform.position.x ? 1.0 : -1.0;
                },
                /*PowerFx.Dir:static end.*/

                /*PowerFx.Jagged:static start.*/
                Jagged: function (a, b) {
                    var n = Math.max(5, Math.min(Math.round(pc.Vec3.distance( a, b ) / 0.55), 14));
                    var p = System.Array.init(((n + 1) | 0), function (){
                        return new UnityEngine.Vector3();
                    }, UnityEngine.Vector3);
                    var d = (b.$clone().sub( a )).clone().normalize().$clone();
                    var across = new pc.Vec3( -d.y, d.x, 0.0 );
                    for (var i = 0; i <= n; i = (i + 1) | 0) {
                        p[i] = new pc.Vec3().lerp( a, b, i / n );
                        if (i > 0 && i < n) {
                            p[i] = p[i].$clone().add( across.$clone().clone().scale( UnityEngine.Random.Range$1(-0.32, 0.32) ) );
                        }
                    }
                    return p;
                },
                /*PowerFx.Jagged:static end.*/

                /*PowerFx.Lost:static start.*/
                Lost: function (f) {
                    return !f.from.alive || !f.to.alive || !f.to.gameObject.activeSelf;
                },
                /*PowerFx.Lost:static end.*/


            }
        },
        fields: {
            flow: null,
            fx: null,
            root: null,
            dot: null,
            list: null,
            segs: null,
            hits: null,
            used: 0
        },
        ctors: {
            init: function () {
                this.list = new (System.Collections.Generic.List$1(PowerFx.Fx)).ctor();
                this.segs = new (System.Collections.Generic.List$1(UnityEngine.SpriteRenderer)).ctor();
                this.hits = new (System.Collections.Generic.List$1(Unit)).ctor();
            },
            ctor: function (flow, fx, dot) {
                this.$initialize();
                this.flow = flow;
                this.fx = fx;
                this.dot = dot;
                this.root = new UnityEngine.GameObject.$ctor2("PowerFx").transform;
            }
        },
        methods: {
            /*PowerFx.Clear start.*/
            Clear: function () {
                this.list.clear();
                this.HideUnused(0);
            },
            /*PowerFx.Clear end.*/

            /*PowerFx.Add start.*/
            Add: function (k, from, to, dur, dmg, tint) {
                var f = new PowerFx.Fx();
                f.kind = k;
                f.from = from;
                f.to = to;
                f.dur = dur;
                f.dmg = dmg;
                f.tint = tint.$clone();
                f.phase = UnityEngine.Random.value * 6.0;
                this.list.add(f);
                return f;
            },
            /*PowerFx.Add end.*/

            /*PowerFx.Collect start.*/
            Collect: function (from, main, range, max) {
                this.hits.clear();
                this.hits.add(main);
                var all = this.flow.Units;
                while (this.hits.Count < max) {
                    var best = null;
                    var bd = range;
                    for (var i = 0; i < all.Count; i = (i + 1) | 0) {
                        var u = all.getItem(i);
                        if (!u.alive || u.team === from.team || this.hits.contains(u)) {
                            continue;
                        }
                        var d = Math.abs(u.transform.position.x - from.transform.position.x);
                        if (d <= bd) {
                            bd = d;
                            best = u;
                        }
                    }
                    if (UnityEngine.MonoBehaviour.op_Equality(best, null)) {
                        return;
                    }
                    this.hits.add(best);
                }
            },
            /*PowerFx.Collect end.*/

            /*PowerFx.Busy start.*/
            Busy: function (to, k) {
                for (var i = 0; i < this.list.Count; i = (i + 1) | 0) {
                    if (UnityEngine.MonoBehaviour.op_Equality(this.list.getItem(i).to, to) && this.list.getItem(i).kind === k) {
                        return true;
                    }
                }
                return false;
            },
            /*PowerFx.Busy end.*/

            /*PowerFx.Cast start.*/
            Cast: function (from, target, s, dmg, tint) {
                var c = from.Chest.$clone();
                if (s === AttackStyle.Grab || s === AttackStyle.GrabGold) {
                    var gold = s === AttackStyle.GrabGold;
                    this.Collect(from, target, PowerFx.Range(s) + 0.8, gold ? 4 : 3);
                    for (var i = 0; i < this.hits.Count; i = (i + 1) | 0) {
                        if (i > 0 && this.Busy(this.hits.getItem(i), PowerFx.Kind.Grab)) {
                            continue;
                        }
                        var f = this.Add(PowerFx.Kind.Grab, from, this.hits.getItem(i), gold ? 0.55 : 0.8, i === 0 ? dmg : dmg * PowerFx.SideShare, tint);
                        f.gold = gold;
                    }
                    this.fx.ShockRing(c, gold ? 3.0 : 2.2, MorphFx.Fade(tint, 0.8), 0.25);
                    this.flow.PlayPower(PowerFx.SfxGrab);
                } else if (s === AttackStyle.Bolt) {
                    this.Collect(from, target, PowerFx.Range(s) + 2.5, 3);
                    var p = from.transform.position.$clone().add( new pc.Vec3( 0.0, from.Height * 0.95, 0.0 ) );
                    this.fx.ShockRing(p, 1.6, MorphFx.Fade(tint, 0.9), 0.2);
                    for (var i1 = 0; i1 < this.hits.Count; i1 = (i1 + 1) | 0) {
                        var u = this.hits.getItem(i1);
                        var q = u.Chest.$clone();
                        var f1 = this.Add(PowerFx.Kind.Bolt, from, null, 0.28, 0.0, tint);
                        f1.pts = PowerFx.Jagged(p, q);
                        this.Sparks(q, 8, 5.0, tint);
                        u.TakeHit(i1 === 0 ? dmg : dmg * PowerFx.SideShare, PowerFx.Dir(from, u));
                        p = q.$clone();
                    }
                    this.fx.Flash(0.14);
                    this.fx.ShakeRequest = UnityEngine.Mathf.Max(this.fx.ShakeRequest, 0.12);
                    this.flow.PlayPower(PowerFx.SfxZap);
                } else if (s === AttackStyle.Web) {
                    this.Collect(from, target, PowerFx.Range(s) + 0.8, 3);
                    for (var i2 = 0; i2 < this.hits.Count; i2 = (i2 + 1) | 0) {
                        if (this.Busy(this.hits.getItem(i2), PowerFx.Kind.Web)) {
                            if (i2 === 0) {
                                this.hits.getItem(i2).TakeHit(dmg, PowerFx.Dir(from, this.hits.getItem(i2)));
                            }
                            continue;
                        }
                        this.Add(PowerFx.Kind.Web, from, this.hits.getItem(i2), 1.5, i2 === 0 ? dmg : dmg * PowerFx.SideShare, tint);
                    }
                    this.fx.ShockRing(from.head.transform.position, 1.3, MorphFx.Fade(tint, 0.8), 0.2);
                    this.flow.PlayPower(PowerFx.SfxGrab);
                } else if (s === AttackStyle.Screech) {
                    this.Collect(from, target, PowerFx.Range(s) + 0.9, 6);
                    var p1 = new pc.Vec3().lerp( c, from.head.transform.position, 0.6 );
                    var r = PowerFx.Range(s) + 0.9;
                    this.fx.ShockRing(p1, r * 2.0, MorphFx.Fade(tint, 0.9), 0.45);
                    this.fx.ShockRing(p1, r * 1.4, new pc.Color( 1.0, 1.0, 1.0, 0.75 ), 0.32);
                    this.fx.ShockRing(p1, r * 0.8, MorphFx.Fade(tint, 0.85), 0.2);
                    this.Sparks(p1, 10, 7.0, tint);
                    for (var i3 = 0; i3 < this.hits.Count; i3 = (i3 + 1) | 0) {
                        this.hits.getItem(i3).TakeHit(i3 === 0 ? dmg : dmg * PowerFx.SideShare, PowerFx.Dir(from, this.hits.getItem(i3)));
                        if (!this.hits.getItem(i3).stationary) {
                            this.hits.getItem(i3).Push(PowerFx.Dir(from, this.hits.getItem(i3)) * 2.2);
                        }
                    }
                    this.fx.ShakeRequest = UnityEngine.Mathf.Max(this.fx.ShakeRequest, 0.16);
                    this.flow.PlayPower(PowerFx.SfxZap);
                } else if (s === AttackStyle.Ignite) {
                    this.Collect(from, target, PowerFx.Range(s) + 0.7, 3);
                    for (var i4 = 0; i4 < this.hits.Count; i4 = (i4 + 1) | 0) {
                        var d = i4 === 0 ? dmg : dmg * PowerFx.SideShare;
                        this.hits.getItem(i4).TakeHit(d * 0.4, PowerFx.Dir(from, this.hits.getItem(i4)));
                        if (this.hits.getItem(i4).alive) {
                            this.Add(PowerFx.Kind.Fire, from, this.hits.getItem(i4), 1.2, d * 0.6, tint);
                        }
                    }
                    this.fx.ShockRing(c, 2.2, MorphFx.Fade(tint, 0.8), 0.25);
                    this.flow.PlayPower(PowerFx.SfxBurn);
                }
            },
            /*PowerFx.Cast end.*/

            /*PowerFx.Claw start.*/
            Claw: function (from, to, tint) {
                var f = this.Add(PowerFx.Kind.Slash, from, null, 0.22, 0.0, tint);
                f.at = to.Chest.$clone();
                f.dir = PowerFx.Dir(from, to);
                this.Sparks(f.at, 6, 4.0, tint);
            },
            /*PowerFx.Claw end.*/

            /*PowerFx.Bite start.*/
            Bite: function (from, to, tint, big) {
                var at = to.Chest.$clone().add( new pc.Vec3( 0.0, to.Height * 0.15, 0.0 ) );
                if (big) {
                    this.fx.ShockRing(at, 1.3, new pc.Color( 1.0, 1.0, 1.0, 0.9 ), 0.16);
                    this.fx.ShockRing(at, 2.4, MorphFx.Fade(tint, 0.8), 0.25);
                    this.fx.ShakeRequest = UnityEngine.Mathf.Max(this.fx.ShakeRequest, 0.14);
                    this.flow.PlayPower(PowerFx.SfxBite);
                }
                this.Sparks(at, big ? 12 : 5, big ? 6.0 : 4.0, new pc.Color( 0.85, 0.1, 0.1, 1 ));
            },
            /*PowerFx.Bite end.*/

            /*PowerFx.Sparks start.*/
            Sparks: function (at, n, speed, c) {
                for (var i = 0; i < n; i = (i + 1) | 0) {
                    var v = UnityEngine.Random.insideUnitCircle.$clone().scale( speed );
                    this.fx.Spawn(at, new pc.Vec3( v.x, v.y + 1.0, 0.0 ), UnityEngine.Random.Range$1(0.25, 0.45), UnityEngine.Random.Range$1(0.08, 0.15), i % 2 === 0 ? new pc.Color( 1, 1, 1, 1 ) : c.$clone(), 7.0);
                }
            },
            /*PowerFx.Sparks end.*/

            /*PowerFx.Tick start.*/
            Tick: function (dt) {
                this.used = 0;
                for (var i = (this.list.Count - 1) | 0; i >= 0; i = (i - 1) | 0) {
                    var f = this.list.getItem(i);
                    f.age += dt;
                    var keep = true;
                    if (f.kind === PowerFx.Kind.Slash) {
                        keep = this.DrawSlash(f);
                    } else {
                        if (f.kind === PowerFx.Kind.Bolt) {
                            keep = this.DrawBolt(f);
                        } else {
                            if (f.kind === PowerFx.Kind.Grab) {
                                keep = this.TickGrab(f, dt);
                            } else {
                                if (f.kind === PowerFx.Kind.Web) {
                                    keep = this.TickWeb(f, dt);
                                } else {
                                    if (f.kind === PowerFx.Kind.Fire) {
                                        keep = this.TickFire(f, dt);
                                    }
                                }
                            }
                        }
                    }
                    if (!keep && i < this.list.Count) {
                        this.list.removeAt(i);
                    }
                }
                this.HideUnused(this.used);
            },
            /*PowerFx.Tick end.*/

            /*PowerFx.DrawSlash start.*/
            DrawSlash: function (f) {
                var a = 1.0 - f.age / f.dur;
                if (a <= 0.0) {
                    return false;
                }
                var along = new pc.Vec3( 0.55 * f.dir, -0.85, 0.0 ).clone().normalize().$clone();
                var across = new pc.Vec3( -along.y, along.x, 0.0 );
                for (var i = -1; i <= 1; i = (i + 1) | 0) {
                    var mid = f.at.$clone().add( across.$clone().clone().scale( (i * 0.24) ) );
                    var p0 = mid.$clone().sub( along.$clone().clone().scale( 0.65 ) ), p1 = mid.$clone().add( across.$clone().clone().scale( 0.08 ) ), p2 = mid.$clone().add( along.$clone().clone().scale( 0.65 ) );
                    this.Seg(p0, p1, 0.18, MorphFx.Fade(f.tint, 0.55 * a), 905);
                    this.Seg(p1, p2, 0.18, MorphFx.Fade(f.tint, 0.55 * a), 905);
                    this.Seg(p0, p1, 0.07, new pc.Color( 1.0, 1.0, 1.0, a ), 906);
                    this.Seg(p1, p2, 0.07, new pc.Color( 1.0, 1.0, 1.0, a ), 906);
                }
                return true;
            },
            /*PowerFx.DrawSlash end.*/

            /*PowerFx.DrawBolt start.*/
            DrawBolt: function (f) {
                var a = 1.0 - f.age / f.dur;
                if (a <= 0.0) {
                    return false;
                }
                for (var i = 0; ((i + 1) | 0) < f.pts.length; i = (i + 1) | 0) {
                    this.Seg(f.pts[i], f.pts[((i + 1) | 0)], 0.24, MorphFx.Fade(f.tint, 0.5 * a), 905);
                    this.Seg(f.pts[i], f.pts[((i + 1) | 0)], 0.08, new pc.Color( 1.0, 1.0, 1.0, a ), 906);
                }
                return true;
            },
            /*PowerFx.DrawBolt end.*/

            /*PowerFx.TickGrab start.*/
            TickGrab: function (f, dt) {
                if (PowerFx.Lost(f) || !this.flow.battle) {
                    return false;
                }
                var reach = Math.max(0, Math.min(1, f.age / 0.14));
                var a = f.from.shoulderFront.position.$clone();
                var tip = new pc.Vec3().lerp( a, f.to.Chest, reach );
                var k = Math.max(0, Math.min(1, f.age / f.dur));
                if (reach >= 1.0) {
                    f.to.Stun(0.08);
                    var side = PowerFx.Dir(f.from, f.to);
                    f.to.Pull(f.from.transform.position.x + side * 1.4, (f.gold ? 5.0 : 3.0) * dt);
                    if (UnityEngine.Random.value < (f.gold ? 0.6 : 0.35)) {
                        this.fx.Spawn(tip, new pc.Vec3( UnityEngine.Random.Range$1(-2.0, 2.0), UnityEngine.Random.Range$1(0.0, 3.0), 0.0 ), 0.3, 0.1, f.gold ? PowerFx.Gold.$clone() : f.tint.$clone(), 4.0);
                    }
                }
                var d = tip.$clone().sub( a );
                var dir = d.lengthSq() > 0.0001 ? d.clone().normalize().$clone() : pc.Vec3.RIGHT.clone();
                var across = new pc.Vec3( -dir.y, dir.x, 0.0 );
                var sway = 0.26 * (1.0 - k * 0.6);
                var dark = f.gold ? new pc.Color( 0.62, 0.4, 0.05, 1 ) : new pc.Color( 0.3, 0.21, 0.15, 1 );
                var skin = f.gold ? new pc.Color( 1.0, 0.84, 0.35, 1 ) : new pc.Color( 0.48, 0.35, 0.26, 1 );
                var nail = f.gold ? new pc.Color( 1.0, 0.97, 0.75, 1 ) : new pc.Color( 0.82, 0.77, 0.62, 1 );
                var w = f.gold ? 0.22 : 0.18;
                var prev = a.$clone();
                for (var i = 1; i <= 8; i = (i + 1) | 0) {
                    var s = i / 8.0;
                    var p = new pc.Vec3().lerp( a, tip, s ).add( across.$clone().clone().scale( (Math.sin(s * UnityEngine.Mathf.PI) * Math.sin(f.age * 14.0 + f.phase + s * 5.0) * sway) ) );
                    this.Seg(prev, p, w, dark, 900);
                    this.Seg(prev, p, w * 0.5, skin, 901);
                    prev = p.$clone();
                }
                for (var i1 = -1; i1 <= 1; i1 = (i1 + 1) | 0) {
                    this.Seg(tip.$clone().sub( dir.$clone().clone().scale( 0.05 ) ), tip.$clone().add( dir.$clone().clone().scale( 0.26 ) ).add( across.$clone().clone().scale( (i1 * 0.15) ) ), 0.07, nail, 902);
                }

                if (f.age < f.dur) {
                    return true;
                }
                f.to.TakeHit(f.dmg, PowerFx.Dir(f.from, f.to));
                var at = f.to.Chest.$clone();
                this.Sparks(at, f.gold ? 12 : 8, 6.0, f.gold ? PowerFx.Gold.$clone() : new pc.Color( 0.85, 0.1, 0.1, 1 ));
                this.fx.ShockRing(at, f.gold ? 2.8 : 2.0, MorphFx.Fade(f.tint, 0.85), 0.25);
                this.fx.ShakeRequest = UnityEngine.Mathf.Max(this.fx.ShakeRequest, 0.12);
                this.flow.PlayPower(PowerFx.SfxTear);
                return false;
            },
            /*PowerFx.TickGrab end.*/

            /*PowerFx.TickWeb start.*/
            TickWeb: function (f, dt) {
                if (PowerFx.Lost(f) || !this.flow.battle) {
                    return false;
                }
                var a = f.from.head.transform.position.$clone();
                var b = f.to.Chest.$clone();
                var fly = Math.max(0, Math.min(1, f.age / 0.15));
                var fade = 1.0 - Math.max(0, Math.min(1, (f.age - 0.6) / 0.25));
                if (fade > 0.0) {
                    var tip = new pc.Vec3().lerp( a, b, fly );
                    var mid = (a.$clone().add( tip )).clone().scale( 0.5 ).sub( new pc.Vec3( 0.0, 0.12, 0.0 ) );
                    this.Seg(a, mid, 0.06, MorphFx.Fade(PowerFx.Silk, 0.95 * fade), 905);
                    this.Seg(mid, tip, 0.06, MorphFx.Fade(PowerFx.Silk, 0.95 * fade), 905);
                }
                if (fly < 1.0) {
                    return true;
                }
                if (f.age < 0.75) {
                    f.to.Stun(0.08);
                }
                var h = f.to.Height, w = h * 0.24;
                var o = f.to.rig.position.$clone();
                var c = MorphFx.Fade(PowerFx.Silk, 0.85 * Math.max(0, Math.min(1, (f.dur - f.age) / 0.25)));
                for (var i = 0; i < 5; i = (i + 1) | 0) {
                    var y = h * (0.12 + 0.17 * i), t = (i % 2 === 0 ? 1.0 : -1.0) * h * 0.05;
                    this.Seg(o.$clone().add( new pc.Vec3( -w, y - t, 0.0 ) ), o.$clone().add( new pc.Vec3( w, y + t, 0.0 ) ), 0.05, c, 903);
                }
                this.Seg(o.$clone().add( new pc.Vec3( -w, h * 0.85, 0.0 ) ), o.$clone().add( new pc.Vec3( w, h * 0.1, 0.0 ) ), 0.05, c, 903);
                this.Seg(o.$clone().add( new pc.Vec3( w, h * 0.85, 0.0 ) ), o.$clone().add( new pc.Vec3( -w, h * 0.1, 0.0 ) ), 0.05, c, 903);
                return this.Dot(f, dt, 0.15);
            },
            /*PowerFx.TickWeb end.*/

            /*PowerFx.TickFire start.*/
            TickFire: function (f, dt) {
                if (!f.to.alive || !f.to.gameObject.activeSelf || !this.flow.battle) {
                    return false;
                }
                var o = f.to.rig.position.$clone();
                var h = f.to.Height;
                f.phase += dt * 34.0;
                while (f.phase >= 1.0) {
                    f.phase -= 1.0;
                    var p = o.$clone().add( new pc.Vec3( UnityEngine.Random.Range$1(-0.16, 0.16) * h, UnityEngine.Random.Range$1(0.1, 0.85) * h, 0.0 ) );
                    this.fx.Spawn(p, new pc.Vec3( UnityEngine.Random.Range$1(-0.4, 0.4), UnityEngine.Random.Range$1(1.5, 3.0), 0.0 ), UnityEngine.Random.Range$1(0.25, 0.5), UnityEngine.Random.Range$1(0.12, 0.24), new pc.Color( 1.0, UnityEngine.Random.Range$1(0.35, 0.85), 0.1, 1 ), 0.0);
                }
                return this.Dot(f, dt, 0.0);
            },
            /*PowerFx.TickFire end.*/

            /*PowerFx.Dot start.*/
            Dot: function (f, dt, delay) {
                var span = f.dur - delay;
                f.tick += dt;
                while (f.tick >= 0.25) {
                    f.tick -= 0.25;
                    f.to.TakeDot(f.dmg * 0.25 / span, PowerFx.Dir(f.from, f.to));
                    if (!f.to.alive) {
                        return false;
                    }
                }
                return f.age < f.dur;
            },
            /*PowerFx.Dot end.*/

            /*PowerFx.Seg start.*/
            Seg: function (a, b, width, c, order) {
                if (this.used >= this.segs.Count) {
                    var go = new UnityEngine.GameObject.$ctor2("seg");
                    go.transform.SetParent(this.root, false);
                    var n = go.AddComponent(UnityEngine.SpriteRenderer);
                    n.sprite = this.dot;
                    this.segs.add(n);
                }
                var sr = this.segs.getItem(Bridge.identity(this.used, ((this.used = (this.used + 1) | 0))));
                var d = b.$clone().sub( a );
                var len = UnityEngine.Mathf.Max(0.001, Math.sqrt(d.x * d.x + d.y * d.y));
                var size = this.dot.bounds.halfExtents.$clone().scale( 2 ).$clone();
                sr.enabled = true;
                sr.sortingOrder = order;
                sr.color = c.$clone();
                sr.transform.position = new pc.Vec3( (a.x + b.x) * 0.5, (a.y + b.y) * 0.5, 0.0 );
                sr.transform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, Math.atan2(d.y, d.x) * UnityEngine.Mathf.Rad2Deg );
                sr.transform.localScale = new pc.Vec3( (len + width * 0.4) / size.x, width / size.y, 1.0 );
            },
            /*PowerFx.Seg end.*/

            /*PowerFx.HideUnused start.*/
            HideUnused: function (from) {
                for (var i = from; i < this.segs.Count; i = (i + 1) | 0) {
                    if (this.segs.getItem(i).enabled) {
                        this.segs.getItem(i).enabled = false;
                    }
                }
            },
            /*PowerFx.HideUnused end.*/


        }
    });
    /*PowerFx end.*/

    /*PowerFx+Fx start.*/
    Bridge.define("PowerFx.Fx", {
        $kind: 1002,
        fields: {
            kind: 0,
            from: null,
            to: null,
            age: 0,
            dur: 0,
            dmg: 0,
            tick: 0,
            phase: 0,
            gold: false,
            tint: null,
            at: null,
            dir: 0,
            pts: null
        },
        ctors: {
            init: function () {
                this.tint = new UnityEngine.Color();
                this.at = new UnityEngine.Vector3();
            }
        }
    });
    /*PowerFx+Fx end.*/

    /*PowerFx+Kind start.*/
    Bridge.define("PowerFx.Kind", {
        $kind: 1006,
        statics: {
            fields: {
                Slash: 0,
                Grab: 1,
                Bolt: 2,
                Web: 3,
                Fire: 4
            }
        }
    });
    /*PowerFx+Kind end.*/

    /*TextOutline start.*/
    Bridge.define("TextOutline", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            source: null,
            copies: null
        },
        methods: {
            /*TextOutline.OnEnable start.*/
            OnEnable: function () {
                this.Show(true);
            },
            /*TextOutline.OnEnable end.*/

            /*TextOutline.OnDisable start.*/
            OnDisable: function () {
                this.Show(false);
            },
            /*TextOutline.OnDisable end.*/

            /*TextOutline.Show start.*/
            Show: function (on) {
                if (this.copies == null) {
                    return;
                }
                for (var i = 0; i < this.copies.length; i = (i + 1) | 0) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(this.copies[i], null)) {
                        this.copies[i].gameObject.SetActive(on);
                    }
                }
            },
            /*TextOutline.Show end.*/

            /*TextOutline.LateUpdate start.*/
            LateUpdate: function () {
                if (this.copies == null || this.copies.length === 0 || Bridge.referenceEquals(this.copies[0].text, this.source.text)) {
                    return;
                }
                for (var i = 0; i < this.copies.length; i = (i + 1) | 0) {
                    this.copies[i].text = this.source.text;
                }
            },
            /*TextOutline.LateUpdate end.*/


        }
    });
    /*TextOutline end.*/

    /*Unit start.*/
    Bridge.define("Unit", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                LungeDur: 0
            },
            ctors: {
                init: function () {
                    this.LungeDur = 0.32;
                }
            }
        },
        fields: {
            team: 0,
            rig: null,
            hipNear: null,
            hipFar: null,
            shoulderBack: null,
            shoulderFront: null,
            hand: null,
            head: null,
            extra: null,
            body: null,
            armBack: null,
            armFront: null,
            legNear: null,
            legFar: null,
            weapon: null,
            hpRoot: null,
            hpFill: null,
            hpFillRenderer: null,
            flow: null,
            alive: false,
            hp: 0,
            maxHp: 0,
            dmgMul: 0,
            weaponDef: null,
            homePos: null,
            stationary: false,
            orderBase: 0,
            restHipNear: null,
            restHipFar: null,
            restShBack: null,
            restShFront: null,
            morphed: false,
            parts: null,
            morph: null,
            morphRest: null,
            morphDmg: 0,
            morphCd: 0,
            facing: 0,
            baseScale: 0,
            height: 0,
            speed: 0,
            t: 0,
            attackT: 0,
            cooldownT: 0,
            flashT: 0,
            deathT: 0,
            dropT: 0,
            spawnT: 0,
            walking: false,
            tinted: false,
            target: null,
            myRange: 0,
            retargetT: 0,
            dropFrom: null,
            weaponRestPos: null,
            weaponRestRot: null,
            dieDir: 0,
            pendingMelee: 0,
            meleeTarget: null,
            limbA: 0,
            limbB: 0,
            limbC: 0,
            limbD: 0,
            knockVel: 0,
            aimPitch: 0,
            style: 0,
            styleColor: null,
            stunT: 0,
            hover: 0,
            lungeT: 0,
            lungeDmg: 0,
            lungeFrom: null,
            morphDef: null,
            morphT: 0,
            morphDur: 0
        },
        props: {
            Morphing: {
                get: function () {
                    return this.morphDef != null;
                }
            },
            MorphK: {
                get: function () {
                    return Math.max(0, Math.min(1, this.morphT / this.morphDur));
                }
            },
            MorphPulse: {
                get: function () {
                    return 0.5 + 0.5 * Math.sin(this.morphT * pc.math.lerp(8.0, 30.0, this.MorphK));
                }
            },
            Height: {
                get: function () {
                    return this.height;
                }
            },
            Chest: {
                get: function () {
                    return this.transform.position.$clone().add( new pc.Vec3( 0.0, this.height * 0.55 + this.hover, 0.0 ) );
                }
            },
            UsesStyle: {
                get: function () {
                    return this.style !== AttackStyle.None && this.weaponDef == null && UnityEngine.MonoBehaviour.op_Inequality(this.flow, null) && this.flow.Power != null;
                }
            }
        },
        ctors: {
            init: function () {
                this.homePos = new UnityEngine.Vector3();
                this.restHipNear = new UnityEngine.Quaternion();
                this.restHipFar = new UnityEngine.Quaternion();
                this.restShBack = new UnityEngine.Quaternion();
                this.restShFront = new UnityEngine.Quaternion();
                this.morphRest = new UnityEngine.Quaternion();
                this.dropFrom = new UnityEngine.Vector3();
                this.weaponRestPos = new UnityEngine.Vector3();
                this.weaponRestRot = new UnityEngine.Quaternion();
                this.styleColor = new UnityEngine.Color();
                this.lungeFrom = new UnityEngine.Vector3();
                this.dmgMul = 1.0;
                this.restHipNear = pc.Quat.IDENTITY.clone();
                this.restHipFar = pc.Quat.IDENTITY.clone();
                this.restShBack = pc.Quat.IDENTITY.clone();
                this.restShFront = pc.Quat.IDENTITY.clone();
                this.morphRest = pc.Quat.IDENTITY.clone();
                this.morphCd = 0.6;
                this.facing = 1.0;
                this.baseScale = 1.0;
                this.height = 2.4;
                this.speed = 2.4;
                this.attackT = 9.0;
                this.dropT = 9.0;
                this.spawnT = 9.0;
                this.myRange = 1.2;
                this.weaponRestRot = pc.Quat.IDENTITY.clone();
                this.dieDir = 1.0;
                this.styleColor = new pc.Color( 1, 1, 1, 1 );
                this.lungeT = 9.0;
                this.morphDur = 1.2;
            }
        },
        methods: {
            /*Unit.Awake start.*/
            Awake: function () {
                this.Init();
            },
            /*Unit.Awake end.*/

            /*Unit.Init start.*/
            Init: function () {
                if (UnityEngine.Component.op_Inequality(this.morph, null)) {
                    return;
                }
                var mg = new UnityEngine.GameObject.$ctor2("Morph");
                mg.transform.SetParent(this.rig, false);
                this.morph = mg.AddComponent(UnityEngine.SpriteRenderer);
                this.morph.enabled = false;
                this.parts = System.Array.init([this.head, this.extra, this.body, this.armBack, this.armFront, this.legNear, this.legFar, this.weapon, this.morph], UnityEngine.SpriteRenderer);
            },
            /*Unit.Init end.*/

            /*Unit.ShowFull start.*/
            ShowFull: function (s, h, p, hpY) {
                for (var i = 0; i < ((this.parts.length - 1) | 0); i = (i + 1) | 0) {
                    this.parts[i].enabled = false;
                }
                this.morph.enabled = true;
                var inv = 1.0 / this.baseScale;
                if (p != null && p.sprite != null) {
                    this.morph.sprite = p.sprite;
                    this.morph.flipX = p.flipX;
                    this.morph.flipY = p.flipY;
                    this.morph.sortingOrder = (this.orderBase + p.order) | 0;
                    this.morph.transform.localPosition = p.pos.$clone().clone().scale( inv );
                    this.morph.transform.localScale = p.scale.$clone().clone().scale( inv );
                    this.morphRest = p.rot.$clone();
                    h = hpY - 0.3;
                } else {
                    this.morph.sprite = s;
                    this.morph.flipX = false;
                    this.morph.flipY = false;
                    this.morph.sortingOrder = (this.orderBase + 5) | 0;
                    var b = s.bounds;
                    var k = h / b.halfExtents.$clone().scale( 2 ).y * inv;
                    this.morph.transform.localScale = new pc.Vec3( k, k, 1.0 );
                    this.morph.transform.localPosition = new pc.Vec3( -b.center.x * k, -b.min.y * k, 0.0 );
                    this.morphRest = pc.Quat.IDENTITY.clone();
                }
                this.morph.transform.localRotation = this.morphRest.$clone();
                this.height = h;
                this.hpRoot.localPosition = new pc.Vec3( 0.0, h + 0.3, 0.0 );
            },
            /*Unit.ShowFull end.*/

            /*Unit.HideFull start.*/
            HideFull: function () {
                this.morphed = false;
                this.morph.enabled = false;
                for (var i = 0; i < ((this.parts.length - 2) | 0); i = (i + 1) | 0) {
                    this.parts[i].enabled = true;
                }
            },
            /*Unit.HideFull end.*/

            /*Unit.BeginMorph start.*/
            BeginMorph: function (w, dur) {
                this.morphDef = w;
                this.morphT = 0.0;
                this.morphDur = UnityEngine.Mathf.Max(0.05, dur);
                this.morphed = true; // chặn tiêm / đưa vũ khí thêm lần nữa trong lúc biến hình
                this.weaponDef = null;
                this.weapon.enabled = false;
                this.dropT = 9.0;
                this.hpRoot.gameObject.SetActive(false);
            },
            /*Unit.BeginMorph end.*/

            /*Unit.TickMorph start.*/
            TickMorph: function (dt) {
                this.morphT += dt;
                var k = this.MorphK;
                if (k >= 1.0) {
                    var w = this.morphDef;
                    this.morphDef = null;
                    this.rig.localPosition = pc.Vec3.ZERO.clone();
                    this.SetTint(new pc.Color( 1, 1, 1, 1 ));
                    this.hpRoot.gameObject.SetActive(true);
                    this.Morph(w);
                    this.rig.localScale = new pc.Vec3( 0.0, 0.0, 1.0 ); // frame này chưa hiện quái, frame sau nảy lên từ spawnT
                    if (UnityEngine.MonoBehaviour.op_Inequality(this.flow, null)) {
                        this.flow.OnMorphDone(this, w);
                    }
                    return;
                }
                var rise = pc.math.smoothstep(0.0, 0.5, Math.max(0, Math.min(1, this.morphT / (this.morphDur * 0.4))));
                var shake = UnityEngine.Random.insideUnitCircle.$clone().scale( pc.math.lerp(0.015, 0.12, k * k) );
                this.rig.localPosition = this.rig.localPosition.$clone().add( new pc.Vec3( shake.x, rise + shake.y, 0.0 ) );
                var swell = 1.0 + 0.12 * k * k;
                this.rig.localScale = new pc.Vec3( this.rig.localScale.x * swell, this.rig.localScale.y * swell, 1.0 );
                var bright = pc.Color.lerp( this.morphDef.morphColor, new pc.Color( 1, 1, 1, 1 ), 0.3 );
                this.SetTint(pc.Color.lerp( new pc.Color( 1, 1, 1, 1 ), bright, this.MorphPulse * pc.math.lerp(0.35, 0.85, k) ));
            },
            /*Unit.TickMorph end.*/

            /*Unit.Morph start.*/
            Morph: function (w) {
                this.weaponDef = null;
                this.weapon.enabled = false;
                this.dropT = 9.0;
                if (w.morphRig != null && w.morphRig.valid) {
                    this.HideFull();
                    this.ApplyPose(w.morphRig); // thay sprite + dáng toàn bộ rig, tay chân vẫn anim như thường
                } else {
                    this.ShowFull(w.morphSprite, w.morphHeight, w.morphPose, w.morphHpY);
                }
                this.morphed = true;
                this.morphDmg = w.damage;
                this.morphCd = w.cooldown;
                this.maxHp = this.maxHp * w.morphHp;
                this.hp = this.maxHp;
                this.RefreshHp();
                this.SetStyle(w.morphStyle, w.morphStyleColor, 1.4);
                this.speed = this.speed * 1.1;
                this.spawnT = 0.0; // nảy scale như lúc xuất hiện
            },
            /*Unit.Morph end.*/

            /*Unit.SetStyle start.*/
            SetStyle: function (s, c, plainRange) {
                this.style = s;
                this.styleColor = c.$clone();
                this.myRange = s === AttackStyle.None ? plainRange : PowerFx.Range(s);
            },
            /*Unit.SetStyle end.*/

            /*Unit.Stun start.*/
            Stun: function (s) {
                if (!this.stationary) {
                    this.stunT = UnityEngine.Mathf.Max(this.stunT, s);
                }
            },
            /*Unit.Stun end.*/

            /*Unit.Pull start.*/
            Pull: function (x, step) {
                if (this.stationary) {
                    return;
                }
                var p = this.transform.position.$clone();
                p.x = Math.max(-8.5, Math.min(UnityEngine.Mathf.MoveTowards(p.x, x, step), 8.5));
                this.transform.position = p.$clone();
            },
            /*Unit.Pull end.*/

            /*Unit.TakeDot start.*/
            TakeDot: function (dmg, dirX) {
                if (!this.alive) {
                    return;
                }
                this.hp -= dmg;
                this.flashT = 0.08;
                this.RefreshHp();
                if (this.hp > 0.0) {
                    return;
                }
                this.flow.PlaySfx(this.flow.deathClip);
                this.Die(dirX);
            },
            /*Unit.TakeDot end.*/

            /*Unit.Setup start.*/
            Setup: function (d, teamId, pos) {
                this.team = teamId;
                this.facing = this.team === 0 ? 1.0 : -1.0;
                this.speed = d.speed;
                this.morphDef = null;
                this.Init();
                this.HideFull();
                // Runtime chỉ dùng pose đã nướng (dữ liệu thuần trong scene), không đọc prefab asset.
                if (d.full != null) {
                    this.baseScale = 1.0;
                    this.ShowFull(d.full, d.height, d.fullPose, d.fullHpY);
                } else if (d.pose != null && d.pose.valid) {
                    this.ApplyPose(d.pose);
                } else {
                    this.AutoLayout(d);
                }

                this.maxHp = d.hp;
                this.dmgMul = 1.0;
                this.hpFillRenderer.color = this.team === 0 ? new pc.Color( 0.3, 1.0, 0.35, 1 ) : new pc.Color( 1.0, 0.3, 0.25, 1 );
                this.weaponDef = null;
                this.weapon.enabled = false;
                this.SetStyle(d.style, d.styleColor, 1.2);
                this.transform.position = pos.$clone();
                this.homePos = pos.$clone();
                this.gameObject.SetActive(true);
                this.Revive();
                this.spawnT = 0.0;
            },
            /*Unit.Setup end.*/

            /*Unit.ApplyPose start.*/
            ApplyPose: function (p) {
                this.baseScale = p.rigScale;
                this.SetT(this.hipNear, p.hipNear);
                this.SetT(this.hipFar, p.hipFar);
                this.SetT(this.shoulderBack, p.shoulderBack);
                this.SetT(this.shoulderFront, p.shoulderFront);
                this.SetT(this.hand, p.hand);
                this.SetT(this.hpRoot, p.hpRoot);
                this.SetSR(this.head, p.head);
                this.SetSR(this.extra, p.extra);
                this.SetSR(this.body, p.body);
                this.SetSR(this.armBack, p.armBack);
                this.SetSR(this.armFront, p.armFront);
                this.SetSR(this.legNear, p.legNear);
                this.SetSR(this.legFar, p.legFar);
                this.weapon.sortingOrder = (this.orderBase + p.weaponOrder) | 0;
                this.height = this.hpRoot.localPosition.y - 0.3;
                this.StoreRest();
            },
            /*Unit.ApplyPose end.*/

            /*Unit.SetT start.*/
            SetT: function (dst, p) {
                if (p == null) {
                    return;
                }
                dst.localPosition = p.pos.$clone();
                dst.localRotation = p.rot.$clone();
                dst.localScale = p.scale.$clone();
            },
            /*Unit.SetT end.*/

            /*Unit.SetSR start.*/
            SetSR: function (dst, p) {
                if (p == null) {
                    return;
                }
                this.SetT(dst.transform, p);
                dst.sprite = p.sprite;
                dst.flipX = p.flipX;
                dst.flipY = p.flipY;
                dst.sortingOrder = (this.orderBase + p.order) | 0;
                dst.gameObject.SetActive(p.active);
            },
            /*Unit.SetSR end.*/

            /*Unit.StoreRest start.*/
            StoreRest: function () {
                this.restHipNear = this.hipNear.localRotation.$clone();
                this.restHipFar = this.hipFar.localRotation.$clone();
                this.restShBack = this.shoulderBack.localRotation.$clone();
                this.restShFront = this.shoulderFront.localRotation.$clone();
            },
            /*Unit.StoreRest end.*/

            /*Unit.AutoLayout start.*/
            AutoLayout: function (d) {
                this.height = d.height;
                this.head.sprite = d.head;
                this.extra.sprite = d.extra;
                this.body.sprite = d.body;
                this.armBack.sprite = d.arm;
                this.armFront.sprite = d.arm;
                this.legNear.sprite = d.legNear;
                this.legFar.sprite = d.legFar != null ? d.legFar : d.legNear;

                var lb = d.legNear.bounds;
                var fb = this.legFar.sprite.bounds;
                var bb = d.body.bounds;
                var ab = d.arm.bounds;
                var hb = d.head != null ? d.head.bounds : new pc.BoundingBox( pc.Vec3.ZERO.clone(), pc.Vec3.ZERO.clone().scale( 0.5 ) );
                var legH = lb.halfExtents.$clone().scale( 2 ).y;
                var bodyH = bb.halfExtents.$clone().scale( 2 ).y;
                var armH = ab.halfExtents.$clone().scale( 2 ).y;
                var hipY = legH * 0.95;

                this.hipNear.localPosition = new pc.Vec3( bb.halfExtents.$clone().scale( 2 ).x * 0.1, hipY, 0.0 );
                this.hipFar.localPosition = new pc.Vec3( -bb.halfExtents.$clone().scale( 2 ).x * 0.1, hipY, 0.0 );
                this.legNear.transform.localPosition = new pc.Vec3( -lb.center.x, -lb.max.y + legH * 0.05, 0.0 );
                this.legFar.transform.localPosition = new pc.Vec3( -fb.center.x, -fb.max.y + legH * 0.05, 0.0 );

                var bodyBottom = hipY - bodyH * 0.12;
                this.body.transform.localPosition = new pc.Vec3( -bb.center.x, bodyBottom - bb.min.y, 0.0 );
                var bodyTop = bodyBottom + bodyH;

                var sh = new pc.Vec3( 0.0, bodyTop - bodyH * 0.15, 0.0 );
                this.shoulderBack.localPosition = sh.$clone().add( new pc.Vec3( -bb.halfExtents.$clone().scale( 2 ).x * 0.08, 0.0, 0.0 ) );
                this.shoulderFront.localPosition = sh.$clone().add( new pc.Vec3( bb.halfExtents.$clone().scale( 2 ).x * 0.08, 0.0, 0.0 ) );
                this.armBack.transform.localPosition = new pc.Vec3( -ab.center.x, -ab.max.y + armH * 0.1, 0.0 );
                this.armFront.transform.localPosition = this.armBack.transform.localPosition.$clone();
                this.hand.localPosition = new pc.Vec3( 0.0, -armH * 0.8, 0.0 );

                var headBottom = bodyTop - hb.halfExtents.$clone().scale( 2 ).y * 0.1;
                this.head.transform.localPosition = new pc.Vec3( -hb.center.x, headBottom - hb.min.y, 0.0 );
                if (d.extra != null) {
                    var eb = d.extra.bounds;
                    this.extra.transform.localPosition = this.head.transform.localPosition.$clone().add( new pc.Vec3( hb.center.x - eb.center.x, hb.center.y - eb.center.y, 0.0 ) );
                }

                var total = headBottom + hb.halfExtents.$clone().scale( 2 ).y;
                this.baseScale = this.height / total;
                this.hpRoot.localPosition = new pc.Vec3( 0.0, this.height + 0.3, 0.0 );
                this.hipNear.localRotation = pc.Quat.IDENTITY.clone();
                this.hipFar.localRotation = pc.Quat.IDENTITY.clone();
                this.shoulderBack.localRotation = pc.Quat.IDENTITY.clone();
                this.shoulderFront.localRotation = pc.Quat.IDENTITY.clone();
                this.rig.localScale = new pc.Vec3( this.baseScale, this.baseScale, 1.0 );
                this.StoreRest();
            },
            /*Unit.AutoLayout end.*/

            /*Unit.Revive start.*/
            Revive: function () {
                this.alive = true;
                this.hp = this.maxHp;
                this.target = null;
                this.meleeTarget = null;
                this.pendingMelee = 0.0;
                this.knockVel = 0.0;
                this.stunT = 0.0;
                this.hover = 0.0;
                this.lungeT = 9.0;
                this.attackT = 9.0;
                this.cooldownT = 0.0;
                this.hpRoot.localPosition = new pc.Vec3( 0.0, this.height + 0.3, 0.0 );
                this.facing = this.team === 0 ? 1.0 : -1.0;
                this.transform.position = this.homePos.$clone();
                this.rig.localRotation = pc.Quat.IDENTITY.clone();
                this.rig.localPosition = pc.Vec3.ZERO.clone();
                this.hipNear.localRotation = this.restHipNear.$clone();
                this.hipFar.localRotation = this.restHipFar.$clone();
                this.shoulderBack.localRotation = this.restShBack.$clone();
                this.shoulderFront.localRotation = this.restShFront.$clone();
                this.hpRoot.gameObject.SetActive(true);
                this.flashT = 0.0;
                this.SetTint(new pc.Color( 1, 1, 1, 1 ));
                this.RefreshHp();
            },
            /*Unit.Revive end.*/

            /*Unit.RefreshHp start.*/
            RefreshHp: function () {
                var f = this.maxHp > 0.0 ? Math.max(0, Math.min(1, this.hp / this.maxHp)) : 0.0;
                this.hpFill.localScale = new pc.Vec3( 0.86 * f, 0.08, 1.0 );
            },
            /*Unit.RefreshHp end.*/

            /*Unit.GiveWeapon start.*/
            GiveWeapon: function (w, drop) {
                this.weaponDef = w;
                this.weapon.sprite = w.sprite;
                this.weapon.enabled = true;
                var wb = w.sprite.bounds;
                var wide = wb.halfExtents.$clone().scale( 2 ).x >= wb.halfExtents.$clone().scale( 2 ).y;
                var len = wide ? wb.halfExtents.$clone().scale( 2 ).x : wb.halfExtents.$clone().scale( 2 ).y;
                var s = w.length / len / this.baseScale * (this.team === 1 ? 1.3 : 1.0);
                this.weapon.transform.localScale = new pc.Vec3( s, s, 1.0 );
                this.weaponRestRot = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, -90.0 + w.angle );
                var axis = wide ? pc.Vec3.RIGHT.clone() : pc.Vec3.UP.clone();
                var local = (wb.center.$clone().scale( -1 ).add( axis.$clone().clone().scale( (len * w.grip) ) )).clone().scale( s );
                this.weaponRestPos = this.weaponRestRot.transformVector( local );
                this.weapon.transform.localRotation = this.weaponRestRot.$clone();
                this.weapon.transform.localPosition = this.weaponRestPos.$clone();
                this.myRange = w.ranged ? w.range * UnityEngine.Random.Range$1(0.7, 1.05) : 1.3;
                if (drop) {
                    this.dropT = 0.0;
                    this.dropFrom = this.hand.position.$clone().add( new pc.Vec3( 0.0, 8.0, 0.0 ) );
                } else {
                    this.dropT = 9.0;
                }
            },
            /*Unit.GiveWeapon end.*/

            /*Unit.Update start.*/
            Update: function () {
                var dt = UnityEngine.Time.deltaTime;
                this.t += dt;

                var sc = this.baseScale;
                if (this.spawnT < 0.3) {
                    this.spawnT += dt;
                    var k = Math.max(0, Math.min(1, this.spawnT / 0.3));
                    sc = this.baseScale * (k < 0.7 ? k / 0.7 * 1.15 : 1.15 - (k - 0.7) / 0.3 * 0.15);
                }
                this.rig.localScale = new pc.Vec3( sc * this.facing, sc, 1.0 );

                if (this.flashT > 0.0) {
                    this.flashT -= dt;
                    this.SetTint(pc.Color.lerp( new pc.Color( 1, 1, 1, 1 ), new pc.Color( 1.0, 0.25, 0.25, 1 ), Math.max(0, Math.min(1, this.flashT / 0.12)) ));
                } else if (this.tinted) {
                    this.SetTint(new pc.Color( 1, 1, 1, 1 ));
                }

                if (this.knockVel !== 0.0) {
                    var kp = this.transform.position.$clone();
                    kp.x = Math.max(-8.5, Math.min(kp.x + this.knockVel * dt, 8.5));
                    this.transform.position = kp.$clone();
                    this.knockVel = UnityEngine.Mathf.MoveTowards(this.knockVel, 0.0, 14.0 * dt);
                }

                if (!this.alive) {
                    this.UpdateDeath(dt);
                    return;
                }

                this.walking = false;
                if (this.stunT > 0.0) {
                    this.stunT -= dt;
                } else {
                    if (this.lungeT < Unit.LungeDur) {
                        this.TickLunge(dt);
                    } else {
                        if (UnityEngine.MonoBehaviour.op_Inequality(this.flow, null) && this.flow.battle) {
                            this.Think(dt);
                        }
                    }
                }
                this.Animate(dt);
                if (this.morphDef != null) {
                    this.TickMorph(dt);
                }
            },
            /*Unit.Update end.*/

            /*Unit.LateUpdate start.*/
            LateUpdate: function () {
                if (this.dropT < 0.5) {
                    this.dropT += UnityEngine.Time.deltaTime;
                    var e = Math.max(0, Math.min(1, this.dropT / 0.5));
                    e = e * e;
                    this.weapon.transform.localPosition = this.weaponRestPos.$clone();
                    this.weapon.transform.localRotation = this.weaponRestRot.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, (1.0 - e) * 720.0 ) );
                    var rest = this.weapon.transform.position.$clone();
                    this.weapon.transform.position = new pc.Vec3().lerp( this.dropFrom, rest, e );
                    if (this.dropT >= 0.5) {
                        this.weapon.transform.localPosition = this.weaponRestPos.$clone();
                        this.weapon.transform.localRotation = this.weaponRestRot.$clone();
                    }
                }
            },
            /*Unit.LateUpdate end.*/

            /*Unit.Think start.*/
            Think: function (dt) {
                this.retargetT -= dt;
                if (UnityEngine.MonoBehaviour.op_Equality(this.target, null) || !this.target.alive || this.retargetT <= 0.0) {
                    this.target = this.flow.FindEnemy(this);
                    this.retargetT = 0.5;
                }
                if (UnityEngine.MonoBehaviour.op_Equality(this.target, null)) {
                    return;
                }
                var dx = this.target.transform.position.x - this.transform.position.x;
                this.facing = dx >= 0.0 ? 1.0 : -1.0;
                var dist = Math.abs(dx);
                var range = this.stationary ? 99.0 : this.myRange + (this.target.team === 1 ? 0.5 : 0.2);
                this.cooldownT -= dt;
                if (dist > range) {
                    this.walking = true;
                    var p = this.transform.position.$clone();
                    p.x = Math.max(-8.5, Math.min(p.x + this.facing * this.speed * dt, 8.5));
                    this.transform.position = p.$clone();
                } else if (this.cooldownT <= 0.0) {
                    this.Attack();
                }
            },
            /*Unit.Think end.*/

            /*Unit.CastStyle start.*/
            CastStyle: function () {
                var cd = PowerFx.Cooldown(this.style);
                this.cooldownT = cd * UnityEngine.Random.Range$1(0.85, 1.15);
                this.attackT = 0.0;
                var dps = this.morphed ? this.morphDmg / this.morphCd : 20.0;
                var dmg = dps * cd * this.dmgMul * UnityEngine.Random.Range$1(0.7, 1.3);
                if (this.style === AttackStyle.Lunge) {
                    this.lungeT = 0.0;
                    this.lungeFrom = this.transform.position.$clone();
                    this.lungeDmg = dmg;
                    this.meleeTarget = this.target;
                    this.flow.PlaySfxGated(this.flow.punchClip);
                } else if (this.style === AttackStyle.Claw || this.style === AttackStyle.Zombie) {
                    this.pendingMelee = dmg;
                    this.meleeTarget = this.target;
                    this.flow.PlaySfxGated(this.flow.punchClip);
                } else {
                    this.flow.Power.Cast(this, this.target, this.style, dmg, this.styleColor);
                }
            },
            /*Unit.CastStyle end.*/

            /*Unit.TickLunge start.*/
            TickLunge: function (dt) {
                this.lungeT += dt;
                if (UnityEngine.MonoBehaviour.op_Equality(this.meleeTarget, null)) {
                    this.lungeT = 9.0;
                    return;
                }
                var tx = this.meleeTarget.transform.position.x;
                var side = tx >= this.lungeFrom.x ? 1.0 : -1.0;
                this.facing = side;
                // Miệng ở xa thân -> dừng cách mục tiêu một đoạn; không bao giờ lùi lại.
                var stop = side > 0.0 ? UnityEngine.Mathf.Max(this.lungeFrom.x, tx - 1.5) : UnityEngine.Mathf.Min(this.lungeFrom.x, tx + 1.5);
                var p = this.transform.position.$clone();
                p.x = Math.max(-8.5, Math.min(pc.math.lerp(this.lungeFrom.x, stop, Math.max(0, Math.min(1, this.lungeT / Unit.LungeDur))), 8.5));
                this.transform.position = p.$clone();
                if (this.lungeT < Unit.LungeDur) {
                    return;
                }
                this.lungeT = 9.0;
                if (!this.flow.battle || !this.meleeTarget.alive) {
                    return;
                }
                this.flow.Power.Bite(this, this.meleeTarget, this.styleColor, true);
                this.meleeTarget.TakeHit(this.lungeDmg, this.facing);
            },
            /*Unit.TickLunge end.*/

            /*Unit.StylePose start.*/
            StylePose: function (sw, front, back, tilt) {
                var idle = Math.sin(this.t * 3.0) * 4.0;
                // Tay vẩy luân phiên ra ngoài (không chụm vào giữa người).
                front.v = this.walking ? (sw > 0.0 ? sw * 0.8 : sw * 0.15) : 5.0 + idle;
                back.v = this.walking ? (sw < 0.0 ? sw * 0.8 : sw * 0.15) : -5.0 - idle;
                tilt.v = 0.0;
                if (this.style === AttackStyle.Lunge) {
                    // 4 chân: hai "tay" là chân trước, chỉ bước khi đi.
                    front.v = this.walking ? sw * 0.8 : 0.0;
                    back.v = this.walking ? -sw * 0.8 : 0.0;
                    if (this.lungeT < Unit.LungeDur) {
                        var k = Math.sin(this.lungeT / Unit.LungeDur * UnityEngine.Mathf.PI);
                        front.v = 50.0 * k;
                        back.v = 40.0 * k;
                        tilt.v = 14.0 * k;
                    } else if (this.attackT < 0.5) {
                        tilt.v = -10.0 * Math.sin(Math.max(0, Math.min(1, (this.attackT - Unit.LungeDur) / 0.18)) * UnityEngine.Mathf.PI);
                    }
                } else if (this.style === AttackStyle.Claw) {
                    if (this.attackT < 0.32) {
                        front.v = pc.math.lerp(150.0, -15.0, this.attackT / 0.2);
                        back.v = pc.math.lerp(110.0, 0.0, this.attackT / 0.32);
                        tilt.v = -8.0;
                    }
                } else if (this.style === AttackStyle.Zombie) {
                    // Zombie giơ hai tay về phía trước khi đuổi, bổ xuống khi đánh.
                    if (this.walking) {
                        front.v = 80.0 + sw * 0.3;
                        back.v = 72.0 - sw * 0.3;
                        tilt.v = -5.0;
                    }
                    if (this.attackT < 0.3) {
                        front.v = pc.math.lerp(130.0, 20.0, this.attackT / 0.2);
                        back.v = pc.math.lerp(120.0, 15.0, this.attackT / 0.25);
                        tilt.v = -12.0;
                    }
                } else if (this.style === AttackStyle.Grab || this.style === AttackStyle.GrabGold) {
                    if (this.attackT < 0.7) {
                        var k1 = Math.max(0, Math.min(1, this.attackT / 0.1)) * Math.max(0, Math.min(1, (0.7 - this.attackT) / 0.15));
                        front.v = 85.0 * k1;
                        back.v = 60.0 * k1;
                        tilt.v = -5.0 * k1;
                    }
                } else if (this.style === AttackStyle.Ignite) {
                    if (this.attackT < 0.35) {
                        var k2 = Math.sin(this.attackT / 0.35 * UnityEngine.Mathf.PI);
                        front.v = 95.0 * k2;
                        back.v = 75.0 * k2;
                        tilt.v = -10.0 * k2;
                    }
                } else if (this.attackT < 0.4) {
                    // Sét / tơ / thét: dang hai tay sang hai bên.
                    var k3 = Math.sin(this.attackT / 0.4 * UnityEngine.Mathf.PI);
                    front.v = 95.0 * k3;
                    back.v = -95.0 * k3;
                    tilt.v = 6.0 * k3;
                }
            },
            /*Unit.StylePose end.*/

            /*Unit.Attack start.*/
            Attack: function () {
                if (this.UsesStyle) {
                    this.CastStyle();
                    return;
                }
                this.cooldownT = (this.weaponDef != null ? this.weaponDef.cooldown : this.morphed ? this.morphCd : 0.7) * UnityEngine.Random.Range$1(0.85, 1.15);
                this.attackT = 0.0;
                var baseDmg = this.weaponDef != null ? this.weaponDef.damage : this.morphed ? this.morphDmg : (this.team === 1 ? 14.0 : 7.0);
                var dmg = baseDmg * this.dmgMul * UnityEngine.Random.Range$1(0.7, 1.3);
                if (this.weaponDef != null && this.weaponDef.ranged) {
                    var muzzle = this.MuzzlePos();
                    this.flow.FireBullet(this.target, muzzle, dmg, this.weaponDef);
                    this.flow.PlaySfxGated(this.weaponDef.sfx);
                } else {
                    this.pendingMelee = dmg;
                    this.meleeTarget = this.target;
                    this.flow.PlaySfxGated(this.weaponDef != null ? this.weaponDef.sfx : this.flow.punchClip);
                }
            },
            /*Unit.Attack end.*/

            /*Unit.MuzzlePos start.*/
            MuzzlePos: function () {
                var lb = this.weapon.sprite.bounds;
                var local = lb.halfExtents.$clone().scale( 2 ).x >= lb.halfExtents.$clone().scale( 2 ).y ? new pc.Vec3( lb.max.x, lb.center.y + lb.halfExtents.$clone().scale( 2 ).y * this.weaponDef.muzzleY, 0.0 ) : lb.center.$clone();
                var p = this.weapon.transform.TransformPoint$1(local);
                p.z = 0.0;
                return p.$clone();
            },
            /*Unit.MuzzlePos end.*/

            /*Unit.Animate start.*/
            Animate: function (dt) {
                this.attackT += dt;
                if (this.pendingMelee > 0.0 && this.attackT >= 0.12) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(this.meleeTarget, null) && this.meleeTarget.alive && Math.abs(this.meleeTarget.transform.position.x - this.transform.position.x) < this.myRange + 1.0) {
                        if (this.UsesStyle && this.style === AttackStyle.Claw) {
                            this.flow.Power.Claw(this, this.meleeTarget, this.styleColor);
                        } else {
                            if (this.UsesStyle && this.style === AttackStyle.Zombie) {
                                this.flow.Power.Bite(this, this.meleeTarget, this.styleColor, false);
                            }
                        }
                        this.meleeTarget.TakeHit(this.pendingMelee, this.facing);
                    }
                    this.pendingMelee = 0.0;
                }

                var bob = this.walking ? Math.abs(Math.sin(this.t * 12.0)) * 0.08 : Math.sin(this.t * 3.0) * 0.02;
                if (this.morph.enabled) {
                    // Nguyên khối: lắc khi đi, lao tới khi đánh.
                    var lunge = this.attackT < 0.25 ? Math.sin(this.attackT / 0.25 * UnityEngine.Mathf.PI) : 0.0;
                    this.rig.localPosition = new pc.Vec3( lunge * 0.35 * this.facing, bob, 0.0 );
                    var tilt = (this.walking ? Math.sin(this.t * 12.0) * 5.0 : 0.0) - lunge * 12.0;
                    this.morph.transform.localRotation = this.morphRest.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, tilt ) );
                    return;
                }
                this.rig.localPosition = new pc.Vec3( 0.0, bob, 0.0 );
                var sw = this.walking ? Math.sin(this.t * 12.0) * 28.0 : 0.0;
                // Góc anim cộng thêm vào dáng gốc của prefab.
                var legN = sw, legF = -sw;
                if (this.style !== AttackStyle.Lunge && this.hipNear.localPosition.x - this.hipFar.localPosition.x > 0.1) {
                    // Dáng chính diện, hai hông tách nhau: bước luân phiên từng chân ra ngoài, không bắt chéo.
                    legN = sw > 0.0 ? sw * 0.8 : sw * 0.12;
                    legF = sw < 0.0 ? sw * 0.8 : sw * 0.12;
                }
                this.hipNear.localRotation = this.restHipNear.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, legN ) );
                this.hipFar.localRotation = this.restHipFar.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, legF ) );
                this.shoulderBack.localRotation = this.restShBack.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.walking ? -sw * 0.8 : Math.sin(this.t * 3.0) * 4.0 ) );

                if (this.UsesStyle) {
                    var f = { }, b = { }, tilt1 = { };
                    this.StylePose(sw, f, b, tilt1);
                    var lift = 0.0;
                    if (this.style === AttackStyle.Screech) {
                        // Dơi bay: nhấc khỏi đất khi vào trận, chân thõng, tay vỗ nhẹ.
                        this.hover = UnityEngine.Mathf.MoveTowards(this.hover, this.flow.battle ? 0.6 + Math.sin(this.t * 4.0) * 0.12 : 0.0, 2.0 * dt);
                        this.hpRoot.localPosition = new pc.Vec3( 0.0, this.height + 0.3 + this.hover, 0.0 );
                        if (this.hover > 0.2) {
                            var dangle = Math.sin(this.t * 4.0) * 7.0;
                            this.hipNear.localRotation = this.restHipNear.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, dangle ) );
                            this.hipFar.localRotation = this.restHipFar.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, dangle * 0.6 ) );
                            if (this.attackT >= 0.4) {
                                f.v = 22.0 + Math.sin(this.t * 15.0) * 14.0;
                                b.v = -f.v;
                            }
                        }
                        lift = this.hover - bob;
                    }
                    if (this.lungeT < Unit.LungeDur) {
                        lift += Math.sin(this.lungeT / Unit.LungeDur * UnityEngine.Mathf.PI) * 0.9;
                    }
                    var fight = this.stunT > 0.0 ? UnityEngine.Random.insideUnitCircle.$clone().scale( 0.05 ) : pc.Vec2.ZERO.clone();
                    this.rig.localPosition = this.rig.localPosition.$clone().add( new pc.Vec3( fight.x, lift + fight.y, 0.0 ) );
                    this.rig.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, tilt1.v * this.facing );
                    this.shoulderFront.localRotation = this.restShFront.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, f.v ) );
                    this.shoulderBack.localRotation = this.restShBack.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, b.v ) );
                    return;
                }
                this.rig.localRotation = pc.Quat.IDENTITY.clone();
                if (this.stunT > 0.0) {
                    this.rig.localPosition = this.rig.localPosition.$clone().add( new pc.Vec3( UnityEngine.Random.Range$1(-0.05, 0.05), UnityEngine.Random.Range$1(0.0, 0.05), 0.0 ) );
                }

                var front;
                if (this.weaponDef != null && this.weaponDef.ranged) {
                    // Nghiêng tay theo mục tiêu (TOP đứng trên bục bắn chúc xuống -> tay chĩa xuống theo đạn).
                    var want = 0.0;
                    if (UnityEngine.MonoBehaviour.op_Inequality(this.flow, null) && this.flow.battle && UnityEngine.MonoBehaviour.op_Inequality(this.target, null) && this.target.alive) {
                        var d = this.target.Chest.$clone().sub( this.shoulderFront.position );
                        want = Math.max(-60.0, Math.min(Math.atan2(d.y, Math.abs(d.x)) * UnityEngine.Mathf.Rad2Deg, 45.0));
                    }
                    this.aimPitch = pc.math.lerp(this.aimPitch, want, Math.max(0, Math.min(1, dt * 10.0)));
                    front = 90.0 + this.aimPitch;
                    if (this.attackT < 0.15) {
                        front += 10.0 * (1.0 - this.attackT / 0.15);
                    }
                } else if (this.weaponDef != null) {
                    front = 40.0 + Math.sin(this.t * 3.0) * 4.0;
                    if (this.attackT < 0.3) {
                        front = pc.math.lerp(150.0, 10.0, this.attackT / 0.3);
                    }
                } else {
                    front = this.walking ? sw * 0.8 : 10.0 + Math.sin(this.t * 3.0) * 4.0;
                    if (this.attackT < 0.25) {
                        front = 90.0 * (1.0 - Math.abs(this.attackT / 0.125 - 1.0));
                    }
                }
                this.shoulderFront.localRotation = this.restShFront.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, front ) );
            },
            /*Unit.Animate end.*/

            /*Unit.Push start.*/
            Push: function (vel) {
                this.knockVel = vel;
            },
            /*Unit.Push end.*/

            /*Unit.TakeHit start.*/
            TakeHit: function (dmg, dirX) {
                if (!this.alive) {
                    return;
                }
                this.hp -= dmg;
                this.flashT = 0.12;
                var p = this.transform.position.$clone();
                p.x = Math.max(-8.5, Math.min(p.x + dirX * 0.08, 8.5));
                this.transform.position = p.$clone();
                this.RefreshHp();
                this.flow.PlaySfxGated(this.flow.hitClip);
                if (this.hp <= 0.0) {
                    this.flow.PlaySfx(this.flow.deathClip);
                    this.Die(dirX);
                }
            },
            /*Unit.TakeHit end.*/

            /*Unit.Die start.*/
            Die: function (dirX) {
                this.alive = false;
                this.deathT = 0.0;
                this.dieDir = dirX;
                this.hpRoot.gameObject.SetActive(false);
                this.limbA = UnityEngine.Random.Range$1(-120.0, 120.0);
                this.limbB = UnityEngine.Random.Range$1(-120.0, 120.0);
                this.limbC = UnityEngine.Random.Range$1(-90.0, 90.0);
                this.limbD = UnityEngine.Random.Range$1(-90.0, 90.0);
            },
            /*Unit.Die end.*/

            /*Unit.UpdateDeath start.*/
            UpdateDeath: function (dt) {
                if (this.deathT > 1.0) {
                    return;
                }
                this.deathT += dt;
                var k = Math.max(0, Math.min(1, this.deathT / 0.45));
                this.rig.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, -85.0 * this.dieDir * k );
                this.rig.localPosition = new pc.Vec3( this.dieDir * 0.6 * k, Math.sin(k * UnityEngine.Mathf.PI) * 0.6, 0.0 );
                this.shoulderBack.localRotation = this.restShBack.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.limbA * k ) );
                this.shoulderFront.localRotation = this.restShFront.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.limbB * k ) );
                this.hipNear.localRotation = this.restHipNear.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.limbC * k ) );
                this.hipFar.localRotation = this.restHipFar.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.limbD * k ) );
            },
            /*Unit.UpdateDeath end.*/

            /*Unit.SetTint start.*/
            SetTint: function (c) {
                this.tinted = !pc.Color.equals( c, new pc.Color( 1, 1, 1, 1 ) );
                for (var i = 0; i < this.parts.length; i = (i + 1) | 0) {
                    if (UnityEngine.Component.op_Inequality(this.parts[i], null)) {
                        this.parts[i].color = c.$clone();
                    }
                }
            },
            /*Unit.SetTint end.*/


        }
    });
    /*Unit end.*/

    /*UnitDef start.*/
    Bridge.define("UnitDef", {
        fields: {
            name: null,
            template: null,
            pose: null,
            icon: null,
            head: null,
            extra: null,
            body: null,
            arm: null,
            legNear: null,
            legFar: null,
            full: null,
            fullPose: null,
            fullHpY: 0,
            height: 0,
            hp: 0,
            speed: 0,
            style: 0,
            styleColor: null
        },
        ctors: {
            init: function () {
                this.styleColor = new UnityEngine.Color();
                this.height = 2.4;
                this.hp = 180.0;
                this.speed = 2.4;
                this.styleColor = new pc.Color( 1, 1, 1, 1 );
            }
        }
    });
    /*UnitDef end.*/

    /*UnitPose start.*/
    Bridge.define("UnitPose", {
        fields: {
            valid: false,
            rigScale: 0,
            hipNear: null,
            hipFar: null,
            shoulderBack: null,
            shoulderFront: null,
            hand: null,
            hpRoot: null,
            head: null,
            extra: null,
            body: null,
            armBack: null,
            armFront: null,
            legNear: null,
            legFar: null,
            weaponOrder: 0
        },
        ctors: {
            init: function () {
                this.rigScale = 1.0;
            }
        }
    });
    /*UnitPose end.*/

    /*WeaponDef start.*/
    Bridge.define("WeaponDef", {
        fields: {
            name: null,
            sprite: null,
            ranged: false,
            damage: 0,
            cooldown: 0,
            range: 0,
            length: 0,
            angle: 0,
            grip: 0,
            muzzleY: 0,
            bulletSpeed: 0,
            bulletColor: null,
            bulletSize: 0,
            isNew: false,
            sfx: null,
            icon: null,
            morphSprite: null,
            morphHeight: 0,
            morphRig: null,
            morphPose: null,
            morphHpY: 0,
            morphHp: 0,
            morphColor: null,
            morphStyle: 0,
            morphStyleColor: null
        },
        ctors: {
            init: function () {
                this.bulletColor = new UnityEngine.Color();
                this.morphColor = new UnityEngine.Color();
                this.morphStyleColor = new UnityEngine.Color();
                this.ranged = true;
                this.damage = 10.0;
                this.cooldown = 0.5;
                this.range = 6.0;
                this.length = 1.0;
                this.angle = 0.0;
                this.grip = 0.0;
                this.muzzleY = 0.32;
                this.bulletSpeed = 16.0;
                this.bulletColor = new pc.Color( 1, 1, 0, 1 );
                this.bulletSize = 0.12;
                this.morphHeight = 3.2;
                this.morphHp = 2.0;
                this.morphColor = new pc.Color( 1, 1, 1, 1 );
                this.morphStyleColor = new pc.Color( 1, 1, 1, 1 );
            }
        }
    });
    /*WeaponDef end.*/

    /*WeatherFx start.*/
    Bridge.define("WeatherFx", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            cam: null,
            flakes: null,
            flash: null,
            thunder: null,
            fallSpeed: 0,
            flashMin: 0,
            flashMax: 0,
            speed: null,
            sway: null,
            flashT: 0,
            nextFlash: 0
        },
        ctors: {
            init: function () {
                this.fallSpeed = 1.1;
                this.flashMin = 6.0;
                this.flashMax = 12.0;
                this.flashT = 9.0;
            }
        },
        methods: {
            /*WeatherFx.Start start.*/
            Start: function () {
                this.speed = System.Array.init(this.flakes.length, 0, System.Single);
                this.sway = System.Array.init(this.flakes.length, 0, System.Single);
                var h = this.cam.orthographicSize;
                var w = h * this.cam.aspect;
                var c = this.cam.transform.position.$clone();
                for (var i = 0; i < this.flakes.length; i = (i + 1) | 0) {
                    this.speed[i] = this.fallSpeed * UnityEngine.Random.Range$1(0.6, 1.4);
                    this.sway[i] = UnityEngine.Random.Range$1(0.0, 6.28);
                    this.flakes[i].transform.position = new pc.Vec3( c.x + UnityEngine.Random.Range$1(-w, w), c.y + UnityEngine.Random.Range$1(-h, h), 0.0 );
                }
                this.nextFlash = UnityEngine.Random.Range$1(3.0, this.flashMax);
                if (UnityEngine.Component.op_Inequality(this.flash, null)) {
                    this.flash.enabled = false;
                }
            },
            /*WeatherFx.Start end.*/

            /*WeatherFx.Update start.*/
            Update: function () {
                var dt = UnityEngine.Time.deltaTime;
                var h = this.cam.orthographicSize;
                var w = h * this.cam.aspect;
                var c = this.cam.transform.position.$clone();
                for (var i = 0; i < this.flakes.length; i = (i + 1) | 0) {
                    var tr = this.flakes[i].transform;
                    var p = tr.position.$clone();
                    this.sway[i] += dt * 1.5;
                    p.y -= this.speed[i] * dt;
                    p.x += Math.sin(this.sway[i]) * 0.3 * dt;
                    if (p.y < c.y - h - 0.2) {
                        p.y = c.y + h + 0.2;
                        p.x = c.x + UnityEngine.Random.Range$1(-w, w);
                    }
                    if (p.x < c.x - w - 0.3) {
                        p.x = c.x + w;
                    } else {
                        if (p.x > c.x + w + 0.3) {
                            p.x = c.x - w;
                        }
                    }
                    tr.position = p.$clone();
                }

                if (UnityEngine.Component.op_Equality(this.flash, null)) {
                    return;
                }
                this.nextFlash -= dt;
                if (this.nextFlash <= 0.0) {
                    this.nextFlash = UnityEngine.Random.Range$1(this.flashMin, this.flashMax);
                    this.flashT = 0.0;
                    if (UnityEngine.Component.op_Inequality(this.thunder, null) && this.thunder.clip != null) {
                        this.thunder.Play();
                    }
                }
                if (this.flashT < 0.5) {
                    this.flashT += dt;
                    // 2 nháy nhanh rồi tắt dần
                    var a = this.flashT < 0.08 ? 0.45 : this.flashT < 0.14 ? 0.05 : this.flashT < 0.22 ? 0.35 : 0.35 * (1.0 - (this.flashT - 0.22) / 0.28);
                    if (a < 0.0) {
                        a = 0.0;
                    }
                    this.flash.enabled = a > 0.0;
                    this.flash.transform.position = new pc.Vec3( c.x, c.y, 0.0 );
                    this.flash.transform.localScale = new pc.Vec3( w * 2.4, h * 2.4, 1.0 );
                    var col = this.flash.color.$clone();
                    col.a = a;
                    this.flash.color = col.$clone();
                } else if (this.flash.enabled) {
                    this.flash.enabled = false;
                }
            },
            /*WeatherFx.Update end.*/


        }
    });
    /*WeatherFx end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["UnityEngine","System","System.Collections","System.Collections.Generic","UnityEngine.UI"];

    /*Bullet start.*/
    $m("Bullet", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Fire","t":8,"pi":[{"n":"tgt","pt":Unit,"ps":0},{"n":"from","pt":$n[0].Vector3,"ps":1},{"n":"d","pt":$n[1].Single,"ps":2},{"n":"w","pt":WeaponDef,"ps":3}],"sn":"Fire","rt":$n[1].Void,"p":[Unit,$n[0].Vector3,$n[1].Single,WeaponDef]},{"a":1,"n":"Orient","t":8,"sn":"Orient","rt":$n[1].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":1,"n":"dir","t":4,"rt":$n[0].Vector3,"sn":"dir"},{"a":1,"n":"dmg","t":4,"rt":$n[1].Single,"sn":"dmg","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"life","t":4,"rt":$n[1].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"speed","t":4,"rt":$n[1].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"sr","t":4,"rt":$n[0].SpriteRenderer,"sn":"sr"},{"a":1,"n":"target","t":4,"rt":Unit,"sn":"target"}]}; }, $n);
    /*Bullet end.*/

    /*UnitDef start.*/
    $m("UnitDef", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"arm","t":4,"rt":$n[0].Sprite,"sn":"arm"},{"a":2,"n":"body","t":4,"rt":$n[0].Sprite,"sn":"body"},{"a":2,"n":"extra","t":4,"rt":$n[0].Sprite,"sn":"extra"},{"a":2,"n":"full","t":4,"rt":$n[0].Sprite,"sn":"full"},{"a":2,"n":"fullHpY","t":4,"rt":$n[1].Single,"sn":"fullHpY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"fullPose","t":4,"rt":PartPose,"sn":"fullPose"},{"a":2,"n":"head","t":4,"rt":$n[0].Sprite,"sn":"head"},{"a":2,"n":"height","t":4,"rt":$n[1].Single,"sn":"height","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hp","t":4,"rt":$n[1].Single,"sn":"hp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"icon","t":4,"rt":$n[0].Sprite,"sn":"icon"},{"a":2,"n":"legFar","t":4,"rt":$n[0].Sprite,"sn":"legFar"},{"a":2,"n":"legNear","t":4,"rt":$n[0].Sprite,"sn":"legNear"},{"a":2,"n":"name","t":4,"rt":$n[1].String,"sn":"name"},{"a":2,"n":"pose","t":4,"rt":UnitPose,"sn":"pose"},{"a":2,"n":"speed","t":4,"rt":$n[1].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"style","t":4,"rt":AttackStyle,"sn":"style","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}},{"a":2,"n":"styleColor","t":4,"rt":$n[0].Color,"sn":"styleColor"},{"a":2,"n":"template","t":4,"rt":Unit,"sn":"template"}]}; }, $n);
    /*UnitDef end.*/

    /*PartPose start.*/
    $m("PartPose", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"active","t":4,"rt":$n[1].Boolean,"sn":"active","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"flipX","t":4,"rt":$n[1].Boolean,"sn":"flipX","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"flipY","t":4,"rt":$n[1].Boolean,"sn":"flipY","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"order","t":4,"rt":$n[1].Int32,"sn":"order","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"pos","t":4,"rt":$n[0].Vector3,"sn":"pos"},{"a":2,"n":"rot","t":4,"rt":$n[0].Quaternion,"sn":"rot"},{"a":2,"n":"scale","t":4,"rt":$n[0].Vector3,"sn":"scale"},{"a":2,"n":"sprite","t":4,"rt":$n[0].Sprite,"sn":"sprite"}]}; }, $n);
    /*PartPose end.*/

    /*UnitPose start.*/
    $m("UnitPose", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"armBack","t":4,"rt":PartPose,"sn":"armBack"},{"a":2,"n":"armFront","t":4,"rt":PartPose,"sn":"armFront"},{"a":2,"n":"body","t":4,"rt":PartPose,"sn":"body"},{"a":2,"n":"extra","t":4,"rt":PartPose,"sn":"extra"},{"a":2,"n":"hand","t":4,"rt":PartPose,"sn":"hand"},{"a":2,"n":"head","t":4,"rt":PartPose,"sn":"head"},{"a":2,"n":"hipFar","t":4,"rt":PartPose,"sn":"hipFar"},{"a":2,"n":"hipNear","t":4,"rt":PartPose,"sn":"hipNear"},{"a":2,"n":"hpRoot","t":4,"rt":PartPose,"sn":"hpRoot"},{"a":2,"n":"legFar","t":4,"rt":PartPose,"sn":"legFar"},{"a":2,"n":"legNear","t":4,"rt":PartPose,"sn":"legNear"},{"a":2,"n":"rigScale","t":4,"rt":$n[1].Single,"sn":"rigScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"shoulderBack","t":4,"rt":PartPose,"sn":"shoulderBack"},{"a":2,"n":"shoulderFront","t":4,"rt":PartPose,"sn":"shoulderFront"},{"a":2,"n":"valid","t":4,"rt":$n[1].Boolean,"sn":"valid","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"weaponOrder","t":4,"rt":$n[1].Int32,"sn":"weaponOrder","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*UnitPose end.*/

    /*WeaponDef start.*/
    $m("WeaponDef", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"angle","t":4,"rt":$n[1].Single,"sn":"angle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bulletColor","t":4,"rt":$n[0].Color,"sn":"bulletColor"},{"a":2,"n":"bulletSize","t":4,"rt":$n[1].Single,"sn":"bulletSize","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bulletSpeed","t":4,"rt":$n[1].Single,"sn":"bulletSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"cooldown","t":4,"rt":$n[1].Single,"sn":"cooldown","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"damage","t":4,"rt":$n[1].Single,"sn":"damage","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"grip","t":4,"rt":$n[1].Single,"sn":"grip","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"icon","t":4,"rt":$n[0].Sprite,"sn":"icon"},{"a":2,"n":"isNew","t":4,"rt":$n[1].Boolean,"sn":"isNew","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"length","t":4,"rt":$n[1].Single,"sn":"length","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"morphColor","t":4,"rt":$n[0].Color,"sn":"morphColor"},{"a":2,"n":"morphHeight","t":4,"rt":$n[1].Single,"sn":"morphHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"morphHp","t":4,"rt":$n[1].Single,"sn":"morphHp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"morphHpY","t":4,"rt":$n[1].Single,"sn":"morphHpY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"morphPose","t":4,"rt":PartPose,"sn":"morphPose"},{"a":2,"n":"morphRig","t":4,"rt":UnitPose,"sn":"morphRig"},{"a":2,"n":"morphSprite","t":4,"rt":$n[0].Sprite,"sn":"morphSprite"},{"a":2,"n":"morphStyle","t":4,"rt":AttackStyle,"sn":"morphStyle","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}},{"a":2,"n":"morphStyleColor","t":4,"rt":$n[0].Color,"sn":"morphStyleColor"},{"a":2,"n":"muzzleY","t":4,"rt":$n[1].Single,"sn":"muzzleY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"name","t":4,"rt":$n[1].String,"sn":"name"},{"a":2,"n":"range","t":4,"rt":$n[1].Single,"sn":"range","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"ranged","t":4,"rt":$n[1].Boolean,"sn":"ranged","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"sfx","t":4,"rt":$n[0].AudioClip,"sn":"sfx"},{"a":2,"n":"sprite","t":4,"rt":$n[0].Sprite,"sn":"sprite"}]}; }, $n);
    /*WeaponDef end.*/

    /*GameFlow start.*/
    $m("GameFlow", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AnyMorphing","t":8,"sn":"AnyMorphing","rt":$n[1].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"ApplyLayout","t":8,"pi":[{"n":"sw","pt":$n[1].Int32,"ps":0},{"n":"sh","pt":$n[1].Int32,"ps":1}],"sn":"ApplyLayout","rt":$n[1].Void,"p":[$n[1].Int32,$n[1].Int32]},{"a":1,"n":"CountAlive","t":8,"pi":[{"n":"team","pt":$n[1].Int32,"ps":0}],"sn":"CountAlive","rt":$n[1].Int32,"p":[$n[1].Int32],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"CountNeutral","t":8,"pi":[{"n":"armedOnly","pt":$n[1].Boolean,"ps":0}],"sn":"CountNeutral","rt":$n[1].Int32,"p":[$n[1].Boolean],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"EndGame","t":8,"sn":"EndGame","rt":$n[1].Void},{"a":1,"n":"ExplodeBarrel","t":8,"sn":"ExplodeBarrel","rt":$n[1].Void},{"a":2,"n":"FindEnemy","t":8,"pi":[{"n":"me","pt":Unit,"ps":0}],"sn":"FindEnemy","rt":Unit,"p":[Unit]},{"a":2,"n":"FireBullet","t":8,"pi":[{"n":"target","pt":Unit,"ps":0},{"n":"from","pt":$n[0].Vector3,"ps":1},{"n":"dmg","pt":$n[1].Single,"ps":2},{"n":"w","pt":WeaponDef,"ps":3}],"sn":"FireBullet","rt":$n[1].Void,"p":[Unit,$n[0].Vector3,$n[1].Single,WeaponDef]},{"a":1,"n":"FirstUnarmed","t":8,"sn":"FirstUnarmed","rt":Unit},{"a":1,"n":"HandleInput","t":8,"sn":"HandleInput","rt":$n[1].Void},{"a":1,"n":"HpFrac","t":8,"pi":[{"n":"team","pt":$n[1].Int32,"ps":0}],"sn":"HpFrac","rt":$n[1].Single,"p":[$n[1].Int32],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[1].Void},{"a":1,"n":"Layout","t":8,"sn":"Layout","rt":$n[1].Void},{"a":1,"n":"NeutralAt","t":8,"pi":[{"n":"w","pt":$n[0].Vector3,"ps":0}],"sn":"NeutralAt","rt":Unit,"p":[$n[0].Vector3]},{"a":1,"n":"OnFightButton","t":8,"sn":"OnFightButton","rt":$n[1].Void},{"a":2,"n":"OnMorphDone","t":8,"pi":[{"n":"u","pt":Unit,"ps":0},{"n":"wd","pt":WeaponDef,"ps":1}],"sn":"OnMorphDone","rt":$n[1].Void,"p":[Unit,WeaponDef]},{"a":1,"n":"OtherIndex","t":8,"pi":[{"n":"hinted","pt":$n[1].Int32,"ps":0},{"n":"picked","pt":$n[1].Int32,"ps":1},{"n":"count","pt":$n[1].Int32,"ps":2},{"n":"step","pt":$n[1].Int32,"ps":3}],"sn":"OtherIndex","rt":$n[1].Int32,"p":[$n[1].Int32,$n[1].Int32,$n[1].Int32,$n[1].Int32],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"PickUnit","t":8,"pi":[{"n":"side","pt":$n[1].Int32,"ps":0},{"n":"i","pt":$n[1].Int32,"ps":1}],"sn":"PickUnit","rt":$n[1].Void,"p":[$n[1].Int32,$n[1].Int32]},{"a":1,"n":"PickWeapon","t":8,"pi":[{"n":"i","pt":$n[1].Int32,"ps":0}],"sn":"PickWeapon","rt":$n[1].Void,"p":[$n[1].Int32]},{"a":1,"n":"PlaceZone","t":8,"pi":[{"n":"sr","pt":$n[0].SpriteRenderer,"ps":0},{"n":"r","pt":$n[0].Rect,"ps":1}],"sn":"PlaceZone","rt":$n[1].Void,"p":[$n[0].SpriteRenderer,$n[0].Rect]},{"a":2,"n":"PlayPower","t":8,"pi":[{"n":"i","pt":$n[1].Int32,"ps":0}],"sn":"PlayPower","rt":$n[1].Void,"p":[$n[1].Int32]},{"a":2,"n":"PlaySfx","t":8,"pi":[{"n":"c","pt":$n[0].AudioClip,"ps":0}],"sn":"PlaySfx","rt":$n[1].Void,"p":[$n[0].AudioClip]},{"a":2,"n":"PlaySfxGated","t":8,"pi":[{"n":"c","pt":$n[0].AudioClip,"ps":0}],"sn":"PlaySfxGated","rt":$n[1].Void,"p":[$n[0].AudioClip]},{"a":1,"n":"PointerOverUI","t":8,"sn":"PointerOverUI","rt":$n[1].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Puff","t":8,"pi":[{"n":"p","pt":$n[0].Vector3,"ps":0},{"n":"c","pt":$n[0].Color,"ps":1}],"sn":"Puff","rt":$n[1].Void,"p":[$n[0].Vector3,$n[0].Color]},{"a":1,"n":"ReadyToFight","t":8,"sn":"ReadyToFight","rt":$n[1].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"RefreshSelection","t":8,"sn":"RefreshSelection","rt":$n[1].Void},{"a":1,"n":"ResolveBattle","t":8,"pi":[{"n":"a","pt":$n[1].Int32,"ps":0},{"n":"b","pt":$n[1].Int32,"ps":1}],"sn":"ResolveBattle","rt":$n[2].IEnumerator,"p":[$n[1].Int32,$n[1].Int32]},{"a":1,"n":"SetPanels","t":8,"pi":[{"n":"inset","pt":$n[1].Single,"ps":0},{"n":"y","pt":$n[1].Single,"ps":1}],"sn":"SetPanels","rt":$n[1].Void,"p":[$n[1].Single,$n[1].Single]},{"a":1,"n":"SetZoneAlpha","t":8,"pi":[{"n":"sr","pt":$n[0].SpriteRenderer,"ps":0},{"n":"a","pt":$n[1].Single,"ps":1}],"sn":"SetZoneAlpha","rt":$n[1].Void,"p":[$n[0].SpriteRenderer,$n[1].Single]},{"a":1,"n":"SideEnabled","t":8,"pi":[{"n":"side","pt":$n[1].Int32,"ps":0}],"sn":"SideEnabled","rt":$n[1].Boolean,"p":[$n[1].Int32],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Spawn","t":8,"pi":[{"n":"x","pt":$n[1].Single,"ps":0}],"sn":"Spawn","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"a":1,"n":"StartFight","t":8,"sn":"StartFight","rt":$n[1].Void},{"a":1,"n":"StartMorph","t":8,"pi":[{"n":"u","pt":Unit,"ps":0},{"n":"wd","pt":WeaponDef,"ps":1}],"sn":"StartMorph","rt":$n[1].Void,"p":[Unit,WeaponDef]},{"a":1,"n":"TickBattle","t":8,"sn":"TickBattle","rt":$n[1].Void},{"a":1,"n":"UIEdge","t":8,"pi":[{"n":"t","pt":$n[0].Transform,"ps":0}],"sn":"UIEdge","rt":$n[0].Vector2,"p":[$n[0].Transform]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":1,"n":"UpdateFx","t":8,"sn":"UpdateFx","rt":$n[1].Void},{"a":1,"n":"UpdateHint","t":8,"sn":"UpdateHint","rt":$n[1].Void},{"a":1,"n":"WeaponEnabled","t":8,"sn":"WeaponEnabled","rt":$n[1].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"ZoneScreen","t":8,"pi":[{"n":"z","pt":$n[0].Rect,"ps":0}],"sn":"ZoneScreen","rt":$n[0].Vector2,"p":[$n[0].Rect]},{"a":2,"n":"Power","t":16,"rt":PowerFx,"g":{"a":2,"n":"get_Power","t":8,"rt":PowerFx,"fg":"Power"},"fn":"Power"},{"a":2,"n":"Units","t":16,"rt":$n[3].List$1(Unit),"g":{"a":2,"n":"get_Units","t":8,"rt":$n[3].List$1(Unit),"fg":"Units"},"fn":"Units"},{"a":1,"n":"HintFight","is":true,"t":4,"rt":$n[1].Int32,"sn":"HintFight","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"HintHostileBtn","is":true,"t":4,"rt":$n[1].Int32,"sn":"HintHostileBtn","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"HintNeutralBtn","is":true,"t":4,"rt":$n[1].Int32,"sn":"HintNeutralBtn","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"HintUnit","is":true,"t":4,"rt":$n[1].Int32,"sn":"HintUnit","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"HintWeaponBtn","is":true,"t":4,"rt":$n[1].Int32,"sn":"HintWeaponBtn","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"HintZoneH","is":true,"t":4,"rt":$n[1].Int32,"sn":"HintZoneH","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"HintZoneN","is":true,"t":4,"rt":$n[1].Int32,"sn":"HintZoneN","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"all","t":4,"rt":$n[3].List$1(Unit),"sn":"all","ro":true},{"at":[new UnityEngine.HeaderAttribute("Luna Playground (m\u1ee5c m\u1eb7c \u0111\u1ecbnh)"),new UnityEngine.LunaPlaygroundFieldAttribute("Time End", 0, null, false, null)],"a":2,"n":"autoStoreTime","t":4,"rt":$n[1].Single,"sn":"autoStoreTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Explosive barrel")],"a":2,"n":"barrel","t":4,"rt":$n[0].SpriteRenderer,"sn":"barrel"},{"a":2,"n":"barrelDamage","t":4,"rt":$n[1].Single,"sn":"barrelDamage","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"barrelExploded","t":4,"rt":$n[1].Boolean,"sn":"barrelExploded","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"barrelRadius","t":4,"rt":$n[1].Single,"sn":"barrelRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"barrelTrigger","t":4,"rt":$n[1].Single,"sn":"barrelTrigger","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"battle","t":4,"rt":$n[1].Boolean,"sn":"battle","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"battleT","t":4,"rt":$n[1].Single,"sn":"battleT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"battleTimeout","t":4,"rt":$n[1].Single,"sn":"battleTimeout","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bg","t":4,"rt":$n[0].Transform,"sn":"bg"},{"a":2,"n":"bgFloorFromCenter","t":4,"rt":$n[1].Single,"sn":"bgFloorFromCenter","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bgHalfWidth","t":4,"rt":$n[1].Single,"sn":"bgHalfWidth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bgHeightAboveFloor","t":4,"rt":$n[1].Single,"sn":"bgHeightAboveFloor","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Background Index", 7, null, false, null)],"a":2,"n":"bgIndex","t":4,"rt":$n[1].Int32,"sn":"bgIndex","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"bgOptions","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"bgOptions"},{"a":2,"n":"bgm","t":4,"rt":$n[0].AudioSource,"sn":"bgm"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BGM", 1, null)],"a":2,"n":"bgmClip","t":4,"rt":$n[0].AudioClip,"sn":"bgmClip"},{"a":2,"n":"bullets","t":4,"rt":System.Array.type(Bullet),"sn":"bullets"},{"at":[new UnityEngine.HeaderAttribute("Scene")],"a":2,"n":"cam","t":4,"rt":$n[0].Camera,"sn":"cam"},{"a":1,"n":"camBase","t":4,"rt":$n[0].Vector3,"sn":"camBase"},{"at":[new UnityEngine.HeaderAttribute("UI")],"a":2,"n":"canvasRect","t":4,"rt":$n[0].RectTransform,"sn":"canvasRect"},{"a":2,"n":"clickClip","t":4,"rt":$n[0].AudioClip,"sn":"clickClip"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("CTA End 1", 3, null, false, null)],"a":2,"n":"ctaEnd1","t":4,"rt":$n[1].Boolean,"sn":"ctaEnd1","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("CTA To Fight 1", 2, null, false, null)],"a":2,"n":"ctaFight1","t":4,"rt":$n[1].Boolean,"sn":"ctaFight1","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("CTA To Fight 2", 4, null, false, null)],"a":2,"n":"ctaFight2","t":4,"rt":$n[1].Boolean,"sn":"ctaFight2","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("CTA Choose Weapon", 5, null, false, null)],"a":2,"n":"ctaWeapon","t":4,"rt":$n[1].Boolean,"sn":"ctaWeapon","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"deathClip","t":4,"rt":$n[0].AudioClip,"sn":"deathClip"},{"a":2,"n":"dropClip","t":4,"rt":$n[0].AudioClip,"sn":"dropClip"},{"a":2,"n":"endCard","t":4,"rt":$n[0].GameObject,"sn":"endCard"},{"a":1,"n":"endDelayT","t":4,"rt":$n[1].Single,"sn":"endDelayT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ended","t":4,"rt":$n[1].Boolean,"sn":"ended","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"explodeClip","t":4,"rt":$n[0].AudioClip,"sn":"explodeClip"},{"a":2,"n":"fightClip","t":4,"rt":$n[0].AudioClip,"sn":"fightClip"},{"a":1,"n":"fxCol1","t":4,"rt":$n[0].Color,"sn":"fxCol1"},{"a":1,"n":"fxCol2","t":4,"rt":$n[0].Color,"sn":"fxCol2"},{"a":2,"n":"fxDot","t":4,"rt":$n[0].Sprite,"sn":"fxDot"},{"a":2,"n":"fxGlow","t":4,"rt":$n[0].Sprite,"sn":"fxGlow"},{"a":2,"n":"fxInner","t":4,"rt":$n[0].SpriteRenderer,"sn":"fxInner"},{"a":2,"n":"fxOuter","t":4,"rt":$n[0].SpriteRenderer,"sn":"fxOuter"},{"a":2,"n":"fxRing","t":4,"rt":$n[0].Sprite,"sn":"fxRing"},{"a":1,"n":"fxT","t":4,"rt":$n[1].Single,"sn":"fxT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"groundY","t":4,"rt":$n[1].Single,"sn":"groundY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hand","t":4,"rt":$n[0].RectTransform,"sn":"hand"},{"a":1,"n":"hintDir","t":4,"rt":$n[1].Int32,"sn":"hintDir","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"hintDone","t":4,"rt":$n[1].Array.type(System.Boolean),"sn":"hintDone","ro":true},{"a":1,"n":"hintN","t":4,"rt":$n[1].Int32,"sn":"hintN","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"hintNeutral","t":4,"rt":$n[1].Int32,"sn":"hintNeutral","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"hintW","t":4,"rt":$n[1].Int32,"sn":"hintW","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"hintWeapon","t":4,"rt":$n[1].Int32,"sn":"hintWeapon","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"hitClip","t":4,"rt":$n[0].AudioClip,"sn":"hitClip"},{"a":2,"n":"hostileButtons","t":4,"rt":System.Array.type(UnityEngine.UI.Button),"sn":"hostileButtons"},{"a":2,"n":"hostileDefs","t":4,"rt":System.Array.type(UnitDef),"sn":"hostileDefs"},{"a":2,"n":"hostilePanel","t":4,"rt":$n[0].CanvasGroup,"sn":"hostilePanel"},{"a":2,"n":"hostileSel","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"hostileSel"},{"a":2,"n":"hostileUnits","t":4,"rt":System.Array.type(Unit),"sn":"hostileUnits"},{"a":2,"n":"hostileWinText","t":4,"rt":$n[1].String,"sn":"hostileWinText"},{"a":2,"n":"humanSpawnClip","t":4,"rt":$n[0].AudioClip,"sn":"humanSpawnClip"},{"a":2,"n":"humanWinText","t":4,"rt":$n[1].String,"sn":"humanWinText"},{"a":1,"n":"lastH","t":4,"rt":$n[1].Int32,"sn":"lastH","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"lastW","t":4,"rt":$n[1].Int32,"sn":"lastW","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"ledgeY","t":4,"rt":$n[1].Single,"sn":"ledgeY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Config")],"a":2,"n":"maxSpawn","t":4,"rt":$n[1].Int32,"sn":"maxSpawn","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"morphChargeClip","t":4,"rt":$n[0].AudioClip,"sn":"morphChargeClip"},{"a":2,"n":"morphClip","t":4,"rt":$n[0].AudioClip,"sn":"morphClip"},{"a":1,"n":"morphFx","t":4,"rt":MorphFx,"sn":"morphFx"},{"a":2,"n":"morphTime","t":4,"rt":$n[1].Single,"sn":"morphTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"neutralButtons","t":4,"rt":System.Array.type(UnityEngine.UI.Button),"sn":"neutralButtons"},{"a":2,"n":"neutralDefs","t":4,"rt":System.Array.type(UnitDef),"sn":"neutralDefs"},{"a":2,"n":"neutralPanel","t":4,"rt":$n[0].CanvasGroup,"sn":"neutralPanel"},{"a":2,"n":"neutralSel","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"neutralSel"},{"a":2,"n":"neutralUnits","t":4,"rt":System.Array.type(Unit),"sn":"neutralUnits"},{"a":1,"n":"phase","t":4,"rt":$n[1].Int32,"sn":"phase","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"pickWeaponClip","t":4,"rt":$n[0].AudioClip,"sn":"pickWeaponClip"},{"a":1,"n":"pickedN1","t":4,"rt":$n[1].Int32,"sn":"pickedN1","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"pickedW1","t":4,"rt":$n[1].Int32,"sn":"pickedW1","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"playTime","t":4,"rt":$n[1].Single,"sn":"playTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"power","t":4,"rt":PowerFx,"sn":"power"},{"a":2,"n":"powerClips","t":4,"rt":System.Array.type(UnityEngine.AudioClip),"sn":"powerClips"},{"a":2,"n":"punchClip","t":4,"rt":$n[0].AudioClip,"sn":"punchClip"},{"a":1,"n":"resolving","t":4,"rt":$n[1].Boolean,"sn":"resolving","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"resultText","t":4,"rt":$n[4].Text,"sn":"resultText"},{"a":1,"n":"resultWait","t":4,"rt":$n[0].WaitForSeconds,"sn":"resultWait"},{"a":2,"n":"round2EndDelay","t":4,"rt":$n[1].Single,"sn":"round2EndDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"scpSpawnClip","t":4,"rt":$n[0].AudioClip,"sn":"scpSpawnClip"},{"a":1,"n":"selSide","t":4,"rt":$n[1].Int32,"sn":"selSide","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"selUnit","t":4,"rt":$n[1].Int32,"sn":"selUnit","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.HeaderAttribute("Audio")],"a":2,"n":"sfx","t":4,"rt":$n[0].AudioSource,"sn":"sfx"},{"a":1,"n":"sfxGate","t":4,"rt":$n[1].Single,"sn":"sfxGate","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"shakeT","t":4,"rt":$n[1].Single,"sn":"shakeT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"spawnedH","t":4,"rt":$n[1].Int32,"sn":"spawnedH","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"spawnedN","t":4,"rt":$n[1].Int32,"sn":"spawnedN","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"started","t":4,"rt":$n[1].Boolean,"sn":"started","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"tapToFight","t":4,"rt":$n[0].GameObject,"sn":"tapToFight"},{"a":2,"n":"top","t":4,"rt":Unit,"sn":"top"},{"at":[new UnityEngine.HeaderAttribute("Data")],"a":2,"n":"topDef","t":4,"rt":UnitDef,"sn":"topDef"},{"a":2,"n":"topWeapon","t":4,"rt":WeaponDef,"sn":"topWeapon"},{"a":2,"n":"topX","t":4,"rt":$n[1].Single,"sn":"topX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"weaponButtons","t":4,"rt":System.Array.type(UnityEngine.UI.Button),"sn":"weaponButtons"},{"a":1,"n":"weaponGroup","t":4,"rt":$n[0].CanvasGroup,"sn":"weaponGroup"},{"a":1,"n":"weaponIdx","t":4,"rt":$n[1].Int32,"sn":"weaponIdx","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"weaponPanel","t":4,"rt":$n[0].RectTransform,"sn":"weaponPanel"},{"a":2,"n":"weaponSel","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"weaponSel"},{"a":2,"n":"weapons","t":4,"rt":System.Array.type(WeaponDef),"sn":"weapons"},{"a":2,"n":"winClip","t":4,"rt":$n[0].AudioClip,"sn":"winClip"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Winner Side (0 Random, 1 Human, 2 Monster)", 6, null, false, null)],"a":2,"n":"winnerSide","t":4,"rt":$n[1].Int32,"sn":"winnerSide","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"zoneH","t":4,"rt":$n[0].Rect,"sn":"zoneH"},{"a":2,"n":"zoneHostile","t":4,"rt":$n[0].SpriteRenderer,"sn":"zoneHostile"},{"a":1,"n":"zoneHostileDone","t":4,"rt":$n[1].Boolean,"sn":"zoneHostileDone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"zoneN","t":4,"rt":$n[0].Rect,"sn":"zoneN"},{"a":2,"n":"zoneNeutral","t":4,"rt":$n[0].SpriteRenderer,"sn":"zoneNeutral"},{"a":1,"n":"zoneNeutralDone","t":4,"rt":$n[1].Boolean,"sn":"zoneNeutralDone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*GameFlow end.*/

    /*LunaBridge start.*/
    $m("LunaBridge", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"GameEnded","is":true,"t":8,"sn":"GameEnded","rt":$n[1].Void},{"a":2,"n":"GameStarted","is":true,"t":8,"sn":"GameStarted","rt":$n[1].Void},{"a":2,"n":"InstallFullGame","is":true,"t":8,"sn":"InstallFullGame","rt":$n[1].Void},{"a":1,"n":"ended","is":true,"t":4,"rt":$n[1].Boolean,"sn":"ended","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"started","is":true,"t":4,"rt":$n[1].Boolean,"sn":"started","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*LunaBridge end.*/

    /*MorphFx start.*/
    $m("MorphFx", function () { return {"nested":[MorphFx.Bit,MorphFx.Ring,MorphFx.Slot],"att":1048577,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[0].Sprite,$n[0].Sprite,$n[0].Sprite,$n[1].Int32],"pi":[{"n":"ring","pt":$n[0].Sprite,"ps":0},{"n":"glow","pt":$n[0].Sprite,"ps":1},{"n":"dot","pt":$n[0].Sprite,"ps":2},{"n":"maxUnits","pt":$n[1].Int32,"ps":3}],"sn":"ctor"},{"a":2,"n":"Begin","t":8,"pi":[{"n":"u","pt":Unit,"ps":0},{"n":"tint","pt":$n[0].Color,"ps":1}],"sn":"Begin","rt":$n[1].Void,"p":[Unit,$n[0].Color]},{"a":2,"n":"Burst","t":8,"pi":[{"n":"u","pt":Unit,"ps":0},{"n":"tint","pt":$n[0].Color,"ps":1}],"sn":"Burst","rt":$n[1].Void,"p":[Unit,$n[0].Color]},{"a":1,"n":"Center","is":true,"t":8,"pi":[{"n":"s","pt":MorphFx.Slot,"ps":0}],"sn":"Center","rt":$n[0].Vector3,"p":[MorphFx.Slot]},{"a":2,"n":"Fade","is":true,"t":8,"pi":[{"n":"c","pt":$n[0].Color,"ps":0},{"n":"a","pt":$n[1].Single,"ps":1}],"sn":"Fade","rt":$n[0].Color,"p":[$n[0].Color,$n[1].Single]},{"a":2,"n":"Flash","t":8,"pi":[{"n":"a","pt":$n[1].Single,"ps":0}],"sn":"Flash","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"NewSR","t":8,"pi":[{"n":"s","pt":$n[0].Sprite,"ps":0},{"n":"order","pt":$n[1].Int32,"ps":1}],"sn":"NewSR","rt":$n[0].SpriteRenderer,"p":[$n[0].Sprite,$n[1].Int32]},{"a":1,"n":"NewSlot","t":8,"sn":"NewSlot","rt":MorphFx.Slot},{"a":1,"n":"Release","t":8,"pi":[{"n":"s","pt":MorphFx.Slot,"ps":0}],"sn":"Release","rt":$n[1].Void,"p":[MorphFx.Slot]},{"a":1,"n":"Segment","is":true,"t":8,"pi":[{"n":"sr","pt":$n[0].SpriteRenderer,"ps":0},{"n":"origin","pt":$n[0].Vector3,"ps":1},{"n":"a","pt":$n[0].Vector2,"ps":2},{"n":"b","pt":$n[0].Vector2,"ps":3},{"n":"width","pt":$n[1].Single,"ps":4},{"n":"c","pt":$n[0].Color,"ps":5}],"sn":"Segment","rt":$n[1].Void,"p":[$n[0].SpriteRenderer,$n[0].Vector3,$n[0].Vector2,$n[0].Vector2,$n[1].Single,$n[0].Color]},{"a":2,"n":"ShockRing","t":8,"pi":[{"n":"at","pt":$n[0].Vector3,"ps":0},{"n":"diameter","pt":$n[1].Single,"ps":1},{"n":"c","pt":$n[0].Color,"ps":2},{"n":"life","pt":$n[1].Single,"ps":3}],"sn":"ShockRing","rt":$n[1].Void,"p":[$n[0].Vector3,$n[1].Single,$n[0].Color,$n[1].Single]},{"a":1,"n":"Size","is":true,"t":8,"pi":[{"n":"sr","pt":$n[0].SpriteRenderer,"ps":0},{"n":"w","pt":$n[1].Single,"ps":1},{"n":"h","pt":$n[1].Single,"ps":2}],"sn":"Size","rt":$n[1].Void,"p":[$n[0].SpriteRenderer,$n[1].Single,$n[1].Single]},{"a":2,"n":"Spawn","t":8,"pi":[{"n":"at","pt":$n[0].Vector3,"ps":0},{"n":"vel","pt":$n[0].Vector3,"ps":1},{"n":"life","pt":$n[1].Single,"ps":2},{"n":"size","pt":$n[1].Single,"ps":3},{"n":"c","pt":$n[0].Color,"ps":4},{"n":"gravity","pt":$n[1].Single,"ps":5}],"sn":"Spawn","rt":$n[1].Void,"p":[$n[0].Vector3,$n[0].Vector3,$n[1].Single,$n[1].Single,$n[0].Color,$n[1].Single]},{"a":2,"n":"Tick","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0},{"n":"cam","pt":$n[0].Camera,"ps":1}],"sn":"Tick","rt":$n[1].Void,"p":[$n[1].Single,$n[0].Camera]},{"a":1,"n":"TickSlot","t":8,"pi":[{"n":"s","pt":MorphFx.Slot,"ps":0},{"n":"dt","pt":$n[1].Single,"ps":1}],"sn":"TickSlot","rt":$n[1].Void,"p":[MorphFx.Slot,$n[1].Single]},{"a":1,"n":"Cracks","is":true,"t":4,"rt":$n[1].Int32,"sn":"Cracks","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"MaxBits","is":true,"t":4,"rt":$n[1].Int32,"sn":"MaxBits","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"MaxRings","is":true,"t":4,"rt":$n[1].Int32,"sn":"MaxRings","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"Segs","is":true,"t":4,"rt":$n[1].Int32,"sn":"Segs","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"ShakeRequest","t":4,"rt":$n[1].Single,"sn":"ShakeRequest","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"bits","t":4,"rt":System.Array.type(MorphFx.Bit),"sn":"bits","ro":true},{"a":1,"n":"dotSprite","t":4,"rt":$n[0].Sprite,"sn":"dotSprite","ro":true},{"a":1,"n":"flash","t":4,"rt":$n[0].SpriteRenderer,"sn":"flash","ro":true},{"a":1,"n":"flashA","t":4,"rt":$n[1].Single,"sn":"flashA","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"glowSprite","t":4,"rt":$n[0].Sprite,"sn":"glowSprite","ro":true},{"a":1,"n":"nextBit","t":4,"rt":$n[1].Int32,"sn":"nextBit","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"nextRing","t":4,"rt":$n[1].Int32,"sn":"nextRing","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"ringSprite","t":4,"rt":$n[0].Sprite,"sn":"ringSprite","ro":true},{"a":1,"n":"rings","t":4,"rt":System.Array.type(MorphFx.Ring),"sn":"rings","ro":true},{"a":1,"n":"root","t":4,"rt":$n[0].Transform,"sn":"root","ro":true},{"a":1,"n":"slots","t":4,"rt":System.Array.type(MorphFx.Slot),"sn":"slots","ro":true}]}; }, $n);
    /*MorphFx end.*/

    /*MorphFx+Bit start.*/
    $m("MorphFx.Bit", function () { return {"td":MorphFx,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"age","t":4,"rt":$n[1].Single,"sn":"age","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"col","t":4,"rt":$n[0].Color,"sn":"col"},{"a":2,"n":"gravity","t":4,"rt":$n[1].Single,"sn":"gravity","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"life","t":4,"rt":$n[1].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"on","t":4,"rt":$n[1].Boolean,"sn":"on","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"pos","t":4,"rt":$n[0].Vector3,"sn":"pos"},{"a":2,"n":"size","t":4,"rt":$n[1].Single,"sn":"size","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"sr","t":4,"rt":$n[0].SpriteRenderer,"sn":"sr"},{"a":2,"n":"vel","t":4,"rt":$n[0].Vector3,"sn":"vel"}]}; }, $n);
    /*MorphFx+Bit end.*/

    /*MorphFx+Ring start.*/
    $m("MorphFx.Ring", function () { return {"td":MorphFx,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"age","t":4,"rt":$n[1].Single,"sn":"age","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"col","t":4,"rt":$n[0].Color,"sn":"col"},{"a":2,"n":"life","t":4,"rt":$n[1].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"on","t":4,"rt":$n[1].Boolean,"sn":"on","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"sr","t":4,"rt":$n[0].SpriteRenderer,"sn":"sr"},{"a":2,"n":"to","t":4,"rt":$n[1].Single,"sn":"to","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MorphFx+Ring end.*/

    /*MorphFx+Slot start.*/
    $m("MorphFx.Slot", function () { return {"td":MorphFx,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"aura","t":4,"rt":$n[0].SpriteRenderer,"sn":"aura"},{"a":2,"n":"carry","t":4,"rt":$n[1].Single,"sn":"carry","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"core","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"core"},{"a":2,"n":"glow","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"glow"},{"a":2,"n":"halo","t":4,"rt":$n[0].SpriteRenderer,"sn":"halo"},{"a":2,"n":"height","t":4,"rt":$n[1].Single,"sn":"height","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"pts","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"pts"},{"a":2,"n":"rings","t":4,"rt":$n[1].Int32,"sn":"rings","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"tint","t":4,"rt":$n[0].Color,"sn":"tint"},{"a":2,"n":"unit","t":4,"rt":Unit,"sn":"unit"}]}; }, $n);
    /*MorphFx+Slot end.*/

    /*AttackStyle start.*/
    $m("AttackStyle", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Bolt","is":true,"t":4,"rt":AttackStyle,"sn":"Bolt","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}},{"a":2,"n":"Claw","is":true,"t":4,"rt":AttackStyle,"sn":"Claw","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}},{"a":2,"n":"Grab","is":true,"t":4,"rt":AttackStyle,"sn":"Grab","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}},{"a":2,"n":"GrabGold","is":true,"t":4,"rt":AttackStyle,"sn":"GrabGold","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}},{"a":2,"n":"Ignite","is":true,"t":4,"rt":AttackStyle,"sn":"Ignite","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}},{"a":2,"n":"Lunge","is":true,"t":4,"rt":AttackStyle,"sn":"Lunge","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}},{"a":2,"n":"None","is":true,"t":4,"rt":AttackStyle,"sn":"None","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}},{"a":2,"n":"Screech","is":true,"t":4,"rt":AttackStyle,"sn":"Screech","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}},{"a":2,"n":"Web","is":true,"t":4,"rt":AttackStyle,"sn":"Web","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}},{"a":2,"n":"Zombie","is":true,"t":4,"rt":AttackStyle,"sn":"Zombie","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}}]}; }, $n);
    /*AttackStyle end.*/

    /*PowerFx start.*/
    $m("PowerFx", function () { return {"nested":[PowerFx.Kind,PowerFx.Fx],"att":1048577,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[GameFlow,MorphFx,$n[0].Sprite],"pi":[{"n":"flow","pt":GameFlow,"ps":0},{"n":"fx","pt":MorphFx,"ps":1},{"n":"dot","pt":$n[0].Sprite,"ps":2}],"sn":"ctor"},{"a":1,"n":"Add","t":8,"pi":[{"n":"k","pt":PowerFx.Kind,"ps":0},{"n":"from","pt":Unit,"ps":1},{"n":"to","pt":Unit,"ps":2},{"n":"dur","pt":$n[1].Single,"ps":3},{"n":"dmg","pt":$n[1].Single,"ps":4},{"n":"tint","pt":$n[0].Color,"ps":5}],"sn":"Add","rt":PowerFx.Fx,"p":[PowerFx.Kind,Unit,Unit,$n[1].Single,$n[1].Single,$n[0].Color]},{"a":2,"n":"Bite","t":8,"pi":[{"n":"from","pt":Unit,"ps":0},{"n":"to","pt":Unit,"ps":1},{"n":"tint","pt":$n[0].Color,"ps":2},{"n":"big","pt":$n[1].Boolean,"ps":3}],"sn":"Bite","rt":$n[1].Void,"p":[Unit,Unit,$n[0].Color,$n[1].Boolean]},{"a":1,"n":"Busy","t":8,"pi":[{"n":"to","pt":Unit,"ps":0},{"n":"k","pt":PowerFx.Kind,"ps":1}],"sn":"Busy","rt":$n[1].Boolean,"p":[Unit,PowerFx.Kind],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"Cast","t":8,"pi":[{"n":"from","pt":Unit,"ps":0},{"n":"target","pt":Unit,"ps":1},{"n":"s","pt":AttackStyle,"ps":2},{"n":"dmg","pt":$n[1].Single,"ps":3},{"n":"tint","pt":$n[0].Color,"ps":4}],"sn":"Cast","rt":$n[1].Void,"p":[Unit,Unit,AttackStyle,$n[1].Single,$n[0].Color]},{"a":2,"n":"Claw","t":8,"pi":[{"n":"from","pt":Unit,"ps":0},{"n":"to","pt":Unit,"ps":1},{"n":"tint","pt":$n[0].Color,"ps":2}],"sn":"Claw","rt":$n[1].Void,"p":[Unit,Unit,$n[0].Color]},{"a":2,"n":"Clear","t":8,"sn":"Clear","rt":$n[1].Void},{"a":1,"n":"Collect","t":8,"pi":[{"n":"from","pt":Unit,"ps":0},{"n":"main","pt":Unit,"ps":1},{"n":"range","pt":$n[1].Single,"ps":2},{"n":"max","pt":$n[1].Int32,"ps":3}],"sn":"Collect","rt":$n[1].Void,"p":[Unit,Unit,$n[1].Single,$n[1].Int32]},{"a":2,"n":"Cooldown","is":true,"t":8,"pi":[{"n":"s","pt":AttackStyle,"ps":0}],"sn":"Cooldown","rt":$n[1].Single,"p":[AttackStyle],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Dir","is":true,"t":8,"pi":[{"n":"a","pt":Unit,"ps":0},{"n":"b","pt":Unit,"ps":1}],"sn":"Dir","rt":$n[1].Single,"p":[Unit,Unit],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Dot","t":8,"pi":[{"n":"f","pt":PowerFx.Fx,"ps":0},{"n":"dt","pt":$n[1].Single,"ps":1},{"n":"delay","pt":$n[1].Single,"ps":2}],"sn":"Dot","rt":$n[1].Boolean,"p":[PowerFx.Fx,$n[1].Single,$n[1].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"DrawBolt","t":8,"pi":[{"n":"f","pt":PowerFx.Fx,"ps":0}],"sn":"DrawBolt","rt":$n[1].Boolean,"p":[PowerFx.Fx],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"DrawSlash","t":8,"pi":[{"n":"f","pt":PowerFx.Fx,"ps":0}],"sn":"DrawSlash","rt":$n[1].Boolean,"p":[PowerFx.Fx],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"HideUnused","t":8,"pi":[{"n":"from","pt":$n[1].Int32,"ps":0}],"sn":"HideUnused","rt":$n[1].Void,"p":[$n[1].Int32]},{"a":1,"n":"Jagged","is":true,"t":8,"pi":[{"n":"a","pt":$n[0].Vector3,"ps":0},{"n":"b","pt":$n[0].Vector3,"ps":1}],"sn":"Jagged","rt":System.Array.type(UnityEngine.Vector3),"p":[$n[0].Vector3,$n[0].Vector3]},{"a":1,"n":"Lost","is":true,"t":8,"pi":[{"n":"f","pt":PowerFx.Fx,"ps":0}],"sn":"Lost","rt":$n[1].Boolean,"p":[PowerFx.Fx],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"Range","is":true,"t":8,"pi":[{"n":"s","pt":AttackStyle,"ps":0}],"sn":"Range","rt":$n[1].Single,"p":[AttackStyle],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Seg","t":8,"pi":[{"n":"a","pt":$n[0].Vector3,"ps":0},{"n":"b","pt":$n[0].Vector3,"ps":1},{"n":"width","pt":$n[1].Single,"ps":2},{"n":"c","pt":$n[0].Color,"ps":3},{"n":"order","pt":$n[1].Int32,"ps":4}],"sn":"Seg","rt":$n[1].Void,"p":[$n[0].Vector3,$n[0].Vector3,$n[1].Single,$n[0].Color,$n[1].Int32]},{"a":1,"n":"Sparks","t":8,"pi":[{"n":"at","pt":$n[0].Vector3,"ps":0},{"n":"n","pt":$n[1].Int32,"ps":1},{"n":"speed","pt":$n[1].Single,"ps":2},{"n":"c","pt":$n[0].Color,"ps":3}],"sn":"Sparks","rt":$n[1].Void,"p":[$n[0].Vector3,$n[1].Int32,$n[1].Single,$n[0].Color]},{"a":2,"n":"Tick","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"Tick","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"TickFire","t":8,"pi":[{"n":"f","pt":PowerFx.Fx,"ps":0},{"n":"dt","pt":$n[1].Single,"ps":1}],"sn":"TickFire","rt":$n[1].Boolean,"p":[PowerFx.Fx,$n[1].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"TickGrab","t":8,"pi":[{"n":"f","pt":PowerFx.Fx,"ps":0},{"n":"dt","pt":$n[1].Single,"ps":1}],"sn":"TickGrab","rt":$n[1].Boolean,"p":[PowerFx.Fx,$n[1].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"TickWeb","t":8,"pi":[{"n":"f","pt":PowerFx.Fx,"ps":0},{"n":"dt","pt":$n[1].Single,"ps":1}],"sn":"TickWeb","rt":$n[1].Boolean,"p":[PowerFx.Fx,$n[1].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Gold","is":true,"t":4,"rt":$n[0].Color,"sn":"Gold","ro":true},{"a":2,"n":"SfxBite","is":true,"t":4,"rt":$n[1].Int32,"sn":"SfxBite","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"SfxBurn","is":true,"t":4,"rt":$n[1].Int32,"sn":"SfxBurn","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"SfxGrab","is":true,"t":4,"rt":$n[1].Int32,"sn":"SfxGrab","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"SfxTear","is":true,"t":4,"rt":$n[1].Int32,"sn":"SfxTear","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"SfxZap","is":true,"t":4,"rt":$n[1].Int32,"sn":"SfxZap","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"SideShare","is":true,"t":4,"rt":$n[1].Single,"sn":"SideShare","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Silk","is":true,"t":4,"rt":$n[0].Color,"sn":"Silk","ro":true},{"a":1,"n":"dot","t":4,"rt":$n[0].Sprite,"sn":"dot","ro":true},{"a":1,"n":"flow","t":4,"rt":GameFlow,"sn":"flow","ro":true},{"a":1,"n":"fx","t":4,"rt":MorphFx,"sn":"fx","ro":true},{"a":1,"n":"hits","t":4,"rt":$n[3].List$1(Unit),"sn":"hits","ro":true},{"a":1,"n":"list","t":4,"rt":$n[3].List$1(PowerFx.Fx),"sn":"list","ro":true},{"a":1,"n":"root","t":4,"rt":$n[0].Transform,"sn":"root","ro":true},{"a":1,"n":"segs","t":4,"rt":$n[3].List$1(UnityEngine.SpriteRenderer),"sn":"segs","ro":true},{"a":1,"n":"used","t":4,"rt":$n[1].Int32,"sn":"used","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*PowerFx end.*/

    /*PowerFx+Kind start.*/
    $m("PowerFx.Kind", function () { return {"td":PowerFx,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Bolt","is":true,"t":4,"rt":PowerFx.Kind,"sn":"Bolt","box":function ($v) { return Bridge.box($v, PowerFx.Kind, System.Enum.toStringFn(PowerFx.Kind));}},{"a":2,"n":"Fire","is":true,"t":4,"rt":PowerFx.Kind,"sn":"Fire","box":function ($v) { return Bridge.box($v, PowerFx.Kind, System.Enum.toStringFn(PowerFx.Kind));}},{"a":2,"n":"Grab","is":true,"t":4,"rt":PowerFx.Kind,"sn":"Grab","box":function ($v) { return Bridge.box($v, PowerFx.Kind, System.Enum.toStringFn(PowerFx.Kind));}},{"a":2,"n":"Slash","is":true,"t":4,"rt":PowerFx.Kind,"sn":"Slash","box":function ($v) { return Bridge.box($v, PowerFx.Kind, System.Enum.toStringFn(PowerFx.Kind));}},{"a":2,"n":"Web","is":true,"t":4,"rt":PowerFx.Kind,"sn":"Web","box":function ($v) { return Bridge.box($v, PowerFx.Kind, System.Enum.toStringFn(PowerFx.Kind));}}]}; }, $n);
    /*PowerFx+Kind end.*/

    /*PowerFx+Fx start.*/
    $m("PowerFx.Fx", function () { return {"td":PowerFx,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"age","t":4,"rt":$n[1].Single,"sn":"age","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"at","t":4,"rt":$n[0].Vector3,"sn":"at"},{"a":2,"n":"dir","t":4,"rt":$n[1].Single,"sn":"dir","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"dmg","t":4,"rt":$n[1].Single,"sn":"dmg","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"dur","t":4,"rt":$n[1].Single,"sn":"dur","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"from","t":4,"rt":Unit,"sn":"from"},{"a":2,"n":"gold","t":4,"rt":$n[1].Boolean,"sn":"gold","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"kind","t":4,"rt":PowerFx.Kind,"sn":"kind","box":function ($v) { return Bridge.box($v, PowerFx.Kind, System.Enum.toStringFn(PowerFx.Kind));}},{"a":2,"n":"phase","t":4,"rt":$n[1].Single,"sn":"phase","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"pts","t":4,"rt":System.Array.type(UnityEngine.Vector3),"sn":"pts"},{"a":2,"n":"tick","t":4,"rt":$n[1].Single,"sn":"tick","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"tint","t":4,"rt":$n[0].Color,"sn":"tint"},{"a":2,"n":"to","t":4,"rt":Unit,"sn":"to"}]}; }, $n);
    /*PowerFx+Fx end.*/

    /*TextOutline start.*/
    $m("TextOutline", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[1].Void},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[1].Void},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[1].Void},{"a":1,"n":"Show","t":8,"pi":[{"n":"on","pt":$n[1].Boolean,"ps":0}],"sn":"Show","rt":$n[1].Void,"p":[$n[1].Boolean]},{"a":2,"n":"copies","t":4,"rt":System.Array.type(UnityEngine.UI.Text),"sn":"copies"},{"a":2,"n":"source","t":4,"rt":$n[4].Text,"sn":"source"}]}; }, $n);
    /*TextOutline end.*/

    /*Unit start.*/
    $m("Unit", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Animate","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"Animate","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"ApplyPose","t":8,"pi":[{"n":"p","pt":UnitPose,"ps":0}],"sn":"ApplyPose","rt":$n[1].Void,"p":[UnitPose]},{"a":1,"n":"Attack","t":8,"sn":"Attack","rt":$n[1].Void},{"a":2,"n":"AutoLayout","t":8,"pi":[{"n":"d","pt":UnitDef,"ps":0}],"sn":"AutoLayout","rt":$n[1].Void,"p":[UnitDef]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[1].Void},{"a":2,"n":"BeginMorph","t":8,"pi":[{"n":"w","pt":WeaponDef,"ps":0},{"n":"dur","pt":$n[1].Single,"ps":1}],"sn":"BeginMorph","rt":$n[1].Void,"p":[WeaponDef,$n[1].Single]},{"a":1,"n":"CastStyle","t":8,"sn":"CastStyle","rt":$n[1].Void},{"a":1,"n":"Die","t":8,"pi":[{"n":"dirX","pt":$n[1].Single,"ps":0}],"sn":"Die","rt":$n[1].Void,"p":[$n[1].Single]},{"a":2,"n":"GiveWeapon","t":8,"pi":[{"n":"w","pt":WeaponDef,"ps":0},{"n":"drop","pt":$n[1].Boolean,"ps":1}],"sn":"GiveWeapon","rt":$n[1].Void,"p":[WeaponDef,$n[1].Boolean]},{"a":1,"n":"HideFull","t":8,"sn":"HideFull","rt":$n[1].Void},{"a":1,"n":"Init","t":8,"sn":"Init","rt":$n[1].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[1].Void},{"a":2,"n":"Morph","t":8,"pi":[{"n":"w","pt":WeaponDef,"ps":0}],"sn":"Morph","rt":$n[1].Void,"p":[WeaponDef]},{"a":1,"n":"MuzzlePos","t":8,"sn":"MuzzlePos","rt":$n[0].Vector3},{"a":2,"n":"Pull","t":8,"pi":[{"n":"x","pt":$n[1].Single,"ps":0},{"n":"step","pt":$n[1].Single,"ps":1}],"sn":"Pull","rt":$n[1].Void,"p":[$n[1].Single,$n[1].Single]},{"a":2,"n":"Push","t":8,"pi":[{"n":"vel","pt":$n[1].Single,"ps":0}],"sn":"Push","rt":$n[1].Void,"p":[$n[1].Single]},{"a":2,"n":"RefreshHp","t":8,"sn":"RefreshHp","rt":$n[1].Void},{"a":2,"n":"Revive","t":8,"sn":"Revive","rt":$n[1].Void},{"a":1,"n":"SetSR","t":8,"pi":[{"n":"dst","pt":$n[0].SpriteRenderer,"ps":0},{"n":"p","pt":PartPose,"ps":1}],"sn":"SetSR","rt":$n[1].Void,"p":[$n[0].SpriteRenderer,PartPose]},{"a":1,"n":"SetStyle","t":8,"pi":[{"n":"s","pt":AttackStyle,"ps":0},{"n":"c","pt":$n[0].Color,"ps":1},{"n":"plainRange","pt":$n[1].Single,"ps":2}],"sn":"SetStyle","rt":$n[1].Void,"p":[AttackStyle,$n[0].Color,$n[1].Single]},{"a":1,"n":"SetT","t":8,"pi":[{"n":"dst","pt":$n[0].Transform,"ps":0},{"n":"p","pt":PartPose,"ps":1}],"sn":"SetT","rt":$n[1].Void,"p":[$n[0].Transform,PartPose]},{"a":1,"n":"SetTint","t":8,"pi":[{"n":"c","pt":$n[0].Color,"ps":0}],"sn":"SetTint","rt":$n[1].Void,"p":[$n[0].Color]},{"a":2,"n":"Setup","t":8,"pi":[{"n":"d","pt":UnitDef,"ps":0},{"n":"teamId","pt":$n[1].Int32,"ps":1},{"n":"pos","pt":$n[0].Vector3,"ps":2}],"sn":"Setup","rt":$n[1].Void,"p":[UnitDef,$n[1].Int32,$n[0].Vector3]},{"a":1,"n":"ShowFull","t":8,"pi":[{"n":"s","pt":$n[0].Sprite,"ps":0},{"n":"h","pt":$n[1].Single,"ps":1},{"n":"p","pt":PartPose,"ps":2},{"n":"hpY","pt":$n[1].Single,"ps":3}],"sn":"ShowFull","rt":$n[1].Void,"p":[$n[0].Sprite,$n[1].Single,PartPose,$n[1].Single]},{"a":1,"n":"StoreRest","t":8,"sn":"StoreRest","rt":$n[1].Void},{"a":2,"n":"Stun","t":8,"pi":[{"n":"s","pt":$n[1].Single,"ps":0}],"sn":"Stun","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"StylePose","t":8,"pi":[{"n":"sw","pt":$n[1].Single,"ps":0},{"n":"front","out":true,"pt":$n[1].Single,"ps":1},{"n":"back","out":true,"pt":$n[1].Single,"ps":2},{"n":"tilt","out":true,"pt":$n[1].Single,"ps":3}],"sn":"StylePose","rt":$n[1].Void,"p":[$n[1].Single,$n[1].Single,$n[1].Single,$n[1].Single]},{"a":2,"n":"TakeDot","t":8,"pi":[{"n":"dmg","pt":$n[1].Single,"ps":0},{"n":"dirX","pt":$n[1].Single,"ps":1}],"sn":"TakeDot","rt":$n[1].Void,"p":[$n[1].Single,$n[1].Single]},{"a":2,"n":"TakeHit","t":8,"pi":[{"n":"dmg","pt":$n[1].Single,"ps":0},{"n":"dirX","pt":$n[1].Single,"ps":1}],"sn":"TakeHit","rt":$n[1].Void,"p":[$n[1].Single,$n[1].Single]},{"a":1,"n":"Think","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"Think","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"TickLunge","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"TickLunge","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"TickMorph","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"TickMorph","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":1,"n":"UpdateDeath","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"UpdateDeath","rt":$n[1].Void,"p":[$n[1].Single]},{"a":2,"n":"Chest","t":16,"rt":$n[0].Vector3,"g":{"a":2,"n":"get_Chest","t":8,"rt":$n[0].Vector3,"fg":"Chest"},"fn":"Chest"},{"a":2,"n":"Height","t":16,"rt":$n[1].Single,"g":{"a":2,"n":"get_Height","t":8,"rt":$n[1].Single,"fg":"Height","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"Height"},{"a":2,"n":"MorphK","t":16,"rt":$n[1].Single,"g":{"a":2,"n":"get_MorphK","t":8,"rt":$n[1].Single,"fg":"MorphK","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"MorphK"},{"a":2,"n":"MorphPulse","t":16,"rt":$n[1].Single,"g":{"a":2,"n":"get_MorphPulse","t":8,"rt":$n[1].Single,"fg":"MorphPulse","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"MorphPulse"},{"a":2,"n":"Morphing","t":16,"rt":$n[1].Boolean,"g":{"a":2,"n":"get_Morphing","t":8,"rt":$n[1].Boolean,"fg":"Morphing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Morphing"},{"a":1,"n":"UsesStyle","t":16,"rt":$n[1].Boolean,"g":{"a":1,"n":"get_UsesStyle","t":8,"rt":$n[1].Boolean,"fg":"UsesStyle","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"UsesStyle"},{"a":1,"n":"LungeDur","is":true,"t":4,"rt":$n[1].Single,"sn":"LungeDur","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"aimPitch","t":4,"rt":$n[1].Single,"sn":"aimPitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"alive","t":4,"rt":$n[1].Boolean,"sn":"alive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"armBack","t":4,"rt":$n[0].SpriteRenderer,"sn":"armBack"},{"a":2,"n":"armFront","t":4,"rt":$n[0].SpriteRenderer,"sn":"armFront"},{"a":1,"n":"attackT","t":4,"rt":$n[1].Single,"sn":"attackT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"baseScale","t":4,"rt":$n[1].Single,"sn":"baseScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"body","t":4,"rt":$n[0].SpriteRenderer,"sn":"body"},{"a":1,"n":"cooldownT","t":4,"rt":$n[1].Single,"sn":"cooldownT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"deathT","t":4,"rt":$n[1].Single,"sn":"deathT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"dieDir","t":4,"rt":$n[1].Single,"sn":"dieDir","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"dmgMul","t":4,"rt":$n[1].Single,"sn":"dmgMul","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"dropFrom","t":4,"rt":$n[0].Vector3,"sn":"dropFrom"},{"a":1,"n":"dropT","t":4,"rt":$n[1].Single,"sn":"dropT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"extra","t":4,"rt":$n[0].SpriteRenderer,"sn":"extra"},{"a":1,"n":"facing","t":4,"rt":$n[1].Single,"sn":"facing","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"flashT","t":4,"rt":$n[1].Single,"sn":"flashT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"flow","t":4,"rt":GameFlow,"sn":"flow"},{"a":2,"n":"hand","t":4,"rt":$n[0].Transform,"sn":"hand"},{"a":2,"n":"head","t":4,"rt":$n[0].SpriteRenderer,"sn":"head"},{"a":1,"n":"height","t":4,"rt":$n[1].Single,"sn":"height","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hipFar","t":4,"rt":$n[0].Transform,"sn":"hipFar"},{"a":2,"n":"hipNear","t":4,"rt":$n[0].Transform,"sn":"hipNear"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"homePos","t":4,"rt":$n[0].Vector3,"sn":"homePos"},{"a":1,"n":"hover","t":4,"rt":$n[1].Single,"sn":"hover","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"hp","t":4,"rt":$n[1].Single,"sn":"hp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hpFill","t":4,"rt":$n[0].Transform,"sn":"hpFill"},{"a":2,"n":"hpFillRenderer","t":4,"rt":$n[0].SpriteRenderer,"sn":"hpFillRenderer"},{"a":2,"n":"hpRoot","t":4,"rt":$n[0].Transform,"sn":"hpRoot"},{"a":1,"n":"knockVel","t":4,"rt":$n[1].Single,"sn":"knockVel","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"legFar","t":4,"rt":$n[0].SpriteRenderer,"sn":"legFar"},{"a":2,"n":"legNear","t":4,"rt":$n[0].SpriteRenderer,"sn":"legNear"},{"a":1,"n":"limbA","t":4,"rt":$n[1].Single,"sn":"limbA","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"limbB","t":4,"rt":$n[1].Single,"sn":"limbB","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"limbC","t":4,"rt":$n[1].Single,"sn":"limbC","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"limbD","t":4,"rt":$n[1].Single,"sn":"limbD","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lungeDmg","t":4,"rt":$n[1].Single,"sn":"lungeDmg","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lungeFrom","t":4,"rt":$n[0].Vector3,"sn":"lungeFrom"},{"a":1,"n":"lungeT","t":4,"rt":$n[1].Single,"sn":"lungeT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"maxHp","t":4,"rt":$n[1].Single,"sn":"maxHp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"meleeTarget","t":4,"rt":Unit,"sn":"meleeTarget"},{"a":1,"n":"morph","t":4,"rt":$n[0].SpriteRenderer,"sn":"morph"},{"a":1,"n":"morphCd","t":4,"rt":$n[1].Single,"sn":"morphCd","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"morphDef","t":4,"rt":WeaponDef,"sn":"morphDef"},{"a":1,"n":"morphDmg","t":4,"rt":$n[1].Single,"sn":"morphDmg","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"morphDur","t":4,"rt":$n[1].Single,"sn":"morphDur","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"morphRest","t":4,"rt":$n[0].Quaternion,"sn":"morphRest"},{"a":1,"n":"morphT","t":4,"rt":$n[1].Single,"sn":"morphT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"morphed","t":4,"rt":$n[1].Boolean,"sn":"morphed","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"myRange","t":4,"rt":$n[1].Single,"sn":"myRange","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"orderBase","t":4,"rt":$n[1].Int32,"sn":"orderBase","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"parts","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"parts"},{"a":1,"n":"pendingMelee","t":4,"rt":$n[1].Single,"sn":"pendingMelee","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"restHipFar","t":4,"rt":$n[0].Quaternion,"sn":"restHipFar"},{"a":1,"n":"restHipNear","t":4,"rt":$n[0].Quaternion,"sn":"restHipNear"},{"a":1,"n":"restShBack","t":4,"rt":$n[0].Quaternion,"sn":"restShBack"},{"a":1,"n":"restShFront","t":4,"rt":$n[0].Quaternion,"sn":"restShFront"},{"a":1,"n":"retargetT","t":4,"rt":$n[1].Single,"sn":"retargetT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"rig","t":4,"rt":$n[0].Transform,"sn":"rig"},{"a":2,"n":"shoulderBack","t":4,"rt":$n[0].Transform,"sn":"shoulderBack"},{"a":2,"n":"shoulderFront","t":4,"rt":$n[0].Transform,"sn":"shoulderFront"},{"a":1,"n":"spawnT","t":4,"rt":$n[1].Single,"sn":"spawnT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"speed","t":4,"rt":$n[1].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"stationary","t":4,"rt":$n[1].Boolean,"sn":"stationary","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"stunT","t":4,"rt":$n[1].Single,"sn":"stunT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"style","t":4,"rt":AttackStyle,"sn":"style","box":function ($v) { return Bridge.box($v, AttackStyle, System.Enum.toStringFn(AttackStyle));}},{"a":1,"n":"styleColor","t":4,"rt":$n[0].Color,"sn":"styleColor"},{"a":1,"n":"t","t":4,"rt":$n[1].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"target","t":4,"rt":Unit,"sn":"target"},{"a":2,"n":"team","t":4,"rt":$n[1].Int32,"sn":"team","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"tinted","t":4,"rt":$n[1].Boolean,"sn":"tinted","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"walking","t":4,"rt":$n[1].Boolean,"sn":"walking","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"weapon","t":4,"rt":$n[0].SpriteRenderer,"sn":"weapon"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"weaponDef","t":4,"rt":WeaponDef,"sn":"weaponDef"},{"a":1,"n":"weaponRestPos","t":4,"rt":$n[0].Vector3,"sn":"weaponRestPos"},{"a":1,"n":"weaponRestRot","t":4,"rt":$n[0].Quaternion,"sn":"weaponRestRot"}]}; }, $n);
    /*Unit end.*/

    /*WeatherFx start.*/
    $m("WeatherFx", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":2,"n":"cam","t":4,"rt":$n[0].Camera,"sn":"cam"},{"a":2,"n":"fallSpeed","t":4,"rt":$n[1].Single,"sn":"fallSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"flakes","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"flakes"},{"a":2,"n":"flash","t":4,"rt":$n[0].SpriteRenderer,"sn":"flash"},{"a":2,"n":"flashMax","t":4,"rt":$n[1].Single,"sn":"flashMax","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"flashMin","t":4,"rt":$n[1].Single,"sn":"flashMin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"flashT","t":4,"rt":$n[1].Single,"sn":"flashT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"nextFlash","t":4,"rt":$n[1].Single,"sn":"nextFlash","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"speed","t":4,"rt":$n[1].Array.type(System.Single),"sn":"speed"},{"a":1,"n":"sway","t":4,"rt":$n[1].Array.type(System.Single),"sn":"sway"},{"a":2,"n":"thunder","t":4,"rt":$n[0].AudioSource,"sn":"thunder"}]}; }, $n);
    /*WeatherFx end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    }});
