using System.Collections.Generic;
using NUnit.Framework;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTests
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>Task 2: the shared damage model (part hp, protection, death, limb loss).</summary>
    public sealed class DamageTests
    {
        private const string HumanPrefab = "Assets/_N99_/Prefabs/Character/Humans/Human_1.prefab";
        private readonly List<Object> _trash = new List<Object>();

        [TearDown]
        public void TearDown()
        {
            foreach (Object o in this._trash) if (o) Object.DestroyImmediate(o);
            this._trash.Clear();
        }

        [Test]
        public void Apply_ReducesHp_WithProtection()
        {
            PartHealth health = this.NewPart(100f);
            health.Protection = 0.3f;

            float removed = health.Apply(50f);

            Assert.AreEqual(65f, health.Hp, 1e-4f);
            Assert.AreEqual(35f, removed, 1e-4f);
            Assert.IsFalse(health.IsDepleted);
        }

        [Test]
        public void Apply_NeverBelowZero()
        {
            PartHealth health = this.NewPart(10f);

            float removed = health.Apply(1000f);

            Assert.AreEqual(0f, health.Hp);
            Assert.AreEqual(10f, removed, 1e-4f);
            Assert.IsTrue(health.IsDepleted);
            Assert.AreEqual(0f, health.Apply(5f));
        }

        [Test]
        public void HeadDepleted_KillsOnce()
        {
            Ragdoll ragdoll = this.NewHuman();
            CharacterLife life = ragdoll.GetComponent<CharacterLife>();
            Assert.IsNotNull(life, "Human prefab carries CharacterLife");
            int died = 0;
            life.Died += l => died++;
            RagdollPart head = ragdoll.Head;

            Damage.Hit(head, 1000f, head.transform.position, Vector2.zero, DamageKind.Bullet);
            Damage.Hit(head, 1000f, head.transform.position, Vector2.zero, DamageKind.Bullet);

            Assert.AreEqual(1, died);
            Assert.IsTrue(life.IsDead);
            Assert.AreEqual(Ragdoll.BodyState.Limp, TickState(ragdoll));
        }

        [Test]
        public void LimbDepleted_Detaches()
        {
            Ragdoll ragdoll = this.NewHuman();
            RagdollPart hand = ragdoll.HandLeft;
            this._trash.Add(hand.gameObject);

            Damage.Hit(hand, 1000f, hand.transform.position, Vector2.right, DamageKind.Melee);

            Assert.IsNull(ragdoll.HandLeft);
            Assert.IsNull(hand.transform.parent);
            Assert.IsFalse(ragdoll.GetComponent<CharacterLife>().IsDead);
        }

        [Test]
        public void PartHit_RaisedWithRemovedAmount()
        {
            Ragdoll ragdoll = this.NewHuman();
            RagdollPart torso = ragdoll.Torso;
            float seen = -1f;
            DamageKind seenKind = DamageKind.Bullet;
            System.Action<RagdollPart, float, DamageKind> handler = (p, a, k) => { if (p == torso) { seen = a; seenKind = k; } };
            Damage.PartHit += handler;
            try
            {
                Damage.Hit(torso, 1f, torso.transform.position, Vector2.zero, DamageKind.Blast);
            }
            finally
            {
                Damage.PartHit -= handler;
            }

            Assert.AreEqual(1f, seen, 1e-4f);
            Assert.AreEqual(DamageKind.Blast, seenKind);
        }

        [Test]
        public void Initialize_AfterDeath_RestoresLifeAndHp()
        {
            Ragdoll ragdoll = this.NewHuman();
            CharacterLife life = ragdoll.GetComponent<CharacterLife>();
            RagdollPart head = ragdoll.Head;
            Damage.Hit(head, 1000f, head.transform.position, Vector2.zero, DamageKind.Bullet);
            Assert.IsTrue(life.IsDead);

            life.Initialize();

            Assert.IsFalse(life.IsDead);
            foreach (PartHealth part in ragdoll.GetComponentsInChildren<PartHealth>(true))
            {
                Assert.AreEqual(part.MaxHp, part.Hp, part.name);
                Assert.AreEqual(0f, part.Protection, part.name);
            }
        }

        [Test]
        public void Prefabs_CarrySourceHp()
        {
            AssertHp("Assets/_N99_/Prefabs/Character/Humans/Human_1.prefab", 3f, 3f, 3f, 3f, 3f, 3f);
            AssertHp("Assets/_N99_/Prefabs/Character/Zombies/Zombie_1.prefab", 10f, 4f, 3f, 6f, 3f, 6f);
        }

        // ---------------------------------------------------------------------------------------------------------

        private static void AssertHp(string path, float torso, float head, float handL, float handR, float footL, float footR)
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(path);
            Assert.IsNotNull(prefab, path);
            Assert.IsNotNull(prefab.GetComponent<CharacterLife>(), path + " CharacterLife");
            var expected = new Dictionary<string, float>
            {
                { "Torso", torso }, { "Head", head }, { "Hand_Left", handL }, { "Hand_Right", handR }, { "Foot_Left", footL }, { "Foot_Right", footR },
            };
            foreach (KeyValuePair<string, float> pair in expected)
            {
                Transform part = FindDeep(prefab.transform, pair.Key);
                Assert.IsNotNull(part, path + " " + pair.Key);
                PartHealth health = part.GetComponent<PartHealth>();
                Assert.IsNotNull(health, path + " " + pair.Key + " PartHealth");
                Assert.AreEqual(pair.Value, health.MaxHp, path + " " + pair.Key);
            }
        }

        private static Transform FindDeep(Transform root, string name)
        {
            if (root.name == name) return root;
            foreach (Transform child in root)
            {
                Transform found = FindDeep(child, name);
                if (found) return found;
            }
            return null;
        }

        private static Ragdoll.BodyState TickState(Ragdoll ragdoll)
        {
            ragdoll.Tick(0.02f);
            return ragdoll.State;
        }

        private PartHealth NewPart(float maxHp)
        {
            var go = new GameObject("Part");
            this._trash.Add(go);
            PartHealth health = go.AddComponent<PartHealth>();
            health.MaxHp = maxHp;
            health.ResetHp();
            return health;
        }

        private Ragdoll NewHuman()
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(HumanPrefab);
            var go = (GameObject)PrefabUtility.InstantiatePrefab(prefab);
            this._trash.Add(go);
            // An editor prefab instance refuses SetParent on its children, which DetachPart needs; a runtime
            // character (CharacterSystem's Object.Instantiate) is never a prefab instance.
            PrefabUtility.UnpackPrefabInstance(go, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction);
            Ragdoll ragdoll = go.GetComponent<Ragdoll>();
            ragdoll.Initialize();
            return ragdoll;
        }
    }
}
