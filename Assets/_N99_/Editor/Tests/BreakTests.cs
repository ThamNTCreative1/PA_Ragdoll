using System.Collections.Generic;
using _Project.Scripts.Breakable;
using _Project.Scripts.World;
using NUnit.Framework;
using Sandbox.Combat;
using UnityEngine;

namespace N99.EditorTests
{
    /// <summary>Task 4: the break rule (3.5 u/s, not while held, per-cause immunity) and the break itself.</summary>
    public sealed class BreakTests
    {
        private readonly List<Object> _trash = new List<Object>();

        [TearDown]
        public void TearDown()
        {
            PlacedObjects.DespawnAll();
            foreach (Object o in this._trash) if (o) Object.DestroyImmediate(o);
            this._trash.Clear();
        }

        private static float Sq(float v) => v * v;

        [Test]
        public void ShouldBreak_BelowThreshold_False()
        {
            Assert.IsFalse(BreakRules.ShouldBreak(Sq(3.4f), false, 0, DamageKind.Melee));
        }

        [Test]
        public void ShouldBreak_AboveThreshold_True()
        {
            Assert.IsTrue(BreakRules.ShouldBreak(Sq(3.6f), false, 0, DamageKind.Melee));
        }

        [Test]
        public void ShouldBreak_Held_False()
        {
            Assert.IsFalse(BreakRules.ShouldBreak(Sq(10f), true, 0, DamageKind.Melee));
        }

        [Test]
        public void ShouldBreak_ImmuneToBlast_BlastCause_False()
        {
            int mask = BreakRules.MaskOf(DamageKind.Blast);
            Assert.IsFalse(BreakRules.ShouldBreak(Sq(10f), false, mask, DamageKind.Blast));
            Assert.IsTrue(BreakRules.ShouldBreak(Sq(10f), false, mask, DamageKind.Melee), "immunity is per cause");
        }

        [Test]
        public void BreakSpeed_IsSourceValue()
        {
            Assert.AreEqual(3.5f, BreakRules.BreakSpeed);
        }

        private BreakableBody NewProp(int pieces, int immunity)
        {
            var root = new GameObject("prop");
            this._trash.Add(root);
            root.AddComponent<Rigidbody2D>();
            root.AddComponent<BoxCollider2D>();
            root.AddComponent<SpriteRenderer>();
            for (int i = 0; i < pieces; i++)
            {
                var piece = new GameObject("Piece_" + i);
                piece.transform.SetParent(root.transform, false);
                piece.transform.localPosition = new Vector3(i - 0.5f, 0f, 0f);
                piece.AddComponent<Rigidbody2D>();
                piece.AddComponent<BoxCollider2D>();
                piece.AddComponent<SpriteRenderer>();
                piece.AddComponent<BreakablePiece>();
            }
            BreakableBody body = root.AddComponent<BreakableBody>();
            body.EditorConfigure(immunity, null);
            PlacedObjects.Register(root);
            return body;
        }

        [Test]
        public void Break_DetachesPiecesOnDebris_AndUnregistersParent()
        {
            BreakableBody body = this.NewProp(2, 0);
            BreakablePiece[] pieces = body.GetComponentsInChildren<BreakablePiece>();
            foreach (BreakablePiece p in pieces) this._trash.Add(p.gameObject);

            Assert.IsTrue(body.Break(Vector2.zero, DamageKind.Blast));

            Assert.IsTrue(body.IsBroken);
            Assert.IsFalse(PlacedObjects.RootOf(body.transform), "broken parent must be unregistered");
            int debris = LayerMask.NameToLayer("Debris");
            foreach (BreakablePiece p in pieces)
            {
                Assert.IsNull(p.transform.parent, "piece unparented");
                Assert.AreEqual(debris, p.gameObject.layer);
                Assert.IsTrue(p.GetComponent<Rigidbody2D>().simulated);
                Assert.IsTrue(p.IsDetached);
                Assert.IsFalse(PlacedObjects.RootOf(p.transform), "pieces are never registered");
            }
            Assert.IsFalse(body.Break(Vector2.zero, DamageKind.Blast), "second break is a no-op");
        }

        [Test]
        public void Break_Immune_DoesNothing()
        {
            BreakableBody body = this.NewProp(1, BreakRules.MaskOf(DamageKind.Blast));
            Assert.IsFalse(body.Break(Vector2.zero, DamageKind.Blast));
            Assert.IsFalse(body.IsBroken);
            Assert.IsTrue(PlacedObjects.RootOf(body.transform));
        }

        [Test]
        public void Piece_FadeAlpha_HoldsThenFades()
        {
            Assert.AreEqual(1f, BreakablePiece.FadeAlpha(1.9f), 1e-4f);
            Assert.AreEqual(0.5f, BreakablePiece.FadeAlpha(2.125f), 1e-4f);
            Assert.AreEqual(0f, BreakablePiece.FadeAlpha(2.25f), 1e-4f);
        }
    }
}
