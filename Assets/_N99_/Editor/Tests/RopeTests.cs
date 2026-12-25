using _Project.Scripts.Rope;
using _Project.Scripts.World;
using NUnit.Framework;
using Sandbox.Character;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTests
{
    /// <summary>Task 13 fix: releasing a character removes its ropes at once, so a recycled instance never keeps a rope joint.</summary>
    public sealed class RopeTests
    {
        private const string HumanPrefab = "Assets/_N99_/Prefabs/Character/Base_Character.prefab";

        [TearDown]
        public void TearDown()
        {
            PlacedObjects.DespawnAll();
            CharacterSystem.Clear();
        }

        [Test]
        public void Release_ThenImmediateSpawn_RecycledCharacterHasNoRopeJoint()
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(HumanPrefab).GetComponent<CharacterHandle>();
            CharacterHandle first = CharacterSystem.Spawn(prefab, Vector2.zero, Quaternion.identity);
            Assert.IsNotNull(first);
            Rigidbody2D body = first.GetComponentInChildren<Rigidbody2D>();
            int jointsBefore = first.GetComponentsInChildren<DistanceJoint2D>(true).Length;

            RopeLink link = RopeLink.Create(body, body.position, null, new Vector2(0f, 4f), null, null, null, null);
            Assert.IsNotNull(link);
            Assert.AreEqual(jointsBefore + 1, first.GetComponentsInChildren<DistanceJoint2D>(true).Length);
            Assert.IsTrue(RopeLink.IsReferencing(first.transform));

            CharacterSystem.Release(first.gameObject);
            CharacterHandle second = CharacterSystem.Spawn(prefab, Vector2.zero, Quaternion.identity);

            Assert.AreEqual(jointsBefore, second.GetComponentsInChildren<DistanceJoint2D>(true).Length, "rope joint left on the spawned character");
            Assert.IsFalse(RopeLink.IsReferencing(second.transform), "a RopeLink still references the recycled character");
            Assert.IsFalse(link, "the rope object should be gone");
        }
    }
}
