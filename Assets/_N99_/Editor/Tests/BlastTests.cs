using System.Collections.Generic;
using _Project.Scripts.Bomb;
using NUnit.Framework;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTests
{
    /// <summary>Task 5: blast impulse falloff and the iterative, at-most-once chain queue.</summary>
    public sealed class BlastTests
    {
        [SetUp]
        public void SetUp() => BlastQueue.Clear();

        private readonly List<Object> _trash = new List<Object>();

        [TearDown]
        public void TearDown()
        {
            BlastQueue.Clear();
            foreach (Object o in this._trash) if (o) Object.DestroyImmediate(o);
            this._trash.Clear();
        }

        [Test]
        public void DamageBox_SourceGrid()
        {
            Assert.AreEqual(new Vector2(1.92f, 1.92f), BlastMath.DamageBoxSize(new Vector2Int(3, 3)));
            Assert.AreEqual(new Vector2(10.88f, 10.88f), BlastMath.DamageBoxSize(new Vector2Int(17, 17)));
            Assert.AreEqual(new Vector2(1.92f, 1.92f), BlastMath.DamageBoxSize(new Vector2Int(2, 2)), "even rounds up to odd");
            Assert.IsTrue(BlastMath.IsPointArea(new Vector2Int(1, 1)));
            Assert.IsFalse(BlastMath.IsPointArea(new Vector2Int(3, 3)));
            Assert.AreEqual(Vector2.zero, BlastMath.GridOrigin);
            Vector2 c = BlastMath.SnapToCellCentre(new Vector2(0.1f, -0.1f));
            Assert.AreEqual(0.32f, c.x, 1e-5f);
            Assert.AreEqual(-0.32f, c.y, 1e-5f);
        }

        /// <summary>Grenade tuning (source prefab): damage 110 flat in a 3x3-cell box, push 4 out to 2.5 m.</summary>
        private BombBody NewGrenadeSource(Vector2 at)
        {
            var go = new GameObject("TestBomb");
            this._trash.Add(go);
            go.transform.position = at;
            go.AddComponent<Rigidbody2D>().simulated = false;
            BombBody bomb = go.AddComponent<BombBody>();
            var so = new SerializedObject(bomb);
            so.FindProperty("damage").intValue = 110;
            so.FindProperty("damageArea").vector2IntValue = new Vector2Int(3, 3);
            so.FindProperty("blastRadius").floatValue = 1f;
            so.FindProperty("actorBlastRadius").floatValue = 2.5f;
            so.FindProperty("knockbackImpulse").floatValue = 4f;
            so.FindProperty("damageLayers").intValue = ~0;
            so.ApplyModifiedPropertiesWithoutUndo();
            return bomb;
        }

        private Sandbox.Ragdoll.Ragdoll NewHuman(Vector2 torsoAt)
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>("Assets/_N99_/Prefabs/Character/Humans/Human_1.prefab");
            var go = (GameObject)PrefabUtility.InstantiatePrefab(prefab);
            this._trash.Add(go);
            PrefabUtility.UnpackPrefabInstance(go, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction);
            Sandbox.Ragdoll.Ragdoll ragdoll = go.GetComponent<Sandbox.Ragdoll.Ragdoll>();
            ragdoll.Initialize();
            go.transform.position += (Vector3)(torsoAt - (Vector2)ragdoll.Torso.transform.position);
            // Big hp so nothing dies or detaches: the test reads the hp actually taken.
            foreach (PartHealth h in go.GetComponentsInChildren<PartHealth>(true))
            {
                h.MaxHp = 1000f;
                h.ResetHp();
            }
            foreach (Rigidbody2D rb in go.GetComponentsInChildren<Rigidbody2D>(true))
            {
                rb.position = rb.transform.position;
                rb.linearVelocity = Vector2.zero;
            }
            return ragdoll;
        }

        [Test]
        public void Blast_PartOutsideDamageBox_PushedNoDamage_InsideBox_FullDamage()
        {
            // Blast at the cell centre (0.32, 0.32): damage box x -0.64..1.28, push radius 2.5 m.
            Vector2 centre = new Vector2(0.32f, 0.32f);
            BombBody bomb = this.NewGrenadeSource(centre);
            Sandbox.Ragdoll.Ragdoll near = this.NewHuman(new Vector2(0.5f, 0.32f));
            Sandbox.Ragdoll.Ragdoll far = this.NewHuman(new Vector2(2.6f, 0.32f));
            Physics2D.SyncTransforms();

            BombBlast.Apply(centre, bomb);

            Assert.AreEqual(110f, BombBlast.LastDamagePerPart, 1e-4f);
            Assert.AreEqual(1000f - 110f, near.Torso.GetComponent<PartHealth>().Hp, 1e-3f, "inside the box: flat source damage");
            foreach (PartHealth h in far.GetComponentsInChildren<PartHealth>(true))
                Assert.AreEqual(1000f, h.Hp, 1e-3f, "outside the box takes 0 damage: " + h.name);
            Rigidbody2D farTorso = far.Torso.Rigidbody;
            Assert.Greater(farTorso.linearVelocity.x, 0f, "outside the box but inside 2.5 m: pushed away");
            Assert.AreEqual(4f / farTorso.mass, farTorso.linearVelocity.magnitude, 0.05f, "flat source knockback: 4 N*s, no falloff");
            Assert.GreaterOrEqual(BombBlast.LastBodiesPushed, 1);
        }

        [Test]
        public void Impulse_Source_FlatKnockback_AwayFromCentre_NormalizedTimesKnockback()
        {
            // Source BlastResolver.ApplyKnockback: normalize(body - centre) * knockback, no distance falloff.
            Vector2 near = BlastMath.Impulse(Vector2.zero, new Vector2(1f, 0f), 2.5f, 4f);
            Assert.Greater(near.x, 0f);
            Assert.AreEqual(0f, near.y, 1e-5f);
            Assert.AreEqual(4f, near.magnitude, 0.01f);

            Vector2 far = BlastMath.Impulse(Vector2.zero, new Vector2(-2f, 0f), 2.5f, 4f);
            Assert.AreEqual(-4f, far.x, 0.01f, "same strength at 2 m, pointing away");

            Vector2 diagonal = BlastMath.Impulse(new Vector2(1f, 1f), new Vector2(2f, 2f), 2.5f, 6f);
            Assert.AreEqual(6f, diagonal.magnitude, 0.01f);
            Assert.AreEqual(diagonal.x, diagonal.y, 1e-4f);

            Assert.AreEqual(Vector2.zero, BlastMath.Impulse(Vector2.zero, new Vector2(0.005f, 0f), 2.5f, 4f), "at the centre: no push (source)");
        }

        [Test]
        public void DamageAt_LinearFalloff()
        {
            Assert.AreEqual(110f, BlastMath.DamageAt(0f, 2.5f, 110f), 1e-4f);
            Assert.AreEqual(55f, BlastMath.DamageAt(1.25f, 2.5f, 110f), 1e-4f);
            Assert.AreEqual(0f, BlastMath.DamageAt(2.5f, 2.5f, 110f), 1e-4f);
            Assert.AreEqual(0f, BlastMath.DamageAt(3f, 2.5f, 110f), 1e-4f);
        }

        private sealed class FakeBomb : IBlastDetonatable
        {
            public int Count;
            public List<FakeBomb> Neighbours = new List<FakeBomb>();
            public static int Depth;
            public static int MaxDepth;

            public bool Detonate()
            {
                Depth++;
                MaxDepth = Mathf.Max(MaxDepth, Depth);
                this.Count++;
                for (int i = 0; i < this.Neighbours.Count; i++) BlastQueue.Enqueue(this.Neighbours[i]);
                Depth--;
                return true;
            }
        }

        [Test]
        public void BlastQueue_TenBombs_EachOnce()
        {
            var bombs = new List<FakeBomb>();
            for (int i = 0; i < 10; i++) bombs.Add(new FakeBomb());
            // Every bomb sits in every other bomb's radius (and its own).
            for (int i = 0; i < 10; i++) bombs[i].Neighbours.AddRange(bombs);
            FakeBomb.Depth = 0;
            FakeBomb.MaxDepth = 0;

            BlastQueue.Enqueue(bombs[0]);
            BlastQueue.Enqueue(bombs[0]);
            int processed = BlastQueue.ProcessAll();

            int total = 0;
            for (int i = 0; i < 10; i++)
            {
                Assert.AreEqual(1, bombs[i].Count, "bomb " + i);
                total += bombs[i].Count;
            }
            Assert.AreEqual(10, total);
            Assert.AreEqual(10, processed);
            Assert.AreEqual(1, FakeBomb.MaxDepth, "a detonation must never run inside another");
            Assert.AreEqual(0, BlastQueue.Pending);
        }

        [Test]
        public void BlastQueue_Remove_NeverDetonates()
        {
            var a = new FakeBomb();
            BlastQueue.Enqueue(a);
            BlastQueue.Remove(a);
            Assert.AreEqual(0, BlastQueue.ProcessAll());
            Assert.AreEqual(0, a.Count);
        }

        [Test]
        public void ContactArming_ArmsOnSurface_ThenTripsOnOther()
        {
            var arming = new BombContactArming();
            arming.Configure(1 << 11);
            Assert.AreEqual(BombContactVerdict.Arm, arming.RegisterContact(11, 100));
            Assert.AreEqual(BombContactVerdict.Ignore, arming.RegisterContact(11, 100));
            Assert.AreEqual(BombContactVerdict.Detonate, arming.RegisterContact(8, 200));

            arming.Configure(1 << 11);
            Assert.AreEqual(BombContactVerdict.Detonate, arming.RegisterContact(8, 200), "unarmed mine hit by a body goes off");
        }

        [Test]
        public void ImpactRule_HeldNeverDetonates()
        {
            Assert.IsTrue(BombRules.ImpactShouldDetonate(true, 0f, 4f, false, false));
            Assert.IsFalse(BombRules.ImpactShouldDetonate(true, 10f, 4f, true, false));
            Assert.IsTrue(BombRules.ImpactShouldDetonate(false, 4f, 4f, false, false));
            Assert.IsFalse(BombRules.ImpactShouldDetonate(false, 3.9f, 4f, false, false));
            Assert.IsFalse(BombRules.ImpactShouldDetonate(false, 10f, 0f, false, false));
        }
    }
}
