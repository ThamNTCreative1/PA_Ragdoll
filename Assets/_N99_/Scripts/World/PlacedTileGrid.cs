using System.Collections.Generic;
using _Project.Scripts.Bomb;
using Sandbox.Character;
using UnityEngine;

namespace _Project.Scripts.World
{
    /// <summary>
    /// The Tile tab's grid: one placed tile per 0.64 cell, on the level's own grid (<see cref="BlastMath.GridOrigin"/>,
    /// so the floor top y = −2.56 and the left edge x = −16 are cell edges and the bomb damage box lines up).
    /// - <see cref="TryPlace"/> refuses a cell that already holds a placed tile, overlaps anything on the Tile layer
    ///   (the level floor/walls) or overlaps a dynamic body (so a ragdoll is never trapped inside a tile).
    /// - Placed tiles are owned here, not in <see cref="PlacedObjects"/>: Erase reaches them through
    ///   <see cref="ITileEraser.TryErase"/> (EraseTool falls back to it), Reset through <see cref="Clear"/>.
    /// - Bombs remove whole tiles inside their damage box (<see cref="DamageBox"/>); the level floor is never touched
    ///   because it is never in this grid.
    /// Self-wires on Awake: <see cref="CharacterPlacementController.TilePlacer"/>, <see cref="EraseTool.TileEraser"/>,
    /// <see cref="BombBlast.TileDamage"/>.
    /// </summary>
    public sealed class PlacedTileGrid : MonoBehaviour, ITilePlacer, ITileEraser, ITileGridDamage
    {
        public const int TileLayer = 11;
        private const float CheckInset = 0.04f;

        [SerializeField] private CharacterPlacementController placement;
        [SerializeField] private EraseTool eraseTool;
        [Tooltip("Parent of placed tiles (defaults to this transform).")]
        [SerializeField] private Transform tileRoot;

        private readonly Dictionary<Vector2Int, GameObject> _tiles = new Dictionary<Vector2Int, GameObject>();
        private readonly List<Vector2Int> _scratch = new List<Vector2Int>();

        public void Configure(CharacterPlacementController p, EraseTool erase, Transform root)
        {
            this.placement = p; this.eraseTool = erase; this.tileRoot = root;
        }

        /// <summary>Live placed tiles.</summary>
        public int Count
        {
            get
            {
                this.Prune();
                return this._tiles.Count;
            }
        }

        public static Vector2Int CellOf(Vector2 world)
        {
            Vector2 local = world - BlastMath.GridOrigin;
            return new Vector2Int(Mathf.FloorToInt(local.x / BlastMath.CellSize), Mathf.FloorToInt(local.y / BlastMath.CellSize));
        }

        public static Vector2 CenterOf(Vector2Int cell)
        {
            return BlastMath.GridOrigin + new Vector2((cell.x + 0.5f) * BlastMath.CellSize, (cell.y + 0.5f) * BlastMath.CellSize);
        }

        /// <summary>True when a placed tile occupies <paramref name="cell"/>.</summary>
        public bool Has(Vector2Int cell)
        {
            GameObject go;
            return this._tiles.TryGetValue(cell, out go) && go;
        }

        public bool TryPlace(Vector2 world, GameObject tilePrefab)
        {
            if (!tilePrefab) return false;
            Vector2Int cell = CellOf(world);
            if (this.Has(cell)) return false;
            this._tiles.Remove(cell);

            Vector2 centre = CenterOf(cell);
            if (Blocked(centre)) return false;

            Transform parent = this.tileRoot ? this.tileRoot : this.transform;
            GameObject tile = Instantiate(tilePrefab, new Vector3(centre.x, centre.y, 0f), Quaternion.identity, parent);
            tile.name = tilePrefab.name + "_" + cell.x + "_" + cell.y;
            this._tiles[cell] = tile;
            return true;
        }

        public bool TryErase(Vector2 world)
        {
            Vector2Int cell = CellOf(world);
            if (!this.Has(cell))
            {
                this._tiles.Remove(cell);
                return false;
            }
            this.RemoveAt(cell);
            return true;
        }

        /// <summary>Removes every placed tile whose centre lies within <paramref name="radius"/> of <paramref name="center"/>.</summary>
        public void DamageCircle(Vector2 center, float radius)
        {
            float r2 = radius * radius;
            this._scratch.Clear();
            foreach (KeyValuePair<Vector2Int, GameObject> kv in this._tiles)
            {
                if ((CenterOf(kv.Key) - center).sqrMagnitude <= r2) this._scratch.Add(kv.Key);
            }
            this.RemoveScratch();
        }

        /// <summary>Removes every placed tile whose centre lies inside the axis-aligned box (the bomb damage area).</summary>
        public void DamageBox(Vector2 center, Vector2 size)
        {
            float hx = size.x * 0.5f, hy = size.y * 0.5f;
            this._scratch.Clear();
            foreach (KeyValuePair<Vector2Int, GameObject> kv in this._tiles)
            {
                Vector2 d = CenterOf(kv.Key) - center;
                if (Mathf.Abs(d.x) <= hx && Mathf.Abs(d.y) <= hy) this._scratch.Add(kv.Key);
            }
            this.RemoveScratch();
        }

        /// <summary>Reset: removes every placed tile.</summary>
        public void Clear()
        {
            this._scratch.Clear();
            foreach (KeyValuePair<Vector2Int, GameObject> kv in this._tiles) this._scratch.Add(kv.Key);
            this.RemoveScratch();
            this._tiles.Clear();
        }

        /// <summary>Level geometry (Tile layer) or a dynamic body inside the cell (inset so edge-touching neighbours
        /// and the floor below do not count).</summary>
        private static bool Blocked(Vector2 centre)
        {
            float side = BlastMath.CellSize - CheckInset;
            Collider2D[] hits = Physics2D.OverlapBoxAll(centre, new Vector2(side, side), 0f);
            for (int i = 0; i < hits.Length; i++)
            {
                Collider2D col = hits[i];
                if (!col) continue;
                if (col.gameObject.layer == TileLayer) return true;
                if (col.isTrigger) continue;
                Rigidbody2D rb = col.attachedRigidbody;
                if (rb && rb.bodyType == RigidbodyType2D.Dynamic) return true;
            }
            return false;
        }

        private void RemoveScratch()
        {
            for (int i = 0; i < this._scratch.Count; i++) this.RemoveAt(this._scratch[i]);
            this._scratch.Clear();
        }

        private void RemoveAt(Vector2Int cell)
        {
            GameObject go;
            if (this._tiles.TryGetValue(cell, out go) && go)
            {
                go.SetActive(false); // collider gone at once; a same-frame placement in this cell is not refused
                if (Application.isPlaying) Destroy(go);
                else DestroyImmediate(go);
            }
            this._tiles.Remove(cell);
        }

        private void Prune()
        {
            this._scratch.Clear();
            foreach (KeyValuePair<Vector2Int, GameObject> kv in this._tiles)
            {
                if (!kv.Value) this._scratch.Add(kv.Key);
            }
            for (int i = 0; i < this._scratch.Count; i++) this._tiles.Remove(this._scratch[i]);
            this._scratch.Clear();
        }

        private void Awake()
        {
            if (this.placement) this.placement.TilePlacer = this;
            if (this.eraseTool) this.eraseTool.TileEraser = this;
            BombBlast.TileDamage = this;
        }

        private void OnDestroy()
        {
            if (ReferenceEquals(BombBlast.TileDamage, this)) BombBlast.TileDamage = null;
            if (this.eraseTool && ReferenceEquals(this.eraseTool.TileEraser, this)) this.eraseTool.TileEraser = null;
            if (this.placement) this.placement.TilePlacer = null;
        }
    }
}
