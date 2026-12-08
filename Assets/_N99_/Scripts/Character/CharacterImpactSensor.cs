using System;
using System.Collections.Generic;
using _Project.Scripts.World;
using Sandbox.Core;
using Sandbox.Ragdoll;
using UnityEngine;

namespace Sandbox.Character
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>One character slamming into the tile world hard enough to be worth presenting -
    /// a thud, a spray of blood, or whatever else subscribes.</summary>
    public readonly struct CharacterImpact
    {
        public readonly Ragdoll Body;

        /// <summary>Whose body it is - faction and variant, for a consumer that tints by character.
        /// Null when the prefab carries no identity, which no shipped character does.</summary>
        public readonly CharacterIdentity Identity;

        /// <summary>The part that carried the impact. Always <see cref="PartKind.Torso"/> today -
        /// <see cref="CharacterImpactSensor"/> watches nothing else - and kept as a field so a
        /// consumer reads what actually landed rather than assuming it.</summary>
        public readonly PartKind Part;

        /// <summary>Where it landed, for a positioned cue.</summary>
        public readonly Vector2 Position;

        /// <summary>Velocity that part carried into the surface, before the solver stopped it. Its
        /// direction points INTO the surface, which is what a consumer throwing something back out
        /// of the impact needs.</summary>
        public readonly Vector2 Velocity;

        /// <summary>Approach speed (u/s), the magnitude of <see cref="Velocity"/>.</summary>
        public readonly float Speed;

        /// <summary>How hard the landing actually was: the part's mass times the velocity the
        /// collision took out of it, in N*s. This, not <see cref="Speed"/>, is what the threshold is
        /// built on - see <see cref="CharacterImpactConfig"/>. Carried for diagnostics and for a
        /// future consumer that wants to scale with it; no consumer reads it today, because an impact
        /// is reported or it is not and every cue is the same size either way.</summary>
        public readonly float Impulse;

        public CharacterImpact(Ragdoll body, CharacterIdentity identity, PartKind part, Vector2 position, Vector2 velocity, float impulse)
        {
            this.Body = body;
            this.Identity = identity;
            this.Part = part;
            this.Position = position;
            this.Velocity = velocity;
            this.Speed = velocity.magnitude;
            this.Impulse = impulse;
        }
    }

    /// <summary>
    /// Raises <see cref="HardImpact"/> when this character's TORSO hits the tile world hard - the
    /// ground or a wall, which are the same thing here: every chunk <see cref="TileChunkView"/> builds
    /// sits on the Tile layer, so one contact filter covers both.
    ///
    /// Only the torso is watched, and only while the character is alive (GD decisions, 2026-09-21).
    ///
    /// Torso only: a ragdoll thrown at a wall lands its hands, feet and head on it too, and those
    /// contacts are what a body does on the way down rather than the fall itself; ignoring them means
    /// one landing produces one event by construction, not by arbitration. The trade is stated
    /// plainly: a body that lands cleanly on its feet, or one whose limbs take the whole fall, reports
    /// NOTHING, because its torso never touched a tile.
    ///
    /// Alive only: a corpse makes no sound and sheds no blood here, however it lands. Death is also
    /// where a body stops being one - every limb detaches into its own object, leaving the torso alone
    /// in <see cref="Ragdoll.Parts"/> - so anything reported after it would be one part of a body that
    /// no longer exists. The check mirrors ZombieInfector's: dead, converted, or limp.
    ///
    /// The reference has no such event (its only collision cue, Girya, belongs to the kettlebell prop
    /// alone), so the detection rule is this project's own. It follows the shape of the one the
    /// reference does use for props, ReferenceBoxImpact: watch for a contact that is NEW this tick,
    /// and judge it by what the body brought into it. What an impact then produces is entirely the
    /// subscribers' business - this component plays nothing and spawns nothing.
    ///
    /// "How hard" is an IMPULSE, mass times the velocity the collision removed, and the one threshold
    /// it is compared against lives on <see cref="CharacterImpactConfig"/> - see that type for why
    /// mass belongs in the measure, and for the measurements behind the default. An impact is either
    /// reported or it is not; the sensor grades nothing, because no consumer scales with it. Both
    /// halves of the subtraction have to be gathered here: by the time a contact shows
    /// up in <see cref="Rigidbody2D.GetContacts(ContactFilter2D, List{Collider2D})"/> the solver has
    /// already taken the velocity out, so this tick reads what is LEFT and the previous tick, kept in
    /// <see cref="_previousVelocity"/>, is what arrived. Their difference is the impact; the earlier
    /// of the two is also the approach direction a subscriber needs to throw anything back out of the
    /// surface.
    ///
    /// The config's CooldownSeconds still holds the next impact off, for the torso bouncing or
    /// rolling on after it first lands - the same job BreakableBody's busy window does for a prop's
    /// clank, kept here because the sensor has no clip to measure. Every subscriber inherits that
    /// gate, so none of them needs one of its own.
    ///
    /// Runs per character per physics step and allocates nothing: one GetContacts into a shared
    /// buffer, and two fields of memory.
    /// </summary>
    [DisallowMultipleComponent]
    [RequireComponent(typeof(Ragdoll))]
    public class CharacterImpactSensor : MonoBehaviour, ICharacterTick, ICharacterSpawnReset
    {
        /// <summary>Every character's hard landings, for a scene-level consumer to present -
        /// <see cref="CharacterHealth.HealthLost"/>'s counterpart for impacts. Static for the same
        /// reason: the character is a pooled prefab instance and cannot hold a scene reference, so the
        /// presentation side subscribes once instead of being injected into every body.</summary>
        public static event Action<CharacterImpact> HardImpact;

        /// <summary>Reads contacts after the body has been driven this tick, like ZombieInfector.</summary>
        public int TickOrder => CharacterTickSystem.OrderAfterBody;

        [Tooltip("The impulse threshold and the retrigger gate. One asset shared by every character (Settings/Character/SO_ImpactConfig); left empty, a default instance is created at runtime.")]
        [SerializeField] private CharacterImpactConfig config;

        private CharacterImpactConfig _cfg;
        private Ragdoll _ragdoll;
        private CharacterIdentity _identity;

        /// <summary>Optional: a rig with no health never counts as dead, so an editor harness can drive
        /// this component without building a whole character.</summary>
        private int _tileMask;
        private bool _hasFilter;

        /// <summary>Whether the torso was touching a tile on the previous tick - a contact only counts
        /// as an impact on the step it appears.</summary>
        private bool _wasTouching;

        /// <summary>The torso's velocity on the previous tick. See the class comment for why the
        /// current one is useless on its own.</summary>
        private Vector2 _previousVelocity;

        private float _time;
        private float _quietUntil;

        /// <summary>The assigned asset, or a default instance created on first use - the same fallback
        /// <see cref="CharacterHealth.Cfg"/> provides, so a prefab with an empty slot still behaves.</summary>
        public CharacterImpactConfig Cfg
        {
            get
            {
                if (this.config) return this.config;
                if (this._cfg == null) this._cfg = ScriptableObject.CreateInstance<CharacterImpactConfig>();
                return this._cfg;
            }
        }

        /// <summary>Impacts reported since this sensor initialised. Diagnostics / tests only.</summary>
        public int ImpactCount { get; private set; }

        /// <summary>Impulse (N*s) of the most recent reported impact. Diagnostics / tests only.</summary>
        public float LastImpactImpulse { get; private set; }

        /// <summary>Hardest impulse (N*s) this body has reported since it was initialised - the peak of
        /// a fall, which is the number to tune MinTorsoImpulse against. A body that lands and then rolls
        /// reports several impacts, and only the first of them is the landing.
        /// Diagnostics / tests only.</summary>
        public float MaxImpactImpulse { get; private set; }

        private void Awake() => this.Initialize();

        private void OnEnable() => CharacterTickSystem.Register(this);

        private void OnDisable() => CharacterTickSystem.Unregister(this);

        /// <summary>Starts this sensor over, for a pooled body handed out again. Every piece of
        /// per-tick memory is cleared: a body that was resting on the ground when it was released
        /// must not count its first tick back as a landing it already made.</summary>
        public void Initialize()
        {
            this._ragdoll = this.GetComponent<Ragdoll>();
            this._identity = this.GetComponent<CharacterIdentity>();
            this._hasFilter = false;
            this._wasTouching = false;
            this._previousVelocity = Vector2.zero;
            this._time = 0f;
            this._quietUntil = 0f;
            this.ImpactCount = 0;
            this.LastImpactImpulse = 0f;
            this.MaxImpactImpulse = 0f;
        }

        /// <summary>One impact-scan step. Public so editor tests can call it in lockstep with Ragdoll.Tick.</summary>
        public void Tick(float dt)
        {
            if (!this._ragdoll) this.Initialize();
            if (!this._ragdoll) return;

            this._time += dt;

            if (this.IsDown())
            {
                // Forget the contact history too: a pooled body handed out again must not read a
                // contact it was resting in while dead as the landing of its next life.
                this._wasTouching = false;
                this._previousVelocity = Vector2.zero;
                return;
            }

            RagdollPart torso = this._ragdoll.Torso;
            if (!torso || !torso.Rigidbody)
            {
                // A body with no torso has nothing to watch, and the next one that does must not read
                // this one's history as its approach.
                this._wasTouching = false;
                this._previousVelocity = Vector2.zero;
                return;
            }

            this.EnsureContactFilter();

            bool isTouching = Sandbox.Ragdoll.LunaPhysicsCompat.IsTouchingLayers(torso.Rigidbody, this._tileMask);

            Vector2 current = torso.Rigidbody.linearVelocity;
            Vector2 approach = this._previousVelocity;
            bool isNewContact = isTouching && !this._wasTouching;

            this._wasTouching = isTouching;
            this._previousVelocity = current;

            if (!isNewContact) return;

            // What the collision removed is the difference between the two steps, and the impulse that
            // removed it is that times the torso's mass.
            float impulse = torso.Rigidbody.mass * (approach - current).magnitude;

            CharacterImpactConfig cfg = this.Cfg;
            if (impulse < cfg.MinTorsoImpulse) return;
            if (this._time < this._quietUntil) return;

            this._quietUntil = this._time + cfg.CooldownSeconds;

            this.ImpactCount++;
            this.LastImpactImpulse = impulse;
            if (impulse > this.MaxImpactImpulse) this.MaxImpactImpulse = impulse;
            HardImpact?.Invoke(new CharacterImpact(this._ragdoll, this._identity, torso.Kind, torso.Rigidbody.position, approach, impulse));
        }

        /// <summary>Whether this character is past reporting anything - dead, converted, or limp, the
        /// same three states ZombieInfector stops on. Limp is redundant with dead today (only
        /// CharacterHealth.Die sets it, and CharacterSystem clears it on reuse) and is kept so a body
        /// made limp by some other means never reports either.</summary>
        private bool IsDown()
        {
            return this._ragdoll.State == Ragdoll.BodyState.Limp;
        }

        /// <summary>The Tile layer is exactly the ground chunks TileChunkView builds - walls and floor
        /// alike - so the filter alone classifies the surface and no contact needs a component lookup.
        /// Built once: LayerMask.GetMask allocates a string array on every call.</summary>
        private void EnsureContactFilter()
        {
            if (this._hasFilter) return;

            this._tileMask = LayerMask.GetMask(TileChunkView.TileLayerName);
            this._hasFilter = true;
        }
    }
}
