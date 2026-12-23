if ( TRACE ) { TRACE( JSON.parse( '["DuelFighter#init","DuelFighter#AtlasRect","DuelFighter#init","DuelFighter#ApplySkin","DuelFighter#Position","DuelFighter#FocusPosition","DuelFighter#BreakPart","DuelFighter#Artwork","DuelFighter#Contact","DuelFighter#ResetRig","DuelFighter#AtJoint","DuelFighter#SetWideStance","DuelFighter#Rotate","DuelFighter#Grab","DuelFighter#Pull","DuelFighter#Release","DuelFighter#Freeze","DuelFighter#Crouch","DuelFighter#ApplyPull","DuelFighter#Balance","DuelFighter#Support","DuelFighter#Spring","DuelFighter#KnockBack","DuelFighter#LivePart","DuelFighter#FallIntoPit","DuelFighter#SampleTrail","DuelFighter#LateUpdate","DuelHitVfx#init","DuelHitVfx#Columns","DuelHitVfx#init","DuelHitVfx#ResetArena","DuelHitVfx#Spray","DuelHitVfx#Shatter","DuelHitVfx#FixedUpdate","DuelHitVfx.Drop#init","DuelPools#SurfaceY#get","DuelPools#init","DuelPools#OnEnable","DuelPools#OnDisable","DuelPools#Update","DuelPools#Immerse","DuelPools#BreakOnEntry","DuelPools#Emit","DuelPools.Chunk#getDefaultValue","DuelPools.Chunk#init","DuelPools.Chunk#ctor","DuelPools.Chunk#getHashCode","DuelPools.Chunk#equals","DuelPools.Chunk#$clone","DuelPools.Surface#ctor","DuelPools.Surface#Dissolve","DuelPools.Surface#Upload","DuelSwipe#ArenaPoint","DuelSwipe#OnPointerDown","DuelSwipe#OnDrag","DuelSwipe#OnPointerUp","DuelSwipe#OnDisable","GameController#SwipeProgress","GameController#Rival#get","GameController#FinalMove#get","GameController#init","GameController#Start","GameController#StartRound","GameController#ChangePhase","GameController#RestoreSpeed","GameController#OnDisable","GameController#Guide","GameController#ToWorld","GameController#BeginPull","GameController#Drag","GameController#EndPull","GameController#OnGestureReleased","GameController#CancelPull","GameController#Approach","GameController#FixedUpdate","GameController#PlayStrike","GameController#ResolveContact","GameController#BeginFight","GameController#Finish","GameController#UpdateFall","GameController#Impact","GameController#FrameArena","GameController#LateUpdate","GameController.FighterSkin#init","LayoutController#init","LayoutController#OnEnable","LayoutController#LateUpdate","LayoutController#FitCanvas","LunaController#init","LunaController#PlayerSkinForRound","LunaController#AttackDelayForRound","LunaController#Awake","LunaController#Start","LunaController#ApplyBackground","LunaController#Update","LunaController#OnGestureReleased","LunaController#ShowEndUI","LunaController#ShowEndCard","LunaController#OpenStore"]' ) ); }
/**
 * @version 1.0.9853.24801
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*DuelFighter start.*/
    Bridge.define("DuelFighter", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Body: 0,
                Head: 0,
                Arm: 0,
                Leg: 0,
                StandingY: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "DuelFighter#init", this ); }

                    this.Body = 0;
                    this.Head = 1;
                    this.Arm = 2;
                    this.Leg = 4;
                    this.StandingY = -0.17;
                }
            },
            methods: {
                /*DuelFighter.AtlasRect:static start.*/
                AtlasRect: function (sprite) {
if ( TRACE ) { TRACE( "DuelFighter#AtlasRect", this ); }

                    var $t;
                    var rect = sprite.rect.$clone();
                    var uv = sprite.uv;
                    var left = 1, bottom = 1;
                    $t = Bridge.getEnumerator(uv);
                    try {
                        while ($t.moveNext()) {
                            var point = $t.Current.$clone();
                            left = UnityEngine.Mathf.Min(left, point.x);
                            bottom = UnityEngine.Mathf.Min(bottom, point.y);
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    rect.x = Math.round(left * sprite.texture.width);
                    rect.y = Math.round(bottom * sprite.texture.height);
                    return rect.$clone();
                },
                /*DuelFighter.AtlasRect:static end.*/


            }
        },
        fields: {
            parts: null,
            artwork: null,
            afterimages: null,
            trailInterval: 0,
            trailMinSpeed: 0,
            trailTime: 0,
            lastPosition: null,
            lastAngle: null,
            facing: 0,
            pullStrength: 0,
            joints: null,
            shapes: null,
            grabbed: 0,
            target: null,
            pausedVelocity: null,
            pausedSpin: null,
            paused: false,
            ContactPoint: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "DuelFighter#init", this ); }

                this.target = new UnityEngine.Vector2();
                this.ContactPoint = new UnityEngine.Vector2();
                this.trailInterval = 0.032;
                this.trailMinSpeed = 1.65;
                this.pullStrength = 180.0;
                this.grabbed = -1;
            }
        },
        methods: {
            /*DuelFighter.ApplySkin start.*/
            ApplySkin: function (sprites) {
if ( TRACE ) { TRACE( "DuelFighter#ApplySkin", this ); }

                // Body, head, left/right arms, left/right legs, in physics rig order.
                for (var i = 0; i < this.artwork.length; i = (i + 1) | 0) {
                    var sprite = sprites[i];
                    this.artwork[i].GetComponent(UnityEngine.UI.Image).sprite = sprite;
                    this.artwork[i].sizeDelta = sprite.rect.size.$clone().scale( 1.2 );
                    for (var j = i; j < this.afterimages.length; j = (j + this.artwork.length) | 0) {
                        this.afterimages[j].GetComponent(UnityEngine.UI.Image).sprite = sprite;
                        this.afterimages[j].sizeDelta = this.artwork[i].sizeDelta.$clone();
                    }
                }
            },
            /*DuelFighter.ApplySkin end.*/

            /*DuelFighter.Position start.*/
            Position: function (index) {
if ( TRACE ) { TRACE( "DuelFighter#Position", this ); }

                return this.parts[index].position.$clone();
            },
            /*DuelFighter.Position end.*/

            /*DuelFighter.FocusPosition start.*/
            FocusPosition: function () {
if ( TRACE ) { TRACE( "DuelFighter#FocusPosition", this ); }

                if (this.parts[DuelFighter.Body].gameObject.activeSelf) {
                    return this.Position(DuelFighter.Body);
                }
                var center = pc.Vec2.ZERO.clone();
                var count = 0;
                for (var i = DuelFighter.Head; i < this.parts.length; i = (i + 1) | 0) {
                    if (!this.parts[i].gameObject.activeSelf) {
                        continue;
                    }
                    center = center.$clone().add( this.Position(i) );
                    count = (count + 1) | 0;
                }
                return count > 0 ? center.$clone().scale( 1.0 / ( count ) ) : UnityEngine.Vector2.FromVector3(this.parts[DuelFighter.Body].transform.position);
            },
            /*DuelFighter.FocusPosition end.*/

            /*DuelFighter.BreakPart start.*/
            BreakPart: function (index) {
if ( TRACE ) { TRACE( "DuelFighter#BreakPart", this ); }

                for (var i = index; i < this.afterimages.length; i = (i + this.parts.length) | 0) {
                    this.afterimages[i].gameObject.SetActive(false);
                }
                for (var i1 = 0; i1 < this.joints.length; i1 = (i1 + 1) | 0) {
                    if (index === DuelFighter.Body || ((i1 + 1) | 0) === index) {
                        this.joints[i1].enabled = false;
                    }
                }
                this.parts[index].gameObject.SetActive(false);
                this.artwork[index].gameObject.SetActive(false);
            },
            /*DuelFighter.BreakPart end.*/

            /*DuelFighter.Artwork start.*/
            Artwork: function (index) {
if ( TRACE ) { TRACE( "DuelFighter#Artwork", this ); }

                return this.artwork[index];
            },
            /*DuelFighter.Artwork end.*/

            /*DuelFighter.Contact start.*/
            Contact: function (limb, other, first, end) {
if ( TRACE ) { TRACE( "DuelFighter#Contact", this ); }

                var center = this.Position(limb);
                var tip = center.$clone().add( this.Rotate(new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y ).scale( (this.shapes[limb].size.y * 0.5) ), this.parts[limb].rotation) );
                for (var i = first; i < end; i = (i + 1) | 0) {
                    var part = other.parts[i];
                    var half = other.shapes[i].size.$clone().scale( 0.5 );
                    for (var sample = 0; sample <= 2; sample = (sample + 1) | 0) {
                        var point = new pc.Vec2().lerp( center, tip, sample * 0.5 );
                        var local = this.Rotate(point.$clone().sub( part.position ), -part.rotation);
                        if (Math.abs(local.x) < half.x + 0.14 && Math.abs(local.y) < half.y + 0.14) {
                            local.x = Math.max(-half.x, Math.min(local.x, half.x));
                            local.y = Math.max(-half.y, Math.min(local.y, half.y));
                            this.ContactPoint = part.position.$clone().add( this.Rotate(local, part.rotation) );
                            return i;
                        }
                    }
                }
                return -1;
            },
            /*DuelFighter.Contact end.*/

            /*DuelFighter.ResetRig start.*/
            ResetRig: function (active) {
if ( TRACE ) { TRACE( "DuelFighter#ResetRig", this ); }

                var $t, $t1, $t2;
                $t = Bridge.getEnumerator(this.afterimages);
                try {
                    while ($t.moveNext()) {
                        var ghost = $t.Current;
                        ghost.gameObject.SetActive(false);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.trailTime = 0;
                if (this.lastPosition == null) {
                    this.lastPosition = System.Array.init(this.parts.length, function (){
                        return new UnityEngine.Vector2();
                    }, UnityEngine.Vector2);
                    this.lastAngle = System.Array.init(this.parts.length, 0, System.Single);
                    this.pausedVelocity = System.Array.init(this.parts.length, function (){
                        return new UnityEngine.Vector2();
                    }, UnityEngine.Vector2);
                    this.pausedSpin = System.Array.init(this.parts.length, 0, System.Single);
                }
                this.parts[0].transform.parent.gameObject.SetActive(active);
                this.gameObject.SetActive(active);
                this.grabbed = -1;
                if (!active) {
                    return;
                }
                $t1 = Bridge.getEnumerator(this.parts);
                try {
                    while ($t1.moveNext()) {
                        var piece = $t1.Current;
                        piece.gameObject.SetActive(true);
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
                this.Freeze(false);
                this.SetWideStance(false);
                var torso = new pc.Vec2( -1.05 * this.facing, DuelFighter.StandingY );
                for (var i = 0; i < this.parts.length; i = (i + 1) | 0) {
                    var part = this.parts[i];
                    this.artwork[i].gameObject.SetActive(true);
                    part.position = this.AtJoint(i, torso, 0);
                    part.rotation = 0;
                    this.lastPosition[i] = part.position.$clone();
                    this.lastAngle[i] = 0;
                    part.linearVelocity = pc.Vec2.ZERO.clone();
                    part.angularVelocity = 0;
                }
                $t2 = Bridge.getEnumerator(this.joints);
                try {
                    while ($t2.moveNext()) {
                        var joint = $t2.Current;
                        joint.enabled = true;
                    }
                } finally {
                    if (Bridge.is($t2, System.IDisposable)) {
                        $t2.System$IDisposable$Dispose();
                    }
                }
            },
            /*DuelFighter.ResetRig end.*/

            /*DuelFighter.AtJoint start.*/
            AtJoint: function (index, torso, angle) {
if ( TRACE ) { TRACE( "DuelFighter#AtJoint", this ); }

                if (index === DuelFighter.Body) {
                    return torso.$clone();
                }
                var joint = this.joints[((index - 1) | 0)];
                return torso.$clone().add( joint.connectedAnchor ).sub( this.Rotate(joint.anchor, angle) );
            },
            /*DuelFighter.AtJoint end.*/

            /*DuelFighter.SetWideStance start.*/
            SetWideStance: function (wide) {
if ( TRACE ) { TRACE( "DuelFighter#SetWideStance", this ); }

                for (var i = DuelFighter.Leg; i < this.parts.length; i = (i + 1) | 0) {
                    this.joints[((i - 1) | 0)].useLimits = !wide;
                }
            },
            /*DuelFighter.SetWideStance end.*/

            /*DuelFighter.Rotate start.*/
            Rotate: function (point, angle) {
if ( TRACE ) { TRACE( "DuelFighter#Rotate", this ); }

                var radians = angle * UnityEngine.Mathf.Deg2Rad;
                return new pc.Vec2( point.x * Math.cos(radians) - point.y * Math.sin(radians), point.y * Math.cos(radians) + point.x * Math.sin(radians) );
            },
            /*DuelFighter.Rotate end.*/

            /*DuelFighter.Grab start.*/
            Grab: function (point, first, end) {
if ( TRACE ) { TRACE( "DuelFighter#Grab", this ); }

                var nearest = first === DuelFighter.Leg ? 0.46 : first === DuelFighter.Arm ? 0.34 : 0.16;
                // A swipe in empty space controls the leading part shown by the guide.
                this.grabbed = first;
                for (var i = first; i < end; i = (i + 1) | 0) {
                    var local = this.Rotate(point.$clone().sub( this.parts[i].position ), -this.parts[i].rotation);
                    var half = this.shapes[i].size.$clone().scale( 0.5 );
                    var grip = new pc.Vec2( Math.max(-half.x, Math.min(local.x, half.x)), Math.max(-half.y, Math.min(local.y, half.y)) );
                    var distance = (local.$clone().sub( grip )).length() + 0.32 * Math.abs(local.x);
                    if (distance >= nearest) {
                        continue;
                    }
                    nearest = distance;
                    this.grabbed = i;
                }
                this.Freeze(false);
                this.parts[this.grabbed].gravityScale = 0;
                this.target = this.parts[this.grabbed].position.$clone();
                return this.grabbed;
            },
            /*DuelFighter.Grab end.*/

            /*DuelFighter.Pull start.*/
            Pull: function (point) {
if ( TRACE ) { TRACE( "DuelFighter#Pull", this ); }

                this.target = point.$clone();
            },
            /*DuelFighter.Pull end.*/

            /*DuelFighter.Release start.*/
            Release: function () {
if ( TRACE ) { TRACE( "DuelFighter#Release", this ); }

                if (this.grabbed >= 0) {
                    this.parts[this.grabbed].gravityScale = 1;
                }
                this.grabbed = -1;
            },
            /*DuelFighter.Release end.*/

            /*DuelFighter.Freeze start.*/
            Freeze: function (frozen) {
if ( TRACE ) { TRACE( "DuelFighter#Freeze", this ); }

                if (this.paused === frozen) {
                    return;
                }
                this.paused = frozen;
                for (var i = 0; i < this.parts.length; i = (i + 1) | 0) {
                    var part = this.parts[i];
                    if (frozen) {
                        this.pausedVelocity[i] = part.linearVelocity.$clone();
                        this.pausedSpin[i] = part.angularVelocity;
                    }
                    part.bodyType = frozen ? UnityEngine.RigidbodyType2D.Kinematic : UnityEngine.RigidbodyType2D.Dynamic;
                    part.gravityScale = 1;
                    part.linearVelocity = frozen ? pc.Vec2.ZERO.clone() : this.pausedVelocity[i].$clone();
                    part.angularVelocity = frozen ? 0 : this.pausedSpin[i];
                }
            },
            /*DuelFighter.Freeze end.*/

            /*DuelFighter.Crouch start.*/
            Crouch: function (progress) {
if ( TRACE ) { TRACE( "DuelFighter#Crouch", this ); }

                // Let both feet swing out before lowering the hips against the floor.
                var front = UnityEngine.Mathf.DeltaAngle(0, this.parts[DuelFighter.Leg].rotation) * this.facing;
                var back = -UnityEngine.Mathf.DeltaAngle(0, this.parts[5].rotation) * this.facing;
                var spread = Math.max(0, Math.min(1, UnityEngine.Mathf.Min(front, back) / 72.0));
                var depth = UnityEngine.Mathf.Min(progress, spread * spread);
                this.Support(new pc.Vec2( 1.05, DuelFighter.StandingY + 0.06 * progress - 0.64 * depth ), 440, 84);
                this.Spring(DuelFighter.Body, -7 * progress, 135, 16);
                this.Spring(DuelFighter.Head, -5 * progress, 14, 1.8);
                this.Spring(DuelFighter.Arm, 26 + 47 * progress, 18, 1.65);
                this.Spring(3, 48 * progress, 9, 1.2);
                this.Spring(DuelFighter.Leg, 8 + 75 * progress, 34, 2.3);
                this.Spring(5, -5 - 78 * progress, 34, 2.3);
            },
            /*DuelFighter.Crouch end.*/

            /*DuelFighter.ApplyPull start.*/
            ApplyPull: function () {
if ( TRACE ) { TRACE( "DuelFighter#ApplyPull", this ); }

                if (this.grabbed < 0) {
                    return;
                }
                var part = this.parts[this.grabbed];
                var force = (this.target.$clone().sub( part.position )).scale( this.pullStrength ).sub( part.linearVelocity.$clone().scale( 13.0 ) );
                part.AddForce(pc.Vec2.lengthClamp( force, 185.0 ));
                for (var i = 0; i < this.parts.length; i = (i + 1) | 0) {
                    if (this.parts[i].linearVelocity.lengthSq() > 225.0) {
                        this.parts[i].linearVelocity = pc.Vec2.lengthClamp( this.parts[i].linearVelocity, 15.0 );
                    }
                }
            },
            /*DuelFighter.ApplyPull end.*/

            /*DuelFighter.Balance start.*/
            Balance: function (x, lift, armAngle, legAngle) {
if ( TRACE ) { TRACE( "DuelFighter#Balance", this ); }

                this.Support(new pc.Vec2( x, DuelFighter.StandingY + lift ), 185, 39);
                var lean = Math.max(-14, Math.min(this.parts[DuelFighter.Body].linearVelocity.x * this.facing * -5.0, 14));
                this.Spring(DuelFighter.Body, lean + legAngle * 0.1 - armAngle * 0.06, 95, 12);
                this.Spring(DuelFighter.Head, lean * 0.35, 14, 1.8);
                this.Spring(DuelFighter.Arm, armAngle, 17, 1.4);
                if (lift > 0) {
                    this.Spring(3, 130 * Math.max(0, Math.min(1, lift / 0.85)), 22, 1.8);
                }
                this.Spring(DuelFighter.Leg, legAngle, 19, 1.6);
                this.Spring(5, -5, 10, 1.1);
            },
            /*DuelFighter.Balance end.*/

            /*DuelFighter.Support start.*/
            Support: function (goal, stiffness, damping) {
if ( TRACE ) { TRACE( "DuelFighter#Support", this ); }

                var torso = this.parts[DuelFighter.Body];
                var force = (goal.$clone().sub( torso.position )).scale( stiffness ).sub( torso.linearVelocity.$clone().scale( damping ) );
                torso.AddForce(pc.Vec2.lengthClamp( force, 240 ).add( pc.Vec2.UP.clone().scale( 58.0 ) ));
            },
            /*DuelFighter.Support end.*/

            /*DuelFighter.Spring start.*/
            Spring: function (index, angle, stiffness, damping) {
if ( TRACE ) { TRACE( "DuelFighter#Spring", this ); }

                var part = this.parts[index];
                var error = UnityEngine.Mathf.DeltaAngle(part.rotation, angle * this.facing);
                var torque = (stiffness * error - damping * part.angularVelocity) * UnityEngine.Mathf.Deg2Rad;
                part.AddTorque(Math.max(-stiffness, Math.min(torque, stiffness)));
            },
            /*DuelFighter.Spring end.*/

            /*DuelFighter.KnockBack start.*/
            KnockBack: function (impulse) {
if ( TRACE ) { TRACE( "DuelFighter#KnockBack", this ); }

                if (!this.parts[DuelFighter.Body].gameObject.activeSelf) {
                    // Share the impulse across the loose parts without pulling them together.
                    for (var i = DuelFighter.Head; i < this.parts.length; i = (i + 1) | 0) {
                        this.parts[i].AddForce(impulse.$clone().scale( (1.55 / (((this.parts.length - 1) | 0))) ), UnityEngine.ForceMode2D.Impulse);
                    }
                    return;
                }
                this.parts[DuelFighter.Body].AddForce(impulse, UnityEngine.ForceMode2D.Impulse);
                if (this.parts[DuelFighter.Head].gameObject.activeSelf) {
                    this.parts[DuelFighter.Head].AddForce(impulse.$clone().scale( 0.55 ), UnityEngine.ForceMode2D.Impulse);
                }
            },
            /*DuelFighter.KnockBack end.*/

            /*DuelFighter.LivePart start.*/
            LivePart: function (index) {
if ( TRACE ) { TRACE( "DuelFighter#LivePart", this ); }

                return this.parts[index].gameObject.activeSelf ? this.parts[index] : null;
            },
            /*DuelFighter.LivePart end.*/

            /*DuelFighter.FallIntoPit start.*/
            FallIntoPit: function (side, edge) {
if ( TRACE ) { TRACE( "DuelFighter#FallIntoPit", this ); }

                for (var i = 0; i < this.parts.length; i = (i + 1) | 0) {
                    if (!this.parts[i].gameObject.activeSelf) {
                        continue;
                    }
                    var part = this.parts[i];
                    var distance = side * part.position.x - edge;
                    var error = side * (edge + 0.69) - part.position.x;
                    var horizontal = Math.max(-32.0, Math.min(error * 62.0 - part.linearVelocity.x * 9.0, 32.0));
                    part.AddForce(new pc.Vec2( horizontal, distance < 0.22 ? 12.0 : -5.0 ));
                }
            },
            /*DuelFighter.FallIntoPit end.*/

            /*DuelFighter.SampleTrail start.*/
            SampleTrail: function (seconds) {
if ( TRACE ) { TRACE( "DuelFighter#SampleTrail", this ); }

                // History is in arena coordinates so camera zoom and panning leave no streaks.
                for (var i = (this.afterimages.length - 1) | 0; i >= this.parts.length; i = (i - 1) | 0) {
                    var previous = this.afterimages[((i - this.parts.length) | 0)];
                    var ghost = this.afterimages[i];
                    var visible = previous.gameObject.activeSelf;
                    if (ghost.gameObject.activeSelf !== visible) {
                        ghost.gameObject.SetActive(visible);
                    }
                    if (!visible) {
                        continue;
                    }
                    ghost.anchoredPosition = previous.anchoredPosition.$clone();
                    ghost.localRotation = previous.localRotation.$clone();
                }
                for (var i1 = 0; i1 < this.parts.length; i1 = (i1 + 1) | 0) {
                    if (!this.parts[i1].gameObject.activeSelf) {
                        continue;
                    }
                    var position = this.parts[i1].position.$clone();
                    var angle = this.parts[i1].rotation;
                    var turn = Math.abs(UnityEngine.Mathf.DeltaAngle(this.lastAngle[i1], angle)) * UnityEngine.Mathf.Deg2Rad;
                    var travel = (position.$clone().sub( this.lastPosition[i1] )).length() + turn * this.shapes[i1].size.y * 0.5;
                    var moving = travel > this.trailMinSpeed * seconds;
                    var ghost1 = this.afterimages[i1];
                    if (ghost1.gameObject.activeSelf !== moving) {
                        ghost1.gameObject.SetActive(moving);
                    }
                    if (moving) {
                        ghost1.anchoredPosition = this.lastPosition[i1].$clone().scale( 100 );
                        ghost1.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, this.lastAngle[i1] );
                    }
                    this.lastPosition[i1] = position.$clone();
                    this.lastAngle[i1] = angle;
                }
            },
            /*DuelFighter.SampleTrail end.*/

            /*DuelFighter.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "DuelFighter#LateUpdate", this ); }

                this.trailTime += UnityEngine.Time.unscaledDeltaTime;
                if (this.trailTime >= this.trailInterval && this.afterimages != null && this.afterimages.length >= this.parts.length) {
                    this.SampleTrail(this.trailTime);
                    this.trailTime = 0;
                }
                for (var i = 0; i < this.parts.length; i = (i + 1) | 0) {
                    if (!this.parts[i].gameObject.activeSelf) {
                        continue;
                    }
                    this.artwork[i].anchoredPosition = this.parts[i].position.$clone().scale( 100.0 );
                    this.artwork[i].localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, this.parts[i].rotation );
                }
            },
            /*DuelFighter.LateUpdate end.*/


        }
    });
    /*DuelFighter end.*/

    /*DuelHitVfx start.*/
    Bridge.define("DuelHitVfx", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Rows: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "DuelHitVfx#init", this ); }

                    this.Rows = 4;
                }
            },
            methods: {
                /*DuelHitVfx.Columns:static start.*/
                Columns: function (part) {
if ( TRACE ) { TRACE( "DuelHitVfx#Columns", this ); }

                    return Math.max(1, Math.min(Math.round(DuelHitVfx.Rows * part.rect.width / part.rect.height), DuelHitVfx.Rows));
                },
                /*DuelHitVfx.Columns:static end.*/


            }
        },
        fields: {
            drops: null,
            fragments: null,
            origins: null,
            speeds: null,
            spins: null,
            pool: null,
            liquidY: 0,
            count: 0,
            blockCount: 0,
            floorY: 0,
            leftEdge: 0,
            rightEdge: 0,
            angles: null,
            resting: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "DuelHitVfx#init", this ); }

                this.pool = new (System.Collections.Generic.List$1(DuelHitVfx.Drop)).ctor();
            }
        },
        methods: {
            /*DuelHitVfx.ResetArena start.*/
            ResetArena: function (ground, surfaceY) {
if ( TRACE ) { TRACE( "DuelHitVfx#ResetArena", this ); }

                var $t, $t1, $t2;
                var bounds = ground.bounds;
                this.floorY = bounds.max.y * 100;
                this.leftEdge = bounds.min.x * 100;
                this.rightEdge = bounds.max.x * 100;
                this.liquidY = surfaceY;
                if (this.pool.Count === 0) {
                    $t = Bridge.getEnumerator(this.drops);
                    try {
                        while ($t.moveNext()) {
                            var drop = $t.Current;
                            this.pool.add(($t1 = new DuelHitVfx.Drop(), $t1.image = drop, $t1));
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    this.origins = System.Array.init(this.fragments.length, function (){
                        return new UnityEngine.Vector2();
                    }, UnityEngine.Vector2);
                    this.speeds = System.Array.init(this.fragments.length, function (){
                        return new UnityEngine.Vector2();
                    }, UnityEngine.Vector2);
                    this.spins = System.Array.init(this.fragments.length, 0, System.Single);
                    this.angles = System.Array.init(this.fragments.length, 0, System.Single);
                    this.resting = System.Array.init(this.fragments.length, false, System.Boolean);
                }
                $t1 = Bridge.getEnumerator(this.pool);
                try {
                    while ($t1.moveNext()) {
                        var drop1 = $t1.Current;
                        drop1.image.gameObject.SetActive(false);
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
                $t2 = Bridge.getEnumerator(this.fragments);
                try {
                    while ($t2.moveNext()) {
                        var fragment = $t2.Current;
                        fragment.gameObject.SetActive(false);
                    }
                } finally {
                    if (Bridge.is($t2, System.IDisposable)) {
                        $t2.System$IDisposable$Dispose();
                    }
                }
                this.count = 0;
                this.blockCount = 0;
                this.enabled = false;
            },
            /*DuelHitVfx.ResetArena end.*/

            /*DuelHitVfx.Spray start.*/
            Spray: function (point, heavy) {
if ( TRACE ) { TRACE( "DuelHitVfx#Spray", this ); }

                var $t;
                this.enabled = true;
                var burst = heavy ? this.drops.length : ((Bridge.Int.div(this.drops.length, 2)) | 0);
                var offset = UnityEngine.Random.Range$1(0.0, 6.28318548);
                var maxSpeed = heavy ? 440.0 : 310.0;
                for (var i = 0; i < burst; i = (i + 1) | 0) {
                    if (this.count === this.pool.Count) {
                        var source = this.drops[this.count % this.drops.length];
                        this.pool.add(($t = new DuelHitVfx.Drop(), $t.image = UnityEngine.Object.Instantiate$1(UnityEngine.RectTransform, source, source.parent, false), $t));
                    }
                    var drop = this.pool.getItem(Bridge.identity(this.count, ((this.count = (this.count + 1) | 0))));
                    // Spread successive drops around the full circle using the golden angle.
                    var angle = offset + i * 2.399963;
                    var speed = maxSpeed * UnityEngine.Random.Range$1(0.32, 1.0);
                    drop.velocity = new pc.Vec2( Math.cos(angle), Math.sin(angle) ).scale( speed );
                    drop.falling = true;
                    drop.image.anchoredPosition = point.$clone().scale( 100 );
                    drop.image.gameObject.SetActive(true);
                }
            },
            /*DuelHitVfx.Spray end.*/

            /*DuelHitVfx.Shatter start.*/
            Shatter: function (part, position, direction) {
if ( TRACE ) { TRACE( "DuelHitVfx#Shatter", this ); }

                var image = part.GetComponent(UnityEngine.UI.Image);
                var sprite = image.sprite;
                var rect = DuelFighter.AtlasRect(sprite);
                var texture = sprite.texture;
                // Keep the tiles nearly square even on the narrow arms and legs.
                var rows = DuelHitVfx.Rows;
                var columns = DuelHitVfx.Columns(part);
                var cell = new pc.Vec2( part.rect.width / columns, part.rect.height / rows );
                this.blockCount = Bridge.Int.mul(rows, columns);
                for (var i = 0; i < this.blockCount; i = (i + 1) | 0) {
                    var x = i % columns, y = (Bridge.Int.div(i, columns)) | 0;
                    var piece = this.fragments[i];
                    piece.texture = texture;
                    piece.uvRect = new UnityEngine.Rect.$ctor1((rect.x + x * rect.width / columns) / texture.width, (rect.y + y * rect.height / rows) / texture.height, rect.width / (Bridge.Int.mul(columns, texture.width)), rect.height / (Bridge.Int.mul(rows, texture.height)));
                    var offset = UnityEngine.Vector2.FromVector3(part.localRotation.transformVector( UnityEngine.Vector3.FromVector2(new pc.Vec2( (x + 0.5) * cell.x - part.rect.width * 0.5, (y + 0.5) * cell.y - part.rect.height * 0.5 )) ));
                    this.origins[i] = position.$clone().scale( 100 ).add( offset );
                    this.speeds[i] = offset.$clone().scale( 3 ).add( new pc.Vec2( Bridge.Int.mul(direction, (((Bridge.Int.mul(i % 3, 76) - 10) | 0))), ((125 + Bridge.Int.mul(i % 5, 22)) | 0) ) );
                    this.spins[i] = Bridge.Int.mul((i % 2 === 0 ? 1 : -1), (((170 + Bridge.Int.mul(19, i)) | 0)));
                    this.angles[i] = part.localEulerAngles.z;
                    this.resting[i] = false;
                    piece.rectTransform.sizeDelta = cell.$clone();
                    piece.rectTransform.localScale = new pc.Vec3( 1, 1, 1 );
                    piece.rectTransform.localRotation = part.localRotation.$clone();
                    piece.rectTransform.anchoredPosition = this.origins[i].$clone();
                    piece.gameObject.SetActive(true);
                }
            },
            /*DuelHitVfx.Shatter end.*/

            /*DuelHitVfx.FixedUpdate start.*/
            FixedUpdate: function () {
if ( TRACE ) { TRACE( "DuelHitVfx#FixedUpdate", this ); }

                var dt = UnityEngine.Time.fixedDeltaTime;
                var moving = false;
                for (var i = 0; i < this.count; i = (i + 1) | 0) {
                    var drop = this.pool.getItem(i);
                    if (!drop.falling) {
                        continue;
                    }
                    var image = drop.image;
                    var previous = image.anchoredPosition.$clone();
                    drop.velocity.y -= 1080 * dt;
                    var next = previous.$clone().add( drop.velocity.$clone().scale( dt ) );
                    var top = this.floorY + image.sizeDelta.y * 0.5;
                    if (drop.velocity.y < 0 && next.y <= top && previous.y >= this.floorY && next.x >= this.leftEdge && next.x <= this.rightEdge) {
                        next.y = top;
                        drop.falling = false;
                    } else if (next.y <= this.liquidY) {
                        drop.falling = false;
                        image.gameObject.SetActive(false);
                    } else {
                        moving = true;
                    }
                    image.anchoredPosition = next.$clone();
                }
                for (var i1 = 0; i1 < this.blockCount; i1 = (i1 + 1) | 0) {
                    if (this.resting[i1]) {
                        continue;
                    }
                    moving = true;
                    var tile = this.fragments[i1].rectTransform;
                    var v = this.speeds[i1].$clone();
                    v.y -= 1080 * dt;
                    var p = this.origins[i1].$clone().add( v.$clone().scale( dt ) );
                    this.angles[i1] += this.spins[i1] * dt;
                    var radians = this.angles[i1] * UnityEngine.Mathf.Deg2Rad;
                    var halfHeight = 0.5 * (Math.abs(Math.sin(radians)) * tile.sizeDelta.x + Math.abs(Math.cos(radians)) * tile.sizeDelta.y);
                    if (p.x >= this.leftEdge && p.x <= this.rightEdge && this.origins[i1].y >= this.floorY && v.y < 0 && p.y <= this.floorY + halfHeight) {
                        p.y = this.floorY + halfHeight;
                        if (v.y < -135) {
                            v.y *= -0.25;
                            v.x *= 0.56;
                            this.spins[i1] *= 0.55;
                        } else {
                            this.angles[i1] = Math.round(this.angles[i1] / 90) * 90;
                            p.y = this.floorY + 0.5 * (Math.abs(Math.sin(this.angles[i1] * UnityEngine.Mathf.Deg2Rad)) > 0.5 ? tile.sizeDelta.x : tile.sizeDelta.y);
                            this.resting[i1] = true;
                        }
                    }
                    this.origins[i1] = p.$clone();
                    this.speeds[i1] = v.$clone();
                    tile.anchoredPosition = p.$clone();
                    tile.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, this.angles[i1] );
                }
                if (!moving) {
                    this.enabled = false;
                }
            },
            /*DuelHitVfx.FixedUpdate end.*/


        }
    });
    /*DuelHitVfx end.*/

    /*DuelHitVfx+Drop start.*/
    Bridge.define("DuelHitVfx.Drop", {
        $kind: 1002,
        fields: {
            image: null,
            velocity: null,
            falling: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "DuelHitVfx.Drop#init", this ); }

                this.velocity = new UnityEngine.Vector2();
            }
        }
    });
    /*DuelHitVfx+Drop end.*/

    /*DuelPools start.*/
    Bridge.define("DuelPools", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            acid: null,
            lava: null,
            acidFrames: null,
            lavaFrames: null,
            acidTiles: null,
            lavaTiles: null,
            spray: null,
            acidDepth: null,
            lavaDepth: null,
            sound: null,
            fizz: null,
            burn: null,
            splash: null,
            bodyBreak: null,
            motion: null,
            life: null,
            velocity: null,
            clock: 0,
            tick: 0,
            soundDelay: 0,
            immersion: 0,
            frame: 0,
            cursor: 0,
            chunks: null,
            reactionDelay: 0,
            surfaces: null,
            count: 0
        },
        props: {
            SurfaceY: {
                get: function () {
if ( TRACE ) { TRACE( "DuelPools#SurfaceY#get", this ); }

                    return this.acid.anchoredPosition.y + this.acid.rect.yMax - 10;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "DuelPools#init", this ); }

                this.reactionDelay = 0.28;
                this.surfaces = System.Array.init(6, null, DuelPools.Surface);
            }
        },
        methods: {
            /*DuelPools.OnEnable start.*/
            OnEnable: function () {
if ( TRACE ) { TRACE( "DuelPools#OnEnable", this ); }

                this.motion = System.Array.init(this.chunks.length, function (){
                    return new DuelPools.Chunk();
                }, DuelPools.Chunk);
                this.life = System.Array.init(this.spray.length, 0, System.Single);
                this.velocity = System.Array.init(this.spray.length, function (){
                    return new UnityEngine.Vector2();
                }, UnityEngine.Vector2);
                this.clock = (this.tick = (this.soundDelay = (this.immersion = 0)));
                this.frame = -1;
            },
            /*DuelPools.OnEnable end.*/

            /*DuelPools.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "DuelPools#OnDisable", this ); }

                var $t;
                for (var i = 0; i < this.count; i = (i + 1) | 0) {
                    this.chunks[i].gameObject.SetActive(false);
                    this.chunks[i].texture = null;
                }
                this.count = 0;
                for (var i1 = 0; i1 < this.surfaces.length; i1 = (i1 + 1) | 0) {
                    if (this.surfaces[i1] != null) {
                        UnityEngine.Object.Destroy(this.surfaces[i1].texture);
                    }
                    this.surfaces[i1] = null;
                }
                $t = Bridge.getEnumerator(this.spray);
                try {
                    while ($t.moveNext()) {
                        var drop = $t.Current;
                        drop.gameObject.SetActive(false);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*DuelPools.OnDisable end.*/

            /*DuelPools.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "DuelPools#Update", this ); }

                var $t, $t1, $t2, $t3;
                var dt = UnityEngine.Time.deltaTime;
                this.clock += dt;
                var next = Bridge.Int.clip32((this.clock * 5)) % 3;
                if (this.frame !== next) {
                    this.frame = next;
                    $t = Bridge.getEnumerator(this.acidTiles);
                    try {
                        while ($t.moveNext()) {
                            var tile = $t.Current;
                            tile.sprite = this.acidFrames[this.frame];
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    $t1 = Bridge.getEnumerator(this.lavaTiles);
                    try {
                        while ($t1.moveNext()) {
                            var tile1 = $t1.Current;
                            tile1.sprite = this.lavaFrames[this.frame];
                        }
                    } finally {
                        if (Bridge.is($t1, System.IDisposable)) {
                            $t1.System$IDisposable$Dispose();
                        }
                    }
                    $t2 = Bridge.getEnumerator(this.acidDepth);
                    try {
                        while ($t2.moveNext()) {
                            var tile2 = $t2.Current;
                            tile2.texture = this.acidFrames[this.frame].texture;
                        }
                    } finally {
                        if (Bridge.is($t2, System.IDisposable)) {
                            $t2.System$IDisposable$Dispose();
                        }
                    }
                    $t3 = Bridge.getEnumerator(this.lavaDepth);
                    try {
                        while ($t3.moveNext()) {
                            var tile3 = $t3.Current;
                            tile3.texture = this.lavaFrames[this.frame].texture;
                        }
                    } finally {
                        if (Bridge.is($t3, System.IDisposable)) {
                            $t3.System$IDisposable$Dispose();
                        }
                    }
                }
                for (var i = 0; i < this.spray.length; i = (i + 1) | 0) {
                    if (this.life[i] <= 0) {
                        continue;
                    }
                    this.life[i] -= dt;
                    var drop = this.spray[i];
                    if (this.life[i] <= 0) {
                        drop.gameObject.SetActive(false);
                        continue;
                    }
                    var smoke = drop.rectTransform.sizeDelta.x >= 10;
                    if (!smoke) {
                        this.velocity[i] = this.velocity[i].$clone().add( new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y ).scale( (410 * dt) ) );
                    }
                    drop.rectTransform.anchoredPosition = drop.rectTransform.anchoredPosition.$clone().add( this.velocity[i].$clone().scale( dt ) );
                    drop.rectTransform.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( Math.max(0, Math.min(1, this.life[i] * 6)) );
                }
            },
            /*DuelPools.Update end.*/

            /*DuelPools.Immerse start.*/
            Immerse: function (actor, side) {
if ( TRACE ) { TRACE( "DuelPools#Immerse", this ); }

                var $t;
                var acidPit = side < 0;
                var pool = acidPit ? this.acid : this.lava;
                var edge = pool.anchoredPosition.x * side - pool.rect.width * 0.5;
                var surface = pool.anchoredPosition.y + pool.rect.yMax - 10;
                if (this.count === 0) {
                    actor.FallIntoPit(side, edge / 100);
                    for (var i = 0; i < this.surfaces.length; i = (i + 1) | 0) {
                        var body = actor.LivePart(i);
                        if (!UnityEngine.Object.op_Implicit(body)) {
                            continue;
                        }
                        var center = body.position.$clone().scale( 100 );
                        var a = body.rotation * UnityEngine.Mathf.Deg2Rad;
                        var size = actor.Artwork(i).sizeDelta.$clone();
                        var half = 0.5 * (Math.abs(Math.sin(a)) * size.x + Math.abs(Math.cos(a)) * size.y);
                        if (side * center.x < edge || center.y - half > surface) {
                            continue;
                        }
                        this.BreakOnEntry(actor, side);
                        this.sound.PlayOneShot$1(this.splash, 0.8);
                        this.sound.PlayOneShot$1(this.bodyBreak, 0.45);
                        return;
                    }
                    return;
                }

                var dt = UnityEngine.Time.fixedDeltaTime;
                this.immersion += dt;
                this.soundDelay -= dt;
                this.tick -= dt;
                var react = this.immersion >= this.reactionDelay && this.tick <= 0;
                var contact = false;
                for (var i1 = 0; i1 < this.count; i1 = (i1 + 1) | 0) {
                    var tile = this.chunks[i1];
                    if (!tile.gameObject.activeSelf) {
                        continue;
                    }
                    var c = this.motion[i1].$clone();
                    var radius = tile.rectTransform.sizeDelta.y * 0.5;
                    var depth = Math.max(0, Math.min(1, (surface + radius - c.position.y) / (radius * 2)));
                    // Let the original sprite pieces fly apart before the liquid affects their colour.
                    c.speed.y -= 1040 * dt;
                    if (depth > 0 && (c.speed.y < 0 || c.exposure > 0)) {
                        c.speed.y += (acidPit ? 1210 : 1550) * depth * dt;
                        c.speed = c.speed.$clone().scale( 1 / (1 + (acidPit ? 4 : 7) * depth * dt) );
                        c.spin *= 1 / (1 + 3 * depth * dt);
                    }
                    c.position = c.position.$clone().add( c.speed.$clone().scale( dt ) );
                    c.angle += c.spin * dt;
                    if (side * c.position.x < edge + radius) {
                        c.position.x = side * (edge + radius);
                        c.speed.x = side * Math.abs(c.speed.x) * 0.45;
                    }
                    tile.rectTransform.anchoredPosition = c.position.$clone();
                    tile.rectTransform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, c.angle );
                    if (react && depth > 0) {
                        contact = true;
                        if (c.exposure === 0 || UnityEngine.Random.value < 0.12) {
                            this.Emit(c.position.x, surface, acidPit, c.exposure === 0 ? 3 : 1);
                        }
                        c.exposure += 0.08;
                        if (acidPit) {
                            if (!this.surfaces[c.part].Dissolve(c.column, c.row, c.exposure)) {
                                tile.gameObject.SetActive(false);
                            }
                        } else {
                            var heat = Math.max(0, Math.min(1, c.exposure * 1.7));
                            tile.color = pc.Color.lerp( new pc.Color( 1, 0.62, 0.24, 1 ), new pc.Color( 0.21, 0.105, 0.065, 1 ), heat );
                        }
                    }
                    this.motion[i1] = c.$clone();
                }
                if (!react) {
                    return;
                }
                this.tick = 0.08;
                if (acidPit) {
                    $t = Bridge.getEnumerator(this.surfaces);
                    try {
                        while ($t.moveNext()) {
                            var skin = $t.Current;
                            if (skin != null) {
                                skin.Upload();
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                }
                if (contact && this.soundDelay <= 0) {
                    this.sound.PlayOneShot$1(acidPit ? this.fizz : this.burn, 0.65);
                    this.soundDelay = 0.6;
                }
            },
            /*DuelPools.Immerse end.*/

            /*DuelPools.BreakOnEntry start.*/
            BreakOnEntry: function (actor, side) {
if ( TRACE ) { TRACE( "DuelPools#BreakOnEntry", this ); }

                for (var i = 0; i < this.surfaces.length; i = (i + 1) | 0) {
                    var body = actor.LivePart(i);
                    if (!UnityEngine.Object.op_Implicit(body)) {
                        continue;
                    }
                    var art = actor.Artwork(i);
                    var columns = DuelHitVfx.Columns(art);
                    var rows = DuelHitVfx.Rows;
                    var cell = new pc.Vec2( art.rect.width / columns, art.rect.height / rows );
                    var skin = new DuelPools.Surface(art.GetComponent(UnityEngine.UI.Image).sprite, columns);
                    this.surfaces[i] = skin;
                    var rotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, body.rotation );
                    for (var y = 0; y < rows; y = (y + 1) | 0) {
                        for (var x = 0; x < columns; x = (x + 1) | 0) {
                            var tile = this.chunks[this.count];
                            tile.texture = skin.texture;
                            tile.uvRect = new UnityEngine.Rect.$ctor1(x / columns, y / rows, 1.0 / columns, 0.25);
                            tile.color = new pc.Color( 1, 1, 1, 1 );
                            var offset = UnityEngine.Vector2.FromVector3(rotation.transformVector( UnityEngine.Vector3.FromVector2(new pc.Vec2( ((x + 0.5) * cell.x - art.rect.width * 0.5) * art.localScale.x, (y + 0.5) * cell.y - art.rect.height * 0.5 )) ));
                            var c = new DuelPools.Chunk();
                            c.column = x;
                            c.row = y;
                            c.part = i;
                            c.position = body.position.$clone().scale( 100 ).add( offset );
                            c.angle = body.rotation;
                            c.speed = offset.$clone().scale( 3 ).add( new pc.Vec2( UnityEngine.Random.Range$1(-105.0, 105.0) + side * 35, UnityEngine.Random.Range$1(85.0, 205.0) ) ).add( pc.Vec2.lengthClamp( body.linearVelocity.$clone().scale( 12 ), 60 ) );
                            c.spin = UnityEngine.Random.Range$1(170.0, 480.0) * (this.count % 2 === 0 ? 1 : -1);
                            tile.rectTransform.sizeDelta = cell.$clone();
                            tile.rectTransform.localScale = art.localScale.$clone();
                            tile.rectTransform.anchoredPosition = c.position.$clone();
                            tile.rectTransform.localRotation = rotation.$clone();
                            tile.gameObject.SetActive(true);
                            this.motion[Bridge.identity(this.count, ((this.count = (this.count + 1) | 0)))] = c.$clone();
                        }
                    }
                    actor.BreakPart(i);
                }
            },
            /*DuelPools.BreakOnEntry end.*/

            /*DuelPools.Emit start.*/
            Emit: function (x, y, corrosive, amount) {
if ( TRACE ) { TRACE( "DuelPools#Emit", this ); }

                for (var n = 0; n < amount; n = (n + 1) | 0) {
                    var i = Bridge.identity(this.cursor, ((this.cursor = (this.cursor + 1) | 0))) % this.spray.length;
                    var drop = this.spray[i];
                    var smoke = !corrosive && n === 0;
                    drop.color = smoke ? new pc.Color( 0.32, 0.28, 0.26, 0.65 ) : corrosive ? pc.Color.lerp( new pc.Color( 0.46, 0.78, 0.12, 1 ), new pc.Color( 0.75, 1, 0.28, 1 ), UnityEngine.Random.value ) : pc.Color.lerp( new pc.Color( 1, 1, 0, 1 ), new pc.Color( 1, 0.22, 0.025, 1 ), UnityEngine.Random.value );
                    drop.rectTransform.sizeDelta = pc.Vec2.ONE.clone().scale( (smoke ? 12 : UnityEngine.Random.Range$1(3.0, 6.0)) );
                    drop.rectTransform.localScale = new pc.Vec3( 1, 1, 1 );
                    drop.rectTransform.anchoredPosition = new pc.Vec2( x + UnityEngine.Random.Range$1(-6.0, 6.0), y + 3 );
                    this.velocity[i] = new pc.Vec2( UnityEngine.Random.Range$1(-65.0, 65.0), smoke ? 54 : UnityEngine.Random.Range$1(80.0, 160.0) );
                    this.life[i] = smoke ? 0.7 : 0.4;
                    drop.gameObject.SetActive(true);
                }
            },
            /*DuelPools.Emit end.*/


        }
    });
    /*DuelPools end.*/

    /*DuelPools+Chunk start.*/
    Bridge.define("DuelPools.Chunk", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "DuelPools.Chunk#getDefaultValue", this ); }
 return new DuelPools.Chunk(); }
            }
        },
        fields: {
            position: null,
            speed: null,
            angle: 0,
            spin: 0,
            exposure: 0,
            part: 0,
            column: 0,
            row: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "DuelPools.Chunk#init", this ); }

                this.position = new UnityEngine.Vector2();
                this.speed = new UnityEngine.Vector2();
            },
            ctor: function () {
if ( TRACE ) { TRACE( "DuelPools.Chunk#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "DuelPools.Chunk#getHashCode", this ); }

                var h = Bridge.addHash([1853188270, this.position, this.speed, this.angle, this.spin, this.exposure, this.part, this.column, this.row]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "DuelPools.Chunk#equals", this ); }

                if (!Bridge.is(o, DuelPools.Chunk)) {
                    return false;
                }
                return Bridge.equals(this.position, o.position) && Bridge.equals(this.speed, o.speed) && Bridge.equals(this.angle, o.angle) && Bridge.equals(this.spin, o.spin) && Bridge.equals(this.exposure, o.exposure) && Bridge.equals(this.part, o.part) && Bridge.equals(this.column, o.column) && Bridge.equals(this.row, o.row);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "DuelPools.Chunk#$clone", this ); }

                var s = to || new DuelPools.Chunk();
                s.position = this.position.$clone();
                s.speed = this.speed.$clone();
                s.angle = this.angle;
                s.spin = this.spin;
                s.exposure = this.exposure;
                s.part = this.part;
                s.column = this.column;
                s.row = this.row;
                return s;
            }
        }
    });
    /*DuelPools+Chunk end.*/

    /*DuelPools+Surface start.*/
    Bridge.define("DuelPools.Surface", {
        $kind: 1002,
        fields: {
            texture: null,
            pixels: null,
            width: 0,
            height: 0,
            columns: 0,
            dirty: false
        },
        ctors: {
            ctor: function (sprite, columns) {
if ( TRACE ) { TRACE( "DuelPools.Surface#ctor", this ); }

                this.$initialize();
                this.columns = columns;
                var rect = DuelFighter.AtlasRect(sprite);
                this.width = Bridge.Int.clip32(rect.width);
                this.height = Bridge.Int.clip32(rect.height);
                this.pixels = sprite.texture.GetPixels$2(Bridge.Int.clip32(rect.x), Bridge.Int.clip32(rect.y), this.width, this.height);
                this.texture = new UnityEngine.Texture2D.$ctor11(this.width, this.height, UnityEngine.TextureFormat.RGBA32, false);
                this.texture.filterMode = UnityEngine.FilterMode.Point;
                this.texture.wrapMode = UnityEngine.TextureWrapMode.Clamp;
                this.dirty = true;
                this.Upload();
            }
        },
        methods: {
            /*DuelPools+Surface.Dissolve start.*/
            Dissolve: function (column, row, exposure) {
if ( TRACE ) { TRACE( "DuelPools.Surface#Dissolve", this ); }

                var left = (Bridge.Int.div(Bridge.Int.mul(column, this.width), this.columns)) | 0, right = (Bridge.Int.div(Bridge.Int.mul((((column + 1) | 0)), this.width), this.columns)) | 0;
                var bottom = (Bridge.Int.div(Bridge.Int.mul(row, this.height), DuelHitVfx.Rows)) | 0, top = (Bridge.Int.div(Bridge.Int.mul((((row + 1) | 0)), this.height), DuelHitVfx.Rows)) | 0;
                var visible = false;
                for (var y = bottom; y < top; y = (y + 2) | 0) {
                    for (var x = left; x < right; x = (x + 2) | 0) {
                        var rim = UnityEngine.Mathf.Min(UnityEngine.Mathf.Min(((x - left) | 0), ((((right - 1) | 0) - x) | 0)), UnityEngine.Mathf.Min(((y - bottom) | 0), ((((top - 1) | 0) - y) | 0)));
                        var remove = exposure > 0.04 + rim * 0.05 + UnityEngine.Random.value * 0.29;
                        for (var v = y; v < ((y + 2) | 0) && v < top; v = (v + 1) | 0) {
                            for (var u = x; u < ((x + 2) | 0) && u < right; u = (u + 1) | 0) {
                                var pixel = (Bridge.Int.mul(v, this.width) + u) | 0;
                                if (this.pixels[pixel].a <= 0) {
                                    continue;
                                }
                                if (!remove) {
                                    visible = true;
                                    continue;
                                }
                                this.pixels[pixel] = new pc.Color( 0, 0, 0, 0 );
                                this.dirty = true;
                            }
                        }
                    }
                }
                return visible;
            },
            /*DuelPools+Surface.Dissolve end.*/

            /*DuelPools+Surface.Upload start.*/
            Upload: function () {
if ( TRACE ) { TRACE( "DuelPools.Surface#Upload", this ); }

                if (!this.dirty) {
                    return;
                }
                this.texture.SetPixels$1(this.pixels);
                this.texture.Apply$1(false);
                this.dirty = false;
            },
            /*DuelPools+Surface.Upload end.*/


        }
    });
    /*DuelPools+Surface end.*/

    /*DuelSwipe start.*/
    Bridge.define("DuelSwipe", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler,UnityEngine.EventSystems.IDragHandler,UnityEngine.EventSystems.IPointerUpHandler],
        fields: {
            game: null,
            pointer: 0,
            tracking: false,
            pulling: false,
            swiped: false
        },
        alias: [
            "OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown",
            "OnDrag", "UnityEngine$EventSystems$IDragHandler$OnDrag",
            "OnPointerUp", "UnityEngine$EventSystems$IPointerUpHandler$OnPointerUp"
        ],
        methods: {
            /*DuelSwipe.ArenaPoint start.*/
            ArenaPoint: function (data) {
if ( TRACE ) { TRACE( "DuelSwipe#ArenaPoint", this ); }

                var surface = Bridge.cast(this.transform, UnityEngine.RectTransform);
                var size = surface.rect.size.$clone();
                return this.game.ToWorld(new pc.Vec2( (data.position.x / UnityEngine.Screen.width - 0.5) * size.x, (data.position.y / UnityEngine.Screen.height - 0.5) * size.y ));
            },
            /*DuelSwipe.ArenaPoint end.*/

            /*DuelSwipe.OnPointerDown start.*/
            OnPointerDown: function (data) {
if ( TRACE ) { TRACE( "DuelSwipe#OnPointerDown", this ); }

                if (data.button !== UnityEngine.EventSystems.PointerEventData.InputButton.Left || this.tracking) {
                    return;
                }
                this.pointer = data.pointerId;
                this.tracking = true;
                this.swiped = false;
                this.pulling = this.game.BeginPull(this.ArenaPoint(data));
            },
            /*DuelSwipe.OnPointerDown end.*/

            /*DuelSwipe.OnDrag start.*/
            OnDrag: function (data) {
if ( TRACE ) { TRACE( "DuelSwipe#OnDrag", this ); }

                if (!this.tracking || this.pointer !== data.pointerId) {
                    return;
                }
                // Handle the swipe once on release, leaving taps to the CTA button.
                this.swiped = true;
                data.eligibleForClick = false;
                if (this.pulling) {
                    this.game.Drag(this.ArenaPoint(data));
                }
            },
            /*DuelSwipe.OnDrag end.*/

            /*DuelSwipe.OnPointerUp start.*/
            OnPointerUp: function (data) {
if ( TRACE ) { TRACE( "DuelSwipe#OnPointerUp", this ); }

                if (!this.tracking || this.pointer !== data.pointerId) {
                    return;
                }
                this.tracking = false;
                if (this.pulling) {
                    this.game.EndPull(this.ArenaPoint(data));
                }
                this.game.OnGestureReleased(this.swiped);
            },
            /*DuelSwipe.OnPointerUp end.*/

            /*DuelSwipe.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "DuelSwipe#OnDisable", this ); }

                if (this.tracking && this.pulling) {
                    this.game.CancelPull();
                }
                this.tracking = false;
            },
            /*DuelSwipe.OnDisable end.*/


        }
    });
    /*DuelSwipe end.*/

    /*GameController start.*/
    Bridge.define("GameController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            methods: {
                /*GameController.SwipeProgress:static start.*/
                SwipeProgress: function (time, duration) {
if ( TRACE ) { TRACE( "GameController#SwipeProgress", this ); }

                    return 0.5 - 0.5 * Math.cos(UnityEngine.Mathf.PI * Math.max(0, Math.min(1, time / duration)));
                },
                /*GameController.SwipeProgress:static end.*/


            }
        },
        fields: {
            hero: null,
            rivals: null,
            skins: null,
            roundLabels: null,
            moveLabels: null,
            cleared: null,
            knockedDown: null,
            hand: null,
            impact: null,
            deathSfx: null,
            handHit: null,
            heavyHit: null,
            hurt: null,
            dodge: null,
            luna: null,
            world: null,
            shade: null,
            trail: null,
            trailSegments: null,
            kickSpeed: 0,
            jumpSpeed: 0,
            punchSpeed: 0,
            opponentApproachSpeed: 0,
            platform: null,
            pits: null,
            liquids: null,
            pitCollisions: null,
            floor: null,
            sparks: null,
            hitVfx: null,
            finalInputSeconds: 0,
            freeHitsRequired: 0,
            phase: 0,
            move: 0,
            round: 0,
            held: 0,
            hits: 0,
            elapsed: 0,
            remaining: 0,
            fightTime: 0,
            dragTime: 0,
            distance: 0,
            duck: 0,
            burstTime: 0,
            moved: false,
            dodgePlayed: false,
            released: false,
            assisted: false,
            glancing: false,
            slowing: false,
            previousSpeed: 0,
            previousStep: 0,
            start: null,
            gripStart: null,
            bodyStart: null,
            burst: null
        },
        props: {
            Rival: {
                get: function () {
if ( TRACE ) { TRACE( "GameController#Rival#get", this ); }

                    return this.rivals[this.round];
                }
            },
            FinalMove: {
                get: function () {
if ( TRACE ) { TRACE( "GameController#FinalMove#get", this ); }

                    return this.move === GameController.Move.Duck || this.move === GameController.Move.Push;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "GameController#init", this ); }

                this.start = new UnityEngine.Vector2();
                this.gripStart = new UnityEngine.Vector2();
                this.bodyStart = new UnityEngine.Vector2();
                this.burst = new UnityEngine.Vector2();
                this.kickSpeed = 0.25;
                this.jumpSpeed = 0.5;
                this.punchSpeed = 0.35;
                this.opponentApproachSpeed = 1.15;
                this.finalInputSeconds = 4.0;
                this.freeHitsRequired = 10;
                this.burstTime = 1.0;
            }
        },
        methods: {
            /*GameController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "GameController#Start", this ); }

                this.rivals[0].ApplySkin(this.skins[this.luna.opponent1].parts);
                this.rivals[1].ApplySkin(this.skins[this.luna.opponent2].parts);
                this.rivals[2].ApplySkin(this.skins[this.luna.opponent3].parts);
                UnityEngine.Physics2D.IgnoreLayerCollision(8, 8, true);
                UnityEngine.Physics2D.IgnoreLayerCollision(9, 9, true);
                this.StartRound();
            },
            /*GameController.Start end.*/

            /*GameController.StartRound start.*/
            StartRound: function () {
if ( TRACE ) { TRACE( "GameController#StartRound", this ); }

                var $t;
                this.hits = 0;
                this.move = this.round === 0 ? GameController.Move.Slip : this.round === 1 ? GameController.Move.Kick : GameController.Move.Duck;
                this.platform.SetActive(this.round !== 2);
                this.pits.SetActive(this.round === 2);
                this.pitCollisions.SetActive(this.round === 2);
                this.floor.enabled = this.round !== 2;
                var ground = this.floor;
                if (this.pitCollisions.activeSelf) {
                    $t = Bridge.getEnumerator(this.pitCollisions.GetComponents(UnityEngine.BoxCollider2D));
                    try {
                        while ($t.moveNext()) {
                            var surface = $t.Current;
                            if (UnityEngine.Component.op_Equality(ground, this.floor) || surface.bounds.max.y > ground.bounds.max.y) {
                                ground = surface;
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                }
                this.hitVfx.ResetArena(ground, this.liquids.SurfaceY);
                this.hero.ApplySkin(this.skins[this.luna.PlayerSkinForRound(this.round)].parts);
                this.hero.ResetRig(true);
                for (var i = 0; i < this.rivals.length; i = (i + 1) | 0) {
                    this.rivals[i].ResetRig(i === this.round);
                    this.roundLabels[i].SetActive(i === this.round);
                }
                this.Rival.SetWideStance(this.move === GameController.Move.Slip);
                this.hero.SetWideStance(this.move === GameController.Move.Kick || this.move === GameController.Move.Duck);
                this.cleared.SetActive(false);
                this.knockedDown.SetActive(false);
                this.ChangePhase(GameController.Phase.Approach);
            },
            /*GameController.StartRound end.*/

            /*GameController.ChangePhase start.*/
            ChangePhase: function (next) {
if ( TRACE ) { TRACE( "GameController#ChangePhase", this ); }

                this.RestoreSpeed();
                this.phase = next;
                this.elapsed = 0;
                var guide = this.phase === GameController.Phase.Guide;
                this.shade.SetActive(guide && this.move !== GameController.Move.Fight);
                this.hand.gameObject.SetActive(guide);
                this.trail.gameObject.SetActive(guide);
                for (var i = 0; i < this.moveLabels.length; i = (i + 1) | 0) {
                    this.moveLabels[i].SetActive(guide && i === this.move);
                }
            },
            /*GameController.ChangePhase end.*/

            /*GameController.RestoreSpeed start.*/
            RestoreSpeed: function () {
if ( TRACE ) { TRACE( "GameController#RestoreSpeed", this ); }

                if (!this.slowing) {
                    return;
                }
                UnityEngine.Time.fixedDeltaTime = this.previousStep;
                UnityEngine.Time.timeScale = this.previousSpeed;
                this.slowing = false;
            },
            /*GameController.RestoreSpeed end.*/

            /*GameController.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "GameController#OnDisable", this ); }

                this.RestoreSpeed();
            },
            /*GameController.OnDisable end.*/

            /*GameController.Guide start.*/
            Guide: function () {
if ( TRACE ) { TRACE( "GameController#Guide", this ); }

                this.hero.Freeze(true);
                this.Rival.Freeze(true);
                // Only a new instruction starts the clock. CancelPull resumes the same one.
                this.remaining = this.luna.AttackDelayForRound(this.round);
                if (this.remaining <= 0 && this.FinalMove) {
                    this.remaining = this.finalInputSeconds;
                }
                this.ChangePhase(GameController.Phase.Guide);
            },
            /*GameController.Guide end.*/

            /*GameController.ToWorld start.*/
            ToWorld: function (screen) {
if ( TRACE ) { TRACE( "GameController#ToWorld", this ); }

                return (screen.$clone().sub( this.world.anchoredPosition )).scale( 1.0 / ( (this.world.localScale.x * 100.0) ) );
            },
            /*GameController.ToWorld end.*/

            /*GameController.BeginPull start.*/
            BeginPull: function (point) {
if ( TRACE ) { TRACE( "GameController#BeginPull", this ); }

                if (this.phase !== GameController.Phase.Guide) {
                    return false;
                }
                if (this.move !== GameController.Move.Duck) {
                    var first = this.move === GameController.Move.Slip ? 0 : this.move === GameController.Move.Kick ? DuelFighter.Leg : DuelFighter.Arm;
                    var end = this.move === GameController.Move.Slip ? DuelFighter.Arm : this.move === GameController.Move.Kick || this.move === GameController.Move.Fight ? 6 : DuelFighter.Leg;
                    this.held = this.hero.Grab(point, first, end);
                    this.gripStart = this.hero.Position(this.held);
                }
                this.start = point.$clone();
                this.bodyStart = this.hero.Position(0);
                this.moved = (this.released = (this.assisted = (this.glancing = false)));
                this.dodgePlayed = false;
                this.duck = (this.dragTime = (this.distance = 0));
                this.ChangePhase(GameController.Phase.Pull);
                return true;
            },
            /*GameController.BeginPull end.*/

            /*GameController.Drag start.*/
            Drag: function (point) {
if ( TRACE ) { TRACE( "GameController#Drag", this ); }

                if (this.phase !== GameController.Phase.Pull || this.released) {
                    return;
                }
                var delta = point.$clone().sub( this.start );
                this.distance = delta.length();
                if (this.distance > 0.08) {
                    this.moved = true;
                }
                if (this.move === GameController.Move.Duck) {
                    var down = -delta.y;
                    if (this.distance > 0.12 && (down < 0 || Math.abs(delta.x) > 0.85 * down || down < this.duck * 0.52 - 0.09)) {
                        this.Finish(false);
                        return;
                    }
                    this.duck = Math.max(0, Math.min(1, down / 0.52));
                } else {
                    this.hero.Pull(this.gripStart.$clone().add( delta ));
                }

                // Trigger on the swipe, before release and the physics recovery.
                if (!this.dodgePlayed && ((this.move === GameController.Move.Duck && this.duck >= 0.92) || (this.move === GameController.Move.Slip && this.distance >= 0.28 && delta.x >= this.distance * 0.25))) {
                    this.dodgePlayed = true;
                    this.impact.PlayOneShot$1(this.dodge, 0.8);
                }
            },
            /*GameController.Drag end.*/

            /*GameController.EndPull start.*/
            EndPull: function (point) {
if ( TRACE ) { TRACE( "GameController#EndPull", this ); }

                if (this.phase !== GameController.Phase.Pull) {
                    return;
                }
                this.Drag(point);
                if (this.phase !== GameController.Phase.Pull) {
                    return;
                }
                if (this.move === GameController.Move.Duck && this.duck >= 0.92) {
                    this.duck = 1;
                    this.released = true;
                    this.dragTime = 0;
                } else if (!this.moved || this.move === GameController.Move.Duck) {
                    this.CancelPull();
                } else {
                    this.released = true;
                    if (this.move === GameController.Move.Push && point.x < this.start.x - 0.45 && (this.gripStart.$clone().add( (point.$clone().sub( this.start )) ).sub( this.Rival.Position(DuelFighter.Body) )).length() < 0.65) {
                        this.assisted = true;
                        this.hero.Pull(this.Rival.Position(DuelFighter.Body).add( new pc.Vec2( -0.25, 0.12 ) ));
                        this.dragTime = 0;
                    } else if (this.move === GameController.Move.Counter && this.distance < 1.9) {
                        this.assisted = true;
                        this.hero.Pull(this.Rival.Position(DuelFighter.Head));
                        this.dragTime = 0;
                    }
                }
            },
            /*GameController.EndPull end.*/

            /*GameController.OnGestureReleased start.*/
            OnGestureReleased: function (swiped) {
if ( TRACE ) { TRACE( "GameController#OnGestureReleased", this ); }

                this.luna.OnGestureReleased(swiped);
            },
            /*GameController.OnGestureReleased end.*/

            /*GameController.CancelPull start.*/
            CancelPull: function () {
if ( TRACE ) { TRACE( "GameController#CancelPull", this ); }

                if (this.phase !== GameController.Phase.Pull) {
                    return;
                }
                this.hero.Release();
                if (this.move === GameController.Move.Duck && this.moved) {
                    this.duck = 0;
                    this.released = true;
                    this.dragTime = 0;
                    return;
                }
                if (this.move !== GameController.Move.Fight) {
                    this.hero.Freeze(true);
                }
                this.ChangePhase(GameController.Phase.Guide);
            },
            /*GameController.CancelPull end.*/

            /*GameController.Approach start.*/
            Approach: function () {
if ( TRACE ) { TRACE( "GameController#Approach", this ); }

                // Slow the incoming strike only. Keep the physics step frequent during the close-up.
                var speed = this.move === GameController.Move.Slip ? this.kickSpeed : this.move === GameController.Move.Kick ? this.jumpSpeed : this.punchSpeed;
                var windup = this.move === GameController.Move.Kick ? 0.42 : 0.5;
                var duration = this.move === GameController.Move.Slip ? 0.65 : 1.2;
                var incoming = this.move !== GameController.Move.Counter;
                if (incoming && this.elapsed >= windup && !this.slowing) {
                    this.previousSpeed = UnityEngine.Time.timeScale;
                    this.previousStep = UnityEngine.Time.fixedDeltaTime;
                    UnityEngine.Time.timeScale = this.previousSpeed * speed;
                    UnityEngine.Time.fixedDeltaTime = this.previousStep * speed;
                    this.slowing = true;
                }
                var freezeAt = incoming ? windup + duration * speed : 1.0;
                // Only the opponent's travel and jump use the faster clock.
                var travelTime = incoming ? this.elapsed * this.opponentApproachSpeed : this.elapsed;
                var t = pc.math.smoothstep(0, 1, travelTime / (freezeAt * 0.8));
                var lift = this.move === GameController.Move.Kick ? t * 1.1 : 0;
                var advance = this.move === GameController.Move.Slip ? 1.08 : this.move === GameController.Move.Duck ? 0.82 : 0.48;
                var strike = pc.math.smoothstep(0, 1, (this.elapsed - windup * 0.6) / (freezeAt - windup * 0.6));
                this.Rival.Balance(-1.05 + advance * t, lift, this.move === GameController.Move.Duck ? 24 + 76 * strike : 24, this.move === GameController.Move.Slip ? 8 + 92 * strike : 8);
                this.hero.Balance(1.05, 0, this.move === GameController.Move.Counter ? 56 : 26, this.move === GameController.Move.Kick ? 32 : 8);
                if (this.elapsed >= freezeAt) {
                    this.Guide();
                }
            },
            /*GameController.Approach end.*/

            /*GameController.FixedUpdate start.*/
            FixedUpdate: function () {
if ( TRACE ) { TRACE( "GameController#FixedUpdate", this ); }

                if (this.phase === GameController.Phase.End) {
                    return;
                }
                this.elapsed += UnityEngine.Time.fixedDeltaTime;
                if (this.phase === GameController.Phase.EnemyAttack) {
                    var kick = this.move === GameController.Move.Slip;
                    this.Rival.Balance(this.hero.Position(DuelFighter.Body).x - 0.42, 0, kick ? 24 : 105, kick ? 100 : 8);
                    var limb = kick ? DuelFighter.Leg : DuelFighter.Arm;
                    if (this.Rival.Contact(limb, this.hero, 0, 6) >= 0) {
                        this.Finish(false);
                    } else {
                        if (this.elapsed >= 0.75) {
                            this.BeginFight();
                        }
                    }
                    return;
                }
                if (this.phase === GameController.Phase.Result) {
                    if (this.round === 2) {
                        this.UpdateFall();
                    }
                    if (this.elapsed < (this.round === 2 ? 2.4 : 1.65)) {
                        return;
                    }
                    if (((this.round + 1) | 0) < this.rivals.length) {
                        this.round = (this.round + 1) | 0;
                        this.StartRound();
                    } else {
                        this.ChangePhase(GameController.Phase.End);
                        this.luna.ShowEndUI();
                    }
                    return;
                }
                if (this.phase === GameController.Phase.Approach) {
                    this.Approach();
                    return;
                }
                if (this.move !== GameController.Move.Fight && this.remaining > 0 && (this.phase === GameController.Phase.Guide || (this.phase === GameController.Phase.Pull && (!this.released || (this.move === GameController.Move.Duck && this.duck === 0))))) {
                    this.remaining -= UnityEngine.Time.fixedDeltaTime;
                    if (this.remaining <= 0) {
                        this.hero.Release();
                        this.hero.Freeze(false);
                        this.Rival.Freeze(false);
                        this.ChangePhase(GameController.Phase.EnemyAttack);
                        return;
                    }
                }
                if (this.move === GameController.Move.Fight) {
                    this.fightTime += UnityEngine.Time.fixedDeltaTime;
                    var strike = Math.max(0, Math.min(1, (this.fightTime - 1.6) * 2));
                    this.Rival.Balance(-0.52 + 0.84 * strike, 0, 30 + 78 * strike, 10);
                    if (this.phase === GameController.Phase.Guide) {
                        this.hero.Balance(1.05, 0, 35, 10);
                    }
                    if (strike >= 1 && (this.Rival.Contact(2, this.hero, 0, 2) >= 0 || this.fightTime > 3.5)) {
                        this.Finish(false);
                        return;
                    }
                }
                if (this.phase === GameController.Phase.Guide || !this.moved) {
                    return;
                }
                if (this.move === GameController.Move.Duck) {
                    this.hero.Freeze(false);
                    this.hero.Crouch(this.duck);
                    if (this.released) {
                        this.dragTime += UnityEngine.Time.fixedDeltaTime;
                        if (this.dragTime >= 0.32) {
                            if (this.duck > 0) {
                                this.move = GameController.Move.Push;
                                this.Guide();
                            } else {
                                this.hero.Freeze(true);
                                this.ChangePhase(GameController.Phase.Guide);
                            }
                        }
                    }
                    return;
                }
                if (this.phase === GameController.Phase.Pull) {
                    this.dragTime += UnityEngine.Time.fixedDeltaTime;
                    if (this.move === GameController.Move.Kick && this.dragTime <= UnityEngine.Time.fixedDeltaTime) {
                        this.Rival.Freeze(false);
                        this.Rival.KnockBack(new pc.Vec2( 3, -1 ));
                    }
                    this.hero.ApplyPull();
                    if (this.released && this.dragTime >= (this.assisted ? 0.36 : 0.08)) {
                        this.hero.Release();
                        this.ChangePhase(GameController.Phase.Flight);
                    }
                }
                if (this.move === GameController.Move.Slip) {
                    var displacement = this.hero.Position(0).sub( this.bodyStart );
                    if ((this.phase === GameController.Phase.Flight && this.elapsed >= 0.08) || displacement.x > 1.25) {
                        this.hero.Release();
                        if (this.distance < 0.28 || displacement.x < 0.15 || displacement.x < displacement.length() * 0.25) {
                            this.Finish(false);
                            return;
                        }
                        this.Rival.Freeze(false);
                        this.Rival.SetWideStance(false);
                        this.hero.KnockBack(new pc.Vec2( 2, 3 ));
                        this.move = GameController.Move.Counter;
                        this.ChangePhase(GameController.Phase.Approach);
                    }
                    return;
                }
                this.ResolveContact();
            },
            /*GameController.FixedUpdate end.*/

            /*GameController.PlayStrike start.*/
            PlayStrike: function (limb) {
if ( TRACE ) { TRACE( "GameController#PlayStrike", this ); }

                if (limb >= DuelFighter.Leg) {
                    this.impact.PlayOneShot$1(this.impact.clip, 0.85);
                } else {
                    this.impact.PlayOneShot$1(UnityEngine.Random.value < 0.5 ? this.handHit : this.heavyHit, 0.9);
                }
            },
            /*GameController.PlayStrike end.*/

            /*GameController.ResolveContact start.*/
            ResolveContact: function () {
if ( TRACE ) { TRACE( "GameController#ResolveContact", this ); }

                var part = this.hero.Contact(this.held, this.Rival, 1, 2);
                if (part < 0 || this.move === GameController.Move.Kick) {
                    var torso = this.hero.Contact(this.held, this.Rival, 0, 1);
                    if (torso >= 0) {
                        part = torso;
                    }
                }
                if (part < 0) {
                    part = this.hero.Contact(this.held, this.Rival, 2, 6);
                }
                if (!this.glancing && part >= 0) {
                    this.PlayStrike(this.held);
                }
                if (this.move === GameController.Move.Push && part >= 0 || this.move === GameController.Move.Kick && part === DuelFighter.Body || (this.move === GameController.Move.Counter || this.move === GameController.Move.Fight) && part === DuelFighter.Head) {
                    this.Finish(true, part);
                    return;
                }
                if (!this.glancing && part >= 0) {
                    this.glancing = true;
                    if (this.move === GameController.Move.Kick) {
                        this.Rival.KnockBack(new pc.Vec2( -1, 1 ));
                    } else {
                        if (this.move !== GameController.Move.Push && ((this.hits = (this.hits + 1) | 0)) >= (this.move === GameController.Move.Counter ? 2 : this.freeHitsRequired)) {
                            this.Finish(true, part);
                            return;
                        }
                    }
                    this.impact.PlayOneShot$1(this.hurt, 0.5);
                    this.Impact(this.hero.ContactPoint);
                    this.hitVfx.Spray(this.hero.ContactPoint, false);
                }
                if (this.phase !== GameController.Phase.Flight || this.elapsed < 0.34) {
                    return;
                }
                if (this.move === GameController.Move.Push) {
                    this.Finish(false);
                    return;
                }
                if (this.move === GameController.Move.Kick && this.Rival.Contact(2, this.hero, 0, 2) >= 0) {
                    this.Finish(false);
                    return;
                }
                this.BeginFight();
            },
            /*GameController.ResolveContact end.*/

            /*GameController.BeginFight start.*/
            BeginFight: function () {
if ( TRACE ) { TRACE( "GameController#BeginFight", this ); }

                this.Rival.Freeze(false);
                this.hero.SetWideStance(false);
                this.Rival.SetWideStance(false);
                this.move = GameController.Move.Fight;
                this.fightTime = 0;
                this.ChangePhase(GameController.Phase.Guide);
            },
            /*GameController.BeginFight end.*/

            /*GameController.Finish start.*/
            Finish: function (win, part) {
if ( TRACE ) { TRACE( "GameController#Finish", this ); }

                if (part === void 0) { part = -1; }
                this.hero.Release();
                this.hero.Freeze(false);
                this.Rival.Freeze(false);
                this.hero.SetWideStance(false);
                this.Rival.SetWideStance(false);
                var victim = win ? this.Rival : this.hero;
                var attacker = win ? this.hero : this.Rival;
                if (!win) {
                    var limb = this.move === GameController.Move.Slip ? DuelFighter.Leg : DuelFighter.Arm;
                    part = this.Rival.Contact(limb, this.hero, 0, 6);
                    if (part >= 0) {
                        this.PlayStrike(limb);
                    }
                }
                if (part >= 0) {
                    this.Impact(attacker.ContactPoint);
                    this.hitVfx.Spray(attacker.ContactPoint, true);
                    this.hitVfx.Shatter(victim.Artwork(part), victim.Position(part), win ? -1 : 1);
                    victim.BreakPart(part);
                } else {
                    this.Impact(victim.Position(0));
                }
                var impulse = this.round === 2 ? 13.0 : 7.0;
                victim.KnockBack(new pc.Vec2( win ? -impulse : impulse, 5 ));
                this.deathSfx.PlayOneShot$1(this.deathSfx.clip, 0.9);
                this.cleared.SetActive(win);
                this.knockedDown.SetActive(!win);
                this.ChangePhase(GameController.Phase.Result);
            },
            /*GameController.Finish end.*/

            /*GameController.UpdateFall start.*/
            UpdateFall: function () {
if ( TRACE ) { TRACE( "GameController#UpdateFall", this ); }

                var won = this.cleared.activeSelf;
                var winner = won ? this.hero : this.Rival;
                var side = won ? -1 : 1;
                winner.Balance(-side * 0.72, 0, 25, 10);
                this.liquids.Immerse(won ? this.Rival : this.hero, side);
            },
            /*GameController.UpdateFall end.*/

            /*GameController.Impact start.*/
            Impact: function (position) {
if ( TRACE ) { TRACE( "GameController#Impact", this ); }

                var $t;
                this.burstTime = 0;
                this.burst = position.$clone();
                $t = Bridge.getEnumerator(this.sparks);
                try {
                    while ($t.moveNext()) {
                        var spark = $t.Current;
                        spark.gameObject.SetActive(true);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*GameController.Impact end.*/

            /*GameController.FrameArena start.*/
            FrameArena: function () {
if ( TRACE ) { TRACE( "GameController#FrameArena", this ); }

                if (this.phase === GameController.Phase.Pull) {
                    return;
                }
                var wide = this.phase === GameController.Phase.Result || this.move === GameController.Move.Fight;
                var zoom = wide ? 1.04 : this.round === 2 ? 1.4 : 1.38;
                var center = (this.hero.FocusPosition().add( this.Rival.FocusPosition() )).scale( 0.5 );
                var focus = new pc.Vec2( Math.max(-0.65, Math.min(center.x, 0.65)), Math.max(-0.55, Math.min(center.y, 0.4)) );
                var framing = focus.$clone().scale( -1 ).scale( 75.0 );
                if (!wide) {
                    if (this.move === GameController.Move.Slip) {
                        framing.y = -30.0;
                    }
                    if (this.move === GameController.Move.Kick) {
                        framing.y = -105.0;
                    }
                    if (this.round === 2) {
                        framing = new pc.Vec2( -5.0, 20.0 );
                    }
                } else if (this.round === 2) {
                    framing = new pc.Vec2( -center.x * 100, 16.0 - center.y * 104 );
                }
                this.world.localScale = new pc.Vec3().lerp( this.world.localScale, new pc.Vec3( 1, 1, 1 ).clone().scale( zoom ), UnityEngine.Time.deltaTime * 6 );
                this.world.anchoredPosition = new pc.Vec2().lerp( this.world.anchoredPosition, framing, UnityEngine.Time.deltaTime * 6 );
            },
            /*GameController.FrameArena end.*/

            /*GameController.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "GameController#LateUpdate", this ); }

                var $t;
                if (this.phase === GameController.Phase.End) {
                    return;
                }
                this.FrameArena();
                if (this.burstTime < 0.42) {
                    this.burstTime += UnityEngine.Time.deltaTime;
                    for (var i = 0; i < this.sparks.length; i = (i + 1) | 0) {
                        var angle = 6.28318548 * i / this.sparks.length;
                        this.sparks[i].anchoredPosition = this.burst.$clone().scale( 100 ).add( new pc.Vec2( Math.cos(angle), Math.sin(angle) ).scale( (20 + 190 * this.burstTime) ) ).add( new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y ).scale( (360 * this.burstTime * this.burstTime) ) );
                        if (this.burstTime >= 0.42) {
                            this.sparks[i].gameObject.SetActive(false);
                        }
                    }
                }
                if (this.phase !== GameController.Phase.Guide) {
                    return;
                }
                var part = this.move === GameController.Move.Slip || this.move === GameController.Move.Duck ? 0 : this.move === GameController.Move.Kick ? 4 : 2;
                var from = this.hero.Position(part);
                var to = this.move === GameController.Move.Slip ? from.$clone().add( pc.Vec2.RIGHT.clone() ) : this.move === GameController.Move.Duck ? from.$clone().add( new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y ).scale( 0.78 ) ) : this.Rival.Position(this.move === GameController.Move.Kick || this.move === GameController.Move.Push ? 0 : 1);
                var duration = this.round === 1 ? 0.55 : 0.75;
                var cycle = ($t = duration + (this.round === 1 ? 0.2 : 0.12), this.elapsed - Math.floor(this.elapsed / $t) * $t);
                var progress = GameController.SwipeProgress(cycle, duration);
                var path = (to.$clone().sub( from )).scale( (this.world.localScale.x * 100) );
                this.trail.anchoredPosition = this.world.anchoredPosition.$clone().add( from.$clone().scale( (this.world.localScale.x * 100) ) );
                this.trail.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, Math.atan2(path.y, path.x) * UnityEngine.Mathf.Rad2Deg );
                // Each strip spans an equal time slice of the last 0.4 seconds of motion.
                var length = path.length();
                var front = progress * length;
                for (var i1 = 0; i1 < this.trailSegments.length; i1 = (i1 + 1) | 0) {
                    var past = cycle - 0.4 * (((i1 + 1) | 0)) / this.trailSegments.length;
                    var back = GameController.SwipeProgress(past, duration) * length;
                    var strip = this.trailSegments[i1];
                    strip.anchoredPosition = new pc.Vec2( back, 0 );
                    strip.localScale = new pc.Vec3( (front - back) * 0.01, 1, 1 );
                    front = back;
                }
                this.hand.anchoredPosition = this.trail.anchoredPosition.$clone().add( path.$clone().scale( progress ) ).add( new pc.Vec2( 18, -17 ) );
            },
            /*GameController.LateUpdate end.*/


        }
    });
    /*GameController end.*/

    /*GameController+FighterSkin start.*/
    Bridge.define("GameController.FighterSkin", {
        $kind: 1002,
        fields: {
            parts: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "GameController.FighterSkin#init", this ); }

                this.parts = System.Array.init(6, null, UnityEngine.Sprite);
            }
        }
    });
    /*GameController+FighterSkin end.*/

    /*GameController+Move start.*/
    Bridge.define("GameController.Move", {
        $kind: 1006,
        statics: {
            fields: {
                Slip: 0,
                Counter: 1,
                Kick: 2,
                Duck: 3,
                Push: 4,
                Fight: 5
            }
        }
    });
    /*GameController+Move end.*/

    /*GameController+Phase start.*/
    Bridge.define("GameController.Phase", {
        $kind: 1006,
        statics: {
            fields: {
                EnemyAttack: 0,
                Approach: 1,
                Guide: 2,
                Pull: 3,
                Flight: 4,
                Result: 5,
                End: 6
            }
        }
    });
    /*GameController+Phase end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*LayoutController start.*/
    Bridge.define("LayoutController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            canvasRect: null,
            content: null,
            arena: null,
            background: null,
            lastSize: null,
            lastImageSize: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LayoutController#init", this ); }

                this.lastSize = new UnityEngine.Vector2();
                this.lastImageSize = new UnityEngine.Vector2();
            }
        },
        methods: {
            /*LayoutController.OnEnable start.*/
            OnEnable: function () {
if ( TRACE ) { TRACE( "LayoutController#OnEnable", this ); }

                this.lastSize = pc.Vec2.ZERO.clone();
                this.FitCanvas();
            },
            /*LayoutController.OnEnable end.*/

            /*LayoutController.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "LayoutController#LateUpdate", this ); }

                this.FitCanvas();
            },
            /*LayoutController.LateUpdate end.*/

            /*LayoutController.FitCanvas start.*/
            FitCanvas: function () {
if ( TRACE ) { TRACE( "LayoutController#FitCanvas", this ); }

                var size = this.canvasRect.rect.size.$clone();
                if (size.x <= 0 || size.y <= 0) {
                    return;
                }
                // Luna can replace the image data without changing the texture reference.
                var image = this.background.texture;
                var imageSize = UnityEngine.Object.op_Implicit(image) ? new pc.Vec2( image.width, image.height ) : pc.Vec2.ZERO.clone();
                if (pc.Vec2.equals( size, this.lastSize ) && pc.Vec2.equals( imageSize, this.lastImageSize )) {
                    return;
                }
                this.lastSize = size.$clone();
                this.lastImageSize = imageSize.$clone();
                if (imageSize.x > 0 && imageSize.y > 0) {
                    var ratio = (size.x / size.y) / (imageSize.x / imageSize.y);
                    var w = UnityEngine.Mathf.Min(1.0, ratio);
                    var h = UnityEngine.Mathf.Min(1.0, 1.0 / ratio);
                    this.background.uvRect = new UnityEngine.Rect.$ctor1((1.0 - w) * 0.5, (1.0 - h) * 0.5, w, h);
                }

                // Keep the physics artwork in arena units. Both input surfaces stretch
                // across the entire viewport, including space outside the fight area.
                var frame = this.arena.sizeDelta.$clone();
                var scale = UnityEngine.Mathf.Min(size.x / frame.x, size.y / frame.y);
                this.content.localScale = new pc.Vec3( scale, scale, 1 );
                this.content.sizeDelta = size.$clone().scale( 1.0 / ( scale ) );
            },
            /*LayoutController.FitCanvas end.*/


        }
    });
    /*LayoutController end.*/

    /*LunaController start.*/
    Bridge.define("LunaController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            player1: 0,
            player2: 0,
            player3: 0,
            opponent1: 0,
            opponent2: 0,
            opponent3: 0,
            delayAttack1: 0,
            delayAttack2: 0,
            delayAttack3: 0,
            UseTime: false,
            TimePlay: 0,
            LimitClick: false,
            MaxClick: 0,
            AppName: null,
            AppImage: null,
            BG: null,
            BGM: null,
            background: null,
            valleyBackdrop: null,
            panorama: null,
            musicSource: null,
            appNameLabel: null,
            appIcon: null,
            endCard: null,
            endUI: null,
            installSign: null,
            installBaseScale: null,
            pulseTime: 0,
            ctaButtons: null,
            clickCount: 0,
            playSeconds: 0,
            timeExpired: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LunaController#init", this ); }

                this.installBaseScale = new UnityEngine.Vector3();
                this.player1 = SPSCharacter.Z8;
                this.player2 = SPSCharacter.Z8;
                this.player3 = SPSCharacter.Z8;
                this.opponent1 = SPSCharacter.Z1;
                this.opponent2 = SPSCharacter.Z2;
                this.opponent3 = SPSCharacter.Z4;
                this.TimePlay = 60.0;
                this.MaxClick = 5;
                this.AppName = "SPS\nARENA";
            }
        },
        methods: {
            /*LunaController.PlayerSkinForRound start.*/
            PlayerSkinForRound: function (round) {
if ( TRACE ) { TRACE( "LunaController#PlayerSkinForRound", this ); }

                return round === 0 ? this.player1 : round === 1 ? this.player2 : this.player3;
            },
            /*LunaController.PlayerSkinForRound end.*/

            /*LunaController.AttackDelayForRound start.*/
            AttackDelayForRound: function (round) {
if ( TRACE ) { TRACE( "LunaController#AttackDelayForRound", this ); }

                return UnityEngine.Mathf.Max(0.0, round === 0 ? this.delayAttack1 : round === 1 ? this.delayAttack2 : this.delayAttack3);
            },
            /*LunaController.AttackDelayForRound end.*/

            /*LunaController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "LunaController#Awake", this ); }

                var $t;
                this.installBaseScale = this.installSign.localScale.$clone();
                $t = Bridge.getEnumerator(this.ctaButtons);
                try {
                    while ($t.moveNext()) {
                        var button = $t.Current;
                        button.onClick.AddListener(Bridge.fn.cacheBind(this, this.OpenStore));
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*LunaController.Awake end.*/

            /*LunaController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "LunaController#Start", this ); }

                this.ApplyBackground();
                if (!System.String.isNullOrEmpty(this.AppName)) {
                    this.appNameLabel.text = System.String.replaceAll(this.AppName, "\\n", "\n");
                }
                if (UnityEngine.Object.op_Implicit(this.AppImage)) {
                    this.appIcon.texture = this.AppImage;
                }
                if (UnityEngine.Object.op_Implicit(this.BGM)) {
                    this.musicSource.clip = this.BGM;
                    // Playworks can reset the source volume when assigning a new clip.
                    this.musicSource.volume = 0.4;
                    this.musicSource.loop = true;
                    this.musicSource.Play();
                }
            },
            /*LunaController.Start end.*/

            /*LunaController.ApplyBackground start.*/
            ApplyBackground: function () {
if ( TRACE ) { TRACE( "LunaController#ApplyBackground", this ); }

                // Match the Valley framing for 3:1 artwork. LayoutController fits other images to the screen.
                // Luna can round 768x256 to 512x171 during texture export.
                var usePanorama = !UnityEngine.Object.op_Implicit(this.BG) || Math.abs(((this.BG.width - Bridge.Int.mul(3, this.BG.height)) | 0)) <= 2;
                if (UnityEngine.Object.op_Implicit(this.BG)) {
                    (usePanorama ? this.panorama : this.background).texture = this.BG;
                }
                this.valleyBackdrop.SetActive(usePanorama);
                this.background.gameObject.SetActive(!usePanorama);
            },
            /*LunaController.ApplyBackground end.*/

            /*LunaController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "LunaController#Update", this ); }

                var $t;
                if (this.installSign.gameObject.activeInHierarchy) {
                    this.pulseTime = ($t = this.pulseTime + UnityEngine.Time.unscaledDeltaTime, $t - Math.floor($t / 1.0) * 1.0);
                    var scale = 1.0 + 0.05 * (1.0 - Math.cos(6.28318548 * this.pulseTime));
                    this.installSign.localScale = this.installBaseScale.$clone().clone().scale( scale );
                }

                // TimePlay only signals Luna and enables the CTA. Gameplay continues.
                if (this.timeExpired) {
                    return;
                }
                this.playSeconds += UnityEngine.Time.unscaledDeltaTime;
                if (this.playSeconds < this.TimePlay) {
                    return;
                }
                this.timeExpired = true;
                Luna.Unity.LifeCycle.GameEnded();
                if (this.UseTime) {
                    this.ShowEndCard();
                }
            },
            /*LunaController.Update end.*/

            /*LunaController.OnGestureReleased start.*/
            OnGestureReleased: function (swiped) {
if ( TRACE ) { TRACE( "LunaController#OnGestureReleased", this ); }

                // The gesture reaching MaxClick only enables the CTA for the next one.
                if (this.endCard.activeSelf) {
                    if (swiped) {
                        this.OpenStore();
                    }
                    return;
                }
                if (!this.LimitClick) {
                    return;
                }
                this.clickCount = (this.clickCount + 1) | 0;
                if (this.clickCount >= UnityEngine.Mathf.Max(1, this.MaxClick)) {
                    this.ShowEndCard();
                }
            },
            /*LunaController.OnGestureReleased end.*/

            /*LunaController.ShowEndUI start.*/
            ShowEndUI: function () {
if ( TRACE ) { TRACE( "LunaController#ShowEndUI", this ); }

                this.ShowEndCard();
                // Some Playworks exports omit the reference to the inactive child.
                if (!UnityEngine.Object.op_Implicit(this.endUI)) {
                    this.endUI = this.endCard.transform.Find("EndUI").gameObject;
                }
                this.endUI.SetActive(true);
            },
            /*LunaController.ShowEndUI end.*/

            /*LunaController.ShowEndCard start.*/
            ShowEndCard: function () {
if ( TRACE ) { TRACE( "LunaController#ShowEndCard", this ); }

                this.endCard.SetActive(true);
            },
            /*LunaController.ShowEndCard end.*/

            /*LunaController.OpenStore start.*/
            OpenStore: function () {
if ( TRACE ) { TRACE( "LunaController#OpenStore", this ); }

                Luna.Unity.Playable.InstallFullGame();
            },
            /*LunaController.OpenStore end.*/


        }
    });
    /*LunaController end.*/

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

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["System","UnityEngine","System.Collections.Generic","UnityEngine.EventSystems","UnityEngine.UI","TMPro"];

    /*DuelFighter start.*/
    $m("DuelFighter", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"ApplyPull","t":8,"sn":"ApplyPull","rt":$n[0].Void},{"a":2,"n":"ApplySkin","t":8,"pi":[{"n":"sprites","pt":System.Array.type(UnityEngine.Sprite),"ps":0}],"sn":"ApplySkin","rt":$n[0].Void,"p":[System.Array.type(UnityEngine.Sprite)]},{"a":2,"n":"Artwork","t":8,"pi":[{"n":"index","pt":$n[0].Int32,"ps":0}],"sn":"Artwork","rt":$n[1].RectTransform,"p":[$n[0].Int32]},{"a":1,"n":"AtJoint","t":8,"pi":[{"n":"index","pt":$n[0].Int32,"ps":0},{"n":"torso","pt":$n[1].Vector2,"ps":1},{"n":"angle","pt":$n[0].Single,"ps":2}],"sn":"AtJoint","rt":$n[1].Vector2,"p":[$n[0].Int32,$n[1].Vector2,$n[0].Single]},{"a":2,"n":"AtlasRect","is":true,"t":8,"pi":[{"n":"sprite","pt":$n[1].Sprite,"ps":0}],"sn":"AtlasRect","rt":$n[1].Rect,"p":[$n[1].Sprite]},{"a":2,"n":"Balance","t":8,"pi":[{"n":"x","pt":$n[0].Single,"ps":0},{"n":"lift","pt":$n[0].Single,"ps":1},{"n":"armAngle","pt":$n[0].Single,"ps":2},{"n":"legAngle","pt":$n[0].Single,"ps":3}],"sn":"Balance","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":2,"n":"BreakPart","t":8,"pi":[{"n":"index","pt":$n[0].Int32,"ps":0}],"sn":"BreakPart","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":2,"n":"Contact","t":8,"pi":[{"n":"limb","pt":$n[0].Int32,"ps":0},{"n":"other","pt":DuelFighter,"ps":1},{"n":"first","pt":$n[0].Int32,"ps":2},{"n":"end","pt":$n[0].Int32,"ps":3}],"sn":"Contact","rt":$n[0].Int32,"p":[$n[0].Int32,DuelFighter,$n[0].Int32,$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"Crouch","t":8,"pi":[{"n":"progress","pt":$n[0].Single,"ps":0}],"sn":"Crouch","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"FallIntoPit","t":8,"pi":[{"n":"side","pt":$n[0].Single,"ps":0},{"n":"edge","pt":$n[0].Single,"ps":1}],"sn":"FallIntoPit","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single]},{"a":2,"n":"FocusPosition","t":8,"sn":"FocusPosition","rt":$n[1].Vector2},{"a":2,"n":"Freeze","t":8,"pi":[{"n":"frozen","pt":$n[0].Boolean,"ps":0}],"sn":"Freeze","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"Grab","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0},{"n":"first","pt":$n[0].Int32,"ps":1},{"n":"end","pt":$n[0].Int32,"ps":2}],"sn":"Grab","rt":$n[0].Int32,"p":[$n[1].Vector2,$n[0].Int32,$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"KnockBack","t":8,"pi":[{"n":"impulse","pt":$n[1].Vector2,"ps":0}],"sn":"KnockBack","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":2,"n":"LivePart","t":8,"pi":[{"n":"index","pt":$n[0].Int32,"ps":0}],"sn":"LivePart","rt":$n[1].Rigidbody2D,"p":[$n[0].Int32]},{"a":2,"n":"Position","t":8,"pi":[{"n":"index","pt":$n[0].Int32,"ps":0}],"sn":"Position","rt":$n[1].Vector2,"p":[$n[0].Int32]},{"a":2,"n":"Pull","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0}],"sn":"Pull","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"Release","t":8,"sn":"Release","rt":$n[0].Void},{"a":2,"n":"ResetRig","t":8,"pi":[{"n":"active","pt":$n[0].Boolean,"ps":0}],"sn":"ResetRig","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"Rotate","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0},{"n":"angle","pt":$n[0].Single,"ps":1}],"sn":"Rotate","rt":$n[1].Vector2,"p":[$n[1].Vector2,$n[0].Single]},{"a":1,"n":"SampleTrail","t":8,"pi":[{"n":"seconds","pt":$n[0].Single,"ps":0}],"sn":"SampleTrail","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"SetWideStance","t":8,"pi":[{"n":"wide","pt":$n[0].Boolean,"ps":0}],"sn":"SetWideStance","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"Spring","t":8,"pi":[{"n":"index","pt":$n[0].Int32,"ps":0},{"n":"angle","pt":$n[0].Single,"ps":1},{"n":"stiffness","pt":$n[0].Single,"ps":2},{"n":"damping","pt":$n[0].Single,"ps":3}],"sn":"Spring","rt":$n[0].Void,"p":[$n[0].Int32,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":1,"n":"Support","t":8,"pi":[{"n":"goal","pt":$n[1].Vector2,"ps":0},{"n":"stiffness","pt":$n[0].Single,"ps":1},{"n":"damping","pt":$n[0].Single,"ps":2}],"sn":"Support","rt":$n[0].Void,"p":[$n[1].Vector2,$n[0].Single,$n[0].Single]},{"a":2,"n":"ContactPoint","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_ContactPoint","t":8,"rt":$n[1].Vector2,"fg":"ContactPoint"},"s":{"a":1,"n":"set_ContactPoint","t":8,"p":[$n[1].Vector2],"rt":$n[0].Void,"fs":"ContactPoint"},"fn":"ContactPoint"},{"a":2,"n":"Arm","is":true,"t":4,"rt":$n[0].Int32,"sn":"Arm","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"Body","is":true,"t":4,"rt":$n[0].Int32,"sn":"Body","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"Head","is":true,"t":4,"rt":$n[0].Int32,"sn":"Head","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"Leg","is":true,"t":4,"rt":$n[0].Int32,"sn":"Leg","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"StandingY","is":true,"t":4,"rt":$n[0].Single,"sn":"StandingY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"afterimages","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"afterimages"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"artwork","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"artwork"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"facing","t":4,"rt":$n[0].Single,"sn":"facing","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"grabbed","t":4,"rt":$n[0].Int32,"sn":"grabbed","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"joints","t":4,"rt":System.Array.type(UnityEngine.HingeJoint2D),"sn":"joints"},{"a":1,"n":"lastAngle","t":4,"rt":$n[0].Array.type(System.Single),"sn":"lastAngle"},{"a":1,"n":"lastPosition","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"lastPosition"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"parts","t":4,"rt":System.Array.type(UnityEngine.Rigidbody2D),"sn":"parts"},{"a":1,"n":"paused","t":4,"rt":$n[0].Boolean,"sn":"paused","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"pausedSpin","t":4,"rt":$n[0].Array.type(System.Single),"sn":"pausedSpin"},{"a":1,"n":"pausedVelocity","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"pausedVelocity"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pullStrength","t":4,"rt":$n[0].Single,"sn":"pullStrength","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"shapes","t":4,"rt":System.Array.type(UnityEngine.BoxCollider2D),"sn":"shapes"},{"a":1,"n":"target","t":4,"rt":$n[1].Vector2,"sn":"target"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"trailInterval","t":4,"rt":$n[0].Single,"sn":"trailInterval","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"trailMinSpeed","t":4,"rt":$n[0].Single,"sn":"trailMinSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"trailTime","t":4,"rt":$n[0].Single,"sn":"trailTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<ContactPoint>k__BackingField","t":4,"rt":$n[1].Vector2,"sn":"ContactPoint"}]}; }, $n);
    /*DuelFighter end.*/

    /*DuelHitVfx start.*/
    $m("DuelHitVfx", function () { return {"nested":[DuelHitVfx.Drop],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Columns","is":true,"t":8,"pi":[{"n":"part","pt":$n[1].RectTransform,"ps":0}],"sn":"Columns","rt":$n[0].Int32,"p":[$n[1].RectTransform],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"FixedUpdate","t":8,"sn":"FixedUpdate","rt":$n[0].Void},{"a":2,"n":"ResetArena","t":8,"pi":[{"n":"ground","pt":$n[1].BoxCollider2D,"ps":0},{"n":"surfaceY","pt":$n[0].Single,"ps":1}],"sn":"ResetArena","rt":$n[0].Void,"p":[$n[1].BoxCollider2D,$n[0].Single]},{"a":2,"n":"Shatter","t":8,"pi":[{"n":"part","pt":$n[1].RectTransform,"ps":0},{"n":"position","pt":$n[1].Vector2,"ps":1},{"n":"direction","pt":$n[0].Int32,"ps":2}],"sn":"Shatter","rt":$n[0].Void,"p":[$n[1].RectTransform,$n[1].Vector2,$n[0].Int32]},{"a":2,"n":"Spray","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0},{"n":"heavy","pt":$n[0].Boolean,"ps":1}],"sn":"Spray","rt":$n[0].Void,"p":[$n[1].Vector2,$n[0].Boolean]},{"a":2,"n":"Rows","is":true,"t":4,"rt":$n[0].Int32,"sn":"Rows","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"angles","t":4,"rt":$n[0].Array.type(System.Single),"sn":"angles"},{"a":1,"n":"blockCount","t":4,"rt":$n[0].Int32,"sn":"blockCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"count","t":4,"rt":$n[0].Int32,"sn":"count","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"drops","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"drops"},{"a":1,"n":"floorY","t":4,"rt":$n[0].Single,"sn":"floorY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"fragments","t":4,"rt":System.Array.type(UnityEngine.UI.RawImage),"sn":"fragments"},{"a":1,"n":"leftEdge","t":4,"rt":$n[0].Single,"sn":"leftEdge","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"liquidY","t":4,"rt":$n[0].Single,"sn":"liquidY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"origins","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"origins"},{"a":1,"n":"pool","t":4,"rt":$n[2].List$1(DuelHitVfx.Drop),"sn":"pool","ro":true},{"a":1,"n":"resting","t":4,"rt":$n[0].Array.type(System.Boolean),"sn":"resting"},{"a":1,"n":"rightEdge","t":4,"rt":$n[0].Single,"sn":"rightEdge","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"speeds","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"speeds"},{"a":1,"n":"spins","t":4,"rt":$n[0].Array.type(System.Single),"sn":"spins"}]}; }, $n);
    /*DuelHitVfx end.*/

    /*DuelHitVfx+Drop start.*/
    $m("DuelHitVfx.Drop", function () { return {"td":DuelHitVfx,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"falling","t":4,"rt":$n[0].Boolean,"sn":"falling","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"image","t":4,"rt":$n[1].RectTransform,"sn":"image"},{"a":2,"n":"velocity","t":4,"rt":$n[1].Vector2,"sn":"velocity"}]}; }, $n);
    /*DuelHitVfx+Drop end.*/

    /*DuelPools start.*/
    $m("DuelPools", function () { return {"nested":[DuelPools.Chunk,DuelPools.Surface],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"BreakOnEntry","t":8,"pi":[{"n":"actor","pt":DuelFighter,"ps":0},{"n":"side","pt":$n[0].Single,"ps":1}],"sn":"BreakOnEntry","rt":$n[0].Void,"p":[DuelFighter,$n[0].Single]},{"a":1,"n":"Emit","t":8,"pi":[{"n":"x","pt":$n[0].Single,"ps":0},{"n":"y","pt":$n[0].Single,"ps":1},{"n":"corrosive","pt":$n[0].Boolean,"ps":2},{"n":"amount","pt":$n[0].Int32,"ps":3}],"sn":"Emit","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single,$n[0].Boolean,$n[0].Int32]},{"a":2,"n":"Immerse","t":8,"pi":[{"n":"actor","pt":DuelFighter,"ps":0},{"n":"side","pt":$n[0].Single,"ps":1}],"sn":"Immerse","rt":$n[0].Void,"p":[DuelFighter,$n[0].Single]},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"SurfaceY","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_SurfaceY","t":8,"rt":$n[0].Single,"fg":"SurfaceY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"SurfaceY"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"acid","t":4,"rt":$n[1].RectTransform,"sn":"acid"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"acidDepth","t":4,"rt":System.Array.type(UnityEngine.UI.RawImage),"sn":"acidDepth"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"acidFrames","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"acidFrames"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"acidTiles","t":4,"rt":System.Array.type(UnityEngine.UI.Image),"sn":"acidTiles"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bodyBreak","t":4,"rt":$n[1].AudioClip,"sn":"bodyBreak"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"burn","t":4,"rt":$n[1].AudioClip,"sn":"burn"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"chunks","t":4,"rt":System.Array.type(UnityEngine.UI.RawImage),"sn":"chunks"},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"count","t":4,"rt":$n[0].Int32,"sn":"count","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"cursor","t":4,"rt":$n[0].Int32,"sn":"cursor","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"fizz","t":4,"rt":$n[1].AudioClip,"sn":"fizz"},{"a":1,"n":"frame","t":4,"rt":$n[0].Int32,"sn":"frame","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"immersion","t":4,"rt":$n[0].Single,"sn":"immersion","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lava","t":4,"rt":$n[1].RectTransform,"sn":"lava"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lavaDepth","t":4,"rt":System.Array.type(UnityEngine.UI.RawImage),"sn":"lavaDepth"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lavaFrames","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"lavaFrames"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lavaTiles","t":4,"rt":System.Array.type(UnityEngine.UI.Image),"sn":"lavaTiles"},{"a":1,"n":"life","t":4,"rt":$n[0].Array.type(System.Single),"sn":"life"},{"a":1,"n":"motion","t":4,"rt":System.Array.type(DuelPools.Chunk),"sn":"motion"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"reactionDelay","t":4,"rt":$n[0].Single,"sn":"reactionDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sound","t":4,"rt":$n[1].AudioSource,"sn":"sound"},{"a":1,"n":"soundDelay","t":4,"rt":$n[0].Single,"sn":"soundDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"splash","t":4,"rt":$n[1].AudioClip,"sn":"splash"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"spray","t":4,"rt":System.Array.type(UnityEngine.UI.Image),"sn":"spray"},{"a":1,"n":"surfaces","t":4,"rt":System.Array.type(DuelPools.Surface),"sn":"surfaces","ro":true},{"a":1,"n":"tick","t":4,"rt":$n[0].Single,"sn":"tick","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"velocity","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"velocity"}]}; }, $n);
    /*DuelPools end.*/

    /*DuelPools+Chunk start.*/
    $m("DuelPools.Chunk", function () { return {"td":DuelPools,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"angle","t":4,"rt":$n[0].Single,"sn":"angle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"column","t":4,"rt":$n[0].Int32,"sn":"column","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"exposure","t":4,"rt":$n[0].Single,"sn":"exposure","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"part","t":4,"rt":$n[0].Int32,"sn":"part","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"position","t":4,"rt":$n[1].Vector2,"sn":"position"},{"a":2,"n":"row","t":4,"rt":$n[0].Int32,"sn":"row","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"speed","t":4,"rt":$n[1].Vector2,"sn":"speed"},{"a":2,"n":"spin","t":4,"rt":$n[0].Single,"sn":"spin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*DuelPools+Chunk end.*/

    /*DuelPools+Surface start.*/
    $m("DuelPools.Surface", function () { return {"td":DuelPools,"att":1048835,"a":1,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[1].Sprite,$n[0].Int32],"pi":[{"n":"sprite","pt":$n[1].Sprite,"ps":0},{"n":"columns","pt":$n[0].Int32,"ps":1}],"sn":"ctor"},{"a":2,"n":"Dissolve","t":8,"pi":[{"n":"column","pt":$n[0].Int32,"ps":0},{"n":"row","pt":$n[0].Int32,"ps":1},{"n":"exposure","pt":$n[0].Single,"ps":2}],"sn":"Dissolve","rt":$n[0].Boolean,"p":[$n[0].Int32,$n[0].Int32,$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"Upload","t":8,"sn":"Upload","rt":$n[0].Void},{"a":1,"n":"columns","t":4,"rt":$n[0].Int32,"sn":"columns","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"dirty","t":4,"rt":$n[0].Boolean,"sn":"dirty","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"height","t":4,"rt":$n[0].Int32,"sn":"height","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"pixels","t":4,"rt":System.Array.type(UnityEngine.Color),"sn":"pixels","ro":true},{"a":2,"n":"texture","t":4,"rt":$n[1].Texture2D,"sn":"texture","ro":true},{"a":1,"n":"width","t":4,"rt":$n[0].Int32,"sn":"width","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*DuelPools+Surface end.*/

    /*DuelSwipe start.*/
    $m("DuelSwipe", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"ArenaPoint","t":8,"pi":[{"n":"data","pt":$n[3].PointerEventData,"ps":0}],"sn":"ArenaPoint","rt":$n[1].Vector2,"p":[$n[3].PointerEventData]},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":2,"n":"OnDrag","t":8,"pi":[{"n":"data","pt":$n[3].PointerEventData,"ps":0}],"sn":"OnDrag","rt":$n[0].Void,"p":[$n[3].PointerEventData]},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"data","pt":$n[3].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[3].PointerEventData]},{"a":2,"n":"OnPointerUp","t":8,"pi":[{"n":"data","pt":$n[3].PointerEventData,"ps":0}],"sn":"OnPointerUp","rt":$n[0].Void,"p":[$n[3].PointerEventData]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"game","t":4,"rt":GameController,"sn":"game"},{"a":1,"n":"pointer","t":4,"rt":$n[0].Int32,"sn":"pointer","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"pulling","t":4,"rt":$n[0].Boolean,"sn":"pulling","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"swiped","t":4,"rt":$n[0].Boolean,"sn":"swiped","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"tracking","t":4,"rt":$n[0].Boolean,"sn":"tracking","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*DuelSwipe end.*/

    /*GameController start.*/
    $m("GameController", function () { return {"nested":[GameController.FighterSkin,GameController.Phase,GameController.Move],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Approach","t":8,"sn":"Approach","rt":$n[0].Void},{"a":1,"n":"BeginFight","t":8,"sn":"BeginFight","rt":$n[0].Void},{"a":2,"n":"BeginPull","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0}],"sn":"BeginPull","rt":$n[0].Boolean,"p":[$n[1].Vector2],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"CancelPull","t":8,"sn":"CancelPull","rt":$n[0].Void},{"a":1,"n":"ChangePhase","t":8,"pi":[{"n":"next","pt":GameController.Phase,"ps":0}],"sn":"ChangePhase","rt":$n[0].Void,"p":[GameController.Phase]},{"a":2,"n":"Drag","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0}],"sn":"Drag","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"EndPull","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0}],"sn":"EndPull","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":1,"n":"Finish","t":8,"pi":[{"n":"win","pt":$n[0].Boolean,"ps":0},{"n":"part","dv":-1,"o":true,"pt":$n[0].Int32,"ps":1}],"sn":"Finish","rt":$n[0].Void,"p":[$n[0].Boolean,$n[0].Int32]},{"a":1,"n":"FixedUpdate","t":8,"sn":"FixedUpdate","rt":$n[0].Void},{"a":1,"n":"FrameArena","t":8,"sn":"FrameArena","rt":$n[0].Void},{"a":1,"n":"Guide","t":8,"sn":"Guide","rt":$n[0].Void},{"a":1,"n":"Impact","t":8,"pi":[{"n":"position","pt":$n[1].Vector2,"ps":0}],"sn":"Impact","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":2,"n":"OnGestureReleased","t":8,"pi":[{"n":"swiped","pt":$n[0].Boolean,"ps":0}],"sn":"OnGestureReleased","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"PlayStrike","t":8,"pi":[{"n":"limb","pt":$n[0].Int32,"ps":0}],"sn":"PlayStrike","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"ResolveContact","t":8,"sn":"ResolveContact","rt":$n[0].Void},{"a":1,"n":"RestoreSpeed","t":8,"sn":"RestoreSpeed","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"StartRound","t":8,"sn":"StartRound","rt":$n[0].Void},{"a":1,"n":"SwipeProgress","is":true,"t":8,"pi":[{"n":"time","pt":$n[0].Single,"ps":0},{"n":"duration","pt":$n[0].Single,"ps":1}],"sn":"SwipeProgress","rt":$n[0].Single,"p":[$n[0].Single,$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"ToWorld","t":8,"pi":[{"n":"screen","pt":$n[1].Vector2,"ps":0}],"sn":"ToWorld","rt":$n[1].Vector2,"p":[$n[1].Vector2]},{"a":1,"n":"UpdateFall","t":8,"sn":"UpdateFall","rt":$n[0].Void},{"a":1,"n":"FinalMove","t":16,"rt":$n[0].Boolean,"g":{"a":1,"n":"get_FinalMove","t":8,"rt":$n[0].Boolean,"fg":"FinalMove","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"FinalMove"},{"a":1,"n":"Rival","t":16,"rt":DuelFighter,"g":{"a":1,"n":"get_Rival","t":8,"rt":DuelFighter,"fg":"Rival"},"fn":"Rival"},{"a":1,"n":"assisted","t":4,"rt":$n[0].Boolean,"sn":"assisted","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"bodyStart","t":4,"rt":$n[1].Vector2,"sn":"bodyStart"},{"a":1,"n":"burst","t":4,"rt":$n[1].Vector2,"sn":"burst"},{"a":1,"n":"burstTime","t":4,"rt":$n[0].Single,"sn":"burstTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cleared","t":4,"rt":$n[1].GameObject,"sn":"cleared"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deathSfx","t":4,"rt":$n[1].AudioSource,"sn":"deathSfx"},{"a":1,"n":"distance","t":4,"rt":$n[0].Single,"sn":"distance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"dodge","t":4,"rt":$n[1].AudioClip,"sn":"dodge"},{"a":1,"n":"dodgePlayed","t":4,"rt":$n[0].Boolean,"sn":"dodgePlayed","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"dragTime","t":4,"rt":$n[0].Single,"sn":"dragTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"duck","t":4,"rt":$n[0].Single,"sn":"duck","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"elapsed","t":4,"rt":$n[0].Single,"sn":"elapsed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"fightTime","t":4,"rt":$n[0].Single,"sn":"fightTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"finalInputSeconds","t":4,"rt":$n[0].Single,"sn":"finalInputSeconds","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"floor","t":4,"rt":$n[1].BoxCollider2D,"sn":"floor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"freeHitsRequired","t":4,"rt":$n[0].Int32,"sn":"freeHitsRequired","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"glancing","t":4,"rt":$n[0].Boolean,"sn":"glancing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"gripStart","t":4,"rt":$n[1].Vector2,"sn":"gripStart"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hand","t":4,"rt":$n[1].RectTransform,"sn":"hand"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"handHit","t":4,"rt":$n[1].AudioClip,"sn":"handHit"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"heavyHit","t":4,"rt":$n[1].AudioClip,"sn":"heavyHit"},{"a":1,"n":"held","t":4,"rt":$n[0].Int32,"sn":"held","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hero","t":4,"rt":DuelFighter,"sn":"hero"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hitVfx","t":4,"rt":DuelHitVfx,"sn":"hitVfx"},{"a":1,"n":"hits","t":4,"rt":$n[0].Int32,"sn":"hits","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hurt","t":4,"rt":$n[1].AudioClip,"sn":"hurt"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"impact","t":4,"rt":$n[1].AudioSource,"sn":"impact"},{"at":[new UnityEngine.SerializeFieldAttribute(),new UnityEngine.RangeAttribute(0.1, 1.0)],"a":1,"n":"jumpSpeed","t":4,"rt":$n[0].Single,"sn":"jumpSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute(),new UnityEngine.RangeAttribute(0.1, 1.0)],"a":1,"n":"kickSpeed","t":4,"rt":$n[0].Single,"sn":"kickSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"knockedDown","t":4,"rt":$n[1].GameObject,"sn":"knockedDown"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"liquids","t":4,"rt":DuelPools,"sn":"liquids"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"luna","t":4,"rt":LunaController,"sn":"luna"},{"a":1,"n":"move","t":4,"rt":GameController.Move,"sn":"move","box":function ($v) { return Bridge.box($v, GameController.Move, System.Enum.toStringFn(GameController.Move));}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"moveLabels","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"moveLabels"},{"a":1,"n":"moved","t":4,"rt":$n[0].Boolean,"sn":"moved","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute(),new UnityEngine.RangeAttribute(1.0, 2.0)],"a":1,"n":"opponentApproachSpeed","t":4,"rt":$n[0].Single,"sn":"opponentApproachSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"phase","t":4,"rt":GameController.Phase,"sn":"phase","box":function ($v) { return Bridge.box($v, GameController.Phase, System.Enum.toStringFn(GameController.Phase));}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pitCollisions","t":4,"rt":$n[1].GameObject,"sn":"pitCollisions"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pits","t":4,"rt":$n[1].GameObject,"sn":"pits"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"platform","t":4,"rt":$n[1].GameObject,"sn":"platform"},{"a":1,"n":"previousSpeed","t":4,"rt":$n[0].Single,"sn":"previousSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"previousStep","t":4,"rt":$n[0].Single,"sn":"previousStep","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute(),new UnityEngine.RangeAttribute(0.1, 1.0)],"a":1,"n":"punchSpeed","t":4,"rt":$n[0].Single,"sn":"punchSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"released","t":4,"rt":$n[0].Boolean,"sn":"released","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"remaining","t":4,"rt":$n[0].Single,"sn":"remaining","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rivals","t":4,"rt":System.Array.type(DuelFighter),"sn":"rivals"},{"a":1,"n":"round","t":4,"rt":$n[0].Int32,"sn":"round","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"roundLabels","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"roundLabels"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"shade","t":4,"rt":$n[1].GameObject,"sn":"shade"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"skins","t":4,"rt":System.Array.type(GameController.FighterSkin),"sn":"skins"},{"a":1,"n":"slowing","t":4,"rt":$n[0].Boolean,"sn":"slowing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sparks","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"sparks"},{"a":1,"n":"start","t":4,"rt":$n[1].Vector2,"sn":"start"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"trail","t":4,"rt":$n[1].RectTransform,"sn":"trail"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"trailSegments","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"trailSegments"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"world","t":4,"rt":$n[1].RectTransform,"sn":"world"}]}; }, $n);
    /*GameController end.*/

    /*GameController+FighterSkin start.*/
    $m("GameController.FighterSkin", function () { return {"td":GameController,"att":1056771,"a":1,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"parts","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"parts"}]}; }, $n);
    /*GameController+FighterSkin end.*/

    /*GameController+Phase start.*/
    $m("GameController.Phase", function () { return {"td":GameController,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Approach","is":true,"t":4,"rt":GameController.Phase,"sn":"Approach","box":function ($v) { return Bridge.box($v, GameController.Phase, System.Enum.toStringFn(GameController.Phase));}},{"a":2,"n":"End","is":true,"t":4,"rt":GameController.Phase,"sn":"End","box":function ($v) { return Bridge.box($v, GameController.Phase, System.Enum.toStringFn(GameController.Phase));}},{"a":2,"n":"EnemyAttack","is":true,"t":4,"rt":GameController.Phase,"sn":"EnemyAttack","box":function ($v) { return Bridge.box($v, GameController.Phase, System.Enum.toStringFn(GameController.Phase));}},{"a":2,"n":"Flight","is":true,"t":4,"rt":GameController.Phase,"sn":"Flight","box":function ($v) { return Bridge.box($v, GameController.Phase, System.Enum.toStringFn(GameController.Phase));}},{"a":2,"n":"Guide","is":true,"t":4,"rt":GameController.Phase,"sn":"Guide","box":function ($v) { return Bridge.box($v, GameController.Phase, System.Enum.toStringFn(GameController.Phase));}},{"a":2,"n":"Pull","is":true,"t":4,"rt":GameController.Phase,"sn":"Pull","box":function ($v) { return Bridge.box($v, GameController.Phase, System.Enum.toStringFn(GameController.Phase));}},{"a":2,"n":"Result","is":true,"t":4,"rt":GameController.Phase,"sn":"Result","box":function ($v) { return Bridge.box($v, GameController.Phase, System.Enum.toStringFn(GameController.Phase));}}]}; }, $n);
    /*GameController+Phase end.*/

    /*GameController+Move start.*/
    $m("GameController.Move", function () { return {"td":GameController,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Counter","is":true,"t":4,"rt":GameController.Move,"sn":"Counter","box":function ($v) { return Bridge.box($v, GameController.Move, System.Enum.toStringFn(GameController.Move));}},{"a":2,"n":"Duck","is":true,"t":4,"rt":GameController.Move,"sn":"Duck","box":function ($v) { return Bridge.box($v, GameController.Move, System.Enum.toStringFn(GameController.Move));}},{"a":2,"n":"Fight","is":true,"t":4,"rt":GameController.Move,"sn":"Fight","box":function ($v) { return Bridge.box($v, GameController.Move, System.Enum.toStringFn(GameController.Move));}},{"a":2,"n":"Kick","is":true,"t":4,"rt":GameController.Move,"sn":"Kick","box":function ($v) { return Bridge.box($v, GameController.Move, System.Enum.toStringFn(GameController.Move));}},{"a":2,"n":"Push","is":true,"t":4,"rt":GameController.Move,"sn":"Push","box":function ($v) { return Bridge.box($v, GameController.Move, System.Enum.toStringFn(GameController.Move));}},{"a":2,"n":"Slip","is":true,"t":4,"rt":GameController.Move,"sn":"Slip","box":function ($v) { return Bridge.box($v, GameController.Move, System.Enum.toStringFn(GameController.Move));}}]}; }, $n);
    /*GameController+Move end.*/

    /*LayoutController start.*/
    $m("LayoutController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"FitCanvas","t":8,"sn":"FitCanvas","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"arena","t":4,"rt":$n[1].RectTransform,"sn":"arena"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"background","t":4,"rt":$n[4].RawImage,"sn":"background"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"canvasRect","t":4,"rt":$n[1].RectTransform,"sn":"canvasRect"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"content","t":4,"rt":$n[1].RectTransform,"sn":"content"},{"a":1,"n":"lastImageSize","t":4,"rt":$n[1].Vector2,"sn":"lastImageSize"},{"a":1,"n":"lastSize","t":4,"rt":$n[1].Vector2,"sn":"lastSize"}]}; }, $n);
    /*LayoutController end.*/

    /*SPSCharacter start.*/
    $m("SPSCharacter", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Normal1","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal1","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal2","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal2","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal3","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal3","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal4","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal4","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal5","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal5","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal6","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal6","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal7","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal7","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Normal8","is":true,"t":4,"rt":SPSCharacter,"sn":"Normal8","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z1","is":true,"t":4,"rt":SPSCharacter,"sn":"Z1","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z2","is":true,"t":4,"rt":SPSCharacter,"sn":"Z2","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z3","is":true,"t":4,"rt":SPSCharacter,"sn":"Z3","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z4","is":true,"t":4,"rt":SPSCharacter,"sn":"Z4","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z5","is":true,"t":4,"rt":SPSCharacter,"sn":"Z5","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z6","is":true,"t":4,"rt":SPSCharacter,"sn":"Z6","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z7","is":true,"t":4,"rt":SPSCharacter,"sn":"Z7","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":2,"n":"Z8","is":true,"t":4,"rt":SPSCharacter,"sn":"Z8","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}}]}; }, $n);
    /*SPSCharacter end.*/

    /*LunaController start.*/
    $m("LunaController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"ApplyBackground","t":8,"sn":"ApplyBackground","rt":$n[0].Void},{"a":2,"n":"AttackDelayForRound","t":8,"pi":[{"n":"round","pt":$n[0].Int32,"ps":0}],"sn":"AttackDelayForRound","rt":$n[0].Single,"p":[$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"OnGestureReleased","t":8,"pi":[{"n":"swiped","pt":$n[0].Boolean,"ps":0}],"sn":"OnGestureReleased","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"OpenStore","t":8,"sn":"OpenStore","rt":$n[0].Void},{"a":2,"n":"PlayerSkinForRound","t":8,"pi":[{"n":"round","pt":$n[0].Int32,"ps":0}],"sn":"PlayerSkinForRound","rt":SPSCharacter,"p":[$n[0].Int32],"box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":1,"n":"ShowEndCard","t":8,"sn":"ShowEndCard","rt":$n[0].Void},{"a":2,"n":"ShowEndUI","t":8,"sn":"ShowEndUI","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("App Image", 0, null)],"a":2,"n":"AppImage","t":4,"rt":$n[1].Texture2D,"sn":"AppImage"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("App Name", -1, null, false, null)],"a":2,"n":"AppName","t":4,"rt":$n[0].String,"sn":"AppName"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BG", 0, null)],"a":2,"n":"BG","t":4,"rt":$n[1].Texture2D,"sn":"BG"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BGM", 0, null)],"a":2,"n":"BGM","t":4,"rt":$n[1].AudioClip,"sn":"BGM"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Click", -1, null, false, null)],"a":2,"n":"LimitClick","t":4,"rt":$n[0].Boolean,"sn":"LimitClick","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Max Click", -1, null, false, null)],"a":2,"n":"MaxClick","t":4,"rt":$n[0].Int32,"sn":"MaxClick","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Time Play", -1, null, false, null)],"a":2,"n":"TimePlay","t":4,"rt":$n[0].Single,"sn":"TimePlay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Time Play", -1, null, false, null)],"a":2,"n":"UseTime","t":4,"rt":$n[0].Boolean,"sn":"UseTime","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"appIcon","t":4,"rt":$n[4].RawImage,"sn":"appIcon"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"appNameLabel","t":4,"rt":$n[5].TextMeshProUGUI,"sn":"appNameLabel"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"background","t":4,"rt":$n[4].RawImage,"sn":"background"},{"a":1,"n":"clickCount","t":4,"rt":$n[0].Int32,"sn":"clickCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ctaButtons","t":4,"rt":System.Array.type(UnityEngine.UI.Button),"sn":"ctaButtons"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Delay Attack 1", -1, null, false, null)],"a":2,"n":"delayAttack1","t":4,"rt":$n[0].Single,"sn":"delayAttack1","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Delay Attack 2", -1, null, false, null)],"a":2,"n":"delayAttack2","t":4,"rt":$n[0].Single,"sn":"delayAttack2","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Delay Attack 3", -1, null, false, null)],"a":2,"n":"delayAttack3","t":4,"rt":$n[0].Single,"sn":"delayAttack3","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"endCard","t":4,"rt":$n[1].GameObject,"sn":"endCard"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"endUI","t":4,"rt":$n[1].GameObject,"sn":"endUI"},{"a":1,"n":"installBaseScale","t":4,"rt":$n[1].Vector3,"sn":"installBaseScale"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"installSign","t":4,"rt":$n[1].RectTransform,"sn":"installSign"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"musicSource","t":4,"rt":$n[1].AudioSource,"sn":"musicSource"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Opponent - Level 1", -1, "Character", false, null)],"a":2,"n":"opponent1","t":4,"rt":SPSCharacter,"sn":"opponent1","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Opponent - Level 2", -1, "Character", false, null)],"a":2,"n":"opponent2","t":4,"rt":SPSCharacter,"sn":"opponent2","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Opponent - Level 3", -1, "Character", false, null)],"a":2,"n":"opponent3","t":4,"rt":SPSCharacter,"sn":"opponent3","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"panorama","t":4,"rt":$n[4].RawImage,"sn":"panorama"},{"a":1,"n":"playSeconds","t":4,"rt":$n[0].Single,"sn":"playSeconds","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.Serialization.FormerlySerializedAsAttribute("playerSkin"),new UnityEngine.LunaPlaygroundFieldAttribute("Player 1", -1, "Character", false, null)],"a":2,"n":"player1","t":4,"rt":SPSCharacter,"sn":"player1","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"at":[new UnityEngine.Serialization.FormerlySerializedAsAttribute("playerSkin2"),new UnityEngine.LunaPlaygroundFieldAttribute("Player 2", -1, "Character", false, null)],"a":2,"n":"player2","t":4,"rt":SPSCharacter,"sn":"player2","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"at":[new UnityEngine.Serialization.FormerlySerializedAsAttribute("playerSkin3"),new UnityEngine.LunaPlaygroundFieldAttribute("Player 3", -1, "Character", false, null)],"a":2,"n":"player3","t":4,"rt":SPSCharacter,"sn":"player3","box":function ($v) { return Bridge.box($v, SPSCharacter, System.Enum.toStringFn(SPSCharacter));}},{"a":1,"n":"pulseTime","t":4,"rt":$n[0].Single,"sn":"pulseTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"timeExpired","t":4,"rt":$n[0].Boolean,"sn":"timeExpired","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.Serialization.FormerlySerializedAsAttribute("arenaGrid"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"valleyBackdrop","t":4,"rt":$n[1].GameObject,"sn":"valleyBackdrop"}]}; }, $n);
    /*LunaController end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    }});
