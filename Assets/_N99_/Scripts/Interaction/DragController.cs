using System;
using System.Collections.Generic;
using UnityEngine;
using Sandbox.Character;
using Sandbox.Ragdoll;

namespace Sandbox.Interaction
{
    /// <summary>
    /// Grab-and-drag for individual rigid bodies — one independent grab per pointer, so a
    /// ragdoll can be held by a hand and a foot at the same time.
    ///
    /// Each grab is a <see cref="DragHandle"/> — the reference build's mechanism: an invisible
    /// proxy body welded to the part under the pointer by an angle-locked HingeJoint2D, with the
    /// proxy driven onto the pointer every tick. Not a spring: the grabbed part keeps its heading
    /// and the whole body is dragged through the weld with real momentum.
    ///
    /// Input is read from the New Input System only: the mouse button through the shared
    /// GameInput asset's WorldInput.Press action, and touches through EnhancedTouch so that
    /// several simultaneous fingers each keep their own grab (GameInput's Press/PointerMove
    /// only track a single primary touch, which would collapse multi-finger grabs into one).
    ///
    /// Frame order follows the reference (SandboxGame): Update() records the pointers, hands each
    /// live grab its newest position and takes the fling-speed sample when the pointer actually moved;
    /// FixedUpdate() creates and releases grabs on the Began/Ended edges alongside the physics they
    /// drive; LateUpdate(), after that frame's physics steps, runs every handle's
    /// <see cref="DragHandle.SynchronizeAfterPhysics"/> — once per frame, not per physics step, which is
    /// what keeps the proxy's pull even when a frame carries two steps.
    ///
    /// At game speed x0 neither FixedUpdate nor the weld runs, so a press there starts a
    /// <see cref="FrozenDrag"/> instead, driven from Update and dropped as soon as time runs again.
    /// </summary>
    public class DragController : MonoBehaviour
    {
        private class Grab
        {
            public DragHandle Drag;
            /// <summary>The object that wants to know it is being grabbed (body part, weapon); null if the object doesn't care.</summary>
            public IGrabbable Grabbable;

            /// <summary>Screen position in CSS pixels (the reference's SpeedPosition) and (unscaled) time of the most
            /// recent frame on which the pointer actually MOVED — the reference's PointerGesture only takes a speed
            /// sample on a motion sample, so a frame with the pointer at rest neither zeroes the speed nor dilutes it.
            /// The release impulse is proportional to <see cref="Speed"/>, unless the pointer has rested longer than
            /// <see cref="RestSeconds"/>.</summary>
            public Vector2 LastCss;
            public float LastMoveTime;
            public float Speed;

            /// <summary>Fling speed (CSS px/s) as the reference's PointerGesture.SpeedAt reports it: zero once the pointer has rested.</summary>
            public float SpeedAt(float now) => now - this.LastMoveTime > RestSeconds ? 0f : this.Speed;
        }

        /// <summary>The reference's PointerGesture.SpeedAt: a pointer that has not moved for this long throws nothing.</summary>
        private const float RestSeconds = 0.05f;

        /// <summary>A pointer currently held down, kept alive across every FixedUpdate tick
        /// until its Ended edge is observed — never a single-tick buffer, since FixedUpdate
        /// can run zero, one or several times per Update() call depending on frame rate.</summary>
        private struct ActivePointer
        {
            public Vector2 ScreenPosition;
            public bool BeganPending;
        }

        private readonly struct EndedPointer
        {
            public EndedPointer(int id, Vector2 screenPosition, bool began)
            {
                this.Id = id;
                this.ScreenPosition = screenPosition;
                this.Began = began;
            }

            public int Id { get; }
            public Vector2 ScreenPosition { get; }

            /// <summary>True when the pointer began and ended before FixedUpdate ever
            /// observed it (a tap shorter than one physics tick) — HandlePointer still needs
            /// the Began edge, or the grab-then-release never happens at all.</summary>
            public bool Began { get; }
        }

        /// <summary>Pointer id used for the mouse, kept clear of touch fingerIds (which start at 0).</summary>
        private const int MousePointerId = -1;

        [Tooltip("Camera used to turn pointer position into world space. Defaults to Camera.main.")]
        public Camera cam;

        // Re-resolved on every access rather than cached once in Awake: additive loading from
        // Boot briefly keeps two MainCamera-tagged cameras alive at once (Boot's and Gameplay's),
        // so a one-time Awake cache can latch onto Boot's camera and never recover once it's
        // unloaded. Matches the same self-healing pattern already used by CameraPanController and
        // every PlacementController (WeaponPlacementController, CharacterPlacementController, etc.).
        private Camera ActiveCamera
        {
            get
            {
                if (!this.cam) this.cam = Camera.main;
                return this.cam;
            }
        }

        [Header("Grab (proxy body welded to the part, as in the reference)")]
        [Tooltip("Mass (kg) of the invisible body proxy welded to the grabbed part. The reference derives it " +
                 "from the DragAndDrop type's auto-mass (a 10.17×20.35 px box at 50 px/unit, density 1 → ~0.083 kg), " +
                 "against a reference body totalling ReferenceScale.ReferenceTotalMass (1.892 kg) — proxy is " +
                 "~4.4% of body weight there. A character's body here totals ReferenceScale.TotalMass (7 kg) " +
                 "instead of its own natural, area-scaled ~0.47 kg, deliberately inflated so verbatim-copied " +
                 "torques produce the reference's angular accelerations (see ReferenceScale's own doc comment) — " +
                 "so matching that SAME proportion against THIS body needs the proxy scaled by " +
                 "ReferenceScale.MassRatio (≈3.7) on top of the area conversion: 0.083 × MassRatio ≈ 0.307 kg, not " +
                 "the ~0.021 kg an area-only conversion gives. A proxy converted by area alone is proportionally " +
                 "~15x too light against this project's (deliberately heavier) body — the grabbed character " +
                 "barely follows the pointer instead of folding as readily as the reference. The heavier the " +
                 "proxy, the more tightly the grab point tracks the pointer, since the solver balances the weld " +
                 "by the mass on each side.")]
        [SerializeField] private float proxyMass = 0.083f * ReferenceScale.MassRatio;

        [Header("Throw")]
        [Tooltip("Releasing the grab gives the held part an impulse toward the pointer, with magnitude = " +
                 "pointer speed ÷ this value × the part's mass — the reference formula (99Night-Unity " +
                 "DragHandle.Release: pixelsPerSecond / 75 × mass). The reference's speed is the pointer's SCREEN " +
                 "speed in CSS pixels/s (screen pixels ÷ the device's display density), not a world speed, so it is " +
                 "sampled the same way here; the resulting Δv (reference units/s) is then converted to this project's " +
                 "units (× 50/100). 0 = no throw.")]
        [SerializeField] private float throwSpeedDivisor = 75f;

        [Tooltip("Orthographic size (units) at which a released body keeps all the momentum the drag gave it. The " +
                 "reference shows 7.2 / 0.985 = 7.31 of its units (50 px/unit) above and below centre at its default " +
                 "zoom, i.e. 3.655 units here; zoomed out further, the same swipe drags the body faster through the " +
                 "world, so on release its velocity is scaled by this ÷ the camera's size. 0 = never scale.")]
        [SerializeField] private float referenceOrthographicSize = 3.655f;

        private readonly Dictionary<int, Grab> _grabs = new Dictionary<int, Grab>();
        private readonly Dictionary<int, FrozenDrag> _frozenDrags = new Dictionary<int, FrozenDrag>();
        private readonly Dictionary<int, ActivePointer> _activePointers = new Dictionary<int, ActivePointer>();
        private readonly List<EndedPointer> _endedPointers = new List<EndedPointer>();
        private readonly List<int> _activePointerIds = new List<int>();
        private readonly List<int> _seen = new List<int>();
        private readonly List<int> _stale = new List<int>();

        /// <summary>The reference's PointerCoordinates.DevicePixelsPerCssPixel, read once.</summary>
        private static float _pixelsPerCssPixel;


        /// <summary>Raised right after BeginGrab succeeds when the picked body sits inside a
        /// character's hierarchy (Analytics TECHSPEC.md §10.5 S20a). This includes a weapon
        /// currently held in that character's hand, since a gripped weapon is parented under its
        /// holder's transform (see the hand-redirect below, inside Begin). It never fires for a
        /// loose weapon/prop/bomb or a severed limb, which unparent from the character on detach.</summary>
        public event Action<CharacterHandle> CharacterGrabbed;

        // Playable port: legacy UnityEngine.Input (Luna has no Input System / EnhancedTouch).
        /// <summary>Every enabled controller, so code with no scene reference (CharacterConverter, static) can let go
        /// of a body before it is released.</summary>
        private static readonly List<DragController> s_live = new List<DragController>(2);

        private void OnEnable()
        {
            if (!s_live.Contains(this)) s_live.Add(this);
        }

        private void OnDisable()
        {
            s_live.Remove(this);
            this.ReleaseAll();
        }

        /// <summary><see cref="ReleaseGrabsOn"/> on every enabled controller.</summary>
        public static void ReleaseGrabsOnAll(Transform root)
        {
            if (!root) return;
            for (int i = s_live.Count - 1; i >= 0; i--)
            {
                if (s_live[i]) s_live[i].ReleaseGrabsOn(root);
                else s_live.RemoveAt(i);
            }
        }

        /// <summary>Grabs currently held. Diagnostics / tests only.</summary>
        public int GrabCount => this._grabs.Count;

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetLiveControllers() => s_live.Clear();

        /// <summary>Latches what happened on the input devices this frame — the mouse's
        /// Began/Ended edges come from GameInput's Press callbacks, everything else is polled —
        /// then hands every live grab its newest pointer position (<see cref="MoveGrabs"/>).
        /// A pointer stays in _activePointers for as long as it is held, across however many
        /// FixedUpdate ticks land before the next Update() call — a per-tick buffer would get
        /// cleared out from under a still-held pointer whenever FixedUpdate runs more than
        /// once per Update, wrongly reading as the pointer having vanished. No joint or
        /// physics work happens here; FixedUpdate creates and releases grabs, LateUpdate drives them.</summary>
        private void Update()
        {
            this.ReadDevices();
            this.MoveGrabs();
            this.MoveFrozenDrags();
        }

        private void ReadDevices()
        {
            // Press / release edges come from LegacyPointer's frame-to-frame comparison: Luna never reports
            // TouchPhase.Began / Ended, so phase-based edges missed most grabs there.
            List<LegacyPointer.Pointer> ended = LegacyPointer.Ended;
            for (int i = 0; i < ended.Count; i++)
            {
                if (this._activePointers.ContainsKey(ended[i].Id)) this.EndPointer(ended[i].Id, ended[i].Position);
            }

            List<LegacyPointer.Pointer> held = LegacyPointer.Held;
            List<LegacyPointer.Pointer> began = LegacyPointer.Began;
            for (int i = 0; i < held.Count; i++)
            {
                LegacyPointer.Pointer p = held[i];
                bool isNew = false;
                for (int b = 0; b < began.Count; b++) if (began[b].Id == p.Id) { isNew = true; break; }
                if (isNew) this.BeginPointer(p.Id, p.Position);
                else if (this._activePointers.ContainsKey(p.Id)) this.MovePointer(p.Id, p.Position);
            }
        }

        /// <summary>The reference's per-frame MoveGrab: every live grab learns where its pointer is now, and
        /// a pointer that actually moved since its last sample refreshes the fling speed (unscaled time, as
        /// the reference measures it).</summary>
        private void MoveGrabs()
        {
            Camera activeCamera = this.ActiveCamera;
            if (!activeCamera) return;
            float now = Time.unscaledTime;
            foreach (KeyValuePair<int, Grab> entry in this._grabs)
            {
                if (!this._activePointers.TryGetValue(entry.Key, out ActivePointer pointer)) continue;
                Grab grab = entry.Value;
                if (grab.Drag == null || !grab.Drag.Alive) continue;
                this.SamplePointerSpeed(grab, CssPixels(pointer.ScreenPosition), now);
                grab.Drag.Move(Sandbox.Interaction.CameraMath.ScreenToWorld(activeCamera, pointer.ScreenPosition));
            }
        }

        /// <summary>Moves every object dragged at game speed x0 to its pointer. The moment time runs again physics
        /// owns those objects, so the drags end there and the pointers hold nothing until they lift.</summary>
        private void MoveFrozenDrags()
        {
            if (this._frozenDrags.Count == 0) return;
            if (Time.timeScale > 0f)
            {
                this._frozenDrags.Clear();
                return;
            }

            Camera activeCamera = this.ActiveCamera;
            if (!activeCamera) return;
            foreach (KeyValuePair<int, FrozenDrag> entry in this._frozenDrags)
            {
                if (!entry.Value.Alive) continue;
                if (!this._activePointers.TryGetValue(entry.Key, out ActivePointer pointer)) continue;
                entry.Value.MoveTo(Sandbox.Interaction.CameraMath.ScreenToWorld(activeCamera, pointer.ScreenPosition));
            }
        }

        /// <summary>After this frame's physics steps: put every proxy back on its pointer (the reference's
        /// SynchronizeAfterPhysics in SandboxGame.LateUpdate).</summary>
        private void LateUpdate()
        {
            foreach (KeyValuePair<int, Grab> entry in this._grabs)
            {
                DragHandle dragHandle = entry.Value.Drag;
                if (dragHandle != null && dragHandle.Alive) dragHandle.SynchronizeAfterPhysics(Time.deltaTime);
            }
        }

        /// <summary>Starts tracking a pressed pointer, unless it pressed on UI: that press belongs to the UI, and a
        /// body lying under the button must not be grabbed along with it. The pointer then stays untracked until it
        /// lifts, so sliding off the button onto a body grabs nothing either. At game speed x0 FixedUpdate would never
        /// see a Began edge, so the press starts its drag right here instead.</summary>
        private void BeginPointer(int id, Vector2 screenPosition)
        {
            if (PointerGestureInput.IsOverUi(screenPosition))
            {
                return;
            }

            bool isFrozen = Time.timeScale <= 0f;
            this._activePointers[id] = new ActivePointer
            {
                ScreenPosition = screenPosition,
                BeganPending = !isFrozen
            };

            if (isFrozen)
            {
                this.BeginFrozenDrag(id, screenPosition);
            }
        }

        private void BeginFrozenDrag(int id, Vector2 screenPosition)
        {
            Camera activeCamera = this.ActiveCamera;
            if (!activeCamera) return;

            Vector2 world = Sandbox.Interaction.CameraMath.ScreenToWorld(activeCamera, screenPosition);
            Rigidbody2D rb = BodyPicker.Pick(world);
            if (!rb) return;

            Rigidbody2D target = DragTargetOf(rb, rb.GetComponent<IGrabbable>());
            this._frozenDrags[id] = new FrozenDrag(target, world);
            this.ReportCharacterGrabbed(rb);
        }

        private void MovePointer(int id, Vector2 screenPosition)
        {
            ActivePointer pointer = this._activePointers[id];
            pointer.ScreenPosition = screenPosition;
            this._activePointers[id] = pointer;
        }

        private void EndPointer(int id, Vector2 screenPosition)
        {
            this._frozenDrags.Remove(id);
            if (!this._activePointers.TryGetValue(id, out ActivePointer pointer))
            {
                return;
            }

            this._activePointers.Remove(id);

            // A pointer with no grab and no pending Began has nothing for FixedUpdate to do. Queuing it anyway would
            // grow the list on every tap at game speed x0, where FixedUpdate, which drains it, is not running.
            if (pointer.BeganPending || this._grabs.ContainsKey(id))
            {
                this._endedPointers.Add(new EndedPointer(id, screenPosition, pointer.BeganPending));
            }
        }

        /// <summary>Drives HandlePointer for every currently-held pointer and every pointer
        /// that ended since the last tick, so grabs begin and end on the same step as the
        /// physics they drive.</summary>
        private void FixedUpdate()
        {
            if (!this.ActiveCamera) return;

            _seen.Clear();

            // Snapshot the ids first: writing this._activePointers[id] back below, while still
            // foreach-ing the dictionary itself, throws InvalidOperationException on Unity's
            // Mono/IL2CPP runtime even though the key already exists and the structure doesn't
            // change — unlike modern .NET Core, that runtime bumps the version on every Insert.
            this._activePointerIds.Clear();
            this._activePointerIds.AddRange(this._activePointers.Keys);

            foreach (int id in this._activePointerIds)
            {
                ActivePointer pointer = this._activePointers[id];
                HandlePointer(id, pointer.ScreenPosition, pointer.BeganPending, false);
                if (pointer.BeganPending)
                {
                    pointer.BeganPending = false;
                    this._activePointers[id] = pointer;
                }
                _seen.Add(id);
            }

            foreach (EndedPointer ended in this._endedPointers)
                HandlePointer(ended.Id, ended.ScreenPosition, ended.Began, true);
            this._endedPointers.Clear();

            // A pointer can vanish without an Ended phase (focus loss, app switch). Without this
            // its weld would stay attached to the part forever.
            _stale.Clear();
            foreach (var id in _grabs.Keys)
                if (!_seen.Contains(id)) _stale.Add(id);
            foreach (var id in _stale) Release(id);
        }

        /// <summary>One pointer's edge handling on a physics tick: a Began edge grabs, an Ended edge releases
        /// (with the throw), and in between the grab is dropped if its target is gone or has changed hands.
        /// The pointer's movement itself is fed in from Update (<see cref="MoveGrabs"/>), not here.</summary>
        public void HandlePointer(int id, Vector2 screenPos, bool began, bool ended)
        {
            Vector2 world = Sandbox.Interaction.CameraMath.ScreenToWorld(this.ActiveCamera, screenPos);

            if (began) Begin(id, world, screenPos);
            else if (_grabs.TryGetValue(id, out var grab))
            {
                // The grabbed part can disappear mid-drag: a weapon returned to its pool
                // (WeaponBody.ResetForPool / BombBody.RecycleToIdle), or the grabbed body erased or deleted.
                // It can also change hands mid-drag: a loose weapon dragged into a human is picked up on
                // contact (WeaponPickup), and from then on its DragTarget is the hand, not the body the
                // weld holds. The reference's proxy goes inert at that moment (the attached weapon is
                // unsimulated, so its joint no longer acts); here the grip is a joint of its own, so the
                // weld has to go or the two fight over a near-massless body. The pointer keeps nothing.
                bool handedOver = grab.Grabbable != null && grab.Drag != null && grab.Grabbable.DragTarget != grab.Drag.Target;
                bool gone = grab.Drag == null || !grab.Drag.Alive;
                if (handedOver || gone) this.Release(id);
            }

            if (!ended) return;
            Release(id, world);
        }

        public void Begin(int id, Vector2 world) =>
            this.Begin(id, world, this.ActiveCamera ? (Vector2)Sandbox.Interaction.CameraMath.WorldToScreen(this.ActiveCamera, world) : Vector2.zero);

        private void Begin(int id, Vector2 world, Vector2 screen)
        {
            Release(id);

            Rigidbody2D rb = BodyPicker.Pick(world);
            if (!rb) return;

            // A weapon currently held in a hand redirects its drag target to that hand (IGrabbable.DragTarget)
            // — welding the proxy to the weapon's own body directly would fight the joint holding it to the
            // hand, since that body is close to massless while gripped. BeginGrab/EndGrab follow the same
            // redirect (read off the target itself, not the originally clicked object): the reference's
            // DragHandle sets Dragging on AttachedHand's actor, not on the weapon, which is what lets the
            // whole ragdoll's upright balancer (Ragdoll.AnyGrabbed) see the grab and go limp — without this,
            // grabbing a held weapon left the character's own body still fighting to stand upright instead
            // of folding.
            var picked = rb.GetComponent<IGrabbable>();
            Rigidbody2D target = DragTargetOf(rb, picked);
            var grabbable = target != rb ? target.GetComponent<IGrabbable>() : picked;

            // The proxy mass is tuned against a character's scaled mass; a body that keeps the reference's own
            // mass (a weapon) asks for a lighter proxy so the weld pulls it the way the reference's does.
            float mass = this.proxyMass * (grabbable?.DragProxyMassScale ?? 1f);
            DragHandle dragHandle = new DragHandle(target, world, mass, this.transform);
            grabbable?.BeginGrab();
            this.ReportCharacterGrabbed(rb);

            _grabs[id] = new Grab { Drag = dragHandle, Grabbable = grabbable, LastCss = CssPixels(screen), LastMoveTime = Time.unscaledTime };
        }

        private static Rigidbody2D DragTargetOf(Rigidbody2D rb, IGrabbable picked)
        {
            Rigidbody2D target = picked != null ? picked.DragTarget : rb;
            return target ? target : rb;
        }

        private void ReportCharacterGrabbed(Rigidbody2D rb)
        {
            CharacterHandle grabbedCharacter = rb.GetComponentInParent<CharacterHandle>();
            if (grabbedCharacter)
            {
                this.CharacterGrabbed?.Invoke(grabbedCharacter);
            }
        }

        /// <summary>The reference's PointerGesture.Move: only a frame on which the pointer actually moved is a
        /// speed sample (distance since the previous sample over the unscaled time between them), so the fling
        /// speed is the pointer's real speed at the moment of release whatever the frame rate — sampling every
        /// physics tick instead read double speed on the tick that saw the move and zero on the tick that did not.
        /// Measured on screen, in CSS pixels, exactly as the reference measures it: a world-space speed grows with
        /// every step the camera zooms out, so the same gentle swipe used to throw the character several times
        /// further than the reference does.</summary>
        private void SamplePointerSpeed(Grab grab, Vector2 css, float now)
        {
            if (css == grab.LastCss) return;
            float dt = now - grab.LastMoveTime;
            if (dt > 0f) grab.Speed = Vector2.Distance(css, grab.LastCss) / dt;
            grab.LastCss = css;
            grab.LastMoveTime = now;
        }

        /// <summary>The reference's SpeedPosition: screen pixels ÷ display density (Android DisplayMetrics.density,
        /// 1 everywhere else), so a swipe of the same physical speed reads the same on every phone.</summary>
        private static Vector2 CssPixels(Vector2 screen)
        {
            if (_pixelsPerCssPixel <= 0f) _pixelsPerCssPixel = DevicePixelsPerCssPixel();
            return screen / _pixelsPerCssPixel;
        }

        private static float DevicePixelsPerCssPixel()
        {
            // Playable port: web build only (the game read Android display density here).
            return 1f;
        }

        void Release(int id) => Release(id, null);

        void Release(int id, Vector2? pointer)
        {
            if (!_grabs.TryGetValue(id, out var grab)) return;
            grab.Grabbable?.EndGrab();
            if (grab.Drag != null)
            {
                Rigidbody2D rb = grab.Drag.Target;
                // Order matters: remove the weld BEFORE applying the impulse, because a still-alive
                // proxy would immediately pull the newly-added velocity back toward the anchor point.
                // The reference build does it in the same order (DragHandle.Release applies the impulse
                // then Dispose, and by then its proxy is no longer having its position written).
                grab.Drag.Dispose();
                if (pointer.HasValue)
                {
                    this.ScaleCarriedMomentum(rb);
                    this.Throw(rb, pointer.Value, grab.SpeedAt(Time.unscaledTime));
                }
            }
            _grabs.Remove(id);
        }

        /// <summary>
        /// Brings the momentum a released body carries from the drag back to what the same swipe gives in the
        /// reference. The dragged body moves at the pointer's WORLD speed, and a swipe covers as much world as the
        /// camera shows: this camera shows up to <see cref="referenceOrthographicSize"/> ÷ orthographicSize times
        /// more world than the reference at its default zoom (5 vs 3.655 by default here), so the same gentle
        /// swipe let go of the character at 1.4x the speed and it flew ~1.5x as far (DragThrowTest, measured
        /// against the reference project). Every dynamic body of the grabbed ragdoll, or of a rig that is not one
        /// (<see cref="IDragCarriedRig"/>), is scaled together so it keeps its shape; zoomed in past the
        /// reference the factor stays 1, never boosting the throw.
        /// </summary>
        private void ScaleCarriedMomentum(Rigidbody2D rb)
        {
            Camera activeCamera = this.ActiveCamera;
            if (!rb || !rb.gameObject.activeInHierarchy || !activeCamera || this.referenceOrthographicSize <= 0f) return;
            float scale = Mathf.Min(1f, this.referenceOrthographicSize / activeCamera.orthographicSize);
            if (scale >= 1f) return;

            Sandbox.Ragdoll.Ragdoll ragdoll = rb.GetComponentInParent<Sandbox.Ragdoll.Ragdoll>();
            if (!ragdoll)
            {
                // The Prototype's rig is not a Ragdoll. Slowing only its grabbed piece left the other pieces at the
                // pointer's speed: it flew 12 u/s from an 11 u/s sweep and whipped round its core (spin 105 to
                // 205 deg/s on release, Play Mode 2026-11-25).
                IDragCarriedRig rig = rb.GetComponentInParent<IDragCarriedRig>();
                if (rig != null) rig.ScaleCarriedVelocity(scale);
                else rb.linearVelocity *= scale;
                return;
            }

            foreach (RagdollPart part in ragdoll.Parts)
            {
                if (part && part.Rigidbody && part.Rigidbody.bodyType == RigidbodyType2D.Dynamic)
                    part.Rigidbody.linearVelocity *= scale;
            }
        }

        /// <summary>
        /// The reference build's release (99Night-Unity DragHandle.Release): an impulse on EXACTLY the
        /// grabbed part, directed from that part's center of mass toward the pointer, with magnitude
        /// proportional to the fling speed times the part's mass. The rest of the body gets dragged
        /// along through its joints, so the whole character flies off while still flopping like a ragdoll.
        /// This is quite different from the old approach here (just clamping the velocity the spring had
        /// already transmitted): a fast flick can now actually throw the character. A body on an
        /// <see cref="IDragCarriedRig"/> that takes no flick (<see cref="IDragCarriedRig.IsFlickedOnRelease"/>)
        /// leaves with the momentum it carries.
        /// </summary>
        private void Throw(Rigidbody2D rb, Vector2 pointer, float pointerSpeed)
        {
            // An erased or pooled body is inactive, not null: the pool has already reset its velocity,
            // so an impulse here would make it respawn still flying.
            if (!rb || !rb.gameObject.activeInHierarchy || this.throwSpeedDivisor <= 0f || pointerSpeed <= 0f) return;

            // The Prototype is let go as its own reference lets go of one, whose drag has no flick. The flick lands
            // on the grabbed piece alone, and its core is most of its mass: out of an 11 u/s sweep it left at
            // 19.8 u/s spinning 319 deg/s, where the reference's core leaves a 12 u/s sweep at about 11 (Play Mode,
            // 2026-11-26).
            IDragCarriedRig rig = rb.GetComponentInParent<IDragCarriedRig>();
            if ((rig != null) && !rig.IsFlickedOnRelease) return;

            Vector2 toward = pointer - Sandbox.Ragdoll.LunaPhysicsCompat.WorldCenterOfMass(rb);
            if (toward.sqrMagnitude < 0.000001f) return;
            // Δv in reference units/s, then into this project's units (sprites at 100 px/unit instead of 50).
            float deltaV = pointerSpeed / this.throwSpeedDivisor * (ReferenceScale.ReferencePixelsPerUnit / ReferenceScale.PixelsPerUnit);
            float impulse = deltaV * rb.mass;
            rb.AddForce(toward.normalized * impulse, ForceMode2D.Impulse);
        }

        /// <summary>Lets go (no throw) of every grab whose body sits under <paramref name="root"/>; call before destroying it.</summary>
        public void ReleaseGrabsOn(Transform root)
        {
            if (!root) return;
            _stale.Clear();
            foreach (KeyValuePair<int, Grab> entry in this._grabs)
            {
                Rigidbody2D target = entry.Value.Drag != null ? entry.Value.Drag.Target : null;
                if (!target || target.transform.IsChildOf(root)) _stale.Add(entry.Key);
            }
            foreach (var id in _stale) Release(id);
            this._frozenDrags.Clear();
        }

        /// <summary>Lets go of everything currently held, with no throw impulse. Public for
        /// WorldResetController, which must call this first: each grab owns a live DragProxy object
        /// welded to the body it holds, and Release reaches through to the grabbable, so tearing a
        /// held body down before letting go of it strands the proxy and dereferences a dead
        /// component. Already snapshots the ids before releasing, and Release ignores an id it no
        /// longer holds, so repeat calls are harmless.</summary>
        public void ReleaseAll()
        {
            _stale.Clear();
            foreach (var id in _grabs.Keys) _stale.Add(id);
            foreach (var id in _stale) Release(id);
            this._frozenDrags.Clear();
        }

    }
}
