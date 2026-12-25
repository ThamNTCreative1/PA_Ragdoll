using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Legs that walk along without carrying anything (Evil Doey's middle pair, GD 2026-12-07: two leg pairs bear the
    /// body, the middle one "follows"): three sprites a leg, upper, lower and hand, with no body or collider, posed
    /// every frame so the hand stands on the ground under the body and steps after it.
    /// <list type="bullet">
    /// <item><b>Standing.</b> A hand stays where it was put down. Once the body has carried its rest spot more than
    /// the step slack away, it lifts and swings to just past the rest spot, on an arc, one leg at a time unless it is
    /// stretched to its reach.</item>
    /// <item><b>Ground.</b> The rest spot is dropped onto the ground by a ray from the hip; with no ground in reach,
    /// or the rig down, afloat, dragged or frozen, the leg hangs in its drawn pose.</item>
    /// <item><b>Pose.</b> A closed-form two-bone solve in the space of the piece the leg hangs from, the knee kept on
    /// the side it was drawn; the hand keeps its drawn angle.</item>
    /// </list>
    /// Drawn only, so nothing can hit, grab or sever these legs. O(legs) per frame, one ray each.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MonsterFollowLegs : MonoBehaviour
    {
        // The ray starts at the hip and runs this many leg lengths down.
        private const float ProbeReach = 1.6f;
        // A leg stretched past this share of its reach steps at once, whatever the other is doing.
        private const float Overreach = 0.97f;

        /// <summary>One leg, as the builder placed it.</summary>
        [Serializable]
        public sealed class Leg
        {
            public Transform upper;
            public Transform lower;
            public Transform hand;

            [Tooltip("Hip, knee and wrist in the drawn pose, the space of the piece the leg hangs from, units.")]
            public Vector2 hip;
            public Vector2 knee;
            public Vector2 wrist;

            [Tooltip("The wrist's height over the hand's sole, units.")]
            public float wristHeight;
        }

        private sealed class State
        {
            public float UpperLength;
            public float LowerLength;
            public float UpperAngle;
            public float LowerAngle;
            public float BendSign;
            public bool IsPlanted;
            public bool IsSwinging;
            public Vector2 Planted;
            public Vector2 SwingFrom;
            public Vector2 SwingTo;
            public float Progress;
        }

        [SerializeField] private Leg[] legs = new Leg[0];

        [Tooltip("The piece the legs hang from, and its sprite, whose colour they copy.")]
        [SerializeField] private Transform body;
        [SerializeField] private SpriteRenderer tint;

        [SerializeField] private CatnapStance stance;

        [Tooltip("What the hands stand on: the stance's ground layers.")]
        [SerializeField] private LayerMask groundMask = ~0;

        [Tooltip("A hand farther than this from its rest spot steps after the body, units.")]
        [Min(0.01f)]
        [SerializeField] private float stepSlack = 0.3f;

        [Tooltip("How far past its rest spot a stepping hand lands, units, toward the way the body went.")]
        [Min(0f)]
        [SerializeField] private float stepLead = 0.25f;

        [Tooltip("A step's time in the air, seconds, and how high it arcs, units.")]
        [Min(0.01f)]
        [SerializeField] private float stepSeconds = 0.28f;
        [Min(0f)]
        [SerializeField] private float stepLift = 0.14f;

        private State[] _states = new State[0];
        private SpriteRenderer[] _sprites = new SpriteRenderer[0];
        private int _filter;

        private void Awake()
        {
            this._filter = this.groundMask.value;
            this._states = new State[this.legs.Length];
            this._sprites = new SpriteRenderer[this.legs.Length * 3];
            for (int i = 0; i < this.legs.Length; i++)
            {
                Leg leg = this.legs[i];
                Vector2 thigh = leg.knee - leg.hip;
                Vector2 shin = leg.wrist - leg.knee;
                Vector2 whole = leg.wrist - leg.hip;
                this._states[i] = new State
                {
                    UpperLength = thigh.magnitude,
                    LowerLength = shin.magnitude,
                    UpperAngle = Mathf.Atan2(thigh.y, thigh.x),
                    LowerAngle = Mathf.Atan2(shin.y, shin.x),
                    // The side of the hip-to-wrist line the knee was drawn on.
                    BendSign = (((whole.x * thigh.y) - (whole.y * thigh.x)) >= 0f) ? 1f : -1f,
                };
                this._sprites[i * 3] = leg.upper ? leg.upper.GetComponent<SpriteRenderer>() : null;
                this._sprites[(i * 3) + 1] = leg.lower ? leg.lower.GetComponent<SpriteRenderer>() : null;
                this._sprites[(i * 3) + 2] = leg.hand ? leg.hand.GetComponent<SpriteRenderer>() : null;
            }
        }

        private void LateUpdate()
        {
            this.CopyColour();
            if (!this.body) return;

            bool isHanging = this.stance && (this.stance.IsFallen || this.stance.IsDragged);
            float dt = Time.deltaTime;
            for (int i = 0; i < this.legs.Length; i++)
            {
                Leg leg = this.legs[i];
                State state = this._states[i];
                if (!leg.upper || !leg.lower || !leg.hand) continue;

                if (isHanging || !this.TryFindRest(leg, state, out Vector2 rest))
                {
                    state.IsPlanted = false;
                    state.IsSwinging = false;
                    Pose(leg, state, leg.wrist);
                    continue;
                }

                Vector2 wrist = this.Step(i, state, rest, dt);
                Pose(leg, state, this.body.InverseTransformPoint(wrist));
            }
        }

        // The wrist's rest spot, world space: under where it was drawn, on the ground.
        private bool TryFindRest(Leg leg, State state, out Vector2 rest)
        {
            Vector2 hip = this.body.TransformPoint(leg.hip);
            Vector2 drawn = this.body.TransformPoint(leg.wrist);
            Vector2 origin = new Vector2(drawn.x, hip.y);
            float range = (state.UpperLength + state.LowerLength) * ProbeReach;
            rest = drawn;
            if (!CatnapProbe.Cast(origin, Vector2.down, range, this._filter, out RaycastHit2D hit)) return false;

            rest = new Vector2(drawn.x, hit.point.y + leg.wristHeight);
            return true;
        }

        // Where the wrist is this frame, world space: planted, or on its way to the next spot.
        private Vector2 Step(int index, State state, Vector2 rest, float dt)
        {
            if (!state.IsPlanted && !state.IsSwinging)
            {
                state.IsPlanted = true;
                state.Planted = rest;
            }

            if (state.IsSwinging)
            {
                state.Progress += dt / this.stepSeconds;
                // The landing follows the rest spot, so a step begun on the move still lands under the body.
                state.SwingTo = new Vector2(state.SwingTo.x, rest.y);
                if (state.Progress >= 1f)
                {
                    state.IsSwinging = false;
                    state.IsPlanted = true;
                    state.Planted = state.SwingTo;
                    return state.Planted;
                }

                float eased = PrototypeRig.Smooth(state.Progress);
                Vector2 point = Vector2.Lerp(state.SwingFrom, state.SwingTo, eased);
                point.y += this.stepLift * Mathf.Sin(Mathf.PI * state.Progress);
                return point;
            }

            Vector2 offset = rest - state.Planted;
            Leg leg = this.legs[index];
            Vector2 hip = this.body.TransformPoint(leg.hip);
            bool isOverreached = Vector2.Distance(hip, state.Planted) > ((state.UpperLength + state.LowerLength) * Overreach);
            bool mayStep = isOverreached || !this.IsAnotherSwinging(index);
            if (mayStep && ((Mathf.Abs(offset.x) > this.stepSlack) || (Mathf.Abs(offset.y) > this.stepSlack) || isOverreached))
            {
                state.IsSwinging = true;
                state.IsPlanted = false;
                state.Progress = 0f;
                state.SwingFrom = state.Planted;
                state.SwingTo = new Vector2(rest.x + (Mathf.Sign(offset.x) * this.stepLead), rest.y);
            }
            return state.Planted;
        }

        private bool IsAnotherSwinging(int index)
        {
            for (int i = 0; i < this._states.Length; i++)
            {
                if ((i != index) && this._states[i].IsSwinging) return true;
            }
            return false;
        }

        // Turns the three sprites so the wrist lies on wristLocal (the body piece's space), as far as the leg reaches.
        private static void Pose(Leg leg, State state, Vector2 wristLocal)
        {
            Vector2 toWrist = wristLocal - leg.hip;
            float reach = state.UpperLength + state.LowerLength;
            float distance = Mathf.Clamp(toWrist.magnitude, Mathf.Abs(state.UpperLength - state.LowerLength) + 0.01f, reach * 0.995f);
            float direction = Mathf.Atan2(toWrist.y, toWrist.x);
            float cosine = ((state.UpperLength * state.UpperLength) + (distance * distance) - (state.LowerLength * state.LowerLength))
                / (2f * state.UpperLength * distance);
            float upperAngle = direction + (state.BendSign * Mathf.Acos(Mathf.Clamp(cosine, -1f, 1f)));
            Vector2 knee = leg.hip + (new Vector2(Mathf.Cos(upperAngle), Mathf.Sin(upperAngle)) * state.UpperLength);
            Vector2 wrist = leg.hip + (new Vector2(Mathf.Cos(direction), Mathf.Sin(direction)) * distance);
            float lowerAngle = Mathf.Atan2(wrist.y - knee.y, wrist.x - knee.x);

            float upperTurn = (upperAngle - state.UpperAngle) * Mathf.Rad2Deg;
            float lowerTurn = (lowerAngle - state.LowerAngle) * Mathf.Rad2Deg;
            leg.upper.localRotation = Quaternion.Euler(0f, 0f, upperTurn);
            leg.lower.localRotation = Quaternion.Euler(0f, 0f, lowerTurn - upperTurn);
            leg.hand.localRotation = Quaternion.Euler(0f, 0f, -lowerTurn);
        }

        private void CopyColour()
        {
            if (!this.tint) return;

            Color colour = this.tint.color;
            for (int i = 0; i < this._sprites.Length; i++)
            {
                SpriteRenderer sprite = this._sprites[i];
                if (sprite && (sprite.color != colour)) sprite.color = colour;
            }
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(Leg[] followLegs, Transform bodyPiece, SpriteRenderer bodySprite, CatnapStance rigStance, LayerMask ground)
        {
            this.legs = followLegs;
            this.body = bodyPiece;
            this.tint = bodySprite;
            this.stance = rigStance;
            this.groundMask = ground;
        }
#endif
    }
}
