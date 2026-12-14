/**
 * @version 1.0.9844.21112
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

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
        fields: {
            autoStoreTime: 0,
            bgmClip: null,
            ctaFight1: false,
            ctaEnd1: false,
            ctaFight2: false,
            ctaWeapon: false,
            maxSpawn: 0,
            battleTimeout: 0,
            groundY: 0,
            hintWeapon: 0,
            hintNeutral: 0,
            hintDir: 0,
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
        ctors: {
            init: function () {
                this.camBase = new UnityEngine.Vector3();
                this.zoneN = new UnityEngine.Rect();
                this.zoneH = new UnityEngine.Rect();
                this.autoStoreTime = 60.0;
                this.ctaFight1 = false;
                this.ctaEnd1 = false;
                this.ctaFight2 = true;
                this.ctaWeapon = false;
                this.maxSpawn = 3;
                this.battleTimeout = 15.0;
                this.groundY = -3.0;
                this.hintWeapon = 2;
                this.hintNeutral = 1;
                this.topX = -3.4;
                this.ledgeY = 0.6;
                this.bgFloorFromCenter = 4.36;
                this.bgHeightAboveFloor = 12.46;
                this.bgHalfWidth = 14.4;
                this.barrelTrigger = 0.9;
                this.barrelRadius = 2.8;
                this.barrelDamage = 280.0;
                this.fxT = 9.0;
                this.phase = 1;
                this.selUnit = -1;
                this.weaponIdx = -1;
                this.all = new (System.Collections.Generic.List$1(Unit)).ctor();
            }
        },
        methods: {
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
                if (this.battle || this.resolving) {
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
                        u.GiveWeapon(this.weapons[this.weaponIdx], true);
                        this.PlaySfx(this.pickWeaponClip);
                        this.PlaySfx(this.dropClip);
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
                    if (u.alive && (!armedOnly || u.weaponDef != null)) {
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
                var favorHumans = UnityEngine.Random.value < 0.5;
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
                                        scpWin = b > 0 && (a === 0 || this.HpFrac(1) >= this.HpFrac(0));
                                        this.resultText.text = scpWin ? "SCP WIN!" : "HUMANS WIN!";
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

            /*GameFlow.ExplodeBarrel start.*/
            ExplodeBarrel: function () {
                this.barrelExploded = true;
                var c = this.barrel.bounds.center.$clone();
                this.barrel.enabled = false;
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
                    this.fxOuter.color = new pc.Color( 1.0, 0.45, 0.1, 1.0 - k );
                    this.fxInner.color = new pc.Color( 1.0, 0.95, 0.5, 1.0 - k * k );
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
                var idle = !this.battle && !this.resolving && !this.ended;
                var showFight = idle && this.ReadyToFight();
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
                if (show) {
                    if (this.phase === 1 && this.spawnedH === 0) {
                        if (this.selSide === 1 && this.selUnit >= 0) {
                            screen = this.ZoneScreen(this.zoneH);
                        } else {
                            screen = this.UIEdge(this.hostileButtons[0].transform);
                            uiTarget = true;
                        }
                    } else if (this.spawnedN === 0) {
                        if (this.selSide === 2 && this.selUnit >= 0) {
                            screen = this.ZoneScreen(this.zoneN);
                        } else {
                            screen = this.UIEdge(this.neutralButtons[this.hintNeutral].transform);
                            uiTarget = true;
                        }
                    } else if (UnityEngine.MonoBehaviour.op_Inequality(this.FirstUnarmed(), null)) {
                        // Chưa chọn vũ khí -> chỉ ô vũ khí; đã chọn -> chỉ vào người chưa có vũ khí.
                        if (this.weaponIdx < 0) {
                            screen = this.UIEdge(this.weaponButtons[this.hintWeapon].transform);
                            uiTarget = true;
                        } else {
                            var u = this.FirstUnarmed();
                            screen = UnityEngine.Vector2.FromVector3(this.cam.WorldToScreenPoint(u.transform.position.$clone().add( new pc.Vec3( 0.0, u.Height + 0.4, 0.0 ) )));
                        }
                    } else {
                        screen = this.UIEdge(this.tapToFight.transform);
                        uiTarget = true;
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
            parts: null,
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
            aimPitch: 0
        },
        props: {
            Height: {
                get: function () {
                    return this.height;
                }
            },
            Chest: {
                get: function () {
                    return this.transform.position.$clone().add( new pc.Vec3( 0.0, this.height * 0.55, 0.0 ) );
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
                this.dropFrom = new UnityEngine.Vector3();
                this.weaponRestPos = new UnityEngine.Vector3();
                this.weaponRestRot = new UnityEngine.Quaternion();
                this.dmgMul = 1.0;
                this.restHipNear = pc.Quat.IDENTITY.clone();
                this.restHipFar = pc.Quat.IDENTITY.clone();
                this.restShBack = pc.Quat.IDENTITY.clone();
                this.restShFront = pc.Quat.IDENTITY.clone();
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
            }
        },
        methods: {
            /*Unit.Awake start.*/
            Awake: function () {
                this.parts = System.Array.init([this.head, this.extra, this.body, this.armBack, this.armFront, this.legNear, this.legFar, this.weapon], UnityEngine.SpriteRenderer);
            },
            /*Unit.Awake end.*/

            /*Unit.Setup start.*/
            Setup: function (d, teamId, pos) {
                this.team = teamId;
                this.facing = this.team === 0 ? 1.0 : -1.0;
                this.speed = d.speed;
                // Runtime chỉ dùng pose đã nướng (dữ liệu thuần trong scene), không đọc prefab asset.
                if (d.pose != null && d.pose.valid) {
                    this.ApplyPose(d.pose);
                } else {
                    this.AutoLayout(d);
                }

                this.maxHp = d.hp;
                this.dmgMul = 1.0;
                this.hpFillRenderer.color = this.team === 0 ? new pc.Color( 0.3, 1.0, 0.35, 1 ) : new pc.Color( 1.0, 0.3, 0.25, 1 );
                this.weaponDef = null;
                this.weapon.enabled = false;
                this.myRange = 1.2;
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
                if (UnityEngine.MonoBehaviour.op_Inequality(this.flow, null) && this.flow.battle) {
                    this.Think(dt);
                }
                this.Animate(dt);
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

            /*Unit.Attack start.*/
            Attack: function () {
                this.cooldownT = (this.weaponDef != null ? this.weaponDef.cooldown : 0.7) * UnityEngine.Random.Range$1(0.85, 1.15);
                this.attackT = 0.0;
                var baseDmg = this.weaponDef != null ? this.weaponDef.damage : (this.team === 1 ? 14.0 : 7.0);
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
                        this.meleeTarget.TakeHit(this.pendingMelee, this.facing);
                    }
                    this.pendingMelee = 0.0;
                }

                var bob = this.walking ? Math.abs(Math.sin(this.t * 12.0)) * 0.08 : Math.sin(this.t * 3.0) * 0.02;
                this.rig.localPosition = new pc.Vec3( 0.0, bob, 0.0 );
                var sw = this.walking ? Math.sin(this.t * 12.0) * 28.0 : 0.0;
                // Góc anim cộng thêm vào dáng gốc của prefab.
                this.hipNear.localRotation = this.restHipNear.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, sw ) );
                this.hipFar.localRotation = this.restHipFar.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, -sw ) );
                this.shoulderBack.localRotation = this.restShBack.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.walking ? -sw * 0.8 : Math.sin(this.t * 3.0) * 4.0 ) );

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
            height: 0,
            hp: 0,
            speed: 0
        },
        ctors: {
            init: function () {
                this.height = 2.4;
                this.hp = 180.0;
                this.speed = 2.4;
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
            sfx: null
        },
        ctors: {
            init: function () {
                this.bulletColor = new UnityEngine.Color();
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
            }
        }
    });
    /*WeaponDef end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["UnityEngine","System","System.Collections","System.Collections.Generic","UnityEngine.UI"];

    /*Bullet start.*/
    $m("Bullet", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Fire","t":8,"pi":[{"n":"tgt","pt":Unit,"ps":0},{"n":"from","pt":$n[0].Vector3,"ps":1},{"n":"d","pt":$n[1].Single,"ps":2},{"n":"w","pt":WeaponDef,"ps":3}],"sn":"Fire","rt":$n[1].Void,"p":[Unit,$n[0].Vector3,$n[1].Single,WeaponDef]},{"a":1,"n":"Orient","t":8,"sn":"Orient","rt":$n[1].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":1,"n":"dir","t":4,"rt":$n[0].Vector3,"sn":"dir"},{"a":1,"n":"dmg","t":4,"rt":$n[1].Single,"sn":"dmg","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"life","t":4,"rt":$n[1].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"speed","t":4,"rt":$n[1].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"sr","t":4,"rt":$n[0].SpriteRenderer,"sn":"sr"},{"a":1,"n":"target","t":4,"rt":Unit,"sn":"target"}]}; }, $n);
    /*Bullet end.*/

    /*UnitDef start.*/
    $m("UnitDef", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"arm","t":4,"rt":$n[0].Sprite,"sn":"arm"},{"a":2,"n":"body","t":4,"rt":$n[0].Sprite,"sn":"body"},{"a":2,"n":"extra","t":4,"rt":$n[0].Sprite,"sn":"extra"},{"a":2,"n":"head","t":4,"rt":$n[0].Sprite,"sn":"head"},{"a":2,"n":"height","t":4,"rt":$n[1].Single,"sn":"height","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hp","t":4,"rt":$n[1].Single,"sn":"hp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"icon","t":4,"rt":$n[0].Sprite,"sn":"icon"},{"a":2,"n":"legFar","t":4,"rt":$n[0].Sprite,"sn":"legFar"},{"a":2,"n":"legNear","t":4,"rt":$n[0].Sprite,"sn":"legNear"},{"a":2,"n":"name","t":4,"rt":$n[1].String,"sn":"name"},{"a":2,"n":"pose","t":4,"rt":UnitPose,"sn":"pose"},{"a":2,"n":"speed","t":4,"rt":$n[1].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"template","t":4,"rt":Unit,"sn":"template"}]}; }, $n);
    /*UnitDef end.*/

    /*PartPose start.*/
    $m("PartPose", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"active","t":4,"rt":$n[1].Boolean,"sn":"active","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"flipX","t":4,"rt":$n[1].Boolean,"sn":"flipX","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"flipY","t":4,"rt":$n[1].Boolean,"sn":"flipY","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"order","t":4,"rt":$n[1].Int32,"sn":"order","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"pos","t":4,"rt":$n[0].Vector3,"sn":"pos"},{"a":2,"n":"rot","t":4,"rt":$n[0].Quaternion,"sn":"rot"},{"a":2,"n":"scale","t":4,"rt":$n[0].Vector3,"sn":"scale"},{"a":2,"n":"sprite","t":4,"rt":$n[0].Sprite,"sn":"sprite"}]}; }, $n);
    /*PartPose end.*/

    /*UnitPose start.*/
    $m("UnitPose", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"armBack","t":4,"rt":PartPose,"sn":"armBack"},{"a":2,"n":"armFront","t":4,"rt":PartPose,"sn":"armFront"},{"a":2,"n":"body","t":4,"rt":PartPose,"sn":"body"},{"a":2,"n":"extra","t":4,"rt":PartPose,"sn":"extra"},{"a":2,"n":"hand","t":4,"rt":PartPose,"sn":"hand"},{"a":2,"n":"head","t":4,"rt":PartPose,"sn":"head"},{"a":2,"n":"hipFar","t":4,"rt":PartPose,"sn":"hipFar"},{"a":2,"n":"hipNear","t":4,"rt":PartPose,"sn":"hipNear"},{"a":2,"n":"hpRoot","t":4,"rt":PartPose,"sn":"hpRoot"},{"a":2,"n":"legFar","t":4,"rt":PartPose,"sn":"legFar"},{"a":2,"n":"legNear","t":4,"rt":PartPose,"sn":"legNear"},{"a":2,"n":"rigScale","t":4,"rt":$n[1].Single,"sn":"rigScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"shoulderBack","t":4,"rt":PartPose,"sn":"shoulderBack"},{"a":2,"n":"shoulderFront","t":4,"rt":PartPose,"sn":"shoulderFront"},{"a":2,"n":"valid","t":4,"rt":$n[1].Boolean,"sn":"valid","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"weaponOrder","t":4,"rt":$n[1].Int32,"sn":"weaponOrder","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*UnitPose end.*/

    /*WeaponDef start.*/
    $m("WeaponDef", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"angle","t":4,"rt":$n[1].Single,"sn":"angle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bulletColor","t":4,"rt":$n[0].Color,"sn":"bulletColor"},{"a":2,"n":"bulletSize","t":4,"rt":$n[1].Single,"sn":"bulletSize","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bulletSpeed","t":4,"rt":$n[1].Single,"sn":"bulletSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"cooldown","t":4,"rt":$n[1].Single,"sn":"cooldown","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"damage","t":4,"rt":$n[1].Single,"sn":"damage","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"grip","t":4,"rt":$n[1].Single,"sn":"grip","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"isNew","t":4,"rt":$n[1].Boolean,"sn":"isNew","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"length","t":4,"rt":$n[1].Single,"sn":"length","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"muzzleY","t":4,"rt":$n[1].Single,"sn":"muzzleY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"name","t":4,"rt":$n[1].String,"sn":"name"},{"a":2,"n":"range","t":4,"rt":$n[1].Single,"sn":"range","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"ranged","t":4,"rt":$n[1].Boolean,"sn":"ranged","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"sfx","t":4,"rt":$n[0].AudioClip,"sn":"sfx"},{"a":2,"n":"sprite","t":4,"rt":$n[0].Sprite,"sn":"sprite"}]}; }, $n);
    /*WeaponDef end.*/

    /*GameFlow start.*/
    $m("GameFlow", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"ApplyLayout","t":8,"pi":[{"n":"sw","pt":$n[1].Int32,"ps":0},{"n":"sh","pt":$n[1].Int32,"ps":1}],"sn":"ApplyLayout","rt":$n[1].Void,"p":[$n[1].Int32,$n[1].Int32]},{"a":1,"n":"CountAlive","t":8,"pi":[{"n":"team","pt":$n[1].Int32,"ps":0}],"sn":"CountAlive","rt":$n[1].Int32,"p":[$n[1].Int32],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"CountNeutral","t":8,"pi":[{"n":"armedOnly","pt":$n[1].Boolean,"ps":0}],"sn":"CountNeutral","rt":$n[1].Int32,"p":[$n[1].Boolean],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"EndGame","t":8,"sn":"EndGame","rt":$n[1].Void},{"a":1,"n":"ExplodeBarrel","t":8,"sn":"ExplodeBarrel","rt":$n[1].Void},{"a":2,"n":"FindEnemy","t":8,"pi":[{"n":"me","pt":Unit,"ps":0}],"sn":"FindEnemy","rt":Unit,"p":[Unit]},{"a":2,"n":"FireBullet","t":8,"pi":[{"n":"target","pt":Unit,"ps":0},{"n":"from","pt":$n[0].Vector3,"ps":1},{"n":"dmg","pt":$n[1].Single,"ps":2},{"n":"w","pt":WeaponDef,"ps":3}],"sn":"FireBullet","rt":$n[1].Void,"p":[Unit,$n[0].Vector3,$n[1].Single,WeaponDef]},{"a":1,"n":"FirstUnarmed","t":8,"sn":"FirstUnarmed","rt":Unit},{"a":1,"n":"HandleInput","t":8,"sn":"HandleInput","rt":$n[1].Void},{"a":1,"n":"HpFrac","t":8,"pi":[{"n":"team","pt":$n[1].Int32,"ps":0}],"sn":"HpFrac","rt":$n[1].Single,"p":[$n[1].Int32],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Layout","t":8,"sn":"Layout","rt":$n[1].Void},{"a":1,"n":"NeutralAt","t":8,"pi":[{"n":"w","pt":$n[0].Vector3,"ps":0}],"sn":"NeutralAt","rt":Unit,"p":[$n[0].Vector3]},{"a":1,"n":"OnFightButton","t":8,"sn":"OnFightButton","rt":$n[1].Void},{"a":1,"n":"PickUnit","t":8,"pi":[{"n":"side","pt":$n[1].Int32,"ps":0},{"n":"i","pt":$n[1].Int32,"ps":1}],"sn":"PickUnit","rt":$n[1].Void,"p":[$n[1].Int32,$n[1].Int32]},{"a":1,"n":"PickWeapon","t":8,"pi":[{"n":"i","pt":$n[1].Int32,"ps":0}],"sn":"PickWeapon","rt":$n[1].Void,"p":[$n[1].Int32]},{"a":1,"n":"PlaceZone","t":8,"pi":[{"n":"sr","pt":$n[0].SpriteRenderer,"ps":0},{"n":"r","pt":$n[0].Rect,"ps":1}],"sn":"PlaceZone","rt":$n[1].Void,"p":[$n[0].SpriteRenderer,$n[0].Rect]},{"a":2,"n":"PlaySfx","t":8,"pi":[{"n":"c","pt":$n[0].AudioClip,"ps":0}],"sn":"PlaySfx","rt":$n[1].Void,"p":[$n[0].AudioClip]},{"a":2,"n":"PlaySfxGated","t":8,"pi":[{"n":"c","pt":$n[0].AudioClip,"ps":0}],"sn":"PlaySfxGated","rt":$n[1].Void,"p":[$n[0].AudioClip]},{"a":1,"n":"PointerOverUI","t":8,"sn":"PointerOverUI","rt":$n[1].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"ReadyToFight","t":8,"sn":"ReadyToFight","rt":$n[1].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"RefreshSelection","t":8,"sn":"RefreshSelection","rt":$n[1].Void},{"a":1,"n":"ResolveBattle","t":8,"pi":[{"n":"a","pt":$n[1].Int32,"ps":0},{"n":"b","pt":$n[1].Int32,"ps":1}],"sn":"ResolveBattle","rt":$n[2].IEnumerator,"p":[$n[1].Int32,$n[1].Int32]},{"a":1,"n":"SetPanels","t":8,"pi":[{"n":"inset","pt":$n[1].Single,"ps":0},{"n":"y","pt":$n[1].Single,"ps":1}],"sn":"SetPanels","rt":$n[1].Void,"p":[$n[1].Single,$n[1].Single]},{"a":1,"n":"SetZoneAlpha","t":8,"pi":[{"n":"sr","pt":$n[0].SpriteRenderer,"ps":0},{"n":"a","pt":$n[1].Single,"ps":1}],"sn":"SetZoneAlpha","rt":$n[1].Void,"p":[$n[0].SpriteRenderer,$n[1].Single]},{"a":1,"n":"SideEnabled","t":8,"pi":[{"n":"side","pt":$n[1].Int32,"ps":0}],"sn":"SideEnabled","rt":$n[1].Boolean,"p":[$n[1].Int32],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Spawn","t":8,"pi":[{"n":"x","pt":$n[1].Single,"ps":0}],"sn":"Spawn","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"a":1,"n":"StartFight","t":8,"sn":"StartFight","rt":$n[1].Void},{"a":1,"n":"TickBattle","t":8,"sn":"TickBattle","rt":$n[1].Void},{"a":1,"n":"UIEdge","t":8,"pi":[{"n":"t","pt":$n[0].Transform,"ps":0}],"sn":"UIEdge","rt":$n[0].Vector2,"p":[$n[0].Transform]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":1,"n":"UpdateFx","t":8,"sn":"UpdateFx","rt":$n[1].Void},{"a":1,"n":"UpdateHint","t":8,"sn":"UpdateHint","rt":$n[1].Void},{"a":1,"n":"WeaponEnabled","t":8,"sn":"WeaponEnabled","rt":$n[1].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"ZoneScreen","t":8,"pi":[{"n":"z","pt":$n[0].Rect,"ps":0}],"sn":"ZoneScreen","rt":$n[0].Vector2,"p":[$n[0].Rect]},{"a":1,"n":"all","t":4,"rt":$n[3].List$1(Unit),"sn":"all","ro":true},{"at":[new UnityEngine.HeaderAttribute("Luna Playground (m\u1ee5c m\u1eb7c \u0111\u1ecbnh)"),new UnityEngine.LunaPlaygroundFieldAttribute("Time End", 0, null, false, null)],"a":2,"n":"autoStoreTime","t":4,"rt":$n[1].Single,"sn":"autoStoreTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Explosive barrel")],"a":2,"n":"barrel","t":4,"rt":$n[0].SpriteRenderer,"sn":"barrel"},{"a":2,"n":"barrelDamage","t":4,"rt":$n[1].Single,"sn":"barrelDamage","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"barrelExploded","t":4,"rt":$n[1].Boolean,"sn":"barrelExploded","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"barrelRadius","t":4,"rt":$n[1].Single,"sn":"barrelRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"barrelTrigger","t":4,"rt":$n[1].Single,"sn":"barrelTrigger","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"battle","t":4,"rt":$n[1].Boolean,"sn":"battle","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"battleT","t":4,"rt":$n[1].Single,"sn":"battleT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"battleTimeout","t":4,"rt":$n[1].Single,"sn":"battleTimeout","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bg","t":4,"rt":$n[0].Transform,"sn":"bg"},{"a":2,"n":"bgFloorFromCenter","t":4,"rt":$n[1].Single,"sn":"bgFloorFromCenter","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bgHalfWidth","t":4,"rt":$n[1].Single,"sn":"bgHalfWidth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bgHeightAboveFloor","t":4,"rt":$n[1].Single,"sn":"bgHeightAboveFloor","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bgm","t":4,"rt":$n[0].AudioSource,"sn":"bgm"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BGM", 1, null)],"a":2,"n":"bgmClip","t":4,"rt":$n[0].AudioClip,"sn":"bgmClip"},{"a":2,"n":"bullets","t":4,"rt":System.Array.type(Bullet),"sn":"bullets"},{"at":[new UnityEngine.HeaderAttribute("Scene")],"a":2,"n":"cam","t":4,"rt":$n[0].Camera,"sn":"cam"},{"a":1,"n":"camBase","t":4,"rt":$n[0].Vector3,"sn":"camBase"},{"at":[new UnityEngine.HeaderAttribute("UI")],"a":2,"n":"canvasRect","t":4,"rt":$n[0].RectTransform,"sn":"canvasRect"},{"a":2,"n":"clickClip","t":4,"rt":$n[0].AudioClip,"sn":"clickClip"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("CTA End 1", 3, null, false, null)],"a":2,"n":"ctaEnd1","t":4,"rt":$n[1].Boolean,"sn":"ctaEnd1","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("CTA To Fight 1", 2, null, false, null)],"a":2,"n":"ctaFight1","t":4,"rt":$n[1].Boolean,"sn":"ctaFight1","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("CTA To Fight 2", 4, null, false, null)],"a":2,"n":"ctaFight2","t":4,"rt":$n[1].Boolean,"sn":"ctaFight2","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("CTA Choose Weapon", 5, null, false, null)],"a":2,"n":"ctaWeapon","t":4,"rt":$n[1].Boolean,"sn":"ctaWeapon","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"deathClip","t":4,"rt":$n[0].AudioClip,"sn":"deathClip"},{"a":2,"n":"dropClip","t":4,"rt":$n[0].AudioClip,"sn":"dropClip"},{"a":2,"n":"endCard","t":4,"rt":$n[0].GameObject,"sn":"endCard"},{"a":1,"n":"ended","t":4,"rt":$n[1].Boolean,"sn":"ended","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"explodeClip","t":4,"rt":$n[0].AudioClip,"sn":"explodeClip"},{"a":2,"n":"fightClip","t":4,"rt":$n[0].AudioClip,"sn":"fightClip"},{"a":2,"n":"fxInner","t":4,"rt":$n[0].SpriteRenderer,"sn":"fxInner"},{"a":2,"n":"fxOuter","t":4,"rt":$n[0].SpriteRenderer,"sn":"fxOuter"},{"a":1,"n":"fxT","t":4,"rt":$n[1].Single,"sn":"fxT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"groundY","t":4,"rt":$n[1].Single,"sn":"groundY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hand","t":4,"rt":$n[0].RectTransform,"sn":"hand"},{"a":1,"n":"hintDir","t":4,"rt":$n[1].Int32,"sn":"hintDir","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"hintNeutral","t":4,"rt":$n[1].Int32,"sn":"hintNeutral","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"hintWeapon","t":4,"rt":$n[1].Int32,"sn":"hintWeapon","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"hitClip","t":4,"rt":$n[0].AudioClip,"sn":"hitClip"},{"a":2,"n":"hostileButtons","t":4,"rt":System.Array.type(UnityEngine.UI.Button),"sn":"hostileButtons"},{"a":2,"n":"hostileDefs","t":4,"rt":System.Array.type(UnitDef),"sn":"hostileDefs"},{"a":2,"n":"hostilePanel","t":4,"rt":$n[0].CanvasGroup,"sn":"hostilePanel"},{"a":2,"n":"hostileSel","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"hostileSel"},{"a":2,"n":"hostileUnits","t":4,"rt":System.Array.type(Unit),"sn":"hostileUnits"},{"a":2,"n":"humanSpawnClip","t":4,"rt":$n[0].AudioClip,"sn":"humanSpawnClip"},{"a":1,"n":"lastH","t":4,"rt":$n[1].Int32,"sn":"lastH","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"lastW","t":4,"rt":$n[1].Int32,"sn":"lastW","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"ledgeY","t":4,"rt":$n[1].Single,"sn":"ledgeY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Config")],"a":2,"n":"maxSpawn","t":4,"rt":$n[1].Int32,"sn":"maxSpawn","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"neutralButtons","t":4,"rt":System.Array.type(UnityEngine.UI.Button),"sn":"neutralButtons"},{"a":2,"n":"neutralDefs","t":4,"rt":System.Array.type(UnitDef),"sn":"neutralDefs"},{"a":2,"n":"neutralPanel","t":4,"rt":$n[0].CanvasGroup,"sn":"neutralPanel"},{"a":2,"n":"neutralSel","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"neutralSel"},{"a":2,"n":"neutralUnits","t":4,"rt":System.Array.type(Unit),"sn":"neutralUnits"},{"a":1,"n":"phase","t":4,"rt":$n[1].Int32,"sn":"phase","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"pickWeaponClip","t":4,"rt":$n[0].AudioClip,"sn":"pickWeaponClip"},{"a":1,"n":"playTime","t":4,"rt":$n[1].Single,"sn":"playTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"punchClip","t":4,"rt":$n[0].AudioClip,"sn":"punchClip"},{"a":1,"n":"resolving","t":4,"rt":$n[1].Boolean,"sn":"resolving","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"resultText","t":4,"rt":$n[4].Text,"sn":"resultText"},{"a":1,"n":"resultWait","t":4,"rt":$n[0].WaitForSeconds,"sn":"resultWait"},{"a":2,"n":"scpSpawnClip","t":4,"rt":$n[0].AudioClip,"sn":"scpSpawnClip"},{"a":1,"n":"selSide","t":4,"rt":$n[1].Int32,"sn":"selSide","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"selUnit","t":4,"rt":$n[1].Int32,"sn":"selUnit","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.HeaderAttribute("Audio")],"a":2,"n":"sfx","t":4,"rt":$n[0].AudioSource,"sn":"sfx"},{"a":1,"n":"sfxGate","t":4,"rt":$n[1].Single,"sn":"sfxGate","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"shakeT","t":4,"rt":$n[1].Single,"sn":"shakeT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"spawnedH","t":4,"rt":$n[1].Int32,"sn":"spawnedH","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"spawnedN","t":4,"rt":$n[1].Int32,"sn":"spawnedN","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"started","t":4,"rt":$n[1].Boolean,"sn":"started","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"tapToFight","t":4,"rt":$n[0].GameObject,"sn":"tapToFight"},{"a":2,"n":"top","t":4,"rt":Unit,"sn":"top"},{"at":[new UnityEngine.HeaderAttribute("Data")],"a":2,"n":"topDef","t":4,"rt":UnitDef,"sn":"topDef"},{"a":2,"n":"topWeapon","t":4,"rt":WeaponDef,"sn":"topWeapon"},{"a":2,"n":"topX","t":4,"rt":$n[1].Single,"sn":"topX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"weaponButtons","t":4,"rt":System.Array.type(UnityEngine.UI.Button),"sn":"weaponButtons"},{"a":1,"n":"weaponGroup","t":4,"rt":$n[0].CanvasGroup,"sn":"weaponGroup"},{"a":1,"n":"weaponIdx","t":4,"rt":$n[1].Int32,"sn":"weaponIdx","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"weaponPanel","t":4,"rt":$n[0].RectTransform,"sn":"weaponPanel"},{"a":2,"n":"weaponSel","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"weaponSel"},{"a":2,"n":"weapons","t":4,"rt":System.Array.type(WeaponDef),"sn":"weapons"},{"a":2,"n":"winClip","t":4,"rt":$n[0].AudioClip,"sn":"winClip"},{"a":1,"n":"zoneH","t":4,"rt":$n[0].Rect,"sn":"zoneH"},{"a":2,"n":"zoneHostile","t":4,"rt":$n[0].SpriteRenderer,"sn":"zoneHostile"},{"a":1,"n":"zoneHostileDone","t":4,"rt":$n[1].Boolean,"sn":"zoneHostileDone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"zoneN","t":4,"rt":$n[0].Rect,"sn":"zoneN"},{"a":2,"n":"zoneNeutral","t":4,"rt":$n[0].SpriteRenderer,"sn":"zoneNeutral"},{"a":1,"n":"zoneNeutralDone","t":4,"rt":$n[1].Boolean,"sn":"zoneNeutralDone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*GameFlow end.*/

    /*LunaBridge start.*/
    $m("LunaBridge", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"GameEnded","is":true,"t":8,"sn":"GameEnded","rt":$n[1].Void},{"a":2,"n":"GameStarted","is":true,"t":8,"sn":"GameStarted","rt":$n[1].Void},{"a":2,"n":"InstallFullGame","is":true,"t":8,"sn":"InstallFullGame","rt":$n[1].Void},{"a":1,"n":"ended","is":true,"t":4,"rt":$n[1].Boolean,"sn":"ended","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"started","is":true,"t":4,"rt":$n[1].Boolean,"sn":"started","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*LunaBridge end.*/

    /*TextOutline start.*/
    $m("TextOutline", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[1].Void},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[1].Void},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[1].Void},{"a":1,"n":"Show","t":8,"pi":[{"n":"on","pt":$n[1].Boolean,"ps":0}],"sn":"Show","rt":$n[1].Void,"p":[$n[1].Boolean]},{"a":2,"n":"copies","t":4,"rt":System.Array.type(UnityEngine.UI.Text),"sn":"copies"},{"a":2,"n":"source","t":4,"rt":$n[4].Text,"sn":"source"}]}; }, $n);
    /*TextOutline end.*/

    /*Unit start.*/
    $m("Unit", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Animate","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"Animate","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"ApplyPose","t":8,"pi":[{"n":"p","pt":UnitPose,"ps":0}],"sn":"ApplyPose","rt":$n[1].Void,"p":[UnitPose]},{"a":1,"n":"Attack","t":8,"sn":"Attack","rt":$n[1].Void},{"a":2,"n":"AutoLayout","t":8,"pi":[{"n":"d","pt":UnitDef,"ps":0}],"sn":"AutoLayout","rt":$n[1].Void,"p":[UnitDef]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[1].Void},{"a":1,"n":"Die","t":8,"pi":[{"n":"dirX","pt":$n[1].Single,"ps":0}],"sn":"Die","rt":$n[1].Void,"p":[$n[1].Single]},{"a":2,"n":"GiveWeapon","t":8,"pi":[{"n":"w","pt":WeaponDef,"ps":0},{"n":"drop","pt":$n[1].Boolean,"ps":1}],"sn":"GiveWeapon","rt":$n[1].Void,"p":[WeaponDef,$n[1].Boolean]},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[1].Void},{"a":1,"n":"MuzzlePos","t":8,"sn":"MuzzlePos","rt":$n[0].Vector3},{"a":2,"n":"Push","t":8,"pi":[{"n":"vel","pt":$n[1].Single,"ps":0}],"sn":"Push","rt":$n[1].Void,"p":[$n[1].Single]},{"a":2,"n":"RefreshHp","t":8,"sn":"RefreshHp","rt":$n[1].Void},{"a":2,"n":"Revive","t":8,"sn":"Revive","rt":$n[1].Void},{"a":1,"n":"SetSR","t":8,"pi":[{"n":"dst","pt":$n[0].SpriteRenderer,"ps":0},{"n":"p","pt":PartPose,"ps":1}],"sn":"SetSR","rt":$n[1].Void,"p":[$n[0].SpriteRenderer,PartPose]},{"a":1,"n":"SetT","t":8,"pi":[{"n":"dst","pt":$n[0].Transform,"ps":0},{"n":"p","pt":PartPose,"ps":1}],"sn":"SetT","rt":$n[1].Void,"p":[$n[0].Transform,PartPose]},{"a":1,"n":"SetTint","t":8,"pi":[{"n":"c","pt":$n[0].Color,"ps":0}],"sn":"SetTint","rt":$n[1].Void,"p":[$n[0].Color]},{"a":2,"n":"Setup","t":8,"pi":[{"n":"d","pt":UnitDef,"ps":0},{"n":"teamId","pt":$n[1].Int32,"ps":1},{"n":"pos","pt":$n[0].Vector3,"ps":2}],"sn":"Setup","rt":$n[1].Void,"p":[UnitDef,$n[1].Int32,$n[0].Vector3]},{"a":1,"n":"StoreRest","t":8,"sn":"StoreRest","rt":$n[1].Void},{"a":2,"n":"TakeHit","t":8,"pi":[{"n":"dmg","pt":$n[1].Single,"ps":0},{"n":"dirX","pt":$n[1].Single,"ps":1}],"sn":"TakeHit","rt":$n[1].Void,"p":[$n[1].Single,$n[1].Single]},{"a":1,"n":"Think","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"Think","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":1,"n":"UpdateDeath","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"UpdateDeath","rt":$n[1].Void,"p":[$n[1].Single]},{"a":2,"n":"Chest","t":16,"rt":$n[0].Vector3,"g":{"a":2,"n":"get_Chest","t":8,"rt":$n[0].Vector3,"fg":"Chest"},"fn":"Chest"},{"a":2,"n":"Height","t":16,"rt":$n[1].Single,"g":{"a":2,"n":"get_Height","t":8,"rt":$n[1].Single,"fg":"Height","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"Height"},{"a":1,"n":"aimPitch","t":4,"rt":$n[1].Single,"sn":"aimPitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"alive","t":4,"rt":$n[1].Boolean,"sn":"alive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"armBack","t":4,"rt":$n[0].SpriteRenderer,"sn":"armBack"},{"a":2,"n":"armFront","t":4,"rt":$n[0].SpriteRenderer,"sn":"armFront"},{"a":1,"n":"attackT","t":4,"rt":$n[1].Single,"sn":"attackT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"baseScale","t":4,"rt":$n[1].Single,"sn":"baseScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"body","t":4,"rt":$n[0].SpriteRenderer,"sn":"body"},{"a":1,"n":"cooldownT","t":4,"rt":$n[1].Single,"sn":"cooldownT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"deathT","t":4,"rt":$n[1].Single,"sn":"deathT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"dieDir","t":4,"rt":$n[1].Single,"sn":"dieDir","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"dmgMul","t":4,"rt":$n[1].Single,"sn":"dmgMul","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"dropFrom","t":4,"rt":$n[0].Vector3,"sn":"dropFrom"},{"a":1,"n":"dropT","t":4,"rt":$n[1].Single,"sn":"dropT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"extra","t":4,"rt":$n[0].SpriteRenderer,"sn":"extra"},{"a":1,"n":"facing","t":4,"rt":$n[1].Single,"sn":"facing","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"flashT","t":4,"rt":$n[1].Single,"sn":"flashT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"flow","t":4,"rt":GameFlow,"sn":"flow"},{"a":2,"n":"hand","t":4,"rt":$n[0].Transform,"sn":"hand"},{"a":2,"n":"head","t":4,"rt":$n[0].SpriteRenderer,"sn":"head"},{"a":1,"n":"height","t":4,"rt":$n[1].Single,"sn":"height","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hipFar","t":4,"rt":$n[0].Transform,"sn":"hipFar"},{"a":2,"n":"hipNear","t":4,"rt":$n[0].Transform,"sn":"hipNear"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"homePos","t":4,"rt":$n[0].Vector3,"sn":"homePos"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"hp","t":4,"rt":$n[1].Single,"sn":"hp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hpFill","t":4,"rt":$n[0].Transform,"sn":"hpFill"},{"a":2,"n":"hpFillRenderer","t":4,"rt":$n[0].SpriteRenderer,"sn":"hpFillRenderer"},{"a":2,"n":"hpRoot","t":4,"rt":$n[0].Transform,"sn":"hpRoot"},{"a":1,"n":"knockVel","t":4,"rt":$n[1].Single,"sn":"knockVel","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"legFar","t":4,"rt":$n[0].SpriteRenderer,"sn":"legFar"},{"a":2,"n":"legNear","t":4,"rt":$n[0].SpriteRenderer,"sn":"legNear"},{"a":1,"n":"limbA","t":4,"rt":$n[1].Single,"sn":"limbA","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"limbB","t":4,"rt":$n[1].Single,"sn":"limbB","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"limbC","t":4,"rt":$n[1].Single,"sn":"limbC","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"limbD","t":4,"rt":$n[1].Single,"sn":"limbD","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"maxHp","t":4,"rt":$n[1].Single,"sn":"maxHp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"meleeTarget","t":4,"rt":Unit,"sn":"meleeTarget"},{"a":1,"n":"myRange","t":4,"rt":$n[1].Single,"sn":"myRange","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"orderBase","t":4,"rt":$n[1].Int32,"sn":"orderBase","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"parts","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"parts"},{"a":1,"n":"pendingMelee","t":4,"rt":$n[1].Single,"sn":"pendingMelee","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"restHipFar","t":4,"rt":$n[0].Quaternion,"sn":"restHipFar"},{"a":1,"n":"restHipNear","t":4,"rt":$n[0].Quaternion,"sn":"restHipNear"},{"a":1,"n":"restShBack","t":4,"rt":$n[0].Quaternion,"sn":"restShBack"},{"a":1,"n":"restShFront","t":4,"rt":$n[0].Quaternion,"sn":"restShFront"},{"a":1,"n":"retargetT","t":4,"rt":$n[1].Single,"sn":"retargetT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"rig","t":4,"rt":$n[0].Transform,"sn":"rig"},{"a":2,"n":"shoulderBack","t":4,"rt":$n[0].Transform,"sn":"shoulderBack"},{"a":2,"n":"shoulderFront","t":4,"rt":$n[0].Transform,"sn":"shoulderFront"},{"a":1,"n":"spawnT","t":4,"rt":$n[1].Single,"sn":"spawnT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"speed","t":4,"rt":$n[1].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"stationary","t":4,"rt":$n[1].Boolean,"sn":"stationary","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"t","t":4,"rt":$n[1].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"target","t":4,"rt":Unit,"sn":"target"},{"a":2,"n":"team","t":4,"rt":$n[1].Int32,"sn":"team","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"tinted","t":4,"rt":$n[1].Boolean,"sn":"tinted","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"walking","t":4,"rt":$n[1].Boolean,"sn":"walking","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"weapon","t":4,"rt":$n[0].SpriteRenderer,"sn":"weapon"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"weaponDef","t":4,"rt":WeaponDef,"sn":"weaponDef"},{"a":1,"n":"weaponRestPos","t":4,"rt":$n[0].Vector3,"sn":"weaponRestPos"},{"a":1,"n":"weaponRestRot","t":4,"rt":$n[0].Quaternion,"sn":"weaponRestRot"}]}; }, $n);
    /*Unit end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    }});
