using System.Collections.Generic;
using _Project.Scripts.World;
using NUnit.Framework;
using UnityEngine;

namespace N99.EditorTests
{
    /// <summary>Task 3: Erase picks the topmost registered object; empty points and the floor are untouched.</summary>
    public sealed class EraseTests
    {
        private readonly List<Object> _trash = new List<Object>();

        [TearDown]
        public void TearDown()
        {
            PlacedObjects.DespawnAll();
            foreach (Object o in this._trash) if (o) Object.DestroyImmediate(o);
            this._trash.Clear();
        }

        private GameObject Sprite(string name, int order, Vector2 at, bool register)
        {
            var go = new GameObject(name);
            go.transform.position = at;
            var sr = go.AddComponent<SpriteRenderer>();
            sr.sortingOrder = order;
            go.AddComponent<BoxCollider2D>().size = Vector2.one;
            Physics2D.SyncTransforms();
            if (register) PlacedObjects.Register(go);
            this._trash.Add(go);
            return go;
        }

        private EraseTool NewTool()
        {
            var go = new GameObject("EraseTool");
            this._trash.Add(go);
            return go.AddComponent<EraseTool>();
        }

        [Test]
        public void TryEraseAt_RemovesTopmostOnly()
        {
            GameObject low = this.Sprite("low", 1, new Vector2(500f, 500f), true);
            GameObject high = this.Sprite("high", 5, new Vector2(500f, 500f), true);
            EraseTool tool = this.NewTool();

            Assert.IsTrue(tool.TryEraseAt(new Vector2(500f, 500f)));

            Assert.IsTrue(!high, "order-5 sprite should be gone");
            Assert.IsTrue(low, "order-1 sprite should remain");
            Assert.AreEqual(1, PlacedObjects.All.Count);
        }

        [Test]
        public void TryEraseAt_EmptyPoint_ReturnsFalse()
        {
            this.Sprite("a", 1, new Vector2(500f, 500f), true);
            Assert.IsFalse(this.NewTool().TryEraseAt(new Vector2(-500f, -500f)));
        }

        [Test]
        public void TryEraseAt_UnregisteredFloor_NeverErased()
        {
            GameObject floor = this.Sprite("floor", 9, new Vector2(500f, 500f), false);
            Assert.IsFalse(this.NewTool().TryEraseAt(new Vector2(500f, 500f)));
            Assert.IsTrue(floor);
        }

        private sealed class FakeTiles : ITileEraser
        {
            public int Calls;
            public int Clears;
            public bool TryErase(Vector2 world) { this.Calls++; return true; }
            public void Clear() { this.Clears++; }
        }

        [Test]
        public void TryEraseAt_FallsBackToTileEraser()
        {
            EraseTool tool = this.NewTool();
            var tiles = new FakeTiles();
            tool.TileEraser = tiles;
            Assert.IsTrue(tool.TryEraseAt(new Vector2(-500f, -500f)));
            Assert.AreEqual(1, tiles.Calls);
        }

        [Test]
        public void ResetAll_ClearsPlacedTiles()
        {
            EraseTool tool = this.NewTool();
            var tiles = new FakeTiles();
            tool.TileEraser = tiles;
            tool.ResetAll();
            Assert.AreEqual(1, tiles.Clears);
        }

        [Test]
        public void ResetAll_ClearsRegistry()
        {
            this.Sprite("a", 1, new Vector2(500f, 500f), true);
            this.Sprite("b", 2, new Vector2(510f, 500f), true);
            this.NewTool().ResetAll();
            Assert.AreEqual(0, PlacedObjects.All.Count);
        }
    }
}
