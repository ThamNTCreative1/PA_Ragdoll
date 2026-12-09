using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Lets The Prototype's legs pass through humans and zombies while the stance asks it to, and gives each leg its
    /// collisions back only once none of its segments overlaps one any more, so a leg never pops out of a body (source
    /// PrototypeLegGhost). Legs are addressed by their index in the stance's leg list; each leg's segments are kept as
    /// their own array, so a leg cut at its hip (the component goes with the first segment) still has its segments
    /// restored.
    /// <para>
    /// Luna port: Luna has no <c>Rigidbody2D.excludeLayers</c>, so a ghosted leg's segments move to the Debris layer
    /// (collides with tiles, never with humans, zombies or monsters), as <see cref="MonsterGhost"/> does for the other
    /// monsters; the stance's own ground rays skip the rig's colliders, so a ghosted leg is never ground under it. The
    /// overlap and depth queries (<c>Rigidbody2D.Overlap(filter)</c>, <c>Rigidbody2D.Distance</c>) go through
    /// <see cref="PrototypeProbe"/>: "sunk deeper than <c>depth</c>" is an overlap with each segment's box shrunk by
    /// that depth.
    /// </para>
    /// </summary>
    internal sealed class PrototypeLegGhost
    {
        private const string GhostLayerName = "Debris";

        private readonly MonsterPart[][] _segments;
        private readonly int[][] _layers;
        private readonly bool[] _isGhosted;
        private readonly int _mask;
        private readonly int _ghostLayer;

        public PrototypeLegGhost(PrototypeLeg[] legs, int characterMask)
        {
            this._segments = new MonsterPart[legs.Length][];
            this._layers = new int[legs.Length][];
            for (int i = 0; i < legs.Length; i++)
            {
                this._segments[i] = legs[i].Segments;
                this._layers[i] = new int[this._segments[i].Length];
            }
            this._isGhosted = new bool[legs.Length];
            this._mask = characterMask;
            this._ghostLayer = LayerMask.NameToLayer(GhostLayerName);
        }

        public bool IsGhosted(int leg)
        {
            return this._isGhosted[leg];
        }

        public void Ghost(int leg)
        {
            if (this._isGhosted[leg] || (this._ghostLayer < 0)) return;

            this._isGhosted[leg] = true;
            MonsterPart[] segments = this._segments[leg];
            for (int s = 0; s < segments.Length; s++)
            {
                MonsterPart segment = segments[s];
                if (!segment) continue;
                this._layers[leg][s] = segment.gameObject.layer;
                segment.gameObject.layer = this._ghostLayer;
            }
        }

        /// <summary>
        /// Gives every ghosted leg not <paramref name="isKept"/> its collisions back once none of its segments
        /// overlaps a character. O(ghosted legs × segments) overlap queries, and nothing once every leg collides.
        /// </summary>
        public void UpdateClearance(bool[] isKept)
        {
            for (int i = 0; i < this._isGhosted.Length; i++)
            {
                if (!this._isGhosted[i] || isKept[i] || this.OverlapsCharacter(i)) continue;

                this.Unghost(i);
            }
        }

        /// <summary>
        /// A segment of <paramref name="leg"/> is sunk more than <paramref name="depth"/> units into a character: its box
        /// shrunk by that depth still overlaps one. The solver keeps a colliding leg out of a body to within a few
        /// millimetres, so only a character spawned or moved straight into the leg gets this deep. O(segments) overlap
        /// queries.
        /// </summary>
        public bool IsSunkIntoCharacter(int leg, float depth)
        {
            foreach (MonsterPart segment in this._segments[leg])
            {
                if (!segment || !segment.IsPresent) continue;
                if (PrototypeProbe.Overlaps(segment.Body, this._mask, -depth)) return true;
            }
            return false;
        }

        /// <summary>Every leg collides again at once: a spawn, or the rig leaving play.</summary>
        public void RestoreAll()
        {
            for (int i = 0; i < this._isGhosted.Length; i++)
            {
                if (this._isGhosted[i]) this.Unghost(i);
            }
        }

        private void Unghost(int leg)
        {
            this._isGhosted[leg] = false;
            MonsterPart[] segments = this._segments[leg];
            for (int s = 0; s < segments.Length; s++)
            {
                MonsterPart segment = segments[s];
                if (segment && (segment.gameObject.layer == this._ghostLayer)) segment.gameObject.layer = this._layers[leg][s];
            }
        }

        private bool OverlapsCharacter(int leg)
        {
            foreach (MonsterPart segment in this._segments[leg])
            {
                if (segment && segment.IsPresent && PrototypeProbe.Overlaps(segment.Body, this._mask, 0f)) return true;
            }
            return false;
        }
    }
}
