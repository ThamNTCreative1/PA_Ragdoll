using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Lets a monster's striking arm pieces pass through what they would otherwise hit, for the sweep and the ground
    /// pound (source CatnapGhost, which set <c>Rigidbody2D.excludeLayers</c>).
    /// <para>
    /// Luna port: Luna has no <c>excludeLayers</c>, so two stand-ins are used:
    /// <list type="bullet">
    /// <item><see cref="Mode.Characters"/>: the pieces move to the Debris layer (collides with tiles, never with
    /// humans, zombies or monsters). The ground pound restores them at the start of its strike (<see cref="Restore"/>),
    /// as the source restores its arm ghost; <see cref="RestoreWhenClear"/> waits until no piece overlaps the mask.</item>
    /// <item><see cref="Mode.Tiles"/>: every Tile collider within <c>radius</c> of the shoulder is paired with each piece
    /// collider through <c>Physics2D.IgnoreCollision</c> (tiles do not move during an attack), undone on restore.</item>
    /// </list>
    /// </para>
    /// </summary>
    public sealed class MonsterGhost
    {
        public enum Mode
        {
            Characters,
            Tiles,
        }

        private const string GhostLayerName = "Debris";

        private readonly Mode _mode;
        private readonly int _mask;
        private readonly List<GameObject> _objects = new List<GameObject>();
        private readonly List<int> _layers = new List<int>();
        private readonly List<Collider2D> _colliders = new List<Collider2D>();
        private readonly List<Collider2D> _ignoredA = new List<Collider2D>();
        private readonly List<Collider2D> _ignoredB = new List<Collider2D>();
        private static readonly List<Collider2D> s_scratch = new List<Collider2D>();
        // Per-step overlap buffer (RestoreWhenClear runs every physics step while ghosted).
        private static readonly Collider2D[] s_overlaps = new Collider2D[64];

        public MonsterGhost(List<MonsterPart> parts, int mask, Mode mode)
        {
            this._mode = mode;
            this._mask = mask;
            foreach (MonsterPart part in parts)
            {
                if (!part) continue;
                this._objects.Add(part.gameObject);
                part.GetComponents(s_scratch);
                for (int i = 0; i < s_scratch.Count; i++)
                {
                    if (s_scratch[i] && !s_scratch[i].isTrigger) this._colliders.Add(s_scratch[i]);
                }
            }
            s_scratch.Clear();
        }

        public bool IsGhosted { get; private set; }

        /// <summary>Starts passing through. <paramref name="centre"/> and <paramref name="radius"/> bound the tiles
        /// paired off in <see cref="Mode.Tiles"/> (the arm's reach around its shoulder).</summary>
        public void Ghost(Vector2 centre, float radius)
        {
            if (this.IsGhosted) return;
            this.IsGhosted = true;

            if (this._mode == Mode.Characters)
            {
                int layer = LayerMask.NameToLayer(GhostLayerName);
                this._layers.Clear();
                foreach (GameObject go in this._objects)
                {
                    this._layers.Add(go ? go.layer : 0);
                    if (go && (layer >= 0)) go.layer = layer;
                }
                return;
            }

            Collider2D[] tiles = Physics2D.OverlapCircleAll(centre, radius, this._mask);
            foreach (Collider2D arm in this._colliders)
            {
                if (!arm) continue;
                for (int i = 0; i < tiles.Length; i++)
                {
                    Collider2D tile = tiles[i];
                    if (!tile || tile.isTrigger || Physics2D.GetIgnoreCollision(arm, tile)) continue;
                    Physics2D.IgnoreCollision(arm, tile, true);
                    this._ignoredA.Add(arm);
                    this._ignoredB.Add(tile);
                }
            }
        }

        /// <summary>Collides again at once, overlapping or not.</summary>
        public void Restore()
        {
            if (!this.IsGhosted) return;
            this.IsGhosted = false;

            if (this._mode == Mode.Characters)
            {
                for (int i = 0; i < this._objects.Count; i++)
                {
                    GameObject go = this._objects[i];
                    if (go && (i < this._layers.Count)) go.layer = this._layers[i];
                }
                this._layers.Clear();
                return;
            }

            for (int i = 0; i < this._ignoredA.Count; i++)
            {
                if (this._ignoredA[i] && this._ignoredB[i]) Physics2D.IgnoreCollision(this._ignoredA[i], this._ignoredB[i], false);
            }
            this._ignoredA.Clear();
            this._ignoredB.Clear();
        }

        /// <summary>Collides again once no piece overlaps anything on the mask. O(colliders) overlap queries.</summary>
        public void RestoreWhenClear()
        {
            if (this.IsGhosted && !this.Overlaps()) this.Restore();
        }

        private bool Overlaps()
        {
            foreach (Collider2D collider in this._colliders)
            {
                if (!collider || !collider.enabled) continue;
                int count = MonsterGeometry.OverlapShapeNonAlloc(collider, this._mask, 0f, s_overlaps);
                for (int i = 0; i < count; i++)
                {
                    if (s_overlaps[i] && !s_overlaps[i].isTrigger) return true;
                }
            }
            return false;
        }
    }
}
