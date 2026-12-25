using System.Collections.Generic;
using _Project.Scripts.Bomb;
using _Project.Scripts.Breakable;
using _Project.Scripts.Ricochet;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEditor;
using NUnit.Framework;
using UnityEngine;

namespace N99.EditorTests
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>Task 12: the Ricochet Gun's reflection and bounce limit.</summary>
    public sealed class RicochetTests
    {
        private GameObject _floor;
        private GameObject _ceiling;
        private GameObject _roundGo;
        private GameObject _parent;
        private GameObject _prop;

        [TearDown]
        public void TearDown()
        {
            if (this._floor) Object.DestroyImmediate(this._floor);
            if (this._ceiling) Object.DestroyImmediate(this._ceiling);
            if (this._roundGo) Object.DestroyImmediate(this._roundGo);
            if (this._parent) Object.DestroyImmediate(this._parent);
            if (this._prop) Object.DestroyImmediate(this._prop);
        }

        private static GameObject Slab(string name, Vector2 center, Vector2 size)
        {
            var go = new GameObject(name);
            go.layer = LayerMask.NameToLayer("Tile");
            go.transform.position = center;
            go.AddComponent<BoxCollider2D>().size = size;
            return go;
        }

        [Test]
        public void Reflect_Floor()
        {
            Vector2 r = RicochetBounce.Reflect(new Vector2(1f, -1f), new Vector2(0f, 1f));
            Assert.AreEqual(1f / Mathf.Sqrt(2f), r.x, 1e-4f);
            Assert.AreEqual(1f / Mathf.Sqrt(2f), r.y, 1e-4f);
        }

        [Test]
        public void Solve_AlwaysLeavesSurface()
        {
            for (int i = 0; i < 50; i++)
            {
                Vector2 r = RicochetBounce.Solve(new Vector2(1f, -0.05f).normalized, Vector2.up, i / 50f, (i * 7 % 50) / 50f, 15f, 60f, 10f);
                Assert.Greater(r.y, 0.17f, "leaves the floor (>= ~10 deg)");
                Assert.AreEqual(1f, r.magnitude, 1e-3f);
            }
        }

        [Test]
        public void Round_KeepsBouncing_UntilLifetimeEnds()
        {
            this._floor = Slab("Floor", new Vector2(0f, -1f), new Vector2(60f, 1f));
            this._ceiling = Slab("Ceiling", new Vector2(0f, 3f), new Vector2(60f, 1f));
            Physics2D.SyncTransforms();
            RicochetRound round = this.NewRound();
            round.Launch(new Vector2(0f, 1f), new Vector2(1f, -1f), 20f, 1f, true, null, 2f, 15f, 60f);

            int steps = 0;
            while (round.Step(0.02f)) steps++;

            Assert.AreEqual(99, steps, 1, "lives exactly its lifetime");
            Assert.Greater(round.Bounces, 3, "no bounce cap");
        }

        [Test]
        public void Round_FirstBounce_GoesUp()
        {
            this._floor = Slab("Floor", new Vector2(0f, -1f), new Vector2(60f, 1f));
            Physics2D.SyncTransforms();
            RicochetRound round = this.NewRound();
            round.Launch(new Vector2(0f, 1f), new Vector2(1f, -1f), 20f, 1f, true, null, 30f, 15f, 60f);
            for (int i = 0; i < 10 && round.Bounces == 0; i++) round.Step(0.02f);
            Assert.AreEqual(1, round.Bounces);
            Assert.Greater(round.Direction.y, 0f);
        }

        private RicochetRound NewRound()
        {
            this._roundGo = new GameObject("Round");
            return this._roundGo.AddComponent<RicochetRound>();
        }

        [Test]
        public void Round_HitsTwoCharacters_UnderTheSameParent()
        {
            this._parent = new GameObject("itemRoot");
            var hp = AssetDatabase.LoadAssetAtPath<GameObject>("Assets/_N99_/Prefabs/Character/Humans/Human_1.prefab");
            var a = (GameObject)PrefabUtility.InstantiatePrefab(hp, this._parent.transform);
            var b = (GameObject)PrefabUtility.InstantiatePrefab(hp, this._parent.transform);
            a.transform.position = new Vector3(0f, 0f, 0f);
            b.transform.position = new Vector3(0f, 6f, 0f);
            Ragdoll ra = a.GetComponent<Ragdoll>();
            Ragdoll rb = b.GetComponent<Ragdoll>();
            ra.Initialize();
            rb.Initialize();
            Physics2D.SyncTransforms();

            var hit = new HashSet<Ragdoll>();
            System.Action<RagdollPart, float, DamageKind> handler = (p, amount, kind) => { if (p && p.Owner) hit.Add(p.Owner); };
            Damage.PartHit += handler;
            try
            {
                Vector2 pa = ra.TorsoRigidbody2D.position;
                Vector2 pb = rb.TorsoRigidbody2D.position;
                RicochetRound round = this.NewRound();
                round.Launch(pa + new Vector2(-3f, 0f), Vector2.right, 20f, 1f, true, null, 5f, 15f, 60f);
                for (int i = 0; i < 40 && hit.Count < 1; i++) round.Step(0.02f);
                Assert.AreEqual(1, hit.Count, "first character hit");

                // The same round, turned toward the second character under the same parent, hits it too.
                for (int i = 0; i < 100 && hit.Count < 2; i++)
                {
                    round.SetDirection(pb - round.Position);
                    round.Step(0.02f);
                }
                Assert.AreEqual(2, hit.Count, "both characters hit by one round");
            }
            finally
            {
                Damage.PartHit -= handler;
            }
        }

        [Test]
        public void Round_DoesNotDetonateBomb_AndKeepsFlying()
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>("Assets/_N99_/Prefabs/Bombs/Bomb_Grenade.prefab");
            this._prop = (GameObject)PrefabUtility.InstantiatePrefab(prefab);
            this._prop.transform.position = new Vector3(3f, 0f, 0f);
            Physics2D.SyncTransforms();
            BombBody bomb = this._prop.GetComponent<BombBody>();
            BombPhase before = bomb.Phase;
            RicochetRound round = this.NewRound();
            round.Launch(new Vector2(0f, 0f), Vector2.right, 20f, 1f, true, null, 5f, 15f, 60f);
            for (int i = 0; i < 40 && round.Bounces == 0; i++) round.Step(0.02f);

            Assert.GreaterOrEqual(round.Bounces, 1, "bounced off the bomb");
            Assert.AreEqual(before, bomb.Phase, "bomb untouched");
            Assert.IsTrue(round.Step(0.02f), "round flies on");
        }

        [Test]
        public void Round_BreaksCrate_AndContinues()
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>("Assets/_N99_/Prefabs/Props/Breakable_Crate.prefab");
            Assert.IsNotNull(prefab, "crate prefab");
            this._prop = Object.Instantiate(prefab);
            this._prop.transform.position = new Vector3(3f, 0f, 0f);
            Physics2D.SyncTransforms();
            BreakableBody crate = this._prop.GetComponent<BreakableBody>();
            RicochetRound round = this.NewRound();
            round.Launch(new Vector2(0f, 0f), Vector2.right, 20f, 1f, true, null, 5f, 15f, 60f);
            for (int i = 0; i < 40 && round.Bounces == 0; i++) round.Step(0.02f);

            Assert.GreaterOrEqual(round.Bounces, 1, "bounced off the crate");
            Assert.IsTrue(crate.IsBroken, "crate broke");
            Assert.IsTrue(round.Step(0.02f), "round flies on");
        }
    }
}
