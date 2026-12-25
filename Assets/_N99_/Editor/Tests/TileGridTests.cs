using System.Collections.Generic;
using _Project.Scripts.World;
using NUnit.Framework;
using UnityEngine;

namespace N99.EditorTests
{
    /// <summary>Task 7: the placed-tile grid (0.64 cells on the level grid), one tile per cell, blast removal.</summary>
    public sealed class TileGridTests
    {
        private const int TileLayer = 11;
        private readonly List<Object> _trash = new List<Object>();

        [TearDown]
        public void TearDown()
        {
            foreach (Object o in this._trash) if (o) Object.DestroyImmediate(o);
            this._trash.Clear();
        }

        private PlacedTileGrid NewGrid()
        {
            var go = new GameObject("PlacedTiles");
            this._trash.Add(go);
            return go.AddComponent<PlacedTileGrid>();
        }

        private GameObject TilePrefab()
        {
            var go = new GameObject("TestTile") { layer = TileLayer };
            go.AddComponent<BoxCollider2D>().size = new Vector2(0.64f, 0.64f);
            this._trash.Add(go);
            return go;
        }

        [Test]
        public void CellOf_RoundTrip()
        {
            var rng = new System.Random(7);
            for (int i = 0; i < 20; i++)
            {
                var p = new Vector2((float)(rng.NextDouble() * 60.0 - 30.0), (float)(rng.NextDouble() * 40.0 - 20.0));
                Vector2 c = PlacedTileGrid.CenterOf(PlacedTileGrid.CellOf(p));
                Assert.LessOrEqual(Mathf.Abs(c.x - p.x), 0.32f + 1e-4f, "x of " + p);
                Assert.LessOrEqual(Mathf.Abs(c.y - p.y), 0.32f + 1e-4f, "y of " + p);
            }
        }

        [Test]
        public void CellOf_FloorTopIsCellEdge()
        {
            // the level floor top (y = -2.56) and the level's left edge (x = -16) are cell edges
            Assert.AreEqual(-4, PlacedTileGrid.CellOf(new Vector2(0.1f, -2.55f)).y);
            Assert.AreEqual(-5, PlacedTileGrid.CellOf(new Vector2(0.1f, -2.57f)).y);
            Assert.AreEqual(-25, PlacedTileGrid.CellOf(new Vector2(-15.99f, 0f)).x);
        }

        [Test]
        public void TryPlace_SameCellTwice_SecondFails()
        {
            PlacedTileGrid grid = this.NewGrid();
            GameObject prefab = this.TilePrefab();
            Assert.IsTrue(grid.TryPlace(new Vector2(500.1f, 500.1f), prefab));
            Assert.IsFalse(grid.TryPlace(new Vector2(500.2f, 500.3f), prefab));
            Assert.AreEqual(1, grid.Count);
        }

        [Test]
        public void TryPlace_OverLevelFloor_Fails()
        {
            var floor = new GameObject("Floor") { layer = TileLayer };
            floor.transform.position = new Vector3(500f, 495f, 0f);
            floor.AddComponent<BoxCollider2D>().size = new Vector2(20f, 10f);
            this._trash.Add(floor);
            Physics2D.SyncTransforms();

            PlacedTileGrid grid = this.NewGrid();
            Assert.IsFalse(grid.TryPlace(new Vector2(500.1f, 495f), this.TilePrefab()));
            Assert.AreEqual(0, grid.Count);
            Assert.IsTrue(floor);
        }

        [Test]
        public void TryPlace_OverDynamicBody_Fails()
        {
            var body = new GameObject("Body");
            body.transform.position = new Vector3(600.3f, 600.3f, 0f);
            body.AddComponent<Rigidbody2D>().bodyType = RigidbodyType2D.Dynamic;
            body.AddComponent<CircleCollider2D>().radius = 0.2f;
            this._trash.Add(body);
            Physics2D.SyncTransforms();

            PlacedTileGrid grid = this.NewGrid();
            Assert.IsFalse(grid.TryPlace(new Vector2(600.3f, 600.3f), this.TilePrefab()));
        }

        [Test]
        public void DamageCircle_RemovesInside_KeepsOutside()
        {
            PlacedTileGrid grid = this.NewGrid();
            GameObject prefab = this.TilePrefab();
            for (int i = 0; i < 6; i++) Assert.IsTrue(grid.TryPlace(PlacedTileGrid.CenterOf(new Vector2Int(800 + i, 800)), prefab));

            Vector2 centre = PlacedTileGrid.CenterOf(new Vector2Int(800, 800));
            grid.DamageCircle(centre, 1.0f); // cells 800, 801 (0.64 away) inside; 802 (1.28) outside

            Assert.AreEqual(4, grid.Count);
            Assert.IsFalse(grid.Has(new Vector2Int(800, 800)));
            Assert.IsFalse(grid.Has(new Vector2Int(801, 800)));
            Assert.IsTrue(grid.Has(new Vector2Int(802, 800)));
        }

        [Test]
        public void DamageBox_ThreeByThree_RemovesOnlyInsideBox()
        {
            PlacedTileGrid grid = this.NewGrid();
            GameObject prefab = this.TilePrefab();
            for (int i = -2; i <= 2; i++) grid.TryPlace(PlacedTileGrid.CenterOf(new Vector2Int(900 + i, 900)), prefab);

            grid.DamageBox(PlacedTileGrid.CenterOf(new Vector2Int(900, 901)), new Vector2(1.92f, 1.92f));

            Assert.AreEqual(2, grid.Count);
            Assert.IsTrue(grid.Has(new Vector2Int(898, 900)));
            Assert.IsTrue(grid.Has(new Vector2Int(902, 900)));
        }

        [Test]
        public void TryErase_And_Clear()
        {
            PlacedTileGrid grid = this.NewGrid();
            GameObject prefab = this.TilePrefab();
            Vector2 a = PlacedTileGrid.CenterOf(new Vector2Int(700, 700));
            Vector2 b = PlacedTileGrid.CenterOf(new Vector2Int(701, 700));
            grid.TryPlace(a, prefab);
            grid.TryPlace(b, prefab);

            Assert.IsTrue(grid.TryErase(a));
            Assert.IsFalse(grid.TryErase(a));
            Assert.AreEqual(1, grid.Count);
            Assert.IsTrue(grid.TryPlace(a, prefab), "an erased cell can be filled again");

            grid.Clear();
            Assert.AreEqual(0, grid.Count);
        }
    }
}
