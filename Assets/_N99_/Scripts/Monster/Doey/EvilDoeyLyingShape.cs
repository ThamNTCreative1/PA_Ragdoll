using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Evil Doey's body to lie on (GD 2026-12-17). Its torso and head colliders are drawn well above its art so the walk
    /// clears steps, which is invisible while the suspension holds it up; lying on them the belly was drawn up to 0.9 u
    /// into the tiles. While the body is down, this gives those colliders the art's underside, and gives the walking
    /// shapes back once it stands. Each collider's density is scaled by its change in area, so the automatic masses the
    /// stance and the suspension work with stay the same. Frozen or afloat the shapes stay as they were: the stance calls
    /// both fallen, but a body frozen on a step is still upright and would be pushed out of it. It runs after the stance,
    /// whose state it reads.
    /// </summary>
    [DisallowMultipleComponent]
    [DefaultExecutionOrder(100)]
    public sealed class EvilDoeyLyingShape : MonoBehaviour
    {
        // Steps in a row the stance must read as standing before the walking shapes come back: on the step a knockdown
        // ends, it has not yet looked whether the body is on its side or back.
        private const int StandingSteps = 3;

        /// <summary>One torso piece's outline while lying, the collider's space.</summary>
        [Serializable]
        public sealed class Outline
        {
            public PolygonCollider2D collider;
            public Vector2[] lyingPoints;

            [NonSerialized] public Vector2[] StandingPoints;
            [NonSerialized] public float StandingDensity;
        }

        [SerializeField] private CatnapStance stance;
        [SerializeField] private Outline[] outlines = new Outline[0];

        [SerializeField] private CircleCollider2D head;
        [SerializeField] private Vector2 headLyingOffset;
        [Min(0.01f)]
        [SerializeField] private float headLyingRadius = 0.5f;

        private Vector2 _headStandingOffset;
        private float _headStandingRadius;
        private float _headStandingDensity;
        private bool _isLying;
        private int _standingFor;

        private void FixedUpdate()
        {
            this.Tick();
        }

        private void OnDisable()
        {
            // A pooled body comes back standing.
            this.SetLying(false);
        }

        /// <summary>Matches the colliders to the stance's state. Public so the editor harness can step it.</summary>
        public void Tick()
        {
            if (!this.stance) return;

            if (this.stance.IsFallen)
            {
                this._standingFor = 0;
                this.SetLying(true);
            }
            else if (this._isLying && (++this._standingFor >= StandingSteps))
            {
                this.SetLying(false);
            }
        }

        private void SetLying(bool isLying)
        {
            if (this._isLying == isLying) return;

            this._isLying = isLying;
            foreach (Outline outline in this.outlines)
            {
                if (outline.collider) Apply(outline, isLying);
            }
            if (this.head) this.ApplyHead(isLying);
        }

        private static void Apply(Outline outline, bool isLying)
        {
            if (isLying)
            {
                outline.StandingPoints = outline.collider.GetPath(0);
                outline.StandingDensity = outline.collider.density;
            }

            Vector2[] points = isLying ? outline.lyingPoints : outline.StandingPoints;
            if ((points == null) || (points.Length < 3)) return;

            outline.collider.SetPath(0, points);
            outline.collider.density = isLying
                ? outline.StandingDensity * (Area(outline.StandingPoints) / Area(points))
                : outline.StandingDensity;
        }

        private void ApplyHead(bool isLying)
        {
            if (isLying)
            {
                this._headStandingOffset = this.head.offset;
                this._headStandingRadius = this.head.radius;
                this._headStandingDensity = this.head.density;
            }

            float share = this._headStandingRadius / this.headLyingRadius;
            this.head.offset = isLying ? this.headLyingOffset : this._headStandingOffset;
            this.head.radius = isLying ? this.headLyingRadius : this._headStandingRadius;
            this.head.density = isLying ? this._headStandingDensity * share * share : this._headStandingDensity;
        }

        // Shoelace formula, O(points).
        private static float Area(Vector2[] points)
        {
            float twice = 0f;
            for (int i = 0; i < points.Length; i++)
            {
                Vector2 a = points[i];
                Vector2 b = points[(i + 1) % points.Length];
                twice += (a.x * b.y) - (b.x * a.y);
            }
            return Mathf.Max(Mathf.Abs(twice) * 0.5f, 0.0001f);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(CatnapStance rigStance, Outline[] torsoOutlines, CircleCollider2D headCollider, Vector2 headOffset, float headRadius)
        {
            this.stance = rigStance;
            this.outlines = torsoOutlines;
            this.head = headCollider;
            this.headLyingOffset = headOffset;
            this.headLyingRadius = headRadius;
        }
#endif
    }
}
