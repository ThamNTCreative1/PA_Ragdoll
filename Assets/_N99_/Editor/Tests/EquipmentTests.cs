using System.Collections.Generic;
using System.Linq;
using NUnit.Framework;
using Sandbox.Combat;
using Sandbox.Equipment;
using Sandbox.Ragdoll;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTests
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>Task 6: helmets (wear / refuse / drop on death, erase and release).</summary>
    public sealed class EquipmentTests
    {
        private const string HumanPrefab = "Assets/_N99_/Prefabs/Character/Humans/Human_1.prefab";
        private const string HelmetPrefab = "Assets/_N99_/Prefabs/Equipment/Helmet_00.prefab";
        private readonly List<Object> _trash = new List<Object>();

        [TearDown]
        public void TearDown()
        {
            foreach (Object o in this._trash) if (o) Object.DestroyImmediate(o);
            this._trash.Clear();
        }

        [Test]
        public void Wear_ParentsToHead_SetsProtection_StopsPhysics()
        {
            Ragdoll human = this.NewHuman();
            EquipmentBody helmet = this.NewHelmet();

            helmet.Wear(human);

            RagdollPart head = human.Head;
            Assert.IsTrue(helmet.IsWorn);
            Assert.AreSame(head.transform, helmet.transform.parent);
            Assert.IsFalse(helmet.GetComponent<Rigidbody2D>().simulated);
            Assert.AreEqual(0.3f, head.GetComponent<PartHealth>().Protection, 1e-4f);
            Vector2 anchor = head.transform.TransformPoint(head.EquipmentAnchor);
            Assert.Less(Vector2.Distance(anchor, helmet.transform.position), 1e-3f);
            Assert.AreEqual(HelmetAttach.WornOrder(head.Sprite.sortingOrder, 2), helmet.GetComponent<SpriteRenderer>().sortingOrder);
            Assert.IsNull(helmet.DragTarget, "a worn piece is not a drag target");
        }

        [Test]
        public void SecondHelmet_SameHead_IsRefused()
        {
            Ragdoll human = this.NewHuman();
            EquipmentBody first = this.NewHelmet();
            EquipmentBody second = this.NewHelmet();

            first.Wear(human);
            second.Wear(human);

            Assert.IsTrue(first.IsWorn);
            Assert.IsFalse(second.IsWorn);
            Assert.IsTrue(second.GetComponent<Rigidbody2D>().simulated);
        }

        [Test]
        public void WearerDies_HelmetDrops_ProtectionCleared()
        {
            Ragdoll human = this.NewHuman();
            EquipmentBody helmet = this.NewHelmet();
            helmet.Wear(human);
            RagdollPart head = human.Head;

            Damage.Hit(head, 1000f, head.transform.position, Vector2.zero, DamageKind.Bullet);

            Assert.IsTrue(human.GetComponent<CharacterLife>().IsDead);
            Assert.IsFalse(helmet.IsWorn);
            Assert.IsNull(helmet.transform.parent);
            Assert.IsTrue(helmet.GetComponent<Rigidbody2D>().simulated);
            Assert.AreEqual(0f, head.GetComponent<PartHealth>().Protection);
        }

        [Test]
        public void DeadCharacter_CannotWear()
        {
            Ragdoll human = this.NewHuman();
            human.GetComponent<CharacterLife>().Kill();
            EquipmentBody helmet = this.NewHelmet();

            helmet.Wear(human);

            Assert.IsFalse(helmet.IsWorn);
        }

        [Test]
        public void ReleaseAll_And_OnDespawning_DropOutOfTheBody()
        {
            Ragdoll human = this.NewHuman();
            EquipmentBody helmet = this.NewHelmet();
            helmet.Wear(human);

            EquipmentBody.ReleaseAll(human.gameObject);
            Assert.IsFalse(helmet.IsWorn);
            Assert.IsFalse(helmet.transform.IsChildOf(human.transform));

            helmet.Wear(human);
            Assert.IsTrue(helmet.IsWorn, "the head is free again");
            ((_Project.Scripts.World.IDespawnHandler)helmet).OnDespawning();
            Assert.IsFalse(helmet.transform.IsChildOf(human.transform));
            Assert.IsTrue(_Project.Scripts.World.PlacedObjects.All.Contains(helmet.gameObject), "a dropped helmet stays a placed item");
            _Project.Scripts.World.PlacedObjects.Unregister(helmet.gameObject);
        }

        private EquipmentBody NewHelmet()
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(HelmetPrefab);
            Assert.IsNotNull(prefab, HelmetPrefab);
            var go = Object.Instantiate(prefab);
            this._trash.Add(go);
            return go.GetComponent<EquipmentBody>();
        }

        private Ragdoll NewHuman()
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(HumanPrefab);
            var go = (GameObject)PrefabUtility.InstantiatePrefab(prefab);
            this._trash.Add(go);
            PrefabUtility.UnpackPrefabInstance(go, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction);
            Ragdoll ragdoll = go.GetComponent<Ragdoll>();
            ragdoll.Initialize();
            CharacterLife life = go.GetComponent<CharacterLife>();
            if (life) life.Initialize();
            return ragdoll;
        }
    }
}
