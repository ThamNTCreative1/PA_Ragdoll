using System;
using _Project.Scripts.Combat.Core;
using Sandbox.Character;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Doctor Harley's coat: its pieces as sprites swinging on springs (<see cref="HarleyCoatSwing"/>; GD, 2026-12-17,
    /// in place of the soft cloth for performance, the five long pieces cut in two) and their coming off, after the
    /// reference's HarleyClothRelease. Each coat piece hangs on a few anchor parts (the bones the reference pinned its
    /// cloth to). When one of those parts takes a hard hit (<see cref="HarleyImpact"/>), is cut off, or the robot
    /// dies, the piece is let go. A shot or a blast that hurts the robot throws every piece still on off at once, out
    /// from the chest and away from the shot (GD, 2026-12-17): the coat has no hit box and no HP. A piece let go is copied into the world as a loose sprite with a body that falls onto the
    /// floor, and the original on the rig is hidden, so a pooled robot comes
    /// back dressed. Dying letting the whole coat go is this project's own rule (GD, 2026-12-09); the reference kept the
    /// coat on a robot that ran out of oil.
    /// </summary>
    /// <remarks>Runs after the stance (<see cref="DefaultExecutionOrder"/>), so the coat on the rig is stepped against
    /// the bones as the stance posed them this physics step.</remarks>
    [DisallowMultipleComponent]
    [DefaultExecutionOrder(50)]
    public sealed class HarleyCoat : MonoBehaviour
    {
        [Serializable]
        public sealed class Piece
        {
            [Tooltip("The coat piece on the rig: the transform it hangs from.")]
            public Transform panel;

            [Tooltip("The piece's drawing under the panel, turned by the swing. The upper half on a piece cut in two.")]
            public Transform drape;

            [Tooltip("The lower half's drawing, a child of the drape; empty on a piece that swings whole.")]
            public Transform lower;

            [Tooltip("The parts it hangs on: a hard hit on any of them, or any of them cut off, lets it go.")]
            public Rigidbody2D[] anchors;

            [Tooltip("Size of the box the piece gets once it is let go; on the rig it has no collider.")]
            public Vector2 boxSize;

            [Tooltip("Offset of that box from the panel.")]
            public Vector2 boxOffset;
        }

        [SerializeField] private Piece[] pieces = new Piece[0];

        [Tooltip("The spring every piece shares.")]
        [SerializeField] private HarleyCoatSwingTuning swing = new HarleyCoatSwingTuning();

        [Tooltip("Speed a piece flies off at when the robot is shot, units per second.")]
        [Min(0f)] [SerializeField] private float flingSpeed = 5f;

        [Tooltip("Upward share added to a flying piece's direction, so the coat is thrown up and out rather than along the floor.")]
        [Min(0f)] [SerializeField] private float flingLift = 0.6f;

        [Tooltip("Spin of a flying piece, degrees per second; neighbouring pieces turn opposite ways.")]
        [Min(0f)] [SerializeField] private float flingSpin = 270f;

        [Tooltip("Mass of a loose coat piece, kg.")]
        [Min(0.01f)] [SerializeField] private float pieceMass = 0.2f;

        [Tooltip("Seconds a loose piece lies before it starts fading. The port's own value: the reference's cloth stayed.")]
        [Min(0f)] [SerializeField] private float lifetime = 3f;

        [Tooltip("Seconds a loose piece fades before it is destroyed.")]
        [Min(0f)] [SerializeField] private float fadeTime = 1f;

        [Tooltip("Layer a loose piece is put on: it falls onto the floor and walls but never trips a character.")]
        [SerializeField] private string debrisLayerName = "Debris";

        private bool[] _isReleased = new bool[0];
        private HarleyCoatSwing[] _swings = new HarleyCoatSwing[0];
        private SpriteRenderer[] _drawings = new SpriteRenderer[0];
        private SpriteRenderer[] _lowerDrawings = new SpriteRenderer[0];
        private readonly RaycastHit2D[] _floorHit = new RaycastHit2D[1];
        private bool _hasBeenSeen;
        private bool _isPausedOffScreen;
        private MonsterHealth _health;

        /// <summary>Pieces let go since the last spawn.</summary>
        public int ReleasedCount { get; private set; }

        /// <summary>The loose copies made since the last spawn, newest last; for the editor harness.</summary>
        public System.Collections.Generic.List<GameObject> LooseCopies { get; } = new System.Collections.Generic.List<GameObject>();

        /// <summary>A fresh spawn: every piece back on the rig, at rest.</summary>
        public void Initialize()
        {
            this.EnsureSwings();
            this.ListenToHealth();
            for (int i = 0; i < this.pieces.Length; i++)
            {
                this._isReleased[i] = false;
                Transform panel = this.pieces[i].panel;
                if (!panel) continue;
                panel.gameObject.SetActive(true);
                this._swings[i]?.Reset();
            }
            this.ReleasedCount = 0;
            this.LooseCopies.Clear();
        }

        private void ListenToHealth()
        {
            if (this._health || !this.TryGetComponent(out this._health)) return;
            Sandbox.Combat.Damage.MonsterHit += this.OnOwnHealthLost;
        }

        private void OnDestroy()
        {
            Sandbox.Combat.Damage.MonsterHit -= this.OnOwnHealthLost;
        }

        private void FixedUpdate()
        {
            this.Step(Time.fixedDeltaTime);
        }

        /// <summary>
        /// One step of every piece still on the rig. Also run by the editor harness after the stance. In play mode the
        /// coat is not stepped while no piece on the rig is on screen, and is put back at rest when one comes back into
        /// view, rather than dragged across from where it was left.
        /// </summary>
        public void Step(float dt)
        {
            this.EnsureSwings();
            if (Application.isPlaying && !this.IsAnyPieceSeen())
            {
                this._isPausedOffScreen = true;
                return;
            }

            bool isComingBack = this._isPausedOffScreen;
            this._isPausedOffScreen = false;
            bool hasProbed = false;
            bool hasFloor = false;
            float floorY = 0f;
            for (int i = 0; i < this._swings.Length; i++)
            {
                HarleyCoatSwing piece = this._swings[i];
                if ((piece == null) || this._isReleased[i] || !this.pieces[i].panel || !this.pieces[i].panel.gameObject.activeInHierarchy) continue;

                // One ray for the whole coat: the pieces hang within a body's width of each other.
                if (!hasProbed)
                {
                    hasProbed = true;
                    hasFloor = this.TryFindFloor(this.pieces[i].panel.position, out floorY);
                }

                if (isComingBack) piece.Reset();
                piece.Step(dt, this.swing, hasFloor, floorY);
            }
        }

        // Triggers are not a floor (a bullet is one, on a layer the mask keeps), and neither is a collider the ray
        // starts inside (a wall the robot backs into).
        private bool TryFindFloor(Vector2 from, out float height)
        {
            ContactFilter2D filter = new ContactFilter2D() { useLayerMask = true, layerMask = this.swing.groundMask, useTriggers = false };
            int hits = Physics2D.Raycast(from, Vector2.down, filter, this._floorHit, this.swing.floorProbeDistance);
            bool hasFloor = (hits > 0) && (this._floorHit[0].distance > 0f);
            height = hasFloor ? this._floorHit[0].point.y : 0f;
            return hasFloor;
        }

        // Unseen until first drawn counts as seen, so a fresh spawn is stepped before a camera has drawn it.
        private bool IsAnyPieceSeen()
        {
            for (int i = 0; i < this._drawings.Length; i++)
            {
                if (!this._isReleased[i] && (IsDrawn(this._drawings[i]) || IsDrawn(this._lowerDrawings[i])))
                {
                    this._hasBeenSeen = true;
                    return true;
                }
            }

            return !this._hasBeenSeen;
        }

        private static bool IsDrawn(SpriteRenderer drawing)
        {
            return drawing && drawing.isVisible;
        }

        // Made once per instance, before anything has turned a drawing: each swing reads its rest pose as it is made.
        private void EnsureSwings()
        {
            if (this._isReleased.Length != this.pieces.Length) this._isReleased = new bool[this.pieces.Length];
            if (this._swings.Length == this.pieces.Length) return;

            this._swings = new HarleyCoatSwing[this.pieces.Length];
            this._drawings = new SpriteRenderer[this.pieces.Length];
            this._lowerDrawings = new SpriteRenderer[this.pieces.Length];
            for (int i = 0; i < this.pieces.Length; i++)
            {
                Piece piece = this.pieces[i];
                if (!piece.panel || !piece.drape) continue;
                this._swings[i] = new HarleyCoatSwing(piece.panel, piece.drape, piece.lower);
                piece.drape.TryGetComponent(out this._drawings[i]);
                if (piece.lower) piece.lower.TryGetComponent(out this._lowerDrawings[i]);
            }
        }

        private void OnOwnHealthLost(MonsterPart piece, float amount, Sandbox.Combat.DamageKind kind)
        {
            if (!piece || piece.GetComponentInParent<MonsterHealth>() != this._health || kind == Sandbox.Combat.DamageKind.Bite || (this.ReleasedCount >= this.pieces.Length)) return;

            Vector2 shot = piece.Body.linearVelocity.normalized;
            for (int i = 0; i < this.pieces.Length; i++)
            {
                this.Release(i, this.FlingVelocity(i, shot), ((i & 1) == 0) ? this.flingSpin : -this.flingSpin);
            }
        }

        // Measured at the struck body: the root stays behind when the ragdoll tumbles away from it.




        // Out from the trunk the coat hangs on, along the shot, and up.
        private Vector2 FlingVelocity(int index, Vector2 shot)
        {
            Piece piece = this.pieces[index];
            Vector2 centre = this.transform.position;
            foreach (Rigidbody2D anchor in piece.anchors)
            {
                if (!anchor) continue;
                centre = Sandbox.Ragdoll.LunaPhysicsCompat.WorldCenterOfMass(anchor);
                break;
            }
            Vector2 outward = piece.panel ? (Vector2)piece.panel.position - centre : Vector2.zero;
            outward = (outward.sqrMagnitude > 1e-6f) ? outward.normalized : Vector2.zero;
            Vector2 direction = outward + shot + (Vector2.up * this.flingLift);
            return (direction.sqrMagnitude > 1e-6f) ? direction.normalized * this.flingSpeed : Vector2.up * this.flingSpeed;
        }

        /// <summary>Lets go every piece hanging on <paramref name="body"/>: a hard hit on that part.</summary>
        public void ReleaseAnchoredTo(Rigidbody2D body)
        {
            for (int i = 0; i < this.pieces.Length; i++)
            {
                if (Array.IndexOf(this.pieces[i].anchors, body) >= 0) this.Release(i);
            }
        }

        /// <summary>Lets go every piece hanging on <paramref name="lost"/> or on any part under it: a part cut off
        /// takes every part further out with it.</summary>
        public void ReleaseAnchoredUnder(Transform lost)
        {
            for (int i = 0; i < this.pieces.Length; i++)
            {
                foreach (Rigidbody2D anchor in this.pieces[i].anchors)
                {
                    if (!anchor || ((anchor.transform != lost) && !anchor.transform.IsChildOf(lost))) continue;
                    this.Release(i);
                    break;
                }
            }
        }

        /// <summary>Lets the whole coat go: the robot died.</summary>
        public void ReleaseAll()
        {
            for (int i = 0; i < this.pieces.Length; i++)
            {
                this.Release(i);
            }
        }

        private void Release(int index)
        {
            this.Release(index, Vector2.zero, 0f);
        }

        // Lets one piece go as a loose sprite, the pose it swung to, leaving with its anchor's motion plus <paramref name="fling"/>, turning at
        // <paramref name="spin"/>.
        private void Release(int index, Vector2 fling, float spin)
        {
            this.EnsureSwings();
            Piece piece = this.pieces[index];
            if (this._isReleased[index] || !piece.panel || !piece.panel.gameObject.activeSelf) return;
            this._isReleased[index] = true;
            this.ReleasedCount++;

            Transform source = piece.panel;
            HarleyCoatSwing drawing = this._swings[index];
            // The swing's turn goes to the loose piece itself, so its box and its drawing land together. A coat not
            // stepped while off screen holds a stale turn and leaves as it was drawn.
            Quaternion turn = ((drawing != null) && !this._isPausedOffScreen) ? drawing.WorldTurn : Quaternion.identity;
            GameObject loose = Instantiate(source.gameObject, source.position, turn * source.rotation);
            loose.name = source.name + " (loose)";
            loose.transform.localScale = source.lossyScale;
            drawing?.RestCopy(loose.transform);
            // On the rig a piece is only drawn; loose, it gets the box it lands on the floor with.
            BoxCollider2D box = loose.AddComponent<BoxCollider2D>();
            box.size = piece.boxSize;
            box.offset = piece.boxOffset;
            Rigidbody2D body = loose.AddComponent<Rigidbody2D>();
            body.mass = this.pieceMass;
            body.linearVelocity = AnchorVelocity(piece, source.position) + fling;
            body.angularVelocity = spin;

            int debris = LayerMask.NameToLayer(this.debrisLayerName);
            Destroy(loose, this.lifetime + this.fadeTime);
            source.gameObject.SetActive(false);
            this.LooseCopies.Add(loose);
        }

        // The piece leaves with the motion of the part it hung on, at its pin.
        private static Vector2 AnchorVelocity(Piece piece, Vector2 point)
        {
            foreach (Rigidbody2D anchor in piece.anchors)
            {
                if (anchor) return MonsterGeometry.PointVelocity(anchor, point);
            }
            return Vector2.zero;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(Piece[] coatPieces, LayerMask groundMask)
        {
            this.pieces = coatPieces;
            this.swing.groundMask = groundMask;
        }
#endif
    }
}
